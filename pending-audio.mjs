// Private retry audio. Stored only on this device and removed after successful verification
// or explicit discard. If IndexedDB is unavailable, retry is limited to this session.
const DB='letz-drill-pilot-retry-audio-v04',STORE='clips';
export function createPendingAudioStore(factory=globalThis.indexedDB){
 const memory=new Map();let dbPromise;
 function open(){
  if(!factory)return Promise.reject(Error('IndexedDB unavailable'));
  if(!dbPromise)dbPromise=new Promise((resolve,reject)=>{
   let req;try{req=factory.open(DB,1)}catch(e){reject(e);return}
   req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains(STORE))req.result.createObjectStore(STORE)};
   req.onsuccess=()=>{const db=req.result;db.onversionchange=()=>{db.close();dbPromise=null};resolve(db)};
   req.onerror=()=>reject(req.error||Error('Cannot open retry storage'));
   req.onblocked=()=>reject(Error('Retry storage blocked'));
  }).catch(e=>{dbPromise=null;throw e});
  return dbPromise;
 }
 async function transaction(mode,operate){
  const db=await open();
  return new Promise((resolve,reject)=>{
   let tx,req;try{tx=db.transaction(STORE,mode);req=operate(tx.objectStore(STORE))}catch(e){reject(e);return}
   tx.oncomplete=()=>resolve(req.result);
   tx.onerror=()=>reject(tx.error||req.error||Error('Retry storage error'));
   tx.onabort=()=>reject(tx.error||Error('Retry storage aborted'));
  });
 }
 return {
  async put(id,samples){
   try{await transaction('readwrite',s=>s.put(samples,id));memory.delete(id);return 'disk'}
   catch{memory.set(id,samples.slice());return 'session'}
  },
  async get(id){
   if(memory.has(id))return memory.get(id).slice();
   try{const x=await transaction('readonly',s=>s.get(id));return x instanceof Float32Array?x:null}catch{return null}
  },
  async keys(){
   try{return new Set([...await transaction('readonly',s=>s.getAllKeys()),...memory.keys()])}catch{return new Set(memory.keys())}
  },
  async remove(id){
   memory.delete(id);try{await transaction('readwrite',s=>s.delete(id));return true}catch{return false}
  }
 };
}

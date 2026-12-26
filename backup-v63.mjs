// Device-local archive. Binary payloads are copied verbatim; nothing is sent to a server.
// Manifest and each audio item have SHA-256 integrity checks, not encryption/signatures.
export const MAIN_KEY63='letz-drill-pilot-v01';
export const BACKUP_KEYS63=[MAIN_KEY63,'letz-drill-a1-automation-v06','letz-drill-book-a1-01-v05','letz-drill-pilot-comparisons-v15','letz-drill-auto-advance-v16','letz-drill-imported-progress-v62','letz-drill-share-progress-v62','letz-drill-progress-source-v62'];
const DBS={track:['letz-drill-a1-chapter-audio-v06','tracks'],retry:['letz-drill-pilot-retry-audio-v04','clips']};
const te=new TextEncoder(),td=new TextDecoder('utf-8',{fatal:true});
const magic=te.encode('LETZDRILL-BACKUP-1\n'),head=magic.length+4+32,MAX_MANIFEST=32*1024*1024,MAX_ITEM=64*1024*1024,MAX_FILE=3*1024**3,MAX_ENTRIES=10000;
const fail=s=>{throw Error(s)};
const okObj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const safeKey=s=>typeof s==='string'&&s.length>0&&s.length<=250&&!['__proto__','prototype','constructor'].includes(s)&&!/[\x00-\x1f]/.test(s);
const validHash=s=>typeof s==='string'&&/^[a-f0-9]{64}$/.test(s);
const hex=a=>Array.from(new Uint8Array(a),v=>v.toString(16).padStart(2,'0')).join('');
const hash=async b=>hex(await crypto.subtle.digest('SHA-256',await b.arrayBuffer()));
const same=(a,b)=>{if(a===b)return true;if(Array.isArray(a))return Array.isArray(b)&&a.length===b.length&&a.every((v,i)=>same(v,b[i]));if(okObj(a)&&okObj(b)){let k=Object.keys(a);return k.length===Object.keys(b).length&&k.every(x=>Object.hasOwn(b,x)&&same(a[x],b[x]))}return false};
function parse(x){return JSON.parse(x,(k,v)=>{if(['__proto__','prototype','constructor'].includes(k))fail('مفتاح غير صالح في النسخة');return v})}
function state63(storage){
 if(!okObj(storage)||!Object.hasOwn(storage,MAIN_KEY63)||typeof storage[MAIN_KEY63]!=='string')fail('بيانات التدريب مفقودة');
 for(const [k,v] of Object.entries(storage)){
  if(!BACKUP_KEYS63.includes(k)||typeof v!=='string')fail('عنصر تخزين غير معروف');
  if(k.endsWith('progress-source-v62')){if(!/^[a-f0-9-]{36}$/i.test(v))fail('معرّف مصدر غير صالح')}
  else if(k.endsWith('share-progress-v62')){if(!['0','1'].includes(v))fail('إعداد مشاركة غير صالح')}
  else if(!okObj(parse(v)))fail('بيانات إعدادات غير صالحة');
 }
 const main=parse(storage[MAIN_KEY63]);
 if(!okObj(main.history))fail('سجل نتائج غير صالح');
 for(const [k,v] of Object.entries(main.history))if(!safeKey(k)||!Array.isArray(v)||v.some(r=>!okObj(r)))fail('سجل نتائج غير صالح');
 const ids=new Set();
 for(const k of ['bookAuto','chapterCards','bookLessons','bookArchived']){
  if(main[k]===undefined)continue;
  if(!Array.isArray(main[k]))fail('قائمة بطاقات غير صالحة');
  for(const c of main[k]){if(!okObj(c)||!safeKey(c.id)||typeof c.text!=='string'||(k!=='bookArchived'&&ids.has(c.id)))fail('بطاقة ناقصة أو مكررة');if(k!=='bookArchived')ids.add(c.id)}
 }
 return main;
}
export function localSnapshot63(storage=localStorage){
 const out={};for(const k of BACKUP_KEYS63){const v=storage.getItem(k);if(v!=null)out[k]=v}
 if(!out[MAIN_KEY63])out[MAIN_KEY63]=JSON.stringify({index:0,history:{}});
 state63(out);return out;
}
function open63(kind,factory=indexedDB){
 const [db,store]=DBS[kind];return new Promise((resolve,reject)=>{
  const r=factory.open(db,1);
  r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains(store))r.result.createObjectStore(store)};
  r.onerror=()=>reject(r.error);r.onblocked=()=>reject(Error('التخزين المحلي مشغول'));
  r.onsuccess=()=>{r.result.onversionchange=()=>r.result.close();resolve(r.result)};
 });
}
export async function readStore63(kind,factory=indexedDB){
 const db=await open63(kind,factory);
 try{return await new Promise((resolve,reject)=>{
  const t=db.transaction(DBS[kind][1],'readonly'),out=new Map(),r=t.objectStore(DBS[kind][1]).openCursor();
  r.onsuccess=()=>{const c=r.result;if(c){out.set(c.key,c.value);c.continue()}};
  t.oncomplete=()=>resolve(out);t.onerror=t.onabort=()=>reject(t.error||r.error||Error('تعذر قراءة الصوت'));
 })}finally{db.close()}
}
export async function addStore63(kind,entries,factory=indexedDB){
 if(!entries.length)return;
 const db=await open63(kind,factory);
 try{await new Promise((resolve,reject)=>{
  const t=db.transaction(DBS[kind][1],'readwrite'),s=t.objectStore(DBS[kind][1]);
  t.oncomplete=resolve;t.onerror=t.onabort=()=>reject(t.error||Error('تعذر حفظ الصوت'));
  try{for(const [k,v] of entries)s.add(v,k)}catch(e){try{t.abort()}catch{}reject(e)}
 })}finally{db.close()}
}
function entryShape(kind,key,value){
 if(!safeKey(key))fail('معرّف صوت غير صالح');
 if(kind==='track'){
  if(!okObj(value)||!(value.blob instanceof Blob)||!validHash(value.hash)||!Number.isFinite(value.seconds)||value.seconds<=0)fail('تسجيل أصلي ناقص: '+key);
  return {blob:value.blob,type:value.blob.type,seconds:value.seconds,originalHash:value.hash};
 }
 if(!(value instanceof Float32Array)||value.length===0)fail('تسجيل مؤقت غير صالح');
 return {blob:new Blob([value]),type:'application/octet-stream'};
}
function verifyRefs(main,entries){
 const by=new Map(entries.filter(e=>e.kind==='track').map(e=>[e.key,e]));
 for(const c of [...(main.bookAuto||[]),...(main.chapterCards||[])]){
  if(typeof c.trackId!=='string'||!by.has(c.trackId))fail('الصوت المحلي الأصلي مفقود للبطاقة '+c.id+'؛ أعد استيراد أرشيف الفصل أولاً.');
  const e=by.get(c.trackId);
  if(c.hash&&c.hash!==e.hash)fail('بصمة الصوت لا تطابق البطاقة '+c.id);
 }
}
export async function createBackup63({storage,tracks,retries,progress=()=>{},guard=()=>{},cardCount}){
 const main=state63(storage),parts=[],entries=[];
 if(!Number.isSafeInteger(cardCount)||cardCount<0||cardCount>100000)fail('عدد البطاقات غير صالح');
 const total=tracks.size+retries.size;let n=0,size=0;
 if(total>MAX_ENTRIES)fail('عدد التسجيلات يتجاوز الحد');
 for(const [kind,map] of [['track',tracks],['retry',retries]])for(const [key,value] of map){
  guard();const item=entryShape(kind,key,value),b=item.blob;
  if(!b.size||b.size>MAX_ITEM)fail('حجم تسجيل غير مدعوم: '+key);
  const digest=await hash(b);
  if(kind==='track'&&digest!==item.originalHash)fail('بصمة الصوت غير مطابقة: '+key);
  entries.push({kind,key,size:b.size,type:item.type,hash:digest,...(kind==='track'?{seconds:item.seconds}:{})});parts.push(b);size+=b.size;
  if(size>MAX_FILE)fail('النسخة أكبر من الحد المدعوم');
  progress(++n,total);
 }
 verifyRefs(main,entries);guard();
 const manifest={format:'letz-drill-backup',schema:1,version:'0.63',createdAt:new Date().toISOString(),cardCount,storage,entries};
 const m=new Blob([JSON.stringify(manifest)]);if(m.size>MAX_MANIFEST)fail('بيانات النسخة كبيرة جدًا');
 const h=new Uint8Array(head);h.set(magic);new DataView(h.buffer).setUint32(magic.length,m.size,true);
 h.set(new Uint8Array(await crypto.subtle.digest('SHA-256',await m.arrayBuffer())),magic.length+4);
 const file=new Blob([h,m,...parts],{type:'application/octet-stream'});
 if(file.size>MAX_FILE)fail('النسخة أكبر من الحد المدعوم');
 return {file,manifest};
}
export async function readBackup63(file,{progress=()=>{},guard=()=>{}}={}){
 if(!(file instanceof Blob)||file.size<head||file.size>MAX_FILE)fail('حجم النسخة غير صالح');
 const h=new Uint8Array(await file.slice(0,head).arrayBuffer());
 if(!magic.every((x,i)=>h[i]===x))fail('هذا ليس ملف نسخة احتياطية كاملة للتطبيق');
 const length=new DataView(h.buffer).getUint32(magic.length,true);
 if(!length||length>MAX_MANIFEST||head+length>file.size)fail('فهرس النسخة ناقص');
 const m=file.slice(head,head+length);if(await hash(m)!==hex(h.slice(magic.length+4)))fail('فهرس النسخة تالف');
 const manifest=parse(td.decode(await m.arrayBuffer()));
 if(manifest.format!=='letz-drill-backup'||manifest.schema!==1||manifest.version!=='0.63'||!Number.isSafeInteger(manifest.cardCount)||manifest.cardCount<0||manifest.cardCount>100000||!Number.isFinite(Date.parse(manifest.createdAt))||!Array.isArray(manifest.entries)||manifest.entries.length>MAX_ENTRIES)fail('صيغة النسخة غير مدعومة');
 const main=state63(manifest.storage),tracks=new Map(),retries=new Map();let at=head+length,n=0;
 const known=new Set();
 for(const e of manifest.entries){
  guard();if(!okObj(e)||!['track','retry'].includes(e.kind)||!safeKey(e.key)||!validHash(e.hash)||!Number.isSafeInteger(e.size)||e.size<=0||e.size>MAX_ITEM||at+e.size>file.size||typeof e.type!=='string'||e.type.length>100||known.has(e.kind+':'+e.key))fail('عنصر صوت غير صالح أو مكرر');
  known.add(e.kind+':'+e.key);
  const blob=file.slice(at,at+e.size,e.type);at+=e.size;
  if(await hash(blob)!==e.hash)fail('تسجيل تالف: '+e.key);
  if(e.kind==='track'){
   if(!Number.isFinite(e.seconds)||e.seconds<=0)fail('مدة تسجيل غير صالحة');
   tracks.set(e.key,{blob,hash:e.hash,seconds:e.seconds});
  }else{if(e.size%4)fail('تسجيل مؤقت تالف');retries.set(e.key,new Float32Array(await blob.arrayBuffer()))}
  progress(++n,manifest.entries.length);
 }
 if(at!==file.size)fail('حجم النسخة لا يطابق محتواها');
 verifyRefs(main,manifest.entries);guard();return {manifest,main,tracks,retries};
}
// Preserve existing cards, attempts, drafts and comparison results: refuse any conflict.
// Restore is intended for a new/empty device, or a device whose data are already in the backup.
function subset(a,b){
 if(same(a,b))return true;
 if(Array.isArray(a)){
  if(!Array.isArray(b))return false;
  if(a.every(x=>okObj(x)&&typeof x.id==='string')&&b.every(x=>okObj(x)&&typeof x.id==='string')){
   const index=new Map();for(const x of b){if(!index.has(x.id))index.set(x.id,[]);index.get(x.id).push(x)}
   return a.every(x=>index.get(x.id)?.some(y=>same(x,y)));
  }
  return a.every(x=>b.some(y=>same(x,y)));
 }
 if(okObj(a))return okObj(b)&&Object.entries(a).every(([k,v])=>Object.hasOwn(b,k)&&subset(v,b[k]));
 return false;
}
export function checkLocal63(existing,incoming){
 const a=state63(existing),b=state63(incoming);
 const ignore=new Set(['index','asrModel','asrPaused','modelPreference59','variantPolicy58','feedbackSound']);
 for(const [k,v] of Object.entries(a)){
  if(ignore.has(k)||v===null||v===undefined||Array.isArray(v)&&v.length===0||okObj(v)&&Object.keys(v).length===0)continue;
  if(!subset(v,b[k]))fail('توجد بيانات تدريب مختلفة أو أحدث على هذا الهاتف ('+k+'). لن يتم استبدالها؛ استخدم جهازًا جديدًا أو نسخة تشمل هذه البيانات.');
 }
 for(const k of ['letz-drill-a1-automation-v06','letz-drill-book-a1-01-v05','letz-drill-pilot-comparisons-v15','letz-drill-imported-progress-v62']){
  if(existing[k]&&existing[k]!==incoming[k]){const v=parse(existing[k]);if(!incoming[k]||!subset(v,parse(incoming[k])))fail('توجد مراجعات أو نتائج أو ملخصات محلية مختلفة. لم تُستبدل.')}
 }
}
export async function additions63(kind,existing,incoming,guard=()=>{}){
 const add=[];
 for(const [k,v] of incoming){guard();if(!existing.has(k)){add.push([k,v]);continue}
  const a=entryShape(kind,k,existing.get(k)),b=entryShape(kind,k,v);
  if(a.blob.size!==b.blob.size||a.seconds!==b.seconds||await hash(a.blob)!==await hash(b.blob))fail('تعارض صوت محلي: '+k+'؛ لم يُستبدل.');
 }
 return add;
}
export function commitLocal63(storage,previous,incoming){
 // Keep the main training key as the final commit. Never remove unrelated keys.
 const changed=[];
 try{
  for(const k of [...BACKUP_KEYS63.filter(k=>k!==MAIN_KEY63),MAIN_KEY63]){
   if(!Object.hasOwn(incoming,k)||incoming[k]===previous[k])continue;
   storage.setItem(k,incoming[k]);changed.push(k);
  }
 }catch(e){
  for(const k of changed.reverse())try{if(Object.hasOwn(previous,k))storage.setItem(k,previous[k]);else storage.removeItem(k)}catch{}
  fail('مساحة الحفظ غير كافية؛ لم يُستبدل سجل التدريب الأصلي.');
 }
}
export function backupName63(when=new Date()){return 'Letz-Drill-Full-Backup-V063-'+when.toISOString().replace(/[:.]/g,'-')+'.letzbackup'}

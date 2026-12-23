// Parse only the known official chapter archive; never execute or expand arbitrary paths.
const DB='letz-drill-a1-chapter-audio-v06', STORE='tracks';
let opened;
async function db(){if(!opened)opened=new Promise((res,rej)=>{const r=indexedDB.open(DB,1);r.onupgradeneeded=()=>r.result.createObjectStore(STORE);r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});return opened}
async function tx(mode,act){const d=await db();return new Promise((res,rej)=>{const t=d.transaction(STORE,mode),r=act(t.objectStore(STORE));t.oncomplete=()=>res(r.result);t.onerror=()=>rej(t.error||r.error);t.onabort=()=>rej(t.error||Error('تعذر الحفظ'))})}
export async function getChapterAudio(id){try{return await tx('readonly',s=>s.get(id))||null}catch{return null}}
export async function saveChapterAudio(id,record){return tx('readwrite',s=>s.put(record,id))}
// Never overwrite archived audio, including simultaneous imports from another tab.
export async function saveChapterAudioIfAbsent(id,record){
 const d=await db();return new Promise((resolve,reject)=>{
  const t=d.transaction(STORE,'readwrite'),s=t.objectStore(STORE),r=s.get(id);let problem;
  r.onsuccess=()=>{const old=r.result;if(!old)s.add(record,id);else if(old.hash!==record.hash||old.blob?.size!==record.blob?.size||old.seconds!==record.seconds){problem=Error('تعارض في الصوت المحلي؛ لم يُستبدل');t.abort()}};
  t.oncomplete=()=>resolve();t.onabort=()=>reject(problem||t.error||Error('تعذر حفظ الصوت'));t.onerror=()=>reject(problem||t.error||r.error);
 });
}
export async function listChapterAudio(){try{return (await tx('readonly',s=>s.getAllKeys())).filter(k=>!/^A1-K[23]-/.test(String(k)))}catch{return []}}
const digest=async b=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',b))].map(x=>x.toString(16).padStart(2,'0')).join('');
export async function verifyAudio(blob,t){if(![t.bytes,t.zipBytes].includes(blob.size))throw Error('حجم غير مطابق: '+t.file);const hash=await digest(await blob.arrayBuffer());if(![t.sha256,t.zipSha256].includes(hash))throw Error('بصمة الصوت غير مطابقة: '+t.file);return {blob,hash,seconds:hash===t.zipSha256?t.zipSeconds:t.seconds}}
export async function unpackChapter(file,tracks,onProgress=()=>{},save=saveChapterAudio){
 if(file.size>35*1024*1024)throw Error('اختر أرشيف الفصل الصحيح (أقل من 35 MB)');
 const a=await file.arrayBuffer(),v=new DataView(a),n=a.byteLength;
 const u16=i=>v.getUint16(i,true),u32=i=>v.getUint32(i,true);
 let e=-1;for(let i=n-22;i>=Math.max(0,n-65557);i--)if(u32(i)===0x06054b50&&i+22+u16(i+20)===n){e=i;break}
 if(e<0||u16(e+4)||u16(e+6)||u16(e+10)>1000)throw Error('ملف ZIP غير صالح');
 let at=u32(e+16);const total=u16(e+10),entries=new Map();
 for(let i=0;i<total;i++){if(at+46>e||u32(at)!==0x02014b50)throw Error('فهرس ZIP غير صالح');const len=u16(at+28),ext=u16(at+30),com=u16(at+32),name=new TextDecoder().decode(new Uint8Array(a,at+46,len)).split('/').pop();const hit=name.match(/^Audio[ _-]?(\d{1,2})\.mp3$/i);if(hit){const num=Number(hit[1]);if(entries.has(num))throw Error('تسجيل مكرر: '+num);entries.set(num,{flag:u16(at+8),method:u16(at+10),compressed:u32(at+20),size:u32(at+24),offset:u32(at+42)})}at+=46+len+ext+com}
 // Validate archive completely before storing it.
 const results=[];
 for(const t of tracks){const z=entries.get(t.n);if(!z||!([t.bytes,t.zipBytes].includes(z.size)))throw Error('التسجيل '+t.n+' مفقود أو مختلف');if(z.flag&1)throw Error('أرشيف مشفر');let o=z.offset;if(o+30>n||u32(o)!==0x04034b50)throw Error('ملف ZIP غير صالح');o+=30+u16(o+26)+u16(o+28);if(o+z.compressed>n||z.size>6*1024*1024)throw Error('ملف كبير أو ناقص');let raw=new Blob([new Uint8Array(a,o,z.compressed)]);if(z.method===8){const reader=raw.stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader();const parts=[];let got=0;try{for(;;){const {done,value}=await reader.read();if(done)break;got+=value.byteLength;if(got>z.size)throw Error('حجم ZIP غير مطابق');parts.push(value)}}finally{await reader.cancel().catch(()=>{})}raw=new Blob(parts,{type:'audio/mpeg'})}else if(z.method===0)raw=new Blob([raw],{type:'audio/mpeg'});else throw Error('ضغط ZIP غير مدعوم');const record=await verifyAudio(raw,t);results.push([t.id,record]);onProgress(t.n,tracks.length)}
 for(const [id,rec] of results)await save(id,rec);
 return results.length;
}

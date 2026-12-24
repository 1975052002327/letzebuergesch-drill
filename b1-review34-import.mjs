// B1Review34 is local-only. Import one original MP3 at a time; the ZIP is never stored.
import {K21_TRACKS,K21_BYTES} from './b1-review34-catalog.mjs';
import {getChapterAudio,saveChapterAudioIfAbsent,verifyAudio} from './book-archive.mjs';
import {makeBookTarget} from './book-target.mjs';
import {stageK2Cards} from './chapter2-import.mjs';
export {K21_TRACKS,K21_BYTES};
const track=n=>K21_TRACKS.find(t=>t.n===n);
const clean=(v,max)=>typeof v==='string'&&v.trim()===v&&v.length>0&&v.length<=max&&!/[\x00-\x1f\x7f]/.test(v);
export function validateK21Card(c,pilot,lex){
 const t=track(c?.n);
 if(!t||!Number.isInteger(c.seq)||c.seq<1||c.seq>999||c.id!=='b1-wk34-'+String(c.n).padStart(3,'0')+'-'+String(c.seq).padStart(3,'0')||c.hash!==t.sha256)throw Error('هوية بطاقة أو بصمة تسجيل غير مطابقة لمراجعة الفصلين الثالث والرابع من B1');
 if(!Number.isFinite(c.start)||!Number.isFinite(c.end)||c.start<0||c.end>t.seconds||c.end-c.start<.12||c.end-c.start>20)throw Error('توقيت مقطع غير صالح');
 if(!clean(c.text,220)||!clean(c.ar,500)||c.text.split(/\s+/).length>30||!Array.isArray(c.glosses)||c.glosses.length!==c.text.split(/\s+/).length||!c.glosses.every(v=>clean(v,250)))throw Error('نص أو ترجمة غير صالحين');
 if(typeof c.ipa!=='string'||c.ipa.length>300||(c.ipa&&!clean(c.ipa,300)))throw Error('IPA غير صالح');
 if(c.ipa)makeBookTarget(c.text,c.ipa,pilot,lex.phones);
 if(!Number.isInteger(c.page)||c.page!==t.page)throw Error('رقم الصفحة غير صالح');
 return {id:c.id,n:c.n,seq:c.seq,chapter:21,text:c.text,ar:c.ar,ipa:c.ipa,glosses:[...c.glosses],start:c.start,end:c.end,hash:t.sha256,seconds:t.seconds,trackId:t.id,page:c.page,reviewRevision:5,reviewV13:{mode:'words',reason:'حدود المقطع تقديرية من النص وفترات خفوت الكلام؛ راجع الصوت الأصلي قبل الاعتماد.'},approved:true,listeningOnly:true,asrOnly:true,translationKind:'ترجمة عربية خاصة · دفعة للمراجعة السمعية'};
}
export function parseK21Pack(p,pilot,lex){
 if(p?.kind!=='letz-drill-private-b1-review34'||p.version!==1||p.chapter!==21||!/^B1-WK34-B\d{2,3}$/.test(p.batch)||!Array.isArray(p.cards)||p.cards.length<1||p.cards.length>500)throw Error('اختر ملف دفعة مراجعة الفصلين الثالث والرابع من B1 الخاصة');
 const cards=p.cards.map(c=>validateK21Card(c,pilot,lex));
 if(new Set(cards.map(c=>c.id)).size!==cards.length)throw Error('بطاقات مكررة');
 return cards;
}
export function stageK21Cards(saved,cards){return stageK2Cards(saved,cards)}

// Stored MP3 records are immutable. Status checks only metadata and do not decode audio.
export async function archiveStatus(get=getChapterAudio){
 const missing=[];let bytes=0;
 for(const t of K21_TRACKS){
  const r=await get(t.id);
  if(!r){missing.push(t);continue}
  if(r.hash!==t.sha256||r.blob?.size!==t.bytes||r.seconds!==t.seconds)throw Error('تعارض في الصوت المحلي: '+t.file+'؛ لم يُستبدل');
  bytes+=t.bytes;
 }
 return {missing,bytes,count:K21_TRACKS.length-missing.length,complete:!missing.length};
}
export async function requireK21Audio(get=getChapterAudio){
 const status=await archiveStatus(get);
 if(!status.complete)throw Error('أرشيف مراجعة الفصلين الثالث والرابع من B1 غير مكتمل ('+status.count+'/24). اختر ZIP وأكمل الأرشفة أولًا.');
 return status;
}
const fail=()=>{throw Error('أرشيف ZIP غير صالح أو ليس أرشيف مراجعة الفصلين الثالث والرابع من B1 الأصلي')};
const view=async(file,a,b)=>new DataView(await file.slice(a,b).arrayBuffer());
const str=(v,o,n)=>new TextDecoder().decode(new Uint8Array(v.buffer,v.byteOffset+o,n));
const u16=(v,i)=>v.getUint16(i,true),u32=(v,i)=>v.getUint32(i,true);
async function readDirectory(file){
 if(!file||file.size<22||file.size>35*1024*1024)fail();
 const base=Math.max(0,file.size-65557),tail=await view(file,base,file.size);
 let e=-1;for(let i=tail.byteLength-22;i>=0;i--)if(u32(tail,i)===0x06054b50&&i+22+u16(tail,i+20)===tail.byteLength){e=i;break}
 if(e<0||u16(tail,e+4)||u16(tail,e+6)||u16(tail,e+8)!==u16(tail,e+10))fail();
 const total=u16(tail,e+10),len=u32(tail,e+12),off=u32(tail,e+16);
 if(total!==K21_TRACKS.length||len>256*1024||off+len!==base+e)fail();
 const cd=await view(file,off,off+len),entries=new Map();let at=0;
 for(let i=0;i<total;i++){
  if(at+46>len||u32(cd,at)!==0x02014b50)fail();
  const nl=u16(cd,at+28),ext=u16(cd,at+30),com=u16(cd,at+32),end=at+46+nl+ext+com;
  if(end>len)fail();
  const name=str(cd,at+46,nl),t=K21_TRACKS.find(t=>t.file===name);
  const flag=u16(cd,at+8),method=u16(cd,at+10),compressed=u32(cd,at+20),size=u32(cd,at+24),offset=u32(cd,at+42);
  if(!t||entries.has(t.n)||size!==t.bytes||(flag&1)||![0,8].includes(method)||!compressed||compressed>6*1024*1024||offset+30>off||u16(cd,at+34))fail();
  const local=await view(file,offset,offset+30);
  if(u32(local,0)!==0x04034b50||u16(local,6)!==flag||u16(local,8)!==method||u16(local,26)!==nl)fail();
  const dataOffset=offset+30+nl+u16(local,28);
  if(dataOffset+compressed>off||str(await view(file,offset+30,offset+30+nl),0,nl)!==name)fail();
  entries.set(t.n,{method,compressed,size,offset,dataOffset});at=end;
 }
 if(at!==len||entries.size!==K21_TRACKS.length)fail();
 const ordered=[...entries.values()].sort((a,b)=>a.offset-b.offset);
 for(let i=1;i<ordered.length;i++)if(ordered[i-1].dataOffset+ordered[i-1].compressed>ordered[i].offset)fail();
 return entries;
}
async function extract(file,z,t){
 let raw=file.slice(z.dataOffset,z.dataOffset+z.compressed,'audio/mpeg');
 if(z.method===8){
  const reader=raw.stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader();
  const parts=[];let bytes=0;
  try{for(;;){const {done,value}=await reader.read();if(done)break;bytes+=value.byteLength;if(bytes>t.bytes)fail();parts.push(value)}}finally{await reader.cancel().catch(()=>{})}
  if(bytes!==t.bytes)fail();
  raw=new Blob(parts,{type:'audio/mpeg'});
 }
 return verifyAudio(raw,t);
}
export async function archiveK21(file,{get=getChapterAudio,put=saveChapterAudioIfAbsent,guard=()=>{},progress=()=>{},estimate=()=>globalThis.navigator?.storage?.estimate?.()}={}){
 guard();const status=await archiveStatus(get);if(status.complete)return {...status,added:0};
 if(!file)throw Error('اختر أرشيف sdlb1_wk3-4.zip');
 const entries=await readDirectory(file);
 const exp=K21_BYTES-status.bytes;
 let capacity;try{capacity=await estimate()}catch{}
 if(Number.isFinite(capacity?.quota)&&Number.isFinite(capacity?.usage)&&capacity.quota-capacity.usage<exp)throw Error('مساحة التخزين المتاحة غير كافية للأصوات الأصلية');
 let added=0;
 for(const t of status.missing){
  guard();progress(status.count+added,K21_TRACKS.length,t.n);
  // One recording per iteration, with original compressed MP3 bytes retained unchanged.
  const rec=await extract(file,entries.get(t.n),t);
  guard();await put(t.id,rec);added++;
 }
 guard();return {...await requireK21Audio(get),added};
}

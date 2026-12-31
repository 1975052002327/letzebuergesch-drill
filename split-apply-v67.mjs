import {validateWindows68} from './split-refine-core-v68.mjs';
import {validatePlan65,strict65} from './split-audit-v65.mjs';
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
export const childId67=(id,i)=>id+':split67:'+String(i+1);
const baseRow=r=>({id:r.id,text:r.text,trackId:r.trackId,hash:r.hash,original:r.original,overlap:r.overlap,parts:r.parts.map(p=>({text:p.text,characterStart:p.characterStart,characterEnd:p.characterEnd,trial:r.refine68===true?p.previousWindow:p.window}))});
export function validateApplication67(doc,raw){
 if(doc?.kind!=='letz-drill-split67-review-application'||doc.schema!==1||!Array.isArray(doc.rows)||doc.rows.length<1||doc.rows.length>150)throw Error('ملف اعتماد التقسيم غير صالح.');
 validatePlan65({kind:'letz-drill-split65-audio-review',schema:1,status:'draft-only',rows:doc.rows.map(baseRow)},raw);
 for(const r of doc.rows){
  if(r.refine68===true){validateWindows68(r);if(r.parts.some(p=>typeof p.previousRecognized!=='string'||p.previousRecognized.length>5000||p.previousExact!==strict65(p.text,p.previousRecognized).exact||p.check68&&(!['base','small'].includes(p.check68.model)||typeof p.check68.text!=='string'||p.check68.text.length>5000||p.check68.exact!==strict65(p.text,p.check68.text).exact)))throw Error('فرضية المراجعة السابقة غير صالحة: '+r.id);}
  if(!['exact-asr','listen-required'].includes(r.category)||!['base','small'].includes(r.reportModel)||r.parts.some(p=>typeof p.ar!=='string'||!p.ar.trim()||p.ar.length>500||typeof p.recognized!=='string'||p.recognized.length>5000||typeof p.exact!=='boolean'||p.exact!==strict65(p.text,p.recognized).exact)||r.category==='exact-asr'&&!r.parts.every(p=>p.exact))throw Error('دليل المراجعة غير صالح: '+r.id);
 }
 return doc;
}
const rawCards=s=>[...(s.bookAuto||[]),...(s.chapterCards||[])];
export function stageApplication67(saved,rows,mode){
 const raw=rawCards(saved);
 validateApplication67({kind:'letz-drill-split67-review-application',schema:1,rows},raw);
 const applied={...(saved.split67||{})};let add=0;
 const ids=new Set([...raw,...(saved.bookArchived||[]),...(saved.bookLessons||[])].map(c=>c.id));
 for(const row of rows){
  if(mode==='exact'&&row.category!=='exact-asr')throw Error('يجب استماع المقاطع غير المطابقة أولًا.');
  if(applied[row.id]){
   if(!eq(applied[row.id].row,row))throw Error('هذا الأصل مقسم سابقًا بطريقة مختلفة؛ لم يُستبدل.');
   continue;
  }
  for(const [i,p] of row.parts.entries()){
   const id=childId67(row.id,i);
   if(ids.has(id)||Object.hasOwn(saved.history||{},id))throw Error('معرّف تدريب موجود مسبقًا؛ لم تُستبدل بيانات.');
   ids.add(id);
  }
  applied[row.id]={row,method:mode==='exact'?'exact-asr-explicit-approval':'manual-listening-confirmed'};
  add+=row.parts.length-1;
 }
 return {next:{...saved,split67:applied},add};
}
export function splitExtra67(saved){
 const rows=Object.values(saved.split67||{}).map(v=>v.row);
 if(!rows.length)return 0;
 validateApplication67({kind:'letz-drill-split67-review-application',schema:1,rows},rawCards(saved));
 return rows.reduce((n,r)=>n+r.parts.length-1,0);
}
export function children67(parent,entry){
 if(!entry)return null;
 const row=entry.row;
 if(!row||row.id!==parent.id||row.hash!==parent.hash||row.trackId!==parent.trackId||row.text!==parent.text||row.original.start!==parent.start||row.original.end!==parent.end||!eq(row.original.ranges||null,parent.reviewV13?.ranges||null))return null;
 const sourceWords=parent.text.split(/\s+/u),ipaWords=String(parent.ipa||'').trim().split(/\s+/u);
 return row.parts.map((p,i)=>{
  const at=parent.text.slice(0,p.characterStart).trim().split(/\s+/u).filter(Boolean).length;
  const words=p.text.split(/\s+/u),n=words.length,id=childId67(parent.id,i);
  const phonetics=Array.isArray(parent.phonetics)&&parent.phonetics.length===sourceWords.length?parent.phonetics.slice(at,at+n).map((w,j)=>({...w,w:words[j]})):[];
  let ipa=phonetics.length===n&&phonetics.every(w=>w.ipa)?phonetics.map(w=>w.ipa).join(' '):ipaWords.length===sourceWords.length?ipaWords.slice(at,at+n).join(' '):'';
  const reviewV13={mode:'words',reason:entry.method==='exact-asr-explicit-approval'?'تقسيم من الصوت الأصلي؛ مطابقة Base حرفيًا وموافقة الإدارة.':'تقسيم من الصوت الأصلي بعد الاستماع وموافقة الإدارة.',...(parent.reviewV13?.number?{number:parent.reviewV13.number}:{}),...(p.window.ranges?{ranges:p.window.ranges}:{}),...(ipa?{trialIPA:ipa}:{})};
  const child={...parent,id,text:p.text,ar:p.ar,start:p.window.start,end:p.window.end,ipa,phonetics,glosses:parent.glosses?.length===sourceWords.length?parent.glosses.slice(at,at+n):undefined,
   reviewRevision:5,reviewV13,target:null,localIPA:false,listeningOnly:true,asrOnly:true,manualOnly:false,ipaOnly:false,eligible:false,approved:true,provisional:false,coarse:false,
   split67Parent:parent.id,split67Part:i+1,translationKind:'ترجمة خاصة للمقطع المستقل',status:'تحقق الكلمات · IPA غير معتمد للتقييم بعد'};
  for(const key of ['priorV13','previous','priorV11','reviewV11','boundary57Original','ipaDraft','audit','missing'])delete child[key];
  return child;
 });
}

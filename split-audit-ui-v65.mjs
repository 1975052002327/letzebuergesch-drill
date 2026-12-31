import {validatePlan65,outcome65,strict65,readProgress66,mergeProgress66} from './split-audit-v65.mjs';
const KEY='letz-drill-split65-audit-session';
const $=id=>document.getElementById(id);
export function mountSplitAudit65(api){
 let plan=null,results={},running=false,stop=false,storageOK=true,identity='';
 const out=$('split65-status');
 const count=()=>plan?.rows.reduce((n,r)=>n+r.parts.length,0)||0;
 const completed=()=>Object.values(results).reduce((n,r)=>n+(r.parts?.length||0),0);
 const save=()=>{try{sessionStorage.setItem(KEY,JSON.stringify({plan,results,identity}));storageOK=true}catch{storageOK=false}};
 const key=()=>api.model();
 const render=()=>{
  const ready=api.available(),stored=completed();
  $('split65-open').disabled=!api.canOpen();
  $('split65-file').disabled=running||!ready;
  $('split65-run').disabled=running||!ready||!plan||!api.asrReady();
  $('split65-stop').disabled=!running||stop;
  $('split65-export').disabled=running||!plan||!stored||!api.canOpen();
  $('split65-summary').textContent=plan?plan.rows.length+' بطاقة أصلية · '+count()+' مقطعًا تجريبيًا · '+stored+' فحصًا محفوظًا لهذه الجلسة'+(storageOK?'':' · احفظ التقرير قبل إغلاق التطبيق'):'لم يُستورد ملف المراجعة الخاص.';
 };
 try{const item=JSON.parse(sessionStorage.getItem(KEY)||'null');if(item?.plan&&item?.results){plan=item.plan;results=item.results;identity=item.identity||''}}catch{}
 $('split65-open').onclick=()=>{if(api.canOpen()){api.open();render()}};
 $('split65-file').onchange=async()=>{
  const input=$('split65-file'),file=input.files?.[0];input.value='';if(!file||running||!api.available())return;
  try{
   if(file.size>2*1024*1024)throw Error('ملف المراجعة أكبر من الحد.');
   const bytes=await file.arrayBuffer(),doc=JSON.parse(new TextDecoder().decode(bytes));
   const resume=doc?.kind==='letz-drill-split66-resume';
   if(resume&&(doc.schema!==1||typeof doc.planText!=='string'||doc.planText.length>1500000))throw Error('ملف الاستئناف غير صالح.');
   const planBytes=resume?new TextEncoder().encode(doc.planText):bytes;
   const digest=new Uint8Array(await crypto.subtle.digest('SHA-256',planBytes));
   const signature=Array.from(digest,x=>x.toString(16).padStart(2,'0')).join('');
   const p=validatePlan65(resume?JSON.parse(doc.planText):doc,api.cards());
   if(!api.available())throw Error('افتح الإدارة مجددًا.');
   const imported=resume?readProgress66(doc.report,p,signature):{};
   const next=mergeProgress66(identity===signature?results:{},imported);
   results=next;identity=signature;plan=p;save();
   out.textContent='تمت مطابقة النصوص وبصمات البطاقات'+(resume?' واستعادة الفحوص السابقة':'')+'. لم تُعدّل البطاقات أو نتائج التدريب.';
  }catch(e){out.textContent=String(e.message||e)}
  render();
 };
 $('split65-stop').onclick=()=>{stop=true;out.textContent='يتوقف الفحص بعد انتهاء العملية الحالية.';render()};
 $('split65-export').onclick=()=>{
  if(running||!api.canOpen()||!plan)return;
  const report={kind:'letz-drill-split65-audio-diagnostic',version:'0.66',date:new Date().toISOString(),planIdentity:identity,cardCount:plan.rows.length,results:Object.values(results),applied:false,notice:'ASR hypotheses only; not a card import.'};
  const u=URL.createObjectURL(new Blob([JSON.stringify(report,null,2)],{type:'application/json'})),a=document.createElement('a');a.href=u;a.download='Letz-Drill-Split-Review-V066-'+report.date.replace(/[:.]/g,'-')+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),5000);
 };
 $('split65-run').onclick=async()=>{
  if(running||!plan||!api.available()||!api.asrReady())return;
  let ticket;
  try{
   validatePlan65(plan,api.cards());
   ticket=api.start();running=true;stop=false;render();
   const model=key(),guard=()=>{api.guard(ticket);if(!api.asrReady()||key()!==model)throw Error('محرك الكلمات غير جاهز. أعد تشغيل المحرك نفسه ثم استأنف الفحص.');};
   for(const [i,row] of plan.rows.entries()){
    if(stop)break;guard();
    const id=model+':'+row.id;
    let r=results[id];
    if(r?.parts?.length===row.parts.length)continue;
    out.textContent='الفحص '+(i+1)+'/'+plan.rows.length+' · '+row.id+' · '+model;
    const archive=await api.archive(row);guard();
    if(!r){
     // Word timestamps repeatedly reached the engine deadline on the actual
     // phone. Use only its proven ordinary recognition path for all new rows.
     r={id:row.id,model,trackId:row.trackId,hash:row.hash,original:row.original,parent:null,method:'acoustic-draft-only',windows:row.parts.map(p=>p.trial),parts:[]};
     results[id]=r;save();
    }
    for(let j=r.parts.length;j<row.parts.length;j++){
     if(stop)break;guard();
     out.textContent='البطاقة '+(i+1)+'/'+plan.rows.length+' · المقطع '+(j+1)+'/'+row.parts.length+' · '+model;
     const text=row.parts[j].text,window=r.windows[j],v=await api.recognize(archive,window,text);
     if(v.error&&(!api.asrReady()||key()!==model)){r.lastError={index:j,message:v.error};save();throw Error(v.error)}
     guard();delete r.lastError;
     const comparison=v.error?null:strict65(text,v.text);
     r.parts.push({index:j,text,window,recognized:v.text||'',exact:!!comparison?.exact,comparison,error:v.error||null});
     r.status=outcome65(row,r.parts);save();render();
    }
   }
   out.textContent=stop?'توقف الفحص. استأنف أو صدّر النتائج.':'اكتمل فحص هذا المحرك. صدّر تقرير التقسيم وأرسله للمراجعة. لم تتغير أي بطاقة.';
  }catch(e){out.textContent='توقف مؤقتًا: '+String(e.message||e)+'. أعد فتح الإدارة أو تشغيل المحرك ثم استأنف.'}
  finally{running=false;stop=false;if(ticket!==undefined)api.finish();render()}
 };
 return {render,stop:()=>{if(running)stop=true}};
}

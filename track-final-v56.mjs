import {planAlignment54} from './track-align-v54.mjs';
import {finalEvidence56} from './track-final-evidence-v56.mjs';
const round=x=>Math.round(x*1000)/1000,key=w=>w.start.toFixed(3)+':'+w.end.toFixed(3);
const good=w=>w?.comparison&&!w.duplicate&&!w.likelyOther;
const sim=w=>w?.comparison?.similarity||0;
const rank=(a,b)=>sim(b)-sim(a)||b.comparison.matched-a.comparison.matched||a.comparison.edits-b.comparison.edits;
const err=e=>String(e?.message||e);
// These are trial points based on the actual V0.55 gaps/overlaps. Intermediate
// seam points are experimental (not automatically measured speech boundaries).
// A shared seam is tested on both sides; context-only windows never join the chain.
const trials={
 'b1-k2-049-006':[[23.306,24.268],[23.38,24.268],[23.306,24.15]],
 'b1-k2-049-009':[[27.338,29.476],[27.338,29.393],[27.45,29.35]],
 'b1-k2-049-014':[[42.356,43.056],[42.356,43.313],[42.372,43.57]],
 'b1-k2-049-017':[[50.954,54.824],[50.80,54.90],[50.864,54.879],[50.514,55.004]],
 'b1-k2-049-027':[[88.24,89.48],[87.89,89.48],[88.02,89.48],[88.12,89.48]],
 'b1-k2-049-032':[[100.212,101.279],[100.212,101.35],[100.10,101.279]],
 'b1-k3-063-013':[[40.973,44.475],[40.80,44.475],[40.70,44.475],[40.529,44.475]],
 'b1-k3-063-020':[[59.647,61.088],[59.487,61.088],[59.52,61.088],[59.56,61.088],[59.60,61.088]]
};
export function buildTrials56(t){
 const rows=t.rows.map(r=>({...r,windows:[],target:!!trials[r.id]}));
 const add=(r,start,end,kind,partners=[])=>{
  start=round(start);end=round(end);
  if(!r||start<0||end>t.duration+.0001||end-start<.25||end-start>20)return;
  const w={start,end,kind,partners};
  if(!r.windows.some(x=>key(x)===key(w)))r.windows.push(w);
 };
 for(let i=0;i<rows.length;i++){
  const r=rows[i];if(!r.target)continue;
  const l=rows[i-1],n=rows[i+1];
  for(const [a,b] of trials[r.id]){
   add(r,a,b,'target');
   if(l?.selected&&a<l.selected.end&&l.selected.end-a<1.6)add(l,l.selected.start,a,'shared-seam',[r.id]);
   if(n?.selected&&b>n.selected.start&&b-n.selected.start<1.6)add(n,b,n.selected.end,'shared-seam',[r.id]);
  }
  // Existing-material context only: neighboring expected sentences are used
  // for comparison, never synthesized or used as a replacement for a card.
  const a=l?.selected?.start??r.saved.start,b=n?.selected?.end??t.duration;
  const partners=[l?.selected?l.id:null,r.id,n?.selected?n.id:null].filter(Boolean);
  if(b>a&&b-a<=20)add(r,a,b,'context',partners);
 }
 return rows;
}
export async function planFinal56(lessons,options){
 const base=await planAlignment54(lessons,options);
 return base.map(t=>{
  const e=finalEvidence56.find(x=>x.trackId===t.trackId&&x.hash===t.hash);
  let error=t.error||null;
  if(!e||e.rows.length!==t.cards.length||e.rows.some((r,i)=>r.id!==t.cards[i].id))error='تقرير V0.55 لا يطابق هوية التسجيل أو البطاقات.';
  const rows=e?.rows?.map((r,i)=>({...r,text:error?null:t.cards[i].text,lesson:error?null:t.cards[i].lesson}))||[];
  return {trackId:t.trackId,hash:t.hash,duration:t.duration,error,rows:error?rows:buildTrials56({...t,rows})};
 });
}
function stats(c){
 if(!c||!Number.isInteger(c.expectedWords)||c.expectedWords<=0||!Number.isInteger(c.matched)||!Number.isInteger(c.edits))throw Error('مقارنة الكلمات غير صالحة');
 return {matched:c.matched,expectedWords:c.expectedWords,edits:c.edits,exact:!!c.exact,coverage:c.matched/c.expectedWords,similarity:Math.max(0,1-c.edits/Math.max(c.expectedWords,c.recognizedWords||0,1))};
}
function assess(row,t,v,compare,context){
 const comparison=stats(v.comparison);
 if(context)return {comparison,duplicate:false,likelyOther:null};
 const all=t.rows.filter(c=>c.id!==row.id).map(c=>({id:c.id,...stats(compare(c.text,v.text))})).sort((a,b)=>b.similarity-a.similarity||b.matched-a.matched);
 const b=all[0],second=all[1];
 return {comparison,duplicate:comparison.exact&&all.some(c=>c.exact),likelyOther:b?.matched>=3&&b.coverage>=.70&&b.similarity>=comparison.similarity+.20&&(!second||b.similarity>=second.similarity+.10)?b.id:null};
}
// Independent, resumable report for each model, identical physical windows.
export async function runFinalModel56(plan,{model,getAudio,verify,compare,stop=()=>false,onStep=()=>{},prior=null}){
 if(!['base','small'].includes(model))throw Error('اختر Base أو Small');
 const tracks=[];let stopped=false,processed=0;
 const total=plan.reduce((n,t)=>n+(t.error?0:t.rows.reduce((s,r)=>s+r.windows.length,0)),0);
 for(const t of plan){
  const old=prior?.model===model?prior.tracks.find(x=>x.trackId===t.trackId&&x.hash===t.hash):null;
  const report={trackId:t.trackId,hash:t.hash,error:t.error,rows:[]};tracks.push(report);
  if(t.error)continue;
  for(const r of t.rows.filter(x=>x.windows.length)){
   const row={id:r.id,clips:[]};report.rows.push(row);
   for(const w of r.windows){
    const prev=old?.rows.find(x=>x.id===r.id)?.clips.find(x=>key(x)===key(w)&&x.kind===w.kind);
    // Retry errors on a resumed run if the original model becomes available.
    if(prev&&!prev.error){row.clips.push(prev);processed++;continue}
    if(stop()){stopped=true;break}
    const c={...w,model};
    try{
     onStep({processed,total,trackId:t.trackId,id:r.id,win:w,model});
     const pcm=await getAudio({trackId:t.trackId,hash:t.hash},w);
     if(!(pcm instanceof Float32Array)||Math.abs(pcm.length/16000-(w.end-w.start))>.08||pcm.length<320)throw Error('مدة الصوت غير مطابقة');
     if(stop()){stopped=true;break}
     const target=w.kind==='context'?w.partners.map(id=>t.rows.find(x=>x.id===id).text).join(' '):r.text;
     const v=await verify(pcm,target);
     if(v?.model!==model||v.error||!v.text?.trim())throw Error(v?.error||'لم ينتج المحرك المحدد نصًا صالحًا');
     Object.assign(c,{model,text:v.text,...assess(r,t,v,compare,w.kind==='context')});
    }catch(e){c.error=err(e)}
    row.clips.push(c);processed++;
   }
  }
 }
 const clips=tracks.flatMap(t=>t.rows.flatMap(r=>r.clips));
 return {kind:'letz-drill-final-model-v56',model,plannedWindows:total,processedWindows:processed,errors:tracks.filter(t=>t.error).length+clips.filter(c=>c.error).length,stopped:stopped||processed<total,tracks};
}
function stableBase(w,old){
 if(!good(w)||w.model!=='base')return false;
 const a=w.comparison,b=old.comparison;
 return (!b.exact||a.exact)&&a.matched>=b.matched&&a.edits<=b.edits&&a.similarity>=b.similarity-1e-8;
}
function qualifies(w){
 if(!good(w))return false;
 const c=w.comparison;
 if(w.model==='small')return c.exact||(c.matched>=2&&c.coverage>=.75&&c.similarity>=.65);
 return c.exact||(c.matched>=2&&c.coverage>=.65&&c.similarity>=.55);
}
function options56(r){
 const old=r.previous;
 if(old){
  // Never trade away any of 66 selected intervals; neighbor edits require a
  // fresh Base comparison not worse than the historical Base metrics.
  return [{...old,evidence:'v55-selected',score:1.4*sim(old)+.35*old.comparison.coverage+.04},...r.tests.filter(w=>w.kind!=='context'&&stableBase(w,old)&&key(w)!==key(old)).map(w=>({...w,evidence:'fresh-base',score:1.4*sim(w)+.35*w.comparison.coverage}))];
 }
 return r.tests.filter(w=>w.kind==='target'&&qualifies(w)&&!(w.model==='small'&&r.tests.some(b=>b.model==='base'&&key(b)===key(w)&&(b.likelyOther||b.duplicate)))).map(w=>({...w,evidence:w.model==='base'?'fresh-base':'small-proposal',score:1.4*sim(w)+.35*w.comparison.coverage+(w.model==='base'?.04:0)}));
}
export function chooseFinal56(rows){
 let paths=[{end:0,rescued:0,score:0,selected:[]}];
 const better=(a,b)=>b.rescued-a.rescued||b.score-a.score;
 for(const r of rows){
  const next=r.previous?[]:paths.map(p=>({...p,selected:[...p.selected,null]}));
  for(const w of options56(r)){
   const prev=paths.filter(p=>p.end<=w.start+.000001).sort(better)[0];
   if(prev)next.push({end:w.end,rescued:prev.rescued+(r.previous?0:1),score:prev.score+w.score,selected:[...prev.selected,w]});
  }
  next.sort((a,b)=>a.end-b.end||better(a,b));paths=[];let best=null;
  for(const p of next)if(!best||better(p,best)<0){paths.push(p);best=p;}
 }
 const best=paths.sort(better)[0];
 return rows.map((r,i)=>{
  const selected=best?best.selected[i]:r.previous;
  return {...r,selected,status:!selected?'unresolved':!r.previous?'recovered':key(selected)!==key(r.previous)?'revised':'unchanged',chainFallback:!best};
 });
}
export function summarizeFinal56(plan,reports){
 const tracks=plan.map(t=>{
  if(t.error)return {trackId:t.trackId,hash:t.hash,error:t.error,rows:[]};
  const rows=t.rows.map(r=>{
   const tests=['base','small'].flatMap(model=>reports[model]?.tracks.find(x=>x.trackId===t.trackId&&x.hash===t.hash)?.rows.find(x=>x.id===r.id)?.clips||[]);
   const comparisons=r.windows.map(w=>{
    const b=tests.find(x=>x.model==='base'&&key(x)===key(w)),s=tests.find(x=>x.model==='small'&&key(x)===key(w));
    const status=!b||!s||b.error||s.error?'not-compared':b.comparison.exact&&s.comparison.exact?'both-exact':b.comparison.exact?'base-exact':s.comparison.exact?'small-exact':b.comparison.matched===s.comparison.matched&&b.comparison.edits===s.comparison.edits?'similar-metrics':'different';
    return {...w,status,base:b?.comparison||null,small:s?.comparison||null};
   });
   return {id:r.id,text:r.text,saved:r.saved,previous:r.selected,review:r.review,target:r.target,best:r.best,windows:r.windows,tests,comparisons};
  });
  return {trackId:t.trackId,hash:t.hash,error:null,rows:chooseFinal56(rows)};
 });
 const rows=tracks.flatMap(t=>t.rows),cs=rows.flatMap(r=>r.comparisons);
 return {kind:'letz-drill-final-boundaries-v56',baselineSource:'V0.55 user report: 66 selected, 8 unresolved; historical Base metrics',plannedCards:74,targetCards:8,models:Object.fromEntries(Object.entries(reports).filter(([k,v])=>v).map(([k,v])=>[k,{plannedWindows:v.plannedWindows,processedWindows:v.processedWindows,errors:v.errors,stopped:v.stopped}])),unchanged:rows.filter(r=>r.status==='unchanged').length,revised:rows.filter(r=>r.status==='revised').length,recovered:rows.filter(r=>r.status==='recovered').length,unresolved:rows.filter(r=>r.status==='unresolved').length,unavailable:74-rows.length,comparedWindows:cs.filter(c=>c.status!=='not-compared').length,bothExact:cs.filter(c=>c.kind!=='context'&&c.status==='both-exact').length,tracks};
}
export function reviewQueue56(plan,report,includeUnresolved=false){
 const current=new Map((report?.tracks||[]).flatMap(t=>t.rows).map(r=>[r.id,r]));
 const queue=[];
 for(const t of plan){if(t.error)continue;
  for(const r of t.rows){
   const now=current.get(r.id),chosen=now?.selected??r.selected;
   let selected=chosen,unresolved=false;
   if(!chosen&&r.target&&includeUnresolved){
    const opts=[...(now?.tests||[]).filter(w=>w.kind==='target'&&good(w)),...r.best.filter(good)].sort(rank);
    selected=opts[0]||r.saved;unresolved=true;
   }
   if(!selected||!(r.review||now?.status==='recovered'||now?.status==='revised'||unresolved))continue;
   queue.push({id:r.id,trackId:t.trackId,text:r.text,saved:r.saved,previous:r.selected,selected,unresolved,reviewKey:r.id+':'+key(selected),status:now?.status||'v55'});
  }
 }
 return queue;
}

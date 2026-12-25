import {planTrackAudit53} from './track-audit-v53.mjs';
import {alignmentEvidence54} from './track-align-evidence-v54.mjs';
import {tokens} from './word-check.mjs';
const round=x=>Math.round(x*1000)/1000,clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
const same=(a,b)=>Math.abs(a-b)<.001;
const err=e=>String(e?.message||e);
const key=w=>w.start.toFixed(3)+':'+w.end.toFixed(3);
const evidence=new Map(alignmentEvidence54.map(t=>[t.trackId,t]));
// Long contexts use measured quiet intervals, not a fixed shift of stored cuts.
// They cover each complete track in chronological order without overlaps.
export function contextWindows54(t){
 const out=[];let start=0;
 while(start<t.duration-.001){
  const goal=Math.min(t.duration,start+17);
  let end=goal;
  if(goal<t.duration){
   const choices=t.pauses.map(([a,b])=>({mid:(a+b)/2,d:b-a})).filter(p=>p.mid>=start+13&&p.mid<=Math.min(t.duration,start+20));
   choices.sort((a,b)=>(Math.abs(a.mid-goal)-.8*a.d)-(Math.abs(b.mid-goal)-.8*b.d));
   if(choices.length)end=choices[0].mid;
  }
  end=round(end);out.push({start,end});start=end;
 }
 return out;
}
export async function planAlignment54(lessons,options){
 const plan=await planTrackAudit53(lessons,options);
 return alignmentEvidence54.map(t=>{
  const cards=plan.filter(c=>c.trackId===t.trackId);
  const bad=cards.some(c=>c.error||c.hash!==t.hash);
  return {...t,cards,contexts:contextWindows54(t),error:bad?'بطاقة أو هوية الأرشيف غير مطابقة؛ لم يُقترح تعديل لهذا التسجيل.':null};
 });
}
// Context timestamps are model hypotheses. A segment with several words provides
// approximate positions by interpolation, NOT observed word boundaries.
export function timedWords54(contexts){
 const out=[];
 for(const c of contexts){
  if(c.error)continue;
  const raw=c.chunks||[],dur=c.end-c.start;
  let last=0;
  const valid=raw.length&&raw.every(s=>{
   const a=s.timestamp?.[0],b=s.timestamp?.[1];
   if(!Number.isFinite(a)||!Number.isFinite(b)||a<0||a<last-.12||b<=a||a>=dur||b>dur+.2||!tokens(s.text).length)return false;
   last=b;return true;
  });
  const segs=valid?raw:[{text:c.text,timestamp:[0,dur]}];
  for(const s of segs){
   const ws=tokens(s.text),[a,b]=s.timestamp;
   const start=c.start+clamp(a,0,dur),end=c.start+clamp(b,0,dur);
   ws.forEach((v,i)=>out.push({v,start:start+(end-start)*i/ws.length,end:start+(end-start)*(i+1)/ws.length,coarse:!valid||ws.length!==1}));
  }
 }
 return out;
}
// Strict token alignment across the WHOLE track. Only exact token matches
// become anchors; substitutions/deletions are not treated as spoken words.
export function alignTokens54(expected,recognized){
 const m=expected.length,n=recognized.length,cols=n+1;
 if(m>3000||n>5000)throw Error('سياق طويل بصورة غير متوقعة');
 const d=new Uint16Array((m+1)*cols);
 for(let i=0;i<=m;i++)d[i*cols]=i;
 for(let j=0;j<=n;j++)d[j]=j;
 for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)d[i*cols+j]=Math.min(d[(i-1)*cols+j]+1,d[i*cols+j-1]+1,d[(i-1)*cols+j-1]+(expected[i-1]===recognized[j-1].v?0:1));
 const map=Array(m).fill(null);let i=m,j=n;
 while(i||j){
  const v=d[i*cols+j];
  if(i&&j&&expected[i-1]===recognized[j-1].v&&v===d[(i-1)*cols+j-1]){map[--i]=recognized[--j];}
  else if(i&&j&&v===d[(i-1)*cols+j-1]+1){i--;j--}
  else if(i&&v===d[(i-1)*cols+j]+1)i--;
  else j--;
 }
 return map;
}
function snap(t,v){
 const nearby=t.pauses.map(([a,b])=>({mid:(a+b)/2,d:b-a})).filter(p=>Math.abs(p.mid-v)<=.65);
 nearby.sort((a,b)=>(Math.abs(a.mid-v)-.12*Math.min(a.d,1))-(Math.abs(b.mid-v)-.12*Math.min(b.d,1)));
 return nearby.length?round(nearby[0].mid):null;
}
export function generateCandidates54(t,contexts){
 const words=timedWords54(contexts),expected=t.cards.flatMap(c=>tokens(c.text)),mapping=alignTokens54(expected,words);
 let at=0;const rows=[];
 for(const card of t.cards){
  const count=tokens(card.text).length,matched=mapping.slice(at,at+count).map((w,i)=>w?{...w,i}:null).filter(Boolean);
  at+=count;
  const baseline=t.baseline.filter(b=>b.id===card.id);
  const windows=[];
  const add=(start,end,source,quietStart=false,quietEnd=false)=>{
   start=round(clamp(start,0,t.duration));end=round(clamp(end,0,t.duration));
   if(end-start<.25||end-start>19||windows.some(w=>same(w.start,start)&&same(w.end,end))||baseline.some(w=>Math.abs(w.start-start)<.08&&Math.abs(w.end-end)<.08))return;
   windows.push({start,end,source,quietStart,quietEnd});
  };
  if(matched.length>=Math.min(2,count)&&matched.length/Math.max(count,1)>=.42){
   const first=matched[0],last=matched.at(-1),step=clamp((last.end-first.start)/Math.max(1,last.i-first.i+1),.12,.48);
   // Missing edge words may justify a small *experimental* expansion; never
   // fill in those words or claim their timestamps are observed.
   const a=clamp(first.start-.09-Math.min(.7,step*first.i),0,t.duration);
   const b=clamp(last.end+.09+Math.min(.7,step*(count-last.i-1)),0,t.duration);
   const sa=snap(t,a),sb=snap(t,b);
   add(sa??a,sb??b,'sequence-pause',sa!==null,sb!==null);
   if(sa!==null||sb!==null)add(a,b,'sequence-estimate');
  }
  // Even if the contextual ASR has no anchors, try the pause-adjusted stored
  // window. It is an alternative, not a guess about a missing utterance.
  const saved=baseline.find(b=>b.role==='saved');
  if(saved&&saved.comparison.similarity<.97&&windows.length<2){
   const a=snap(t,saved.start),b=snap(t,saved.end);
   if(a!==null||b!==null)add(a??saved.start,b??saved.end,'saved-pause',a!==null,b!==null);
  }
  rows.push({id:card.id,text:card.text,anchors:matched.length,expectedWords:count,baseline,windows:windows.slice(0,2)});
 }
 return rows;
}
function stats(c){
 if(!c||!Number.isInteger(c.expectedWords)||c.expectedWords<=0||!Number.isInteger(c.matched)||!Number.isInteger(c.edits))throw Error('مقارنة الكلمات غير صالحة');
 return {matched:c.matched,expectedWords:c.expectedWords,edits:c.edits,exact:!!c.exact,strictExact:c.strict?.exact??c.exact,coverage:c.matched/c.expectedWords,similarity:Math.max(0,1-c.edits/Math.max(c.expectedWords,c.recognizedWords||0,1))};
}
function assess(row,t,v,compare){
 const comparison=stats(v.comparison);
 const alternatives=t.cards.filter(c=>c.id!==row.id).map(c=>({id:c.id,...stats(compare(c.text,v.text))})).sort((a,b)=>b.similarity-a.similarity||b.matched-a.matched);
 const best=alternatives[0];
 return {comparison,duplicate:comparison.exact&&alternatives.some(x=>x.exact),likelyOther:best?.matched>=3&&best.coverage>=.70&&best.similarity>=comparison.similarity+.20?best.id:null};
}
function candidateOptions(row){
 const saved=row.baseline.find(b=>b.role==='saved'),old=saved?.comparison;
 return [...row.baseline.map(b=>({...b,source:b.role==='saved'?'v53-saved':'v53-trial'})),...row.clips.filter(c=>!c.error)].filter(w=>{
  const q=w.comparison;
  if(!q||w.duplicate||w.likelyOther||(!q.exact&&(q.coverage<.65||q.similarity<.55)))return false;
  // A changed boundary must improve actual recognition, not merely be closer
  // to an interpolated timestamp. Exact saved cuts are protected from change.
  return w.source==='v53-saved'||(!old?.exact&&(!old||q.similarity>=old.similarity+.045||q.edits<old.edits&&q.similarity>=old.similarity));
 }).map(w=>({...w,utility:1.4*w.comparison.similarity+.35*w.comparison.coverage+(w.source==='v53-saved'?.04:0)}));
}
// Weighted ordered non-overlapping chain. Missing/ambiguous cards are explicitly
// left unassigned; never stretch adjacent clips to compensate.
export function chooseChain54(rows){
 const fixed=rows.flatMap(r=>r.baseline.filter(b=>b.role==='saved'&&b.comparison.exact&&!b.duplicate&&!b.likelyOther));
 let paths=[{end:0,score:0,selected:[]}];
 for(const row of rows){
  const opts=candidateOptions(row).filter(o=>!fixed.some(f=>f.id!==row.id&&f.start<o.end&&o.start<f.end));
  const next=paths.map(p=>({...p,selected:[...p.selected,null]}));
  for(const o of opts){
   const prev=paths.filter(p=>p.end<=o.start+.000001).sort((a,b)=>b.score-a.score)[0];
   if(prev)next.push({end:o.end,score:prev.score+o.utility,selected:[...prev.selected,o]});
  }
  next.sort((a,b)=>a.end-b.end||b.score-a.score);
  paths=[];let best=-Infinity;
  for(const p of next)if(p.score>best+1e-8){paths.push(p);best=p.score;}
 }
 const best=paths.sort((a,b)=>b.score-a.score)[0];
 return rows.map((r,i)=>{
  const selected=best?.selected[i]||null;
  return {...r,selected,status:!selected?'unresolved':selected.source==='v53-saved'?'retain':'review'};
 });
}
export async function runAlignment54(plan,{getAudio,timed,verify,compare,stop=()=>false,onStep=()=>{},prior=null}){
 const reports=[];let interrupted=false;
 const read=async(t,w)=>{
  const pcm=await getAudio({trackId:t.trackId,hash:t.hash},w);
  if(!(pcm instanceof Float32Array)||Math.abs(pcm.length/16000-(w.end-w.start))>.08||pcm.length<320)throw Error('مدة الصوت غير مطابقة');
  return pcm;
 };
 for(const t of plan){
  const old=prior?.tracks?.find(x=>x.trackId===t.trackId&&x.hash===t.hash);
  const report={trackId:t.trackId,hash:t.hash,plannedCards:t.cards.length,contextPlanned:t.contexts.length,contexts:[],rows:[],error:t.error};
  reports.push(report);
  if(t.error)continue;
  for(const w of t.contexts){
   const previous=old?.contexts?.find(c=>key(c)===key(w));
   if(previous){report.contexts.push(previous);continue}
   if(stop()){interrupted=true;break}
   const c={...w};
   try{
    onStep({trackId:t.trackId,stage:'context',index:report.contexts.length+1,total:t.contexts.length});
    const p=await read(t,w);if(stop()){interrupted=true;break}
    const v=await timed(p);
    if(v?.model!=='base'||v.error||!v.text?.trim())throw Error(v?.error||'لم ينتج Base نصًا صالحًا');
    const bounded=(v.chunks||[]).slice(0,500).map(s=>({text:String(s.text||''),timestamp:s.timestamp}));
    Object.assign(c,{model:'base',text:v.text,chunks:bounded});
   }catch(e){c.error=err(e)}
   report.contexts.push(c);
  }
  if(report.contexts.length!==t.contexts.length){interrupted=true;continue}
  // If any context was unreadable, don't align a discontinuous transcript as
  // though the missing audio were silence. Still retain baseline evidence.
  const rows=report.contexts.some(c=>c.error)?t.cards.map(c=>({id:c.id,text:c.text,anchors:0,expectedWords:tokens(c.text).length,baseline:t.baseline.filter(b=>b.id===c.id),windows:[]})):generateCandidates54(t,report.contexts);
  for(const r of rows){
   r.clips=[];
   for(const w of r.windows){
    const previous=old?.rows?.find(x=>x.id===r.id)?.clips?.find(c=>key(c)===key(w));
    if(previous){r.clips.push(previous);continue}
    if(stop()){interrupted=true;break}
    const c={...w};
    try{
     onStep({trackId:t.trackId,stage:'candidate',id:r.id,index:rows.indexOf(r)+1,total:rows.length});
     const p=await read(t,w);if(stop()){interrupted=true;break}
     const v=await verify(p,r.text);
     if(v?.model!=='base'||v.error||!v.text?.trim())throw Error(v?.error||'لم ينتج Base نصًا صالحًا');
     Object.assign(c,{model:'base',text:v.text,...assess(r,t,v,compare)});
    }catch(e){c.error=err(e)}
    r.clips.push(c);
   }
  }
  report.rows=chooseChain54(rows);
 }
 const rows=reports.flatMap(t=>t.rows),clips=rows.flatMap(r=>r.clips);
 const errors=reports.reduce((n,t)=>n+(t.error?1:0)+t.contexts.filter(c=>c.error).length,0)+clips.filter(c=>c.error).length;
 return {kind:'letz-drill-track-alignment-v54',asrModel:'base',baselineSource:'user V0.53 report; stored window metrics, not fresh ASR',timing:'context segment timestamps interpolated when needed; quiet intervals measured on original; all proposed intervals provisional',plannedCards:plan.reduce((n,t)=>n+t.cards.length,0),contextPlanned:reports.reduce((n,t)=>n+t.contextPlanned,0),contextProcessed:reports.reduce((n,t)=>n+t.contexts.length,0),candidatePlanned:rows.reduce((n,r)=>n+r.windows.length,0),candidateProcessed:clips.length,errors,stopped:interrupted,retain:rows.filter(r=>r.status==='retain').length,review:rows.filter(r=>r.status==='review').length,unresolved:rows.filter(r=>r.status==='unresolved').length,unavailable:plan.reduce((n,t)=>n+t.cards.length,0)-rows.length,tracks:reports};
}

import {planAlignment54} from './track-align-v54.mjs';
import {refinementEvidence55} from './track-refine-evidence-v55.mjs';
const round=x=>Math.round(x*1000)/1000,clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
const err=e=>String(e?.message||e),key=w=>w.start.toFixed(3)+':'+w.end.toFixed(3);
const good=w=>w?.comparison&&!w.duplicate&&!w.likelyOther;
const sim=w=>w?.comparison?.similarity||0;
const rank=(a,b)=>sim(b)-sim(a)||b.comparison.matched-a.comparison.matched||a.comparison.edits-b.comparison.edits;
const fits=(a,b)=>a.end<=b.start+.000001;
const dedup=ws=>[...new Map(ws.map(w=>[key(w),w])).values()];
function best(r){return r.selected||r.alternatives.filter(good).sort(rank)[0]||r.saved}
function pausesNear(t,target,radius=.55){
 return t.pauses.map(([a,b])=>({mid:round((a+b)/2),d:b-a})).filter(p=>Math.abs(p.mid-target)<=radius)
 .sort((a,b)=>(Math.abs(a.mid-target)-.15*Math.min(a.d,1))-(Math.abs(b.mid-target)-.15*Math.min(b.d,1)));
}
function inQuiet(t,x){return t.pauses.some(([a,b])=>a<=x&&x<=b)}
// Local neighboring windows; a seam is evaluated on both adjacent cards.
// Existing reports supply evidence, not automatically accepted time values.
export function candidatePlan55(t){
 const rows=t.rows.map((r,i)=>{
  const target=r.status==='unresolved';
  const neighbor=!target&&[t.rows[i-1],t.rows[i+1]].some(x=>x?.status==='unresolved');
  return {...r,target,neighbor,windows:[]};
 });
 const add=(r,a,b,label,priority,partner=null)=>{
  if(!r||( !r.target&&!r.neighbor))return;
  a=round(clamp(a,0,t.duration));b=round(clamp(b,0,t.duration));
  if(b-a<.25||b-a>16)return;
  const near=w=>Math.abs(w.start-a)<.035&&Math.abs(w.end-b)<.035;
  if(r.alternatives.some(near)||r.selected&&near(r.selected))return;
  const prev=r.windows.find(near);
  if(prev){if(priority>prev.priority)Object.assign(prev,{source:label,priority,partner});return;}
  r.windows.push({start:a,end:b,source:label,priority,partner,quietStart:inQuiet(t,a),quietEnd:inQuiet(t,b)});
 };
 for(const [i,r] of rows.entries()){
  if(!r.target&&!r.neighbor)continue;
  const left=rows[i-1],right=rows[i+1],b=best(r),l=left?best(left):{end:0},n=right?best(right):{start:t.duration};
  // Respect prior selected immediate neighbors or use the strongest observed
  // hypothesis for unresolved neighbors. A genuinely empty gap is tested only
  // against the expected text, never filled with synthesized audio.
  if(r.target){
   if(n.start-l.end>=.25&&n.start-l.end<=Math.max(3,Math.min(14,(b.end-b.start)*2+.8)))add(r,l.end,n.start,'neighbor-gap',110);
   if(!right)add(r,Math.max(l.end,t.duration-2.0),t.duration,'track-tail',104);
   const pstart=pausesNear(t,b.start)[0],pend=pausesNear(t,b.end)[0];
   const snapA=pstart?.mid??b.start,snapB=pend?.mid??b.end;
   add(r,snapA,snapB,'quiet-adjustment',94);
   // Try clipping either/both edges to the neighboring candidate. This is
   // especially useful when a good interval was rejected by the V0.54 chain.
   if(Math.abs(l.end-b.start)<=1.4)add(r,l.end,b.end,'neighbor-edge',108,left?.id);
   if(Math.abs(n.start-b.end)<=1.4)add(r,b.start,n.start,'neighbor-edge',108,right?.id);
   if(Math.abs(l.end-b.start)<=1.4&&Math.abs(n.start-b.end)<=1.4)add(r,l.end,n.start,'two-neighbor-edges',115);
   // Small trial alternatives for short, poorly recognized turns; not claims
   // that the expected words are present.
   add(r,b.start-.23,b.end+.23,'local-context',82);
   add(r,b.start-.35,b.end,'local-context',78);
   add(r,b.start,b.end+.35,'local-context',77);
   if(sim(b)<.5&&n.start>l.end&&n.start-l.end<5){
    const a=pausesNear(t,l.end,.40)[0]?.mid??l.end,z=pausesNear(t,n.start,.40)[0]?.mid??n.start;
    add(r,a,z,'quiet-gap',101);
    add(r,l.end-.16,n.start+.16,'expanded-gap',91);
   }
  }
 }
 for(let i=0;i<rows.length-1;i++){
  const l=rows[i],r=rows[i+1];
  if(!l.target&&!r.target)continue;
  const a=best(l),b=best(r);
  if(Math.abs(a.end-b.start)>1.65)continue;
  const mid=(a.end+b.start)/2,quiet=pausesNear(t,mid,.50)[0]?.mid;
  const seams=[{s:quiet??mid,p:103},{s:a.end,p:100},{s:b.start,p:99}];
  for(const {s,p} of seams){
   add(l,a.start,s,'joint-seam',p,r.id);
   add(r,s,b.end,'joint-seam',p,l.id);
  }
  // Also negotiate a shared boundary using a selected neighbor and a distinct
  // high-scoring alternative, then evaluate the two durations independently.
  for(const [x,y] of [[a,r.alternatives.filter(good).sort(rank)[0]],[l.alternatives.filter(good).sort(rank)[0],b]]){
   if(!x||!y||Math.abs(x.end-y.start)>1.0)continue;
   const mid2=(x.end+y.start)/2,s=pausesNear(t,mid2,.35)[0]?.mid??mid2;
   add(l,x.start,s,'joint-alternative',96,r.id);add(r,s,y.end,'joint-alternative',96,l.id);
  }
 }
 return rows.map(r=>({...r,windows:r.windows.sort((a,b)=>b.priority-a.priority||a.start-b.start||a.end-b.end).slice(0,r.target?7:4)}));
}
export async function planRefinement55(lessons,options){
 const base=await planAlignment54(lessons,options);
 return base.map(t=>{
  const e=refinementEvidence55.find(x=>x.trackId===t.trackId&&x.hash===t.hash);
  let error=t.error||null;
  if(!e||e.rows.length!==t.cards.length||e.rows.some((r,i)=>r.id!==t.cards[i].id))error='تقرير V0.54 لا يطابق هوية التسجيل أو البطاقات.';
  const rows=e?.rows?.map((r,i)=>({...r,text:error?null:t.cards[i].text,lesson:error?null:t.cards[i].lesson}))||[];
  return {trackId:t.trackId,hash:t.hash,duration:t.duration,pauses:t.pauses,error,rows:error?rows:candidatePlan55({...t,rows})};
 });
}
function stats(c){
 if(!c||!Number.isInteger(c.expectedWords)||c.expectedWords<=0||!Number.isInteger(c.matched)||!Number.isInteger(c.edits))throw Error('مقارنة الكلمات غير صالحة');
 return {matched:c.matched,expectedWords:c.expectedWords,edits:c.edits,exact:!!c.exact,strictExact:c.strict?.exact??c.exact,coverage:c.matched/c.expectedWords,similarity:Math.max(0,1-c.edits/Math.max(c.expectedWords,c.recognizedWords||0,1))};
}
function assess(row,t,v,compare){
 const comparison=stats(v.comparison);
 const alternatives=t.rows.filter(c=>c.id!==row.id).map(c=>({id:c.id,...stats(compare(c.text,v.text))})).sort((a,b)=>b.similarity-a.similarity||b.matched-a.matched||a.edits-b.edits);
 const b=alternatives[0],second=alternatives[1];
 return {comparison,duplicate:comparison.exact&&alternatives.some(x=>x.exact),likelyOther:b?.matched>=3&&b.coverage>=.70&&b.similarity>=comparison.similarity+.20&&(!second||b.similarity>=second.similarity+.10)?b.id:null};
}
function options55(r){
 const before=r.selected,q=before?.comparison;
 if(!r.target&&!r.neighbor&&before)return [{...before,evidence:'v54-selected',score:1.4*sim(before)+.35*q.coverage+.035}];
 const all=dedup([...r.alternatives.map(w=>({...w,evidence:'historical'})),...r.clips.filter(w=>!w.error).map(w=>({...w,evidence:'v55-base'})),...(before?[{...before,evidence:'v54-selected'}]:[])]);
 return all.filter(w=>{
  if(before&&key(w)===key(before))return true;
  if(!good(w))return false;
  const c=w.comparison;
  if(q){
   // Never sacrifice a previously assigned interval to rescue a neighbor.
   // Preserve exactness, matched count, edits and similarity; more conservative
   // than allowing a small quality regression to get more assignments.
   return (!q.exact||c.exact)&&c.matched>=q.matched&&c.edits<=q.edits&&c.similarity>=q.similarity-1e-8;
  }
  return c.exact||(c.matched>=2&&c.coverage>=.65&&c.similarity>=.55);
 }).map(w=>({...w,score:1.4*sim(w)+.35*w.comparison.coverage+(before&&key(w)===key(before)?.035:0)}));
}
// Lexicographic objective: keep ALL 57 previously selected cards assigned,
// then maximize recoveries, then recognition evidence. A row is skipped only
// if it had no selected interval in V0.54. No card may overlap its neighbor.
export function chooseRefinement55(rows){
 let paths=[{end:0,rescued:0,score:0,selected:[]}];
 const better=(a,b)=>b.rescued-a.rescued||b.score-a.score;
 for(const r of rows){
  const next=r.selected?[]:paths.map(p=>({...p,selected:[...p.selected,null]}));
  for(const w of options55(r)){
   const prev=paths.filter(p=>p.end<=w.start+.000001).sort(better)[0];
   if(prev)next.push({end:w.end,rescued:prev.rescued+(r.selected?0:1),score:prev.score+w.score,selected:[...prev.selected,w]});
  }
  next.sort((a,b)=>a.end-b.end||better(a,b));
  paths=[];let best=null;
  for(const p of next)if(!best||better(p,best)<0){paths.push(p);best=p;}
 }
 const best=paths.sort(better)[0];
 return rows.map((r,i)=>{
  const proposed=best?.selected[i]??(best?null:r.selected);
  return {...r,previous:r.selected,selected:proposed,status:!proposed?'unresolved':!r.selected?'recovered':key(proposed)!==key(r.selected)?'revised':'unchanged',chainFallback:!best};
 });
}
function serialRow(r){const {lesson,...rest}=r;return rest}
export async function runRefinement55(plan,{getAudio,verify,compare,stop=()=>false,onStep=()=>{},prior=null}){
 const tracks=[];let interrupted=false;
 const plannedWindows=plan.reduce((n,t)=>n+(t.error?0:t.rows.reduce((s,r)=>s+r.windows.length,0)),0);
 let processed=0;
 for(const t of plan){
  const prev=prior?.tracks?.find(x=>x.trackId===t.trackId&&x.hash===t.hash);
  const report={trackId:t.trackId,hash:t.hash,error:t.error,rows:[]};tracks.push(report);
  if(t.error)continue;
  const rows=[];
  for(const r of t.rows){
   const row={...serialRow(r),clips:[]};rows.push(row);
   for(const w of r.windows){
    const old=prev?.rows?.find(x=>x.id===r.id)?.clips?.find(c=>key(c)===key(w));
    if(old){row.clips.push(old);processed++;continue}
    if(stop()){interrupted=true;break;}
    const c={...w};
    try{
     onStep({processed,total:plannedWindows,trackId:t.trackId,id:r.id,win:w});
     const pcm=await getAudio({trackId:t.trackId,hash:t.hash},w);
     if(!(pcm instanceof Float32Array)||Math.abs(pcm.length/16000-(w.end-w.start))>.08||pcm.length<320)throw Error('مدة الصوت غير مطابقة');
     if(stop()){interrupted=true;break}
     const v=await verify(pcm,r.text);
     if(v?.model!=='base'||v.error||!v.text?.trim())throw Error(v?.error||'لم ينتج Base نصًا صالحًا');
     Object.assign(c,{model:'base',text:v.text,...assess(r,t,v,compare)});
    }catch(e){c.error=err(e)}
    row.clips.push(c);processed++;
   }
  }
  report.rows=chooseRefinement55(rows);
 }
 const rows=tracks.flatMap(t=>t.rows),clips=rows.flatMap(r=>r.clips);
 return {kind:'letz-drill-track-refinement-v55',asrModel:'base',baselineSource:'user V0.54 report (74 cards; 57 selected, 17 unresolved); prior metrics are historical',plannedCards:74,targetCards:17,neighborCards:plan.flatMap(t=>t.rows).filter(r=>r.neighbor).length,plannedWindows,processedWindows:processed,errors:tracks.filter(t=>t.error).length+clips.filter(c=>c.error).length,stopped:interrupted,unchanged:rows.filter(r=>r.status==='unchanged').length,revised:rows.filter(r=>r.status==='revised').length,recovered:rows.filter(r=>r.status==='recovered').length,unresolved:rows.filter(r=>r.status==='unresolved').length,unavailable:74-rows.length,tracks};
}
// Queue the V0.54 proposed intervals even if the V0.55 run has not started,
// then use the selected chain once available. Include every recovered or
// revised interval and retain review access to all original 25 proposals.
export function reviewQueue55(plan,report){
 const current=new Map((report?.tracks||[]).flatMap(t=>t.rows).map(r=>[r.id,r]));
 const queue=[];
 for(const t of plan){if(t.error)continue;
  for(const r of t.rows){
   const now=current.get(r.id),chosen=now?.selected??r.selected;
   if(!chosen||!(r.status==='review'||now?.status==='recovered'||now?.status==='revised'))continue;
   queue.push({id:r.id,trackId:t.trackId,text:r.text,saved:r.saved,previous:r.selected,selected:chosen,reviewKey:r.id+':'+key(chosen),status:now?.status||'v54'});
  }
 }
 return queue;
}

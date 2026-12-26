// Device-local summary. Never transmits individual cards, text, recordings, or raw attempts.
export const REPORT_ZONE='Europe/Luxembourg';
const fmt=new Intl.DateTimeFormat('en-CA',{timeZone:REPORT_ZONE,year:'numeric',month:'2-digit',day:'2-digit'});
export function day61(value){
 const d=new Date(value);if(!Number.isFinite(d.getTime()))return null;
 const p=Object.fromEntries(fmt.formatToParts(d).map(x=>[x.type,x.value]));return p.year+'-'+p.month+'-'+p.day;
}
export function shiftDay61(key,n){const d=new Date(key+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)}
export function monday61(key){const dow=new Date(key+'T12:00:00Z').getUTCDay();return shiftDay61(key,-((dow+6)%7))}
const ratio=r=>{
 const c=r?.lexical?.comparison;
 return r?.lexical?.status==='done'&&c&&Number.isInteger(c.matched)&&Number.isInteger(c.expectedWords)&&c.expectedWords>0&&c.matched>=0&&c.matched<=c.expectedWords?c.matched/c.expectedWords:null;
};
const finiteScore=v=>typeof v==='number'&&Number.isFinite(v)&&v>=0&&v<=1;
const emptyTrend=()=>({comparableCards:0,improved:0,stable:0,declined:0,meanChangePoints:null});
function paired(rows,metric,identity,legacy){
 const maps=new Map();
 for(const x of rows){
  const {lesson:l,row:r,cardId}=x;if(!l||legacy(l,r)||typeof r.referenceText==='string'&&r.referenceText!==l.text)continue;
  const ref=identity(l);
  if(r.reference61&&r.reference61!==ref)continue;
  let v,key;
  if(metric==='words'){
   v=ratio(r);if(v===null||!['tiny','base','small'].includes(r.lexical.model))continue;
   // Legacy entries accepted only if unchanged reference and consistent matcher/model.
   key=JSON.stringify([cardId,r.lexical.model,r.lexical.comparison.comparisonVersion||'legacy-strict',r.lexical.comparison.expectedWords]);
  }else{
   // Old IPA rows did not record an exact effective target fingerprint.
   // Do not infer that a changed IPA target or variant policy is comparable.
   v=r.prob;if(!finiteScore(v)||!r.reference61||!/^\w{64}$/.test(r.ipaTarget61||'')||r.asrOnly||r.manualOnly)continue;
   key=JSON.stringify([cardId,r.ipaTarget61]);
  }
  if(!maps.has(key))maps.set(key,[]);
  maps.get(key).push({...x,v});
 }
 const byCard=new Map();
 for(const items of maps.values()){
  items.sort((a,b)=>a.t-b.t);
  const a=items[0],b=items[items.length-1];
  if(a.day===b.day)continue; // changes on different calendar days only
  const p={delta:(b.v-a.v)*100,t:b.t};
  if(!byCard.has(a.cardId)||byCard.get(a.cardId).t<p.t)byCard.set(a.cardId,p);
 }
 if(!byCard.size)return emptyTrend();
 const values=[...byCard.values()].map(x=>x.delta);
 const improved=values.filter(x=>x>5+1e-8).length,declined=values.filter(x=>x< -5-1e-8).length;
 return {comparableCards:values.length,improved,stable:values.length-improved-declined,declined,meanChangePoints:Math.round(values.reduce((a,b)=>a+b,0)/values.length*10)/10};
}
function include(r,scope){return scope==='all'||r.role61==='learner'||scope==='legacy'&&r.role61!=='admin'}
export function buildProgress61({history,lessons,identity,legacy,scope='legacy',period='7',now=Date.now(),start=null,end=null}){
 const lookup=new Map(lessons.map(l=>[String(l.id),l])),today=day61(now);
 let undated=0;const dated=[];
 for(const [cardId,items] of Object.entries(history||{})){
  if(!Array.isArray(items))continue;
  for(const row of items){
   if(!row||typeof row!=='object'||!include(row,scope))continue;
   const t=Date.parse(row.time);
   if(!Number.isFinite(t)||t>now+5*60*1000){undated++;continue}
   dated.push({cardId,row,lesson:lookup.get(cardId),t,day:day61(t)});
  }
 }
 dated.sort((a,b)=>a.t-b.t);
 const from=start||(period==='all'?null:shiftDay61(today,-(period==='30'?29:6))),to=end||today;
 const selected=dated.filter(x=>(!from||x.day>=from)&&x.day<=to);
 const daily=new Map();for(const x of selected)daily.set(x.day,(daily.get(x.day)||0)+1);
 const chartStart=from||shiftDay61(to,-13);
 const days=[];for(let k=chartStart;k<=to&&days.length<31;k=shiftDay61(k,1))days.push({date:k,attempts:daily.get(k)||0});
 const past7=dated.filter(x=>x.day>=shiftDay61(today,-6)&&x.day<=today);
 const prev7=dated.filter(x=>x.day>=shiftDay61(today,-13)&&x.day<shiftDay61(today,-6));
 const last=dated.at(-1),lastIn=selected.at(-1);
 const complete=selected.filter(x=>ratio(x.row)!==null).length;
 return {scope,from,to,today,attempts:selected.length,cards:new Set(selected.map(x=>x.cardId)).size,activeDays:daily.size,
  completeWords:complete,ipaScores:selected.filter(x=>finiteScore(x.row.prob)&&!x.row.asrOnly&&!x.row.manualOnly).length,
  manual:selected.filter(x=>x.row.manualOnly).length,unverified:selected.filter(x=>['failed','queued','running','saving','discarded'].includes(x.row.lexical?.status)).length,
  legacyAttempts:selected.filter(x=>!['learner','admin'].includes(x.row.role61)).length,undated,
  lastActivity:last?new Date(last.t).toISOString():null,lastInPeriod:lastIn?.day||null,
  todayAttempts:dated.filter(x=>x.day===today).length,weekAttempts:past7.length,previousWeekAttempts:prev7.length,
  daily:days,words:paired(selected,'words',identity,legacy),ipa:paired(selected,'ipa',identity,legacy)};
}
export async function targetFingerprint61(target){
 if(!target||!globalThis.crypto?.subtle)return null;
 try{const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(target)));return [...new Uint8Array(hash)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch{return null}
}
// Server accepts only these aggregate properties; no card identifiers or scores per attempt.
export function weeklyPayload61(options,now=Date.now()){
 const today=day61(now),current=monday61(today),previous=shiftDay61(current,-7);
 return [current,previous].map(week=>{
  const r=buildProgress61({...options,now,start:week,end:shiftDay61(week,6)});
  return {week,attempts:r.attempts,cards:r.cards,activeDays:r.activeDays,completeWords:r.completeWords,
   ipaScores:r.ipaScores,manual:r.manual,unverified:r.unverified,legacyAttempts:r.legacyAttempts,
   lastActivity:r.lastInPeriod,daily:r.daily.map(d=>d.attempts),words:r.words,ipa:r.ipa};
 });
}
export function validEndpoint61(value){
 try{const u=new URL(String(value).trim());return u.protocol==='https:'&&u.hostname==='script.google.com'&&/^\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(u.pathname)&&!u.port&&!u.username&&!u.password&&!u.search&&!u.hash?u.href:null}catch{return null}
}

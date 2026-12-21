import {makeBookTarget} from './book-target.mjs';
const validNumber=(x,lo=0,hi=1)=>Number.isFinite(x)&&x>=lo&&x<=hi;
export const sameReference=(a,b)=>a&&b&&['text','ipa','start','end'].every(k=>a[k]===b[k]);
const samePrior=(a,b)=>sameReference(a,b)&&a.listeningOnly===b.listeningOnly&&a.reviewRevision===b.reviewRevision;
export function mergeReviewV09(patch,state,cat,lex,pilot){
 const fail=()=>{throw Error('مراجعة V0.9 لا تطابق بيانات V0.8 المحلية أو توجد تعديلات شخصية لاحقة. لم تتغير البطاقات.')};
 if(patch?.version!==3||patch.kind!=='letz-drill-private-review'||patch.chapter!=='A1.1-1'||!Array.isArray(cat.tracks)||Object.keys(patch.tracks||{}).length!==cat.tracks.length||![2,3].includes(state.reviewVersion))fail();
 const tracks={},all=[],seen=new Set();let count=0;
 for(const t of cat.tracks){
  const r=patch.tracks[t.id],old=state.tracks[t.id];
  if(!old||old.status!=='done'||!r||r.hash!==old.hash||!Array.isArray(r.cards)||!Array.isArray(old.cards)||r.cards.length!==old.cards.length||!r.coverage||!Array.isArray(r.coverage.gaps))fail();
  if(!validNumber(r.coverage.coveredSeconds,0,t.seconds+.1)||!validNumber(r.coverage.totalSeconds,0,t.seconds+.1)||r.coverage.gaps.length>30)fail();
  for(const g of r.coverage.gaps){if(!validNumber(g.start,0,t.seconds)||!validNumber(g.end,g.start,t.seconds+.1)||g.end<=g.start||typeof g.hypothesis!=='string'||g.hypothesis.length>500)fail()}
  const cards=[];
  for(const c of r.cards){
   const existing=old.cards.find(x=>x.id===c.id);
   if(!existing||seen.has(c.id)||!new RegExp('^auto-'+t.id+'-[0-9]+$').test(c.id)||c.trackId!==t.id||c.n!==t.n||c.hash!==r.hash||!validNumber(c.seconds,0,t.seconds+1)||Math.abs(c.seconds-t.seconds)>1||!validNumber(c.start,0,c.seconds)||!validNumber(c.end,c.start,c.seconds+.1)||c.end<=c.start||typeof c.text!=='string'||c.text.length>2000||typeof c.ipa!=='string'||typeof c.ar!=='string'||!Array.isArray(c.phonetics)||!Array.isArray(c.missing)||c.reviewRevision!==3||typeof c.listeningOnly!=='boolean'||c.eligible===c.listeningOnly||c.provisional||!c.previous||!c.audit||typeof c.audit.asrText!=='string'||typeof c.audit.reason!=='string')fail();
   if(c.audit.native&&(!validNumber(c.audit.native.prob)||!validNumber(c.audit.native.completeness)||!Array.isArray(c.audit.native.words)||c.audit.native.words.some(x=>!validNumber(x))))fail();
   if(c.audit.control&&!validNumber(c.audit.control.prob))fail();
   if(c.asrOnly&&(!c.listeningOnly||c.audit.screen!=='words'||!c.audit.exact||!c.text||!['P','S'].includes(c.editorial)||!c.timed||c.coarse||c.end-c.start>20))fail();
   if(c.eligible){if(!c.text||!c.ipa||!c.timed||c.coarse||c.end-c.start>20||!c.audit.native||!c.audit.control)fail();makeBookTarget(c.text,c.ipa,pilot,lex.phones)}
   // V0.9 deliberately retains IDs and original timings; prior attempts remain attached to identical scored references.
   if(c.text!==c.previous.text||c.start!==c.previous.start||c.end!==c.previous.end||(!c.previous.listeningOnly&&c.ipa!==c.previous.ipa))fail();
   if(state.reviewVersion===2&&!samePrior(existing,c.previous))fail();
   if(state.reviewVersion===3){cards.push(existing);all.push(existing)}
   else {const v={...c,approved:!!existing.approved};cards.push(v);all.push(v)}
   seen.add(c.id);count++;
  }
  tracks[t.id]={...old,cards,coverage:state.reviewVersion===3?old.coverage||r.coverage:r.coverage};
 }
 if(count!==223||seen.size!==223)fail();
 return {state:{...state,tracks,reviewVersion:3},all,superseded:[]};
}

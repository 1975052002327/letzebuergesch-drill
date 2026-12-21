import {makeBookTarget} from './book-target.mjs';
// Private, offline patch; validate against the exact local recording set.
export function mergeReview(patch,state,cat,lex,pilot){
 const fail=()=>{throw Error('ملف المراجعة لا يطابق الفصل المحلي أو بنيته غير صالحة. لم تُغيّر البطاقات.')};
 if(patch?.version!==1||patch.kind!=='letz-drill-private-review'||patch.chapter!=='A1.1-1'||Object.keys(patch.tracks||{}).length!==cat.tracks.length)fail();
 const tracks={},superseded=[],all=[];
 for(const t of cat.tracks){
  const r=patch.tracks[t.id],old=state.tracks[t.id];
  if(!old||old.status!=='done'||!r||r.hash!==old.hash||!Array.isArray(r.baseIds)||!Array.isArray(r.cards)||r.cards.length>300||!r.cards.length)fail();
  const base=new Set(r.baseIds),ids=new Set(r.cards.map(c=>c.id)),oldIds=new Set(old.cards.map(c=>c.id));
  if(base.size!==r.baseIds.length||ids.size!==r.cards.length||!(base.size===oldIds.size&&[...base].every(id=>oldIds.has(id))||ids.size===oldIds.size&&[...ids].every(id=>oldIds.has(id))))fail();
  const cards=[];
  for(const c of r.cards){
   if(typeof c.id!=='string'||!new RegExp('^auto-'+t.id+'-[0-9]+$').test(c.id)||c.trackId!==t.id||c.n!==t.n||c.hash!==r.hash||!Number.isFinite(c.seconds)||Math.abs(c.seconds-t.seconds)>1||!Number.isFinite(c.start)||!Number.isFinite(c.end)||c.start<0||c.end<=c.start||c.end>c.seconds+.1||typeof c.text!=='string'||c.text.length>2000||typeof c.ipa!=='string'||typeof c.ar!=='string'||!Array.isArray(c.missing)||!['P','S','U','L'].includes(c.editorial))fail();
   if(c.supersedes){if(!base.has(c.supersedes)||ids.has(c.supersedes))fail();superseded.push(c.supersedes)}
   if(c.eligible||c.provisional||c.approved){if(c.editorial!=='P'||!c.timed||c.coarse||c.end-c.start>20)fail();makeBookTarget(c.text,c.ipa,pilot,lex.phones)}
   // Re-import must not revert subsequently edited or newly approved cards.
   const existing=old.cards.find(x=>x.id===c.id);
   if(existing?.editorial&&existing.approved&&(existing.text!==c.text||existing.ipa!==c.ipa||existing.start!==c.start||existing.end!==c.end))fail();
   if(existing?.approved&&!c.approved&&!c.supersedes&&!c.eligible&&!c.provisional)fail();
   cards.push({...c,approved:!!(existing?.approved&&existing.text===c.text&&existing.ipa===c.ipa&&existing.start===c.start&&existing.end===c.end)});
  }
  for(const id of base)if(!ids.has(id)&&!superseded.includes(id))fail();
  tracks[t.id]={...old,cards};all.push(...cards);
 }
 return {state:{...state,tracks,reviewVersion:1},all,superseded};
}

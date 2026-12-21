import {mergeReviewV13} from './book-review-v13.mjs';
import {mergeReviewV11} from './book-review-v11.mjs';
import {mergeReviewV09} from './book-review-v09.mjs';
import {makeBookTarget} from './book-target.mjs';
export function mergeReview(patch,state,cat,lex,pilot){
 if(patch?.version===5)return mergeReviewV13(patch,state,cat,lex,pilot);
 if(state.reviewVersion===5)throw Error('لا يمكن استبدال مراجعة V0.13 بمراجعة أقدم.');
 if(patch?.version===4)return mergeReviewV11(patch,state,cat,lex,pilot);
 if(state.reviewVersion===4)throw Error('لا يمكن الرجوع بمراجعة قديمة بعد V0.11؛ البطاقات محفوظة.');
 if(patch?.version===3)return mergeReviewV09(patch,state,cat,lex,pilot);
 const fail=()=>{throw Error('ملف المراجعة لا يطابق الفصل المحلي أو توجد تعديلات لاحقة. لم تتغير البطاقات.')};
 if(state.reviewVersion===3||patch?.version!==2||patch.kind!=='letz-drill-private-review'||patch.chapter!=='A1.1-1'||Object.keys(patch.tracks||{}).length!==cat.tracks.length)fail();
 const tracks={},superseded=[],all=[];
 const signature=(x,y)=>x&&y&&['text','ipa','start','end'].every(k=>x[k]===y[k]);
 for(const t of cat.tracks){
  const r=patch.tracks[t.id],old=state.tracks[t.id];
  if(!old||old.status!=='done'||!r||r.hash!==old.hash||!Array.isArray(r.baseIds)||!Array.isArray(r.cards)||r.cards.length>300||!r.cards.length)fail();
  const base=new Set(r.baseIds),ids=new Set(r.cards.map(c=>c.id)),oldIds=new Set(old.cards.map(c=>c.id));
  const initial=base.size===oldIds.size&&[...base].every(id=>oldIds.has(id)),repeat=ids.size===oldIds.size&&[...ids].every(id=>oldIds.has(id));
  if(base.size!==r.baseIds.length||ids.size!==r.cards.length||(!initial&&!repeat))fail();
  const cards=[];
  for(const c of r.cards){
   if(typeof c.id!=='string'||!new RegExp('^auto-'+t.id+'-[0-9]+$').test(c.id)||c.trackId!==t.id||c.n!==t.n||c.hash!==r.hash||!Number.isFinite(c.seconds)||Math.abs(c.seconds-t.seconds)>1||!Number.isFinite(c.start)||!Number.isFinite(c.end)||c.start<0||c.end<=c.start||c.end>c.seconds+.1||typeof c.text!=='string'||c.text.length>2000||typeof c.ipa!=='string'||typeof c.ar!=='string'||!Array.isArray(c.missing)||!['P','S','U','L'].includes(c.editorial)||c.reviewRevision!==2||typeof c.listeningOnly!=='boolean'||!c.supersedes||!base.has(c.supersedes)||ids.has(c.supersedes)||superseded.includes(c.supersedes))fail();
   if(c.eligible===c.listeningOnly||c.provisional)fail();
   if(c.eligible){if(c.editorial!=='P'||!c.timed||c.coarse||c.approx||c.end-c.start>20)fail();makeBookTarget(c.text,c.ipa,pilot,lex.phones)}
   const existing=old.cards.find(x=>x.id===(initial?c.supersedes:c.id));
   if(!existing||initial&&!signature(existing,c.previous))fail();
   if(repeat){cards.push(existing);all.push(existing);continue}
   superseded.push(c.supersedes);
   const v={...c,approved:!!existing.approved};cards.push(v);all.push(v);
  }
  if(initial&&[...base].some(id=>!superseded.includes(id)))fail();
  tracks[t.id]={...old,cards};
 }
 return {state:{...state,tracks,reviewVersion:2},all,superseded};
}

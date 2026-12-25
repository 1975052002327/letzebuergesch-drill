import {planFinal56} from './track-final-v56.mjs';
import {evidence57,evidence57Summary} from './track-review-evidence-v57.mjs';
export {evidence57Summary};
const round=x=>Math.round(x*1000)/1000;
const same=(a,b)=>a&&b&&Math.abs(a.start-b.start)<.000001&&Math.abs(a.end-b.end)<.000001;
const valid=(w,d)=>w&&Number.isFinite(w.start)&&Number.isFinite(w.end)&&w.start>=0&&w.end<=d+.000001&&w.end-w.start>=.12&&w.end-w.start<=20;
const specs=new Map(evidence57.flatMap(t=>t.rows.map(r=>[r.id,{...r,trackId:t.trackId,hash:t.hash}])));
export const empty57=()=>({drafts:{},applied:{},notes:{}});
export function state57(s){
 return {drafts:s?.drafts&&typeof s.drafts==='object'?s.drafts:{},applied:s?.applied&&typeof s.applied==='object'?s.applied:{},notes:s?.notes&&typeof s.notes==='object'?s.notes:{}};
}
export function matches57(l,r){
 const s=specs.get(l?.id);
 return !!s&&r?.id===l.id&&r.hash===s.hash&&l.hash===s.hash&&l.trackId===s.trackId&&r.text===l.text&&same(r.original,s.saved)&&same(l,s.saved)&&valid(r,l.seconds);
}
// Raw chapter records remain untouched; only an explicitly approved local overlay changes playback.
export function effective57(l,state){
 const r=state57(state).applied[l.id];
 return matches57(l,r)?{...l,start:r.start,end:r.end,boundary57Original:{start:l.start,end:l.end}}:l;
}
export async function planReview57(lessons,options){
 const originals=lessons.map(l=>l.boundary57Original?{...l,...l.boundary57Original}:l);
 const plan=await planFinal56(originals,options);
 return plan.map(t=>{
  const e=evidence57.find(x=>x.trackId===t.trackId&&x.hash===t.hash);
  let error=t.error||null;
  if(!e||e.rows.length!==t.rows.length||e.rows.some((r,i)=>r.id!==t.rows[i].id))error='تقرير V0.56 لا يطابق قائمة التسجيل.';
  // A full-track mapping is required; unknown cards may otherwise overlap.
  if(originals.filter(l=>l.trackId===t.trackId).length!==t.rows.length)error='عدد بطاقات التسجيل لا يطابق التقرير.';
  return {trackId:t.trackId,hash:t.hash,duration:t.duration,error,rows:error?[]:e.rows.map((r,i)=>({...r,trackId:t.trackId,hash:t.hash,text:t.rows[i].text,lesson:t.rows[i].lesson,duration:t.duration}))};
 });
}
export function reviewRows57(plan,mode='priority'){
 const rows=plan.filter(t=>!t.error).flatMap(t=>t.rows);
 const priority=r=>r.status==='unresolved'?0:r.status==='recovered'?1:r.status==='revised'?2:3;
 return rows.filter(r=>mode==='all'||mode==='review'&&(r.review||r.target||r.status==='revised')||mode==='priority'&&priority(r)<3).sort((a,b)=>priority(a)-priority(b));
}
export function candidates57(r){
 const arr=[];
 const add=(w,label,rank=0)=>{
  if(!valid(w,r.duration)||w.kind==='context')return;
  const old=arr.find(x=>same(x,w));
  if(old){if(rank>0&&old.rank<rank){old.label+=' · '+label;old.rank=rank}return}
  arr.push({start:w.start,end:w.end,label,rank});
 };
 const metric=w=>w.comparison?' '+w.comparison.matched+'/'+w.comparison.expectedWords:'';
 add(r.selected,'اقتراح V0.56'+metric(r.selected||{}));
 add(r.saved,'الحدود الأصلية'+metric(r.saved));
 for(const m of ['small','base']){
  const opts=r.tests.filter(w=>w.model===m&&w.kind!=='context'&&!w.duplicate&&!w.likelyOther).sort((a,b)=>(b.comparison?.similarity||0)-(a.comparison?.similarity||0));
  for(const w of opts.slice(0,2))add(w,m==='small'?'Small'+metric(w):'Base'+metric(w),1);
 }
 add(r.previous,'اقتراح V0.55'+metric(r.previous||{}));
 for(const w of r.best.slice(0,2))if(!w.duplicate&&!w.likelyOther)add(w,'اقتراح سابق'+metric(w));
 return arr;
}
export function makeDraft57(r,w){
 const d={id:r.id,hash:r.hash,text:r.text,original:{start:r.saved.start,end:r.saved.end},start:round(w.start),end:round(w.end),date:new Date().toISOString(),kind:'manual-listening-confirmed'};
 if(!valid(d,r.duration)||!matches57(r.lesson,d))throw Error('الحدود أو هوية البطاقة غير صالحة.');
 return d;
}
export function proposed57(r,state){const s=state57(state);return [s.drafts[r.id],s.applied[r.id]].find(x=>matches57(r.lesson,x))||r.saved}
export function conflicts57(plan,state){
 const s=state57(state),issues=[],rows=plan.filter(t=>!t.error).flatMap(t=>t.rows),map=new Map(rows.map(r=>[r.id,r]));
 const touched=new Set(Object.keys(s.drafts));
 for(const [id,d] of Object.entries(s.drafts))if(!map.has(id)||!matches57(map.get(id).lesson,d))issues.push({ids:[id],reason:'هوية أو توقيت غير صالح'});
 for(const t of plan.filter(t=>!t.error)){
  if(!t.rows.some(r=>touched.has(r.id)))continue;
  for(let i=1;i<t.rows.length;i++){
   const a=t.rows[i-1],b=t.rows[i],x=proposed57(a,s),y=proposed57(b,s);
   if(x.end>y.start+.000001)issues.push({ids:[a.id,b.id],reason:'تداخل أو انعكاس ترتيب',seconds:round(x.end-y.start)});
  }
 }
 return issues;
}
export function commit57(plan,state){
 const s=state57(state);
 if(!Object.keys(s.drafts).length)throw Error('لم تحفظ حدودًا للمراجعة.');
 const issues=conflicts57(plan,s);
 if(issues.length)throw Error('لا يمكن الاعتماد: '+issues[0].ids.join(' / ')+' — '+issues[0].reason);
 return {...s,applied:{...s.applied,...s.drafts},drafts:{}};
}

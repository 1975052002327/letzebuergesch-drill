// Three exact source references from the user's V0.50 report.
// Alternatives are temporary tests based on measured pauses in the uploaded
// originals, not pre-approved edits or verified boundaries.
const specs=[
 {id:'b1-k1-009-001',word:'Kumar',index:1,trackId:'B1-K1-009',hash:'febc8dd86f574f62b96e7ee2a136ad72eb5b91afe57c5bb77c96774739a06fa0',start:2.7,end:5.81,alternative:[6.34,9.71],context:[3.35,10.05],previous:0,expected:'De Kumar ass an Indie gebuer an opgewuess.'},
 {id:'b1-k2-049-026',word:'O.k.',index:0,trackId:'B1-K2-049',hash:'8cf0b45a1f6ef47b6938db72c9fb20fa4b4f021219130fc738cda310df1dfae7',start:80.652,end:82.608,alternative:[82.70,84.63],context:[80.40,85.02],previous:1,expected:'O.k., da si Knippercher wierklech keng gutt Iddi.'},
 {id:'b1-k3-063-001',word:'112',index:5,trackId:'B1-K3-063',hash:'5c11e941f789b98a8e40846203a0a4c6c2cfa18d5ed1471d0a1c678ee405e0b8',start:7.9,end:9.304,alternative:[8.52,12.25],context:[8.52,16.75],previous:0,expected:'Gudde Moien, hei ass den 112.'}
];
export const boundaryLabels51=Object.freeze({original:'الحدود المحفوظة',alternative:'نافذة بديلة مؤقتة',context:'نافذة سياق — قد تشمل كلامًا آخر'});
const reason=e=>String(e?.message||e);
const same=(a,b)=>Number.isFinite(a)&&Math.abs(a-b)<.00001;
const valid=x=>Number.isFinite(x)&&x>=0&&x<=1;
export function boundaryCases51(lessons,{auditor,makeTarget,invalid=()=>false}={}){
 return specs.map(s=>{
  const l=lessons.find(x=>x.id===s.id);
  if(!l||!l.autoCard||invalid(l)||l.trackId!==s.trackId||l.hash!==s.hash||l.text!==s.expected||!same(l.start,s.start)||!same(l.end,s.end)||l.reviewV13?.ranges)
   return {id:s.id,word:s.word,error:'البطاقة أو الأرشيف أو الحدود لا تطابق التقرير السابق؛ لم تُختبر'};
  const sameTrack=lessons.filter(x=>x.id!==l.id&&x.trackId===l.trackId&&x.hash===l.hash).sort((a,b)=>a.start-b.start);
  const previous=sameTrack.filter(x=>x.end<=l.start).at(-1),next=sameTrack.find(x=>x.start>=l.end);
  const windows=[['original',[s.start,s.end]],['alternative',s.alternative],['context',s.context]].map(([role,[start,end]])=>({role,start,end}));
  const a=auditor?.card(l),w=a?.words[s.index];
  let targets=[],ipaReason='لا يوجد هدف IPA كامل موثوق من القاموس أو البدائل الحالية.';
  if(w?.values?.length&&w.values.length<=3&&!a.words.some((q,i)=>i!==s.index&&(!q.ipa||['missing','ambiguous','nonword'].includes(q.status)))){
   for(const ipa of w.values){
    try{targets.push({ipa,target:makeTarget(l.text,a.words.map((x,i)=>i===s.index?ipa:x.ipa).join(' '))})}
    catch(e){targets.push({ipa,error:reason(e)})}
   }
   ipaReason='اختبار البدائل المتاحة للجملة نفسها فقط؛ لا يعني صحة الحدود.';
  }
  return {id:l.id,word:s.word,lesson:l,previous:previous?{id:previous.id,text:previous.text}:null,next:next?{id:next.id,text:next.text}:null,windows,targets,ipaReason};
 });
}
const summarize=c=>c?{matched:c.matched,expectedWords:c.expectedWords,edits:c.edits,exact:c.exact,strict:c.strict??null}:null;
export async function runBoundaries51(cases,{getAudio,verify,score,compare,stop=()=>false,onStep=()=>{}}){
 const rows=[];
 for(const item of cases){
  if(stop())break;
  const row={id:item.id,word:item.word,level:'B1',clips:[]};rows.push(row);
  if(item.error){row.error=item.error;continue}
  const {lesson:l,previous,next,windows,targets,ipaReason}=item;
  Object.assign(row,{text:l.text,trackId:l.trackId,original:{start:l.start,end:l.end},previous,next,ipaReason});
  for(const window of windows){
   if(stop())break;
   const clip={...window,asr:null,ipa:[]};row.clips.push(clip);
   let samples;
   try{
    onStep(row,window,'audio');
    samples=await getAudio({...l,start:window.start,end:window.end});
    if(!(samples instanceof Float32Array)||samples.length<800||samples.length>16000*15)throw Error('المقطع خارج حدود العينة');
    clip.seconds=samples.length/16000;
    if(Math.abs(clip.seconds-(window.end-window.start))>.08)throw Error('طول المقطع المقروء غير مطابق للنافذة المطلوبة');
   }catch(e){clip.audioError=reason(e);continue}
   if(stop())break;
   try{
    onStep(row,window,'asr');const v=await verify(samples.slice(),l.text);
    if(v?.error||!v?.text?.trim()||!v.comparison)throw Error(v?.error||'لا يوجد نص تعرف صالح');
    clip.asr={model:v.model,text:v.text,againstTarget:summarize(v.comparison),againstPrevious:previous?summarize(compare(previous.text,v.text)):null,againstNext:next?summarize(compare(next.text,v.text)):null,elapsedMs:v.elapsedMs};
   }catch(e){clip.asr={error:reason(e)}}
   if(stop())break;
   for(const t of targets){
    if(stop())break;
    const r={candidate:t.ipa};clip.ipa.push(r);
    if(!t.target){r.error=t.error;continue}
    try{
     onStep(row,window,'ipa');const v=await score(samples.slice(),t.target);
     if(!valid(v?.prob)||!valid(v?.completeness))throw Error('درجات IPA غير صالحة');
     r.whole=v.prob;r.completeness=v.completeness;
    }catch(e){r.error=reason(e)}
   }
   // Explicitly classify a context window even if it matches all words.
   clip.note=window.role==='context'?'سياق أوسع؛ لا يُعامل كحدود مقترحة':clip.asr?.againstTarget?.exact?'تطابق كتابي فقط؛ تحتاج الحدود استماعًا بشريًا':'لم يثبت التطابق؛ قد تكون حدودًا أو تعرفًا غير دقيق';
  }
  const a=row.clips.find(c=>c.role==='original')?.asr?.againstTarget,b=row.clips.find(c=>c.role==='alternative')?.asr?.againstTarget;
  row.comparison=a&&b&&a.expectedWords===b.expectedWords?{originalMatched:a.matched,alternativeMatched:b.matched,expectedWords:a.expectedWords,improvement:b.matched-a.matched}:null;
 }
 return {planned:cases.length,completedCards:rows.filter(r=>r.clips.length===3&&r.clips.every(c=>c.asr&&!c.asr.error)).length,completedWindows:rows.flatMap(r=>r.clips).filter(c=>c.asr&&!c.asr.error).length,ipaWindows:rows.flatMap(r=>r.clips).filter(c=>c.ipa.some(p=>valid(p.whole))).length,errors:rows.filter(r=>r.error).length+rows.flatMap(r=>r.clips).filter(c=>c.audioError||c.asr?.error).length,stopped:stop(),rows};
}

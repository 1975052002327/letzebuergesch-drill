// Diagnostic only, using the existing archived recording and current engines.
// Word recognition and general IPA confidence are distinct signals, not verification.
import {tokens as strictTokens,compareWords} from './word-check.mjs';
const split=s=>String(s||'').trim().split(/\s+/u).filter(Boolean);
const err=e=>String(e?.message||e);
const finite01=x=>Number.isFinite(x)&&x>=0&&x<=1?x:null;
const track=l=>l.autoCard?l.trackId:l.audio;
// Older A1 chapter-one cards have track IDs but no chapter number.
export function probeLevel(l){
 if(!l.privateBook)return 'LOD';
 if(/^A1(?:-|$)/.test(l.trackId||'')||/^auto-A1-/.test(l.id||''))return 'A1.1';
 if(/^A2(?:-|$)/.test(l.trackId||''))return 'A2.1';
 if(/^B1(?:-|$)/.test(l.trackId||''))return 'B1';
 return Number.isInteger(l.chapter)?l.chapter<=7?'A1.1':l.chapter<=15?'A2.1':'B1':'غير محدد';
}
const level=probeLevel;
function eligible(l,invalid){
 if(!l||invalid(l)||!l.text||split(l.text).length>14)return false;
 return l.autoCard?Boolean(l.trackId&&l.hash&&Number.isFinite(l.start)&&Number.isFinite(l.end)&&l.end-l.start>=.25&&l.end-l.start<=12):!l.privateBook&&Boolean(l.audio);
}
function options(l,o,auditor,makeTarget){
 const a=auditor.card(l),focus=a.words[o.wordIndex];
 if(!focus||focus.word!==o.word)return {reason:'موضع الكلمة غير مطابق',targets:[]};
 if(!o.values.length)return {reason:'لا توجد قراءة مرجعية؛ لا يُنشأ IPA تخميني',targets:[]};
 if(o.values.length>3)return {reason:'أكثر من 3 بدائل؛ يُترك للمراجعة السمعية',targets:[]};
 if(a.words.some((w,i)=>i!==o.wordIndex&&(w.status==='missing'||w.status==='ambiguous'||!w.ipa||w.status==='nonword')))
  return {reason:'IPA السياق غير مكتمل؛ لا يُملأ نقص أو يُحذف جزء',targets:[]};
 const targets=o.values.map(ipa=>{
  try{
   return {ipa,target:makeTarget(l.text,a.words.map((w,i)=>i===o.wordIndex?ipa:w.ipa).join(' '))};
  }catch(e){return {ipa,error:err(e)}}
 });
 return {reason:'بدائل لغوية من التقرير، اختبار تجريبي على السياق نفسه',targets};
}
// Cap at 12 original cards, no repeated track or written focus word.
// Prioritize a few testable variants, then representative unresolved categories.
export function preparePriorityProbe(lessons,queue,{auditor,makeTarget,invalid=()=>false}){
 const lookup=new Map(lessons.map(l=>[l.id,l])),pool=[];
 for(const o of queue){
  const lesson=lookup.get(o.cardId);
  if(!eligible(lesson,invalid))continue;
  pool.push({o,lesson,t:null});
 }
 const chosen=[],usedTracks=new Set(),usedKeys=new Set();
 const canUse=x=>!usedTracks.has(track(x.lesson))&&!usedKeys.has(x.o.key);
 const add=x=>{
  if(!x||!canUse(x)||chosen.length>=12)return false;
  x.t??=options(x.lesson,x.o,auditor,makeTarget);
  chosen.push({lesson:x.lesson,o:x.o,...x.t,level:level(x.lesson)});
  usedTracks.add(track(x.lesson));usedKeys.add(x.o.key);return true;
 };
 // Candidate cases should have at least two testable actual variants;
 // no fabricated or synthesized audio or foreign controls.
 for(const x of pool){
  if(chosen.length>=3)break;
  if(!canUse(x)||x.o.values.length<2||x.o.values.length>3)continue;
  x.t??=options(x.lesson,x.o,auditor,makeTarget);
  if(x.t.targets.filter(t=>t.target).length>=2)add(x);
 }
 for(const [cats,n] of [[['other'],3],[['compound','article'],2],[['name','french'],2],[['number','date','number-sequence','time','abbreviation'],2]]){
  let got=0;
  for(const x of pool){
   if(got>=n||chosen.length>=12)break;
   if(cats.includes(x.o.category)&&add(x))got++;
  }
 }
 for(const x of pool){if(chosen.length>=12)break;add(x)}
 return chosen;
}
function focusComparison(l,o,transcript){
 const pieces=split(l.text);
 // ASR tokenization differs for numbers, hyphens, and spelling lists.
 // No word-index claim where token boundaries are not one-to-one.
 if(pieces.some(w=>strictTokens(w).length!==1))return {status:'not-aligned'};
 const c=compareWords(l.text,transcript),op=c.ops.find(x=>x.type!=='extra'&&x.index===o.wordIndex);
 return op?{status:op.type,expected:op.expected,recognized:op.recognized??null}:{status:'not-aligned'};
}
export async function runPriorityProbe(sample,{getAudio,verify,score,stop=()=>false,onStep=()=>{}}){
 const rows=[];
 for(const item of sample){
  if(stop())break;
  const {lesson:l,o,targets,reason,level}=item;
  const row={cardId:l.id,level,category:o.category,word:o.word,wordIndex:o.wordIndex,trackId:l.trackId??null,start:l.start??null,end:l.end??null,seconds:null,asr:null,ipa:[],ipaReason:reason};
  rows.push(row);
  onStep(rows.length,sample.length,'audio',row);
  let samples=null;
  try{
   samples=await getAudio(l);
   if(!(samples instanceof Float32Array)||samples.length<800||samples.length>16000*15)throw Error('المقطع خارج حدود العينة (15 ثانية)');
   row.seconds=samples.length/16000;
  }catch(e){row.audioError=err(e);continue}
  if(stop()){row.cancelled=true;break}
  try{
   onStep(rows.length,sample.length,'asr',row);
   const v=await verify(samples.slice(),l.text);
   if(v?.error||!v?.text?.trim()||!v.comparison)throw Error(v?.error||'لا يوجد نص تعرف صالح');
   const c=v.comparison;
   row.asr={model:v.model,text:v.text,matched:c.matched,expectedWords:c.expectedWords,exact:c.exact,strict:c.strict??null,focus:focusComparison(l,o,v.text),elapsedMs:Number.isFinite(v.elapsedMs)?v.elapsedMs:null};
  }catch(e){row.asr={error:err(e)}}
  if(stop()){row.cancelled=true;break}
  for(const t of targets){
   if(stop()){row.cancelled=true;break}
   const r={candidate:t.ipa};row.ipa.push(r);
   if(!t.target){r.error=t.error||'الهدف غير مدعوم';continue}
   try{
    onStep(rows.length,sample.length,'ipa',row);
    const v=await score(samples.slice(),t.target);
    r.whole=finite01(v?.prob);r.completeness=finite01(v?.completeness);
    if(r.whole===null||r.completeness===null)throw Error('نتيجة IPA غير صالحة');
    // Whole-sentence and focused word confidence; do not align by text if
    // output has a different number/order of words.
    r.focus=Array.isArray(v.words)&&v.words.length===t.target.words.length&&v.words.every((w,i)=>w.text===t.target.words[i].text)?finite01(v.words[o.wordIndex]?.prob):null;
   }catch(e){r.error=err(e)}
  }
  samples=null;
 }
 return {planned:sample.length,completedASR:rows.filter(r=>r.asr&&!r.asr.error).length,asrExact:rows.filter(r=>r.asr?.exact===true).length,
  candidateCards:rows.filter(r=>r.ipa.some(p=>!p.error&&Number.isFinite(p.whole))).length,
  multipleCandidateCards:rows.filter(r=>r.ipa.filter(p=>!p.error&&Number.isFinite(p.whole)).length>=2).length,
  errors:rows.filter(r=>r.audioError||r.asr?.error).length,stopped:stop(),rows};
}

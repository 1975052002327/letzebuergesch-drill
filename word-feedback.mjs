import {tokens} from './word-check.mjs';
import {validEquivalentOp} from './smart-language.mjs';
// Display-only heuristic. Do not combine scores, change the ASR comparison,
// or treat a disagreement as evidence of a learner's pronunciation mistake.
export const signals={
 good:{label:'اتفاق إيجابي · مطابقة ونطق ≥ 80%'},
 review:{label:'اختلاف المؤشرين · راجع السماع'},
 weak:{label:'المؤشران ضعيفان · راجع السماع'},
 neutral:{label:'لا يكفي المؤشران للحكم'}
};
export function jointSignals(reference,words,comparison){
 const expected=tokens(reference);
 const out=new Map();
 if(!Array.isArray(words)||!Array.isArray(comparison?.ops)||expected.length!==words.length||comparison.expectedWords!==expected.length)return out;
 if(!words.every((w,i)=>{const a=tokens(w.text);return a.length===1&&a[0]===expected[i]}))return out;
 for(const op of comparison.ops){
  if(op.type==='extra'||op.expected!==expected[op.index])continue;
  const prob=words[op.index]?.prob;
  if(!Number.isFinite(prob)||prob<0||prob>1)continue;
  const match=op.type==='match',miss=['substitution','missing'].includes(op.type);
  if(!match&&!miss)continue;
  out.set(op.index,match&&prob>=.8?'good':miss&&prob<.5?'weak':(match&&prob<.5||miss&&prob>=.8)?'review':'neutral');
 }
 return out;
}

// V0.16 — interpret Base and Small on the identical learner recording.
// A model disagreement is always amber, even when IPA is high or low.
// No score or source transcript is modified.
function alignedOps(expected,comparison){
 if(!Array.isArray(comparison?.ops)||comparison.expectedWords!==expected.length)return null;
 const byIndex=new Map();
 for(const op of comparison.ops){
  if(op.type==='extra')continue;
  if(!Number.isInteger(op.index)||op.index<0||op.index>=expected.length||op.expected!==expected[op.index]||byIndex.has(op.index))return null;
  if(!['match','substitution','missing'].includes(op.type))return null;
  if(op.type==='match'&&op.recognized!==op.expected&&!validEquivalentOp(op,comparison,expected))return null;
  byIndex.set(op.index,op);
 }
 return byIndex.size===expected.length?byIndex:null;
}
export function dualSignals(reference,words,baseComparison,smallComparison){
 const expected=tokens(reference);
 const base=alignedOps(expected,baseComparison),small=alignedOps(expected,smallComparison);
 const out=new Map();
 if(!base||!small||!expected.length)return out;
 const ipaAligned=Array.isArray(words)&&words.length===expected.length&&words.every((w,i)=>{
  const t=tokens(w.text);return t.length===1&&t[0]===expected[i];
 });
 for(let i=0;i<expected.length;i++){
  const b=base.get(i),s=small.get(i),bm=b.type==='match',sm=s.type==='match';
  const p=ipaAligned?words[i].prob:null,hasIPA=Number.isFinite(p)&&p>=0&&p<=1;
  let signal,label;
  if(bm!==sm){signal='review';label='اختلاف Base وSmall · راجع السماع'}
  else if(!hasIPA){
   signal=bm?'good':'neutral';
   label=bm?'اتفاق المحركين على الكلمة · لا يتوفر IPA صالح للمقارنة':'لم يطابق المحركان الكلمة · لا يتوفر IPA صالح للمقارنة';
  }else if(bm&&p>=.8){signal='good';label='اتفاق Base وSmall ومؤشر IPA ≥ 80%'}
  else if(!bm&&p<.5){signal='weak';label='لم يطابق المحركان الكلمة وIPA أقل من 50% · راجع السماع'}
  else if(bm&&p<.5||!bm&&p>=.8){signal='review';label='اتفاق محركي الكلمات يخالف مؤشر IPA · راجع السماع'}
  else{signal='neutral';label='المؤشرات غير حاسمة'}
  out.set(i,{expected:expected[i],signal,label,base:b,small:s,hasIPA});
 }
 return out;
}

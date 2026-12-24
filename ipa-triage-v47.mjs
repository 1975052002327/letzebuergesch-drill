// Explanatory review only. No scoring coefficients, history, activation or reference edits.
import {key} from './book-language.mjs';
import {boundaryWindows} from './ipa-review-v46.mjs';
const valid=x=>Number.isFinite(x)&&x>=0&&x<=1;
const percent=x=>Math.round(x*100)+'%';
const ratioOf=c=>Number.isInteger(c?.matched)&&Number.isInteger(c?.expectedWords)&&c.expectedWords>0&&c.matched>=0&&c.matched<=c.expectedWords?c.matched/c.expectedWords:null;

// User's V0.46 listening observations, scoped to the unchanged two reference windows.
export function boundaryObservation(lesson){
 if(!boundaryWindows(lesson))return null;
 return {source:'user-listening-v46',finding:'preceding-speech-in-expanded-window',decision:'retain-original-boundaries'};
}
export function triage({ipa,comparison,completeness,joint=new Map(),dual=new Map(),role='learner',boundary=null}={}){
 const ratio=ratioOf(comparison),hasIPA=valid(ipa),hasWords=ratio!==null;
 const words={ipaReview:[],recognitionReview:[],bothWeak:[],modelDisagreement:[]};
 const ops=Array.isArray(comparison?.ops)?comparison.ops:[];
 for(const op of ops){
  if(op.type==='extra'||typeof op.expected!=='string')continue;
  const signal=joint.get(op.index);
  if(signal==='review'){
   (op.type==='match'?words.ipaReview:words.recognitionReview).push(op.expected);
  }else if(signal==='weak')words.bothWeak.push(op.expected);
 }
 for(const v of dual.values())if((v.base?.type==='match')!==(v.small?.type==='match'))words.modelDisagreement.push(v.expected);
 const extra=ops.filter(op=>op.type==='extra').length;
 const spelling=ops.filter(op=>op.type==='match'&&op.equivalence).length;
 const coverage=valid(completeness)&&completeness<.95;
 const d={role,ipa:hasIPA?ipa:null,wordMatch:ratio,completeness:valid(completeness)?completeness:null,coverage,extra,spelling,words,boundary:null,code:'unavailable'};
 if(role==='expanded'&&boundary){d.code='contaminated-window';d.boundary=boundary;return d}
 if(role.startsWith('control')){d.code='different-control';return d}
 if(!hasIPA||!hasWords)return d;
 // Thresholds are triage cues and not pass/fail criteria. Word-level evidence is
 // independent of the global percentages: a sentence may conceal one conflict.
 if(words.modelDisagreement.length)d.code='asr-model-disagreement';
 else if(words.ipaReview.length&&words.recognitionReview.length)d.code='mixed-word-conflict';
 else if(words.ipaReview.length||ratio>=.8&&ipa<=.5||ratio-ipa>=.3-1e-10)d.code='ipa-review';
 else if(words.recognitionReview.length||ipa>=.6&&(ratio<=.25||ipa-ratio>=.3-1e-10))d.code='recognition-review';
 else if(words.bothWeak.length||ipa<.5&&ratio<.5)d.code='both-review';
 else if(coverage)d.code='coverage-review';
 else if(extra)d.code='extra-words-review';
 else if(ipa>=.8&&ratio>=.8)d.code='consistent-high';
 else d.code='inconclusive';
 return d;
}
export function triageText(d){
 const messages={
  'unavailable':'التحقق غير مكتمل؛ لا يمكن تفسير الاختلاف حتى تتوفر نتيجتان صالحتان للتسجيل نفسه.',
  'contaminated-window':'التوسيع غير صالح للاعتماد: أفاد المستخدم في الاستماع إلى V0.46 بأنه أدخل كلامًا سابقًا. تبقى الحدود الأصلية، حتى لو ارتفعت المؤشرات.',
  'different-control':'مقطع ضابط مختلف عمدًا عن الهدف؛ أي تشابه مرتفع في IPA لا يثبت صحة النطق. افحص مطابقة الكلمات مع النص الفعلي للمقطع أيضًا.',
  'asr-model-disagreement':'Base وSmall اختلفا على تسجيل المحاولة نفسها؛ راجع التعرف الآلي قبل نسبة الاختلاف إلى نطق المتعلم.',
  'mixed-word-conflict':'تعارض في الاتجاهين على مستوى الكلمات؛ راجع كل كلمة مع الصوت والمرجع.',
  'ipa-review':'مطابقة الكلمات أعلى من IPA أو توجد كلمات مطابقة ذات IPA منخفض؛ راجع محاذاة الأصوات ورموز المرجع واستمع إلى النطق. لا يثبت ذلك خطأ النطق.',
  'recognition-review':'IPA أعلى أو إيجابي على كلمات لم يتعرف عليها LuxASR؛ راجع فرضية خطأ التعرف والكلمات المكتوبة واستمع إلى التسجيل. لا يثبت IPA وحده سلامة النطق.',
  'both-review':'المؤشران ضعيفان على الكلمات المعنية أو إجمالًا؛ راجع التسجيل والنطق والمرجع وجودة التسجيل. لا يمكن فصل الأسباب آليًا.',
  'coverage-review':'محاذاة IPA لم تغط المرجع بالكامل. تحقق من الصوت والرموز قبل تفسير الدرجة.',
  'extra-words-review':'مطابقة الكلمات قد تخفي كلمات زائدة؛ راجع النص المتعرف عليه والسياق.',
  'consistent-high':'اتفاق إيجابي بين المؤشرين، لا يعد تحققًا سمعيًا ولا درجة امتحان.',
  'inconclusive':'المؤشرات غير حاسمة؛ قارن سمعيًا قبل الحكم.'
 };
 const parts=[messages[d.code]||messages.inconclusive];
 const labels=[['recognitionReview','راجع التعرف'],['ipaReview','راجع IPA'],['bothWeak','راجع المؤشرين'],['modelDisagreement','اختلاف Base/Small']];
 for(const [k,name] of labels){const ws=d.words[k];if(ws.length)parts.push(name+': '+ws.slice(0,6).join('، ')+(ws.length>6?' … ('+ws.length+')':''))}
 if(d.coverage&&d.code!=='coverage-review')parts.push('تغطية IPA: '+percent(d.completeness));
 if(d.extra)parts.push('كلمات زائدة بحسب LuxASR: '+d.extra);
 if(d.spelling)parts.push('تكافؤ كتابي بحسب قواعد المطابقة: '+d.spelling);
 if(d.role==='original'&&!['unavailable','consistent-high'].includes(d.code))parts.push('هذا صوت مرجعي وليس تسجيل متعلم؛ قد يكون الاختلاف من المحرك أو المرجع.');
 return 'قراءة تشخيصية: '+parts.join(' · ')+' لا تعديل للدرجات أو الرموز تلقائيًا.';
}

// The same unresolved occurrences counted by the existing audit, grouped by
// normalized written word and distinct affected card count. Export contains
// vocabulary, candidate IPA and card IDs only, not sentence text or recordings.
export function prioritizeAudit(cards,auditor,summary){
 const unresolved=new Set(summary.reviewIds.slice(0,summary.unresolved));
 const groups=new Map();
 for(const l of cards){
  if(!unresolved.has(l.id))continue;
  const a=auditor.card(l);
  for(const [index,w] of a.words.entries()){
   if(!['ambiguous','missing'].includes(w.status))continue;
   const k=key(w.word);
   if(!groups.has(k))groups.set(k,{key:k,word:w.word,variants:new Set(),values:new Set(),missing:0,ambiguous:0,cardIds:new Set(),occurrences:[]});
   const g=groups.get(k);g.variants.add(w.word);for(const v of w.values)g.values.add(v);g[w.status]++;g.cardIds.add(l.id);
   g.occurrences.push({cardId:l.id,wordIndex:index,word:w.word,status:w.status,values:[...w.values],reason:w.reason||'',...(w.v48?{review:w.v48}:{})});
  }
 }
 return [...groups.values()].map(g=>({...g,variants:[...g.variants],values:[...g.values].sort(),cardIds:[...g.cardIds],affectedCards:g.cardIds.size,count:g.missing+g.ambiguous})).sort((a,b)=>b.affectedCards-a.affectedCards||b.count-a.count||a.word.localeCompare(b.word,'lb'));
}

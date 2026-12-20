import {createScoreFeedback} from './score-feedback.mjs?v=03';
import {compareWords} from './word-check.mjs';
import {playReadyCue,stripCapturedCue,wavBlob} from './record-audio.mjs';
const $=id=>document.getElementById(id);
const KEY='letz-drill-pilot-v01';
let saved={index:0,history:{}};
try{const v=JSON.parse(localStorage.getItem(KEY)||'null');if(v&&typeof v==='object'&&v.history&&typeof v.history==='object')saved={...saved,...v}}catch{}
function persist(){try{localStorage.setItem(KEY,JSON.stringify(saved))}catch{$('storage-status').textContent='تعذر الحفظ المحلي؛ يمكنك تصدير النتائج قبل الإغلاق.'}}
let lessons=[],index=0,worker,ready=false,loading=false,busy=false,recording=false,starting=false,seq=0,pending=new Map(),rec,stream,chunks=[],timer,context,ownURL;
let asrModel='base',asrWorker,asrReady=false,asrLoading=false,asrSeq=0,asrPending=new Map(),preparing=false,readyTimer,cueTimer,startWatchdog;
let referenceAudio=new Audio(),playToken=0;
const feedback=createScoreFeedback({arcs:$('gauge-arcs'),needle:$('gauge-needle'),score:$('score'),announcement:$('score-announcement')});
$('feedback-sound').checked=saved.feedbackSound!==false;
$('feedback-sound').onchange=()=>{
 saved.feedbackSound=$('feedback-sound').checked;
 if(!saved.feedbackSound)feedback.stopSound();
 persist();
};
$('own-audio').addEventListener('play',()=>feedback.stopSound());

const pct=v=>Number.isFinite(v)?Math.round(v*100)+'%':'—';
const current=()=>lessons[index];
function setControls(){
  const blocked=busy||recording||starting||preparing;
  $('record').disabled=!ready||!lessons.length||busy||starting||preparing||asrLoading;
  $('record').textContent=starting||preparing?'⏳ تهيئة…':recording?'⏹ أوقف التسجيل':'🎙 سجّل';
  $('load-asr').disabled=blocked||asrLoading;$('load-asr-light').disabled=blocked||asrLoading;
  $('prev').disabled=blocked||index===0||!lessons.length;
  $('next').disabled=blocked||index===lessons.length-1||!lessons.length;
  $('listen').disabled=blocked||!lessons.length;
  $('run-test').disabled=blocked||!ready||asrLoading||lessons.length<2;
  for(const b of document.querySelectorAll('.list-item'))b.disabled=blocked;
  for(const b of document.querySelectorAll('nav button'))b.disabled=blocked;
}
function clearRef(){playToken++;referenceAudio.pause();referenceAudio.onended=null;$('listen').textContent='🔊 استمع'}
function clearOwn(){if(ownURL){$('own-audio').pause();$('own-audio').removeAttribute('src');$('own-audio').load();URL.revokeObjectURL(ownURL);ownURL=null}$('own-audio').hidden=true}
function showTab(name){if(busy||recording||starting||preparing)return;feedback.stopSound();clearRef();for(const t of document.querySelectorAll('.tab'))t.hidden=t.id!==name;for(const b of document.querySelectorAll('nav button'))b.classList.toggle('selected',b.dataset.tab===name);window.scrollTo(0,0)}
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>showTab(b.dataset.tab));
function displayResult(result,verification=null,keepGauge=false){
  const lex=$('lex-result');lex.hidden=!result;
  $('lex-status').textContent=verification?.error?'لم يكتمل التحقق الثاني: '+verification.error:verification?.comparison?(verification.comparison.exact?'التعرف يطابق جميع الكلمات.':('اختلاف في التعرف: '+verification.comparison.matched+' من '+verification.comparison.expectedWords+' كلمات مطابقة، راجع التسجيل.')):'لم يُجرَ التحقق المستقل من الكلمات.';
  $('transcript').textContent=verification?.text||'';
  const lv=$('lex-words');lv.replaceChildren();
  for(const op of verification?.comparison?.ops||[]){
    const badge=document.createElement('span');badge.className='lex-word'+(op.type==='match'?'':' different');
    badge.textContent=op.type==='match'?'✓ '+op.expected:op.type==='substitution'?op.expected+' → '+op.recognized:op.type==='missing'?op.expected+' (غير متعرّف عليها)':'+'+op.recognized;
    lv.append(badge);
  }
  if(!keepGauge){if(result)feedback.show(result.prob);else feedback.reset();}
  $('completeness').textContent=result?pct(result.completeness):'—';
  const w=$('words');w.replaceChildren();
  for(const [wordIndex,word] of (result?.words||[]).entries()){
    const row=document.createElement('div');row.className='word';
    const label=document.createElement('strong');label.textContent=word.text;
    const mark=document.createElement('b');mark.textContent=pct(word.prob);
    const phones=document.createElement('div');phones.className='phones';
    for(const ph of word.phones||[]){const pill=document.createElement('span');pill.className='phone';pill.textContent=(ph.ipa??'')+' '+pct(ph.prob);phones.append(pill)}
    row.append(label,mark,phones);
    const diff=verification?.comparison?.ops.find(op=>op.index===wordIndex&&['substitution','missing'].includes(op.type));
    if(diff){const msg=document.createElement('p');msg.className='asr-note';msg.dir='rtl';msg.textContent=diff.type==='substitution'?'التعرّف الآلي سمع: '+diff.recognized:'التعرّف الآلي لم يجد هذه الكلمة';row.append(msg)}
    w.append(row);
  }
}
function stats(){const h=saved.history[current().id]||[];$('attempt-count').textContent=h.length;$('best').textContent=h.length?pct(Math.max(...h.map(x=>x.prob))):'—'}
function render(){
  const l=current();if(!l)return;
  clearRef();clearOwn();
  $('group').textContent=l.group;$('lesson-index').textContent='الجملة '+(index+1)+' من '+lessons.length;
  $('progress').style.width=((index+1)/lessons.length*100)+'%';
  $('sentence').textContent=l.text;$('ipa').textContent='['+l.ipa+']';$('translation').textContent=l.ar;$('source').href=l.source;referenceAudio.src=l.audio;
  $('test-target').textContent=l.text;$('test-result').hidden=true;$('test-state').textContent='';$('asr-test-results').hidden=true;
  $('record-status').textContent='';displayResult(null);stats();
  for(const b of document.querySelectorAll('.list-item'))b.classList.toggle('current',Number(b.dataset.index)===index);
  saved.index=index;persist();setControls();
}
function select(i){if(busy||recording||starting||i<0||i>=lessons.length)return;index=i;render();showTab('practice')}
$('prev').onclick=()=>select(index-1);$('next').onclick=()=>select(index+1);
$('listen').onclick=async()=>{
  feedback.stopSound();
  if(!referenceAudio.paused){clearRef();return}
  $('own-audio').pause();clearRef();const token=playToken,count=Number($('repeat').value);let remaining=count;
  referenceAudio.playbackRate=Number($('speed').value);
  referenceAudio.currentTime=0;
  referenceAudio.onended=()=>{if(token!==playToken)return;if(--remaining>0){referenceAudio.currentTime=0;referenceAudio.play().catch(e=>{$('record-status').textContent='تعذر تشغيل الصوت: '+e.message;clearRef()})}else clearRef()};
  $('listen').textContent='⏹ أوقف الصوت';
  try{await referenceAudio.play()}catch(e){$('record-status').textContent='تعذر تشغيل الصوت: '+e.message;clearRef()}
};
function request(kind,extra={},transfer=[]){return new Promise((resolve,reject)=>{const id=++seq;pending.set(id,{resolve,reject});try{worker.postMessage({id,kind,...extra},transfer)}catch(e){pending.delete(id);reject(e)}})}
function failed(error){ready=false;for(const p of pending.values())p.reject(error);pending.clear();worker?.terminate();worker=null;$('engine-state').textContent='المحرك غير جاهز';$('engine-detail').textContent='تعذّر التشغيل. تحقق من الإنترنت أو الذاكرة وحاول مرة أخرى.';$('load-engine').hidden=false;setControls()}
function asrRequest(kind,extra={},transfer=[]){
 return new Promise((resolve,reject)=>{
  const id=++asrSeq;
  const timeout=setTimeout(()=>{if(asrPending.has(id)){asrPending.delete(id);reject(Error('انتهت مهلة المحرك الثاني'));asrFail('انتهت مهلة المحرك الثاني')}},kind==='init'?300000:90000);
  asrPending.set(id,{resolve,reject,timeout});
  try{asrWorker.postMessage({id,kind,...extra},transfer)}catch(e){clearTimeout(timeout);asrPending.delete(id);reject(e)}
 });
}
function asrFail(message){
 asrReady=false;asrLoading=false;
 for(const p of asrPending.values()){clearTimeout(p.timeout);p.reject(Error(message))}asrPending.clear();
 asrWorker?.terminate();asrWorker=null;
 $('asr-state').textContent='LuxASR غير جاهز';
 $('asr-detail').textContent=message+' — يمكنك متابعة التقييم الصوتي فقط.';
 $('load-asr').hidden=false;$('load-asr-light').hidden=false;$('load-asr-light').textContent=asrModel==='tiny'?'نموذج Base':'نموذج خفيف';setControls();
}
async function initASR(model='base'){
 if(asrReady||asrLoading||!ready||busy||recording||starting||preparing)return;
 asrModel=model;asrLoading=true;$('load-asr').hidden=true;$('load-asr-light').hidden=true;setControls();
 $('asr-state').textContent='تحميل محرك LuxASR…';
 $('asr-detail').textContent=model==='base'?'تحميل النموذج Base (106 MB تقريبًا)، مرة واحدة.':'تحميل النموذج Tiny (64 MB تقريبًا)، مرة واحدة.';
 try{
  asrWorker=new Worker(new URL('./luxasr-worker.mjs',import.meta.url),{type:'module'});
  asrWorker.onerror=()=>asrFail('تعذر تشغيل المحرك الثاني؛ قد تكون الذاكرة غير كافية');
  asrWorker.onmessage=({data})=>{
   if(data.kind==='progress'){
    if(data.file?.endsWith('.onnx')&&Number.isFinite(data.loaded)&&data.total>0){
     const label=data.file.includes('encoder')?'جزء 1':'جزء 2';
     $('asr-detail').textContent='تحميل '+label+' — '+Math.round(data.loaded/data.total*100)+'%';
    }else if(data.status==='done')$('asr-detail').textContent='تهيئة النموذج…';
    return;
   }
   const p=asrPending.get(data.id);if(!p)return;clearTimeout(p.timeout);asrPending.delete(data.id);
   if(data.kind==='error')p.reject(Error(data.message));else p.resolve(data);
  };
  await asrRequest('init',{model});
  asrReady=true;$('asr-state').textContent='✓ LuxASR '+(model==='base'?'Base':'Tiny')+' جاهز';
  $('asr-detail').textContent='محرك مستقل للوكسمبورغية يعمل محليًا؛ التحقق تجريبي.';
 }catch(e){asrFail('تعذر تشغيل LuxASR: '+String(e.message).slice(0,120))}
 finally{asrLoading=false;setControls()}
}
$('load-asr').onclick=()=>initASR(asrModel);$('load-asr-light').onclick=()=>initASR(asrModel==='tiny'?'base':'tiny');
async function verify(samples,target){
 if(!asrReady)return {error:'LuxASR غير جاهز'};
 try{
  const v=await asrRequest('transcribe',{samples:samples.buffer},[samples.buffer]);
  if(!v.text?.trim())return {text:'',error:'لم ينتج المحرك الثاني نصًا'};
  return {text:v.text,model:asrModel,comparison:compareWords(target,v.text)};
 }catch(e){return {error:String(e.message||e)}}
}
async function init(){
  if(loading||ready)return;
  loading=true;$('load-engine').hidden=true;$('engine-state').textContent='تحميل محرك IPA العام…';$('engine-detail').textContent='حوالي 52 ميغابايت عند أول تشغيل.';
  try{
    worker=new Worker(new URL('./score-worker.mjs',import.meta.url),{type:'module'});
    worker.onmessage=({data})=>{
      if(data.kind==='progress'){
        $('engine-detail').textContent=data.stage==='download'?'التحميل: '+Math.round(data.loaded/data.total*100)+'%':data.stage==='cached'?'استرجاع النموذج المحفوظ…':'تهيئة نموذج الأصوات…';
        return;
      }
      const p=pending.get(data.id);if(!p)return;pending.delete(data.id);if(data.kind==='error')p.reject(Error(data.message));else p.resolve(data)
    };
    worker.onerror=()=>failed(Error('Worker failed'));
    const res=await request('init');if(res.language!=='ipa')throw Error('wrong language');
    ready=true;$('engine-state').textContent='✓ المحرك جاهز: IPA العام';$('engine-detail').textContent='التقييم على الجهاز · غير معاير للوكسمبورغية.';
  }catch(e){console.error(e);failed(e);$('engine-detail').textContent='تعذّر تحميل المحرك: '+String(e.message).slice(0,150)}
  finally{loading=false;setControls();if(ready)initASR()}
}
$('load-engine').onclick=init;
async function pcm(buffer){
  if(!context||context.state==='closed')context=new AudioContext();
  const audio=await context.decodeAudioData(buffer);
  const c=new OfflineAudioContext(1,Math.ceil(audio.duration*16000),16000);
  const node=c.createBufferSource();node.buffer=audio;node.connect(c.destination);node.start();
  return (await c.startRendering()).getChannelData(0).slice()
}
async function score(samples,target){const data=await request('score',{samples:samples.buffer,target},[samples.buffer]);return data.result}
function clearRecordingTimers(){
 clearTimeout(timer);clearTimeout(readyTimer);clearTimeout(cueTimer);clearTimeout(startWatchdog);
}
function cueStatus(message,active=false){
 $('cue-status').hidden=!message;$('cue-status').textContent=message||'';$('cue-status').classList.toggle('ready',active);
}
async function finishRecording(l,mime){
  clearRecordingTimers();const blob=new Blob(chunks,{type:mime||'audio/webm'});
  stream?.getTracks().forEach(t=>t.stop());stream=null;recording=false;preparing=false;busy=true;cueStatus('جاري التحليل…');setControls();
  try{
    const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    $('result-panel').scrollIntoView({behavior:reduced?'auto':'smooth',block:'start'});
    if(!blob.size)throw Error('لم يُلتقط أي صوت');
    $('record-status').textContent='جاري تحليل التسجيل…';
    const raw=await pcm(await blob.arrayBuffer());
    const {samples}=stripCapturedCue(raw);
    clearOwn();ownURL=URL.createObjectURL(wavBlob(samples));$('own-audio').src=ownURL;$('own-audio').hidden=false;
    if(samples.length<3200)throw Error('التسجيل قصير جدًا');
    let energy=0;for(let i=0;i<samples.length;i++)energy+=samples[i]*samples[i];if(Math.sqrt(energy/samples.length)<.001)throw Error('الصوت ضعيف جدًا، اقترب من الميكروفون');
    const second=samples.slice();
    const result=await score(samples,l.target);
    displayResult(result,null,true);
    const animation=feedback.animate(result.prob,context,saved.feedbackSound!==false);
    $('record-status').textContent='جاري التحقق من الكلمات باستخدام LuxASR…';
    const verification=await verify(second,l.text);
    displayResult(result,verification,true);
    await animation;
    const row={time:new Date().toISOString(),prob:result.prob,completeness:result.completeness??null,words:result.words?.map(w=>({text:w.text,prob:w.prob}))||[],lexical:verification};
    (saved.history[l.id]??=[]).push(row);persist();stats();
    $('record-status').textContent=verification.error?'تم التقييم الصوتي فقط. التحقق الثاني غير متاح.':'انتهى التقييم بالمحركين. راجع النطق والنص الذي تعرّف عليه LuxASR.';
  }catch(e){$('record-status').textContent='تعذر التقييم: '+e.message}
  finally{busy=false;cueStatus('');setControls()}
}
$('record').onclick=async()=>{
  if(recording){if(!preparing&&rec?.state==='recording'){if(context?.state==='suspended')context.resume().catch(()=>{});rec.stop()}return}
  if(!ready||busy||starting||preparing||asrLoading)return;
  clearRef();clearOwn();displayResult(null);starting=true;cueStatus('تهيئة الميكروفون…');setControls();const l=current();
  try{
    if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)throw Error('التسجيل يتطلب Chrome حديثًا وصفحة HTTPS');
    context??=new AudioContext();await context.resume();
    stream=await navigator.mediaDevices.getUserMedia({audio:true});
    const mime=['audio/webm;codecs=opus','audio/mp4','audio/ogg;codecs=opus'].find(x=>MediaRecorder.isTypeSupported(x));
    rec=mime?new MediaRecorder(stream,{mimeType:mime}):new MediaRecorder(stream);
    chunks=[];rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
    rec.onstop=()=>finishRecording(l,rec.mimeType);
    rec.onstart=()=>{
     clearTimeout(startWatchdog);
     preparing=true;recording=true;setControls();
     cueStatus('انتظر الإشارة الصوتية…');
     $('record-status').textContent='انتظر حتى تظهر عبارة تحدث الآن.';
     readyTimer=setTimeout(()=>{
      if(rec.state!=='recording')return;
      playReadyCue(context);
      cueTimer=setTimeout(()=>{
       if(rec.state!=='recording')return;
       preparing=false;cueStatus('✓ تحدث الآن',true);$('record-status').textContent='تحدث الآن، ثم اضغط إيقاف التسجيل.';setControls();
       timer=setTimeout(()=>{if(rec?.state==='recording')rec.stop()},30000);
      },330);
     },1300);
    };
    rec.onerror=e=>{rec.onstop=null;rec.onstart=null;clearRecordingTimers();stream?.getTracks().forEach(t=>t.stop());stream=null;recording=false;preparing=false;busy=false;cueStatus('');$('record-status').textContent='تعذر التسجيل: '+(e.error?.message||'خطأ في الميكروفون');setControls()};
    preparing=true;rec.start();
    startWatchdog=setTimeout(()=>{
     if(preparing&&!recording){rec.onstart=null;rec.onstop=null;if(rec.state!=='inactive')try{rec.stop()}catch{}stream?.getTracks().forEach(t=>t.stop());stream=null;preparing=false;cueStatus('');$('record-status').textContent='تعذر تهيئة التسجيل. حاول مرة أخرى.';setControls()}
    },8000);
  }catch(e){clearRecordingTimers();stream?.getTracks().forEach(t=>t.stop());stream=null;preparing=false;cueStatus('');$('record-status').textContent='تعذر بدء التسجيل: '+e.message}
  finally{starting=false;setControls()}
};
async function clip(l){const r=await fetch(l.audio);if(!r.ok)throw Error('التسجيل غير متاح');return pcm(await r.arrayBuffer())}
$('run-test').onclick=async()=>{
  if(!ready||busy||asrLoading)return;
  const l=current(),wrong=lessons[(index+15)%lessons.length];
  clearRef();busy=true;setControls();$('test-result').hidden=true;$('test-state').textContent='اختبار التسجيلين: انتظر قليلًا…';
  try{
    const original=await clip(l),different=await clip(wrong);
    const a=await score(original.slice(),l.target);
    const b=await score(different.slice(),l.target);
    $('matched').textContent=pct(a.prob);$('mismatched').textContent=pct(b.prob);$('wrong-sentence').textContent=wrong.text;
    $('test-summary').textContent=a.prob>b.prob?'المؤشر الأعلى للتسجيل المطابق في هذه المقارنة.':'لم يميز المحرك التسجيل المطابق في هذه المقارنة.';
    $('test-result').hidden=false;
    const block=$('asr-test-results');block.replaceChildren();block.hidden=false;
    if(asrReady){
     $('test-state').textContent='جاري اختبار LuxASR على التسجيلين…';
     for(const [label,samples] of [['التسجيل المطابق',original],['التسجيل المختلف',different]]){
      const checked=await verify(samples,l.text);const box=document.createElement('div');box.className='test-asr-block';
      const p=document.createElement('p');p.textContent=label+': '+(checked.comparison?checked.comparison.matched+' / '+checked.comparison.expectedWords+' كلمات مطابقة':checked.error);
      const tt=document.createElement('p');tt.className='transcript';tt.dir='ltr';tt.textContent=checked.text||'';box.append(p,tt);block.append(box)
     }
    }else block.textContent='LuxASR غير جاهز؛ أُجريت المقارنة بمحرك النطق فقط.';
    $('test-state').textContent='انتهى الاختبار؛ لم تُضف أي محاولة إلى سجل التدريب.';
  }catch(e){$('test-state').textContent='تعذر الاختبار: '+e.message}
  finally{busy=false;setControls()}
};
$('export-data').onclick=()=>{
  const data={version:'0.3',language:'lb',engine:'IPA + LuxASR (where available)',date:new Date().toISOString(),history:saved.history,lessons:lessons.map(l=>({id:l.id,text:l.text}))};
  const u=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=u;a.download='Letz-Drill-Pilot-Results.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),5000)
};
(async()=>{
  try{
    const response=await fetch('./lessons.json');if(!response.ok)throw Error('lessons not found');
    lessons=await response.json();if(!lessons.length)throw Error('empty lessons');
    index=Math.max(0,Math.min(lessons.length-1,Number(saved.index)||0));
    let group='';
    lessons.forEach((l,i)=>{if(group!==l.group){group=l.group;const h=document.createElement('h3');h.className='list-group';h.textContent=group;$('lesson-list').append(h)}const b=document.createElement('button');b.className='list-item';b.dataset.index=i;b.textContent=(i+1)+'. '+l.text;b.onclick=()=>select(i);$('lesson-list').append(b)});
    render();
  }catch(e){$('sentence').textContent='تعذر تحميل الدروس';$('record-status').textContent=e.message}
  try{
    const r=await fetch('./test-report.json');if(!r.ok)throw Error();
    const d=(await r.json()).summary;
    $('lab-results').textContent='في '+d.count+' مقارنة: حصل التسجيل المطابق على مؤشر أعلى في '+d.matchedHigher+' مقارنة. الوسيط للمطابق '+pct(d.matchedMedian)+'، وللمختلف '+pct(d.mismatchedMedian)+'. هذه نتائج فصل أولية وليست دقة معتمدة.';
  }catch{$('lab-results').textContent='ملف نتائج الاختبار غير متاح.'}
})();
(async()=>{
 try{const r=await fetch('./asr-test-report.json');const d=await r.json();$('asr-lab-results').textContent='اختبار LuxASR المحلّي على '+d.selected.count+' تسجيلًا بشريًا: '+d.selected.exact+' جمل مطابقة نصيًا، و'+Math.round(d.selected.wordMatchRate*100)+'% من الكلمات المرجعية مطابقة. هذه عينة صغيرة وليست معيارًا معتمدًا.'}catch{}
})();
init();
if('serviceWorker' in navigator&&window.isSecureContext)navigator.serviceWorker.register('./sw.js',{scope:'./'}).catch(console.warn);

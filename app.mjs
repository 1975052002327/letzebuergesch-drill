const $=id=>document.getElementById(id);
const KEY='letz-drill-pilot-v01';
let saved={index:0,history:{}};
try{const v=JSON.parse(localStorage.getItem(KEY)||'null');if(v&&typeof v==='object'&&v.history&&typeof v.history==='object')saved={...saved,...v}}catch{}
function persist(){try{localStorage.setItem(KEY,JSON.stringify(saved))}catch{$('storage-status').textContent='تعذر الحفظ المحلي؛ يمكنك تصدير النتائج قبل الإغلاق.'}}
let lessons=[],index=0,worker,ready=false,loading=false,busy=false,recording=false,starting=false,seq=0,pending=new Map(),rec,stream,chunks=[],timer,context,ownURL;
let referenceAudio=new Audio(),playToken=0;
const pct=v=>Number.isFinite(v)?Math.round(v*100)+'%':'—';
const current=()=>lessons[index];
function setControls(){
  const blocked=busy||recording||starting;
  $('record').disabled=!ready||!lessons.length||busy||starting;
  $('record').textContent=recording?'⏹ أوقف التسجيل':'🎙 سجّل';
  $('prev').disabled=blocked||index===0||!lessons.length;
  $('next').disabled=blocked||index===lessons.length-1||!lessons.length;
  $('listen').disabled=blocked||!lessons.length;
  $('run-test').disabled=blocked||!ready||lessons.length<2;
  for(const b of document.querySelectorAll('.list-item'))b.disabled=blocked;
  for(const b of document.querySelectorAll('nav button'))b.disabled=blocked;
}
function clearRef(){playToken++;referenceAudio.pause();referenceAudio.onended=null;$('listen').textContent='🔊 استمع'}
function clearOwn(){if(ownURL){$('own-audio').pause();$('own-audio').removeAttribute('src');$('own-audio').load();URL.revokeObjectURL(ownURL);ownURL=null}$('own-audio').hidden=true}
function showTab(name){if(busy||recording||starting)return;clearRef();for(const t of document.querySelectorAll('.tab'))t.hidden=t.id!==name;for(const b of document.querySelectorAll('nav button'))b.classList.toggle('selected',b.dataset.tab===name);window.scrollTo(0,0)}
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>showTab(b.dataset.tab));
function displayResult(result){
  $('score').textContent=result?pct(result.prob):'—';
  $('completeness').textContent=result?pct(result.completeness):'—';
  const w=$('words');w.replaceChildren();
  for(const word of result?.words||[]){
    const row=document.createElement('div');row.className='word';
    const label=document.createElement('strong');label.textContent=word.text;
    const mark=document.createElement('b');mark.textContent=pct(word.prob);
    const phones=document.createElement('div');phones.className='phones';
    for(const ph of word.phones||[]){const pill=document.createElement('span');pill.className='phone';pill.textContent=(ph.ipa??'')+' '+pct(ph.prob);phones.append(pill)}
    row.append(label,mark,phones);w.append(row);
  }
}
function stats(){const h=saved.history[current().id]||[];$('attempt-count').textContent=h.length;$('best').textContent=h.length?pct(Math.max(...h.map(x=>x.prob))):'—'}
function render(){
  const l=current();if(!l)return;
  clearRef();clearOwn();
  $('group').textContent=l.group;$('lesson-index').textContent='الجملة '+(index+1)+' من '+lessons.length;
  $('progress').style.width=((index+1)/lessons.length*100)+'%';
  $('sentence').textContent=l.text;$('ipa').textContent='['+l.ipa+']';$('translation').textContent=l.ar;$('source').href=l.source;referenceAudio.src=l.audio;
  $('test-target').textContent=l.text;$('test-result').hidden=true;$('test-state').textContent='';
  $('record-status').textContent='';displayResult(null);stats();
  for(const b of document.querySelectorAll('.list-item'))b.classList.toggle('current',Number(b.dataset.index)===index);
  saved.index=index;persist();setControls();
}
function select(i){if(busy||recording||starting||i<0||i>=lessons.length)return;index=i;render();showTab('practice')}
$('prev').onclick=()=>select(index-1);$('next').onclick=()=>select(index+1);
$('listen').onclick=async()=>{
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
  finally{loading=false;setControls()}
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
async function finishRecording(l,mime){
  clearTimeout(timer);const blob=new Blob(chunks,{type:mime||'audio/webm'});
  stream?.getTracks().forEach(t=>t.stop());stream=null;recording=false;busy=true;setControls();
  try{
    if(!blob.size)throw Error('لم يُلتقط أي صوت');
    clearOwn();ownURL=URL.createObjectURL(blob);$('own-audio').src=ownURL;$('own-audio').hidden=false;
    $('record-status').textContent='جاري تحليل التسجيل…';
    const samples=await pcm(await blob.arrayBuffer());
    if(samples.length<3200)throw Error('التسجيل قصير جدًا');
    let energy=0;for(let i=0;i<samples.length;i++)energy+=samples[i]*samples[i];if(Math.sqrt(energy/samples.length)<.001)throw Error('الصوت ضعيف جدًا، اقترب من الميكروفون');
    const result=await score(samples,l.target);
    displayResult(result);
    const row={time:new Date().toISOString(),prob:result.prob,completeness:result.completeness??null,words:result.words?.map(w=>({text:w.text,prob:w.prob}))||[]};
    (saved.history[l.id]??=[]).push(row);persist();stats();
    $('record-status').textContent='تم التقييم. أعد المحاولة أو انتقل للجملة التالية.';
  }catch(e){$('record-status').textContent='تعذر التقييم: '+e.message}
  finally{busy=false;setControls()}
}
$('record').onclick=async()=>{
  if(recording){if(rec?.state==='recording')rec.stop();return}
  if(!ready||busy||starting)return;
  clearRef();clearOwn();starting=true;setControls();const l=current();
  try{
    if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)throw Error('التسجيل يتطلب Chrome حديثًا وصفحة HTTPS');
    context??=new AudioContext();await context.resume();
    stream=await navigator.mediaDevices.getUserMedia({audio:true});
    const mime=['audio/webm;codecs=opus','audio/mp4','audio/ogg;codecs=opus'].find(x=>MediaRecorder.isTypeSupported(x));
    rec=mime?new MediaRecorder(stream,{mimeType:mime}):new MediaRecorder(stream);
    chunks=[];rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
    rec.onstop=()=>finishRecording(l,rec.mimeType);
    rec.onerror=e=>{clearTimeout(timer);stream?.getTracks().forEach(t=>t.stop());stream=null;recording=false;busy=false;$('record-status').textContent='تعذر التسجيل: '+(e.error?.message||'خطأ في الميكروفون');setControls()};
    rec.start();recording=true;$('record-status').textContent='تحدث الآن، ثم اضغط إيقاف التسجيل (الحد الأقصى 30 ثانية).';
    timer=setTimeout(()=>{if(rec?.state==='recording')rec.stop()},30000);
  }catch(e){stream?.getTracks().forEach(t=>t.stop());stream=null;$('record-status').textContent='تعذر بدء التسجيل: '+e.message}
  finally{starting=false;setControls()}
};
async function clip(l){const r=await fetch(l.audio);if(!r.ok)throw Error('التسجيل غير متاح');return pcm(await r.arrayBuffer())}
$('run-test').onclick=async()=>{
  if(!ready||busy)return;
  const l=current(),wrong=lessons[(index+15)%lessons.length];
  clearRef();busy=true;setControls();$('test-result').hidden=true;$('test-state').textContent='اختبار التسجيلين: انتظر قليلًا…';
  try{
    const a=await score(await clip(l),l.target);
    const b=await score(await clip(wrong),l.target);
    $('matched').textContent=pct(a.prob);$('mismatched').textContent=pct(b.prob);$('wrong-sentence').textContent=wrong.text;
    $('test-summary').textContent=a.prob>b.prob?'المؤشر الأعلى للتسجيل المطابق في هذه المقارنة.':'لم يميز المحرك التسجيل المطابق في هذه المقارنة.';
    $('test-result').hidden=false;$('test-state').textContent='انتهى الاختبار؛ لم تُضف أي محاولة إلى سجل التدريب.';
  }catch(e){$('test-state').textContent='تعذر الاختبار: '+e.message}
  finally{busy=false;setControls()}
};
$('export-data').onclick=()=>{
  const data={version:'0.1',language:'lb',engine:'IPA',date:new Date().toISOString(),history:saved.history,lessons:lessons.map(l=>({id:l.id,text:l.text}))};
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
init();
if('serviceWorker' in navigator&&window.isSecureContext)navigator.serviceWorker.register('./sw.js',{scope:'./'}).catch(console.warn);

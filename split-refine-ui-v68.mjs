import {validateApplication67} from './split-apply-v67.mjs';
import {limits68,move68,shift68,round68,validateWindows68} from './split-refine-core-v68.mjs';
import {activate68,buffer68,schedule68,samples68} from './precise-playback-v68.mjs';
import {strict65} from './split-audit-v65.mjs';
const $=id=>document.getElementById(id),KEY='letz-drill-split68-draft';
const button=(text,action,disabled=false)=>{const b=document.createElement('button');b.type='button';b.textContent=text;b.onclick=action;b.disabled=disabled;return b};
const p=(text,dir='rtl',cls='')=>{const el=document.createElement('p');el.dir=dir;el.className=cls;el.textContent=text;return el};
export function mountSplitRefine68(api){
 let doc=null,index=0,loaded=false,busy=false,player=null,serial=0,audioData=null,heard=new Set(),confirmed=new Set(),step=.1,selected=0,storage=true,autoNext=true;
 const row=()=>doc?.rows[index],out=$('split68-status');
 const status=s=>{out.textContent=s};
 const stopPlayback=()=>{serial++;player?.stop();player=null};
 const stop=()=>{stopPlayback();heard.clear();confirmed.clear();audioData=null;draw()};
 const available=()=>api.available()&&!busy;
 const valid=d=>{validateApplication67(d,api.cards());if(d.refinementVersion!=='0.68'||d.rows.some(r=>r.refine68!==true))throw Error('هذا ليس ملف ضبط V0.68 الخاص.');return d};
 function save(){try{localStorage.setItem(KEY,JSON.stringify({doc,index}));storage=true}catch{storage=false}}
 function atNext(from,dir=1){for(let i=from+dir;i>=0&&i<(doc?.rows.length||0);i+=dir)if(!api.applied(doc.rows[i].id))return i;return -1}
 function controls(){
  const r=row(),ok=available(),applied=r&&api.applied(r.id),done=doc?.rows.filter(x=>api.applied(x.id)).length||0;
  $('split68-file').disabled=!ok;$('split68-stop').disabled=!player;$('split68-prev').disabled=!ok||atNext(index,-1)<0;$('split68-next').disabled=!ok||atNext(index)<0;
  $('split68-confirm').disabled=!ok||!r||applied||confirmed.size!==r.parts.length;
  $('split68-export').disabled=!ok||!doc;
  $('split68-summary').textContent=doc?`${done}/${doc.rows.length} بطاقة معتمدة · ${doc.rows.length-done} متبقية${storage?'':' · تعذر حفظ المسودة؛ صدّرها قبل الإغلاق'}`:'استورد ملف الضبط الخاص V0.68.';
  if(!loaded&&ok){loaded=true;try{const saved=JSON.parse(localStorage.getItem(KEY)||'null');if(saved?.doc){doc=valid(saved.doc);index=Math.max(0,Math.min(doc.rows.length-1,Number(saved.index)||0));if(api.applied(row().id)){const n=atNext(-1);if(n>=0)index=n}draw()}}catch{status('لم تُستعد المسودة؛ استورد الملف الخاص مجددًا.')}}
 }
 function select(i){if(i<0||!doc||i>=doc.rows.length)return;stopPlayback();index=i;selected=0;heard.clear();confirmed.clear();audioData=null;save();draw();$('split68-title').scrollIntoView?.({behavior:'smooth',block:'start'})}
 function changed(edit){if(!available()||!row()||api.applied(row().id))return;
  try{stopPlayback();const result=edit();valid({...doc,rows:[result.row]});doc.rows[index]=result.row;for(const i of result.adjusted){heard.delete(i);confirmed.delete(i)}save();status('تم تعديل الحدود فقط. أعد الاستماع وتأكيد المقاطع المتغيرة.');draw()}
  catch(e){status(String(e.message||e));controls()}
 }
 function draw(){
  controls();const target=$('split68-parts');target.replaceChildren();const r=row();if(!r)return;
  const applied=api.applied(r.id),locked=!available()||applied;
  $('split68-title').textContent=`${index+1}/${doc.rows.length} · ${r.id}${applied?' · معتمدة بالفعل':' · '+confirmed.size+'/'+r.parts.length+' مقاطع مؤكدة'}`;
  target.append(p(r.note68||'اضبط الحدود قبل الاعتماد.','rtl','note'));
  if(applied){target.append(p('هذه البطاقة معتمدة؛ لن يُعاد تقسيمها.'));return}
  const toolbar=document.createElement('div');toolbar.className='row';
  const label=document.createElement('label');label.textContent='مقدار تغيير الحد';const sel=document.createElement('select');for(const [v,t] of [[.05,'0.05 ث'],[.1,'0.1 ث'],[.25,'0.25 ث'],[.5,'0.5 ث'],[1,'1 ث'],[2,'2 ث']]){const opt=document.createElement('option');opt.value=String(v);opt.textContent=t;sel.append(opt)}sel.value=String(step);sel.disabled=locked;sel.onchange=()=>{step=Number(sel.value);draw()};label.append(sel);toolbar.append(label);
  const auto=document.createElement('label'),check=document.createElement('input');check.type='checkbox';check.checked=autoNext;check.disabled=locked;check.onchange=()=>{autoNext=check.checked};auto.append(check,document.createTextNode(' تشغيل التالي تلقائيًا بعد تأكيد المقطع'));toolbar.append(auto);
  toolbar.append(button('▶ سماع السياق قبل وبعد',()=>void listen(-1),locked));
  if(!r.original.ranges){toolbar.append(button('← إزاحة الكل أبكر',()=>changed(()=>shift68(row(),-step,audioData?.buffer.duration)),locked),button('إزاحة الكل لاحقًا →',()=>changed(()=>shift68(row(),step,audioData?.buffer.duration)),locked))}
  target.append(toolbar);
  for(const [i,part] of r.parts.entries()){
   const div=document.createElement('div');div.className='panel';div.append(p(part.text,'ltr','transcript'),p(part.ar));
   div.append(p(part.check68?'الفحص الجديد ('+part.check68.model+'): '+part.check68.text:'فرضية الفحص السابق: '+part.previousRecognized,'ltr','note'));
   const t=document.createElement('div');t.className='note';t.dir='ltr';t.textContent=`${part.window.start.toFixed(3)} – ${part.window.end.toFixed(3)} s`;div.append(t);
   const playRow=document.createElement('div');playRow.className='row';playRow.append(button(heard.has(i)?'✓ استمعت · أعد الاستماع':'▶ استمع إلى المقطع '+(i+1),()=>void listen(i),locked),button(confirmed.has(i)?'✓ مطابق سمعيًا':'سليم تمامًا',()=>{if(available()&&heard.has(i)){confirmed.add(i);status('سُجل تأكيدك السمعي لهذا المقطع.');draw();if(autoNext){const next=r.parts.findIndex((_,j)=>j>i&&!confirmed.has(j));if(next>=0)void listen(next)}}},locked||!heard.has(i)),button('يحتاج ضبطًا',()=>{heard.delete(i);confirmed.delete(i);selected=i;status('اضبط بداية أو نهاية هذا المقطع ثم أعد الاستماع.');draw()},locked));div.append(playRow);
   const edit=document.createElement('details');edit.open=selected===i;const summary=document.createElement('summary');summary.textContent='ضبط بداية ونهاية المقطع';edit.append(summary);edit.ontoggle=()=>{if(edit.open)selected=i};
   for(const [side,label] of [['start','البداية'],['end','النهاية']]){const controls=document.createElement('div');controls.className='row';controls.append(p(label+' ('+part.window[side].toFixed(3)+' ث)','rtl','note'),button('← أبكر',()=>{selected=i;changed(()=>move68(row(),i,side,-step,audioData?.buffer.duration))},locked),button('لاحقًا →',()=>{selected=i;changed(()=>move68(row(),i,side,step,audioData?.buffer.duration))},locked),button('▶ اسمع حول الحد',()=>void listen(i,side),locked));edit.append(controls)}
   edit.append(p('إذا كان الحد مشتركًا يتحرك طرف المقطع المجاور معه. التداخل الغائي المقصود يبقى مستقلًا.','rtl','note'));
   edit.append(button('فحص الكلمات للمقطع الحالي (اختياري)',()=>void recognize(i),locked||!api.asrReady()));div.append(edit);target.append(div);
  }
 }
 async function getAudio(r,context,n,ticket){
  if(audioData?.hash===r.hash)return audioData;
  const local=await api.archive(r);if(n!==serial)throw Error('أُلغي التشغيل');api.guard(ticket);
  const buffer=await buffer68(context,local,r.hash);if(n!==serial)throw Error('أُلغي التشغيل');api.guard(ticket);
  audioData={hash:r.hash,buffer,local};return audioData;
 }
 async function listen(i,edge){
  const r=row();if(!available()||!r||api.applied(r.id))return;stopPlayback();const n=++serial,t=api.ticket();
  try{const context=await activate68();if(n!==serial)return;status('جارٍ قراءة الصوت الأصلي…');const {buffer}=await getAudio(r,context,n,t);if(n!==serial)return;
   let w;if(i<0){const [lo,hi]=limits68(r,buffer.duration);w={start:Math.max(lo,r.parts[0].window.start-3),end:Math.min(hi,r.parts.at(-1).window.end+3)}}else if(edge){const q=r.parts[i].window[edge];w={start:Math.max(0,q-.8),end:Math.min(buffer.duration,q+.8)}}else {validateWindows68(r,buffer.duration);w=r.parts[i].window;heard.delete(i);confirmed.delete(i)}
   player=schedule68(context,buffer,{...w,onDone:()=>{if(n!==serial)return;player=null;if(i>=0&&!edge){heard.add(i);status('اكتمل الاستماع؛ اختر «سليم تمامًا» فقط إذا لم تسمع أي كلمة زائدة أو حرف مبتور.')}else status('اكتمل سماع السياق؛ لا يُحتسب تأكيدًا للمقطع.');draw()},onError:e=>{if(n!==serial)return;player=null;status(String(e.message||e));draw()}});player.start();controls();
  }catch(e){if(n===serial){player=null;status(String(e.message||e));draw()}}
 }
 async function recognize(i){const r=row();if(!available()||!r||!api.asrReady()||api.applied(r.id))return;stopPlayback();const n=++serial;let t;
  try{const context=await activate68();if(n!==serial)return;t=api.start();busy=true;draw();status('جارٍ فحص هذا المقطع فقط…');const {buffer}=await getAudio(r,context,n,t);validateWindows68(r,buffer.duration);const part=r.parts[i],v=await api.recognize(await samples68(buffer,part.window),part.text);api.guard(t);if(n!==serial)return;if(v.error)throw Error(v.error);
   part.check68={model:v.model,text:v.text,exact:strict65(part.text,v.text).exact};save();status('انتهى فحص الكلمات؛ لا يغني عن الاستماع.');
  }catch(e){if(n===serial)status(String(e.message||e))}finally{busy=false;if(t!==undefined)api.finish();draw()}
 }
 $('split68-file').onchange=async()=>{const file=$('split68-file').files?.[0];$('split68-file').value='';if(!file||!available())return;try{if(file.size>2e6)throw Error('الملف كبير جدًا.');const next=valid(JSON.parse(await file.text()));if(!available())throw Error('افتح الإدارة مجددًا.');if(doc&&!confirm('استبدال المسودة الحالية؟ البطاقات المعتمدة والنتائج لن تتغير.'))return;doc=next;const n=atNext(-1);select(n<0?0:n);status('تمت مطابقة الملف. لا تُعدّل أي بطاقة قبل اعتمادك.')}catch(e){status(String(e.message||e));draw()}};
 $('split68-prev').onclick=()=>select(atNext(index,-1));$('split68-next').onclick=()=>select(atNext(index));$('split68-stop').onclick=()=>{stopPlayback();controls()};
 $('split68-export').onclick=()=>{if(!doc||!available())return;const url=URL.createObjectURL(new Blob([JSON.stringify(doc,null,2)],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download='Letz-Drill-V068-Refinement-Draft-'+new Date().toISOString().replace(/[:.]/g,'-')+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),5000)};
 $('split68-confirm').onclick=async()=>{const r=row();if(!available()||!r||api.applied(r.id)||confirmed.size!==r.parts.length)return;if(!confirm('هل سمعت كل المقاطع كاملة دون حرف مبتور أو كلمة زائدة؟ سيُحفظ الأصل ونتائجه كما هما.'))return;
  stopPlayback();busy=true;draw();try{const add=await api.commit([r],'listen');save();const n=atNext(index);if(n>=0)select(n);else{heard.clear();confirmed.clear();draw()}status('تم اعتماد البطاقة · زيادة '+add+' في عدد البطاقات النشطة. انتقل إلى التالية أو صدّر النتائج.')}catch(e){status(String(e.message||e))}finally{busy=false;draw()}
 };
 return {render:controls,stop};
}

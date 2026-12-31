import {validateApplication67} from './split-apply-v67.mjs';
import {originalPlayback} from './original-playback.mjs';
const $=id=>document.getElementById(id);
export function mountSplitApply67(api){
 let doc=null,index=0,busy=false,player=null,url=null,playback=null,serial=0,heard=new Set();
 const out=$('split67-status'),row=()=>doc?.rows[index];
 const stop=()=>{serial++;playback?.stop();playback=null;player?.pause();player=null;if(url)URL.revokeObjectURL(url);url=null};
 const pendingExact=()=>doc?.rows.filter(r=>r.category==='exact-asr'&&!api.applied(r.id))||[];
 const controls=()=>{
  const ready=api.available()&&!busy,r=row(),applied=r&&api.applied(r.id);
  $('split67-file').disabled=!ready;
  $('split67-prev').disabled=!ready||!doc||index===0;
  $('split67-next').disabled=!ready||!doc||index===doc.rows.length-1;
  $('split67-exact').disabled=!ready||!pendingExact().length;
  $('split67-confirm').disabled=!ready||!r||applied||heard.size!==r.parts.length;
  $('split67-stop').disabled=!player;
  $('split67-summary').textContent=doc?doc.rows.length+' بطاقة في المراجعة · '+pendingExact().length+' مطابقة حرفيًا تنتظر الاعتماد · '+doc.rows.filter(r=>api.applied(r.id)).length+' مقسمة · '+(doc.deferredCards||0)+' مؤجلة':'اختر ملف الاعتماد الخاص.';
 };
 function render(){
  const target=$('split67-parts'),r=row();target.replaceChildren();controls();
  if(!r)return;
  $('split67-title').textContent=(index+1)+'/'+doc.rows.length+' · '+r.id+(api.applied(r.id)?' · مقسمة بالفعل':r.category==='exact-asr'?' · مطابقة حرفيًا':' · تحتاج استماعًا');
  for(const [i,p] of r.parts.entries()){
   const section=document.createElement('div');section.className='panel';
   const text=document.createElement('p');text.dir='ltr';text.textContent=p.text;
   const tr=document.createElement('p');tr.textContent=p.ar;
   const rec=document.createElement('p');rec.dir='ltr';rec.className='note';rec.textContent='Base: '+p.recognized;
   const button=document.createElement('button');button.type='button';button.textContent=heard.has(i)?'✓ استمعت · أعد الاستماع':'▶ استمع إلى المقطع '+(i+1);
   button.disabled=!api.available()||busy;button.onclick=()=>void listen(r,p,i);section.append(text,tr,rec,button);target.append(section);
  }
 }
 async function listen(r,p,i){
  if(!api.available()||busy||row()!==r)return;
  stop();const n=++serial,t=api.ticket();out.textContent='جارٍ قراءة التسجيل الأصلي…';
  try{
   const archive=await api.archive(r);if(n!==serial)return;api.guard(t);
   player=new Audio();url=URL.createObjectURL(archive.blob);player.src=url;
   playback=originalPlayback(player,{start:p.window.start,end:p.window.end,ranges:p.window.ranges,repeat:1,speed:1,onDone:()=>{if(n!==serial)return;stop();heard.add(i);out.textContent='اكتمل الاستماع. اعتمد فقط إذا استمعت للكلمات كاملة دون زيادة.';render()},onError:e=>{if(n!==serial)return;stop();out.textContent=String(e.message||e);render()}});
   playback.start();controls();
  }catch(e){if(n===serial){stop();out.textContent=String(e.message||e);render()}}
 }
 $('split67-file').onchange=async()=>{
  const input=$('split67-file'),file=input.files?.[0];input.value='';if(!file||!api.available()||busy)return;
  try{
   if(file.size>2*1024*1024)throw Error('ملف المراجعة كبير جدًا.');
   const next=validateApplication67(JSON.parse(await file.text()),api.cards());if(next.rows.some(r=>r.refine68===true))throw Error('استورد هذا الملف في قسم الضبط الدقيق V0.68 أدناه.');
   if(!api.available())throw Error('افتح الإدارة مجددًا.');
   stop();doc=next;index=0;heard.clear();out.textContent='الملف مطابق للبطاقات الأصلية. لا تغيير قبل موافقتك.';
  }catch(e){out.textContent=String(e.message||e)}
  render();
 };
 for(const [id,d] of [['split67-prev',-1],['split67-next',1]])$(id).onclick=()=>{if(!api.available()||busy||!doc)return;stop();index=Math.max(0,Math.min(doc.rows.length-1,index+d));heard.clear();render()};
 $('split67-stop').onclick=()=>{stop();controls()};
 async function apply(rows,mode){
  if(!api.available()||busy||!rows.length)return;
  const n=rows.reduce((v,r)=>v+r.parts.length,0);
  if(!confirm('اعتماد '+rows.length+' بطاقة أصلية وتحويلها إلى '+n+' بطاقة مستقلة؟ تبقى الأصول ونتائجها محفوظة؛ لا يُعدّل الصوت.'))return;
  stop();busy=true;render();
  try{const add=await api.commit(rows,mode);out.textContent='تم الاعتماد. زاد عدد البطاقات النشطة بمقدار '+add+'، والنتائج القديمة محفوظة.';heard.clear()}
  catch(e){out.textContent=String(e.message||e)}
  finally{busy=false;render()}
 }
 $('split67-exact').onclick=()=>void apply(pendingExact(),'exact');
 $('split67-confirm').onclick=()=>{const r=row();if(r&&heard.size===r.parts.length&&!api.applied(r.id))void apply([r],'listen')};
 return {render:controls,stop};
}

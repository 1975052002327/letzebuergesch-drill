import {makeClip} from './book-clip.mjs';
import {mergeReview} from './book-review-import.mjs';
import {unpackChapter,getChapterAudio,listChapterAudio} from './book-archive.mjs';
import {loadLexicon,enrich} from './book-language.mjs';
import {makeCards} from './book-auto-core.mjs';
const $=id=>document.getElementById(id);
const KEY='letz-drill-a1-automation-v06';
function node(tag,text){const e=document.createElement(tag);if(text!=null)e.textContent=text;return e}
export async function setupAuto(cat,callbacks,access){
 let state={tracks:{}};try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(s?.tracks)state=s}catch{}
 let running=false,pause=false,importing=false,current=1,keys=new Set(await listChapterAudio()),lex=null,preview=null,previewUrl=null,previewTimer=null,previewToken=0;
 const persist=()=>localStorage.setItem(KEY,JSON.stringify(state));
 const report=s=>$('auto-state').textContent=s;
 function stopPreview(){previewToken++;if(preview){preview.pause();preview.removeAttribute('src');preview.load();preview=null}if(previewUrl){URL.revokeObjectURL(previewUrl);previewUrl=null}clearTimeout(previewTimer)}
 function status(){let done=0,failed=0,all=0,eligible=0,approved=0,provisional=0,activeListening=0,activeScored=0;for(const t of cat.tracks){const r=state.tracks[t.id];if(r?.status==='done')done++;if(r?.status==='failed')failed++;for(const c of r?.cards||[]){all++;if(c.eligible&&!c.approved)eligible++;if(c.listeningOnly&&!c.approved)provisional++;if(c.approved||callbacks.hasCard(c.id)){approved++;if(c.listeningOnly)activeListening++;else if(c.reviewRevision===2)activeScored++}}}
 $('auto-progress').style.width=(done/32*100)+'%';$('auto-summary').textContent=keys.size+' / 32 صوتًا محفوظًا · '+done+' / 32 تسجيلًا محللًا · '+failed+' تحتاج إعادة محاولة · '+all+' بطاقة مقترحة · '+approved+' أُضيفت للتدريب · '+eligible+' جاهزة · '+provisional+' للاستماع فقط بانتظار الإضافة'+(state.reviewVersion===2?' · '+activeScored+' تقييم · '+activeListening+' استماع مضافة':'');
 $('auto-run').disabled=running||importing||keys.size!==32||done===32;$('auto-pause').disabled=!running||pause;$('auto-zip').disabled=running||importing;$('auto-approve').disabled=running||importing||eligible===0;$('auto-provisional').disabled=running||importing||provisional===0;$('auto-review-file').disabled=running||importing||done!==32;
 const grid=$('auto-tracks');grid.replaceChildren();const group=node('div');group.className='auto-grid';for(const t of cat.tracks){const r=state.tracks[t.id],b=node('button',String(t.n).padStart(2,'0')+' '+(r?.status==='done'?'✓':r?.status==='failed'?'!':'…'));b.className=r?.status||'';b.disabled=running||importing;b.onclick=()=>access.select(t.n);group.append(b)}grid.append(group);
 }
 const getLex=async()=>lex??=await loadLexicon();
 async function previewCard(c,a){stopPreview();const token=previewToken;try{const local=await getChapterAudio(c.trackId);if(token!==previewToken)return;if(!local||local.hash!==c.hash)throw Error('الصوت المطابق للبطاقة غير موجود');const clip=await makeClip(local.blob,c.start,c.end);if(token!==previewToken)return;preview=a;previewUrl=URL.createObjectURL(clip);a.src=previewUrl;a.onloadedmetadata=()=>{if(preview===a)a.play().catch(e=>report(e.message))}}catch(e){if(token===previewToken)report(e.message)}}
 function syncApproved(){for(const r of Object.values(state.tracks))for(const c of r.cards||[])if(callbacks.hasCard(c.id))c.approved=true;}
 function showTrack(n){current=n;stopPreview();const t=cat.tracks[n-1],r=state.tracks[t.id],wrap=$('auto-cards');wrap.replaceChildren();if(!r)return;const h=node('h3','البطاقات الآلية — '+t.topic);wrap.append(h);if(r.status==='failed'){wrap.append(node('p','تعذر التحليل: '+r.error+' — أعد تشغيل الإعداد لاستئناف المحاولة.'));return}if(!r.cards?.length){wrap.append(node('p','لم يُستخرج مقطع كلام موثوق من هذا التسجيل. يبقى كاملًا للاستماع والمراجعة، ولم يُحذف من الفصل.'));return}
 for(const c of r.cards){const item=node('div');item.className='auto-card';const stat=node('p',(c.approved||callbacks.hasCard(c.id)?'✓ أضيفت للتدريب':c.eligible?'✓ مطابقة آلية للنص ومهيأة للإضافة':c.status)+(c.coarse?' · حدود جزء صوتي كامل — تحتاج مراجعة':c.timed?' · توقيت تقريبي':' · توقيت يحتاج مراجعة')+(c.approx?' · نطق آلي يحتاج مراجعة':''));stat.className='note';const phrase=node('p',c.text||'مقطع غير محسوم');phrase.dir='ltr';phrase.className='auto-text';const ip=node('p',c.ipa?'['+c.ipa+']':c.ipaDraft?'IPA جزئي: '+c.ipaDraft:'IPA غير مكتمل: '+c.missing.join('، '));ip.dir='ltr';ip.className='auto-ipa';const ar=node('p',c.ar);ar.className='auto-ar';item.append(stat,phrase,ip,ar,node('small',c.translationKind));if(c.editorialNote){item.append(node('p',c.editorialNote))}if(c.recognized){const asr=node('p','سمع LuxASR: '+c.recognized);asr.dir='auto';asr.className='note';item.append(asr)}const a=node('audio');a.controls=true;a.preload='none';a.hidden=true;const hear=node('button','🔊 استمع إلى المقطع');hear.disabled=running||importing||!c.timed;hear.onclick=()=>{a.hidden=false;void previewCard(c,a)};item.append(hear,a);
 if(c.editorial!=='L'&&(!c.approved&&!callbacks.hasCard(c.id)||c.listeningOnly)){const add=node('button',c.eligible?'أضف للتدريب':'راجع النص والتوقيت وIPA للتقييم');add.disabled=running||importing;item.append(add);add.onclick=async()=>{if(running||importing)return;try{let l=await getLex();if(c.eligible&&!c.listeningOnly){callbacks.addCards([c],l);c.approved=true;syncApproved();persist();status();showTrack(n);return}
 const form=node('div');form.className='auto-edit';const text=node('textarea');text.dir='ltr';text.value=c.text;const ipa=node('input');ipa.dir='ltr';ipa.value=c.ipa;ipa.placeholder='IPA لكل كلمة';const ar=node('textarea');ar.value=c.ar;const start=node('input');start.type='number';start.step='.01';start.value=Number.isFinite(c.start)?String(c.start):'';const end=node('input');end.type='number';end.step='.01';end.value=Number.isFinite(c.end)?String(c.end):'';const suggest=node('button','إعادة اقتراح IPA والمعاني من القاموس');suggest.onclick=()=>{const v=enrich(text.value,l,callbacks.pilot());ipa.value=v.ipa;ar.value=v.ar;report(v.ipa?'تم اقتراح IPA؛ راجع الصوت.':'IPA غير متاح لبعض الكلمات: '+v.missing.join('، '))};const ok=node('button','راجعت النص والتوقيت وIPA — أضف');ok.onclick=()=>{try{if(!start.value||!end.value||!ipa.value.trim())throw Error('أدخل التوقيت وIPA أولًا');const x={...c,text:text.value.trim(),ipa:ipa.value.trim(),ar:ar.value.trim(),start:Number(start.value),end:Number(end.value),translationKind:'راجعه المتعلم',approved:true,eligible:false,provisional:false,listeningOnly:false,reviewRevision:2,approx:false,timingNote:'راجعه المتعلم',phonetics:null};if(c.listeningOnly&&callbacks.hasCard(c.id))callbacks.promoteListening(x,l);else callbacks.addCards([x],l);Object.assign(c,x);persist();status();showTrack(n)}catch(e){report(e.message)}};form.append(node('label','النص'),text,node('label','IPA'),ipa,node('label','العربية'),ar,node('label','البداية بالثواني'),start,node('label','النهاية بالثواني'),end,suggest,ok);item.append(form);add.disabled=true;}catch(e){report(e.message)}}}
 wrap.append(item)
 }
 }
 $('auto-zip').onchange=async()=>{const f=$('auto-zip').files?.[0];if(!f||running||importing)return;importing=true;access.lock(true);status();try{report('التحقق من الأرشيف…');await unpackChapter(f,cat.tracks,(i,n)=>report('التحقق من الصوت '+i+' / '+n));keys=new Set(await listChapterAudio());report('تم حفظ '+keys.size+' تسجيلًا محليًا. اضغط ابدأ الإعداد.')}catch(e){report('تعذر الاستيراد: '+e.message+' — نزّل ZIP الرسمي من الرابط في الأعلى.')}finally{importing=false;access.lock(false);$('auto-zip').value='';status();showTrack(current)}};
 $('auto-run').onclick=async()=>{if(running||importing||keys.size!==32)return;if(!callbacks.canTranscribe()){report('انتظر جاهزية LuxASR وخلو قائمة التحليل.');return}if(!access.hasDrafts()){report('استورد الكتاب الرسمي أولًا ليتاح التحقق من النصوص المطابقة.');return}try{await getLex()}catch(e){report(e.message);return}
 if(!callbacks.beginBatch()){report('تعذر بدء التحليل. انتظر جاهزية المحرك.');return}
 running=true;pause=false;stopPreview();access.lock(true);status();showTrack(current);try{
  for(const t of cat.tracks){if(pause)break;if(state.tracks[t.id]?.status==='done')continue;
   if(!callbacks.batchReady()){report('توقف LuxASR. أعد تشغيله ثم استأنف.');break}
   const r=await getChapterAudio(t.id);if(!r){state.tracks[t.id]={status:'failed',error:'الصوت المحلي غير موجود'};persist();status();continue}
   try{report('جاري إعداد التسجيل '+t.n+' / 32: '+t.topic);const seg=await callbacks.timedTranscribe(r.blob,(i,n)=>report('التسجيل '+t.n+' / 32 · الجزء '+i+' / '+n));const draft=access.getDraft(t.id)||'';const cards=makeCards(t,seg,draft,lex,callbacks.pilot(),r);state.tracks[t.id]={status:'done',cards,hash:r.hash};persist()
   }catch(e){state.tracks[t.id]={status:'failed',error:String(e.message||e)};persist();if(!callbacks.batchReady())break}status();
  }
  report(pause?'تم التوقف بعد آخر تسجيل مكتمل؛ يمكنك الاستئناف.':'انتهت هذه الجولة. راجع عدد التسجيلات المكتملة والمتبقية، ثم أضف البطاقات المطابقة.');
 }catch(e){report('توقف الإعداد: '+String(e.message||e))}
 finally{running=false;callbacks.endBatch();access.lock(false);syncApproved();status();showTrack(current)}
 };
 $('auto-pause').onclick=()=>{pause=true;report('سيتوقف التطبيق بعد انتهاء التسجيل الحالي ويحفظ النتيجة.');status()};
 $('auto-approve').onclick=async()=>{if(running||importing)return;try{const l=await getLex(),cards=Object.values(state.tracks).flatMap(r=>r.cards||[]).filter(c=>c.eligible&&!c.approved&&!callbacks.hasCard(c.id));if(!cards.length)return;const n=callbacks.addCards(cards,l);syncApproved();persist();status();showTrack(current);report('أضيفت '+n+' بطاقة تلقائيًا. البقية بقيت للمراجعة.')}catch(e){report(e.message)}};

 $('auto-review-file').onchange=async()=>{const f=$('auto-review-file').files?.[0];if(!f||running||importing)return;importing=true;access.lock(true);stopPreview();status();try{
   if(f.size>8000000)throw Error('ملف المراجعة أكبر من الحد المسموح');
   const l=await getLex(),patch=JSON.parse(await f.text()),result=mergeReview(patch,state,cat,l,callbacks.pilot());
   for(const t of cat.tracks){const a=await getChapterAudio(t.id);if(!a||a.hash!==result.state.tracks[t.id].hash)throw Error('الصوت المحلي لا يطابق المراجعة الخاصة.')}
   const previous=state;state=result.state;
   try{persist();callbacks.applyReview(result.all,result.superseded,l)}catch(e){state=previous;persist();throw e}
   syncApproved();persist();report('تم استيراد '+result.all.length+' بطاقة خاصة. أضف الجاهزة ثم بقية بطاقات الاستماع. المحاولات السابقة محفوظة.');
 }catch(e){report('تعذر الاستيراد: '+e.message)}finally{importing=false;access.lock(false);$('auto-review-file').value='';status();showTrack(current)}};
 $('auto-provisional').onclick=async()=>{if(running||importing)return;try{const l=await getLex(),cards=Object.values(state.tracks).flatMap(r=>r.cards||[]).filter(c=>c.listeningOnly&&!c.approved&&!callbacks.hasCard(c.id));const n=callbacks.addCards(cards,l);syncApproved();persist();status();showTrack(current);report('أضيفت '+n+' بطاقة للاستماع فقط دون درجة.')}catch(e){report(e.message)}};
 syncApproved();status();showTrack(current);
 return {showTrack,pause:stopPreview,snapshot:()=>state};
}

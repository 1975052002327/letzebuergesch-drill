import {isAdmin,adminTicket,requireAdmin,onAdminChange} from './admin-lock.mjs';
import {projectReviewV11,REVISION} from './book-review-v11.mjs';
import {projectReviewV13,REVISION13} from './book-review-v13.mjs';
import {makeClip} from './book-clip.mjs?v=13';
import {mergeReview} from './book-review-import.mjs?v=13';
import {unpackChapter,getChapterAudio,listChapterAudio,saveChapterAudio,verifyAudio} from './book-archive.mjs';
import {loadLexicon,enrich} from './book-language.mjs';
import {makeCards} from './book-auto-core.mjs';
const $=id=>document.getElementById(id);
const KEY='letz-drill-a1-automation-v06';
function node(tag,text){const e=document.createElement(tag);if(text!=null)e.textContent=text;return e}
export async function setupAuto(cat,callbacks,access){
 let state={tracks:{}};try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(s?.tracks)state=s}catch{}
 // The practice key is the recoverable commit point if the browser closed
 // between the two localStorage writes. Never replace the source audio.
 let recoveryNotice='';
 try{
  const main=JSON.parse(localStorage.getItem('letz-drill-pilot-v01')||'null');
  if(main?.bookReviewV13===REVISION13||main?.bookReviewV11===REVISION){
   const projected=main?.bookReviewV13===REVISION13?projectReviewV13(state,main):projectReviewV11(state,main);if(JSON.stringify(projected)!==JSON.stringify(state)){
    state=projected;try{localStorage.setItem(KEY,JSON.stringify(state))}catch{recoveryNotice='المراجعة محفوظة في التدريب؛ يُستعاد عرض الفصل تلقائيًا. مساحة التخزين غير كافية لحفظ العرض الثانوي.'}
   }
  }
 }catch(e){recoveryNotice='تعذر استعادة عرض الفصل: '+e.message;}
 let running=false,pause=false,importing=false,current=1,keys=new Set(await listChapterAudio()),lex=null,preview=null,previewUrl=null,previewTimer=null,previewToken=0;
 const persist=()=>localStorage.setItem(KEY,JSON.stringify(state));
 const report=s=>$('auto-state').textContent=s; if(recoveryNotice)report(recoveryNotice);
 function stopPreview(){previewToken++;if(preview){preview.pause();preview.removeAttribute('src');preview.load();preview=null}if(previewUrl){URL.revokeObjectURL(previewUrl);previewUrl=null}clearTimeout(previewTimer)}
 function status(){let done=0,failed=0,all=0,eligible=0,approved=0,provisional=0,activeListening=0,activeScored=0,activeWords=0,activeManual=0,activeInvalid=0,archived=0;for(const t of cat.tracks){const r=state.tracks[t.id];if(r?.status==='done')done++;if(r?.status==='failed')failed++;for(const c of r?.cards||[]){all++;if(c.reviewV13?.mode==='archived'){archived++;continue}if(c.eligible&&!c.approved)eligible++;if(c.listeningOnly&&!c.approved)provisional++;if(c.approved||callbacks.hasCard(c.id)){approved++;if(c.reviewV11?.mode==='invalid')activeInvalid++;else if(c.manualOnly)activeManual++;else if(c.asrOnly)activeWords++;else if(c.listeningOnly)activeListening++;else if([2,3,4,5].includes(c.reviewRevision))activeScored++}}}
 $('auto-progress').style.width=(done/32*100)+'%';$('auto-summary').textContent=keys.size+' / 32 صوتًا محفوظًا · '+done+' / 32 تسجيلًا محللًا · '+failed+' تحتاج إعادة محاولة · '+all+' بطاقة مقترحة · '+approved+' أُضيفت للتدريب · '+eligible+' جاهزة · '+provisional+' للاستماع فقط بانتظار الإضافة'+([2,3,4,5].includes(state.reviewVersion)?' · '+activeScored+' تقييم IPA · '+activeListening+' استماع فقط مضافة'+([3,4,5].includes(state.reviewVersion)?' · '+activeWords+' كلمات فقط':'')+([4,5].includes(state.reviewVersion)?' · '+activeManual+' تسجيل ومقارنة · '+(state.reviewVersion===5?archived+' مؤرشفة':activeInvalid+' مراجع غير صالحة'):''):'');
 const audits=Object.values(state.tracks).flatMap(r=>r.cards||[]).filter(c=>c.audit),nref=audits.filter(c=>c.audit.native).length,gaps=Object.values(state.tracks).reduce((n,r)=>n+(r.coverage?.gaps?.length||0),0),inspected=Object.values(state.tracks).filter(r=>r.coverage).length;
 $('auto-audit-summary').hidden=!audits.length;$('auto-audit-summary').textContent=(state.reviewVersion===5?'مراجعة V0.13: '+approved+' بطاقة نشطة · '+archived+' مؤرشفة · نتائج المحاولات محفوظة.':state.reviewVersion===4?'مراجعة V0.11: '+inspected+'/32 تسجيلًا · '+audits.length+' بطاقة فُحصت آليًا · '+gaps+' فترة صوتية تحتاج تحققًا سمعيًا خارج البطاقات.':'مراجعة V0.9: '+inspected+'/32 تسجيلًا · '+audits.length+' بطاقة أعيد التعرف عليها · '+nref+' اختُبرت بمرجع IPA · '+gaps+' فترات صوتية قصيرة خارج البطاقات (افتح حالة التسجيل).');
 $('auto-run').disabled=running||importing||keys.size!==32||done===32;$('auto-pause').disabled=!running||pause;$('auto-zip').disabled=running||importing;$('auto-approve').disabled=running||importing||eligible===0;$('auto-provisional').disabled=running||importing||provisional===0;$('auto-review-file').disabled=running||importing||done!==32;
 const grid=$('auto-tracks');grid.replaceChildren();const group=node('div');group.className='auto-grid';for(const t of cat.tracks){const r=state.tracks[t.id],b=node('button',String(t.n).padStart(2,'0')+' '+(r?.status==='done'?'✓':r?.status==='failed'?'!':'…'));b.className=r?.status||'';if(r?.coverage?.gaps?.length)b.textContent+=' +'+r.coverage.gaps.length;b.disabled=running||importing;b.onclick=()=>access.select(t.n);group.append(b)}grid.append(group);
 }
 const getLex=async()=>lex??=await loadLexicon();
 async function previewCard(c,a){stopPreview();const token=previewToken;try{const local=await getChapterAudio(c.trackId);if(token!==previewToken)return;if(!local||local.hash!==c.hash)throw Error('الصوت المطابق للبطاقة غير موجود');const clip=await makeClip(local.blob,c.start,c.end,c.reviewV13?.ranges);if(token!==previewToken)return;preview=a;previewUrl=URL.createObjectURL(clip);a.src=previewUrl;a.onloadedmetadata=()=>{if(preview===a)a.play().catch(e=>report(e.message))}}catch(e){if(token===previewToken)report(e.message)}}
 function syncApproved(){for(const r of Object.values(state.tracks))for(const c of r.cards||[])if(c.reviewV13?.mode!=='archived'&&callbacks.hasCard(c.id))c.approved=true;}
 function showTrack(n){current=n;stopPreview();const t=cat.tracks[n-1],r=state.tracks[t.id],wrap=$('auto-cards');wrap.replaceChildren();if(!r)return;const h=node('h3','البطاقات الآلية — '+t.topic);wrap.append(h);if(r.status==='failed'){wrap.append(node('p','تعذر التحليل: '+r.error+' — أعد تشغيل الإعداد لاستئناف المحاولة.'));return}if(r.coverage?.gaps?.length){
 const panel=node('div');panel.className='auto-card';panel.append(node('h3','فترات صوتية خارج البطاقات'),node('p','تم اكتشاف صوت في هذه الفترات؛ قد يكون حرفًا أو كلامًا أو ضوضاء. النص أدناه فرضية LuxASR وليس تفريغًا محققًا.'));
 for(const g of r.coverage.gaps){const label=node('p',g.start.toFixed(2)+'–'+g.end.toFixed(2)+' ثانية · '+(g.hypothesis||'لا نص مؤكد'));label.dir='auto';const a=node('audio');a.controls=true;a.hidden=true;a.preload='none';const b=node('button','🔊 استمع إلى الفترة');b.disabled=running||importing;b.onclick=()=>{a.hidden=false;void previewCard({trackId:t.id,hash:r.hash,start:g.start,end:g.end},a)};panel.append(label,b,a)}wrap.append(panel);
 }
 if(!r.cards?.length){wrap.append(node('p','لم يُستخرج مقطع كلام موثوق من هذا التسجيل. يبقى كاملًا للاستماع والمراجعة، ولم يُحذف من الفصل.'));return}
 for(const c of r.cards){const item=node('div');item.className='auto-card';const stat=node('p',(c.reviewV13?.mode==='archived'?'مؤرشفة خارج التدريب':c.approved||callbacks.hasCard(c.id)?'✓ أضيفت للتدريب':c.eligible?'✓ مطابقة آلية للنص ومهيأة للإضافة':c.status)+(c.coarse?' · حدود جزء صوتي كامل — تحتاج مراجعة':c.timed?' · توقيت تقريبي':' · توقيت يحتاج مراجعة')+(c.approx?' · نطق آلي يحتاج مراجعة':''));stat.className='note';const phrase=node('p',c.text||'مقطع غير محسوم');phrase.dir='ltr';phrase.className='auto-text';const ip=node('p',c.ipa?(c.listeningOnly?'IPA مقترح: ':'')+'['+c.ipa+']':c.ipaDraft?'IPA جزئي: '+c.ipaDraft:'IPA غير مكتمل: '+c.missing.join('، '));ip.dir='ltr';ip.className='auto-ipa';const ar=node('p',c.ar);ar.className='auto-ar';item.append(stat,phrase,ip,ar,node('small',c.translationKind));if(c.reviewV13){item.append(node('p','البطاقة السابقة '+c.reviewV13.number+' · '+c.reviewV13.reason));if(c.reviewV13.mode==='archived'){const a=callbacks.archiveAttempts?.(c.id);if(a)item.append(node('p','محاولات محفوظة: '+a.count+' · أفضل IPA سابق: '+(a.bestIPA<0?'—':Math.round(a.bestIPA*100)+'%')+' · أفضل مطابقة سابقة: '+(a.bestWords<0?'—':Math.round(a.bestWords*100)+'%')))}if(c.reviewV13.referenceChanged)item.append(node('p','مؤشرات الاختبار أدناه تخص المرجع السابق وليست اختبارًا جديدًا.'))}if(c.reviewV11){item.append(node('p',c.status+' · '+c.reviewV11.reason));if(c.reviewV11.tiny)item.append(node('p',c.reviewV11.tiny.skipped||('Tiny على الأصل: '+c.reviewV11.tiny.text+' — فرضية آلية')));if(c.reviewV11.referenceChanged)item.append(node('p','توقيت سابق '+c.priorV11.start.toFixed(2)+'–'+c.priorV11.end.toFixed(2)+' ث، جديد '+c.start.toFixed(2)+'–'+c.end.toFixed(2)+' ث'))}else if(c.editorialNote){item.append(node('p',c.editorialNote))}if(c.audit){const a=c.audit;const info=node('p',(a.native?'الصوت البشري IPA '+Math.round(a.native.prob*100)+'% · اكتمال '+Math.round(a.native.completeness*100)+'%'+(a.control?' · مختلف '+Math.round(a.control.prob*100)+'%':''):'لم يتوفر هدف IPA كامل')+' · '+a.reason);info.className='note';item.append(info);const asr=node('p','LuxASR Base على المقطع الأصلي: '+(a.expectedWords?a.matched+'/'+a.expectedWords+' كلمة · ':'')+(a.asrText||'لم ينتج نصًا'));asr.dir='auto';asr.className='note';item.append(asr)}else if(c.recognized){const asr=node('p','سمع LuxASR: '+c.recognized);asr.dir='auto';asr.className='note';item.append(asr)}const a=node('audio');a.controls=true;a.preload='none';a.hidden=true;const hear=node('button','🔊 استمع إلى المقطع');hear.disabled=running||importing||!c.timed||c.reviewV11?.mode==='invalid'||c.reviewV13?.mode==='archived';hear.onclick=()=>{a.hidden=false;void previewCard(c,a)};item.append(hear,a);
 if(isAdmin()&&![4,5].includes(state.reviewVersion)&&c.editorial!=='L'&&(!c.approved&&!callbacks.hasCard(c.id)||c.listeningOnly)){const add=node('button',c.eligible?'أضف للتدريب':'راجع النص والتوقيت وIPA للتقييم');add.disabled=running||importing;item.append(add);add.onclick=async()=>{const ticket=adminTicket();if(ticket===null||running||importing)return;try{let l=await getLex();requireAdmin(ticket);if(c.eligible&&!c.listeningOnly){callbacks.addCards([c],l);c.approved=true;syncApproved();persist();status();showTrack(n);return}
 const form=node('div');form.className='auto-edit';const text=node('textarea');text.dir='ltr';text.value=c.text;const ipa=node('input');ipa.dir='ltr';ipa.value=c.ipa;ipa.placeholder='IPA لكل كلمة';const ar=node('textarea');ar.value=c.ar;const start=node('input');start.type='number';start.step='.01';start.value=Number.isFinite(c.start)?String(c.start):'';const end=node('input');end.type='number';end.step='.01';end.value=Number.isFinite(c.end)?String(c.end):'';const suggest=node('button','إعادة اقتراح IPA والمعاني من القاموس');suggest.onclick=()=>{if(adminTicket()!==ticket)return;const v=enrich(text.value,l,callbacks.pilot());ipa.value=v.ipa;ar.value=v.ar;report(v.ipa?'تم اقتراح IPA؛ راجع الصوت.':'IPA غير متاح لبعض الكلمات: '+v.missing.join('، '))};const ok=node('button','راجعت النص والتوقيت وIPA — أضف');ok.onclick=()=>{try{requireAdmin(ticket);if(!start.value||!end.value||!ipa.value.trim())throw Error('أدخل التوقيت وIPA أولًا');const x={...c,text:text.value.trim(),ipa:ipa.value.trim(),ar:ar.value.trim(),start:Number(start.value),end:Number(end.value),translationKind:'راجعه المتعلم',approved:true,eligible:false,provisional:false,listeningOnly:false,asrOnly:false,reviewRevision:state.reviewVersion===3?3:2,approx:false,timingNote:'راجعه المتعلم',phonetics:null,audit:null};if(c.listeningOnly&&callbacks.hasCard(c.id))callbacks.promoteListening(x,l);else callbacks.addCards([x],l);Object.assign(c,x);persist();status();showTrack(n)}catch(e){report(e.message)}};form.append(node('label','النص'),text,node('label','IPA'),ipa,node('label','العربية'),ar,node('label','البداية بالثواني'),start,node('label','النهاية بالثواني'),end,suggest,ok);item.append(form);add.disabled=true;}catch(e){report(e.message)}}}
 wrap.append(item)
 }
 }
 $('auto-zip').onchange=async()=>{const ticket=adminTicket(),f=$('auto-zip').files?.[0];if(ticket===null){$('auto-zip').value='';return;}if(!f||running||importing)return;importing=true;access.lock(true);status();try{report('التحقق من الأرشيف…');const staged=[];await unpackChapter(f,cat.tracks,(i,n)=>report('التحقق من الصوت '+i+' / '+n),async(id,rec)=>staged.push([id,rec]));
 const missing=[];for(const [id,rec] of staged){const prior=await getChapterAudio(id);if(prior&&prior.hash!==rec.hash)throw Error('يوجد تسجيل محفوظ ببصمة مختلفة؛ لن نستبدل صوتًا سابقًا: '+id);if(!prior)missing.push([id,rec])}
 requireAdmin(ticket);for(const [id,rec] of missing)await saveChapterAudio(id,rec);keys=new Set(await listChapterAudio());report('تم حفظ '+keys.size+' تسجيلًا محليًا. اضغط ابدأ الإعداد.')}catch(e){report('تعذر الاستيراد: '+e.message+' — نزّل ZIP الرسمي من الرابط في الأعلى.')}finally{importing=false;access.lock(false);$('auto-zip').value='';status();showTrack(current)}};
 $('auto-run').onclick=async()=>{const ticket=adminTicket();if(ticket===null)return;if(running||importing||keys.size!==32)return;if(!callbacks.canTranscribe()){report('انتظر جاهزية LuxASR وخلو قائمة التحليل.');return}if(!access.hasDrafts()){report('استورد الكتاب الرسمي أولًا ليتاح التحقق من النصوص المطابقة.');return}try{await getLex();requireAdmin(ticket)}catch(e){report(e.message);return}
 if(!callbacks.beginBatch()){report('تعذر بدء التحليل. انتظر جاهزية المحرك.');return}
 running=true;pause=false;stopPreview();access.lock(true);status();showTrack(current);try{
  for(const t of cat.tracks){if(pause||!isAdmin())break;if(state.tracks[t.id]?.status==='done')continue;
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
 $('auto-approve').onclick=async()=>{const ticket=adminTicket();if(ticket===null)return;if(running||importing)return;try{const l=await getLex(),cards=Object.values(state.tracks).flatMap(r=>r.cards||[]).filter(c=>c.eligible&&!c.approved&&!callbacks.hasCard(c.id));requireAdmin(ticket);if(!cards.length)return;const n=callbacks.addCards(cards,l);syncApproved();persist();status();showTrack(current);report('أضيفت '+n+' بطاقة تلقائيًا. البقية بقيت للمراجعة.')}catch(e){report(e.message)}};

 $('auto-review-file').onchange=async()=>{const ticket=adminTicket(),f=$('auto-review-file').files?.[0];if(ticket===null){$('auto-review-file').value='';return;}if(!f||running||importing)return;importing=true;access.lock(true);stopPreview();status();try{
   if(f.size>8000000)throw Error('ملف المراجعة أكبر من الحد المسموح');
   const l=await getLex(),patch=JSON.parse(await f.text()),result=mergeReview(patch,state,cat,l,callbacks.pilot());
   for(const t of cat.tracks){const a=await getChapterAudio(t.id);if(!a||a.hash!==result.state.tracks[t.id].hash)throw Error('الصوت المحلي لا يطابق المراجعة الخاصة.');
    if([4,5].includes(patch.version)){const verified=await verifyAudio(a.blob,t);if(verified.hash!==a.hash)throw Error('بصمة الصوت المحلي غير مطابقة للتسجيل '+t.n);}
   }
   requireAdmin(ticket);
   if(patch.version===5){
    const n=result.summary;
    const archived=result.all.filter(c=>c.reviewV13.mode==='archived').map(c=>c.reviewV13.number).join('، ');
    if(!confirm('مراجعة V0.13 الخاصة: '+(n.cards-n.archived)+' بطاقة نشطة من الفصل، '+n.archived+' مؤرشفة ('+archived+').\n'+n.ipa+' مؤشر IPA سابق، '+n.words+' تحقق كلمات، '+n.manual+' مقارنة سمعية. IPA الجديد مقترح حتى اختباره.\nتبقى المعرّفات والنتائج ومحاولات البطاقات المؤرشفة محفوظة. هل تطبق المراجعة؟')){report('أُلغي التطبيق؛ لم تتغير البيانات.');return;}
    requireAdmin(ticket);
    callbacks.applyReviewV13(result,l);
    state=projectReviewV13(result.state,JSON.parse(localStorage.getItem('letz-drill-pilot-v01')));
    try{persist();report('تم تطبيق V0.13: '+(n.cards-n.archived)+' بطاقة نشطة، '+n.archived+' مؤرشفة؛ المحاولات محفوظة.')}catch{report('تم حفظ التدريب والنتائج؛ سيُستعاد عرض الفصل تلقائيًا.')}
    return;
   }
   if(patch.version===4){
    const n=result.summary;
    const timingPreview=result.all.filter(c=>c.reviewV11.referenceChanged).map(c=>c.reviewV11.number+': '+c.priorV11.start.toFixed(2)+'–'+c.priorV11.end.toFixed(2)+' ← '+c.start.toFixed(2)+'–'+c.end.toFixed(2)).join('\n');
    const invalidNumbers=result.all.filter(c=>c.reviewV11.mode==='invalid').map(c=>c.reviewV11.number).join('، ');
    if(!confirm('مراجعة V0.11 الخاصة — '+n.cards+' بطاقة، '+n.changed+' تعديلات في المرجع.\n'+n.ipa+' تقييم IPA وكلمات، '+n.words+' كلمات فقط، '+n.manual+' تسجيل ومقارنة، '+n.invalid+' مرجع غير صالح ('+invalidNumbers+').\nالتوقيت القديم ← الجديد، بالثواني:\n'+timingPreview+'\nلن يُحذف أي تسجيل أو محاولة أو بطاقة. هل تطبق المراجعة؟')){report('أُلغي التطبيق؛ لم تتغير البيانات.');return;}
    requireAdmin(ticket);
    // App validates active-card references before the single atomic commit.
    callbacks.applyReviewV11(result,l);
    state=projectReviewV11(result.state,JSON.parse(localStorage.getItem('letz-drill-pilot-v01')));
    try{persist();report('تم تطبيق V0.11 على '+n.cards+' بطاقة في مكانها؛ '+n.changed+' مراجع معدلة، وحُفظت المحاولات والأرقام السابقة.')}catch{report('تم حفظ التدريب V0.11 ومحاولاته؛ سيُستعاد عرض الفصل من التدريب عند الفتح القادم.')}
    return;
   }
   const previous=state;state=result.state;
   try{persist();callbacks.applyReview(result.all,result.superseded,l)}catch(e){state=previous;persist();throw e}
   syncApproved();persist();report(patch.version===3?'تم تحديث '+result.all.length+' بطاقة في مكانها. حافظنا على الأرقام والمحاولات السابقة؛ يمكنك فتح التدريب مباشرة.':'تم استيراد '+result.all.length+' بطاقة خاصة. أضف الجاهزة ثم بقية بطاقات الاستماع. المحاولات السابقة محفوظة.');
 }catch(e){report('تعذر الاستيراد: '+e.message)}finally{importing=false;access.lock(false);$('auto-review-file').value='';status();showTrack(current)}};
 $('auto-provisional').onclick=async()=>{const ticket=adminTicket();if(ticket===null)return;if(running||importing)return;try{const l=await getLex(),cards=Object.values(state.tracks).flatMap(r=>r.cards||[]).filter(c=>c.reviewV13?.mode!=='archived'&&c.listeningOnly&&!c.approved&&!callbacks.hasCard(c.id));requireAdmin(ticket);const n=callbacks.addCards(cards,l);syncApproved();persist();status();showTrack(current);report('أضيفت '+n+' بطاقة للاستماع أو للتحقق من الكلمات دون درجة IPA.')}catch(e){report(e.message)}};
 onAdminChange(v=>{if(!v){if(running){pause=true;report('أُقفلت الإدارة. سيتوقف الإعداد بعد التسجيل الحالي.')} $('auto-zip').value='';$('auto-review-file').value=''}status();showTrack(current)});
 syncApproved();status();showTrack(current);
 return {showTrack,pause:stopPreview,snapshot:()=>state};
}

// Play the exact imported MP3 Blob through the browser's native media decoder.
// No audio filters, resampling/export by the application, volume changes or WAV
// encoding. Only seek/pause at saved card boundaries (and user speed/repeat).
export function originalPlayback(audio,{start,end,ranges,repeat=1,speed=1,onDone=()=>{},onError=()=>{}}){
 const spans=ranges??[[start,end]];
 if(!Number.isFinite(start)||!Number.isFinite(end)||start<0||end<=start||
    !Array.isArray(spans)||spans.length<1||spans.some((r,i)=>!Array.isArray(r)||r.length!==2||
       r.some(x=>!Number.isFinite(x))||r[0]<start||r[1]>end||r[1]<=r[0]||i>0&&r[0]<=spans[i-1][1])||
    !Number.isInteger(repeat)||repeat<1||repeat>5||!Number.isFinite(speed)||speed<=0)
  throw Error('حدود التشغيل غير صالحة');
 let active=false,serial=0,part=0,left=repeat,timer=null,metadataTimer=null,seekTimer=null,waiting=false;
 function stop(){
  active=false;serial++;waiting=false;clearTimeout(timer);clearTimeout(metadataTimer);clearTimeout(seekTimer);
  audio.pause();audio.onended=null;audio.ontimeupdate=null;audio.onloadedmetadata=null;audio.onseeked=null;audio.onerror=null;
 }
 function fail(e){if(!active)return;stop();onError(e instanceof Error?e:Error('تعذر تشغيل التسجيل الأصلي'))}
 function finish(){if(!active)return;stop();onDone()}
 function watch(){
  if(!active||waiting)return;
  clearTimeout(timer);
  if(!audio.seeking&&audio.currentTime>=spans[part][1]){advance();return}
  // A short timer supplements coarse timeupdate events; never advance by
  // wall-clock time alone, since a stalled/paused media clock has not ended.
  timer=setTimeout(watch,25);
 }
 function advance(){
  if(!active||waiting)return;
  waiting=true;clearTimeout(timer);audio.pause();
  const next=part+1<spans.length;
  if(next)part++;else{part=0;left--}
  if(left<=0){finish();return}
  // Preserve the existing short pause between intentionally separate ranges.
  timer=setTimeout(()=>{if(active)playSpan()},next?150:0);
 }
 function playSpan(){
  if(!active)return;
  const ticket=++serial;
  waiting=false;
  try{
   if(Number.isFinite(audio.duration)&&spans[part][0]>=audio.duration)throw Error('المقطع خارج التسجيل');
   audio.playbackRate=speed;
   audio.onended=()=>{if(active&&ticket===serial)advance()};
   audio.ontimeupdate=()=>{if(active&&ticket===serial&&!audio.paused)watch()};
   const beginSound=()=>{
    if(!active||ticket!==serial)return;
    clearTimeout(seekTimer);audio.onseeked=null;
    try{Promise.resolve(audio.play()).then(()=>{if(active&&ticket===serial)watch()}).catch(e=>{if(active&&ticket===serial)fail(e)})}catch(e){fail(e)}
   };
   audio.currentTime=spans[part][0];
   if(audio.seeking){
    // Avoid starting sound while the device is still seeking in the MP3.
    audio.onseeked=beginSound;
    seekTimer=setTimeout(()=>{if(active&&ticket===serial)fail(Error('لم يكتمل تحديد بداية المقطع'))},12000);
   }else beginSound();
  }catch(e){fail(e)}
 }
 function begin(){
  if(active)return;active=true;part=0;left=repeat;serial++;
  audio.onerror=()=>fail(Error('تعذر تحميل التسجيل الأصلي'));
  const ready=()=>{if(!active)return;clearTimeout(metadataTimer);audio.onloadedmetadata=null;playSpan()};
  if(Number.isFinite(audio.duration)&&audio.readyState!==0)ready();
  else{
   metadataTimer=setTimeout(()=>fail(Error('تعذر تحميل بيانات التسجيل الأصلي')),12000);
   audio.onloadedmetadata=ready;audio.load();
  }
 }
 return {start:begin,stop,get active(){return active}};
}

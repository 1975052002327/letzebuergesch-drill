// Decode the unmodified original archive into the browser's playback buffer.
// Time positions are scheduled on the audio clock, not a JS pause timer.
// No new files, no lossy transcoding; 5 ms de-click at each scheduled edge.
let ctx=null,cached=null,inflight=null;
export async function activate68(){
 const C=globalThis.AudioContext||globalThis.webkitAudioContext;
 if(!C)throw Error('التشغيل الدقيق غير متاح في هذا المتصفح.');
 if(!ctx||ctx.state==='closed'){ctx=new C();cached=null;inflight=null}
 if(ctx.state!=='running')await ctx.resume();
 if(ctx.state!=='running')throw Error('تعذر تنشيط الصوت؛ اضغط الاستماع مرة أخرى.');
 return ctx;
}
export async function buffer68(context,local,hash){
 if(local.hash!==hash||!(local.blob instanceof Blob))throw Error('الصوت الأصلي غير مطابق.');
 if(cached?.hash===hash&&cached.context===context)return cached.buffer;
 if(inflight?.hash===hash&&inflight.context===context)return inflight.promise;
 const job={hash,context};cached=null;inflight=job;
 job.promise=(async()=>{const b=await context.decodeAudioData(await local.blob.arrayBuffer());if(!b.length||!b.duration)throw Error('تعذر قراءة الصوت.');if(inflight===job)cached={hash,context,buffer:b};return b})().finally(()=>{if(inflight===job)inflight=null});
 return job.promise;
}
export function schedule68(context,buffer,{start,end,ranges,repeat=1,speed=1,onDone=()=>{},onError=()=>{}}){
 const spans=ranges||[[start,end]];let active=false,nodes=[],generation=0;
 if(!Number.isInteger(repeat)||repeat<1||repeat>5||!Number.isFinite(speed)||speed<=0||speed>2||!spans.length||spans.some(([a,b],i)=>!Number.isFinite(a)||!Number.isFinite(b)||a<0||b<=a||b>buffer.duration+.025||i>0&&a<spans[i-1][1]))throw Error('حدود التشغيل الدقيق غير صالحة.');
 function stop(){generation++;active=false;for(const {source,gain} of nodes){source.onended=null;try{source.stop()}catch{}try{source.disconnect();gain.disconnect()}catch{}}nodes=[]}
 function startPlayback(){if(active)return;active=true;const ticket=++generation;
  try{let when=context.currentTime+.035;
   for(let j=0;j<repeat;j++)for(let i=0;i<spans.length;i++){
    const [a,b]=spans[i],duration=Math.min(b,buffer.duration)-a,wall=duration/speed,fade=Math.min(.005,wall/3);
    if(duration<=0)throw Error('المقطع خارج التسجيل.');
    const source=context.createBufferSource(),gain=context.createGain();source.buffer=buffer;source.playbackRate.value=speed;source.connect(gain);gain.connect(context.destination);
    gain.gain.setValueAtTime(0,when);gain.gain.linearRampToValueAtTime(1,when+fade);gain.gain.setValueAtTime(1,when+wall-fade);gain.gain.linearRampToValueAtTime(0,when+wall);
    nodes.push({source,gain});const final=j===repeat-1&&i===spans.length-1;
    source.onended=()=>{if(!active||ticket!==generation)return;if(final){stop();onDone()}};
    source.start(when,a,duration);when+=wall+.15;
   }
  }catch(e){stop();onError(e)}
 }
 return {start:startPlayback,stop,get active(){return active}};
}
// Extract only the required part for local ASR at 16 kHz, with no modification to archive.
export async function samples68(buffer,window){
 const spans=window.ranges||[[window.start,window.end]],total=spans.reduce((v,[a,b])=>v+b-a,0);
 const off=new OfflineAudioContext(1,Math.max(1,Math.ceil(total*16000)),16000);let t=0;
 for(const [a,b] of spans){const s=off.createBufferSource();s.buffer=buffer;s.connect(off.destination);s.start(t,a,b-a);t+=b-a}
 return (await off.startRendering()).getChannelData(0).slice();
}

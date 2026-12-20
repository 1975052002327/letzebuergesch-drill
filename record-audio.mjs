const RATE=16000;
export function playReadyCue(context){
 if(!context||context.state!=='running')return false;
 try{
  const time=context.currentTime+.035;
  for(const [hz,offset] of [[1000,0],[1400,.115]]){
   const osc=context.createOscillator(),gain=context.createGain();osc.type='sine';osc.frequency.value=hz;
   gain.gain.setValueAtTime(0,time+offset);gain.gain.linearRampToValueAtTime(.15,time+offset+.006);
   gain.gain.setValueAtTime(.15,time+offset+.070);gain.gain.linearRampToValueAtTime(0,time+offset+.086);
   osc.connect(gain);gain.connect(context.destination);osc.start(time+offset);osc.stop(time+offset+.09);
  }
  return true;
 }catch{return false;}
}
// Remove the audible two-tone cue only if it can be detected in the beginning of the recording.
// No arbitrary trimming of early speech when the cue wasn't captured by the microphone.
export function stripCapturedCue(samples){
 const frame=160,frames=Math.min(Math.floor(samples.length/frame),350),det=[];
 for(let i=0;i<frames;i++){
  const start=i*frame;let energy=0,s1=0,c1=0,s2=0,c2=0;
  for(let k=0;k<frame;k++){
   const x=samples[start+k],a=2*Math.PI*k/RATE;
   energy+=x*x;s1+=x*Math.sin(a*1000);c1+=x*Math.cos(a*1000);s2+=x*Math.sin(a*1400);c2+=x*Math.cos(a*1400);
  }
  const p1=2*(s1*s1+c1*c1)/(frame*energy||1),p2=2*(s2*s2+c2*c2)/(frame*energy||1);
  det.push(energy/frame>1e-7?(p1>.65&&p1>p2*2?1:p2>.65&&p2>p1*2?2:0):0);
 }
 for(let i=0;i+2<det.length;i++){
  if(det[i]!==1||det[i+1]!==1||det[i+2]!==1)continue;
  for(let j=i+5;j<Math.min(i+24,det.length-2);j++){
   if(det[j]===2&&det[j+1]===2&&det[j+2]===2){
    let end=j+3;while(end<det.length&&det[end]===2)end++;
    return {samples:samples.slice(Math.min(samples.length,end*frame+480)),cueRemoved:true};
   }
  }
 }
 return {samples,cueRemoved:false};
}
// A playable WAV uses exactly the PCM passed to the engines (no WebM seek-duration ambiguity).
export function wavBlob(samples){
 const bytes=new ArrayBuffer(44+samples.length*2),v=new DataView(bytes);
 function tag(offset,str){for(let i=0;i<str.length;i++)v.setUint8(offset+i,str.charCodeAt(i))}
 tag(0,'RIFF');v.setUint32(4,bytes.byteLength-8,true);tag(8,'WAVE');tag(12,'fmt ');v.setUint32(16,16,true);
 v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,RATE,true);v.setUint32(28,RATE*2,true);
 v.setUint16(32,2,true);v.setUint16(34,16,true);tag(36,'data');v.setUint32(40,samples.length*2,true);
 for(let i=0;i<samples.length;i++)v.setInt16(44+i*2,Math.round(Math.max(-1,Math.min(1,samples[i]))*32767),true);
 return new Blob([bytes],{type:'audio/wav'});
}

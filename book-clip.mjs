// Decode and cut sample-exact audio locally. Never send book audio to a server.
// Use a WAV blob so HTML audio naturally ends at the physical clip boundary.
export function encodeClip(audio,start,end){
 const rate=audio.sampleRate;
 if(!Number.isFinite(rate)||rate<=0||!Number.isFinite(start)||!Number.isFinite(end)||start<0||end<=start||end-start>120)throw Error('حدود المقطع غير صالحة');
 const a=Math.max(0,Math.round(start*rate)),b=Math.min(audio.length,Math.round(end*rate));if(b<=a)throw Error('المقطع خارج التسجيل');
 const channels=audio.numberOfChannels,len=b-a,view=new DataView(new ArrayBuffer(44+len*channels*2)),write=(i,s)=>{for(let j=0;j<s.length;j++)view.setUint8(i+j,s.charCodeAt(j))};
 write(0,'RIFF');view.setUint32(4,36+len*channels*2,true);write(8,'WAVE');write(12,'fmt ');view.setUint32(16,16,true);view.setUint16(20,1,true);view.setUint16(22,channels,true);view.setUint32(24,rate,true);view.setUint32(28,rate*channels*2,true);view.setUint16(32,channels*2,true);view.setUint16(34,16,true);write(36,'data');view.setUint32(40,len*channels*2,true);
 const data=Array.from({length:channels},(_,i)=>audio.getChannelData(i));
 for(let i=0;i<len;i++)for(let ch=0;ch<channels;ch++){const x=Math.max(-1,Math.min(1,data[ch][a+i]));view.setInt16(44+2*(i*channels+ch),Math.round(x*(x<0?32768:32767)),true)}
 return new Blob([view.buffer],{type:'audio/wav'});
}
export async function makeClip(blob,start,end){
 const ctx=new AudioContext();
 try{const audio=await ctx.decodeAudioData(await blob.arrayBuffer());return encodeClip(audio,start,end)}finally{await ctx.close().catch(()=>{})}
}

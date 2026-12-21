// Gauge and sound feedback adapted from the user's Deutsch Drill V1.12.
// The indicator is the experimental IPA score, not a certified assessment.
const GOAL=90;
export const scorePercent=prob=>Number.isFinite(prob)?Math.max(0,Math.min(100,Math.round(prob*100))):null;
export const scoreColor=n=>n==null?'#aab9cf':n<50?'#f87171':n<70?'#fb923c':n<80?'#facc15':n<90?'#86efac':'#4ade80';
export const gaugePoint=(n,r)=>[150-r*Math.cos(n*Math.PI/100),145-r*Math.sin(n*Math.PI/100)];
export function feedbackTones(n,withSweep=true){
 if(n==null)return [];
 const sweep=withSweep?Array.from({length:7},(_,j)=>({frequency:250+j*n*.65,delay:j*.09,duration:.075,volume:.018})):[];
 const notes=n>=GOAL?[523,659,784,1047]:n>=80?[523,659,784]:n>=70?[440,587]:[392,494];
 return sweep.concat(notes.map((frequency,j)=>({frequency,delay:(withSweep?.77:.03)+j*.13,duration:.20,volume:.04})));
}
export function createScoreFeedback({arcs,needle,score,announcement,color=null,label="مؤشر النطق التجريبي"}){
 const SVG='http://www.w3.org/2000/svg';
 const segments=[];
 for(let n=0;n<100;n+=2){
  const segment=document.createElementNS(SVG,'path');
  segment.setAttribute('d',`M${gaugePoint(n,120)} A120 120 0 0 1 ${gaugePoint(n+2,120)}`);
  segment.setAttribute('stroke',color?'#355363':scoreColor(n));segment.setAttribute('stroke-width','20');segment.setAttribute('fill','none');arcs.append(segment);segments.push(segment);
 }
 let generation=0,frameId=null,timeout=null,settle=null;
 const oscillators=new Set();
 function paint(n){
  score.textContent=n==null?'—':n+'%';score.setAttribute('fill',n==null?'#edf5fa':color||scoreColor(n));
  if(color)segments.forEach((s,i)=>s.setAttribute('stroke',n!=null&&i*2<n?color:'#355363'));
  const [x,y]=n==null?[150,145]:gaugePoint(n,100);
  needle.setAttribute('x2',String(x));needle.setAttribute('y2',String(y));
 }
 function stopSound(){for(const osc of oscillators){try{osc.stop()}catch{}try{osc.disconnect()}catch{}}oscillators.clear()}
 function cancel(){
  generation++;if(frameId!==null)cancelAnimationFrame(frameId);clearTimeout(timeout);
  frameId=null;timeout=null;stopSound();if(settle){const done=settle;settle=null;done()}
 }
 function mark(n){announcement.textContent=n==null?'لا توجد نتيجة بعد':label+': '+n+' بالمئة'}
 function reset(){cancel();paint(null);mark(null)}
 function play(context,tones){
  if(!context||context.state!=='running')return;
  for(const {frequency,delay,duration,volume} of tones){
   try{
    const osc=context.createOscillator(),gain=context.createGain(),t=context.currentTime+.02+delay;
    osc.type='sine';osc.frequency.value=frequency;
    gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(volume,t+.018);
    gain.gain.exponentialRampToValueAtTime(.0001,t+duration);
    osc.connect(gain);gain.connect(context.destination);oscillators.add(osc);
    osc.onended=()=>{oscillators.delete(osc);try{osc.disconnect();gain.disconnect()}catch{}};
    osc.start(t);osc.stop(t+duration+.01);
   }catch{}
  }
 }
 function show(prob){cancel();const n=scorePercent(prob);paint(n);mark(n)}
 function animate(prob,context,sound=true){
  cancel();const n=scorePercent(prob);if(n==null){paint(null);mark(null);return Promise.resolve()}
  const reduced=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(sound)play(context,feedbackTones(n,!reduced));
  if(reduced){paint(n);mark(n);return Promise.resolve()}
  const token=generation,start=performance.now(),duration=750;
  paint(0);
  return new Promise(resolve=>{
   settle=resolve;
   const finish=()=>{
    if(token!==generation)return;
    if(frameId!==null)cancelAnimationFrame(frameId);clearTimeout(timeout);frameId=null;timeout=null;
    paint(n);mark(n);const done=settle;settle=null;done?.();
   };
   function frame(now){
    if(token!==generation)return;
    const t=Math.max(0,Math.min(1,(now-start)/duration));
    paint(Math.round(n*(1-(1-t)**2)));
    if(t<1)frameId=requestAnimationFrame(frame);else finish();
   }
   frameId=requestAnimationFrame(frame);timeout=setTimeout(finish,1000);
  });
 }
 reset();
 return {animate,show,reset,cancel,stopSound};
}

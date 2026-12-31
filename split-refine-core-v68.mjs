// Draft adjustments change playback coordinates, never the source MP3 or the parent record.
export const round68=x=>Math.round(x*1000)/1000;
const EPS=.003;
const spans=w=>w.ranges||[[w.start,w.end]];
const close=(a,b)=>Math.abs(a-b)<=EPS;
export const limits68=(row,duration=Infinity)=>[Math.max(0,row.original.start-15),Math.min(duration,row.original.end+15)];
export function window68(row,start,end,duration=Infinity){
 start=round68(start);end=round68(end);const [lo,hi]=limits68(row,duration);
 if(!Number.isFinite(start)||!Number.isFinite(end)||start<lo-EPS||end>hi+EPS||end-start<.16)throw Error('الحد خارج مجال التسجيل أو المقطع أقصر من اللازم.');
 const orig=spans(row.original),allowed=orig.map(([a,b],i)=>[i===0?lo:a,i===orig.length-1?hi:b]);
 const ranges=allowed.map(([a,b])=>[round68(Math.max(a,start)),round68(Math.min(b,end))]).filter(([a,b])=>b-a>.001);
 if(!ranges.length||!close(ranges[0][0],start)||!close(ranges.at(-1)[1],end)||ranges.reduce((v,[a,b])=>v+b-a,0)<.16)throw Error('الحد يقع داخل فجوة مستبعدة من التسجيل.');
 return {start,end,...(ranges.length>1?{ranges}:{})};
}
const sameWindow=(a,b)=>a&&b&&close(a.start,b.start)&&close(a.end,b.end)&&spans(a).length===spans(b).length&&spans(a).every(([x,y],i)=>close(x,spans(b)[i][0])&&close(y,spans(b)[i][1]));
function overlaps(a,b){return a.characterStart<b.characterEnd&&b.characterStart<a.characterEnd}
export function validateWindows68(row,duration=Infinity){
 if(row.refine68!==true||row.category!=='listen-required'||!row.parts.every(p=>p.previousWindow&&sameWindow(p.window,window68(row,p.window.start,p.window.end,duration))))throw Error('حدود التصحيح غير صالحة: '+row.id);
 for(let i=1;i<row.parts.length;i++){
  const a=row.parts[i-1],b=row.parts[i],x=a.window,y=b.window,ov=overlaps(a,b);
  if(y.start<=x.start||y.end<=x.end||ov&&y.start>=x.end-EPS||!ov&&!close(x.end,y.start)&&!(row.original.ranges&&row.original.ranges.some(([s,e],j,rs)=>j<rs.length-1&&close(x.end,e)&&close(y.start,rs[j+1][0]))))throw Error('ترتيب الحدود أو التداخل غير مطابق للنص: '+row.id);
 }
 return row;
}
// Change one boundary; a normal adjoining part shares the cut. In an intentional
// overlap the independently editable start and end preserve the repeated text.
export function move68(row,i,side,delta,duration=Infinity){
 if(!['start','end'].includes(side)||!Number.isInteger(i)||i<0||i>=row.parts.length||!Number.isFinite(delta))throw Error('اختيار حد غير صالح.');
 const parts=row.parts.map(p=>({...p,window:{...p.window}})),p=parts[i],old=p.window[side],v=round68(old+delta),adjusted=new Set([i]);
 p.window=window68(row,side==='start'?v:p.window.start,side==='end'?v:p.window.end,duration);
 const j=side==='start'?i-1:i+1;
 if(j>=0&&j<parts.length&&!overlaps(p,parts[j])){
  const q=parts[j];q.window=window68(row,side==='end'?v:q.window.start,side==='start'?v:q.window.end,duration);adjusted.add(j);
 }
 for(const k of adjusted){delete parts[k].check68;parts[k].recognized=parts[k].previousRecognized??parts[k].recognized;parts[k].exact=parts[k].previousExact??parts[k].exact;}
 const next={...row,parts};validateWindows68(next,duration);return {row:next,adjusted:[...adjusted]};
}
export function shift68(row,delta,duration=Infinity){
 if(row.original.ranges)throw Error('للتسجيل ذي الفجوات، اضبط كل حد منفردًا.');
 const next={...row,parts:row.parts.map(p=>{const q={...p,window:window68(row,p.window.start+delta,p.window.end+delta,duration)};delete q.check68;q.recognized=q.previousRecognized??q.recognized;q.exact=q.previousExact??q.exact;return q})};
 validateWindows68(next,duration);return {row:next,adjusted:next.parts.map((_,i)=>i)};
}

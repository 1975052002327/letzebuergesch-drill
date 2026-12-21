import {makeBookTarget} from './book-target.mjs';
import {wordsOf,enrich} from './book-language.mjs';
// Select a contiguous, exact token sequence from the printed source, not a fuzzy replacement.
export function matchPrinted(spoken,printed,cursor=0){
 const a=wordsOf(spoken),b=wordsOf(printed);
 if(!a.length||a.length>50)return null;
 // Match short repeated single words only if unique after the previous match.
 const matches=[];
 for(let i=cursor;i+a.length<=b.length;i++){
  if(a.every((w,j)=>w.key===b[i+j].key))matches.push(i)
 }
 if(!matches.length||a.length<3&&matches.length>1)return null;
 const i=matches[0],j=i+a.length-1;
 let end=b[j].end;while(end<printed.length&&/[?!.,;:]/.test(printed[end]))end++;
 return {text:printed.slice(b[i].start,end).replace(/\s+/gu,' ').trim(),next:j+1}
}
// Fuzzy correspondence is a *suggestion*, never automatic eligibility.
function suggestPrinted(spoken,printed,cursor){
 const a=wordsOf(spoken),b=wordsOf(printed);if(a.length<3||a.length>25)return null;
 let best=null,second=Infinity;
 function dist(x,y){let p=Array.from({length:y.length+1},(_,i)=>i);for(let i=0;i<x.length;i++){const q=[i+1];for(let j=0;j<y.length;j++)q.push(Math.min(p[j+1]+1,q[j]+1,p[j]+(x[i].key===y[j].key?0:1)));p=q}return p[y.length]}
 for(let i=cursor;i<Math.min(b.length,cursor+120);i++)for(let m=Math.max(2,a.length-2);m<=a.length+2&&i+m<=b.length;m++){const score=dist(a,b.slice(i,i+m))/Math.max(a.length,m);if(!best||score<best.score){second=best?.score??Infinity;best={i,m,score}}else if(i!==best.i&&score<second)second=score}
 if(!best||best.score>.34||second-best.score<.08)return null;
 let end=b[best.i+best.m-1].end;while(end<printed.length&&/[?!.,;:]/.test(printed[end]))end++;
 return {text:printed.slice(b[best.i].start,end).replace(/\s+/gu,' ').trim(),next:best.i+best.m}
}
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export function makeCards(track,segments,printed,lex,pilot,record){
 let cursor=0,lastEnd=0;
 const cards=[];
 for(const s of segments){
  const valid=Number.isFinite(s.start)&&Number.isFinite(s.end)&&s.end>s.start&&s.start>=lastEnd-.1;
  let start=valid?clamp(s.start,0,record.seconds):null,end=valid?clamp(s.end,0,record.seconds):null;
  if(valid)lastEnd=end;
  const match=matchPrinted(s.text,printed,cursor);const suggestion=!match&&s.text?.trim()?suggestPrinted(s.text,printed,cursor):null;if(match)cursor=match.next;
  const text=(match?.text||suggestion?.text||s.text||'').replace(/\s+/gu,' ').trim();
  const x=enrich(text,lex,pilot),timed=valid&&end>start&&end-start<=20&&end-start>=.15;
  const id='auto-'+track.id+'-'+cards.length;let targetOK=false;
  if(x.ipa)try{makeBookTarget(text,x.ipa,pilot,lex.phones);targetOK=true}catch{}
  cards.push({id,trackId:track.id,n:track.n,text,ipa:x.ipa,ar:x.ar,translationKind:x.translationKind,missing:x.missing,arabicMissing:x.arabicMissing,start,end,hash:record.hash,seconds:record.seconds,matched:!!match,timed,approved:false,approx:x.approx,coarse:!!s.coarse,eligible:!!(match&&timed&&targetOK&&!s.coarse&&!x.approx&&text.split(/\s+/).length<=20&&text.length<=220),recognized:suggestion?s.text:undefined,status:match?'مطابق للنص المستخرج':suggestion?'اقتراح مقطَع من الكتاب — راجع اختلاف التعرف':text?'تفريغ آلي يحتاج مراجعة':'لم يُتعرف على النص — استمع أو أدخل النص'})
 }
 return cards;
}
// Prefer a nearby quiet cut; never invent timestamps for words unavailable from the model.
export function chunkBounds(samples,rate=16000){
 const out=[];let start=0;
 while(start<samples.length){
  let end=Math.min(samples.length,start+18*rate);
  if(end<samples.length){
   let best=Infinity,cut=end;for(let i=end-2*rate;i<=Math.min(samples.length-1,end+rate);i+=Math.floor(rate*.05)){
    let e=0;for(let j=Math.max(start,i-400);j<Math.min(samples.length,i+400);j+=4)e+=samples[j]*samples[j];
    if(e<best){best=e;cut=i}
   }end=cut
  }out.push([start,end]);start=end;
 }return out
}
export function normalizeSegments(output,offset,duration){
 const chunks=Array.isArray(output.chunks)?output.chunks:[];
 const full=String(output.text||chunks.map(c=>c.text).join(' ')).trim();
 const coarse=()=>[{text:full,start:offset,end:offset+duration,coarse:true}];
 if(!chunks.length||chunks.some(c=>typeof c.timestamp?.[0]!=='number'||typeof c.timestamp?.[1]!=='number'||c.timestamp[0]>=duration||c.timestamp[1]<=c.timestamp[0]))return coarse();
 const out=[];let last=0;
 for(const c of chunks){let a=c.timestamp?.[0],b=c.timestamp?.[1];const valid=typeof a==='number'&&typeof b==='number'&&a>=last-.1&&b>a&&a<duration; if(valid){a=clamp(a,0,duration);b=clamp(b,0,duration);last=b}
 out.push({text:String(c.text||'').trim(),start:valid?offset+a:null,end:valid?offset+b:null})
 }return out
}

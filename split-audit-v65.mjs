import {tokens,compareWords} from './word-check.mjs';
const eps=.003, round=x=>Math.round(x*1000)/1000;
const close=(a,b)=>Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=eps;
const spanList=w=>w.ranges||[[w.start,w.end]];
const eq=(a,b)=>Array.isArray(a)&&Array.isArray(b)&&a.length===b.length&&a.every((v,i)=>Array.isArray(v)&&Array.isArray(b[i])&&v.length===2&&b[i].length===2&&close(v[0],b[i][0])&&close(v[1],b[i][1]));
const validWindow=w=>w&&Number.isFinite(w.start)&&Number.isFinite(w.end)&&w.start>=0&&w.end-w.start>=.12&&Array.isArray(spanList(w))&&spanList(w).length>=1&&spanList(w).length<=3&&spanList(w).every((a,i,s)=>Array.isArray(a)&&a.length===2&&Number.isFinite(a[0])&&Number.isFinite(a[1])&&a[1]>a[0]&&(!i||a[0]>s[i-1][1]))&&close(spanList(w)[0][0],w.start)&&close(spanList(w).at(-1)[1],w.end);
export function contained65(w,parent){return validWindow(w)&&validWindow(parent)&&spanList(w).every(([a,b])=>spanList(parent).some(([x,y])=>a>=x-eps&&b<=y+eps))}
export function validatePlan65(plan,rawCards){
 if(plan?.kind!=='letz-drill-split65-audio-review'||plan.schema!==1||plan.status!=='draft-only'||!Array.isArray(plan.rows)||plan.rows.length<1||plan.rows.length>150)throw Error('ملف مراجعة التقسيم غير صالح.');
 const raw=new Map(rawCards.map(c=>[c.id,c])),seen=new Set();
 for(const r of plan.rows){
  const c=raw.get(r?.id),o=r?.original;
  if(seen.has(r?.id)||!c||typeof r.text!=='string'||r.text!==c.text||r.trackId!==c.trackId||r.hash!==c.hash||!/^([a-f0-9]{64})$/.test(r.hash)||!validWindow(o)||!close(o.start,c.start)||!close(o.end,c.end)||!eq(spanList(o),c.reviewV13?.ranges||[[c.start,c.end]])||!Array.isArray(r.parts)||r.parts.length<2||r.parts.length>8)throw Error('البطاقة أو الأرشيف غير مطابق: '+String(r?.id||''));
  seen.add(r.id);
  let covered=0;
  for(const p of r.parts){
   const a=p?.characterStart,b=p?.characterEnd;
   if(!Number.isInteger(a)||!Number.isInteger(b)||a<0||b<=a||b>r.text.length||r.text.slice(a,b)!==p.text||!tokens(p.text).length||!contained65(p.trial,o)||a>covered&&r.text.slice(covered,a).trim()||a<covered&&!r.overlap||b<=covered)throw Error('حدود النص أو الصوت غير صالحة: '+r.id);
   covered=b;
  }
  if(r.text.slice(covered).trim())throw Error('النص غير مغطى بالكامل: '+r.id);
 }
 return plan;
}
// Word timestamps are a model hypothesis; use only if all tokens match,
// each chunk maps to one token and timestamps are monotonic within the clip.
export function wordWindows65(row,chunks){
 if(row.original.ranges||!Array.isArray(chunks)||!chunks.length)return null;
 const duration=row.original.end-row.original.start,words=[];
 for(const c of chunks){
  const t=tokens(c?.text);
  if(!t.length)continue;
  const [a,b]=c.timestamp||[];
  if(t.length!==1||!Number.isFinite(a)||!Number.isFinite(b)||a<-.05||b<a||a>duration+.1||b>duration+.2||words.length&&a<words.at(-1).end-.12)return null;
  words.push({token:t[0],start:Math.max(0,a),end:Math.min(duration,b)});
 }
 const expected=tokens(row.text);
 if(words.length!==expected.length||expected.some((t,i)=>t!==words[i].token))return null;
 const seam=n=>{
  if(n<=0)return row.original.start;
  if(n>=words.length)return row.original.end;
  const l=words[n-1].end,r=words[n].start,logical=(l+r)/2;
  const pos=row.seams?.find(s=>s.characterOffsets?.some(i=>tokens(row.text.slice(0,i)).length===n));
  const alternatives=(pos?.alternatives||[]).filter(p=>Number.isFinite(p.mid)&&Math.abs(p.mid-logical)<=.20&&p.mid>=Math.min(l,r)-.10&&p.mid<=Math.max(l,r)+.10);
  alternatives.sort((a,b)=>Math.abs(a.mid-logical)-Math.abs(b.mid-logical));
  return round(row.original.start+(alternatives[0]?.mid??logical));
 };
 const wins=row.parts.map(p=>({start:seam(tokens(row.text.slice(0,p.characterStart)).length),end:seam(tokens(row.text.slice(0,p.characterEnd)).length)}));
 return wins.every(w=>contained65(w,row.original))?wins:null;
}
export function outcome65(row,results){
 if(results.length!==row.parts.length||results.some((r,i)=>!r||r.text!==row.parts[i].text||!contained65(r.window,row.original)))return 'incomplete';
 return results.every(r=>r.exact===true)?'exact-asr-review-required':'needs-refinement';
}
export const strict65=(expected,recognized)=>compareWords(expected,recognized);

// V0.66: resume a partial diagnostic without accepting any changes to study cards.
export function readProgress66(report,plan,identity){
 if(report?.kind!=='letz-drill-split65-audio-diagnostic'||!['0.65','0.66'].includes(report.version)||report.applied!==false||report.planIdentity!==identity||report.cardCount!==plan.rows.length||!Array.isArray(report.results)||report.results.length>plan.rows.length*2)throw Error('تقرير الاستئناف لا يطابق خطة المراجعة.');
 const by=new Map(plan.rows.map(r=>[r.id,r])),out=Object.create(null);
 for(const r of report.results){
  const row=by.get(r?.id),model=r?.model,k=model+':'+r?.id;
  if(!row||!['base','small'].includes(model)||Object.hasOwn(out,k)||r.trackId!==row.trackId||r.hash!==row.hash||!validWindow(r.original)||!eq(spanList(r.original),spanList(row.original))||!Array.isArray(r.windows)||r.windows.length!==row.parts.length||!r.windows.every(w=>contained65(w,row.original))||!Array.isArray(r.parts)||r.parts.length>row.parts.length)throw Error('نتيجة فحص غير مطابقة: '+String(r?.id||''));
  const parts=r.parts.map((p,i)=>{
   const text=row.parts[i].text,window=r.windows[i];
   if(p?.index!==i||p.text!==text||typeof p.recognized!=='string'||p.recognized.length>5000||!validWindow(p.window)||!eq(spanList(p.window),spanList(window))||!(p.error===null||p.error===undefined||typeof p.error==='string'))throw Error('مقطع مستأنف غير مطابق: '+row.id);
   const comparison=p.error?null:strict65(text,p.recognized);
   return {index:i,text,window,recognized:p.recognized,exact:!!comparison?.exact,comparison,error:p.error||null};
  });
  out[k]={id:r.id,model,trackId:r.trackId,hash:r.hash,original:row.original,parent:r.parent??null,method:r.method==='word-timestamps-plus-quiet-candidates'?r.method:'acoustic-draft-only',windows:r.windows,parts,status:outcome65(row,parts)};
 }
 return out;
}
export function mergeProgress66(a,b){
 const out={...a};
 for(const [k,v] of Object.entries(b)){
  const old=out[k];
  if(!old||!old.parts?.length){out[k]=v;continue}
  if(!v.parts.length)continue;
  const n=Math.min(old.parts.length,v.parts.length);
  for(let i=0;i<n;i++){
   const p=old.parts[i],q=v.parts[i];
   if(p.text!==q.text||p.recognized!==q.recognized||!eq(spanList(p.window),spanList(q.window))||p.error!==q.error)throw Error('توجد فحوص مختلفة للبطاقة '+v.id+'؛ لم يُستبدل التقرير المحفوظ.');
  }
  if(v.parts.length>old.parts.length)out[k]=v;
 }
 return out;
}

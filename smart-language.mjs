// Lightweight, offline, conservative lexical/syntactic recognition rules.
// Not an ASR or a pronunciation assessor. Never rewrite a model's transcript.
// The denominator and operation indices always use the pre-existing tokens().
import {tokens,compareWords} from './word-check.mjs';
export const SMART_VERSION=17;
const normalize=t=>String(t??'').normalize('NFC').toLocaleLowerCase('lb').replace(/[’‘ʼ]/g,"'");
const wordPattern=/[\p{L}\p{M}\p{N}]+(?:'[\p{L}\p{M}\p{N}]+)*'?/gu;
const scan=t=>{const text=normalize(t);return {text,words:[...text.matchAll(wordPattern)].map(m=>({v:m[0],start:m.index,end:m.index+m[0].length}))}};
const cardinal=new Map([
 ...'null eent zwee dräi véier fënnef sechs siwen aacht néng zéng eelef zwielef dräizéng véierzeng fofzéng siechzéng siwwenzéng uechtzéng nonzéng zwanzeg eenanzwanzeg zweeanzwanzeg dräianzwanzeg véieranzwanzeg fënnefanzwanzeg sechsanzwanzeg siwenanzwanzeg aachtanzwanzeg nénganzwanzeg'.split(' ').map((w,n)=>[w,String(n)]),
 ...'drësseg véierzeg fofzeg siechzeg siwwenzeg achtzeg nonzeg'.split(' ').map((w,n)=>[w,String(30+n*10)]),
 ['véierzéng','14'],['honnert','100'],['zweehonnert','200'],['zweehonnertfofzeg','250'],['fënnefhonnert','500'],['siwenhonnertfofzeg','750'],['dausend','1000'],['zéngdausend','10000'],['honnertdausend','100000'],['eng millioun','1000000']
]);
const compounds=new Map([['joreszäiten',['jores zäiten']],['wannechgelift',['wann ech gelift']]]);
const functionWords=new Set(['e','en','eng','de','den',"d'",'ech','du','hien','hatt','si','mir','dir','et','an','a','am','um','op','fir','vun','vu','zu','mat','net','kee','keen']);
const isDigit=x=>/^[0-9٠-٩۰-۹]+$/.test(x);
const digits=x=>x.replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-0x660)).replace(/[۰-۹]/g,c=>String(c.charCodeAt(0)-0x6f0));
const validInt=x=>/^(?:0|[1-9][0-9]{0,8})$/.test(x);
// Capture only a complete numeric expression. Dot thousands and NBSP groups
// are accepted in this Luxembourgish setting. Commas and ordinary whitespace
// could be a decimal or two separate spoken numbers; leave them unnormalized.
function numberGroups(s){
 const out=new Map(),parts=s.words;
 for(let i=0;i<parts.length;i++){
  const w=parts[i];if(!isDigit(w.v))continue;
  if(i>0&&isDigit(parts[i-1].v)&&/^[.,\u00a0\u202f]$/.test(s.text.slice(parts[i-1].end,w.start)))continue;
  let j=i+1;
  while(j<parts.length&&isDigit(parts[j].v)&&/^[.,\u00a0\u202f]$/.test(s.text.slice(parts[j-1].end,parts[j].start)))j++;
  const raw=s.text.slice(w.start,parts[j-1].end),d=digits(raw);
  if(w.start>0&&/[+\-−]/.test(s.text[w.start-1])){i=j-1;continue}
  let n=null;
  if(validInt(d))n=d;else if(/^[1-9][0-9]{0,2}(?:\.[0-9]{3})+$/.test(d)||/^[1-9][0-9]{0,2}(?:[\u00a0\u202f][0-9]{3})+$/.test(d)){
   const clean=d.replace(/[.\u00a0\u202f]/g,'');if(validInt(clean))n=clean;
  }
  if(n!==null)out.set(i,{len:j-i,raw,n,kind:'digits'});
  i=j-1;
 }
 return out;
}
function numberOptions(s,g,i){
 const w=s.words[i]?.v;if(!w)return [];
 const out=g.has(i)?[g.get(i)]:[];
 for(let k=1;k<=2&&i+k<=s.words.length;k++){
  const ws=s.words.slice(i,i+k),raw=ws.map(x=>x.v).join(' ');
  if(k>1&&!/^\s+$/u.test(s.text.slice(ws[0].end,ws[1].start)))continue;
  if(cardinal.has(raw))out.push({len:k,raw,n:cardinal.get(raw),kind:'word'});
 }
 return out;
}
function lexicalGroups(s,i){
 const head=s.words[i]?.v;if(!head)return [];
 const out=[];
 if(compounds.has(head))out.push({len:1,canonical:head,raw:head});
 for(const [canonical,forms] of compounds)for(const form of forms){
  const words=form.split(' '),seq=s.words.slice(i,i+words.length);
  if(seq.length===words.length&&seq.every((w,j)=>w.v===words[j]&&(j===0||/^\s+$/u.test(s.text.slice(seq[j-1].end,w.start)))))
    out.push({len:seq.length,canonical,raw:form});
 }
 return out;
}
function equivalents(a,b,ga,gb,i,j){
 const out=[];
 for(const x of numberOptions(a,ga,i))for(const y of numberOptions(b,gb,j)){
  // Do not collapse different written words simply because they have the
  // same value, except the explicitly attested spelling pair for 14.
  const allowed=x.kind!==y.kind||x.kind==='digits'&&y.kind==='digits'||x.n==='14'&&y.n==='14'&&x.raw!==y.raw;
  if(allowed&&x.n===y.n&&x.raw!==y.raw)out.push({a:x.len,b:y.len,expected:x.raw,recognized:y.raw,kind:'number',value:x.n});
 }
 for(const x of lexicalGroups(a,i))for(const y of lexicalGroups(b,j))if(x.canonical===y.canonical&&x.raw!==y.raw)out.push({a:x.len,b:y.len,expected:x.raw,recognized:y.raw,kind:'compound',value:x.canonical});
 return out;
}
// Exact and equivalent operations cost zero; otherwise retain edit distance.
// Strict comparison remains separately available, even when equivalence helps.
export function compareSmart(expected,recognized){
 const strict=compareWords(expected,recognized),a=scan(expected),b=scan(recognized),m=a.words.length,n=b.words.length;
 const base={...strict,comparisonVersion:SMART_VERSION,strict:{matched:strict.matched,expectedWords:strict.expectedWords,edits:strict.edits,exact:strict.exact},equivalences:[]};
 if(m>80||n>160||strict.exact)return base;
 const ga=numberGroups(a),gb=numberGroups(b);
 const d=Array.from({length:m+1},()=>Array(n+1).fill(Infinity)),prev=Array.from({length:m+1},()=>Array(n+1).fill(null));d[0][0]=0;
 const set=(i,j,c,p)=>{if(c<d[i][j]){d[i][j]=c;prev[i][j]=p}};
 for(let i=0;i<=m;i++)for(let j=0;j<=n;j++){
  const v=d[i][j];if(!Number.isFinite(v))continue;
  if(i<m&&j<n){
   const same=a.words[i].v===b.words[j].v;
   set(i+1,j+1,v+(same?0:1),{i,j,type:same?'match':'substitution'});
   for(const e of equivalents(a,b,ga,gb,i,j))set(i+e.a,j+e.b,v,{i,j,type:'equivalent',e});
  }
  if(i<m)set(i+1,j,v+1,{i,j,type:'missing'});
  if(j<n)set(i,j+1,v+1,{i,j,type:'extra'});
 }
 if(d[m][n]>=strict.edits)return base;
 const chunks=[],groups=[];
 for(let i=m,j=n;i||j;){
  const p=prev[i][j];if(!p)return base;
  if(p.type==='equivalent'){
   const eq={...p.e,index:p.i,recognizedIndex:p.j};groups.unshift(eq);
   chunks.unshift(Array.from({length:p.e.a},(_,k)=>({type:'match',expected:a.words[p.i+k].v,recognized:p.e.recognized,index:p.i+k,equivalence:p.e.kind,groupIndex:p.i})));
  }else chunks.unshift([{type:p.type,...(p.type!=='extra'?{expected:a.words[p.i].v}:{}),...(p.type!=='missing'?{recognized:b.words[p.j].v}:{}),index:p.i}]);
  i=p.i;j=p.j;
 }
 if(!groups.length)return base;
 const ops=chunks.flat(),matched=ops.filter(o=>o.type==='match').length;
 if(matched<strict.matched)return base;
 return {expectedWords:m,recognizedWords:n,matched,edits:d[m][n],exact:d[m][n]===0,ops,comparisonVersion:SMART_VERSION,strict:base.strict,equivalences:groups};
}
// A dual-model overlay accepts only equivalences carrying a valid group.
// Re-run the same conservative rules on the saved literal pair, not a guess.
export function validEquivalentOp(op,c,expected){
 if(c?.comparisonVersion!==SMART_VERSION||!Array.isArray(c.equivalences)||op.type!=='match'||!['number','compound'].includes(op.equivalence))return false;
 const e=c.equivalences.find(g=>g.index===op.groupIndex&&g.kind===op.equivalence);
 if(!e||!Number.isInteger(e.index)||!Number.isInteger(e.a)||e.a<1||op.index<e.index||op.index>=e.index+e.a||op.recognized!==e.recognized)return false;
 const w=tokens(e.expected);
 if(w.length!==e.a||w.some((s,i)=>s!==expected[e.index+i]))return false;
 const check=compareSmart(e.expected,e.recognized);
 return check.exact&&check.equivalences.some(g=>g.kind===e.kind&&g.value===e.value);
}
export function languageHints(expected,recognized,comparison){
 if(!comparison||comparison.comparisonVersion!==SMART_VERSION)return [];
 const a=tokens(expected),b=tokens(recognized),out=[];
 for(const e of comparison.equivalences||[])out.push({kind:e.kind==='number'?'منطق الأعداد':'المعجم',text:e.expected+' ↔ '+e.recognized+' — '+(e.kind==='number'?'العدد نفسه بصيغة كتابية أخرى.':'تقسيم كتابي مكافئ مع بقاء الكلمات نفسها.')});
 const miss=(comparison.ops||[]).filter(o=>o.type==='missing'&&functionWords.has(o.expected));
 if(miss.length)out.push({kind:'التركيب',text:'لم يسمع المحرك الكلمات القصيرة: '+miss.map(o=>o.expected).join('، ')+'؛ راجعها في التسجيل (ليست أخطاء مؤكدة).'});
 if(a.includes('joreszäiten')&&b.some((w,i)=>w==='joer'&&b[i+1]==='zäiten'))out.push({kind:'المعجم',text:'Joreszäiten وJoer Zäiten مختلفتان وليستا متكافئتين؛ لم تُحتسب مطابقة. قد يكون الاختلاف من محرك التعرف نفسه؛ راجع الصوت الأصلي وتسجيلك.'});
 if(a.length===b.length&&a.join(' ')!==b.join(' ')&&[...a].sort().join(' ')=== [...b].sort().join(' '))out.push({kind:'التركيب',text:'الكلمات موجودة لكن ترتيبها مختلف؛ راجع ترتيب الجملة.'});
 const diff=(comparison.ops||[]).filter(o=>o.type==='substitution'&&cardinal.has(o.expected)&&isDigit(o.recognized||'')&&cardinal.get(o.expected)!==digits(o.recognized));
 if(diff.length)out.push({kind:'منطق الأعداد',text:'قيمة العدد مختلفة: '+diff.map(o=>o.expected+' ≠ '+o.recognized).join('، ')+'؛ لم تُحتسب مطابقة.'});
 if((comparison.ops||[]).some(o=>o.type==='extra'))out.push({kind:'التركيب',text:'يوجد في فرضية التعرف كلام زائد؛ لا يُقبل الانتقال التلقائي من هذه النتيجة.'});
 return out;
}

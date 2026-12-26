// V0.58: learner presentation and non-destructive, evidence-limited IPA alternatives.
// Only a fresh learner attempt uses the expanded copy. Diagnostic references remain unchanged.
import {key} from './book-language.mjs';
export const VARIANT_POLICY58='lod-same-lemma-single-slot-rhotic-v1';
const clean=x=>String(x||'').normalize('NFC').replace(/[ˈˌ.]/gu,'').replace(/:/g,'ː').replace(/ɡ/g,'g').replace(/\u032f/gu,'');
const R=['ʀ','ʁ'];
const PRIOR=Math.log(.5), MAX_ALTS=8;
const rowsFor=(lex,w)=>Object.hasOwn(lex?.words||{},key(w))&&Array.isArray(lex.words[key(w)])?lex.words[key(w)]:[];
const validID=id=>typeof id==='string'&&/^[a-z0-9_-]+$/i.test(id);
const senses=x=>String(x||'').toLocaleLowerCase('fr').split(/[/;,]/u).map(t=>t.trim()).filter(Boolean);
const sharedSense=(a,b)=>a===b&&!!a||senses(a).some(x=>senses(b).includes(x));

export function wordAudioSources58(raw,lex,ipa=''){
 const r=rowsFor(lex,raw).filter(x=>validID(x[4])&&key(x[3])===key(raw));
 if(!r.length)return [];
 const p=clean(ipa),exact=r.filter(x=>clean(x[0])===p);
 // If current lexical reading is known, prefer it. Otherwise offer attested entries separately.
 const pool=exact.length?exact:r;
 const seen=new Set();
 return pool.filter(x=>{const k=clean(x[0]);if(seen.has(k))return false;seen.add(k);return true}).slice(0,8).map(x=>({
   id:x[4],ipa:x[0],meaning:x[1],ogg:'https://lod.lu/uploads/OGG/'+x[4].toLowerCase()+'.ogg',
   aac:'https://lod.lu/uploads/AAC/'+x[4].toLowerCase()+'.m4a'
 }));
}
export function localWordCards58(lessons,valid=()=>true){
 const map=new Map();
 for(const l of lessons||[]){
  const ws=String(l.text||'').trim().split(/\s+/u).filter(Boolean);
  if(ws.length!==1||!key(ws[0])||!valid(l))continue;
  const k=key(ws[0]);if(!map.has(k))map.set(k,l);
 }
 return map;
}
export function wordRows58(lesson,lex,local){
 const raw=String(lesson?.text||'').trim().split(/\s+/u).filter(Boolean);
 const phones=String(lesson?.ipa||'').trim().split(/\s+/u);
 return raw.map((w,i)=>({raw:w,index:i,key:key(w),gloss:lesson?.glosses?.[i]||'',
   sources:wordAudioSources58(w,lex,phones.length===raw.length?phones[i]:''),
   local:local?.get(key(w))||null})).filter(w=>w.key);
}
export function expandTarget58(target,lex){
 if(target?.format!=='pronunciada-target'||target.version!==1||target.lang!=='ipa'||typeof target.text!=='string'||!Array.isArray(target.words))return {target,changes:[]};
 const inventory=new Map();
 for(const p of Object.values(lex?.phones||{}))if(p?.ipa&&typeof p.nucleus==='boolean')inventory.set(clean(p.ipa),p);
 for(const w of target.words)for(const s of w.syllables||[])for(const p of s.phones||[])if(p?.ipa&&typeof p.nucleus==='boolean')inventory.set(clean(p.ipa),p);
 // Segmenting a dictionary word via the current model inventory is unnecessary:
 // compare exact left/right phone strings and permit only a single compatible slot change.
 const changes=[];
 function add(wi,si,pi,p,alt,source){
  const n=clean(alt),entry=inventory.get(n);
  if(!n||!entry||entry.nucleus!==p.nucleus||clean(p.ipa)===n||!Array.isArray(p.alts)||
    p.alts.some(x=>!Array.isArray(x)||typeof x[0]!=='string'||!Number.isFinite(x[1]))||
    p.alts.some(x=>clean(x[0])===n)||changes.some(x=>x.wi===wi&&x.si===si&&x.pi===pi&&x.ipa===entry.ipa)||
    p.alts.length+changes.filter(x=>x.wi===wi&&x.si===si&&x.pi===pi).length>=MAX_ALTS)return;
  changes.push({wi,si,pi,ipa:entry.ipa,source});
 }
 for(const [wi,w] of target.words.entries()){
  const span=w?.char_span;
  if(w?.uncertain!==false||w?.oov!==false||!Array.isArray(span)||span.length!==2||
    target.text.slice(span[0],span[1])!==w.text||!Array.isArray(w.syllables)||!w.syllables.length)continue;
  const slots=w.syllables.flatMap((s,si)=>(s.phones||[]).map((p,pi)=>({p,si,pi})));
  if(!slots.length||slots.some(x=>!x.p?.ipa||typeof x.p.nucleus!=='boolean'))continue;
  const base=slots.map(x=>clean(x.p.ipa)),whole=base.join('');
  const rows=rowsFor(lex,w.text).filter(x=>key(x[3])===key(w.text)&&x[0]&&x[2]);
  const exact=rows.filter(x=>clean(x[0])===whole);
  // Exclude heteronyms and different grammar/lemma. Never accept numerical readings, unknown words,
  // broad vowel mergers, final-n deletion, or whole-word skips. Multiple changes in a word
  // are deliberately not combined into unattested cross-products.
  const groups=new Set(exact.map(x=>x[2]+'|'+key(x[3])));
  if(groups.size===1){
   const group=[...groups][0];
   const variants=[...new Set(rows.filter(x=>x[2]+'|'+key(x[3])===group&&exact.some(y=>sharedSense(x[1],y[1]))).map(x=>clean(x[0])))].filter(x=>x!==whole);
   const lexicalFits=[];
   for(const v of variants){
    const fits=[];
    for(const [i,s] of slots.entries()){
     const left=base.slice(0,i).join(''),right=base.slice(i+1).join('');
     if(v.length<=left.length+right.length||!v.startsWith(left)||!v.endsWith(right))continue;
     const middle=v.slice(left.length,v.length-right.length);
     if(middle!==base[i]&&inventory.get(middle)?.nucleus===s.p.nucleus)fits.push({s,middle});
    }
    if(fits.length===1)lexicalFits.push(fits[0]);
   }
   // Only one variable lexical slot per word: do not create unattested combinations.
   if(new Set(lexicalFits.map(x=>x.s.si+'|'+x.s.pi)).size===1)for(const {s,middle} of lexicalFits)add(wi,s.si,s.pi,s.p,middle,'LOD');
  }
  for(const s of slots)if(R.includes(clean(s.p.ipa)))for(const r of R)add(wi,s.si,s.pi,s.p,r,'rhotic');
 }
 if(!changes.length)return {target,changes};
 const copy=structuredClone(target);
 for(const c of changes)copy.words[c.wi].syllables[c.si].phones[c.pi].alts.push([c.ipa,PRIOR]);
 return {target:copy,changes};
}
export function learnerFeedback58({result,verification,canWords,canIPA,old,threshold=80}){
 const c=verification?.comparison;
 const ratio=Number.isInteger(c?.matched)&&Number.isInteger(c?.expectedWords)&&c.expectedWords>0&&c.matched>=0&&c.matched<=c.expectedWords?c.matched/c.expectedWords:null;
 if(!result)return {title:'جاهزة؟ لنبدأ!',detail:'استمعي ثم كرري الجملة.',celebrate:false};
 if(old)return {title:'محاولة سابقة محفوظة',detail:'حاولي مجددًا لتقييم المرجع الحالي.',celebrate:false};
 if(canWords){
  if(ratio!==null){
   const n=Math.round(ratio*100),extra=c.ops?.some(x=>x.type==='extra');
   if(n>=threshold&&!extra&&Array.isArray(c.ops))return {title:n===100?'رائع جدًا! 🌷':'أحسنتِ! 🌷',detail:'تعرّف المحرك على '+c.matched+' من '+c.expectedWords+' كلمة. تابعي التقدم!',celebrate:true};
   return {title:'خطوة جميلة إلى الأمام!',detail:'استمعي إلى الكلمات مرة أخرى، أو تابعي حين تكونين مستعدة.',celebrate:false};
  }
  return {title:verification?.error?'لا بأس، المحاولة محفوظة':'أحسنتِ على المحاولة!',detail:verification?.error?'لم يكتمل التعرف؛ يمكنك إعادة التحقق.':'ننتظر التحقق من الكلمات…',celebrate:false};
 }
 if(canIPA&&Number.isFinite(result.prob))return {title:'أحسنتِ على التدريب!',detail:'مؤشر النطق تجريبي؛ استمعي إلى المرجع وكرري بهدوء.',celebrate:false};
 return {title:'أحسنتِ على المحاولة!',detail:'قارني تسجيلك بالصوت الأصلي، ثم تابعي.',celebrate:false};
}

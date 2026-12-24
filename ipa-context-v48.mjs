// Contextual proposals only. Never change active IPA, audio, scores or stored cards.
// Existing V0.43 audit is the baseline; only missing/ambiguous positions are reviewed.
import {key} from './book-language.mjs';
import {quantityIPA} from './ipa-context-v43.mjs';
import {supplementalIPA,SUPPLEMENT_SOURCE} from './ipa-supplement-v42.mjs';
const ALPHABET='https://www.cpll.lu/pdf/schanen_lulling_letz.pdf#page=39';
const INFOLUX='https://infolux.uni.lu/infodesk/fro/n-regel-am-fall-vu-wann-s-du';
const LOD='https://lod.lu/';
const UNIVERSITY='https://engelmann.uni.lu/transcription/';
const FONCTION='https://lod.lu/artikel/FONCTIONEIEREN1';
const OMEI='https://lod.lu/artikel/OMEI1';
const FR={bonjour:['bɔ̃ʒuʁ','https://www.cnrtl.fr/definition/Bonjour'],monsieur:['məsjø','https://www.larousse.fr/dictionnaires/junior/monsieur/12141']};
// Schanen & Lulling, introductory grammar, p. 39; only the single-reading
// letters that are unresolved in the V0.47 report. Do not select H or Y variants.
const LETTERS=Object.freeze({a:'aː',c:'tseː',e:'eː',f:'ɛf',i:'i',j:'jɔt',l:'ɛl',m:'ɛm',n:'ɛn',r:'ɛr',s:'ɛs',t:'teː',v:'fɑu',x:'iks',z:'tsɛt'});
const NUMBER_NAMES=Object.freeze({0:'null',1:'eent',2:'zwee',3:'dräi',4:'véier',5:'fënnef',6:'sechs',7:'siwen',8:'aacht',9:'néng',10:'zéng',11:'eelef',12:'zwielef',13:'dräizéng',14:'véierzéng',15:'fofzéng',16:'siechzéng',17:'siwwenzéng',18:'uechtzéng',19:'nonzéng',20:'zwanzeg',30:'drësseg',40:'véierzeg',50:'fofzeg',60:'sechzeg',70:'siwwenzeg',80:'achtzeg',90:'nonzeg',100:'honnert'});
const UNITS=new Set(['joer','deeg','méint','wochen','stonnen','minutten','sekonnen','grad','euro','cent','kilometer','meter','gramm','kilo','liter','milliliter','cl','prozent','auer','eu-memberstaate','memberstaate','persounen','leit','kanner','plazen','awunner','schüler','stéck']);
const MONTHS=new Set(['januar','februar','mäerz','abrëll','mee','juni','juli','august','september','oktober','november','dezember']);
const SUBORD=new Set(['wann','ob','datt','esoubal','wat','wou','wéi','wie','well','ier','bis','nodeems','obschonn','deen','déi','dat']);
const NAMES=new Set(['kumar','pit','pierre','victor']);
const norm=p=>String(p||'').normalize('NFC').replace(/[ˈˌ.]/gu,'').replace(/:/g,'ː').replace(/ɡ/g,'g').trim();
const uniNorm=p=>norm(p).replace(/\u032f/gu,'');
const unique=xs=>[...new Set(xs.map(norm).filter(Boolean))].sort();
const has=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
function entries(lex,k,filter=()=>true){return unique((has(lex.words||{},k)?lex.words[k]:[]).filter(filter).map(r=>r[0]))}
function one(lex,k,filter){const a=entries(lex,k,filter);return a.length===1?a[0]:null}
function proposal(w,p,category,reason,source,other=[],sourceIPA=p,model=false){
 if(!p)return w;
 const values=unique([...w.values,...other,p]);
 return {...w,status:'derived',ipa:norm(p),preferred:norm(p),values,sourceIPA,reason:reason+'؛ اقتراح غير مؤكد سمعيًا، والبدائل السابقة محفوظة.',contextSource:'v48-'+category,...(model?{modelSource:UNIVERSITY}:{}),v48:{kind:'proposal',category,source,referenceIPA:sourceIPA}};
}
function note(w,category,reason,source='',referenceIPA='',extra=[]){
 // Keep unresolved classification and null preferred IPA, even if a separate
 // language reference has a single reading that is not proven in this recording.
 return {...w,values:unique([...w.values,...extra]),reason:w.reason+'؛ '+reason,v48:{kind:'needs-listening',category,source,referenceIPA}};
}
const letterToken=raw=>/^[A-Z][.!?,;:]?$/u.test(raw||'');
function letterContext(tokens,i,c){
 if(!letterToken(tokens[i]))return false;
 const gloss=String(c.glosses?.[i]||'');
 if(/حرف/u.test(gloss))return true;
 if(tokens.every(letterToken)&&(tokens.length>1||/الحرف|حرف/u.test(c.ar||'')))return true;
 let a=i,b=i;while(a>0&&letterToken(tokens[a-1]))a--;while(b+1<tokens.length&&letterToken(tokens[b+1]))b++;
 return b-a+1>=3;
}
const numeric=raw=>/^\d+[.!?,;:]?$/u.test(raw||'');
function cardinalName(k){return quantityIPA[k]?.[0]||NUMBER_NAMES[k]||null}
function reviewPosition(w,i,tokens,c,lex){
 if(!['missing','ambiguous'].includes(w.status))return w;
 const raw=tokens[i],k=key(raw),before=key(tokens[i-1]||''),after=key(tokens[i+1]||''),next2=key(tokens[i+2]||''),next3=key(tokens[i+3]||''),gloss=String(c.glosses?.[i]||'');
 if(letterContext(tokens,i,c)){
  if(has(LETTERS,k))return proposal(w,LETTERS[k],'alphabet','تهجئة حرف مستقل — Schanen & Lulling، جدول أسماء الحروف ص39',ALPHABET);
  return note(w,'alphabet','تهجئة حرف؛ توجد قراءة بديلة أو لا يوجد اختيار وحيد مدعوم؛ استمع إلى المتحدث',ALPHABET);
 }
 // Written morphological -s, not an isolated letter name.
 if(raw==='s'&&SUBORD.has(before)&&['du','de'].includes(after))
  return proposal(w,'s','grammar','لاحقة المخاطب في الجملة التابعة (Infolux)؛ الرمز الصوتي اقتراح صرفي وقد يتأثر بما يجاوره',INFOLUX);
 if(/^[«„“"]*[’'ʼ]t[.!?,]?$/u.test(raw)&&(['ass','war'].includes(after)||/اختصار et/u.test(gloss))&&w.values.includes('t'))
  return proposal(w,'t','grammar','الصيغة المكتوبة المختصرة من et، لا اسم الحرف T',LOD);
 // Distinguish the interjection from the conjunction and noun using narrow context.
 if(k==='a'){
  if(/^(?:A|a)[,!?]?$/u.test(raw)&&['sou','jo','bon'].includes(after)){
   const p=one(lex,'a',r=>r[2]==='INTERJ');return proposal(w,p,'grammar','تعجب في تركيب A sou / A jo / A bon؛ قراءة معجمية محتملة',LOD);
  }
  if(/^A,?$/u.test(raw)&&['wéi','wie','wou','vu'].includes(after)&&w.values.includes('ɑ'))
   return proposal(w,'ɑ','grammar','عطف في بداية سؤال متصل بما سبقه (اقتراح مشروط بالسياق)',UNIVERSITY,[],'ɑ',true);
  if(/^A,$/u.test(raw)&&(/آه/u.test(gloss)||/آه|أوه/u.test(c.ar||'')))
   return proposal(w,one(lex,'a',r=>r[2]==='INTERJ'),'grammar','تعجب مع ترجمة صريحة؛ مدخل LOD',LOD);
 }
 if(k==='an'&&['dir','iech','du','dech','de','däin','wéi','wie'].includes(after)&&w.values.includes('ɑn'))
  return proposal(w,one(lex,'an',r=>r[2]==='CONJ'),'grammar','حرف العطف قبل ضمير أو سؤال؛ مدخل LOD AN2',LOD);
 if(k==='e'&&['joer','sonndeg'].includes(after)&&w.values.includes('ə'))
  return proposal(w,'ə','grammar','أداة النكرة قبل اسم معلوم، وفق القراءة السياقية السابقة',LOD);
 if(k==='jo'&&(gloss.trim()==='نعم'||(tokens.length<=2&&/نعم/u.test(c.ar||''))))
  return proposal(w,one(lex,'jo',r=>r[2]==='PART'),'grammar','أداة جواب صريحة لا الاسم Jo؛ مدخل LOD JO1',LOD);
 // For these French address formulae, label the standard French reference but
 // never replace the local accent with it automatically.
 if(has(FR,k)){
  const [p,source]=FR[k];return note(w,'french','مرجع النطق بالفرنسية المعيارية: '+p+'؛ لا يحدد نطق المتحدث باللوكسمبورغية',source,p,[p]);
 }
 if(hasName(k,raw))return note(w,'name','اسم علم؛ ينبغي تحديد نطق صاحب الاسم من التسجيل، لا من التهجئة وحدها');
 if(k==='hmm'||k==='hey')return note(w,'interjection','صوت تعبيري/تحية؛ لا يمكن إثبات طول الصوت أو نطقه من الكتابة وحدها');
 if(k==='mei'&&before==='o')
  return proposal(w,uniNorm('mˈɑɪ'),'expression','تعبير O mei موثق في LOD (OMEI1)؛ اقتراح G2P الجامعي المحفوظ لنطق mei',UNIVERSITY,[],'mˈɑɪ',true);
 if(k==='offiziell'||k==='italieenesch'){
  const p=k==='offiziell'?'ofitsi̯ˈæl':'itɑli̯ˈeːnəʃ';
  return proposal(w,uniNorm(p),'university','اقتراح G2P الجامعي المحفوظ للتهجئة نفسها؛ لا يحسم اختلاف النطق السابق',UNIVERSITY,[],p,true);
 }
 if(k==="d'madamm"||k==="d'post"&&/البريد|مكتب البريد/u.test(gloss)||k==="d'invitatioun"){
  const article=one(lex,"d'",r=>r[2]==='ART');
  const p=k==="d'madamm"?one(lex,'madamm'):k==="d'post"?one(lex,'post',r=>r[4]==='POST1'):supplementalIPA.invitatioun;
  if(article&&p)return proposal(w,article+norm(p),'article','تركيب أداة التعريف المحذوفة الحركة مع لفظ الاسم المدعوم '+(k==="d'post"?'بالمعنى العربي للبريد':'بالمرجع المعجمي'),k==="d'invitatioun"?SUPPLEMENT_SOURCE:LOD);
 }
 if(k==='fonctionéiert'){
  const base='fɔ̃ːŋksi̯onˈɜɪəʀən'; // LOD entry also lists the written inflected form.
  return proposal(w,norm(base).slice(0,-2)+'t','inflection','تصريف موثق كتابيًا في LOD؛ اشتقاق صوتي محتمل من مصدر الفعل '+base,FONCTION,[],base);
 }
 if(k==='o.k'||k==='ok'){
  const p=supplementalIPA.ok;
  return note(w,'abbreviation','صيغة Ok موثقة، لكن قد يقرأ المتحدث الصيغة المختصرة بطرق مختلفة؛ '+(p?'قراءة معجمية موسعة محتملة: '+p:''),SUPPLEMENT_SOURCE,p||'',p?[p]:[]);
 }
 if(/^[0-9]+$/u.test(k)){
  const name=cardinalName(k),p=name?one(lex,name,r=>r[2]==='NB'):null;
  // Do not assume a phone grouping, age, year, emergency service or date reading.
  if(numeric(tokens[i-1])||numeric(tokens[i+1])||/^(112|113|911|116117)$/u.test(k))
   return note(w,'number-sequence','عدد ضمن سلسلة أو رمز خدمة؛ قد يُقرأ رقمًا رقمًا أو مجموعات، فاستمع إلى المرجع');
  if(/^\d{1,2}\.$/u.test(raw)&&MONTHS.has(after)){
   let stem=null;
   if(name)for(const e of ['st','t']){const a=one(lex,name+e,r=>r[2]==='NB');if(a){stem={name:name+e,ipa:a};break}}
   return note(w,'date','يوم من الشهر، لا يُعامل كعدد أصلي'+(stem?'؛ مدخل ترتيبي معجمي '+stem.name+' /'+stem.ipa+'/ (النهاية في الجملة تحتاج مراجعة)':''),LOD,stem?.ipa||'');
  }
  const clean=/^\d+[,!?:]?$/u.test(raw);
  const ranged=clean&&['a','oder','bis'].includes(after)&&numeric(tokens[i+2])&&UNITS.has(next3);
  const unit=UNITS.has(after)||['€','%'].includes(tokens[i+1])||ranged;
  if(clean&&p&&(unit||before==='auer'))
   return proposal(w,p,'quantity','عدد أصلي في كمية أو وقت صريح؛ اسم العدد '+name+' من LOD',LOD,quantityIPA[k]?[quantityIPA[k][1]]:[]);
  return note(w,'number','القراءة العددية غير محددة سياقيًا؛ لا نفترض نطق الأرقام أو السنة أو العنوان'+(p?'؛ العدد الأصلي المعجمي المحتمل '+name+' /'+p+'/':''),p?LOD:'',p||'');
 }
 return w;
}
function hasName(k,raw){return NAMES.has(k)&&/^\p{Lu}/u.test(String(raw||'').replace(/^[^\p{L}]+/u,''))}
export function upgradeIPAAuditor(baseline,lex){
 function card(c){
  const a=baseline.card(c),tokens=String(c.text||'').trim().split(/\s+/u).filter(Boolean);
  if(a.status!=='unresolved')return a;
  const words=a.words.map((w,i)=>reviewPosition(w,i,tokens,c,lex));
  const counts={exact:0,prior:0,derived:0,ambiguous:0,missing:0,nonword:0};
  for(const w of words)counts[w.status]++;
  const n=words.length-counts.nonword;
  return {words,counts,n,draft:words.filter(w=>w.status!=='nonword').map(w=>w.ipa||'⟨?⟩').join(' '),status:!n||counts.ambiguous||counts.missing?'unresolved':counts.prior||counts.derived?'tentative':'dictionary'};
 }
 function summarize(cards){
  const review={proposals:0,proposalCards:0,annotated:0,annotatedCards:0,categories:{}};
  const a=baseline.summarize(cards,c=>{
   const r=card(c);let p=false,n=false;
   for(const w of r.words)if(w.v48){
    const cat=w.v48.category,b=review.categories[cat]||(review.categories[cat]={proposals:0,annotated:0});
    if(w.v48.kind==='proposal'){review.proposals++;b.proposals++;p=true}
    else{review.annotated++;b.annotated++;n=true}
   }
   if(p)review.proposalCards++;if(n)review.annotatedCards++;
   return r;
  });
  return {...a,v48:review};
 }
 return {word:baseline.word,card,summarize};
}

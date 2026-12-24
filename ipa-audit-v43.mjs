// Read-only lexical review. No pronunciation score or stored target is changed.
// LOD source is the bundled CC0 lexicon (27.07.2026), not a new acoustic transcription.
import {key} from './book-language.mjs';
import {supplementalIPA,SUPPLEMENT_SOURCE} from './ipa-supplement-v42.mjs';
import {constituentIPA,quantityIPA} from './ipa-context-v43.mjs';
// Public experimental G2P proposals, acquired as individual vocabulary; not an acoustic reference.
export const UNIVERSITY_SOURCE='https://engelmann.uni.lu/transcription/';
const universityIPA={"mir":"miːɐ̯","fir":"fiːɐ̯","dir":"diːɐ̯","gär":"ɡɛːɐ̯","mech":"meɕ","gëtt":"ɡˈət","geet":"ɡeːt","vu":"fu","kanner":"kˈɑnɐ","natierlech":"nɑtˈiːɐ̯ləɕ","wierklech":"vˈiːɐ̯kləɕ","puer":"puːɐ̯","dofir":"doːfˈiːɐ̯","här":"hɛːɐ̯","fueren":"fˈuːɐ̯ʀən","hätt":"hˈæt","kritt":"kʀˈit","firwat":"fiːɐ̯vˈaːt","muer":"muːɐ̯","zwou":"tswəʊ","duerno":"dˈuːɐ̯noː","guer":"ɡuːɐ̯","lëtzebuergesch":"lˈətsəbuːɐ̯jəʃ","mécht":"meɕt","dech":"deɕ","deet":"dˈeːt","hallwer":"hˈɑlvɐ","hir":"hiːɐ̯","neie":"nˈɑɪə","wier":"viːɐ̯","frënn":"fʀən","waren":"vˈaːʀən","wollt":"volt","mee":"meː","lëtzebuerg":"lˈətsəbuːɐ̯ɕ","sidd":"zˈit","steet":"ʃtˈeːt","lëtzebuerger":"lˈətsəbuːɐ̯jɐ","duerch":"dˈuːɐ̯ɕ","gesot":"ɡəzoːt","lauschtert":"lˈæːʊʃtɐt","moie":"mˈojə","gesäit":"ɡəzæːɪt","geschafft":"ɡəʃˈɑft","gitt":"ɡˈit","grousse":"ɡʀˈəʊsə","géif":"ɡɜɪf","schwätze":"ʃwˈætsə","äre":"ˈɛːʀə","éischte":"ˈɜɪʃtə","ganze":"ɡˈɑntsə","gebuer":"ɡəbˈuːɐ̯","gefält":"ɡəfˈælt","saachen":"zaːχən","gefall":"ɡəfɑl","gefrot":"ɡəfʀˈoːt","ware":"vˈaːʀə","fonnt":"font","ganzen":"ɡˈɑntsən","kuerz":"kˈuːɐ̯ts","méchs":"meɕs","bleift":"blˈɑɪft","schwätzt":"ʃwˈætst","däerf":"dˈɛːɐ̯f","ewech":"əvˈæɕ","fuere":"fˈuːɐ̯ʀə","gebuertsdag":"ɡəbˈuːɐ̯tsdaːχ","missen":"misən","fiert":"fˈiːɐ̯t","groussen":"ɡʀˈəʊsən","fäerdeg":"fˈɛːɐ̯dəɕ","fënnt":"fənt","gouf":"ɡˈəʊf","plazen":"plaːtsən","problemer":"pʀobleːmɐ","wochen":"vˈoχən","där":"dɛːɐ̯","duerf":"duːɐ̯f","fënns":"fəns","kolleegen":"kolˈeːʑən","konnt":"kˈont","leeft":"lˈeːft","verluer":"fɐlˈuːɐ̯","bicher":"bˈiɕɐ","däerfen":"dˈɛːɐ̯fən","géifen":"ɡɜɪfən","geplënnert":"ɡəplˈənɐt","kanns":"kˈɑns","kontakter":"kontˈɑktɐ","krut":"kʀuːt","minutte":"minˈutə","persounen":"pɛʀsˈəʊnən","richtege":"ʀˈiɕtəʑə","saache":"zaːχə","stinn":"ʃtˈin","stonnen":"ʃtˈonən","virdrun":"fˈiːɐ̯dʀun","waart":"vˈaːʀt","iessen":"ˈiəsən","ale":"ˈaːlə","autoen":"ˈɑʊtoːən","beschten":"bˈæʃtən","däerft":"dˈɛːɐ̯ft","eraus":"əʀˈæːʊs","erlaabt":"ɐlˈaːpt","esouguer":"əzəʊɡˈuːɐ̯","gekuckt":"ɡəkukt","gemengt":"ɡəmˈæŋt","geschwat":"ɡəʃwˈaːt","grousser":"ɡʀəʊsɐ","herno":"hɛːɐ̯nˈoː","kéinte":"kˈɜɪntə","länner":"lˈænɐ","léiere":"lˈɜɪəʀə","minutten":"minˈutən","sue":"zˈuːə","wuer":"vuːɐ̯","zëmmeren":"tsˈəməʀən","éischten":"ˈɜɪʃtən","gefuer":"ɡəfˈuːɐ̯","géingen":"ɡɜɪŋən","geruff":"ɡəʀˈuf","gespillt":"ɡəʃpˈilt","gromperen":"ɡʀompəʀən","hätten":"hˈætən","kéint":"kˈɜɪnt","männer":"mˈænɐ","nächste":"nˈækstə","opgereegt":"ˈopɡəʀˈeːɕt","plaze":"plˈaːtsə","schwätz":"ʃwˈæts","suen":"zˈuːən","äerdbier":"ˈɛːɐ̯tbiːɐ̯","äert":"ɛːɐ̯t","trapen":"tʀˈaːpən","däerfe":"dˈɛːɐ̯fə","déieren":"dˈɜɪəʀən","dier":"diːɐ̯","ëffentlechen":"ˈəfəntləɕən","europäesche":"ɔɪʀoːpˈɛːəʃə","evenementer":"evenəmæntɐ","fäerten":"fˈɛːɐ̯tən","flotten":"flotən","fraen":"fʀˈaːən","geduecht":"ɡədˈuəɕt","gehollef":"ɡəholəf","geplangt":"ɡəplˈɑŋt","gesitt":"ɡəzˈit","gewielt":"ɡəvˈiəlt"};

const normIPA=p=>String(p||'').normalize('NFC').replace(/[ˈˌ.]/gu,'').replace(/:/g,'ː').replace(/ɡ/g,'g').trim();
// For comparisons only, remove stress and non-syllabic marker; raw model IPA remains in sourceIPA.
const uniNorm=p=>normIPA(p).replace(/\u032f/gu,'');
const unique=xs=>[...new Set(xs.map(normIPA).filter(Boolean))].sort();
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o||{},k);
const stat=(status,values,reason,origin='')=>({status,values:unique(values),reason,origin});
const sources={
 exact:'LOD — نطق قاموسي مباشر، غير مقارن بعد بالتسجيل',
 prior:'IPA سابق في المشروع — يحتاج مراجعة سمعية',
 derived:'اقتراح لغوي من القاموس أو السياق أو التصريف — يحتاج مراجعة سمعية',
 ambiguous:'أكثر من نطق محتمل — يحتاج تمييزًا حسب السياق',
 missing:'لا نطق موثوق في القاموس المحلي',
 nonword:'علامة ترقيم، ليست كلمة'
};
export const auditLabel=status=>sources[status]||sources.missing;
const numberNames={0:'null',1:'eent',2:'zwee',3:'dräi',4:'véier',5:'fënnef',6:'sechs',7:'siwen',8:'aacht',9:'néng',10:'zéng',11:'eelef',12:'zwielef',13:'dräizéng',14:'véierzéng',15:'fofzéng',16:'siechzéng',17:'siwwenzéng',18:'uechtzéng',19:'nonzéng',20:'zwanzeg',30:'drësseg',40:'véierzeg',50:'fofzeg',60:'sechzeg',70:'siwwenzeg',80:'achtzeg',90:'nonzeg',100:'honnert'};
// Only derive forms with a unique, attested base; do not make a G2P guess for an unknown word.
export function createIPAAuditor(lex,pilot=[],stored=[]){
 const prev=new Map(),memo=new Map();
 function add(w,p){const k=key(w),v=normIPA(p);if(!k||!v)return;if(!prev.has(k))prev.set(k,new Set());prev.get(k).add(v)}
 for(const l of pilot)for(const w of l.target?.words||[])add(w.text,w.syllables.flatMap(s=>s.phones).map(p=>p.ipa).join(''));
 for(const c of stored){
  if(typeof c.text!=='string')continue;
  const ws=c.text.trim().split(/\s+/u);
  // Only an explicit earlier string or draft, not a new guess from the audit.
  for(const p of [c.ipa,c.reviewV13?.trialIPA]){
   if(typeof p!=='string'||!p.trim())continue;
   const ps=p.trim().split(/\s+/u);if(ps.length!==ws.length)continue;
   ws.forEach((w,i)=>add(w,ps[i]));
  }
 }
 const exact=k=>unique(own(lex.words,k)?lex.words[k].map(r=>r[0]):[]);
 const earlier=k=>unique([...(prev.get(k)||[]),...(own(lex.fallback,k)?[lex.fallback[k]]:[])]);
 function base(k){
  const ds=exact(k);
  if(ds.length===1)return ds[0];
  if(!ds.length){const ps=earlier(k);if(ps.length===1)return ps[0]}
  return null;
 }
 function modelProposal(k,values=[]){
  if(!own(universityIPA,k))return null;
  const sourceIPA=universityIPA[k],p=uniNorm(sourceIPA);
  return {...stat('derived',[...values,p],'جامعة لوكسمبورغ — نموذج Sequitur G2P التجريبي: '+sourceIPA+'؛ اقتراح غير مقارن بالصوت، والبدائل محفوظة',k),preferred:p,sourceIPA,modelSource:UNIVERSITY_SOURCE};
 }
 function core(raw,depth=0){
  const k=key(raw);
  if(!k)return stat('nonword',[],'علامة ترقيم');
  if(depth>2)return stat('missing',[],'لا يوجد نطق');
  // Numbers may be read differently in a date, an address or a sequence.
  if(/^\d+$/u.test(k)){
   const n=numberNames[k];if(n&&String(Number(k))===k){const p=base(n);if(p)return stat('derived',[p],'قراءة عددية محتملة: '+n,n)}
   return stat('missing',[],'عدد أو رمز يحتاج معرفة طريقة قراءته في التسجيل');
  }
  if(/\d/u.test(k))return stat('missing',[],'عدد أو اختصار يحتاج معرفة طريقة قراءته في التسجيل');
  // Bare lower-case "a" in running speech is often the n-rule form of "an".
  // Keep the dictionary's other reading, never declare either as certain.
  if(k==='a'){
   const vals=unique([...exact(k),...earlier(k),'ɑ']);
   return stat('ambiguous',vals,'قد تكون حرف العطف من an أو لفظ الحرف/التعجب؛ السياق مطلوب','an');
  }
  const ds=exact(k),ps=earlier(k);
  if(ds.length===1){
   if(ps.some(p=>p!==ds[0]))return {...stat('derived',[...ds,...ps],'اختيار مدخل LOD الوحيد كاقتراح، مع إبقاء النطق السابق المختلف؛ استمع إلى المرجع',k),preferred:ds[0]};
   return stat('exact',ds,'مدخل مباشر في LOD',k);
  }
  if(ds.length>1){
   // Only the two documented stressed/reduced pronouns; never select a dictionary homograph using G2P.
   if(['mech','dech'].includes(k)){const m=modelProposal(k,[...ds,...ps]);if(m&&ds.includes(m.preferred))return m}
   return stat('ambiguous',[...ds,...ps],'قراءات متعددة في LOD أو المرجع السابق',k);
  }
  if(ps.length===1)return stat('prior',ps,'من هدف سابق أو قاموس الاقتراحات السابق',k);
  if(ps.length>1)return modelProposal(k,ps)||stat('ambiguous',ps,'قراءات سابقة مختلفة',k);
  const candidate=modelProposal(k);if(candidate)return candidate;
  // d' is an attested elided article. Joining it to the following word is
  // a written-form proposal; context assimilation and actual speaking are not asserted.
  if(k.startsWith("d'")&&k.length>2){const tail=core(k.slice(2),depth+1),d=base("d'");
   if(d&&(tail.preferred||tail.values.length===1))return {...stat('derived',tail.values.map(x=>d+x),'تركيب أداة التعريف المحذوفة الحركة مع '+k.slice(2),k.slice(2)),preferred:d+(tail.preferred||tail.values[0]),modelSource:tail.modelSource,supplementSource:tail.supplementSource,contextSource:tail.contextSource,sourceIPA:tail.sourceIPA};
   if(d&&tail.values.length>1)return stat('ambiguous',tail.values.map(x=>d+x),'نطق الكلمة بعد أداة التعريف غير محسوم',k.slice(2));
  }
  // Eifeler rule: consider a final-n form if attested and IPA also ends n.
  // This is a candidate only, not a verified pronunciation.
  const ns=[];
  for(const suffix of ['n','nn']){
   const p=base(k+suffix);
   if(p&&p.endsWith('n')&&p.length>1)ns.push({p:p.slice(0,-1),form:k+suffix});
  }
  if(ns.length&&unique(ns.map(x=>x.p)).length===1)return stat('derived',[ns[0].p],'صيغة محتملة بحذف n النهائية من '+ns.map(x=>x.form).join(' / '),ns[0].form);
  if(ns.length)return stat('ambiguous',ns.map(x=>x.p),'أكثر من صيغة محتملة بحذف n النهائية',k);
  // Conservative regular forms: only a documented verb stem or adjective,
  // and a transparent ending. Every result stays an unconfirmed proposal.
  const possible=[];
  for(const end of ['t','s','']) {
   if(end&&!k.endsWith(end))continue;
   const stem=end?k.slice(0,-end.length):k;
   if(stem.length<3)continue;
   const form=stem+'en',rs=own(lex.words,form)?lex.words[form].filter(r=>r[2]?.startsWith('VRB')):[];
   const p=unique(rs.map(r=>r[0]));
   if(p.length===1&&p[0].endsWith('ən')&&!/^[aeiouyäëé]+$/u.test(stem)){
    const ph=p[0].slice(0,-2);if(ph.length>1)possible.push({ipa:ph+end,form});
   }
  }
  for(const end of ['en','e']){
   if(!k.endsWith(end)||k.length<=end.length+2)continue;
   const form=k.slice(0,-end.length),rs=own(lex.words,form)?lex.words[form].filter(r=>r[2]?.startsWith('ADJ')):[];
   const p=unique(rs.map(r=>r[0]));
   // Stable sonorant stem endings only; never guess stem-final voicing.
   if(p.length===1&&/[lmnŋɐʀʁ]$/u.test(p[0]))possible.push({ipa:p[0]+(end==='en'?'ən':'ə'),form});
  }
  const opts=unique(possible.map(x=>x.ipa));
  if(opts.length===1)return stat('derived',opts,'تصريف منتظم محتمل من '+possible.map(x=>x.form).join(' / '),possible[0].form);
  if(opts.length>1)return stat('ambiguous',opts,'أكثر من تصريف محتمل',k);
  if(own(supplementalIPA,k)){
   const sourceIPA=supplementalIPA[k],p=normIPA(sourceIPA);
   return {...stat('derived',[p],'مرجع Peter Gilles الموسع (قائمة المدقق الإملائي): '+sourceIPA+'؛ اقتراح كتابي غير مؤكد سمعيًا',k),sourceIPA,supplementSource:SUPPLEMENT_SOURCE};
  }
  if(own(constituentIPA,k)){
   const sourceIPA=constituentIPA[k];
   return {...stat('derived',[sourceIPA],'مرجع Peter Gilles الموسع — لفظ الجزء المكتوب؛ غير مؤكد سمعيًا',k),sourceIPA,supplementSource:SUPPLEMENT_SOURCE,contextSource:'constituent'};
  }
  // An explicit hyphen, not guessing boundaries of names/unknown words.
  if(k.includes('-')&&!/\d/u.test(k)){
   const parts=k.split('-');
   if(parts.length>=2&&parts.length<=4&&parts.every(x=>x.length>1&&/^[\p{L}\p{M}]+$/u.test(x))){
    const ps=parts.map(x=>core(x,depth+1));
    if(ps.every(x=>x.status!=='missing'&&x.status!=='ambiguous'&&(x.preferred||x.values.length===1))){
     const ipa=ps.map(x=>x.preferred||x.values[0]).join('');
     return {...stat('derived',[ipa],'تركيب الأجزاء المفصولة بشرطة: '+parts.join(' + ')+'؛ نطق السياق يحتاج استماعًا',k),contextSource:'hyphen',supplementSource:ps.find(x=>x.supplementSource)?.supplementSource,modelSource:ps.find(x=>x.modelSource)?.modelSource};
    }
   }
  }
  if(k.startsWith("z'")&&k.length>2){
   const full=core("ze",depth+1),tail=core(k.slice(2),depth+1),z=full.values.length===1&&full.values[0]==='tsə'?'ts':null;
   if(z&&tail.status!=='missing'&&tail.status!=='ambiguous'&&(tail.preferred||tail.values.length===1))
    return {...stat('derived',[z+(tail.preferred||tail.values[0])],'اختصار ze مع الفعل التالي؛ يحتاج مقارنة سمعية',k),contextSource:'elision',supplementSource:tail.supplementSource,modelSource:tail.modelSource};
  }
  return stat('missing',[],'لم يوجد مدخل مباشر أو اقتراح محافظ؛ يحتاج تدقيقًا',k);
 }
 function word(raw){
  const cacheKey=key(raw);let r=memo.get(cacheKey);
  if(!r){r=core(raw);memo.set(cacheKey,r)}
  return {...r,word:raw,ipa:r.preferred||(r.values.length===1?r.values[0]:null)};
 }
 function card(c){
  const tokens=String(c.text||'').trim().split(/\s+/u).filter(Boolean);
  const words=tokens.map((raw,i)=>{
   const w=word(raw),k=key(raw),gloss=String(c.glosses?.[i]||''),lower=raw.replace(/^[^\p{L}]+/u,'')[0]===k[0];
   // Explicit written contractions and abbreviations. No generic case guess for isolated letters.
   if(w.status==='ambiguous'&&/^[’‘ʼ']t[.!?,]?$/u.test(raw)&&tokens.length>1&&w.values.includes('t'))
    return {...w,status:'derived',ipa:'t',preferred:'t',reason:"اختصار et المكتوب ’t في جملة؛ يحتاج مقارنة سمعية",contextSource:'elision'};
   if(w.status==='missing'&&k==='wgl'&&/\.$/u.test(raw)&&/من فضلك|رجاء/.test(gloss)){
    const p=base('wannechgelift');
    if(p)return {...stat('derived',[p],'قراءة محتملة للاختصار wgl. بحسب المعنى: wannechgelift؛ قد لا يكون منطوقًا في التسجيل','wannechgelift'),word:raw,ipa:p,contextSource:'abbreviation'};
   }
   // Only quantities with explicit unit, never dates, addresses, phone sequences or bare numbers.
   if(w.status==='missing'&&own(quantityIPA,k)&&/^\d+[,!?:]?$/u.test(raw)){
    const next=tokens[i+1]||'',nextKey=key(next);
    const isUnit=/^(joer|deeg|méint|wochen|stonnen|minutten|sekonnen|grad|euro|cent|kilometer|meter|gramm|kilo|liter|milliliter|cl|prozent)$/u.test(nextKey)||['€','%'].includes(next);
    const multipleDigits=tokens.some((x,j)=>j!==i&&/^\d+$/u.test(x)&&Math.abs(j-i)===1);
    if(isUnit&&!multipleDigits){
     const [name,sourceIPA]=quantityIPA[k],p=normIPA(sourceIPA),dict=exact(name);
     // Keep any competing pronunciation visible; don't hide a discrepancy.
     return {...stat('derived',[p,...dict],'قراءة عدد كمي: '+name+' (مرجع Peter Gilles)، البدائل القاموسية محفوظة؛ ليست تحققًا سمعيًا',name),word:raw,ipa:p,preferred:p,sourceIPA,supplementSource:SUPPLEMENT_SOURCE,contextSource:'quantity'};
    }
   }
   if(w.status!=='ambiguous'||tokens.length<2)return w;
   // Lexical homographs: only select the common grammatical interpretation
   // in connected writing (and allow an explicit gloss). Other variants remain
   // visible. No case rule is applied to isolated words or to spelling drills.
   const neighbors=tokens.filter(x=>key(x).length>1).length;
   if(neighbors<2)return w;
   let preferred=null,reason='';
   if(k==='an'&&(lower||/^(و(?:؛ في)?|في|إلى|داخل|حرف جر|حرف عطف)$/.test(gloss.trim()))){preferred='ɑn';reason='حرف جر أو عطف an في سياق الجملة'}
   if(k==='a'&&i<tokens.length-1&&(/^(و|في|حرف عطف)$/.test(gloss.trim())||(i>0&&lower&&!/آه|حرف|Letter/.test(gloss)))){preferred='ɑ';reason='صيغة عطف a داخل الجملة، اقتراح من an'}
   if(k==='e'&&i<tokens.length-1&&(lower||/أداة تنكير/.test(gloss))){preferred='ə';reason='أداة النكرة e داخل الجملة'}
   if(k==='jo'&&(lower||/نعم/.test(gloss)||/[,!?]$/u.test(raw))){preferred='jɔː';reason='أداة جواب أو تأكيد jo'}
   if(k==='op'&&(lower||/على|فوق|إلى/.test(gloss))&&(!/^[A-Z]{2}$/.test(raw))){preferred='op';reason='حرف الجر أو الظرف op، وليس الاختصار OP'}
   if(k==='si'&&(lower||/هم|هن|هي|إنهم/.test(gloss))){preferred='ziː';reason='الضمير si وليس اسم النغمة'}
   if(k==='mam'&&(lower||/مع|^بـ$/.test(gloss))){preferred='mɑm';reason='التركيب mam (مع الـ)'}
   if(k==='haut'&&(lower||/اليوم/.test(gloss))){preferred='hɑʊt';reason='الظرف haut (اليوم)'}
   if(k==='bus'&&/حافلة|باص/.test(gloss)){preferred='bus';reason='وسيلة النقل Bus بحسب المعنى العربي'}
   if(!preferred||!w.values.includes(preferred))return w;
   return {...w,status:'derived',ipa:preferred,preferred,reason:reason+'؛ القراءة الأخرى باقية في التفاصيل'};
  });
  const counts={exact:0,prior:0,derived:0,ambiguous:0,missing:0,nonword:0};
  for(const w of words)counts[w.status]++;
  const n=words.length-counts.nonword;
  const draft=words.filter(w=>w.status!=='nonword').map(w=>w.ipa||'⟨?⟩').join(' ');
  return {words,counts,n,draft,status:!n||counts.ambiguous||counts.missing?'unresolved':counts.prior||counts.derived?'tentative':'dictionary'};
 }
 function summarize(cards,reviewCard=card){
  const result={total:0,dictionary:0,tentative:0,unresolved:0,words:0,exact:0,prior:0,derived:0,ambiguous:0,missing:0,nonword:0,universityWords:0,universityCards:0,supplementWords:0,supplementCards:0,contextWords:0,contextCards:0,firstUnresolved:null,firstTentative:null,reviewIds:[],unresolvedTerms:[]};
  const terms=new Map(),unresolvedIds=[],tentativeIds=[];
  cards.forEach((c,i)=>{
   const a=reviewCard(c);result.total++;result[a.status]++;result.words+=a.n;
   for(const k of Object.keys(a.counts))result[k]+=a.counts[k];
   const mc=a.words.filter(w=>w.modelSource).length;result.universityWords+=mc;if(mc)result.universityCards++;
   const sc=a.words.filter(w=>w.supplementSource).length;result.supplementWords+=sc;if(sc)result.supplementCards++;
   const cc=a.words.filter(w=>w.contextSource).length;result.contextWords+=cc;if(cc)result.contextCards++;
   if(a.status==='unresolved')unresolvedIds.push(c.id);else if(a.status==='tentative')tentativeIds.push(c.id);
   if(a.status==='unresolved'){if(result.firstUnresolved===null)result.firstUnresolved=i;
    for(const w of a.words)if(['ambiguous','missing'].includes(w.status)){
     const k=key(w.word);if(!terms.has(k))terms.set(k,{word:w.word,status:w.status,count:0,values:w.values});
     terms.get(k).count++;
    }
   }else if(a.status==='tentative'&&result.firstTentative===null)result.firstTentative=i;
  });
  result.reviewIds=[...unresolvedIds,...tentativeIds];
  result.unresolvedTerms=[...terms.values()].sort((a,b)=>b.count-a.count||a.word.localeCompare(b.word,'lb'));
  return result;
 }
 return {word,card,summarize};
}

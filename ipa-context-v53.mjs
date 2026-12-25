// Contextual proposals only. Never change active IPA, audio, scores or stored cards.
// Existing V0.43 audit is the baseline; only missing/ambiguous positions are reviewed.
import {key} from './book-language.mjs';
import {trackAuditScope53} from './track-audit-v53.mjs';
import {quantityIPA,constituentIPA} from './ipa-context-v43.mjs';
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
// V0.49: only explicit, individually checked constituents from the local LOD.
// Joining citation forms is a linguistic proposal, not a connected-speech IPA.
const COMPOUNDS=Object.freeze({
 'e-mail-adress':['e-mail','adress'], 'mathésproff':['mathé','proff'],
 'barockstil':['barock','stil'],'bermudashort':['bermuda','short'],
 'danzspektakel':['danz','spektakel'],'faarfeemer':['faarf','eemer'],
 'geméisgaart':['geméis','gaart'],'hannergrondwëssen':['hannergrond','wëssen'],
 'holzbuedem':['holz','buedem'],'landliewen':['land','liewen'],
 'lavendeldoft':['lavendel','doft'],'mailaustausch':['mail','austausch'],
 'muskeltraining':['muskel','training'],'produktdesign':['produkt','design'],
 'quizsendung':['quiz','sendung'],'regalmauer':['regal','mauer'],
 'renaissancestil':['renaissance','stil'],'salbeitéi':['salbei','téi'],
 'schampeszooss':['schampes','zooss'],'schauspilltalent':['schauspill','talent'],
 'spueneschdësch':['spuenesch','dësch'],'stadproblem':['stad','problem'],
 'stammbistro':['stamm','bistro'],'standardprogramm':['standard','programm'],
 'tramhaltestell':['tram','haltestell'],'wollduch':['woll','duch'],
 'zirkusorchester':['zirkus','orchester']
});
const NAME_HINTS=new Set(('massimo sonia vanessa kimkevin krell lambert steve elisabeth jenny laurie baudelaire delhi feider hakim molitor perreira bisenius boliċ bolić carli caroline carvelho claire claudio danielle clara josiane léonie leonie nora sabrina fränz ginette gloden huelva hugo james joëlle jude lentz leo luca lutgen markus mike monika nadia pamela sampaio samuel sandy santos spielberg steichen tanja wampach angèle céline chantal dany jeannine jelena jessica joanna judith léa léini lidia lisa lona manuela marise marlène martine maya melanie mia milou nina susanne yola beetebuerg lampertsbierg clierf éislek musel neibrasilie').split(/\s+/u));
const FOREIGN_HINTS=new Set(('bonjour monsieur renseignement rue voilà carte députés guidée sans parental rendez-vousen law router computer ou après-ski campari-orange car-sharing science-fiction-auteur urdu identité').split(' '));
const labels49={french:'فرنسية / أجنبية محتملة',name:'أسماء أشخاص وأماكن محتملة',number:'أعداد وكميات',date:'تواريخ',time:'أوقات', 'number-sequence':'أرقام متتابعة أو رموز',abbreviation:'اختصارات ورموز',compound:'كلمات مركبة',article:'أداة مختصرة مع كلمة',alphabet:'أسماء الحروف',interjection:'أصوات تعبيرية',ambiguous:'بدائل نطق',other:'كلمات أخرى تحتاج مرجعًا'};
export const categoryLabels49=Object.freeze(labels49);
const classify49=(w,raw,gloss)=>{
 const k=key(raw),tail=k.replace(/^d'/u,'');
 if(w.v48?.category&&labels49[w.v48.category])return w.v48.category;
 if(NAME_HINTS.has(tail)||/اسم (?:شخص|علم|مدينة|مكان|عائلة)|اسم خاص/u.test(gloss))return 'name';
 if(FOREIGN_HINTS.has(tail)||/بالفرنسية|بالإنجليزية/u.test(gloss))return 'french';
 if(/^\d{1,2}:\d{2}[.!?,]?$/u.test(raw))return 'time';
 if(/^\d+(?:[.,]\d+)*[.!?,]?$/u.test(raw))return 'number';
 if(/^\d+(?:-\d+)+[.!?,]?$/u.test(raw))return 'number-sequence';
 if(/\d/u.test(k)||/^[A-Z]{2,6}[.!?,]?$/u.test(raw)||/[@&]/u.test(raw)||/^wgl$|^ok$|^o\.k$/u.test(k))return 'abbreviation';
 if(/^d'/u.test(k)||/^z'/u.test(k))return 'article';
 if(/[-–]/u.test(k)||has(COMPOUNDS,k)||k.length>=15)return 'compound';
 if(/^(?:h+m+|ë+|h+a+h+a+|o{2,}|pff+|naja)$/iu.test(k))return 'interjection';
 return w.status==='ambiguous'?'ambiguous':'other';
};
function reviewPosition49(w,i,tokens,c,lex){
 if(!['missing','ambiguous'].includes(w.status))return w;
 const raw=tokens[i],k=key(raw),gloss=String(c.glosses?.[i]||'');
 const make=(p,category,detail,parts=[])=>{
  const rec={kind:'proposal',category,source:LOD,referenceIPA:p,parts};
  return {...w,status:'derived',ipa:p,preferred:p,values:unique([...w.values,p]),reason:detail+'؛ اقتراح لغوي فقط، يحتاج مقارنة بالتسجيل، والبدائل محفوظة.',contextSource:'v49-'+category,v49:rec};
 };
 // Only a meaning-backed reading of homographs; preserve every competing IPA.
 if(k==='post'&&/البريد|مكتب البريد|بريد/u.test(gloss)){
  const p=one(lex,'post',r=>r[4]==='POST1');
  if(p)return make(p,'ambiguous','مدخل البريد POST1 بحسب المعنى العربي');
 }
 if(k==="d'haut"&&/جلد|بشرة/u.test(gloss)){
  const d=one(lex,"d'",r=>r[2]==='ART'),h=one(lex,'haut',r=>r[4]==='HAUT2');
  if(d&&h)return make(d+h,'article','أداة التعريف مع الاسم Haut (الجلد)، لا ظرف اليوم',["d'",'haut']);
 }
 if(k==='wgl'&&/من فضلك|رجاء/u.test(gloss)){
  const p=one(lex,'wannechgelift',r=>r[2]==='PART');
  if(p)return make(p,'abbreviation','توسيع الاختصار وفق المعنى المكتوب؛ قد لا يكون منطوقًا أصلًا',['wannechgelift']);
 }
 if(w.status==='missing'&&!w.values.length&&has(COMPOUNDS,k)){
  const parts=COMPOUNDS[k],ps=parts.map(x=>one(lex,x));
  if(ps.every(Boolean))return make(ps.join(''),'compound','تركيب مقترح من مداخل LOD: '+parts.join(' + '),parts);
 }
 const category=classify49(w,raw,gloss);
 const hint=({name:'لا يُحسم نطق اسم العلم من التهجئة',french:'راجع اللغة والنطق الفعلي للمتحدث، لا النطق المعياري وحده',number:'تحتاج القراءة العددية إلى سياق التسجيل',date:'لا تفترض طريقة قراءة التاريخ',time:'قد تُقرأ الساعة بأكثر من صيغة', 'number-sequence':'قد تختلف طريقة تجميع الأرقام',abbreviation:'قد يُقرأ الرمز بالحروف أو بالكلمة أو لا يُنطق',compound:'حدود المكونات ونطقها المتصل غير مؤكدين',article:'راجع الكلمة بعد الأداة المختصرة',alphabet:'استمع إلى اسم الحرف',interjection:'لا تحدد الكتابة الصوت الفعلي',ambiguous:'استمع إلى البدائل في سياق الجملة',other:'لا يُنشأ IPA تخميني'})[category];
 return {...w,v49:{kind:'needs-listening',category,hint}};
}
// V0.50: extend only the positions left unresolved by V0.49.
// Explicit constituent choices; never split an unknown proper name into
// accidental dictionary matches. The joining-s is a written linking element,
// not a phonetic verification of the compound boundary.
const COMPOUNDS50=Object.freeze({
 'botzaktivitéiten':['botz','aktivitéiten'],'matriculesnummer':['matricule','s','nummer'],
 'bowlingsschong':['bowling','s','schong'],'fabricksterrain':['fabrick','s','terrain'],
 'familljerestaurant':['famillje','restaurant'],'fitnesscours':['fitness','cours'],
 'häerzform':['häerz','form'],'harespelsnascht':['harespel','s','nascht'],
 'jobinterview':['job','interview'],'kinosgeck':['kino','s','geck'],
 'kinosowend':['kino','s','owend'],'konferenzenzyklus':['konferenzen','zyklus'],
 'liblingsbuch':['libling','s','buch'],'liblingsclub':['libling','s','club'],
 'liblingslidder':['libling','s','lidder'],'nohëllefsproff':['nohëllef','s','proff'],
 'quartierstreffpunkt':['quartier','s','treffpunkt'],
 'risikoberuffsgruppe':['risiko','beruffsgruppe'],
 'schlofhygiène':['schlof','hygiène'],'schnëttblummen':['schnëtt','blummen'],
 'sportsbar':['sport','s','bar'],'sportsdokter':['sport','s','dokter'],
 'superbequem':['super','bequem'],'teamfäeg':['team','fäeg'],
 'ronderëmlauschteren':['ronderëm','lauschteren'],
 "d'eltereschlofzëmmer":["d'",'eltere','schlofzëmmer'],
 "d'kannerschlofzëmmer":["d'",'kanner','schlofzëmmer'],
 "d'haaptpost":["d'",'haapt','post']
});
const NAMES50=new Set(('alterna angie antonio balthasar bardani barthelmy barthels bela besenius bilo carlos carmen christian cigrand clemens connor conzemius daniela dennis dostert edward ehnen elizabeth ella fabienne flammang fonseca frantzen fred gabrielli gelhausen geller gernsbacher gernsback grégory gruber halida hastert hausemer isobel jackie jennifer joulie juliette karenina kasel ketty kiischtewee konrad lefèvre lily linda lommel lorang lynn marchand marchant mariotti mathieu mathilde mayer meis metzinger milinski minelli miriam montmartre mossong neubrasilien noah paula pedro pierson pinto polfer portzamparc renner richards sabus salentiny schanen siweck steffen stein tamil tanzania tarragona tolstoi torres toussaint tunn vanucci wenzeltour wies will xu yasmine yaying zinnen mamerbréck').split(/\s+/u));
const FOREIGN50=new Set(('afterwork lullaby family adultes bateau boarding boys champions classe commercial curé foie glacé jour langues migratoire ministres musées neuve playa pour séjour supplément touch vert voicemail').split(' '));
function component50(lex,k){
 if(k==='s')return {part:k,ipa:'s',source:'written-link'};
 const d=entries(lex,k);
 if(d.length===1)return {part:k,ipa:d[0],source:LOD};
 if(d.length>1)return null;
 const matches=unique([supplementalIPA[k],constituentIPA[k]]);
 return matches.length===1?{part:k,ipa:matches[0],source:SUPPLEMENT_SOURCE}:null;
}
function reviewPosition50(w,i,tokens,c,lex){
 if(!['missing','ambiguous'].includes(w.status))return w;
 const raw=tokens[i],k=key(raw),gloss=String(c.glosses?.[i]||'');
 const make=(ipa,category,detail,source,parts=[])=>{
  const p=norm(ipa);
  return {...w,status:'derived',ipa:p,preferred:p,values:unique([...w.values,p]),reason:detail+'؛ اقتراح لغوي غير متحقق سمعيًا، والبدائل محفوظة.',contextSource:'v50-'+category,v50:{kind:'proposal',category,source,referenceIPA:ipa,parts}};
 };
 // Exact headword newly checked in the official LOD article.
 if(k==='fonctionéieren')return make('fɔ̃ːŋksi̯onˈɜɪəʀən','inflection','مدخل LOD المطابق للتهجئة','https://lod.lu/artikel/FONCTIONEIEREN1');
 // Written adjective endings on a cited stem. The attached suffix and n-rule
 // may differ in connected speech, so both are provisional rather than exact.
 for(const [stem,source,stemIPA] of [
  ['italieenesch','https://nl.lod.lu/artikel/ITALIEENESCH1','itɑli̯ˈeːnəʃ'],
  ['chineesesch','https://lod.lu/artikel/CHINEESESCH1',one(lex,'chineesesch',r=>r[2]==='ADJ')]
 ]){
  const suffix=k.startsWith(stem)?k.slice(stem.length):null;
  const endings={e:'ə',en:'ən',er:'ɐ',t:'t'};
  if(stemIPA&&has(endings,suffix))return make(uniNorm(stemIPA)+endings[suffix],'inflection','صيغة صفة من '+stem+' مع اللاحقة المكتوبة '+suffix+'؛ نطق اللاحقة تقديري',source,[stem,suffix]);
 }
 // Only plural forms attested in LOD plus independent plural IPA in the local
 // wordlist. Dropping the final /n/ follows the written n-less form.
 for(const [form,base,src] of [['clientë','clienten','https://lod.lu/artikel/CLIENT1'],['coursë','coursen','https://lod.lu/artikel/COURS1']]){
  if(k===form&&typeof supplementalIPA[base]==='string'&&supplementalIPA[base].endsWith('n'))
   return make(norm(supplementalIPA[base]).slice(0,-1),'inflection','جمع موثق كتابيًا في LOD؛ حذف n من IPA المعجمي الموسع لـ '+base,src,[{part:base,ipa:supplementalIPA[base],source:SUPPLEMENT_SOURCE}]);
 }
 if(k==='kolleege'){
  const p=one(lex,'kolleegen');
  const sourceIPA=p||'kolˈeːʑən'; // the G2P result previously saved for exactly Kolleegen
  if(norm(sourceIPA).endsWith('n'))return make(norm(sourceIPA).slice(0,-1),'inflection','صيغة الجمع دون n من Kolleegen؛ اقتراح جامعي سابق','https://lod.lu/artikel/KOLLEEG1',[{part:'kolleegen',ipa:sourceIPA,source:p?LOD:UNIVERSITY}]);
 }
 if(['drëssegsten','eenandrëssegsten','nénganzwanzegsten'].includes(k)){
  const stem=k.slice(0,-2),p=one(lex,stem,r=>r[2]==='NB');
  if(p)return make(p+'ən','inflection','عدد ترتيبي مصروف من المدخل '+stem+'؛ لا تعميم للقراءة العددية',LOD,[stem,'en']);
 }
 // Explicit n-less form: only suffix -n, not broader contractions.
 if(k==='averstane'){
  const p=one(lex,'averstanen',r=>r[2]==='ADJ');
  if(p?.endsWith('n'))return make(p.slice(0,-1),'inflection','صيغة LOD دون n','https://lod.lu/artikel/AVERSTANEN1');
 }
 if(k==='véierzeng'&&/أربعة عشر|14/u.test(gloss)){
  const p=one(lex,'véierzéng',r=>r[2]==='NB');
  if(p)return make(p,'written-variant','اقتراح من العدد المعجمي véierzéng بحسب المعنى؛ اختلاف إملائي في المادة الأصلية',LOD);
 }
 if(w.status==='missing'&&!w.values.length&&has(COMPOUNDS50,k)){
  const parts=COMPOUNDS50[k],sources=parts.map(x=>component50(lex,x));
  if(sources.every(Boolean))return make(sources.map(x=>x.ipa).join(''),'compound','تركيب مقترح من أجزاء موثقة: '+parts.join(' + '),sources.some(x=>x.source===SUPPLEMENT_SOURCE)?SUPPLEMENT_SOURCE:LOD,sources);
 }
 // Further classification is not a pronunciation decision. Use only explicit
 // vocabulary hints, not a generic capitalization/name or compound guess.
 let category=w.v49?.category||'other',hint=w.v49?.hint||'';
 if(category==='other'){
  if((NAMES50.has(k)&&/^\p{Lu}/u.test(raw.replace(/^[^\p{L}]+/u,'')))||/اسم (?:شخص|علم|مدينة|مكان|عائلة)/u.test(gloss)){category='name';hint='اسم محتمل؛ السياق والتسجيل يحددان النطق';}
  else if(FOREIGN50.has(k)){category='french';hint='لفظ أجنبي محتمل، راجع لغة المتحدث';}
 }
 return {...w,v50:{kind:'needs-listening',category,hint}};
}
// V0.51: explicit, conservative morphologic proposals and separate reference
// evidence. A word with French standard IPA is still unresolved in the recording.
const COMPOUNDS51=Object.freeze({
 'ekippesport':['ekipp','e','sport'],
 'kazefotoen':['kaze','fotoen'],'schwammclub':['schwamm','club'],
 'sproocheninstitut':['sproochen','institut'],'sproochendëscher':['sproochen','dësch','er'],
 'fortbeweegungsmëttel':['fort','beweegung','s','mëttel'],
 'aarbechtskolleege':['aarbecht','s','kolleege'],'aarbechtskolleegen':['aarbecht','s','kolleegen'],
 'schlofegoen':['schlof','e','goen'],'matbenotze':['mat','benotze'],
 'wunngenossenschaft':['wunn','genossenschaft'],'schëffslinne':['schëff','s','linne'],
 'spillkiche':['spill','kiche'],'studieplaz':['studie','plaz'],
 'weltkannerdag':['welt','kanner','dag'],'touristebüro':['touriste','büro'],
 'kompressiounsstrëmp':['kompressioun','s','strëmp'],
 'duerchschlofstéierung':['duerch','schlof','stéierung'],
 'aschlofhëllefen':['aschlof','hëllefen'],"d'impfflicht":["d'",'impf','flicht'],
 "d'kontaktdate":["d'",'kontakt','date'],"d'staatswopen":["d'",'staat','s','wopen'],
 'usträicheraarbechten':['usträicher','aarbechten'],
 'klangmaschinnen':['klang','maschinnen'],'sproochenowend':['sproochen','owend'],
 'owescoursë':['owes','coursë'],'mathéscoursë':['mathé','s','coursë'],'loftbefiichter':['loft','befiichter'],
 'nohëllefscoursë':['nohëllef','s','coursë']
});
// Only attested lexicon readings with a literal written added/removed suffix.
const FORMS51=Object.freeze({
 'averstan':['averstanen','ən',''],'konkreeten':['konkreet','','ən'],
 'ugefaang':['ugefaangen','ən',''],'uechtzéngten':['uechtzéngt','','ən'],
 'kolleege':['kolleegen','n',''],'benotze':['benotzen','n',''],
 'coursë':['coursen','n',''],'owescoursë':['owescoursen','n',''],
 'linne':['linnen','n',''],'touriste':['touristen','n',''],'kiche':['kichen','n',''],
 // The written stem loses the plural -n before the written compound component.
 'kaze':['kazen','n',''],'industriehale':['industriehalen','n',''],
 'eenanzwanzegsten':['eenanzwanzegst','','ən'],
 'dräianzwanzegsten':['dräianzwanzegst','','ən'],'fënnefanzwanzegsten':['fënnefanzwanzegst','','ən'],
 'sechsanzwanzegsten':['sechsanzwanzegst','','ən'],'siwenanzwanzegsten':['siwenanzwanzegst','','ən'],
 'aachtanzwanzegsten':['aachtanzwanzegst','','ən'],'véieranzwanzegsten':['véieranzwanzegst','','ən'],
 'zweeanzwanzegsten':['zweeanzwanzegst','','ən']
});
const FRENCH51={rue:['ʁy','https://www.cnrtl.fr/definition/rue'],carte:['kaʀt','https://www.cnrtl.fr/definition/carte'],sans:['sɑ̃','https://www.cnrtl.fr/definition/SANS'],jour:['ʒuːʀ','https://www.cnrtl.fr/definition/jour'],pour:['puːʀ','https://www.cnrtl.fr/definition/POUR']};
const ACOUSTIC51=Object.freeze({
 'auto-A1-001-5002:3':{word:'bonjour',trackId:'A1-001',hash:'d06c70ab1cdd4905d6415d00c81684b1c0af2bf499f49c54518f27213d073d70',start:9.84,end:13.36,tested:[{ipa:'bɑ̃ːʒuːʁ',focus:.4388043613},{ipa:'bɔ̃ːʒuːɐ',focus:.1062412675}],unsupported:['bɔ̃ʒuʁ'],asrExact:true},
 'k2-A1-037-002:6':{word:'monsieur',trackId:'A1-K2-037',hash:'9bd61d5f959b5aa6b6778ca90fa7ffe962f633a196198a14a925c270a1ae1514',start:11.881,end:17.65,tested:[{ipa:'məsiøː',focus:.896746623},{ipa:'məsjø',focus:.9619110942},{ipa:'məsjœː',focus:.8253562949}],asrExact:false},
 'auto-A1-002-5003:2':{word:'pierre',trackId:'A1-002',hash:'1bec26ae491d3728586ea0e8422fd76221398e71bdcce059b5ab6cce72072a9a',start:8,end:10.05,tested:[{ipa:'piɐʀə',focus:.2309420758},{ipa:'pjɛʁ',focus:.9844911551}],asrExact:true}
});
function part51(lex,k,allowForm=true){
 if(k==='e'||k==='er'||k==='s')return {part:k,ipa:({e:'ə',er:'ɐ',s:'s'})[k],source:'written-link'};
 const base=component50(lex,k);if(base)return base;
 if(k==='kolleegen')return {part:k,ipa:norm('kolˈeːʑən'),source:UNIVERSITY};
 if(!allowForm||!has(FORMS51,k))return null;
 const [stem,remove,append]=FORMS51[k],p=part51(lex,stem,false);
 if(!p||!p.ipa.endsWith(remove))return null;
 return {part:k,ipa:(remove?p.ipa.slice(0,-remove.length):p.ipa)+append,source:p.source,stem,remove,append};
}
function reviewPosition51(w,i,tokens,c,lex){
 if(!['missing','ambiguous'].includes(w.status))return w;
 const raw=tokens[i],k=key(raw),category=w.v50?.category||'other';
 const make=(p,cat,reason,parts)=>({...w,status:'derived',ipa:p,preferred:p,values:unique([...w.values,p]),reason:reason+'؛ اقتراح لغوي غير متحقق سمعيًا.',contextSource:'v51-'+cat,v51:{kind:'proposal',category:cat,source:parts.some(x=>x.source===SUPPLEMENT_SOURCE)?SUPPLEMENT_SOURCE:parts.some(x=>x.source===UNIVERSITY)?UNIVERSITY:LOD,parts}});
 if(w.status==='missing'&&!w.values.length){
  if(has(FORMS51,k)){
   const p=part51(lex,k);if(p&&p.stem)return make(p.ipa,'inflection','اشتقاق محدود من الصيغة '+p.stem,[p]);
  }
  if(has(COMPOUNDS51,k)){
   const parts=COMPOUNDS51[k],src=parts.map(x=>part51(lex,x));
   // Compound constituents must match the written form (only case and apostrophe normalized).
   if(parts.join('')===k&&src.every(Boolean))return make(src.map(x=>x.ipa).join(''),'compound','تركيب مقترح من '+parts.join(' + '),src);
  }
 }
 const e=ACOUSTIC51[c.id+':'+i];
 if(e?.word===k&&c.trackId===e.trackId&&c.hash===e.hash&&Math.abs(c.start-e.start)<.00001&&Math.abs(c.end-e.end)<.00001&&!c.reviewV13?.ranges)return {...w,reason:w.reason+'؛ اختبار V0.50 على هذا الموضع فقط، ليس اعتمادًا للنطق.',v51:{kind:'needs-listening',category,hint:'قارن البدائل في التسجيل نفسه؛ درجات المحرك غير معايرة.',evidence:{report:'V0.50',...e}}};
 if(category==='french'&&has(FRENCH51,k)){
  const [ipa,source]=FRENCH51[k];return {...w,values:unique([...w.values,ipa]),reason:w.reason+'؛ قراءة فرنسية مرجعية، قد يختلف النطق المحلي أو الوصل.',v51:{kind:'needs-listening',category,source,referenceIPA:ipa,hint:'اختبر القراءة في التسجيل؛ لا اعتماد تلقائي.'}};
 }
 const hint=['bonjour','monsieur','pierre'].includes(k)?'توجد نتائج مقارنة V0.50 في موضع مختلف؛ لا تعمم على متحدث آخر.':w.v50?.hint||'راجع الأصل؛ لا يُنشأ IPA تخميني.';
 return {...w,v51:{kind:'needs-listening',category,hint}};
}

// V0.52: narrow, literal written constituents. The phonetic join is tentative,
// including n-rule and stress; never a decision about connected speech.
const FORMS52=Object.freeze({
 wunn:['wunnen','ən',''],impf:['impfen','ən',''],
 eltere:['elteren','n',''],verbonne:['verbonnen','n',''],
 genossenschaften:['genossenschaft','','ən'],
 maschinnen:['maschinn','','ən'],jonggesellen:['jonggesell','','ən'],
 aarbechten:['aarbecht','','ən'], 't-shirten':['t-shirt','','ən'],
 hale:['hal','','ə'], 'apnéeën':['apnée','','ən']
});
const COMPOUNDS52=Object.freeze({
 "d'eltereschlofzëmmer":["d'",'eltere','schlofzëmmer'],
 "d'kannerschlofzëmmer":["d'",'kanner','schlofzëmmer'],
 "d'kolleege":["d'",'kolleege'],
 'erofzeschalten':['erof','ze','schalten'],
 'impfprojeten':['impf','projeten'], 'naturverbonne':['natur','verbonne'],
 'wunngenossenschaft':['wunn','genossenschaft'],
 'wunngenossenschaften':['wunn','genossenschaften'],
 'jonggesellenabschid':['jonggesellen','abschid'],
 'klangmaschinnen':['klang','maschinnen'],
 'usträicheraarbechten':['usträicher','aarbechten'],
 'industriehale':['industrie','hale'],
 'studentewunnheem':['studente','wunn','heem'],
 'italieeneschcours':['italieenesch','cours'],
 'lëtzebuergeschdësch':['lëtzebuergesch','dësch'],
 'weltkannerdag':['welt','kanner','dag'],
 'schlofapnéeën':['schlof','apnéeën']
});
const UNIVERSITY52={kanner:'kˈɑnɐ',lëtzebuergesch:'lˈətsəbuːɐ̯jəʃ',italieenesch:'itɑli̯ˈeːnəʃ'};
const FRENCH52={ou:['https://www.cnrtl.fr/definition/ou','u'],bateau:['https://www.cnrtl.fr/definition/bateau','bato'],classe:['https://www.cnrtl.fr/definition/classe','klɑːs','klas']};
const PERSON52=new Set(['kumar','pit','pierre','victor','massimo','sonia','vanessa','elisabeth','jenny','laurie',"o'donnell",'micky','snoopy']);
const PLACE52=new Set(['beetebuerg','lampertsbierg','clierf','éislek','musel','delhi','huelva','neibrasilie']);
const BOUNDARY52={
 'b1-k1-009-001:1':{word:'kumar',trackId:'B1-K1-009',hash:'febc8dd86f574f62b96e7ee2a136ad72eb5b91afe57c5bb77c96774739a06fa0',start:2.7,end:5.81,detail:'Tiny V0.51: الحدود الأصلية 0/8؛ البديلة 5/8. لا تعتمد أي IPA من المقطع قبل تدقيق الحدود.'},
 'b1-k2-049-026:0':{word:'o.k',trackId:'B1-K2-049',hash:'8cf0b45a1f6ef47b6938db72c9fb20fa4b4f021219130fc738cda310df1dfae7',start:80.652,end:82.608,detail:'Tiny V0.51: الأصل والبديل 0/9؛ افحص منطقة لاحقة من التسجيل.'},
 'b1-k3-063-001:5':{word:'112',trackId:'B1-K3-063',hash:'5c11e941f789b98a8e40846203a0a4c6c2cfa18d5ed1471d0a1c678ee405e0b8',start:7.9,end:9.304,detail:'Tiny V0.51: الأصل 2/6؛ البديل 6/6 مع كلمات إضافية. اختبر نافذة أقصر.'}
};
function part52(lex,k,allowForm=true){
 const p=part51(lex,k);if(p)return p;
 if(has(UNIVERSITY52,k)&&!entries(lex,k).length)return {part:k,ipa:uniNorm(UNIVERSITY52[k]),source:UNIVERSITY};
 if(!allowForm||!has(FORMS52,k)||entries(lex,k).length)return null;
 const [stem,remove,append]=FORMS52[k],base=part52(lex,stem,false);
 if(!base||!base.ipa.endsWith(remove))return null;
 return {part:k,ipa:(remove?base.ipa.slice(0,-remove.length):base.ipa)+append,source:base.source,stem,remove,append};
}
function reviewPosition52(w,i,tokens,c,lex){
 if(!['missing','ambiguous'].includes(w.status))return w;
 const k=key(tokens[i]),raw=tokens[i],category=w.v51?.category||'other';
 const make=(ipa,cat,parts)=>({...w,status:'derived',ipa,preferred:ipa,values:unique([...w.values,ipa]),reason:'اشتقاق محدود من '+parts.map(x=>x.stem?x.part+' ('+x.stem+')':x.part).join(' + ')+'؛ اقتراح لغوي غير متحقق سمعيًا، لا يعوّض التسجيل.',contextSource:'v52-'+cat,v52:{kind:'proposal',category:cat,source:parts.some(x=>x.source===UNIVERSITY)?UNIVERSITY:parts.some(x=>x.source===SUPPLEMENT_SOURCE)?SUPPLEMENT_SOURCE:LOD,parts}});
 if(w.status==='missing'&&!w.values.length){
  if(has(FORMS52,k)){const p=part52(lex,k);if(p?.stem)return make(p.ipa,'inflection',[p]);}
  if(has(COMPOUNDS52,k)){const parts=COMPOUNDS52[k],src=parts.map(x=>part52(lex,x));if(parts.join('')===k&&src.every(Boolean))return make(src.map(x=>x.ipa).join(''),'compound',src);}
 }
 const e=BOUNDARY52[c.id+':'+i];
 if(e?.word===k&&c.trackId===e.trackId&&c.hash===e.hash&&Math.abs(c.start-e.start)<.00001&&Math.abs(c.end-e.end)<.00001&&!c.reviewV13?.ranges)
  return {...w,v52:{kind:'needs-listening',category,hint:e.detail,boundaryEvidence:{report:'V0.51',...e}}};
 if(has(FRENCH52,k)){
  const [source,...ipa]=FRENCH52[k];
  return {...w,values:unique([...w.values,...ipa]),reason:w.reason+'؛ مرجع فرنسي منفصل، لا يحسم نطق التسجيل.',v52:{kind:'needs-listening',category:'french',source,referenceIPA:ipa,hint:'قارن بالمتحدث؛ لا تعتمد النطق الفرنسي تلقائيًا.'}};
 }
 const stripped=k.replace(/^d'/u,'');
 let hint=w.v51?.hint||'راجع الأصل؛ لا يُنشأ IPA تخميني.',cat=category;
 if((PERSON52.has(stripped)||PLACE52.has(stripped))&&(category==='name'||/^\p{Lu}/u.test(raw.replace(/^[^\p{L}]+/u,'')))){
  cat='name';hint=(PERSON52.has(stripped)?'اسم شخص':'اسم مكان')+'؛ المرجع هو نطق المتحدث، لا يُعمم نطق موضع آخر.';
 }
 return {...w,v52:{kind:'needs-listening',category:cat,hint}};
}


// V0.53: additional written-form proposals, derived only from explicit
// constituents or bounded contextual spelling variants; never activate IPA.
const FORMS53={
 'krittären':['krittär','','ən'], 'flughafe':['flughafen','n',''],
 'date':['daten','n',''], 'lucken':['luck','','ən'],
 'belaascht':['belaaschten','ən','']
};
const COMPOUNDS53={
 "d'krittären":["d'",'krittären'], "d'flughafepompjeeën":["d'",'flughafe','pompjeeën'],
 "d'kontaktdate":["d'",'kontakt','date'], "d'impfflicht":["d'",'impf','flicht'],
 'daachlucken':['daach','lucken'],'liblings-t-shirt':['libling','s','-','t-shirt'],
 'openthaltsraum':['openthalt','s','raum'],'scoutsfrënn':['scout','s','frënn'],
 'buschaufferin':['bus','chaufferin'], 'belaaschtbar':['belaascht','bar-adj'],
 'onselbstänneg':['on-prefix','selbstänneg']
};
function part53(lex,k){
 if(k==='-')return {part:k,ipa:'',source:'written-link'};
 if(k==='bus'||k==='openthalt'){
  const p=one(lex,k,r=>r[2]==='SUBST:M');return p?{part:k,ipa:p,source:LOD,pos:'SUBST:M'}:null;
 }
 if(k==='bar-adj'){
  const examples=['siichtbar','brauchbar','bezuelbar'].map(x=>one(lex,x,r=>r[2]==='ADJ'));
  return examples.every(x=>x?.endsWith('baːʀ'))?{part:'bar',ipa:'baːʀ',source:LOD,analogy:['siichtbar','brauchbar','bezuelbar']}:null;
 }
 if(k==='on-prefix'){
  const examples=['onméiglech','ongesond'].map(x=>one(lex,x,r=>r[2]==='ADJ'));
  return examples.every(x=>x?.startsWith('on'))?{part:'on',ipa:'on',source:LOD,analogy:['onméiglech','ongesond']}:null;
 }
 if(k==='chaufferin'){
  const b=one(lex,'chauffer',r=>r[2]==='SUBST:M'),a=one(lex,'schüler',r=>r[2]==='SUBST:M'),f=one(lex,'schülerin',r=>r[2]==='SUBST:F');
  if(b?.endsWith('ɐ')&&a?.endsWith('ɐ')&&f?.endsWith('əʀin'))return {part:k,ipa:b.slice(0,-1)+'əʀin',source:LOD,stem:'chauffer',analogy:['Schüler','Schülerin']};
  return null;
 }
 const previous=part52(lex,k);if(previous)return previous;
 if(k==='frënn'&&!entries(lex,k).length)return {part:k,ipa:uniNorm('fʀən'),source:UNIVERSITY};
 if(!has(FORMS53,k)||entries(lex,k).length)return null;
 const [stem,remove,append]=FORMS53[k],b=part52(lex,stem);
 if(!b||!b.ipa.endsWith(remove))return null;
 return {part:k,ipa:(remove?b.ipa.slice(0,-remove.length):b.ipa)+append,source:b.source,stem,remove,append};
}
const EVIDENCE53={
 'b1-k1-009-001:1':{word:'kumar',original:[2.7,5.81],trial:[6.4,9.64],savedMatched:0,trialMatched:7,expectedWords:8,trialEdits:1},
 'b1-k2-049-026:0':{word:'o.k',original:[80.652,82.608],trial:[84.9,87.89],savedMatched:0,trialMatched:5,expectedWords:9,trialEdits:4},
 'b1-k3-063-001:5':{word:'112',original:[7.9,9.304],trial:[8.52,10.82],savedMatched:2,trialMatched:6,expectedWords:6,trialEdits:0}
};
function reviewPosition53(w,i,tokens,c,lex){
 if(!['missing','ambiguous'].includes(w.status))return w;
 const raw=tokens[i],k=key(raw),gloss=String(c.glosses?.[i]||''),category=w.v52?.category||'other',underAudit=trackAuditScope53(c);
 const trackNote=underAudit?'؛ البطاقة ضمن تدقيق حدود التسجيلات الثلاثة، لا تعتمد IPA قبل التحقق من الصوت.':'';
 const make=(ipa,cat,reason,parts)=>({...w,status:'derived',ipa,preferred:ipa,values:unique([...w.values,ipa]),reason:reason+'؛ اقتراح لغوي غير متحقق سمعيًا.'+trackNote,contextSource:'v53-'+cat,v53:{kind:'proposal',category:cat,source:parts.some(x=>x.source===UNIVERSITY)?UNIVERSITY:parts.some(x=>x.source===SUPPLEMENT_SOURCE)?SUPPLEMENT_SOURCE:LOD,parts,underAudit}});
 if(w.status==='missing'&&!w.values.length){
  if(has(COMPOUNDS53,k)){
   const parts=COMPOUNDS53[k].map(x=>part53(lex,x));
   if(parts.every(Boolean)&&parts.map(x=>x.part).join('')===k)return make(parts.map(x=>x.ipa).join(''),'compound','تركيب مقترح من '+parts.map(x=>x.part).join(' + '),parts);
  }
  if(k==='fennëf'&&/خمسة/u.test(gloss)&&key(tokens[i+1]||'')==='auer'){
   const ipa=one(lex,'fënnef',r=>r[2]==='NB');if(ipa)return make(ipa,'written-variant','اختلاف كتابي محتمل؛ العدد fënnef وفق المعنى والوقت، دون تعديل نص البطاقة',[{part:'fënnef',ipa,source:LOD}]);
  }
  if(k==='conditiounen'&&/شروط/u.test(gloss)&&supplementalIPA.konditiounen){
   const ipa=norm(supplementalIPA.konditiounen);return make(ipa,'written-variant','قراءة محتملة من konditiounen وفق المعنى؛ لا تعديل للنص',[{part:'konditiounen',ipa,source:SUPPLEMENT_SOURCE}]);
  }
  if(k==='konktaktdaten'&&/بيانات الاتصال/u.test(gloss)){
   const a=part53(lex,'kontakt'),b=part53(lex,'daten');if(a&&b)return make(a.ipa+b.ipa,'written-variant','قراءة محتملة من Kontakt + Daten وفق الترجمة؛ اختلاف كتابي محتمل، دون تصحيح النص',[a,b]);
  }
 }
 const e=EVIDENCE53[c.id+':'+i];
 if(e?.word===k&&underAudit&&w.v52?.boundaryEvidence){
  return {...w,reason:w.reason+trackNote,v53:{kind:'needs-listening',category,underAudit,hint:'Base V0.52: '+e.savedMatched+'/'+e.expectedWords+' في الأصل، '+e.trialMatched+'/'+e.expectedWords+' في نافذة مؤقتة؛ التطابق الكتابي لا يحسم IPA.',boundaryEvidence:{report:'V0.52',...e}}};
 }
 let cat=category,hint=w.v52?.hint||'راجع الأصل؛ لا يُنشأ IPA تخميني.';
 if(k==='schalbar'&&(/شالبير/u.test(gloss)||/^\p{Lu}/u.test(raw))){cat='name';hint='اسم عائلة؛ لا يُشتق النطق من لاحقة -bar.';}
 return {...w,reason:w.reason+trackNote,v53:{kind:'needs-listening',category:cat,hint,underAudit}};
}

export function upgradeIPAAuditor(baseline,lex){
 function card(c){
  const a=baseline.card(c),tokens=String(c.text||'').trim().split(/\s+/u).filter(Boolean);
  if(a.status!=='unresolved')return a;
  const words=a.words.map((w,i)=>reviewPosition53(reviewPosition52(reviewPosition51(reviewPosition50(reviewPosition49(reviewPosition(w,i,tokens,c,lex),i,tokens,c,lex),i,tokens,c,lex),i,tokens,c,lex),i,tokens,c,lex),i,tokens,c,lex));
  const counts={exact:0,prior:0,derived:0,ambiguous:0,missing:0,nonword:0};
  for(const w of words)counts[w.status]++;
  const n=words.length-counts.nonword;
  return {words,counts,n,draft:words.filter(w=>w.status!=='nonword').map(w=>w.ipa||'⟨?⟩').join(' '),status:!n||counts.ambiguous||counts.missing?'unresolved':counts.prior||counts.derived?'tentative':'dictionary'};
 }
 function summarize(cards){
  const result={total:0,dictionary:0,tentative:0,unresolved:0,words:0,exact:0,prior:0,derived:0,ambiguous:0,missing:0,nonword:0,universityWords:0,universityCards:0,supplementWords:0,supplementCards:0,contextWords:0,contextCards:0,emptyUnresolvedCards:0,firstUnresolved:null,firstTentative:null,reviewIds:[],unresolvedTerms:[]};
  const review={proposals:0,proposalCards:0,annotated:0,annotatedCards:0,categories:{}};
  const review49={proposals:0,proposalCards:0,remaining:0,remainingCards:0,categories:{}};
  const review50={proposals:0,proposalCards:0,remaining:0,remainingCards:0,categories:{}};
  const review51={proposals:0,proposalCards:0,remaining:0,remainingCards:0,referencePositions:0,evidencePositions:0,categories:{}};
  const review52={proposals:0,proposalCards:0,remaining:0,remainingCards:0,referencePositions:0,evidencePositions:0,categories:{}};
  const review53={proposals:0,proposalCards:0,remaining:0,remainingCards:0,boundaryPositions:0,evidencePositions:0,categories:{}};
  const terms=new Map(),unresolvedIds=[],tentativeIds=[];
  cards.forEach((c,i)=>{
   const a=card(c);result.total++;result[a.status]++;result.words+=a.n;
   for(const k of Object.keys(a.counts))result[k]+=a.counts[k];
   let p=false,n=false;
   for(const w of a.words)if(w.v48){
    const cat=w.v48.category,b=review.categories[cat]||(review.categories[cat]={proposals:0,annotated:0});
    if(w.v48.kind==='proposal'){review.proposals++;b.proposals++;p=true}
    else{review.annotated++;b.annotated++;n=true}
   }
   if(p)review.proposalCards++;if(n)review.annotatedCards++;
   let p49=false,r49=false;
   for(const w of a.words)if(w.v49){
    const cat=w.v49.category,b=review49.categories[cat]||(review49.categories[cat]={proposals:0,remaining:0});
    if(w.v49.kind==='proposal'){review49.proposals++;b.proposals++;p49=true}
    else{review49.remaining++;b.remaining++;r49=true}
   }
   if(p49)review49.proposalCards++;if(r49)review49.remainingCards++;
   let p50=false,r50=false;
   for(const w of a.words)if(w.v50){
    const cat=w.v50.category,b=review50.categories[cat]||(review50.categories[cat]={proposals:0,remaining:0});
    if(w.v50.kind==='proposal'){review50.proposals++;b.proposals++;p50=true}
    else{review50.remaining++;b.remaining++;r50=true}
   }
   if(p50)review50.proposalCards++;if(r50)review50.remainingCards++;
   let p51=false,r51=false;
   for(const w of a.words)if(w.v51){
    const cat=w.v51.category,b=review51.categories[cat]||(review51.categories[cat]={proposals:0,remaining:0});
    if(w.v51.kind==='proposal'){review51.proposals++;b.proposals++;p51=true}
    else{review51.remaining++;b.remaining++;r51=true;if(w.v51.referenceIPA)review51.referencePositions++;if(w.v51.evidence)review51.evidencePositions++}
   }
   if(p51)review51.proposalCards++;if(r51)review51.remainingCards++;
   let p52=false,r52=false;
   for(const w of a.words)if(w.v52){
    const cat=w.v52.category,b=review52.categories[cat]||(review52.categories[cat]={proposals:0,remaining:0});
    if(w.v52.kind==='proposal'){review52.proposals++;b.proposals++;p52=true}
    else{review52.remaining++;b.remaining++;r52=true;if(w.v52.referenceIPA)review52.referencePositions++;if(w.v52.boundaryEvidence)review52.evidencePositions++}
   }
   if(p52)review52.proposalCards++;if(r52)review52.remainingCards++;
   let p53=false,r53=false;
   for(const w of a.words)if(w.v53){
    const cat=w.v53.category,b=review53.categories[cat]||(review53.categories[cat]={proposals:0,remaining:0});
    if(w.v53.kind==='proposal'){review53.proposals++;b.proposals++;p53=true}
    else{review53.remaining++;b.remaining++;r53=true;if(w.v53.underAudit)review53.boundaryPositions++;if(w.v53.boundaryEvidence)review53.evidencePositions++}
   }
   if(p53)review53.proposalCards++;if(r53)review53.remainingCards++;


   if(a.status==='unresolved'&&!a.counts.ambiguous&&!a.counts.missing)result.emptyUnresolvedCards++;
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
  return {...result,v48:review,v49:review49,v50:review50,v51:review51,v52:review52,v53:review53};
 }
 return {word:baseline.word,card,summarize};
}

// V0.48.1: keep both aggregations in this versioned module so older cached modules cannot ignore the new review.
export function prioritizeAudit(cards,auditor,summary){
 const unresolved=new Set(summary.reviewIds.slice(0,summary.unresolved));
 const groups=new Map();
 for(const l of cards){
  if(!unresolved.has(l.id))continue;
  const a=auditor.card(l);
  for(const [index,w] of a.words.entries()){
   if(!['ambiguous','missing'].includes(w.status))continue;
   const k=key(w.word);
   if(!groups.has(k))groups.set(k,{key:k,word:w.word,variants:new Set(),values:new Set(),missing:0,ambiguous:0,cardIds:new Set(),occurrences:[]});
   const g=groups.get(k);g.variants.add(w.word);for(const v of w.values)g.values.add(v);g[w.status]++;g.cardIds.add(l.id);
   g.occurrences.push({cardId:l.id,wordIndex:index,word:w.word,status:w.status,values:[...w.values],reason:w.reason||'',...(w.v48?{review:w.v48}:{}),...(w.v49?{review49:w.v49}:{}),...(w.v50?{review50:w.v50}:{}),...(w.v51?{review51:w.v51}:{}),...(w.v52?{review52:w.v52}:{}),...(w.v53?{review53:w.v53}:{})});
  }
 }
 return [...groups.values()].map(g=>({...g,variants:[...g.variants],values:[...g.values].sort(),cardIds:[...g.cardIds],affectedCards:g.cardIds.size,count:g.missing+g.ambiguous})).sort((a,b)=>b.affectedCards-a.affectedCards||b.count-a.count||a.word.localeCompare(b.word,'lb'));
}

// Fail closed rather than export a report with a stale summary.
export function assertPriorityConsistency(summary,terms){
 const missing=terms.reduce((n,t)=>n+t.missing,0);
 const ambiguous=terms.reduce((n,t)=>n+t.ambiguous,0);
 const affected=new Set(terms.flatMap(t=>t.cardIds)).size;
 if(summary.total!==summary.dictionary+summary.tentative+summary.unresolved||
    summary.missing!==missing||summary.ambiguous!==ambiguous||
    summary.unresolved!==affected+(summary.emptyUnresolvedCards||0)||
    (summary.v49&&!summary.v50&&(summary.v49.remaining!==missing+ambiguous||summary.v49.remainingCards!==affected||terms.some(t=>t.occurrences.some(o=>!o.review49?.category))))||
    (summary.v50&&!summary.v51&&(summary.v50.remaining!==missing+ambiguous||summary.v50.remainingCards!==affected||summary.v49.remaining!==summary.v50.remaining+summary.v50.proposals||terms.some(t=>t.occurrences.some(o=>!o.review50?.category))))||
    (summary.v51&&!summary.v52&&(summary.v51.remaining!==missing+ambiguous||summary.v51.remainingCards!==affected||summary.v50.remaining!==summary.v51.remaining+summary.v51.proposals||terms.some(t=>t.occurrences.some(o=>!o.review51?.category))))||
    (summary.v52&&!summary.v53&&(summary.v52.remaining!==missing+ambiguous||summary.v52.remainingCards!==affected||summary.v51.remaining!==summary.v52.remaining+summary.v52.proposals||terms.some(t=>t.occurrences.some(o=>!o.review52?.category))))||
    (summary.v53&&(summary.v53.remaining!==missing+ambiguous||summary.v53.remainingCards!==affected||summary.v52.remaining!==summary.v53.remaining+summary.v53.proposals||terms.some(t=>t.occurrences.some(o=>!o.review53?.category))))||
    terms.some(t=>t.count!==t.missing+t.ambiguous||t.count!==t.occurrences.length||
      t.affectedCards!==new Set(t.cardIds).size))
  throw new Error('تعارض بين الملخص والقائمة؛ لم يصدّر التقرير. أعد الفحص بعد التحديث.');
 return true;
}

// One occurrence in its own card, ordered by global term impact. Never infer
// a single IPA for all appearances, even when written forms are identical.
export function makeListeningQueue(terms){
 return terms.flatMap(t=>t.occurrences.map(o=>({...o,key:t.key,category:o.review53?.category||o.review52?.category||o.review51?.category||o.review50?.category||o.review49?.category||'other',affectedCards:t.affectedCards})));
}

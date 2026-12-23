import {makeBookTarget} from './book-target.mjs';
import {unpackChapter,getChapterAudio,saveChapterAudio} from './book-archive.mjs';
const CATALOG=[{"n":33,"file":"Audio 33.mp3","seconds":31.822313,"bytes":509248,"sha256":"8646ab4e03e04d3265a9646531fa4cc4a312fca4aa39ae6017e394cf4ae8c8f1"},{"n":34,"file":"Audio 34.mp3","seconds":44.280188,"bytes":708574,"sha256":"88e6fd7877a9c9e194067b8ce33fcfae4afca4ca495fbe88b63a674039a9c9a5"},{"n":35,"file":"Audio 35.mp3","seconds":72.636188,"bytes":1162270,"sha256":"70ff03e2a00808ff3eaca0bf94469cc90439129fff60ceee42cc8aae27afb132"},{"n":36,"file":"Audio 36.mp3","seconds":111.208688,"bytes":1779430,"sha256":"4310775efcf0bb330f69bcb0d115e582531e5a6279cabe5d9e32809e35644c27"},{"n":37,"file":"Audio 37.mp3","seconds":55.77375,"bytes":892471,"sha256":"9bd61d5f959b5aa6b6778ca90fa7ffe962f633a196198a14a925c270a1ae1514"},{"n":38,"file":"Audio 38.mp3","seconds":44.202,"bytes":707323,"sha256":"c5ff54470e823e4dd1972b32994f8c3bc971b373bf77e64572fc330d216a05bd"},{"n":39,"file":"Audio 39.mp3","seconds":31.665938,"bytes":506746,"sha256":"401d0b1d477918da9ddd41da5e8497022f27add58a45fdf4af2705acbd16acfc"},{"n":40,"file":"Audio 40.mp3","seconds":41.361188,"bytes":661870,"sha256":"0032cd9f09fdec1bfac31897802e316ddd5bb6ff6be85adf815374d73353fff2"},{"n":41,"file":"Audio 41.mp3","seconds":57.676313,"bytes":922912,"sha256":"583cf79b8fd73ec7b2f7f6ad30e97ffcdfa7b103203fcfa3711f422459cb21e2"},{"n":42,"file":"Audio 42.mp3","seconds":17.878875,"bytes":286153,"sha256":"cf4550e1aac3b514c310140ef15fd66568fb68efe71d3182cb1bf14f1c1cd438"},{"n":43,"file":"Audio 43.mp3","seconds":113.007,"bytes":1808203,"sha256":"fb8c1c67410057860c9de206a1492160a8e040358d77d3d0c092c536940f998b"},{"n":44,"file":"Audio 44.mp3","seconds":37.7385,"bytes":603907,"sha256":"b02a872673e8dcbc4781698599d1287cd6125b2f96507f9ea76730a0eaa73510"},{"n":45,"file":"Audio 45.mp3","seconds":138.6525,"bytes":2218531,"sha256":"b43996b078abe0be4b8cd4557c1b07d404bd25dbc3341f01689c71e64750140c"},{"n":46,"file":"Audio 46.mp3","seconds":47.538,"bytes":760699,"sha256":"9920430de744169939fe547d7170b1cbab1d36361433c54b37a726e1d2efb6f3"},{"n":47,"file":"Audio 47.mp3","seconds":53.819063,"bytes":861196,"sha256":"5a5c42797e71acd417191103d736a1290a0c6ede648d88bb7583db31b0a2be7e"},{"n":48,"file":"Audio 48.mp3","seconds":53.115375,"bytes":849937,"sha256":"98a686fb45d57a90c8f2abd3636ee2567d175cb098300d5a4af724f913c5886b"},{"n":49,"file":"Audio 49.mp3","seconds":65.025938,"bytes":1040506,"sha256":"3a8a579d73fc70b5c6645d842e82e2c821324e834e16d60c4ac262492e64c044"},{"n":50,"file":"Audio 50.mp3","seconds":62.576063,"bytes":1001308,"sha256":"f90717334b490a14556f80aed2bcbca5ef664ad6e36bf47b8f31450e574ab9b0"},{"n":51,"file":"Audio 51.mp3","seconds":51.838313,"bytes":829504,"sha256":"eb19f757feac42cc5645549361067e0159e2e9085f149e272005aa8b6bd421aa"},{"n":52,"file":"Audio 52.mp3","seconds":24.029625,"bytes":384565,"sha256":"406b9fd56ab47fff325f0fa02c071a0773f18520478a1223f63fa79c75f87656"},{"n":53,"file":"Audio 53.mp3","seconds":9.69525,"bytes":155215,"sha256":"b1a8ef5f63d5a1bfc8d430a207acafb5bbd3ac1f5e72ce547800081c9dba4c0f"},{"n":54,"file":"Audio 54.mp3","seconds":10.868063,"bytes":173980,"sha256":"d414938ea976ac41ca8310e2ec54d008fef86ade0300dff4fc989904c37027bb"},{"n":55,"file":"Audio 55.mp3","seconds":7.427813,"bytes":118936,"sha256":"92bad70e98ea988dc522fbfbce0737be362e49c5f2d10446e8eab40c074c530f"},{"n":56,"file":"Audio 56.mp3","seconds":7.844813,"bytes":125608,"sha256":"a05366e27ee45537273e5e37e336896757152e61355b1d48c9da2f294fb55ec5"},{"n":57,"file":"Audio 57.mp3","seconds":8.366063,"bytes":133948,"sha256":"626f61dc4161c2937e2d3dbf4de6734e2495e0434ba5065ed3ccc7a663daec30"},{"n":58,"file":"Audio 58.mp3","seconds":7.949063,"bytes":127276,"sha256":"43065b3d94ead4a50dfd23012667de16669a505a4e51190fab7204cb0a5c8474"},{"n":59,"file":"Audio 59.mp3","seconds":12.066938,"bytes":193162,"sha256":"a61083be109be6fb2ed866750dd52549ff2b70ca6d614d9f7edf37de8afcdcfe"},{"n":60,"file":"Audio 60.mp3","seconds":78.317813,"bytes":1253176,"sha256":"c3713215fea80bea312daa7a8ad5405b03a3ff904ece6c4205b7fa3d6b17a47c"},{"n":61,"file":"Audio 61.mp3","seconds":134.37825,"bytes":2150143,"sha256":"c7a9477f4c453297b0db710171e657ebb13979190473adcd233ff9546f85f283"}];
export const K2_TRACKS=CATALOG.map(t=>({...t,id:'A1-K2-'+String(t.n).padStart(3,'0'),zipBytes:t.bytes,zipSha256:t.sha256,zipSeconds:t.seconds}));
const lookupTrack=n=>K2_TRACKS.find(t=>t.n===n);
const cleanString=(v,max)=>typeof v==='string'&&v.trim()===v&&v.length>0&&v.length<=max&&!/[\x00-\x1f\x7f]/.test(v);
export function validateK2Card(c,pilot,lex){
 const t=lookupTrack(c?.n);
 if(!t||!Number.isInteger(c.seq)||c.seq<1||c.seq>999||c.id!=='k2-A1-'+String(c.n).padStart(3,'0')+'-'+String(c.seq).padStart(3,'0')||c.hash!==t.sha256)throw Error('هوية بطاقة أو بصمة تسجيل غير مطابقة');
 if(!Number.isFinite(c.start)||!Number.isFinite(c.end)||c.start<0||c.end>t.seconds||c.end-c.start<.12||c.end-c.start>20)throw Error('توقيت مقطع غير صالح');
 if(!cleanString(c.text,220)||!cleanString(c.ar,500)||c.text.split(/\s+/).length>20||!Array.isArray(c.glosses)||c.glosses.length!==c.text.split(/\s+/).length||!c.glosses.every(v=>cleanString(v,250)))throw Error('نص أو ترجمة غير صالحين');
 if(typeof c.ipa!=='string'||c.ipa.length>300||(c.ipa&&!cleanString(c.ipa,300)))throw Error('IPA غير صالح');
 if(c.ipa)makeBookTarget(c.text,c.ipa,pilot,lex.phones);
 if(!Number.isInteger(c.page)||c.page<22||c.page>35)throw Error('رقم الصفحة غير صالح');
 return {id:c.id,n:c.n,seq:c.seq,chapter:2,text:c.text,ar:c.ar,ipa:c.ipa,glosses:[...c.glosses],start:c.start,end:c.end,hash:t.sha256,seconds:t.seconds,trackId:t.id,page:c.page,reviewRevision:5,reviewV13:{mode:'words',reason:'حدود المقطع مستخرجة من فترات الصمت؛ راجع الصوت الأصلي قبل الاعتماد.'},approved:true,listeningOnly:true,asrOnly:true,translationKind:'ترجمة عربية خاصة · دفعة للمراجعة السمعية'};
}
function ensureNonOverlap(cards){
 const identity=c=>c.trackId||String(c.chapter)+":"+String(c.n);
 const sorted=[...cards].sort((a,b)=>identity(a).localeCompare(identity(b))||a.start-b.start);
 for(let i=1;i<sorted.length;i++)if(identity(sorted[i])===identity(sorted[i-1])&&(sorted[i].start<sorted[i-1].end||sorted[i].seq<=sorted[i-1].seq))throw Error('مقاطع متداخلة أو أرقام غير مرتبة');
}
export function parseK2Pack(p,pilot,lex){
 if(p?.kind!=='letz-drill-private-chapter2'||p.version!==1||p.chapter!==2||!/^K2-B\d{2,3}$/.test(p.batch)||!Array.isArray(p.cards)||p.cards.length<1||p.cards.length>300)throw Error('اختر ملف دفعة الفصل الثاني الخاصة');
 const cards=p.cards.map(c=>validateK2Card(c,pilot,lex));
 if(new Set(cards.map(c=>c.id)).size!==cards.length)throw Error('بطاقات مكررة');
 ensureNonOverlap(cards);return cards;
}
export function stageK2Cards(saved,cards){
 const prior=saved.chapterCards||[],map=new Map(prior.map(c=>[c.id,c]));
 for(const c of cards){
  if(map.has(c.id)){if(JSON.stringify(map.get(c.id))!==JSON.stringify(c))throw Error('بطاقة محفوظة مختلفة؛ لن تُستبدل');continue}
  if((saved.bookAuto||[]).some(x=>x.id===c.id)||(saved.bookArchived||[]).some(x=>x.id===c.id)||(saved.bookLessons||[]).some(x=>x.id===c.id)||Object.hasOwn(saved.history,c.id))throw Error('تعارض مع بطاقة محفوظة؛ لم تُستبدل');
  map.set(c.id,c);
 }
 const next=[...map.values()];ensureNonOverlap(next);return next;
}
export async function prepareK2Audio(file,cards,progress){
 const tracks=K2_TRACKS.filter(t=>cards.some(c=>c.n===t.n)),missing=[];
 await unpackChapter(file,tracks,progress,async(id,rec)=>{
  const prior=await getChapterAudio(id);
  if(prior&&prior.hash!==rec.hash)throw Error('صوت سابق ببصمة مختلفة؛ لم يُستبدل');
  if(!prior)missing.push([id,rec]);
 });
 return missing;
}
export async function storeK2Audio(missing,guard){for(const [id,rec] of missing){guard();const old=await getChapterAudio(id);if(old&&old.hash!==rec.hash)throw Error('تعارض في الصوت المحلي');if(!old)await saveChapterAudio(id,rec)}}

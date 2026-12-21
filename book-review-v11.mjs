// V0.11: validate a complete private reference revision before staging any writes.
// The main practice key is the atomic commit point; automation is a recoverable projection.
import {makeBookTarget} from './book-target.mjs';
export const REVISION='V0.11-r1';
const keys=['text','ipa','ar','start','end','listeningOnly','asrOnly','reviewRevision','editorial','translationKind','hash','trackId','n','seconds','timed','coarse'];
export function snapshotV11(c){return Object.fromEntries([...keys.map(k=>[k,c[k]??null]),['auditText',c.audit?.asrText??null],['auditScreen',c.audit?.screen??null]])}
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const modes=['ipa','words','manual','invalid'];
const fields=['text','ipa','ar','start','end','editorial','coarse','phonetics','ipaDraft','audit','timingNote'];
const finite=(x,lo,hi)=>Number.isFinite(x)&&x>=lo&&x<=hi;
const fail=()=>{throw Error('مراجعة V0.11 لا تطابق بيانات V0.9 أو المراجعة المحلية، أو توجد تعديلات شخصية. لم تتغير البطاقات.')};
const validAudit=a=>a&&typeof a.asrText==='string'&&a.asrText.length<=2000&&typeof a.reason==='string'&&Number.isInteger(a.matched)&&Number.isInteger(a.expectedWords)&&a.matched>=0&&a.expectedWords>=a.matched&&typeof a.exact==='boolean'&&['native','control'].every(k=>!a[k]||finite(a[k].prob,0,1)&&finite(a[k].completeness,0,1)&&Array.isArray(a[k].words)&&a[k].words.every(v=>finite(v,0,1)));
export function validateV11Card(c,pilot,lex){
 const r=c.reviewV11;
 if(c.reviewRevision!==4||!r||!modes.includes(r.mode)||typeof r.reason!=='string'||!r.reason||r.reason.length>1000||typeof r.referenceChanged!=='boolean'||!Number.isInteger(r.number)||r.number<31||r.number>253||!r.signal||!finite(r.signal.rms,-200,0)||!finite(r.signal.activeSeconds,0,c.end-c.start+.1))fail();
 if(!c.priorV11||c.priorV11.reviewRevision!==3||c.priorV11.hash!==c.hash||c.priorV11.trackId!==c.trackId)fail();
 if(['text','ipa','ar'].some(k=>typeof c[k]!=='string'||c[k].length>2000)||!Array.isArray(c.phonetics)||!Array.isArray(c.missing)||!finite(c.start,0,c.seconds)||!finite(c.end,c.start,c.seconds+.1)||c.end<=c.start||c.end-c.start>120||!c.timed||!validAudit(c.audit))fail();
 if(r.referenceChanged!==['text','ipa','start','end'].some(k=>c[k]!==c.priorV11[k]))fail();
 if(c.listeningOnly!==(r.mode!=='ipa')||c.asrOnly!==(r.mode==='words')||c.manualOnly!==(r.mode==='manual')||c.eligible!==(r.mode==='ipa')||c.provisional!==false)fail();
 if(r.mode==='invalid'?r.signal.activeSeconds>=.1:r.signal.activeSeconds<.1)fail();
 if(r.mode==='invalid'){if(typeof r.tiny?.skipped!=='string')fail()}else if(typeof r.tiny?.text!=='string'||r.tiny.text.length>2000||!Number.isInteger(r.tiny.matched)||!Number.isInteger(r.tiny.expectedWords)||r.tiny.matched<0||r.tiny.expectedWords<r.tiny.matched||typeof r.tiny.exact!=='boolean')fail();
 if(r.mode==='words'&&(!c.text||c.editorial==='L'||c.coarse||c.end-c.start>20))fail();
 if(r.mode==='ipa'){
  if(!c.text||!c.ipa||!c.audit.native||!c.audit.control||c.coarse||c.end-c.start>20)fail();
  if(r.referenceChanged&&(!c.audit.exact||c.audit.native.prob<.6||c.audit.native.completeness<.95||c.audit.native.prob-c.audit.control.prob<.15))fail();
  makeBookTarget(c.text,c.ipa,pilot,lex.phones);
 }
 return c;
}
function coverageFor(old,cards){
 if(!old)return old;
 const gaps=(old.gaps||[]).filter(g=>!cards.some(c=>c.start<=g.start+.01&&c.end>=g.end-.01));
 const spans=cards.map(c=>[c.start,c.end]).sort((a,b)=>a[0]-b[0]);let covered=0,end=-1;
 for(const [a,b] of spans){covered+=Math.max(0,b-Math.max(a,end));end=Math.max(end,b)}
 return {...old,gaps,coveredSeconds:Math.round(covered*1000)/1000};
}
export function mergeReviewV11(patch,state,cat,lex,pilot){
 if(patch?.version!==4||patch.kind!=='letz-drill-private-review'||patch.chapter!=='A1.1-1'||patch.revision!==REVISION||![3,4].includes(state.reviewVersion)||!Array.isArray(cat.tracks)||cat.tracks.length!==32||Object.keys(patch.tracks||{}).length!==32)fail();
 const tracks={},all=[],seen=new Set(),summary={tracks:32,cards:0,changed:0,ipa:0,words:0,manual:0,invalid:0};
 let number=30;const repeat=state.reviewVersion===4;
 if(repeat&&state.reviewRevision!==REVISION)fail();
 for(const t of cat.tracks){
  const old=state.tracks[t.id],r=patch.tracks[t.id];
  if(!old||old.status!=='done'||!r||r.hash!==old.hash||![t.sha256,t.zipSha256].includes(r.hash)||!Array.isArray(r.cards)||!Array.isArray(old.cards)||r.cards.length!==old.cards.length)fail();
  const ordered=[...old.cards].sort((a,b)=>a.start-b.start),cards=[];
  for(const [i,d] of r.cards.entries()){
   number++;const existing=ordered[i];
   if(!existing||existing.id!==d.id||seen.has(d.id)||!new RegExp('^auto-'+t.id+'-[0-9]+$').test(d.id)||existing.hash!==r.hash||existing.trackId!==t.id||existing.n!==t.n||!finite(existing.seconds,0,Math.max(t.seconds,t.zipSeconds)+1)||!d.before||!d.review||d.review.number!==number||!d.changes||Object.keys(d.changes).some(k=>!fields.includes(k)))fail();
   if(repeat?!eq(existing.priorV11,d.before):!eq(snapshotV11(existing),d.before))fail();
   const mode=d.review.mode;
   const c=repeat?existing:{...existing,...d.changes,priorV11:d.before,reviewV11:d.review,reviewRevision:4,listeningOnly:mode!=='ipa',asrOnly:mode==='words',manualOnly:mode==='manual',eligible:mode==='ipa',provisional:false,status:mode==='ipa'?'مؤشر IPA وتحقق الكلمات':mode==='words'?'تحقق الكلمات فقط':mode==='manual'?'تسجيل ومقارنة سمعية':'مرجع غير صالح للتقييم'};
   if(repeat&&(!eq(existing.reviewV11,d.review)||Object.entries(d.changes).some(([k,v])=>!eq(existing[k],v))))fail();
   validateV11Card(c,pilot,lex);
   if(cards.length&&c.start<cards.at(-1).start)fail();
   cards.push(c);all.push(c);seen.add(c.id);summary.cards++;summary.changed+=r.cards[i].review.referenceChanged?1:0;summary[mode]++;
  }
  tracks[t.id]={...old,cards,coverage:coverageFor(old.coverage,cards)};
 }
 if(number!==253||seen.size!==223||!eq(summary,patch.summary))fail();
 return {state:{...state,tracks,reviewVersion:4,reviewRevision:REVISION},all,superseded:[],summary,repeat};
}
// The authoritative main write records the version, card set, and unchanged history.
// If the browser stops before the secondary write, derive the view from that committed set.
export function projectReviewV11(state,main){
 if(main?.bookReviewV11!==REVISION)return state;
 if(!Array.isArray(main.bookAuto)||!state?.tracks)fail();
 const map=new Map(main.bookAuto.filter(c=>c.reviewRevision===4).map(c=>[c.id,c]));
 if(map.size!==223)fail();let count=0;const tracks={};
 for(const [id,r] of Object.entries(state.tracks)){
  if(!Array.isArray(r.cards))fail();const cards=r.cards.map(old=>{
   const c=map.get(old.id);if(!c||old.hash!==c.hash||c.trackId!==id||r.hash!==c.hash)fail();count++;return {...c,approved:true};
  });
  tracks[id]={...r,cards,coverage:coverageFor(r.coverage,cards)};
 }
 if(count!==223||Object.keys(tracks).length!==32)fail();
 return {...state,tracks,reviewVersion:4,reviewRevision:REVISION};
}
export function stagePracticeV11(main,result,pilot,lex){
 const old=main.bookAuto||[],map=new Map(result.all.map(c=>[c.id,c]));
 if(map.size!==223||old.filter(c=>map.has(c.id)).length!==223)fail();
 if(new Set(old.map(c=>c.id)).size!==old.length)fail();
 const next=old.map(c=>{
  const r=map.get(c.id);if(!r)return c;
  if(main.bookReviewV11===REVISION){
   if(!eq(snapshotV11(c),snapshotV11(r))||!eq(c.reviewV11,r.reviewV11)||!eq(c.priorV11,r.priorV11))fail();
  }else if(!eq(snapshotV11(c),r.priorV11))fail();
  validateV11Card(r,pilot,lex);return {...r,approved:true};
 });
 return {...main,bookAuto:next,bookReviewV11:REVISION};
}

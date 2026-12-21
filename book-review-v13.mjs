// Private migration: preserve every existing ID and attempt. The practice key
// is the sole commit point; the chapter view is a recoverable projection.
import {makeBookTarget} from './book-target.mjs';
import {snapshotV11,REVISION as PREVIOUS} from './book-review-v11.mjs';
export const REVISION13='V0.13-r1';
const invalid=new Set([114,131,156]),numbers=new Set([44,47,50,52,55,58,61,64,72,116,151,175,185,195]);
const allowed=['text','ar','ipa','start','end','phonetics','missing','ipaDraft','translationKind','coarse'];
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const fail=()=>{throw Error('مراجعة V0.13 لا تطابق بيانات V0.11 المحلية أو توجد تعديلات شخصية. لم تتغير البطاقات أو النتائج.')};
const validString=(v,n=2000)=>typeof v==='string'&&v.length<=n;
const prior=c=>({text:c.text,ipa:c.ipa,start:c.start,end:c.end,mode:c.reviewV11.mode});
export function changed13(c){return ['text','ipa','start','end'].some(k=>c[k]!==c.priorV13[k])||!!c.reviewV13.ranges}
export function validateV13Card(c,pilot,lex){
 const r=c.reviewV13,p=c.priorV13;
 if(c.reviewRevision!==5||!p||!r||!['ipa','words','manual','archived'].includes(r.mode)||!Number.isInteger(r.number)||r.number<31||r.number>253||!validString(r.reason,1000)||!r.reason||!validString(c.text)||!validString(c.ipa)||!validString(c.ar)||!c.timed||!Number.isFinite(c.start)||!Number.isFinite(c.end)||c.start<0||c.end<=c.start||c.end>c.seconds+.1||c.end-c.start>120||!c.priorV11||!c.reviewV11||c.reviewV11.number!==r.number||!validString(p.text)||!validString(p.ipa)||!Number.isFinite(p.start)||!Number.isFinite(p.end)||p.mode!==c.reviewV11.mode||!Array.isArray(c.phonetics)||!Array.isArray(c.missing)||r.referenceChanged!==changed13(c))fail();
 if(r.ranges){
  if(!Array.isArray(r.ranges)||r.ranges.length<2||r.ranges.length>3||![82,152].includes(r.number)||r.ranges.some((a,i)=>!Array.isArray(a)||a.length!==2||a.some(x=>!Number.isFinite(x))||a[0]<c.start||a[1]>c.end||a[1]<=a[0]||(i>0&&a[0]<=r.ranges[i-1][1]))||r.ranges[0][0]!==c.start||r.ranges.at(-1)[1]!==c.end)fail();
 }
 if(c.listeningOnly!==(r.mode!=='ipa')||c.asrOnly!==(r.mode==='words')||c.manualOnly!==(r.mode==='manual')||c.eligible!==(r.mode==='ipa')||c.provisional!==false||c.approved!==(r.mode!=='archived'))fail();
 const archived=invalid.has(r.number)||numbers.has(r.number);
 if((r.mode==='archived')!==archived)fail();
 if(archived){if(r.referenceChanged||invalid.has(r.number)&&p.mode!=='invalid'||numbers.has(r.number)&&! /^(Eent|Zwee|Dräi|Véier|Fënnef|Sechs|Siwen|Aacht|Néng|Zéng)\.?$/i.test(p.text.trim()))fail();}
 else if(!c.text.trim()||!c.ipa.trim())fail();
 // Never silently introduce an acoustically untested IPA score.
 if(r.mode==='ipa'){if(r.referenceChanged||p.mode!=='ipa'||c.end-c.start>20)fail();makeBookTarget(c.text,c.ipa,pilot,lex.phones)}
 if(r.mode==='words'&&(c.end-c.start>20||c.editorial==='L'||c.coarse))fail();
 if(r.trialIPA!==undefined){if(r.mode==='ipa'||r.mode==='archived'||!validString(r.trialIPA)||!r.trialIPA)fail();makeBookTarget(c.text,r.trialIPA,pilot,lex.phones)}
 return c;
}
function makeCard(existing,d,pilot,lex){
 if(!d.before||!eq(snapshotV11(existing),d.before)||!d.changes||Object.keys(d.changes).some(k=>!allowed.includes(k))||!d.review||d.review.number!==existing.reviewV11?.number)fail();
 const r=d.review,mode=r.mode;
 if('coarse' in d.changes&&(![35,36,37].includes(r.number)||d.changes.coarse!==false))fail();
 const c={...existing,...d.changes,priorV13:prior(existing),reviewV13:r,reviewRevision:5,listeningOnly:mode!=='ipa',asrOnly:mode==='words',manualOnly:mode==='manual',eligible:mode==='ipa',provisional:false,approved:mode!=='archived',status:mode==='ipa'?'مؤشر IPA وتحقق الكلمات':mode==='words'?'تحقق الكلمات · IPA مقترح':mode==='manual'?'تسجيل ومقارنة · IPA مقترح':'مؤرشفة خارج التدريب'};
 return validateV13Card(c,pilot,lex);
}
export function mergeReviewV13(patch,state,cat,lex,pilot){
 if(state?.reviewVersion===5)throw Error('مراجعة V0.13 مطبقة بالفعل؛ لم تتغير النتائج.');
 if(patch?.version!==5||patch.kind!=='letz-drill-private-review'||patch.chapter!=='A1.1-1'||patch.revision!==REVISION13||state?.reviewVersion!==4||state.reviewRevision!==PREVIOUS||!Array.isArray(cat.tracks)||cat.tracks.length!==32||Object.keys(patch.tracks||{}).length!==32)fail();
 const tracks={},all=[],before={},seen=new Set(),summary={tracks:32,cards:0,changed:0,ipa:0,words:0,manual:0,archived:0};let n=30;
 for(const t of cat.tracks){
  const old=state.tracks[t.id],r=patch.tracks[t.id];
  if(!old||old.status!=='done'||!r||r.hash!==old.hash||![t.sha256,t.zipSha256].includes(r.hash)||!Array.isArray(r.cards)||!Array.isArray(old.cards)||r.cards.length!==old.cards.length)fail();
  const ordered=[...old.cards].sort((a,b)=>a.reviewV11.number-b.reviewV11.number),cards=[];
  for(const [i,d] of r.cards.entries()){
   const existing=ordered[i];n++;
   if(!existing||existing.id!==d.id||seen.has(d.id)||existing.reviewRevision!==4||existing.hash!==r.hash||existing.trackId!==t.id||existing.n!==t.n||existing.reviewV11.number!==n||!new RegExp('^auto-'+t.id+'-[0-9]+$').test(d.id))fail();
   const c=makeCard(existing,d,pilot,lex);if(cards.length&&c.start<cards.at(-1).start)fail();
   before[c.id]=d.before;cards.push(c);all.push(c);seen.add(c.id);summary.cards++;summary.changed+=c.reviewV13.referenceChanged?1:0;summary[c.reviewV13.mode]++;
  }
  tracks[t.id]={...old,cards};
 }
 if(n!==253||seen.size!==223||!eq(summary,patch.summary))fail();
 return {state:{...state,tracks,reviewVersion:5,reviewRevision:REVISION13},all,summary,before};
}
export function stagePracticeV13(main,result,pilot,lex){
 if(main.bookReviewV13===REVISION13)throw Error('مراجعة V0.13 مطبقة بالفعل.');
 if(main.bookReviewV11!==PREVIOUS||!Array.isArray(main.bookAuto)||!Array.isArray(result.all))fail();
 const old=main.bookAuto,archive=main.bookArchived||[],map=new Map(result.all.map(c=>[c.id,c]));
 if(map.size!==223||new Set(old.map(c=>c.id)).size!==old.length||old.filter(c=>map.has(c.id)).length!==223||archive.some(c=>map.has(c.id)))fail();
 const next=[],retired=[];
 for(const c of old){
  const r=map.get(c.id);if(!r){next.push(c);continue}
  if(!eq(prior(c),r.priorV13)||!eq(c.reviewV11,r.reviewV11)||!eq(c.priorV11,r.priorV11)||c.hash!==r.hash||!eq(snapshotV11(c),result.before?.[c.id]))fail();
  validateV13Card(r,pilot,lex);
  if(r.reviewV13.mode==='archived')retired.push(r);else next.push(r);
 }
 if(retired.length!==17)fail();
 return {...main,bookAuto:next,bookArchived:[...archive,...retired],bookReviewV13:REVISION13};
}
export function projectReviewV13(state,main){
 if(main?.bookReviewV13!==REVISION13)return state;
 if(!Array.isArray(main.bookAuto)||!Array.isArray(main.bookArchived)||!state?.tracks)fail();
 const all=[...main.bookAuto,...main.bookArchived].filter(c=>c.reviewRevision===5),map=new Map(all.map(c=>[c.id,c]));
 if(map.size!==223||all.length!==223)fail();let count=0;const tracks={};
 for(const [id,r] of Object.entries(state.tracks)){
  if(!Array.isArray(r.cards))fail();const cards=r.cards.map(old=>{
   const c=map.get(old.id);if(!c||old.hash!==c.hash||c.trackId!==id||r.hash!==c.hash)fail();count++;return c;
  });
  tracks[id]={...r,cards};
 }
 if(count!==223||Object.keys(tracks).length!==32)fail();
 return {...state,tracks,reviewVersion:5,reviewRevision:REVISION13};
}
// Older attempts keep their own text, including pre-V0.11 references.
export function isLegacyReference(l,row){
 if(!row)return false;
 const v13=l?.reviewV13,p=l?.priorV13;
 // Adding a draft IPA alone does not invalidate a prior word-only match.
 const changed=v13?.referenceChanged&&p&&(['text','start','end'].some(k=>l[k]!==p[k])||!!v13.ranges||(Number.isFinite(row.prob)&&l.ipa!==p.ipa));
 return !!(changed&&row.referenceRevision!==5||l?.reviewV11?.referenceChanged&&![4,5].includes(row.referenceRevision));
}
export function attemptReferenceText(l,row){
 if(typeof row.referenceText==='string')return row.referenceText;
 if(l?.reviewV11?.referenceChanged&&![4,5].includes(row.referenceRevision))return l.priorV11.text;
 if(l?.reviewV13?.referenceChanged&&row.referenceRevision!==5)return l.priorV13.text;
 return l.text;
}

// A draft can be activated only after an administrator actually tests the
// native reference and two unrelated human controls on their device, then
// explicitly confirms the listened wording and IPA. This is a conservative
// experimental screening, never a calibrated pronunciation assessment.
export function screenSignature(c,ipa){
 return JSON.stringify([c.id,c.hash,c.start,c.end,c.reviewV13?.ranges||null,c.text,ipa]);
}
export function passesLocalScreen(q){
 return q&&Number.isFinite(q.native)&&q.native>=.60&&q.native<=1&&Number.isFinite(q.completeness)&&q.completeness>=.95&&q.completeness<=1&&Array.isArray(q.controls)&&q.controls.length===2&&q.controls.every(v=>Number.isFinite(v)&&v>=0&&v<=1&&q.native-v>=.15);
}
export function activeLocalIPA(c,entry){
 if(c.reviewRevision!==5||!['words','manual'].includes(c.reviewV13?.mode)||!entry||!passesLocalScreen(entry)||entry.confirmed!==true||![c.ipa,c.reviewV13.trialIPA].includes(entry.ipa)||typeof entry.ipa!=='string'||!entry.ipa||entry.signature!==screenSignature(c,entry.ipa))return null;
 return entry.ipa;
}

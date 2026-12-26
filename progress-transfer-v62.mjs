// Explicit, offline-first transfer of aggregate statistics only. No raw history or card identities.
import {buildProgress61,day61,shiftDay61} from './progress-v61.mjs';
export const SNAPSHOT_KIND62='letz-drill-aggregate-progress';
export const periods62=Object.freeze(['today','7','30','all']);
const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const limit=2_000_000;
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
function invalid(){throw Error('ملف الملخص غير صالح أو غير متوافق مع V0.62.')}
function dateKey(x){return typeof x==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x)&&Number.isFinite(Date.parse(x+'T12:00:00Z'))&&new Date(x+'T12:00:00Z').toISOString().slice(0,10)===x}
function iso(x){return typeof x==='string'&&Number.isFinite(Date.parse(x))&&new Date(x).toISOString()===x}
function count(x,max=limit){if(!Number.isInteger(x)||x<0||x>max)invalid();return x}
function trend(t,cards){
 if(!t||typeof t!=='object')invalid();
 const comparableCards=count(t.comparableCards,cards),improved=count(t.improved,comparableCards),stable=count(t.stable,comparableCards),declined=count(t.declined,comparableCards);
 if(improved+stable+declined!==comparableCards)invalid();
 const meanChangePoints=t.meanChangePoints;
 if(comparableCards===0?meanChangePoints!==null:typeof meanChangePoints!=='number'||!Number.isFinite(meanChangePoints)||Math.abs(meanChangePoints)>100)invalid();
 return {comparableCards,improved,stable,declined,meanChangePoints};
}
export function localReport62(options,period,now=Date.now()){
 const today=day61(now);
 return buildProgress61({...options,now,period:period==='today'?'7':period,...(period==='today'?{start:today,end:today}:{})});
}
function cleanReport(r,period,today,scope){
 if(!r||r.today!==today||r.to!==today||r.scope!==scope)invalid();
 const from=period==='all'?null:shiftDay61(today,period==='today'?0:period==='7'?-6:-29);
 if(r.from!==from)invalid();
 const attempts=count(r.attempts),cards=count(r.cards,attempts),activeDays=count(r.activeDays,attempts);
 if(period!=='all'&&activeDays>(period==='today'?1:Number(period)))invalid();
 const todayAttempts=count(r.todayAttempts),weekAttempts=count(r.weekAttempts),previousWeekAttempts=count(r.previousWeekAttempts);
 if(todayAttempts>weekAttempts||r.lastActivity!==null&&(!iso(r.lastActivity)||day61(r.lastActivity)>today))invalid();
 if(r.lastInPeriod!==null&&(!dateKey(r.lastInPeriod)||r.lastInPeriod>today||from&&r.lastInPeriod<from))invalid();
 if((attempts===0)!==(r.lastInPeriod===null))invalid();
 const length=period==='all'?14:period==='today'?1:Number(period),first=from||shiftDay61(today,-13);
 if(!Array.isArray(r.daily)||r.daily.length!==length)invalid();
 const daily=r.daily.map((d,i)=>{if(!d||d.date!==shiftDay61(first,i))invalid();return {date:d.date,attempts:count(d.attempts,attempts)}});
 const sum=daily.reduce((a,d)=>a+d.attempts,0),days=daily.filter(d=>d.attempts>0).length;
 if(period==='all'?(sum>attempts||days>activeDays):(sum!==attempts||days!==activeDays))invalid();
 if(daily.at(-1).attempts!==todayAttempts||period==='7'&&attempts!==weekAttempts)invalid();
 return {scope,from,to:today,today,attempts,cards,activeDays,completeWords:count(r.completeWords,attempts),ipaScores:count(r.ipaScores,attempts),
  manual:count(r.manual,attempts),unverified:count(r.unverified,attempts),legacyAttempts:count(r.legacyAttempts,attempts),undated:count(r.undated),
  lastActivity:r.lastActivity,lastInPeriod:r.lastInPeriod,todayAttempts,weekAttempts,previousWeekAttempts,daily,
  words:trend(r.words,cards),ipa:trend(r.ipa,cards)};
}
export function validateSnapshot62(raw,now=Date.now()){
 if(!raw||raw.kind!==SNAPSHOT_KIND62||raw.schema!==1||!UUID.test(raw.sourceId||'')||!iso(raw.createdAt)||Date.parse(raw.createdAt)>now+5*60*1000||!['legacy','learner'].includes(raw.scope)||!raw.reports)invalid();
 const today=day61(raw.createdAt),reports={};
 for(const p of periods62){if(!own(raw.reports,p))invalid();reports[p]=cleanReport(raw.reports[p],p,today,raw.scope)}
 const a=reports.today,b=reports['7'],c=reports['30'],d=reports.all;
 if(!(a.attempts<=b.attempts&&b.attempts<=c.attempts&&c.attempts<=d.attempts))invalid();
 for(const x of [b,c,d])if(x.todayAttempts!==a.todayAttempts||x.weekAttempts!==a.weekAttempts||x.previousWeekAttempts!==a.previousWeekAttempts||x.lastActivity!==a.lastActivity)invalid();
 // Rebuild using explicit allowlisted fields. No extra metadata retained.
 return {kind:SNAPSHOT_KIND62,schema:1,sourceId:raw.sourceId,createdAt:raw.createdAt,scope:raw.scope,reports};
}
export function makeSnapshot62(options,sourceId,now=Date.now()){
 const scope=options.scope==='learner'?'learner':'legacy',reports={};
 for(const p of periods62)reports[p]=localReport62({...options,scope},p,now);
 return validateSnapshot62({kind:SNAPSHOT_KIND62,schema:1,sourceId,createdAt:new Date(now).toISOString(),scope,reports},now);
}
export function compareSnapshot62(current,next){
 if(!current)return 'new';
 if(current.sourceId!==next.sourceId)return 'different';
 const a=Date.parse(current.createdAt),b=Date.parse(next.createdAt);
 return b<a?'older':b===a?'same':'newer';
}
export const snapshotName62=s=>'Letz-Drill-Daily-Progress-'+s.createdAt.replace(/[:.]/g,'-')+'.json';

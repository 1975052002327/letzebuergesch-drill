// Human-readable, local-only report. Shares aggregate numbers, not attempts or audio.
import {localReport62} from './progress-transfer-v62.mjs';
import {REPORT_ZONE} from './progress-v61.mjs';
const dateFormat=new Intl.DateTimeFormat('ar',{timeZone:REPORT_ZONE,day:'numeric',month:'long',year:'numeric'});
const timeFormat=new Intl.DateTimeFormat('ar',{timeZone:REPORT_ZONE,day:'numeric',month:'long',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
function trend64(t,label){
 if(!t.comparableCards)return label+': لا توجد مقارنات كافية بعد.';
 if(t.comparableCards<3)return label+': توجد '+t.comparableCards+' بطاقة قابلة للمقارنة فقط؛ لا تكفي للحكم.';
 const delta=(t.meanChangePoints>0?'+':'')+Math.round(t.meanChangePoints*10)/10;
 return label+': '+t.improved+' تحسنت، '+t.stable+' مستقرة، '+t.declined+' انخفضت (من '+t.comparableCards+' بطاقة؛ متوسط التغيّر '+delta+' نقطة مئوية).';
}
export function reportText64(options,now=Date.now()){
 const scope=options.scope==='learner'?'learner':'legacy';
 const today=localReport62({...options,scope},'today',now),week=localReport62({...options,scope},'7',now);
 const lines=[
  '🌷 ملخص التدريب — اللوكسمبورغية',
  dateFormat.format(new Date(now)),
  '',
  'اليوم: '+today.attempts+' محاولة · '+today.cards+' بطاقة مختلفة.',
  'آخر 7 أيام: '+week.attempts+' محاولة · '+week.cards+' بطاقة مختلفة.',
  'أيام التدريب: '+week.activeDays+' من 7.',
  'الأسبوع السابق (7 أيام): '+week.previousWeekAttempts+' محاولة.',
  'تحقق الكلمات المكتمل: '+week.completeWords+' محاولة خلال 7 أيام.',
  'آخر محاولة: '+(week.lastActivity?timeFormat.format(new Date(week.lastActivity)):'لا توجد محاولة مؤرخة.'),
  '',
  '📈 التقدّم خلال آخر 7 أيام',
  trend64(week.words,'مطابقة الكلمات'),
  trend64(week.ipa,'مؤشر النطق التجريبي'),
  ...(week.unverified?['تحقق غير مكتمل: '+week.unverified+' محاولة.']:[]),
  ...(week.legacyAttempts?['تنبيه: '+week.legacyAttempts+' محاولة قديمة لا تميّز صاحبها.']:[]),
  'المؤشرات تجريبية؛ الاستماع وحده غير محسوب.',
  '',
  today.attempts?'🌟 أحسنتِ! كل محاولة خطوة للأمام.':week.attempts?'🌷 بداية مشجعة. القليل يوميًا يصنع الفرق.':'🌷 ابدئي بمحاولة قصيرة، خطوة بخطوة.'
 ];
 return lines.join('\n');
}
// Must be called directly from a deliberate tap, before any asynchronous work.
export async function shareText64(text,nav=globalThis.navigator){
 if(typeof nav?.share!=='function')return 'manual';
 try{if(typeof nav.canShare==='function'&&!nav.canShare({text}))return 'manual';await nav.share({text});return 'shared'}
 catch(e){return e?.name==='AbortError'?'cancelled':'manual'}
}
export async function copyText64(text,nav=globalThis.navigator){
 try{if(!nav?.clipboard?.writeText)return false;await nav.clipboard.writeText(text);return true}catch{return false}
}

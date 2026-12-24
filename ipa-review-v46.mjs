// Display-only diagnostics: never alter scores, references or acceptance criteria.
const valid=x=>Number.isFinite(x)&&x>=0&&x<=1;
export function disagreement(ipa,comparison,completeness,signals=new Map()){
 const m=comparison?.matched,n=comparison?.expectedWords;
 if(!valid(ipa)||!Number.isInteger(m)||!Number.isInteger(n)||n<=0||m<0||m>n)return null;
 const ratio=m/n,wordCount=[...signals.values()].filter(s=>s==='review').length;
 const gap=Math.abs(ipa-ratio)>=.30-1e-10||(ipa>=.60&&ratio<=.25)||(ratio>=.80&&ipa<=.50);
 const incomplete=valid(completeness)&&completeness<.95;
 if(!gap&&!wordCount&&!incomplete)return null;
 return {gap,wordCount,incomplete,ipa,ratio};
}
export function disagreementText(d){
 if(!d)return '';
 const parts=[];
 if(d.gap||d.wordCount)parts.push('⚠ تعارض ملحوظ بين المؤشرين (IPA '+Math.round(d.ipa*100)+'% · مطابقة الكلمات '+Math.round(d.ratio*100)+'%)');
 if(d.wordCount)parts.push('تعارض على مستوى '+d.wordCount+' كلمة');
 if(d.incomplete)parts.push('تغطية IPA غير مكتملة');
 return parts.join('؛ ')+'. تنبيه إرشادي فقط: راجع الصوت الأصلي؛ لا يثبت التعارض خطأ النطق ولا يغير أي درجة.';
}
export const BOUNDARY_CASES=Object.freeze([
 Object.freeze({id:'a2-k1-001-007',trackId:'A2-K1-001',start:33.81,end:35.93}),
 Object.freeze({id:'a2-k1-003-004',trackId:'A2-K1-003',start:48.689,end:52.512})
]);
export function boundaryWindows(l){
 const spec=BOUNDARY_CASES.find(s=>s.id===l?.id);
 if(!spec||!l.autoCard||l.trackId!==spec.trackId||!l.hash||l.reviewV13?.ranges||
  !Number.isFinite(l.start)||!Number.isFinite(l.end)||Math.abs(l.start-spec.start)>1e-6||Math.abs(l.end-spec.end)>1e-6)return null;
 const round=x=>Math.round(x*1000)/1000;
 return {original:{start:l.start,end:l.end},expanded:{start:round(Math.max(0,l.start-.35)),end:round(l.end+.35)}};
}

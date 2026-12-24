// Read-only acoustic screening. No stored results or activation are changed.
// This is an engineering check of a general IPA model, not assessment of the learner.
const tokenize=s=>String(s||'').trim().split(/\s+/u).filter(Boolean);
const lex=s=>new Set(tokenize(s).map(x=>x.toLocaleLowerCase('lb').replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu,'')).filter(Boolean));
const group=l=>!l.privateBook?'LOD':(l.chapter||0)<=7?'A1.1':l.chapter<=15?'A2.1':'B1';
const track=l=>l.autoCard?l.trackId:l.audio;
const overlap=(a,b)=>{const x=lex(a.text),y=lex(b.text);return [...x].filter(k=>y.has(k)).length/Math.max(1,x.size)};
export function prepareAcousticSample(lessons,{auditor,makeTarget,invalid=()=>false}){
 const eligible=lessons.filter(l=>{
  const n=tokenize(l.text).length;
  return n>=3&&n<=10&&!invalid(l)&&(!l.privateBook?Boolean(l.audio&&l.target):Boolean(l.autoCard&&l.trackId&&l.hash&&Number.isFinite(l.start)&&Number.isFinite(l.end)&&l.end-l.start>=1.2&&l.end-l.start<=12));
 });
 const sample=[],usedTracks=new Set();
 for(const level of ['LOD','A1.1','A2.1','B1']){
  const pool=eligible.filter(l=>group(l)===level);
  for(const size of [4,6,9]){
   const ranked=pool.filter(l=>!usedTracks.has(track(l))).sort((a,b)=>Math.abs(tokenize(a.text).length-size)-Math.abs(tokenize(b.text).length-size));
   for(const l of ranked){
    const checked=l.privateBook?auditor.card(l):null;
    if(checked&&checked.status==='unresolved')continue;
    let target;try{target=checked?makeTarget(l.text,checked.draft):l.target}catch{continue}
    if(!target)continue;
    const controls=eligible.filter(q=>q.id!==l.id&&track(q)!==track(l)&&overlap(l,q)<=0.25).sort((a,b)=>Math.abs(tokenize(a.text).length-tokenize(l.text).length)-Math.abs(tokenize(b.text).length-tokenize(l.text).length)||(group(a)===level?0:1)-(group(b)===level?0:1));
    const first=controls[0],second=first&&controls.find(q=>q.id!==first.id&&track(q)!==track(first)&&overlap(first,q)<=0.5);
    if(!first||!second)continue;
    sample.push({level,lesson:l,target,ipa:checked?.draft||l.ipa||'',kind:checked?.status||'pilot',controls:[first,second]});
    usedTracks.add(track(l));break;
   }
  }
 }
 return sample;
}
const finiteScore=s=>Number.isFinite(s)&&s>=0&&s<=1;
export async function screenAcousticSample(sample,{getAudio,score,passes,stop=()=>false,onStep=()=>{}}){
 const rows=[];
 for(const item of sample){
  if(stop())break;
  const {lesson:l,level,target,kind,ipa,controls}=item;
  const row={id:l.id,level,text:l.text,ipa,kind,controls:controls.map(c=>({id:c.id,text:c.text})),native:null,completeness:null,other:[],passed:false};
  onStep(rows,item,'original');
  try{
   let pcm=await getAudio(l);
   if(stop())break;
   if(!(pcm instanceof Float32Array)||pcm.length<800||pcm.length>16_000*30)throw Error('المقطع غير صالح للاختبار');
   const r=await score(pcm,target);pcm=null;
   if(!finiteScore(r.prob)||!finiteScore(r.completeness))throw Error('نتيجة المحرك غير صالحة');
   row.native=r.prob;row.completeness=r.completeness;
   for(const [i,c] of controls.entries()){
    if(stop())break;
    onStep(rows,item,'control-'+(i+1));
    pcm=await getAudio(c);
    if(stop())break;
    if(!(pcm instanceof Float32Array)||pcm.length<800||pcm.length>16_000*30)throw Error('المقطع المختلف غير صالح للاختبار');
    const v=await score(pcm,target);pcm=null;
    if(!finiteScore(v.prob))throw Error('نتيجة المقارنة غير صالحة');
    row.other.push(v.prob);
   }
   if(row.other.length!==2){row.error='اختبار لم يكتمل';rows.push(row);break}
   row.passed=Boolean(passes({native:row.native,completeness:row.completeness,controls:row.other}));
  }catch(e){row.error=String(e.message||e)}
  rows.push(row);
  onStep(rows,item,'done');
 }
 const good=rows.filter(q=>!q.error&&q.other.length===2);
 return {planned:sample.length,completed:good.length,passed:good.filter(q=>q.passed).length,
  errors:rows.filter(q=>q.error).length,stopped:stop(),rows};
}

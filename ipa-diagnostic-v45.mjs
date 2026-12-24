// Read-only re-test of the four cases identified in the V0.44 report.
// IDs and fingerprints only; the lesson text, IPA and audio stay in the local library.
export const CASES=Object.freeze([
  {
    "id": 2,
    "level": "LOD",
    "controlIds": [
      7,
      11
    ],
    "identity": "cef6e819556c543b53df75ce4946b1f8335790025dfa578c64b1eeeaad91ed9a"
  },
  {
    "id": 10,
    "level": "LOD",
    "controlIds": [
      30,
      "auto-A1-001-5000"
    ],
    "identity": "f04d54a286dba02935e0f9ba500ac784d5506832371ccaf71bf19b000cfbfe8c"
  },
  {
    "id": "a2-k1-001-007",
    "level": "A2.1",
    "controlIds": [
      "a2-k1-002-006",
      "a2-k1-003-006"
    ],
    "identity": "b483cb2f03056f9b7e5c239f36a54a696a98e5f0454d8b520a353cdcc65dd439"
  },
  {
    "id": "a2-k1-003-004",
    "level": "A2.1",
    "controlIds": [
      "a2-k1-004-001",
      "a2-k1-006-008"
    ],
    "identity": "fd78be95348256ac8b5b9cb8394ac17d1b3839198fab3c1991633289783017a8"
  }
]);
const finiteScore=x=>Number.isFinite(x)&&x>=0&&x<=1?x:null;
const str=x=>typeof x==='string'?x:'';
const finite=x=>Number.isFinite(x)?x:null;
const errorText=e=>String(e?.message||e);
const sha256=async v=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(v))))).map(b=>b.toString(16).padStart(2,'0')).join('');

// Require exact V0.44 identities before comparing results with the earlier experiment.
export async function prepareDiagnostic(lessons,{auditor,makeTarget,invalid=()=>false}){
 const lookup=new Map(lessons.map(l=>[l.id,l]));
 const cases=[];
 for(const spec of CASES){
  const lesson=lookup.get(spec.id),controls=spec.controlIds.map(id=>lookup.get(id));
  try{
   if(!lesson||controls.some(c=>!c))throw Error('إحدى البطاقات الأصلية أو الضابطة غير موجودة');
   if(invalid(lesson)||controls.some(invalid))throw Error('مرجع غير صالح للاختبار');
   const a=lesson.privateBook?auditor.card(lesson):null;
   if(a&&a.status==='unresolved')throw Error('اقتراح IPA غير مكتمل حاليًا');
   const ipa=a?.draft||lesson.ipa||'';
   const identity=await sha256([lesson.id,lesson.text,ipa,controls.map(c=>[c.id,c.text])]);
   if(identity!==spec.identity)throw Error('النص أو IPA أو التسجيلات الضابطة تختلف عن اختبار V0.44؛ لن تُقارن تلقائيًا');
   const target=a?makeTarget(lesson.text,ipa):lesson.target;
   if(!target)throw Error('لا يوجد هدف IPA صالح');
   cases.push({spec,lesson,controls,target,ipa});
  }catch(e){cases.push({spec,error:errorText(e)})}
 }
 return cases;
}
function reference(l){
 return {id:l.id,text:l.text,trackId:l.trackId??null,source:l.autoCard?'local-archive':'LOD',start:finite(l.start),end:finite(l.end),ranges:l.reviewV13?.ranges??null};
}
function ipaResult(r){
 const prob=finiteScore(r?.prob),completeness=finiteScore(r?.completeness);
 if(prob===null||completeness===null)throw Error('نتيجة IPA غير صالحة');
 return {prob,completeness,words:Array.isArray(r.words)?r.words.map(w=>({
  text:str(w.text),prob:finiteScore(w.prob),phones:Array.isArray(w.phones)?w.phones.map(p=>({ipa:str(p.ipa),prob:finiteScore(p.prob)})):[]
 })):[]};
}
function asrResult(v,ownText,compare){
 const text=str(v?.text);
 if(v?.error||!text.trim()||!v.comparison)return {model:v?.model||null,text,elapsedMs:finite(v?.elapsedMs),error:v?.error||'لم ينتج المحرك نصًا صالحًا'};
 return {model:v.model,text,elapsedMs:finite(v.elapsedMs),againstTarget:v.comparison,againstOwnText:compare(ownText,text)};
}
// The same PCM is submitted to both engines, without saving it. The ASR result
// is compared both with the tested target and the actual control caption.
export async function runDiagnostic(cases,{getAudio,score,verify,compare,passes,stop=()=>false,onStep=()=>{}}){
 const rows=[];
 for(const {spec,lesson,controls,target,ipa,error} of cases){
  if(stop())break;
  const row={id:spec.id,level:spec.level,clips:[]};
  rows.push(row);
  if(error){row.error=error;continue}
  row.text=lesson.text;row.ipa=ipa;row.identity=spec.identity;
  const inputs=[{role:'original',l:lesson},...controls.map((l,i)=>({role:'control-'+(i+1),l}))];
  // Two A2 reference windows only: examine ±350 ms without altering an archive or card.
  // Never combine separated review ranges or invent missing sound.
  if(lesson.autoCard&&Number.isFinite(lesson.start)&&Number.isFinite(lesson.end)&&!lesson.reviewV13?.ranges){
   inputs.push({role:'expanded',l:{...lesson,start:Math.max(0,lesson.start-.35),end:lesson.end+.35},paddingSeconds:.35});
  }
  for(const entry of inputs){
   if(stop()){row.cancelled=true;break}
   const part={role:entry.role,reference:reference(entry.l),paddingSeconds:entry.paddingSeconds??0,seconds:null,ipa:null,asr:null};
   row.clips.push(part);
   let samples;
   try{
    onStep(rows.length,entry.role,'audio',row);
    samples=await getAudio(entry.l);
    if(!(samples instanceof Float32Array)||samples.length<800||samples.length>16000*30)throw Error('المقطع خارج حدود الاختبار');
    part.seconds=samples.length/16000;
   }catch(e){part.audioError=errorText(e);continue}
   if(stop()){row.cancelled=true;break}
   try{
    onStep(rows.length,entry.role,'ipa',row);
    part.ipa=ipaResult(await score(samples.slice(),target));
   }catch(e){part.ipaError=errorText(e)}
   if(stop()){row.cancelled=true;break}
   try{
    onStep(rows.length,entry.role,'asr',row);
    part.asr=asrResult(await verify(samples,lesson.text),entry.l.text,compare);
   }catch(e){part.asr={error:errorText(e)}}
   samples=null;
  }
  const main=row.clips.filter(c=>c.role!=='expanded');
  const complete=main.length===3&&main.every(c=>c.ipa&&c.asr?.againstTarget&&!c.asr.error);
  row.completed=complete;
  if(main.length===3&&main.every(c=>c.ipa)){
   row.ipaScreen={passed:Boolean(passes({native:main[0].ipa.prob,completeness:main[0].ipa.completeness,controls:main.slice(1).map(c=>c.ipa.prob)})),margin:main[0].ipa.prob-Math.max(...main.slice(1).map(c=>c.ipa.prob))};
  }
 }
 const complete=rows.filter(r=>r.completed);
 return {planned:cases.length,completed:complete.length,ipaPassed:complete.filter(r=>r.ipaScreen?.passed).length,
  originalWordsExact:complete.filter(r=>r.clips[0].asr.againstTarget.exact).length,
  expandedCompleted:rows.filter(r=>r.clips.some(c=>c.role==='expanded'&&c.ipa&&c.asr?.againstTarget)).length,
  stopped:stop(),rows};
}

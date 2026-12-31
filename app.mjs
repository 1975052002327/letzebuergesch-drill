import {mountSplitRefine68} from './split-refine-ui-v68.mjs';
import {validateWindows68} from './split-refine-core-v68.mjs';
import {activate68,buffer68,schedule68} from './precise-playback-v68.mjs';
import {stageApplication67,splitExtra67,children67} from './split-apply-v67.mjs';
import {mountSplitApply67} from './split-apply-ui-v67.mjs';
import {mountSplitAudit65} from './split-audit-ui-v65.mjs';
import {reportText64,shareText64,copyText64} from './progress-text-v64.mjs';
import {MAIN_KEY63,localSnapshot63,readStore63,addStore63,createBackup63,readBackup63,checkLocal63,additions63,commitLocal63,backupName63} from './backup-v63.mjs';
import {targetFingerprint61,day61} from './progress-v61.mjs';
import {localReport62,makeSnapshot62,validateSnapshot62,compareSnapshot62,snapshotName62} from './progress-transfer-v62.mjs';
import {candidate59,passed59,recoverModel59,holdTrack59} from './ipa-readiness-v59.mjs';
import {VARIANT_POLICY58,expandTarget58,wordRows58,localWordCards58,learnerFeedback58} from './study-v58.mjs';
import {K24_TRACKS,validateK24Card,parseK24Pack,stageK24Cards,archiveStatus as archiveStatus24,archiveK24,requireK24Audio} from './b1-review56-import.mjs';
import {K23_TRACKS,validateK23Card,parseK23Pack,stageK23Cards,archiveStatus as archiveStatus23,archiveK23,requireK23Audio} from './b1-chapter6-import.mjs';
import {K22_TRACKS,validateK22Card,parseK22Pack,stageK22Cards,archiveStatus as archiveStatus22,archiveK22,requireK22Audio} from './b1-chapter5-import.mjs';
import {K21_TRACKS,validateK21Card,parseK21Pack,stageK21Cards,archiveStatus as archiveStatus21,archiveK21,requireK21Audio} from './b1-review34-import.mjs';
import {K20_TRACKS,validateK20Card,parseK20Pack,stageK20Cards,archiveStatus as archiveStatus20,archiveK20,requireK20Audio} from './b1-chapter4-import.mjs';
import {K19_TRACKS,validateK19Card,parseK19Pack,stageK19Cards,archiveStatus as archiveStatus19,archiveK19,requireK19Audio} from './b1-review12-import.mjs';
import {K18_TRACKS,validateK18Card,parseK18Pack,stageK18Cards,archiveStatus as archiveStatus18,archiveK18,requireK18Audio} from './b1-chapter3-import.mjs';
import {K17_TRACKS,validateK17Card,parseK17Pack,stageK17Cards,archiveStatus as archiveStatus17,archiveK17,requireK17Audio} from './b1-chapter2-import.mjs';
import {K16_TRACKS,validateK16Card,parseK16Pack,stageK16Cards,archiveStatus as archiveStatus16,archiveK16,requireK16Audio} from './b1-chapter1-import.mjs';
import {K15_TRACKS,validateK15Card,parseK15Pack,stageK15Cards,archiveStatus as archiveStatus15,archiveK15,requireK15Audio} from './a2-chapter8-import.mjs';
import {K14_TRACKS,validateK14Card,parseK14Pack,stageK14Cards,archiveStatus as archiveStatus14,archiveK14,requireK14Audio} from './a2-chapter7-import.mjs';
import {K13_TRACKS,validateK13Card,parseK13Pack,stageK13Cards,archiveStatus as archiveStatus13,archiveK13,requireK13Audio} from './a2-chapter6-import.mjs';
import {K12_TRACKS,validateK12Card,parseK12Pack,stageK12Cards,archiveStatus as archiveStatus12,archiveK12,requireK12Audio} from './a2-chapter5-import.mjs';
import {K11_TRACKS,validateK11Card,parseK11Pack,stageK11Cards,archiveStatus as archiveStatus11,archiveK11,requireK11Audio} from './a2-chapter4-import.mjs';
import {K10_TRACKS,validateK10Card,parseK10Pack,stageK10Cards,archiveStatus as archiveStatus10,archiveK10,requireK10Audio} from './a2-chapter3-import.mjs';
import {K9_TRACKS,validateK9Card,parseK9Pack,stageK9Cards,archiveStatus as archiveStatus9,archiveK9,requireK9Audio} from './a2-chapter2-import.mjs';
import {K8_TRACKS,validateK8Card,parseK8Pack,stageK8Cards,archiveStatus as archiveStatus8,archiveK8,requireK8Audio} from './a2-chapter1-import.mjs';
import {K7_TRACKS,validateK7Card,parseK7Pack,stageK7Cards,archiveStatus as archiveStatus7,archiveK7,requireK7Audio} from './reviews-import.mjs';
import {K6_TRACKS,validateK6Card,parseK6Pack,stageK6Cards,archiveStatus as archiveStatus6,archiveK6,requireK6Audio} from './chapter6-import.mjs';
import {validateK5Card,parseK5Pack,stageK5Cards,archiveStatus as archiveStatus5,archiveK5,requireK5Audio} from './chapter5-import.mjs';
import {validateK4Card,parseK4Pack,stageK4Cards,archiveStatus as archiveStatus4,archiveK4,requireK4Audio} from './chapter4-import.mjs';
import {validateK3Card,parseK3Pack,stageK3Cards,archiveStatus,archiveK3,requireK3Audio} from './chapter3-import.mjs';
import {validateK2Card,parseK2Pack,stageK2Cards,prepareK2Audio,storeK2Audio} from './chapter2-import.mjs';
import {isAdmin,requireAdmin,adminTicket,onAdminChange,mountAdmin} from './admin-lock.mjs';
import {REVISION,stagePracticeV11,validateV11Card} from './book-review-v11.mjs';
import {REVISION13,stagePracticeV13,validateV13Card,isLegacyReference,attemptReferenceText,screenSignature,passesLocalScreen,activeLocalIPA} from './book-review-v13.mjs';
import {makeClip,encodeClip} from './book-clip.mjs?v=17.1';
import {originalPlayback} from './original-playback.mjs';
import {playbackLead} from './playback-lead.mjs';
import {createScoreFeedback} from './score-feedback.mjs?v=13';
import {createPendingAudioStore} from './pending-audio.mjs?v=04';
import {makeBookTarget,suggestIPA} from './book-target.mjs';
import {getChapterAudio} from './book-archive.mjs';
import {loadLexicon,lookup} from './book-language.mjs';
import {chunkBounds,normalizeSegments} from './book-auto-core.mjs';
import {compareWords} from './word-check.mjs';
import {compareSmart,languageHints,SMART_VERSION} from './smart-language.mjs';
import {chapter2Proposal} from './chapter2-ipa.mjs';
import {createIPAAuditor,auditLabel} from './ipa-audit-v43.mjs';
import {upgradeIPAAuditor,prioritizeAudit,assertPriorityConsistency,categoryLabels49,makeListeningQueue} from './ipa-context-v53.mjs';
import {preparePriorityProbe,runPriorityProbe} from './ipa-probe-v51.mjs';
import {boundaryCases52,runBoundaries52,boundaryLabels52} from './ipa-boundary-v52.mjs';
import {planTrackAudit53,runTrackAudit53,trackStatus53,trackRole53,trackAuditScope53} from './track-audit-v53.mjs';
import {planAlignment54,runAlignment54} from './track-align-v54.mjs';
import {planRefinement55,runRefinement55,reviewQueue55} from './track-refine-v55.mjs';
import {planReview57,reviewRows57,candidates57,state57,effective57,makeDraft57,proposed57,conflicts57,commit57,evidence57Summary} from './track-review-v57.mjs';
import {planFinal56,runFinalModel56,summarizeFinal56,reviewQueue56} from './track-final-v56.mjs';
import {prepareAcousticSample,screenAcousticSample} from './ipa-acoustic-v44.mjs';
import {prepareDiagnostic,runDiagnostic} from './ipa-diagnostic-v45.mjs';
import {disagreement,disagreementText,BOUNDARY_CASES,boundaryWindows} from './ipa-review-v46.mjs';
import {triage,triageText,boundaryObservation} from './ipa-triage-v47.mjs';
import {jointSignals,signals,dualSignals} from './word-feedback.mjs?v=17';
import {playReadyCue,stripCapturedCue,wavBlob} from './record-audio.mjs';
const $=id=>document.getElementById(id);
const KEY='letz-drill-pilot-v01';
let splitAudit65=null,splitApply67=null,splitRefine68=null,splitParents67=[];
let saved={index:0,history:{}};
try{const v=JSON.parse(localStorage.getItem(KEY)||'null');if(v&&typeof v==='object'&&v.history&&typeof v.history==='object')saved={...saved,...v}}catch{}
function persist(){try{localStorage.setItem(KEY,JSON.stringify(saved));return true}catch{$('storage-status').textContent='تعذر الحفظ المحلي؛ يمكنك تصدير النتائج قبل الإغلاق.';return false}}
let studyLex58=null,studyLexPending58=false,studyLexTried58=false,studyLocal58=new Map(),studyLocalRef58=null,studyWordAudio58=null,studyWordPlayback58=null,studyWordURL58=null,studyWordToken58=0,studyWordTimer58=null,studyVoice58=false,studyFresh58=null,studyCelebrated58=null;
let readiness59=null,screenRows59=new Map(),screenRunning59=false,screenStop59=false;
// V0.62: remove only the retired email settings. No network sync or scheduled mail.
const SNAPSHOT_KEY62='letz-drill-imported-progress-v62',SHARE_KEY62='letz-drill-share-progress-v62',SOURCE_KEY62='letz-drill-progress-source-v62';
let imported62=null,shareShow62=false,reportSource62='local',transferBusy62=false;
try{localStorage.removeItem('letz-drill-weekly-report-v61')}catch{}
try{const raw=localStorage.getItem(SNAPSHOT_KEY62);if(raw)imported62=validateSnapshot62(JSON.parse(raw))}catch{}
try{shareShow62=localStorage.getItem(SHARE_KEY62)==='1'}catch{}

let acousticRunning=false,acousticStop=false,acousticReport=null;
let diagnosticRunning=false,diagnosticStop=false,diagnosticReport=null;
let lessons=[],index=0,worker,ready=false,loading=false,busy=false,recording=false,starting=false,seq=0,pending=new Map(),rec,stream,chunks=[],timer,context,ownURL;
const normalizeModel=m=>recoverModel59(m,null).model;
const migratedPreference59=saved.modelPreference59!==true;
if(migratedPreference59){if(!saved.asrModel||saved.asrModel==='tiny')saved.asrModel='base';saved.modelPreference59=true;}
let asrModel=normalizeModel(saved.asrModel),asrWorker,asrReady=false,asrLoading=false,asrSeq=0,asrPending=new Map(),preparing=false,readyTimer,cueTimer,startWatchdog;
let boundaryAudio=null,boundaryPlayback=null,boundaryURL=null,boundaryToken=0,boundaryPending=false;
let priorityAudio=null,priorityPlayback=null,priorityAudioURL=null,priorityToken=0,priorityPending=false,priorityStarted=false;
let priorityProbeRunning=false,priorityProbeStop=false,priorityProbeReport=null;
let boundary52Running=false,boundary52Stop=false,boundary52Report=null;
let track53Running=false,track53Stop=false,track53Report=null,track53Plan=null;
let track54Running=false,track54Stop=false,track54Report=null,track54Plan=null;
let track55Running=false,track55Stop=false,track55Report=null,track55Plan=null,track55Queue=[],track55Cursor=0;
const track55Notes=new Map();
let track56Running=false,track56Stop=false,track56Report=null,track56Plan=null,track56Models={},track56Queue=[],track56Cursor=0;
const track56Notes=new Map();
let review57Plan=null,review57Rows=[],review57Options=[],review57Cursor=0,review57Heard=null;
let listeningQueue=[],listeningFiltered=[],listeningIndex=0,priorityNotes=new Map(),listeningLessons=new Map();
let referenceAudio=new Audio(),playToken=0,bookModule=null,bookLoading=false,pilotLessons=[],autoLex=null,refBlobURL=null;
const CLIP_LIMIT=12,QUEUE_LIMIT=2,INFLIGHT_KEY='letz-drill-pilot-asr-inflight-v04';
const clips=createPendingAudioStore(),jobs=new Map();
let activeJob=null,restored=false,shownAttempt=null,viewGeneration=0,restorePromise,asrSwitching=false;
let crashNote='',compareRunning=false,comparisonSample=null,k3Checking=false,k4Checking=false,k5Checking=false,k6Checking=false,k7Checking=false,k8Checking=false,k9Checking=false,k10Checking=false,k11Checking=false,k12Checking=false,k13Checking=false,k14Checking=false,k15Checking=false,k16Checking=false,k17Checking=false,k18Checking=false,k19Checking=false,k20Checking=false,k21Checking=false,k22Checking=false,k23Checking=false,k24Checking=false;
let directPlayback=null,originalTrackURL=null,originalTrackToken=0,k6InterviewURL=null,k8FullURL=null,k9FullURL=null,k10FullURL=null,k11FullURL=null,k12FullURL=null,k13FullURL=null,k14FullURL=null,k15FullURL=null,k16FullURL=null,k17FullURL=null,k18FullURL=null,k19FullURL=null,k20FullURL=null,k21FullURL=null,k22FullURL=null,k23FullURL=null,k24FullURL=null;
// The previous optional audio enhancement preference is deliberately ignored.
function clearOriginalTrack(){clearPriorityAudio();clearBoundaryPlayback();originalTrackToken++;const b1wk56=$('k24-full-player');b1wk56.pause();b1wk56.removeAttribute('src');b1wk56.load();b1wk56.hidden=true;if(k24FullURL){URL.revokeObjectURL(k24FullURL);k24FullURL=null}const b1k6=$('k23-full-player');b1k6.pause();b1k6.removeAttribute('src');b1k6.load();b1k6.hidden=true;if(k23FullURL){URL.revokeObjectURL(k23FullURL);k23FullURL=null}const b1k5=$('k22-full-player');b1k5.pause();b1k5.removeAttribute('src');b1k5.load();b1k5.hidden=true;if(k22FullURL){URL.revokeObjectURL(k22FullURL);k22FullURL=null}const b1wk34=$('k21-full-player');b1wk34.pause();b1wk34.removeAttribute('src');b1wk34.load();b1wk34.hidden=true;if(k21FullURL){URL.revokeObjectURL(k21FullURL);k21FullURL=null}const b1k4=$('k20-full-player');b1k4.pause();b1k4.removeAttribute('src');b1k4.load();b1k4.hidden=true;if(k20FullURL){URL.revokeObjectURL(k20FullURL);k20FullURL=null}const b1wk12=$('k19-full-player');b1wk12.pause();b1wk12.removeAttribute('src');b1wk12.load();b1wk12.hidden=true;if(k19FullURL){URL.revokeObjectURL(k19FullURL);k19FullURL=null}const b1k3=$('k18-full-player');b1k3.pause();b1k3.removeAttribute('src');b1k3.load();b1k3.hidden=true;if(k18FullURL){URL.revokeObjectURL(k18FullURL);k18FullURL=null}const b1k2=$('k17-full-player');b1k2.pause();b1k2.removeAttribute('src');b1k2.load();b1k2.hidden=true;if(k17FullURL){URL.revokeObjectURL(k17FullURL);k17FullURL=null}const b1k1=$('k16-full-player');b1k1.pause();b1k1.removeAttribute('src');b1k1.load();b1k1.hidden=true;if(k16FullURL){URL.revokeObjectURL(k16FullURL);k16FullURL=null}const a2k8=$('k15-full-player');a2k8.pause();a2k8.removeAttribute('src');a2k8.load();a2k8.hidden=true;if(k15FullURL){URL.revokeObjectURL(k15FullURL);k15FullURL=null}const a2k7=$('k14-full-player');a2k7.pause();a2k7.removeAttribute('src');a2k7.load();a2k7.hidden=true;if(k14FullURL){URL.revokeObjectURL(k14FullURL);k14FullURL=null}const a2k6=$('k13-full-player');a2k6.pause();a2k6.removeAttribute('src');a2k6.load();a2k6.hidden=true;if(k13FullURL){URL.revokeObjectURL(k13FullURL);k13FullURL=null}const a2k5=$('k12-full-player');a2k5.pause();a2k5.removeAttribute('src');a2k5.load();a2k5.hidden=true;if(k12FullURL){URL.revokeObjectURL(k12FullURL);k12FullURL=null}const a2k4=$('k11-full-player');a2k4.pause();a2k4.removeAttribute('src');a2k4.load();a2k4.hidden=true;if(k11FullURL){URL.revokeObjectURL(k11FullURL);k11FullURL=null}const a2k3=$('k10-full-player');a2k3.pause();a2k3.removeAttribute('src');a2k3.load();a2k3.hidden=true;if(k10FullURL){URL.revokeObjectURL(k10FullURL);k10FullURL=null}const a2k2=$('k9-full-player');a2k2.pause();a2k2.removeAttribute('src');a2k2.load();a2k2.hidden=true;if(k9FullURL){URL.revokeObjectURL(k9FullURL);k9FullURL=null}const a2=$('k8-full-player');a2.pause();a2.removeAttribute('src');a2.load();a2.hidden=true;if(k8FullURL){URL.revokeObjectURL(k8FullURL);k8FullURL=null}const interview=$('k6-interview-player');interview.pause();interview.removeAttribute('src');interview.load();interview.hidden=true;if(k6InterviewURL){URL.revokeObjectURL(k6InterviewURL);k6InterviewURL=null}const a=$('original-track-player');a.pause();a.onloadedmetadata=null;a.removeAttribute('src');a.load();a.hidden=true;if(originalTrackURL){URL.revokeObjectURL(originalTrackURL);originalTrackURL=null}}
$('original-track-player').addEventListener('play',()=>{cancelAutoAdvance();clearRef();$('own-audio').pause()});
$('original-track').onclick=async()=>{
 if(!isAdmin()||busy||recording||starting||preparing)return;
 const l=current();if(!l?.autoCard)return;cancelAutoAdvance();clearRef();clearOriginalTrack();
 const token=originalTrackToken,out=$('original-track-status'),a=$('original-track-player');
 try{const local=await getChapterAudio(l.trackId);if(token!==originalTrackToken)return;if(!local||local.hash!==l.hash)throw Error('الصوت الأصلي غير متاح');
  const pos=await playbackLead(l);if(token!==originalTrackToken)return;
  originalTrackURL=URL.createObjectURL(local.blob);a.hidden=false;
  a.onloadedmetadata=()=>{if(token===originalTrackToken){if(Number.isFinite(a.duration))a.currentTime=Math.min(pos,a.duration);a.play().catch(()=>{out.textContent='اضغط تشغيل في المشغّل.'})}};
  a.src=originalTrackURL;out.textContent='ملف MP3 الأصلي الكامل. موضع البطاقة: '+pos.toFixed(2)+' ثانية؛ قبل بداية الصوت إن توفر صمت أصلي. لا يُستخدم هذا المشغّل في التقييم.';
  a.load();
 }catch(e){if(token===originalTrackToken)out.textContent=e.message}
};
$('k6-interview').onclick=async()=>{
 if(busy||recording||starting||preparing)return;
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();
 const token=originalTrackToken,a=$('k6-interview-player'),out=$('k6-interview-status'),t=K6_TRACKS.find(x=>x.n===155);
 try{const local=await getChapterAudio(t.id);if(token!==originalTrackToken)return;
  if(!local||local.hash!==t.sha256||local.blob?.size!==t.bytes)throw Error('أرشف ZIP الأصلي للفصل السادس أولًا.');
  k6InterviewURL=URL.createObjectURL(local.blob);a.src=k6InterviewURL;a.hidden=false;a.load();
  out.textContent='التسجيل الأصلي الكامل. اضغط تشغيل للاستماع؛ لا تُحتسب محاولة.';
 }catch(e){if(token===originalTrackToken)out.textContent=e.message}
};
$('k6-interview-player').addEventListener('play',()=>{cancelAutoAdvance();clearRef();$('own-audio').pause()});
$('k8-full').onclick=async()=>{
 if(busy||recording||starting||preparing)return;
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();
 const token=originalTrackToken,a=$('k8-full-player'),out=$('k8-full-status'),t=K8_TRACKS.find(x=>x.n===Number($('k8-full-number').value));
 if(!t)return;
 try{const local=await getChapterAudio(t.id);if(token!==originalTrackToken)return;
  if(!local||local.hash!==t.sha256||local.blob?.size!==t.bytes)throw Error('أرشف SDL2_K1.zip أولًا.');
  k8FullURL=URL.createObjectURL(local.blob);a.src=k8FullURL;a.hidden=false;a.load();
  out.textContent='التسجيل '+t.n+' الأصلي الكامل. اضغط تشغيل؛ لا تُحتسب محاولة.';
 }catch(e){if(token===originalTrackToken)out.textContent=e.message}
};
$('k8-full-player').addEventListener('play',()=>{cancelAutoAdvance();clearRef();$('own-audio').pause()});
$('k9-full').onclick=async()=>{
 if(busy||recording||starting||preparing)return;
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();
 const token=originalTrackToken,a=$('k9-full-player'),out=$('k9-full-status'),t=K9_TRACKS.find(x=>x.n===Number($('k9-full-number').value));
 if(!t)return;
 try{const local=await getChapterAudio(t.id);if(token!==originalTrackToken)return;
  if(!local||local.hash!==t.sha256||local.blob?.size!==t.bytes)throw Error('أرشف SDL2_K2.zip أولًا.');
  k9FullURL=URL.createObjectURL(local.blob);a.src=k9FullURL;a.hidden=false;a.load();
  out.textContent='التسجيل '+t.n+' الأصلي الكامل. اضغط تشغيل؛ لا تُحتسب محاولة.';
 }catch(e){if(token===originalTrackToken)out.textContent=e.message}
};
$('k9-full-player').addEventListener('play',()=>{cancelAutoAdvance();clearRef();$('own-audio').pause()});
$('k10-full').onclick=async()=>{
 if(busy||recording||starting||preparing)return;
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();
 const token=originalTrackToken,a=$('k10-full-player'),out=$('k10-full-status'),t=K10_TRACKS.find(x=>x.n===Number($('k10-full-number').value));
 if(!t)return;
 try{const local=await getChapterAudio(t.id);if(token!==originalTrackToken)return;
  if(!local||local.hash!==t.sha256||local.blob?.size!==t.bytes)throw Error('أرشف SDL2_K3-1.zip أولًا.');
  k10FullURL=URL.createObjectURL(local.blob);a.src=k10FullURL;a.hidden=false;a.load();
  out.textContent='التسجيل '+t.n+' الأصلي الكامل. اضغط تشغيل؛ لا تُحتسب محاولة.';
 }catch(e){if(token===originalTrackToken)out.textContent=e.message}
};
$('k10-full-player').addEventListener('play',()=>{cancelAutoAdvance();clearRef();$('own-audio').pause()});
$('k11-full').onclick=async()=>{
 if(busy||recording||starting||preparing)return;
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();
 const token=originalTrackToken,a=$('k11-full-player'),out=$('k11-full-status'),t=K11_TRACKS.find(x=>x.n===Number($('k11-full-number').value));
 if(!t)return;
 try{const local=await getChapterAudio(t.id);if(token!==originalTrackToken)return;
  if(!local||local.hash!==t.sha256||local.blob?.size!==t.bytes)throw Error('أرشف SDL2_K4.zip أولًا.');
  k11FullURL=URL.createObjectURL(local.blob);a.src=k11FullURL;a.hidden=false;a.load();
  out.textContent='التسجيل '+t.n+' الأصلي الكامل. اضغط تشغيل؛ لا تُحتسب محاولة.';
 }catch(e){if(token===originalTrackToken)out.textContent=e.message}
};
$('k11-full-player').addEventListener('play',()=>{cancelAutoAdvance();clearRef();$('own-audio').pause()});
$('k12-full').onclick=async()=>{
 if(busy||recording||starting||preparing)return;
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();
 const token=originalTrackToken,a=$('k12-full-player'),out=$('k12-full-status'),t=K12_TRACKS.find(x=>x.n===Number($('k12-full-number').value));
 if(!t)return;
 try{const local=await getChapterAudio(t.id);if(token!==originalTrackToken)return;
  if(!local||local.hash!==t.sha256||local.blob?.size!==t.bytes)throw Error('أرشف SDL2_K5.zip أولًا.');
  k12FullURL=URL.createObjectURL(local.blob);a.src=k12FullURL;a.hidden=false;a.load();
  out.textContent='التسجيل '+t.n+' الأصلي الكامل. اضغط تشغيل؛ لا تُحتسب محاولة.';
 }catch(e){if(token===originalTrackToken)out.textContent=e.message}
};
$('k12-full-player').addEventListener('play',()=>{cancelAutoAdvance();clearRef();$('own-audio').pause()});
$('k13-full').onclick=async()=>{
 if(busy||recording||starting||preparing)return;
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();
 const token=originalTrackToken,a=$('k13-full-player'),out=$('k13-full-status'),t=K13_TRACKS.find(x=>x.n===Number($('k13-full-number').value));
 if(!t)return;
 try{const local=await getChapterAudio(t.id);if(token!==originalTrackToken)return;
  if(!local||local.hash!==t.sha256||local.blob?.size!==t.bytes)throw Error('أرشف SDL2_K6.zip أولًا.');
  k13FullURL=URL.createObjectURL(local.blob);a.src=k13FullURL;a.hidden=false;a.load();
  out.textContent='التسجيل '+t.n+' الأصلي الكامل. اضغط تشغيل؛ لا تُحتسب محاولة.';
 }catch(e){if(token===originalTrackToken)out.textContent=e.message}
};
$('k13-full-player').addEventListener('play',()=>{cancelAutoAdvance();clearRef();$('own-audio').pause()});
$('k14-full').onclick=async()=>{
 if(busy||recording||starting||preparing)return;
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();
 const token=originalTrackToken,a=$('k14-full-player'),out=$('k14-full-status'),t=K14_TRACKS.find(x=>x.n===Number($('k14-full-number').value));
 if(!t)return;
 try{const local=await getChapterAudio(t.id);if(token!==originalTrackToken)return;
  if(!local||local.hash!==t.sha256||local.blob?.size!==t.bytes)throw Error('أرشف SDL2_K7.zip أولًا.');
  k14FullURL=URL.createObjectURL(local.blob);a.src=k14FullURL;a.hidden=false;a.load();
  out.textContent='التسجيل '+t.n+' الأصلي الكامل. اضغط تشغيل؛ لا تُحتسب محاولة.';
 }catch(e){if(token===originalTrackToken)out.textContent=e.message}
};
$('k14-full-player').addEventListener('play',()=>{cancelAutoAdvance();clearRef();$('own-audio').pause()});
$('k15-full').onclick=async()=>{
 if(busy||recording||starting||preparing)return;
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();
 const token=originalTrackToken,a=$('k15-full-player'),out=$('k15-full-status'),t=K15_TRACKS.find(x=>x.n===Number($('k15-full-number').value));
 if(!t)return;
 try{const local=await getChapterAudio(t.id);if(token!==originalTrackToken)return;
  if(!local||local.hash!==t.sha256||local.blob?.size!==t.bytes)throw Error('أرشف SDL2_K8.zip أولًا.');
  k15FullURL=URL.createObjectURL(local.blob);a.src=k15FullURL;a.hidden=false;a.load();
  out.textContent='التسجيل '+t.n+' الأصلي الكامل. اضغط تشغيل؛ لا تُحتسب محاولة.';
 }catch(e){if(token===originalTrackToken)out.textContent=e.message}
};
$('k15-full-player').addEventListener('play',()=>{cancelAutoAdvance();clearRef();$('own-audio').pause()});
$('k16-full').onclick=async()=>{
 if(busy||recording||starting||preparing)return;
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();
 const token=originalTrackToken,a=$('k16-full-player'),out=$('k16-full-status'),t=K16_TRACKS.find(x=>x.n===Number($('k16-full-number').value));
 if(!t)return;
 try{const local=await getChapterAudio(t.id);if(token!==originalTrackToken)return;
  if(!local||local.hash!==t.sha256||local.blob?.size!==t.bytes)throw Error('أرشف sdlb1_k1.zip أولًا.');
  k16FullURL=URL.createObjectURL(local.blob);a.src=k16FullURL;a.hidden=false;a.load();
  out.textContent='التسجيل '+t.n+' الأصلي الكامل. اضغط تشغيل؛ لا تُحتسب محاولة.';
 }catch(e){if(token===originalTrackToken)out.textContent=e.message}
};
$('k16-full-player').addEventListener('play',()=>{cancelAutoAdvance();clearRef();$('own-audio').pause()});
$('k17-full').onclick=async()=>{
 if(busy||recording||starting||preparing)return;
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();
 const token=originalTrackToken,a=$('k17-full-player'),out=$('k17-full-status'),t=K17_TRACKS.find(x=>x.n===Number($('k17-full-number').value));
 if(!t)return;
 try{const local=await getChapterAudio(t.id);if(token!==originalTrackToken)return;
  if(!local||local.hash!==t.sha256||local.blob?.size!==t.bytes)throw Error('أرشف sdlb1_k2.zip أولًا.');
  k17FullURL=URL.createObjectURL(local.blob);a.src=k17FullURL;a.hidden=false;a.load();
  out.textContent='التسجيل '+t.n+' الأصلي الكامل. اضغط تشغيل؛ لا تُحتسب محاولة.';
 }catch(e){if(token===originalTrackToken)out.textContent=e.message}
};
$('k17-full-player').addEventListener('play',()=>{cancelAutoAdvance();clearRef();$('own-audio').pause()});
$('k18-full').onclick=async()=>{
 if(busy||recording||starting||preparing)return;
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();
 const token=originalTrackToken,a=$('k18-full-player'),out=$('k18-full-status'),t=K18_TRACKS.find(x=>x.n===Number($('k18-full-number').value));
 if(!t)return;
 try{const local=await getChapterAudio(t.id);if(token!==originalTrackToken)return;
  if(!local||local.hash!==t.sha256||local.blob?.size!==t.bytes)throw Error('أرشف sdlb1_k3.zip أولًا.');
  k18FullURL=URL.createObjectURL(local.blob);a.src=k18FullURL;a.hidden=false;a.load();
  out.textContent='التسجيل '+t.n+' الأصلي الكامل. اضغط تشغيل؛ لا تُحتسب محاولة.';
 }catch(e){if(token===originalTrackToken)out.textContent=e.message}
};
$('k18-full-player').addEventListener('play',()=>{cancelAutoAdvance();clearRef();$('own-audio').pause()});
$('k19-full').onclick=async()=>{
 if(busy||recording||starting||preparing)return;
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();
 const token=originalTrackToken,a=$('k19-full-player'),out=$('k19-full-status'),t=K19_TRACKS.find(x=>x.n===Number($('k19-full-number').value));
 if(!t)return;
 try{const local=await getChapterAudio(t.id);if(token!==originalTrackToken)return;
  if(!local||local.hash!==t.sha256||local.blob?.size!==t.bytes)throw Error('أرشف sdlb1_wk1-2.zip أولًا.');
  k19FullURL=URL.createObjectURL(local.blob);a.src=k19FullURL;a.hidden=false;a.load();
  out.textContent='التسجيل '+t.n+' الأصلي الكامل. اضغط تشغيل؛ لا تُحتسب محاولة.';
 }catch(e){if(token===originalTrackToken)out.textContent=e.message}
};
$('k19-full-player').addEventListener('play',()=>{cancelAutoAdvance();clearRef();$('own-audio').pause()});
$('k20-full').onclick=async()=>{
 if(busy||recording||starting||preparing)return;
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();
 const token=originalTrackToken,a=$('k20-full-player'),out=$('k20-full-status'),t=K20_TRACKS.find(x=>x.n===Number($('k20-full-number').value));
 if(!t)return;
 try{const local=await getChapterAudio(t.id);if(token!==originalTrackToken)return;
  if(!local||local.hash!==t.sha256||local.blob?.size!==t.bytes)throw Error('أرشف sdlb1_k4.zip أولًا.');
  k20FullURL=URL.createObjectURL(local.blob);a.src=k20FullURL;a.hidden=false;a.load();
  out.textContent='التسجيل '+t.n+' الأصلي الكامل. اضغط تشغيل؛ لا تُحتسب محاولة.';
 }catch(e){if(token===originalTrackToken)out.textContent=e.message}
};
$('k20-full-player').addEventListener('play',()=>{cancelAutoAdvance();clearRef();$('own-audio').pause()});
$('k21-full').onclick=async()=>{
 if(busy||recording||starting||preparing)return;
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();
 const token=originalTrackToken,a=$('k21-full-player'),out=$('k21-full-status'),t=K21_TRACKS.find(x=>x.n===Number($('k21-full-number').value));
 if(!t)return;
 try{const local=await getChapterAudio(t.id);if(token!==originalTrackToken)return;
  if(!local||local.hash!==t.sha256||local.blob?.size!==t.bytes)throw Error('أرشف sdlb1_wk3-4.zip أولًا.');
  k21FullURL=URL.createObjectURL(local.blob);a.src=k21FullURL;a.hidden=false;a.load();
  out.textContent='التسجيل '+t.n+' الأصلي الكامل. اضغط تشغيل؛ لا تُحتسب محاولة.';
 }catch(e){if(token===originalTrackToken)out.textContent=e.message}
};
$('k21-full-player').addEventListener('play',()=>{cancelAutoAdvance();clearRef();$('own-audio').pause()});
$('k22-full').onclick=async()=>{
 if(busy||recording||starting||preparing)return;
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();
 const token=originalTrackToken,a=$('k22-full-player'),out=$('k22-full-status'),t=K22_TRACKS.find(x=>x.n===Number($('k22-full-number').value));
 if(!t)return;
 try{const local=await getChapterAudio(t.id);if(token!==originalTrackToken)return;
  if(!local||local.hash!==t.sha256||local.blob?.size!==t.bytes)throw Error('أرشف sdlb1_k5.zip أولًا.');
  k22FullURL=URL.createObjectURL(local.blob);a.src=k22FullURL;a.hidden=false;a.load();
  out.textContent='التسجيل '+t.n+' الأصلي الكامل. اضغط تشغيل؛ لا تُحتسب محاولة.';
 }catch(e){if(token===originalTrackToken)out.textContent=e.message}
};
$('k22-full-player').addEventListener('play',()=>{cancelAutoAdvance();clearRef();$('own-audio').pause()});
$('k23-full').onclick=async()=>{
 if(busy||recording||starting||preparing)return;
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();
 const token=originalTrackToken,a=$('k23-full-player'),out=$('k23-full-status'),t=K23_TRACKS.find(x=>x.n===Number($('k23-full-number').value));
 if(!t)return;
 try{const local=await getChapterAudio(t.id);if(token!==originalTrackToken)return;
  if(!local||local.hash!==t.sha256||local.blob?.size!==t.bytes)throw Error('أرشف sdlb1_k6.zip أولًا.');
  k23FullURL=URL.createObjectURL(local.blob);a.src=k23FullURL;a.hidden=false;a.load();
  out.textContent='التسجيل '+t.n+' الأصلي الكامل. اضغط تشغيل؛ لا تُحتسب محاولة.';
 }catch(e){if(token===originalTrackToken)out.textContent=e.message}
};
$('k23-full-player').addEventListener('play',()=>{cancelAutoAdvance();clearRef();$('own-audio').pause()});
$('k24-full').onclick=async()=>{
 if(busy||recording||starting||preparing)return;
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();
 const token=originalTrackToken,a=$('k24-full-player'),out=$('k24-full-status'),t=K24_TRACKS.find(x=>x.n===Number($('k24-full-number').value));
 if(!t)return;
 try{const local=await getChapterAudio(t.id);if(token!==originalTrackToken)return;
  if(!local||local.hash!==t.sha256||local.blob?.size!==t.bytes)throw Error('أرشف sdlb1_wk5-6.zip أولًا.');
  k24FullURL=URL.createObjectURL(local.blob);a.src=k24FullURL;a.hidden=false;a.load();
  out.textContent='التسجيل '+t.n+' الأصلي الكامل. اضغط تشغيل؛ لا تُحتسب محاولة.';
 }catch(e){if(token===originalTrackToken)out.textContent=e.message}
};
$('k24-full-player').addEventListener('play',()=>{cancelAutoAdvance();clearRef();$('own-audio').pause()});
const COMPARE_KEY='letz-drill-pilot-comparisons-v15';
let comparisons=Object.create(null),comparisonSaveFailed=false;
try{
 const stored=JSON.parse(localStorage.getItem(COMPARE_KEY)||'null');
 if(stored&&typeof stored==='object'&&!Array.isArray(stored))Object.assign(comparisons,stored);
}catch{}
function saveComparison(l,kind,result){
 const old=comparisons[l.id]||{},previous=old[kind];
 const updated={...old,[kind]:result,...(previous?{archive:[...(old.archive||[]),{kind,result:previous}]}:{})};
 const next={...comparisons,[l.id]:updated};
 try{localStorage.setItem(COMPARE_KEY,JSON.stringify(next));comparisons=Object.assign(Object.create(null),next);comparisonSaveFailed=false;return true}
 catch{comparisonSaveFailed=true;return false}
}
const comparisonIdentity=l=>JSON.stringify([l.id,l.text,l.hash||l.audio,l.start??null,l.end??null,l.reviewV13?.ranges??null]);
function ownComparisonAvailable(l=current()){
 return !!(l&&comparisonSample?.lessonId===l.id&&comparisonSample.attemptId===shownAttempt);
}
function alternateReference(l=current()){
 if(!ownComparisonAvailable(l))return null;
 const row=(saved.history[l.id]||[]).find(x=>x.id===shownAttempt),v=row?.lexical;
 return row&&!legacyAttempt(l,row)&&v?.status==='done'&&v.comparison&&['tiny','base','small'].includes(v.model)?v:null;
}
const alternateModel=v=>v?.model==='base'?'small':'base';
try{
 const marker=JSON.parse(localStorage.getItem(INFLIGHT_KEY)||'null');
 const recovered=recoverModel59(saved.asrModel,marker);
 if(recovered.interrupted){
  asrModel=recovered.model;saved.asrPaused=true;
  crashNote='توقف المحرك سابقًا؛ بقي اختيارك محفوظًا. اضغطي تشغيل '+({base:'Base',tiny:'Tiny',small:'Small'})[asrModel]+' عند الاستعداد.';
 }
 localStorage.removeItem(INFLIGHT_KEY);
}catch{}
saved.asrModel=asrModel;
$('asr-model').value=asrModel;
if(crashNote||migratedPreference59)persist();
let markerSeq=0;
function markInflight(stage,model){
 const token=Date.now()+'-'+(++markerSeq)+'-'+Math.random().toString(36).slice(2);
 try{localStorage.setItem(INFLIGHT_KEY,JSON.stringify({token,stage,model}))}catch{}
 return token;
}
function clearInflight(token){
 try{const x=JSON.parse(localStorage.getItem(INFLIGHT_KEY)||'null');if(x?.token===token)localStorage.removeItem(INFLIGHT_KEY)}catch{}
}
const modelName=model=>({tiny:'Tiny',base:'Base',small:'Small'})[model]||'—';
const queueCount=()=>[...jobs.values()].filter(j=>['queued','running'].includes(j.row.lexical?.status)).length;
const full=()=>queueCount()>=QUEUE_LIMIT||jobs.size>=CLIP_LIMIT;
function attemptId(){return globalThis.crypto?.randomUUID?.()||Date.now()+'-'+Math.random().toString(36).slice(2)}

const feedback=createScoreFeedback({arcs:$('gauge-arcs'),needle:$('gauge-needle'),score:$('score'),announcement:$('score-announcement'),color:'#90caff'});
const wordFeedback=createScoreFeedback({arcs:$('word-gauge-arcs'),needle:$('word-gauge-needle'),score:$('word-score'),announcement:$('word-score-announcement'),color:'#f8cb66',label:'مطابقة الكلمات'});
$('feedback-sound').checked=saved.feedbackSound!==false;
$('feedback-sound').onchange=()=>{
 saved.feedbackSound=$('feedback-sound').checked;
 if(!saved.feedbackSound)feedback.stopSound();
 persist();
};
$('own-audio').addEventListener('play',()=>{cancelAutoAdvance();stopStudyWord58();clearOriginalTrack();feedback.stopSound()});

const pct=v=>Number.isFinite(v)?Math.round(v*100)+'%':'—';
const current=()=>lessons[index];
const manualMode=l=>l?.reviewRevision===5?l.reviewV13?.mode==='manual'&&!l.localIPA:l?.reviewRevision===4&&l.reviewV11?.mode==='manual';
const invalidMode=l=>l?.reviewRevision===5?l.reviewV13?.mode==='archived':l?.reviewRevision===4&&l.reviewV11?.mode==='invalid';
const canRecordReference=l=>!!l&&!invalidMode(l)&&(!l.listeningOnly||l.asrOnly||manualMode(l))&&(!l.autoCard||[2,3,4,5].includes(l.reviewRevision));
const legacyAttempt=(l,row)=>isLegacyReference(l,row)||!!(l&&row&&(row.referenceBounds57?row.referenceBounds57.start!==l.start||row.referenceBounds57.end!==l.end:l.boundary57Original&&(l.start!==l.boundary57Original.start||l.end!==l.boundary57Original.end)));
const referenceTarget=attemptReferenceText;
const showIPA=l=>canRecordReference(l)&&!manualMode(l)&&!l.asrOnly&&!l.listeningOnly;
const showWords=l=>canRecordReference(l)&&!manualMode(l)&&!l.ipaOnly;
// Derive from existing stored counts, not from IPA or an invented score.
// Extra words remain visible in the transcript details, never counted as matches.
function wordRatio(v){
 const c=v?.comparison;
 return c&&Number.isInteger(c.matched)&&Number.isInteger(c.expectedWords)&&c.expectedWords>0&&c.matched>=0&&c.matched<=c.expectedWords?c.matched/c.expectedWords:null;
}
// V0.16 optional, device-local navigation. Preferences are independent of
// the attempt history and comparisons. Never auto-advance from stored results.
const ADVANCE_KEY='letz-drill-auto-advance-v16';
const ADVANCE_THRESHOLDS=[80,85,90,95,100],ADVANCE_DELAYS=[2,3,5,10];
let advancePrefs={enabled:true,threshold:80,delay:5};
try{
 const p=JSON.parse(localStorage.getItem(ADVANCE_KEY)||'null');
 if(p&&typeof p==='object')advancePrefs={enabled:p.enabled===true,threshold:ADVANCE_THRESHOLDS.includes(p.threshold)?p.threshold:80,delay:ADVANCE_DELAYS.includes(p.delay)?p.delay:5};
}catch{}
let advanceIntent=null,advanceTimer=null,advanceDeadline=0;
function showAdvancePrefs(){
 $('auto-advance-enabled').checked=advancePrefs.enabled;
 $('auto-advance-threshold').value=String(advancePrefs.threshold);
 $('auto-advance-delay').value=String(advancePrefs.delay);
 $('auto-advance-threshold').disabled=!advancePrefs.enabled;
 $('auto-advance-delay').disabled=!advancePrefs.enabled;
 $('auto-advance-summary').textContent=advancePrefs.enabled?'الانتقال التلقائي: '+advancePrefs.threshold+'% · '+advancePrefs.delay+' ث':'الانتقال التلقائي: متوقف';
}
function cancelAutoAdvance(){
 if(advanceTimer!==null)clearTimeout(advanceTimer);
 advanceTimer=null;advanceDeadline=0;advanceIntent=null;
 $('auto-advance-banner').hidden=true;$('auto-advance-countdown').textContent='';
}
function changeAdvancePrefs(){
 cancelAutoAdvance();
 const t=Number($('auto-advance-threshold').value),d=Number($('auto-advance-delay').value);
 advancePrefs={enabled:$('auto-advance-enabled').checked,threshold:ADVANCE_THRESHOLDS.includes(t)?t:80,delay:ADVANCE_DELAYS.includes(d)?d:5};
 showAdvancePrefs();
 try{localStorage.setItem(ADVANCE_KEY,JSON.stringify(advancePrefs));$('auto-advance-storage').hidden=true}
 catch{$('auto-advance-storage').hidden=false}
}
$('auto-advance-enabled').onchange=changeAdvancePrefs;
$('auto-advance-threshold').onchange=changeAdvancePrefs;
$('auto-advance-delay').onchange=changeAdvancePrefs;
$('auto-advance-cancel').onclick=cancelAutoAdvance;
$('study58-comfort').onclick=()=>{$('auto-advance-enabled').checked=true;$('auto-advance-threshold').value='80';$('auto-advance-delay').value='5';changeAdvancePrefs()};
showAdvancePrefs();
function beginAutoAdvance(l,id=null){
 cancelAutoAdvance();
 if(!advancePrefs.enabled||document.hidden||$('practice').hidden||!l||index>=lessons.length-1||!showWords(l))return;
 advanceIntent={lessonId:l.id,reference:comparisonIdentity(l),attemptId:id};
}
function bindAdvanceAttempt(l,row){
 if(advanceIntent?.lessonId===l.id&&advanceIntent.reference===comparisonIdentity(l)&&advanceIntent.attemptId===null)advanceIntent.attemptId=row.id;
}
function validAdvanceIntent(intent){
 const l=current();
 return !!(intent&&advanceIntent===intent&&advancePrefs.enabled&&!document.hidden&&!$('practice').hidden&&l&&intent.lessonId===l.id&&intent.reference===comparisonIdentity(l)&&index<lessons.length-1&&intent.attemptId&&intent.attemptId===shownAttempt&&(saved.history[l.id]||[]).at(-1)?.id===intent.attemptId&&!busy&&!recording&&!starting&&!preparing&&!asrSwitching&&!asrLoading);
}
function considerAutoAdvance(l,row,verification,stored){
 const intent=advanceIntent;
 // A background job from a different attempt may finish while another is
 // being recorded. It must not clear, schedule or consume the newer intent.
 if(!intent||!row?.id||intent.attemptId!==row.id||intent.lessonId!==l?.id)return;
 const ratio=wordRatio(verification),c=verification?.comparison;
 if(!stored||!validAdvanceIntent(intent)||legacyAttempt(l,row)||referenceTarget(l,row)!==l.text||!showWords(l)||ratio===null||!Array.isArray(c?.ops)||c.ops.some(op=>op.type==='extra')||Math.round(ratio*100)<advancePrefs.threshold){cancelAutoAdvance();return}
 const match=Math.round(ratio*100),model=modelName(verification.model);
 advanceDeadline=Date.now()+advancePrefs.delay*1000;
 $('auto-advance-banner').hidden=false;
 const tick=()=>{
  if(!validAdvanceIntent(intent)){cancelAutoAdvance();return}
  const remaining=Math.ceil((advanceDeadline-Date.now())/1000);
  if(remaining<=0){cancelAutoAdvance();select(index+1);return}
  $('auto-advance-countdown').textContent=isAdmin()?'✓ تحقق شرط مطابقة الكلمات: '+match+'% ('+model+') · التالية بعد '+remaining+' ث':'أحسنتِ! 🌷 البطاقة التالية بعد '+remaining+' ث';
  advanceTimer=setTimeout(tick,Math.min(1000,Math.max(1,advanceDeadline-Date.now())));
 };
 tick();
}
// Reviewing or manually interacting with the result cancels a pending advance.
// A pointer only cancels while reviewing, never when tapping to stop recording.
document.addEventListener?.('visibilitychange',()=>{if(document.hidden){cancelAutoAdvance();splitRefine68?.stop();splitApply67?.stop()}});
window.addEventListener?.('pagehide',cancelAutoAdvance);
document.addEventListener?.('pointerdown',event=>{if(event.target?.closest?.('#auto-advance-banner'))return;if(advanceIntent&&!busy&&!recording&&!starting&&!preparing)cancelAutoAdvance()},{passive:true});
document.addEventListener?.('wheel',()=>{if(advanceIntent&&!busy&&!recording&&!starting&&!preparing)cancelAutoAdvance()},{passive:true});
function configureGauges(l,result,verification,keepGauge){
 const ipa=showIPA(l),words=showWords(l),ratio=wordRatio(verification);
 $('gauge-grid').hidden=false;
 $('ipa-gauge-card').hidden=false;$('word-gauge-card').hidden=false;
 for(const id of ['ipa-feedback-toggle','ipa-gauge-note','best-ipa-stat','completeness-stat'])$(id).hidden=!ipa;
 for(const id of ['word-gauge-note','best-word-stat'])$(id).hidden=!words;
 $('ipa-gauge-count').textContent=ipa?(legacyAttempt(l,result)?'نتيجة سابقة — مرجع قديم':'تقييم صوتي تجريبي'):(invalidMode(l)?'مرجع غير صالح':l?.ipa?'IPA مقترح — يحتاج اختبارًا':'IPA يحتاج استكمالًا');
 $('no-gauge-note').hidden=ipa||words;
 $('no-gauge-note').textContent=invalidMode(l)?'مرجع غير صالح؛ لا يوجد تقييم آلي.':manualMode(l)?'تسجيل ومقارنة سمعية دون درجة.':'لا يتوفر تقييم آلي لهذه البطاقة.';
 if(!keepGauge||!ipa){if(ipa&&result)feedback.show(result.prob);else feedback.reset()}
 if(words&&ratio!==null)wordFeedback.show(ratio);else wordFeedback.reset();
 $('word-gauge-count').textContent=!words?'مطابقة الكلمات غير مفعّلة':ratio!==null?verification.comparison.matched+' من '+verification.comparison.expectedWords+' كلمة'+(legacyAttempt(l,result)?' · نتيجة سابقة':''):verification?.error?'التحقق غير مكتمل':verification?.status==='running'?'جاري التحقق…':verification?.status==='queued'||verification?.status==='saving'?'بانتظار التحقق…':'لا توجد نتيجة بعد';
 // Historical scores are retained and labeled if the current mode no longer offers them.
 const parts=[];
 if(result&&!ipa&&Number.isFinite(result.prob))parts.push('مؤشر IPA سابق: '+pct(result.prob));
 if(result&&!words&&ratio!==null)parts.push('مطابقة كلمات سابقة: '+pct(ratio));
 $('historic-score').hidden=!parts.length;
 $('historic-score').textContent=parts.length?parts.join(' · ')+' — نتيجة محفوظة من تدريب سابق وليست تقييمًا جديدًا.':'';
}
function recordUnavailable(l){return Boolean(!canRecordReference(l)||(!ready&&!manualMode(l)&&!([4,5].includes(l?.reviewRevision)&&l.asrOnly))||!restored||busy||starting||preparing||(!recording&&(asrLoading||asrSwitching||(!manualMode(l)&&full())||(![4,5].includes(l?.reviewRevision)&&l?.asrOnly&&!asrReady))))}

function setControls(){
  splitAudit65?.render();splitApply67?.render();splitRefine68?.render();
  const simple=!isAdmin();$('app-shell58').classList.toggle('learner58',simple);$('app-body58').classList.toggle('learner58-body',simple);
  $('engine-panel').dataset.ready58=ready?'yes':'no';$('asr-panel').dataset.ready58=asrReady?'yes':'no';$('asr-panel').dataset.pending58=jobs.size?'yes':'no';
  $('study58-variants').checked=saved.variantPolicy58!==false;
  for(const b of document.querySelectorAll('.study58-play'))b.disabled=busy||recording||starting||preparing;
  $('study58-retry').disabled=busy||recording||starting||preparing||!ready||asrSwitching||queueCount()>=QUEUE_LIMIT;
  review57Controls();
  $('open-backup63').disabled=!isAdmin()||busy||recording||starting||preparing||!restored;
  $('backup63-export').disabled=$('backup63-restore').disabled=!backupAvailable63();
  $('open-progress61').disabled=!isAdmin()||busy||recording||starting||preparing||!restored;
  $('progress64-learner-area').hidden=isAdmin()||!shareShow62;
  $('share-progress62').hidden=isAdmin()||!shareShow62;
  if(isAdmin()||!shareShow62)clearText64('learner');
  $('share-progress62').disabled=busy||recording||starting||preparing||!restored||transferBusy62;
  $('progress64-text-share').disabled=!isAdmin()||busy||recording||starting||preparing||!restored||transferBusy62||reportSource62==='imported';
  readiness59Controls();
  renderActivation59(current());
  const blocked=busy||recording||starting||preparing;
  $('ipa-acoustic-run').disabled=!isAdmin()||blocked||!ready||!restored||asrLoading||asrSwitching||!!activeJob||queueCount()>0;
  $('ipa-acoustic-stop').disabled=!acousticRunning||acousticStop;
  $('ipa-acoustic-export').disabled=acousticRunning||!acousticReport?.rows.length||!isAdmin();
  $('ipa-diagnostic-run').disabled=!isAdmin()||blocked||!ready||!restored||!asrReady||asrLoading||asrSwitching||!!activeJob||queueCount()>0;
  $('ipa-diagnostic-stop').disabled=!diagnosticRunning||diagnosticStop;
  $('ipa-diagnostic-export').disabled=diagnosticRunning||!diagnosticReport?.rows.length||!isAdmin();
  renderBoundaryChoice();
  $('ipa-audit-export').disabled=blocked||!isAdmin()||!ipaPriorityReport;
  setListeningControls();
  $('ipa-probe-run').disabled=!isAdmin()||blocked||!ready||!restored||!asrReady||asrLoading||asrSwitching||!!activeJob||queueCount()>0||!ipaPriorityReport||!listeningQueue.length;
  $('ipa-probe-stop').disabled=!priorityProbeRunning||priorityProbeStop;
  $('ipa-boundary52-run').disabled=asrModel!=='base'||!isAdmin()||blocked||!ready||!restored||!asrReady||asrLoading||asrSwitching||!!activeJob||queueCount()>0||!ipaPriorityReport;
  $('ipa-boundary52-stop').disabled=!boundary52Running||boundary52Stop;
  $('ipa-boundary52-listen-stop').disabled=blocked||!isAdmin();
  $('track56-run').disabled=!['base','small'].includes(asrModel)||!isAdmin()||blocked||!ready||!restored||!asrReady||asrLoading||asrSwitching||!!activeJob||queueCount()>0||!ipaPriorityReport;
  const model56=track56Models[asrModel];
  $('track56-run').textContent=!['base','small'].includes(asrModel)?'اختر Base أو Small':(model56?.stopped?'استأنف':model56?.errors?'أعد النوافذ المتعذرة':model56?'أعد اختبار':'ابدأ اختبار')+' '+modelName(asrModel)+' للحالات الثماني';
  $('track56-stop').disabled=!track56Running||track56Stop;
  $('track56-review-open').disabled=!isAdmin()||blocked||!restored||!ipaPriorityReport;
  const review56Blocked=!isAdmin()||blocked||!restored||!track56Queue.length;
  for(const id of ['track56-review-play-original','track56-review-play-proposed','track56-review-v55','track56-review-judgment','track56-review-note','track56-review-save','track56-review-clear'])$(id).disabled=review56Blocked;
  $('track56-review-mode').disabled=!isAdmin()||blocked||!track56Plan;
  $('track56-review-prev').disabled=review56Blocked||track56Cursor===0;
  $('track56-review-next').disabled=review56Blocked||track56Cursor>=track56Queue.length-1;
  $('track56-listen-stop').disabled=blocked||!isAdmin();
  $('track55-run').disabled=asrModel!=='base'||!isAdmin()||blocked||!ready||!restored||!asrReady||asrLoading||asrSwitching||!!activeJob||queueCount()>0||!ipaPriorityReport;
  $('track55-run').textContent=track55Report?.stopped?'استأنف تدقيق الحدود المحلية':track55Report?'أعد تدقيق الحدود المحلية':'ابدأ تدقيق الحدود المحلية (Base)';
  $('track55-stop').disabled=!track55Running||track55Stop;
  $('track55-review-open').disabled=!isAdmin()||blocked||!restored||!ipaPriorityReport;
  const review55Blocked=!isAdmin()||blocked||!restored||!track55Queue.length;
  for(const id of ['track55-review-play-original','track55-review-play-proposed','track55-review-v54','track55-review-judgment','track55-review-note','track55-review-save','track55-review-clear'])$(id).disabled=review55Blocked;
  $('track55-review-prev').disabled=review55Blocked||track55Cursor===0;
  $('track55-review-next').disabled=review55Blocked||track55Cursor>=track55Queue.length-1;
  $('track55-listen-stop').disabled=blocked||!isAdmin();
  $('track54-run').disabled=asrModel!=='base'||!isAdmin()||blocked||!ready||!restored||!asrReady||asrLoading||asrSwitching||!!activeJob||queueCount()>0||!ipaPriorityReport;
  $('track54-run').textContent=track54Report?.stopped?'استأنف المحاذاة الذكية':track54Report?'أعد المحاذاة الذكية':'ابدأ المحاذاة الذكية للتسجيلات الثلاثة (Base)';
  $('track54-stop').disabled=!track54Running||track54Stop;
  $('track54-listen-stop').disabled=blocked||!isAdmin();
  $('track53-run').disabled=asrModel!=='base'||!isAdmin()||blocked||!ready||!restored||!asrReady||asrLoading||asrSwitching||!!activeJob||queueCount()>0||!ipaPriorityReport;
  $('track53-run').textContent=track53Report?.stopped?'استأنف تدقيق التسجيلات الثلاثة':track53Report?'أعد تدقيق التسجيلات الثلاثة':'ابدأ تدقيق التسجيلات الثلاثة (Base)';
  $('track53-stop').disabled=!track53Running||track53Stop;
  $('track53-listen-stop').disabled=blocked||!isAdmin();

  $('k2-import').disabled=!isAdmin()||blocked||!restored||asrLoading||loading||asrSwitching||!!activeJob||queueCount()>0;
  for(const id of ['k3-archive','k3-import','k3-refresh','k4-archive','k4-import','k4-refresh','k5-archive','k5-import','k5-refresh','k6-archive','k6-import','k6-refresh','k7-archive','k7-import','k7-refresh','k8-archive','k8-import','k8-refresh','k9-archive','k9-import','k9-refresh','k10-archive','k10-import','k10-refresh','k11-archive','k11-import','k11-refresh','k12-archive','k12-import','k12-refresh','k13-archive','k13-import','k13-refresh','k14-archive','k14-import','k14-refresh','k15-archive','k15-import','k15-refresh','k16-archive','k16-import','k16-refresh','k17-archive','k17-import','k17-refresh','k18-archive','k18-import','k18-refresh','k19-archive','k19-import','k19-refresh','k20-archive','k20-import','k20-refresh','k21-archive','k21-import','k21-refresh','k22-archive','k22-import','k22-refresh','k23-archive','k23-import','k23-refresh','k24-archive','k24-import','k24-refresh'])$(id).disabled=$('k2-import').disabled||k3Checking||k4Checking||k5Checking||k6Checking||k7Checking||k8Checking||k9Checking||k10Checking||k11Checking||k12Checking||k13Checking||k14Checking||k15Checking||k16Checking||k17Checking||k18Checking||k19Checking||k20Checking||k21Checking||k22Checking||k23Checking||k24Checking;
  const comparisonBlocked=blocked||!ready||!restored||!asrReady||asrLoading||asrSwitching||!!activeJob||queueCount()>0||!showWords(current());
  $('original-track').disabled=!isAdmin()||blocked||!restored;
  $('compare-reference').disabled=!isAdmin()||comparisonBlocked||!!(current()?.privateBook&&!current()?.autoCard);
  $('compare-own').disabled=!isAdmin()||comparisonBlocked||!ownComparisonAvailable();
  const prior=alternateReference();
  $('recheck-other').disabled=comparisonBlocked||!prior;
  $('recheck-other').textContent=prior?'تحقق من التسجيل نفسه باستخدام '+modelName(alternateModel(prior)):'تحقق بالمحرك الآخر';
  $('record').disabled=recordUnavailable(current());
  $('record').dataset.state60=recording?'recording':starting||preparing?'preparing':'idle';
  $('record').textContent=starting||preparing?'⏳ تهيئة…':recording?'⏹ أوقفي التسجيل':invalidMode(current())?'مرجع غير صالح':'🎙 سجّلي';
  $('native-test').disabled=!isAdmin()||blocked||!ready||!restored||!current()?.autoCard||invalidMode(current())||!asrReady||asrLoading||asrSwitching||!!activeJob||queueCount()>0;
  $('load-asr').disabled=blocked||!ready||asrLoading||asrSwitching||!!activeJob;
  $('asr-model').disabled=!isAdmin()||blocked||!ready||asrLoading||asrSwitching||!!activeJob;
  $('prev').disabled=blocked||index===0||!lessons.length;
  $('next').disabled=blocked||index===lessons.length-1||!lessons.length;
  $('listen').disabled=blocked||!lessons.length||invalidMode(current());
  $('run-test').disabled=!isAdmin()||!!current()?.privateBook||blocked||!ready||!restored||asrLoading||asrSwitching||!!activeJob||queueCount()>0||lessons.length<2;
  for(const b of document.querySelectorAll('.list-item'))b.disabled=blocked;
  for(const b of document.querySelectorAll('nav button'))b.disabled=blocked;
  for(const b of document.querySelectorAll('.retry-job'))b.disabled=blocked||!ready||asrSwitching||queueCount()>=QUEUE_LIMIT;
  for(const b of document.querySelectorAll('.discard-job'))b.disabled=blocked||!isAdmin();
  for(const b of document.querySelectorAll('.view-job'))b.disabled=blocked;
  $('retry-current').disabled=blocked||!ready||asrSwitching||queueCount()>=QUEUE_LIMIT;
  const count=queueCount();
  $('queue-status').textContent=jobs.size>=CLIP_LIMIT?'بلغت قائمة التسجيلات المعلقة الحد الآمن؛ أعد التحقق أو احذف تسجيلًا معلقًا قبل تسجيل جديد.':count>=QUEUE_LIMIT?'يوجد تسجيلان في دور التحقق. يمكنك متابعة الاستماع والتنقل الآن؛ انتظر قبل تسجيل جديد.':count>0?'التحقق مستمر في الخلفية. يمكنك متابعة التدريب.':jobs.size?'توجد تسجيلات محفوظة لإعادة التحقق.':'';
}
function clearRef(){stopStudyWord58();clearPriorityAudio();clearBoundaryPlayback();playToken++;const playback=directPlayback;directPlayback=null;playback?.stop();referenceAudio.pause();referenceAudio.onended=null;referenceAudio.ontimeupdate=null;$('listen').textContent='🔊 استمع'}
document.addEventListener?.('visibilitychange',()=>{if(document.hidden&&(studyWordAudio58||studyVoice58||directPlayback?.active||boundaryPlayback||boundaryPending||priorityAudio||priorityPending))clearRef()});
function clearOwn(){if(ownURL){$('own-audio').pause();$('own-audio').removeAttribute('src');$('own-audio').load();URL.revokeObjectURL(ownURL);ownURL=null}$('own-audio').hidden=true}
function scrollToElement(id){
 const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
 $(id).scrollIntoView({block:'start',behavior:reduced?'auto':'smooth'});
}
function scrollToSentence(){scrollToElement('sentence')}
function showTab(name){splitApply67?.stop();splitRefine68?.stop();if(['test','progress61','backup63','split65'].includes(name)&&!isAdmin())return;if(busy||recording||starting||preparing)return;cancelAutoAdvance();feedback.stopSound();clearRef();clearOriginalTrack();bookModule?.pause();if(name==='book'&&isAdmin()){void refreshK3Archive();void refreshK4Archive();void refreshK5Archive();void refreshK6Archive();void refreshK7Archive();void refreshK8Archive();void refreshK9Archive();void refreshK10Archive();void refreshK11Archive();void refreshK12Archive();void refreshK13Archive();void refreshK14Archive();void refreshK15Archive();void refreshK16Archive();void refreshK17Archive();void refreshK18Archive();void refreshK19Archive();void refreshK20Archive();void refreshK21Archive();void refreshK22Archive();void refreshK23Archive();void refreshK24Archive();}if(name==='book'&&!bookModule&&!bookLoading){bookLoading=true;import('./book-study.mjs?v=13').then(m=>m.setupBook(bookCallbacks)).then(v=>{bookModule=v}).catch(e=>{$('book-status').textContent='تعذر تحميل الدرس: '+e.message}).finally(()=>{bookLoading=false})}for(const t of document.querySelectorAll('.tab'))t.hidden=t.id!==name;for(const b of document.querySelectorAll('nav button'))b.classList.toggle('selected',b.dataset.tab===name);if(name==='progress61')renderProgress61();window.scrollTo(0,0)}
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>showTab(b.dataset.tab));
// Only current-card comparisons of the same attempt and exact reference
// qualify. Native comparisons and comparisons of earlier attempts never color
// the current learner recording.
function comparedSignals(l,row){
 if(!l||!row?.id||row.id!==shownAttempt||legacyAttempt(l,row)||referenceTarget(l,row)!==l.text||!showWords(l))return new Map();
 const own=comparisons[l.id]?.own;
 if(!own||own.attemptId!==row.id||own.reference!==comparisonIdentity(l)||!Array.isArray(own.results))return new Map();
 const base=own.results.find(v=>v?.model==='base'&&v.comparison&&!v.error);
 const small=own.results.find(v=>v?.model==='small'&&v.comparison&&!v.error);
 if(!base||!small)return new Map();
 return dualSignals(l.text,showIPA(l)?row.words:[],base.comparison,small.comparison);
}
function renderLanguageAnalysis(expected,verification,parent){
 parent.replaceChildren();if(!verification?.comparison||typeof verification.text!=='string'||!expected){parent.hidden=true;return}
 const original=verification.comparison,old=original.comparisonVersion!==SMART_VERSION;
 const c=old?compareSmart(expected,verification.text):original;
 const hints=languageHints(expected,verification.text,c);
 parent.hidden=old&&hints.length===0;
 if(parent.hidden)return;
 const title=document.createElement('strong');title.textContent='المعالج اللغوي المحلي — المعجم والتركيب والمنطق';parent.append(title);
 const p=document.createElement('p');p.className='note';const ratio=x=>x?.expectedWords>0?Math.round(x.matched/x.expectedWords*100)+'%':'—';
 p.textContent=old?'قراءة إرشادية للنص المحفوظ: '+ratio(c)+' (النتيجة الأصلية: '+ratio(original)+'). لم تُعدّل النتيجة أو المحاولة.':'المطابقة بعد قواعد التكافؤ: '+ratio(c)+' · المطابقة الحرفية: '+ratio(c.strict)+' — ليست درجة نطق.';
 parent.append(p);
 for(const h of hints){const line=document.createElement('p');line.className='note';line.textContent=h.kind+': '+h.text;parent.append(line)}
}
function opDescription(op){
 return op.type==='match'?(op.equivalence?'✓ مكافئ كتابيًا: '+op.recognized:'✓ مطابق'):op.type==='missing'?'لم يتعرف عليها':op.recognized||'غير مطابق';
}
function displayResult(result,verification=null,keepGauge=false){
  const lex=$('lex-result');lex.hidden=!result||result.manualOnly===true||result.ipaOnly===true;
  const old=legacyAttempt(current(),result);$('attempt-reference').hidden=!old;$('attempt-reference').textContent=old?'محاولة محفوظة من مرجع سابق؛ لم تُعد حسابها ولا تقارن درجتها بالمرجع الجديد.':'';
  $('lex-status').textContent=verification?.status==='running'?'جاري التحقق من الكلمات… يمكنك مواصلة التدريب.':verification?.status==='queued'?'التسجيل في دور التحقق من الكلمات.':verification?.status==='saving'?'جاري حفظ التسجيل للتحقق…':verification?.error?'لم يكتمل التحقق الثاني: '+verification.error:verification?.comparison?(verification.comparison.exact?'التعرف يطابق جميع الكلمات.':('اختلاف في التعرف: '+verification.comparison.matched+' من '+verification.comparison.expectedWords+' كلمات مطابقة، راجع التسجيل.')):'لم يُجرَ التحقق المستقل من الكلمات.';
  $('lex-meta').textContent=verification?.model?('LuxASR '+modelName(verification.model)+(Number.isFinite(verification.elapsedMs)?' · '+Math.round(verification.elapsedMs/1000)+' ثانية':'')):'';
  const retry=jobs.get(shownAttempt);
  $('retry-current').hidden=!(retry&&retry.row.lexical?.status==='failed');

  $('transcript').textContent=verification?.text||'';
  renderLanguageAnalysis(result&&current()?referenceTarget(current(),result):'',verification,$('smart-analysis'));
  const lv=$('lex-words');lv.replaceChildren();
  const dual=comparedSignals(current(),result);
  const joint=result&&current()?jointSignals(referenceTarget(current(),result),result.words,verification?.comparison):new Map();
  const warning=!old&&result&&!verification?.error&&showIPA(current())&&showWords(current())?disagreementText(disagreement(result.prob,verification?.comparison,result.completeness,joint)):'';
  const eligible=!old&&result&&!verification?.error&&showIPA(current())&&showWords(current())&&Number.isFinite(result.prob)&&wordRatio(verification)!==null;
  const diagnosis=eligible?triageText(triage({ipa:result.prob,comparison:verification.comparison,completeness:result.completeness,joint,dual})):''; 
  $('ipa-disagreement-note').hidden=!warning&&!diagnosis;$('ipa-disagreement-note').textContent=[warning,diagnosis].filter(Boolean).join(' · ');
  const usingDual=dual.size>0;
  $('joint-legend').hidden=!usingDual&&!joint.size;
  $('joint-legend-single').hidden=usingDual;
  $('joint-legend-dual').hidden=!usingDual;
  $('joint-comparison-note').hidden=!usingDual;
  $('joint-comparison-note').textContent=usingDual?'الألوان التالية تقرأ مقارنة Base وSmall المحفوظة للتسجيل نفسه مع IPA حيث يتوفر. النص والعداد أعلاه من التحقق الأصلي ولم يتغيرا.':'';
  if(usingDual){
    for(const evidence of dual.values()){
      const badge=document.createElement('span');badge.className='lex-word joint-'+evidence.signal;
      const b=evidence.base.type==='match',sm=evidence.small.type==='match';
      badge.textContent=(b&&sm?'✓ ':'')+evidence.expected+' · Base '+(b?'✓':'✗')+' / Small '+(sm?'✓':'✗');
      badge.title=evidence.label;badge.setAttribute('aria-label',badge.textContent+' — '+evidence.label);lv.append(badge);
    }
    // Extras are listed with their exact hypotheses in the comparison panels;
    // preserve any extras from the primary transcript as explicitly labeled.
    for(const op of verification?.comparison?.ops||[])if(op.type==='extra'){
      const badge=document.createElement('span');badge.className='lex-word different';badge.textContent='+'+op.recognized+' ('+modelName(verification.model)+' الأصلي)';lv.append(badge);
    }
  }else for(const op of verification?.comparison?.ops||[]){
    const badge=document.createElement('span');badge.className='lex-word'+(op.type==='match'?'':' different');
    badge.textContent=op.type==='match'?'✓ '+op.expected+(op.equivalence?' ≡ '+op.recognized:''):op.type==='substitution'?op.expected+' → '+op.recognized:op.type==='missing'?op.expected+' (غير متعرّف عليها)':'+'+op.recognized;
    if(op.type!=='extra'&&joint.has(op.index)){const signal=joint.get(op.index);badge.className='lex-word joint-'+signal;badge.title=signals[signal].label;badge.setAttribute('aria-label',badge.textContent+' — '+signals[signal].label)}
    lv.append(badge);
  }
  configureGauges(current(),result,verification,keepGauge);
  renderStudyResult58(current(),result,verification,old);
  renderComparisons();
  $('completeness').textContent=result?pct(result.completeness):'—';
  const w=$('words');w.replaceChildren();
  for(const [wordIndex,word] of (result?.words||[]).entries()){
    const row=document.createElement('div');row.className='word';
    const label=document.createElement('strong');label.textContent=word.text;
    const mark=document.createElement('b');mark.textContent=pct(word.prob);
    const phones=document.createElement('div');phones.className='phones';
    for(const ph of word.phones||[]){const pill=document.createElement('span');pill.className='phone';pill.textContent=(ph.ipa??'')+' '+pct(ph.prob);phones.append(pill)}
    row.append(label,mark,phones);
    const evidence=usingDual?dual.get(wordIndex):null;
    // If IPA words cannot be aligned, lexical comparisons are shown above only.
    // Never assign a lexical signal to a mismatched phonetic word index.
    if(evidence?.hasIPA||!usingDual&&joint.has(wordIndex)){
      const signal=evidence?.signal||joint.get(wordIndex);row.className+=' joint-row-'+signal;
      const note=document.createElement('p');note.className='joint-note joint-'+signal;note.dir='rtl';note.textContent=evidence?.label||signals[signal].label;row.append(note);
      if(evidence){const detail=document.createElement('p');detail.className='asr-note';detail.dir='rtl';detail.textContent='Base: '+opDescription(evidence.base)+' · Small: '+opDescription(evidence.small);row.append(detail)}
    }
    const ref=old||current()?.reviewV13?.referenceChanged?null:current()?.audit?.native?.words?.[wordIndex];if(Number.isFinite(ref)){const native=document.createElement('p');native.className='asr-note';native.dir='rtl';native.textContent='مؤشر الكلمة نفسها في الصوت الأصلي: '+pct(ref)+' — للمقارنة فقط';row.append(native)}
    const diff=verification?.comparison?.ops.find(op=>op.index===wordIndex&&['substitution','missing'].includes(op.type));
    if(diff&&!usingDual){const msg=document.createElement('p');msg.className='asr-note';msg.dir='rtl';msg.textContent=diff.type==='substitution'?'التعرّف الآلي سمع: '+diff.recognized:'التعرّف الآلي لم يجد هذه الكلمة';row.append(msg)}
    w.append(row);
  }
}
function stats(){
 const l=current();if(!l)return;
 const h=saved.history[l.id]||[],valid=h.filter(x=>!legacyAttempt(l,x));
 $('attempt-count').textContent=h.length;
 const scored=valid.map(x=>x.prob).filter(Number.isFinite),matched=valid.map(x=>wordRatio(x.lexical)).filter(Number.isFinite);
 $('best').textContent=scored.length?pct(Math.max(...scored)):'—';
 $('best-word').textContent=matched.length?pct(Math.max(...matched)):'—';
}
function messageFor(row){
 const v=row?.lexical;
 if(!isAdmin()&&row){
  if(v?.error)return 'المحاولة محفوظة. يمكنك إعادة التحقق.';
  if(row.manualOnly||row.ipaOnly||v?.comparison)return '';
  return 'المحاولة محفوظة. جارٍ التحقق…';
 }
 if(row?.ipaOnly)return 'انتهى اختبار IPA التجريبي؛ مطابقة الكلمات غير مفعّلة لهذه البطاقة. نتائج المحاولات محفوظة.';
 if(row?.manualOnly)return 'محاولة مقارنة سمعية محفوظة؛ لا توجد درجة آلية. يمكنك الاستماع إلى تسجيلك قبل الانتقال إلى بطاقة أخرى.';
 if(row?.asrOnly)return v?.comparison?'انتهى التحقق من الكلمات فقط؛ لا توجد درجة IPA.':v?.error?'لم يكتمل التحقق من الكلمات؛ يمكن إعادة المحاولة.':'التحقق من الكلمات فقط؛ لا تُحسب درجة IPA.';
 return !row?'':v?.status==='saving'?'تم تقييم النطق؛ جاري حفظ التسجيل.':v?.status==='running'?'تم تقييم النطق. التحقق من الكلمات جارٍ في الخلفية.':v?.status==='queued'?'تم تقييم النطق. التسجيل ينتظر دور التحقق.':v?.comparison?'انتهى التقييم بالمحركين. راجع النطق والنص الذي تعرّف عليه LuxASR.':v?.error?'تم حفظ مؤشر النطق؛ التحقق الثاني غير مكتمل.':'تم حفظ مؤشر النطق.';
}
function refreshShown(row){
 if(row.id&&shownAttempt===row.id&&!recording&&!starting&&!preparing){
  displayResult(row,row.lexical,true);$('record-status').textContent=messageFor(row);
 }
}
function refreshJobs(){
 $('queue-details').hidden=!jobs.size;
 $('queue-summary').textContent='التسجيلات المعلقة ('+jobs.size+')';
 const list=$('queue-list');list.replaceChildren();
 for(const [id,j] of jobs){
  const l=lessons.find(x=>x.id===j.lessonId);
  const el=document.createElement('div');el.className='queue-job';
  const title=document.createElement('p');title.dir='ltr';title.textContent=l?.text||j.target;
  const state=document.createElement('p');state.className='muted note';
  const v=j.row.lexical;
  state.textContent=(v?.status==='running'?'جاري التحقق':v?.status==='queued'?'في قائمة الانتظار':v?.status==='saving'?'جاري الحفظ':'التحقق غير مكتمل')+(j.row.retrySessionOnly?' · محفوظ لهذه الجلسة فقط':'')+' · '+(j.row.asrOnly?'كلمات فقط':pct(j.row.prob));
  const buttons=document.createElement('div');buttons.className='queue-job-actions';
  const view=document.createElement('button');view.className='view-job';view.textContent='عرض المحاولة';view.onclick=()=>viewJob(id);if(l)buttons.append(view);else state.textContent+=' · بطاقة مؤرشفة';
  if(v?.status==='failed'){
   const retry=document.createElement('button');retry.className='retry-job';retry.textContent='إعادة التحقق';retry.onclick=()=>retryJob(id);buttons.append(retry);
   const discard=document.createElement('button');discard.className='discard-job';discard.textContent='حذف التسجيل المعلق';discard.onclick=()=>discardJob(id);buttons.append(discard);
  }
  el.append(title,state,buttons);list.append(el);
 }
 setControls();
}
function updateJob(j,lexical){
 j.row.lexical=lexical;persist();refreshShown(j.row);if(current()?.id===j.lessonId)stats();refreshJobs();
}
function showStoredAttempt(row,loadAudio=true){
 const token=++viewGeneration;
 shownAttempt=row?.id||null;
 displayResult(row||null,row?.lexical);$('record-status').textContent=messageFor(row);
 if(row?.id&&loadAudio&&jobs.has(row.id))void clips.get(row.id).then(samples=>{
  if(token!==viewGeneration||shownAttempt!==row.id||recording||starting||!samples)return;
  clearOwn();ownURL=URL.createObjectURL(wavBlob(samples));$('own-audio').src=ownURL;$('own-audio').hidden=false;
 });
}
function viewJob(id){
 if(busy||recording||starting||preparing)return;
 const j=jobs.get(id);if(!j)return;
 const i=lessons.findIndex(x=>x.id===j.lessonId);if(i<0)return;
 index=i;render();showTab('practice');clearOwn();showStoredAttempt(j.row);
 scrollToElement('result-panel');
}
async function discardJob(id){
 if(!isAdmin())return;
 const j=jobs.get(id);if(!j||j.row.lexical?.status!=='failed'||busy||recording||starting||preparing)return;
 if(!window.confirm('حذف التسجيل الصوتي المعلق فقط؟ سيبقى مؤشر النطق والنتيجة السابقة محفوظين، ولن يمكن إعادة التحقق من هذا التسجيل.'))return;
 if(!isAdmin())return;
 updateJob(j,{status:'discarded',error:'تم حذف التسجيل المعلق بطلب المستخدم.'});
 jobs.delete(id);delete j.row.retrySessionOnly;persist();await clips.remove(id);
 refreshJobs();refreshShown(j.row);
}
function retryJob(id){
 const j=jobs.get(id);
 if(!j||!ready||j.row.lexical?.status!=='failed'||queueCount()>=QUEUE_LIMIT||busy||recording||starting||preparing||asrSwitching)return;
 cancelAutoAdvance();updateJob(j,{status:'queued'});
 if(!asrReady&&!asrLoading)void initASR(asrModel,true);
 else void pump();
}
$('retry-current').onclick=()=>retryJob(shownAttempt);
async function restoreJobs(){
 const keys=await clips.keys();
 const known=new Set();
 for(const l of [...lessons,...splitParents67,...(saved.bookArchived||[]).filter(c=>!lessons.some(x=>x.id===c.id))]){
  for(const row of saved.history[l.id]||[]){
   if(!row?.id)continue;
   known.add(row.id);
   const st=row.lexical?.status;
   if(st==='done'||st==='discarded'||row.lexical?.comparison){if(keys.has(row.id))void clips.remove(row.id);continue}
   if(!['saving','queued','running','failed'].includes(st))continue;
   if(keys.has(row.id)){
    delete row.retrySessionOnly;
    if(st!=='failed')row.lexical=saved.asrPaused?{status:'failed',error:'توقف المحرك قبل إكمال التحقق؛ أعد المحاولة.'}:{status:'queued'};
    jobs.set(row.id,{row,lessonId:l.id,target:referenceTarget(l,row)});
   }else{
    row.lexical={status:'failed',error:'لم يعد التسجيل الصوتي المؤقت متاحًا؛ مؤشر النطق محفوظ.'};
    delete row.retrySessionOnly;
   }
  }
 }
 // Remove orphans only in this app's dedicated audio store.
 for(const rows of Object.values(saved.history))for(const row of rows||[])if(row?.id)known.add(row.id);
 for(const id of keys)if(!known.has(id))void clips.remove(id);
 // A recovered backlog must not start more than two queued attempts automatically.
 let queued=0;
 for(const j of jobs.values())if(j.row.lexical?.status==='queued'&&++queued>QUEUE_LIMIT)j.row.lexical={status:'failed',error:'استؤنف التطبيق؛ أعد التحقق من التسجيل المحفوظ.'};
 restored=true;persist();refreshJobs();
}
async function pump(){
 if(!restored||activeJob||!asrReady||asrLoading||asrSwitching||busy||recording||starting||preparing)return;
 const j=[...jobs.values()].find(x=>x.row.lexical?.status==='queued');
 if(!j)return;
 activeJob=j;updateJob(j,{status:'running',model:asrModel});
 let advanceStored=false;
 try{
  const samples=await clips.get(j.row.id);
  if(!samples){jobs.delete(j.row.id);delete j.row.retrySessionOnly;updateJob(j,{status:'failed',error:'التسجيل المؤقت غير متاح؛ مؤشر النطق محفوظ.'});return}
  const verification=await verify(samples,j.target);
  if(verification.comparison){
   // Commit verified text first; delete audio only when successful.
   updateJob(j,{status:'done',...verification});jobs.delete(j.row.id);delete j.row.retrySessionOnly;advanceStored=persist();
   await clips.remove(j.row.id);
  }else updateJob(j,{status:'failed',...verification});
 }catch(e){updateJob(j,{status:'failed',error:String(e.message||e)})}
 finally{activeJob=null;refreshShown(j.row);refreshJobs();considerAutoAdvance(lessons.find(l=>l.id===j.lessonId),j.row,j.row.lexical,advanceStored&&j.row.lexical?.status==='done');void pump()}
}
function clearBlob(){if(refBlobURL){URL.revokeObjectURL(refBlobURL);refBlobURL=null}}
// V0.43: lexical review is a read-only overlay.  Never write a card, target or history entry.
let ipaReviewCache=null,ipaReviewReport=null,ipaReviewCursor=-1,ipaPriorityReport=null;
function getIPAAuditor(legacy=false){
 if(!autoLex)return null;
 const inputs=[autoLex,pilotLessons,saved.bookAuto,saved.chapterCards,saved.bookLessons];
 if(!ipaReviewCache||inputs.some((x,i)=>x!==ipaReviewCache.inputs[i])){
  const baseline=createIPAAuditor(autoLex,pilotLessons,[...(saved.bookAuto||[]),...(saved.chapterCards||[]),...(saved.bookLessons||[])]);
  ipaReviewCache={inputs,baseline,auditor:upgradeIPAAuditor(baseline,autoLex)};
  ipaReviewReport=null;ipaReviewCursor=-1;ipaPriorityReport=null;resetListeningQueue();$('ipa-audit-export').disabled=true;$('ipa-priority-status').textContent='';$('ipa-v48-status').textContent='';$('ipa-v49-status').textContent='';$('ipa-v50-status').textContent='';$('ipa-v51-status').textContent='';$('ipa-v52-status').textContent='';$('ipa-v53-status').textContent='';
  $('ipa-audit-next').disabled=true;$('ipa-audit-status').textContent='أعد الفحص بعد تحديث البطاقات.';$('ipa-audit-terms').hidden=true;
 }
 return legacy?ipaReviewCache.baseline:ipaReviewCache.auditor;
}
function reviewLine(w){
 let t=w.word+' — '+(w.ipa&&w.values.length>1?w.ipa+' (بدائل: '+w.values.filter(x=>x!==w.ipa).join(' / ')+')':w.values.length?w.values.join(' / '):'؟')+' · '+auditLabel(w.status);
 if(w.reason)t+=' · '+w.reason;
 if(w.v51?.evidence)t+=' · اختبار الموضع V0.50: '+w.v51.evidence.tested.map(p=>p.ipa+' '+pct(p.focus)).join(' / ')+' (دليل تجريبي)';
 return t;
}
// V0.44: compare original reference audio against two different real utterances.
// No microphone, score activation, uploads, edits, or new learner attempts.
$('ipa-acoustic-run').onclick=async()=>{
 if(!isAdmin()||busy||recording||starting||preparing||!ready||!restored||asrLoading||asrSwitching||activeJob||queueCount()>0)return;
 const ticket=adminTicket(),out=$('ipa-acoustic-status'),list=$('ipa-acoustic-rows');
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();$('own-audio').pause();
 acousticRunning=true;acousticStop=false;acousticReport=null;busy=true;list.replaceChildren();out.textContent='جارٍ اختيار العينة…';setControls();
 try{
  if(!autoLex)autoLex=await loadLexicon();requireAdmin(ticket);
  const sample=prepareAcousticSample(lessons,{auditor:getIPAAuditor(true),makeTarget:(text,ipa)=>makeBookTarget(text,ipa,pilotLessons,autoLex?.phones||{}),invalid:invalidMode});
  if(!sample.length)throw Error('لا توجد بطاقات مناسبة في الأرشيف للاختبار.');
  const report=await screenAcousticSample(sample,{
   getAudio:comparisonReference,score,passes:passesLocalScreen,stop:()=>acousticStop||adminTicket()!==ticket,
   onStep:(rows,item,stage)=>{if(stage!=='done')out.textContent='اختبار '+(rows.length+1)+' من '+sample.length+' · '+item.level+' · '+(stage==='original'?'الصوت الأصلي':'صوت مختلف '+stage.slice(-1));}
  });
  acousticReport={kind:'letz-drill-ipa-acoustic-sample-v44',date:new Date().toISOString(),...report};
  out.textContent=(report.stopped?'توقف الاختبار. ':'انتهى الاختبار. ')+'عينة: '+report.planned+'؛ اكتمل: '+report.completed+'؛ اجتاز الفرز التجريبي: '+report.passed+'؛ لم يجتز: '+(report.completed-report.passed)+'؛ أخطاء/مقاطع ناقصة: '+report.errors+'. لا تفعيل تلقائي، ولا تعني النتيجة تحققًا سمعيًا بشريًا.';
  for(const row of report.rows){
   const b=document.createElement('div');b.className='note';const t=document.createElement('p');t.dir='auto';t.textContent=row.level+' · '+row.text;
   const q=document.createElement('p');q.textContent=row.error?'لم يكتمل: '+row.error:'الأصل: '+pct(row.native)+' · اكتمال: '+pct(row.completeness)+' · مختلفان: '+row.other.map(pct).join(' / ')+' · '+(row.passed?'اجتاز الفرز':'يحتاج مراجعة');
   b.append(t,q);list.append(b);
  }
 }catch(e){out.textContent='تعذر اختبار العينة: '+e.message}
 finally{acousticRunning=false;busy=false;setControls();void pump()}
};
$('ipa-acoustic-stop').onclick=()=>{if(acousticRunning){acousticStop=true;$('ipa-acoustic-stop').disabled=true;$('ipa-acoustic-status').textContent='سيتم التوقف بعد انتهاء التحليل الحالي…'}};
$('ipa-acoustic-export').onclick=()=>{
 if(!isAdmin()||acousticRunning||!acousticReport?.rows.length)return;
 const url=URL.createObjectURL(new Blob([JSON.stringify(acousticReport,null,2)],{type:'application/json'}));
 const a=document.createElement('a');a.href=url;a.download='Letz-Drill-IPA-Acoustic-Sample-V044.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),5000);
};
// V0.45: diagnostic retest only. No learner attempts, no target activation,
// no re-encoding to persistent storage, no changes to the archive.
$('ipa-diagnostic-run').onclick=async()=>{
 if(!isAdmin()||busy||recording||starting||preparing||!ready||!restored||!asrReady||asrLoading||asrSwitching||activeJob||queueCount()>0)return;
 const ticket=adminTicket(),out=$('ipa-diagnostic-status'),list=$('ipa-diagnostic-rows');
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();$('own-audio').pause();
 diagnosticRunning=true;diagnosticStop=false;diagnosticReport=null;busy=true;list.replaceChildren();out.textContent='جارٍ مطابقة البطاقات الأربع مع الاختبار السابق…';setControls();
 try{
  if(!autoLex)autoLex=await loadLexicon();requireAdmin(ticket);
  const cases=await prepareDiagnostic(lessons,{auditor:getIPAAuditor(true),makeTarget:(text,ipa)=>makeBookTarget(text,ipa,pilotLessons,autoLex?.phones||{}),invalid:invalidMode});
  const result=await runDiagnostic(cases,{getAudio:comparisonReference,score,verify,compare:compareSmart,passes:passesLocalScreen,stop:()=>diagnosticStop||adminTicket()!==ticket,
   onStep:(n,role,stage)=>out.textContent='البطاقة '+n+' من 4 · '+({original:'الأصل','control-1':'مختلف 1','control-2':'مختلف 2',expanded:'نافذة موسّعة مؤقتة'}[role]||role)+' · '+({audio:'قراءة الصوت',ipa:'IPA',asr:'LuxASR '+modelName(asrModel)}[stage]||stage)
  });
  diagnosticReport={kind:'letz-drill-ipa-dual-diagnostic-v47',date:new Date().toISOString(),asrModel,...result};
  out.textContent=(result.stopped?'توقف التشخيص. ':'انتهى التشخيص. ')+'البطاقات المكتملة: '+result.completed+'/'+result.planned+'؛ اجتاز فرز IPA: '+result.ipaPassed+'؛ تطابق LuxASR للأصل: '+result.originalWordsExact+'؛ نوافذ موسعة مكتملة: '+result.expandedCompleted+' (اكتمال التحليل لا يعني صلاحية الحدود). لم تُغيّر البطاقات أو النتائج.';
  for(const row of result.rows){
   const b=document.createElement('div');b.className='reference-audit';const t=document.createElement('p');t.dir='auto';t.textContent=row.level+' · '+(row.text||row.id);b.append(t);
   if(row.error){const q=document.createElement('p');q.textContent=row.error;b.append(q)}
   for(const c of row.clips){
    const block=document.createElement('div');block.className='compare-card';
    const title=document.createElement('strong');title.textContent=({original:'الأصل','control-1':'مختلف 1','control-2':'مختلف 2',expanded:'نافذة موسعة مؤقتًا'}[c.role]||c.role)+' · '+(Number.isFinite(c.seconds)?c.seconds.toFixed(2)+' ث':'—');block.append(title);
    const q=document.createElement('p');q.className='note';q.textContent=c.audioError?'الصوت: '+c.audioError:'IPA: '+(c.ipa?pct(c.ipa.prob)+' · اكتمال '+pct(c.ipa.completeness):c.ipaError||'—')+' · LuxASR مقابل الجملة المستهدفة: '+(c.asr?.againstTarget?c.asr.againstTarget.matched+'/'+c.asr.againstTarget.expectedWords:c.asr?.error||'—')+(c.role.startsWith('control')&&c.asr?.againstOwnText?' · مقابل نص المقطع المختلف نفسه: '+c.asr.againstOwnText.matched+'/'+c.asr.againstOwnText.expectedWords:'');block.append(q);
    const joint=jointSignals(row.text,c.ipa?.words,c.asr?.againstTarget);
    const warning=disagreementText(disagreement(c.ipa?.prob,c.asr?.againstTarget,c.ipa?.completeness,joint));
    const boundary=c.role==='expanded'?boundaryObservation(lessons.find(l=>l.id===row.id)):null;
    c.interpretation=triage({ipa:c.ipa?.prob,comparison:c.asr?.againstTarget,completeness:c.ipa?.completeness,joint,role:c.role,boundary});
    const explanation=document.createElement('p');explanation.className='note';explanation.textContent=triageText(c.interpretation);block.append(explanation);
    if(warning){const w=document.createElement('p');w.className='note';w.textContent=warning;block.append(w)}
    if(c.tinyPrior){const prev=document.createElement('p');prev.className='note';const t=c.tinyPrior.againstTarget;prev.textContent='Tiny V0.51 (نفس النافذة): '+t.matched+'/'+t.expectedWords+' كلمة · تعديلات '+t.edits+(c.baseVsTiny?'؛ Base: '+c.baseVsTiny.baseMatched+'/'+c.baseVsTiny.expectedWords+' · تعديلات '+c.baseVsTiny.baseEdits:'');block.append(prev);const txt=document.createElement('p');txt.dir='ltr';txt.className='transcript';txt.textContent=c.tinyPrior.text;block.append(txt)}
    if(c.asr?.text){const v=document.createElement('p');v.dir='ltr';v.className='transcript';v.textContent=c.asr.text;block.append(v)}
    if(c.ipa?.words?.length&&['original','expanded'].includes(c.role)){
     const ws=document.createElement('p');ws.dir='ltr';ws.className='note';ws.textContent=c.ipa.words.map(w=>w.text+' '+pct(w.prob)).join(' · ');block.append(ws)
    }
    b.append(block);
   }
   list.append(b);
  }
 }catch(e){out.textContent='تعذر التشخيص: '+e.message}
 finally{diagnosticRunning=false;busy=false;setControls();void pump()}
};
$('ipa-diagnostic-stop').onclick=()=>{if(diagnosticRunning){diagnosticStop=true;$('ipa-diagnostic-stop').disabled=true;$('ipa-diagnostic-status').textContent='سيتم التوقف بعد انتهاء التحليل الحالي…'}};
$('ipa-diagnostic-export').onclick=()=>{
 if(!isAdmin()||diagnosticRunning||!diagnosticReport?.rows.length)return;
 const url=URL.createObjectURL(new Blob([JSON.stringify(diagnosticReport,null,2)],{type:'application/json'}));
 const a=document.createElement('a');a.href=url;a.download='Letz-Drill-IPA-Dual-Diagnostic-V047.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),5000);
};
// V0.46: original MP3 audition only; no clipping, no database writes.
function boundaryLesson(){const id=$('boundary-choice').value||BOUNDARY_CASES[0].id;return lessons.find(l=>l.id===id)}
function renderBoundaryChoice(){
 const l=boundaryLesson(),w=boundaryWindows(l);
 $('boundary-caption').textContent=w?l.text+' · '+w.original.start.toFixed(3)+'–'+w.original.end.toFixed(3)+' ث / '+w.expanded.start.toFixed(3)+'–'+w.expanded.end.toFixed(3)+' ث':'البطاقة غير متاحة أو تختلف حدودها عن التشخيص؛ لم تُعدّل.';
 const blocked=!isAdmin()||!restored||busy||recording||starting||preparing;
 $('boundary-observation').textContent=boundaryObservation(l)?'نتيجة الاستماع في V0.46: التوسيع أدخل كلامًا من السابق. القرار: الإبقاء على الحدود الأصلية دون اعتماد التوسيع.':'';
 $('boundary-choice').disabled=blocked;
 for(const id of ['boundary-original','boundary-expanded'])$(id).disabled=blocked||!w;
 $('boundary-stop').disabled=!boundaryPlayback&&!boundaryPending;
}
function clearBoundaryPlayback(message='توقف الاستماع. لم تتغير الحدود.'){
 const wasActive=!!boundaryPlayback||boundaryPending;boundaryToken++;boundaryPending=false;
 boundaryPlayback?.stop();boundaryPlayback=null;
 if(boundaryAudio){boundaryAudio.pause();boundaryAudio.removeAttribute('src');boundaryAudio.load();boundaryAudio=null}
 if(boundaryURL){URL.revokeObjectURL(boundaryURL);boundaryURL=null}
 if(wasActive){$('boundary-status').textContent=message;$('boundary-stop').disabled=true}
}
async function playBoundary(which){
 if(!isAdmin()||!restored||busy||recording||starting||preparing)return;
 const l=boundaryLesson(),window=boundaryWindows(l)?.[which];if(!window)return;
 cancelAutoAdvance();feedback.stopSound();clearRef();clearOriginalTrack();bookModule?.pause();$('own-audio').pause();
 const token=++boundaryToken,ticket=adminTicket();
 boundaryPending=true;$('boundary-status').textContent='جارٍ قراءة التسجيل الأصلي…';renderBoundaryChoice();
 try{
  const local=await getChapterAudio(l.trackId);
  if(token!==boundaryToken)return;
  requireAdmin(ticket);
  if(!local||local.hash!==l.hash||!(local.blob instanceof Blob))throw Error('الصوت المحلي المطابق غير متاح؛ تحقق من أرشيف A2.1 الفصل الأول.');
  if(busy||recording||starting||preparing)throw Error('انتظر انتهاء المهمة الحالية.');
  const end=Number.isFinite(local.seconds)?Math.min(window.end,local.seconds):window.end;
  boundaryAudio=new Audio();boundaryURL=URL.createObjectURL(local.blob);boundaryAudio.src=boundaryURL;
  boundaryPlayback=originalPlayback(boundaryAudio,{start:window.start,end,speed:1,repeat:1,onDone:()=>{if(token===boundaryToken)clearBoundaryPlayback('انتهى الاستماع. الحدود والنتائج محفوظة.')},onError:e=>{if(token===boundaryToken)clearBoundaryPlayback('تعذر الاستماع: '+e.message)}});
  boundaryPending=false;$('boundary-status').textContent=(which==='original'?'الحدود الأصلية':'حدود موسعة مؤقتًا')+' · '+window.start.toFixed(3)+'–'+end.toFixed(3)+' ث';renderBoundaryChoice();
  boundaryPlayback.start();
 }catch(e){if(token===boundaryToken)clearBoundaryPlayback('تعذر الاستماع: '+e.message)}
}
$('boundary-choice').onchange=()=>{clearBoundaryPlayback();renderBoundaryChoice()};
$('boundary-original').onclick=()=>playBoundary('original');
$('boundary-expanded').onclick=()=>playBoundary('expanded');
$('boundary-stop').onclick=()=>clearBoundaryPlayback();
function renderIPAAudit(l){
 const details=$('ipa-audit-details'),auditor=getIPAAuditor();
 details.hidden=!auditor||!l?.text;details.open=false;
 $('ipa-audit-word-list').replaceChildren();$('ipa-audit-draft').textContent='';
 if(details.hidden)return;
 const a=auditor.card(l);
 $('ipa-audit-card-summary').textContent='تدقيق IPA · '+a.counts.exact+'/'+a.n+' قاموسي · '+(a.counts.prior+a.counts.derived)+' مقترح · '+(a.counts.ambiguous+a.counts.missing)+' غير محسوم'+(trackAuditScope53(l)?' · حدود الصوت ضمن تدقيق V0.53؛ لا تعتمد IPA قبل المراجعة.':'');
 $('ipa-audit-draft').textContent=a.draft;
 // Keep the existing scored/proposed IPA unchanged. Only fill the visible empty line,
 // never the lesson's IPA field or scoring target.
 if(!l.ipa&&!l.ipaDraft&&a.n)$('ipa').textContent=(a.status==='unresolved'?'IPA لغوي جزئي: ':'IPA لغوي مقترح: ')+'['+a.draft+']';
 for(const w of a.words.filter(w=>w.status!=='nonword')){
  const p=document.createElement('p');p.className='note';p.dir='auto';p.textContent=reviewLine(w);if(w.v53?.source||w.v52?.source||w.v51?.source||w.v50?.source||w.v49?.source||w.v48?.source){const a=document.createElement('a');a.textContent=w.v53?.source?' · مرجع V0.53':w.v52?.source?' · مرجع V0.52':w.v51?.source?' · مرجع V0.51':w.v50?.source?' · مرجع V0.50':w.v49?.source?' · مرجع V0.49':' · مرجع V0.48';a.href=w.v53?.source||w.v52?.source||w.v51?.source||w.v50?.source||w.v49?.source||w.v48.source;a.target='_blank';a.rel='noopener noreferrer';p.append(a)}$('ipa-audit-word-list').append(p);
 }
}
// V0.49: local, read-only listening queue. Manual observations are kept in
// memory for this session and exported separately from learner attempts.
function listeningItem(){return listeningFiltered[listeningIndex]||null}
function listeningSignature(o,l){return JSON.stringify([o.cardId,o.wordIndex,o.word,o.values,l?.hash||l?.audio,l?.start??null,l?.end??null,l?.reviewV13?.ranges??null])}
function listeningNote(o){return o?priorityNotes.get(listeningSignature(o,listeningLessons.get(o.cardId))):null}
function clearPriorityAudio(message=''){
 const active=!!priorityAudio||priorityPending;
 priorityToken++;priorityPending=false;priorityStarted=false;
 priorityPlayback?.stop();priorityPlayback=null;
 if(priorityAudio){priorityAudio.pause();priorityAudio.removeAttribute('src');priorityAudio.load();priorityAudio=null}
 if(priorityAudioURL){URL.revokeObjectURL(priorityAudioURL);priorityAudioURL=null}
 if(active&&message)$('ipa-listen-status').textContent=message;
 if(active)$('ipa-listen-stop').disabled=true;
}
function resetListeningQueue(){
 clearPriorityAudio();priorityProbeReport=null;boundary52Report=null;track53Report=null;track53Plan=null;track54Report=null;track54Plan=null;track55Report=null;track55Plan=null;track55Queue=[];track55Cursor=0;track56Report=null;track56Plan=null;track56Models={};track56Queue=[];track56Cursor=0;$('track56-status').textContent='لم يبدأ الاختبار. افحص البطاقات أولًا.';$('track56-rows').replaceChildren();$('track56-review-panel').hidden=true;$('track56-review-summary').textContent='';$('track55-status').textContent='لم يبدأ التدقيق. افحص البطاقات أولًا.';$('track55-rows').replaceChildren();$('track55-review-panel').hidden=true;$('track54-status').textContent='لم تبدأ المحاذاة. افحص البطاقات أولًا.';$('track54-rows').replaceChildren();$('track53-status').textContent='لم يبدأ التدقيق. افحص البطاقات أولًا.';$('track53-rows').replaceChildren();$('ipa-boundary52-status').textContent='لم يبدأ تشخيص الحدود. افحص البطاقات أولًا.';$('ipa-boundary52-rows').replaceChildren();$('ipa-probe-status').textContent='لم يبدأ التشخيص. افحص البطاقات أولًا.';$('ipa-probe-rows').replaceChildren();listeningQueue=[];listeningFiltered=[];listeningLessons=new Map();listeningIndex=0;
 $('ipa-listen-panel').hidden=true;
}
function setListeningControls(){
 const blocked=!isAdmin()||!restored||busy||recording||starting||preparing;
 const item=listeningItem(),l=item&&listeningLessons.get(item.cardId);
 $('ipa-listen-category').disabled=blocked||!listeningQueue.length;
 $('ipa-listen-prev').disabled=blocked||listeningIndex===0;
 $('ipa-listen-next').disabled=blocked||listeningIndex>=listeningFiltered.length-1;
 $('ipa-listen-play').disabled=blocked||priorityPending||!l||invalidMode(l)||(!l.autoCard&&!l.audio);
 $('ipa-listen-stop').disabled=!priorityAudio&&!priorityPending;
 $('ipa-listen-open').disabled=blocked||!l;
 $('ipa-listen-answer').disabled=blocked||!item;
 $('ipa-listen-save').disabled=blocked||!item||!priorityStarted;
}
function showListeningItem(){
 clearPriorityAudio();
 const o=listeningItem(),l=o&&listeningLessons.get(o.cardId);
 $('ipa-listen-position').textContent=o?'الموضع '+(listeningIndex+1)+' من '+listeningFiltered.length+' · '+(categoryLabels49[o.category]||'مراجعة')+' · الكلمة في '+o.affectedCards+' بطاقة':'لا توجد مواضع في هذه الفئة.';
 $('ipa-listen-word').textContent=o?o.word+' · '+(o.values.length?o.values.join(' / '):'لا يوجد IPA مرجعي حاسم'):'';
 $('ipa-listen-sentence').replaceChildren();
 if(l)for(const [i,t] of l.text.trim().split(/\s+/u).entries()){
  const b=document.createElement(i===o.wordIndex?'strong':'span');b.textContent=t+' ';
  if(i===o.wordIndex)b.style.textDecoration='underline';$('ipa-listen-sentence').append(b);
 }
 $('ipa-listen-hint').textContent=o?[o.review53?.hint||o.review52?.hint||o.review51?.hint||o.review50?.hint||o.review49?.hint,o.reason].filter(Boolean).join(' · '):'';
 $('ipa-listen-status').textContent=l&&invalidMode(l)?'المرجع مؤرشف بصفته غير صالح؛ لا يمكن إثبات النطق منه.':'استمع إلى الجملة؛ لا توجد حدود مستقلة للكلمة.';
 const answer=$('ipa-listen-answer');answer.replaceChildren();
 const add=(value,label)=>{const opt=document.createElement('option');opt.value=value;opt.textContent=label;answer.append(opt)};
 add('','اختر ملاحظة بعد الاستماع');if(o)for(const [i,v] of o.values.entries())add('candidate-'+i,'سمعت ما أظنه مطابقًا لـ '+v);
 add('different','سمعت نطقًا مختلفًا / لم يوجد بديل');add('unclear','غير واضح / الحدود غير مناسبة');
 answer.value=listeningNote(o)?.choice||'';
 $('ipa-listen-note-count').textContent='ملاحظات هذه الجلسة: '+listeningQueue.filter(x=>listeningNote(x)).length+' — صدّر التقرير قبل إغلاق التطبيق.';
 setListeningControls();
}
function filterListeningQueue(){
 const cat=$('ipa-listen-category').value||'all';
 listeningFiltered=listeningQueue.filter(x=>cat==='all'||x.category===cat);
 listeningIndex=0;showListeningItem();
}
function installListeningQueue(terms){
 listeningQueue=makeListeningQueue(terms);listeningLessons=new Map(lessons.map(l=>[l.id,l]));
 const category=$('ipa-listen-category'),used=new Map();
 for(const x of listeningQueue)used.set(x.category,(used.get(x.category)||0)+1);
 category.replaceChildren();
 const add=(value,label)=>{const o=document.createElement('option');o.value=value;o.textContent=label;category.append(o)};
 add('all','جميع المواضع ('+listeningQueue.length+')');
 for(const [k,n] of [...used.entries()].sort((a,b)=>b[1]-a[1]))add(k,(categoryLabels49[k]||k)+' ('+n+')');
 category.value='all';$('ipa-listen-panel').hidden=!listeningQueue.length;filterListeningQueue();
}
async function playListeningOriginal(){
 const o=listeningItem(),l=o&&listeningLessons.get(o.cardId);
 if(!l||invalidMode(l)||!isAdmin()||!restored||busy||recording||starting||preparing)return;
 cancelAutoAdvance();feedback.stopSound();clearRef();clearOriginalTrack();bookModule?.pause();$('own-audio').pause();
 const token=++priorityToken,ticket=adminTicket();
 priorityPending=true;$('ipa-listen-status').textContent='جارٍ قراءة المرجع الأصلي…';setListeningControls();
 const failed=e=>{if(token===priorityToken){clearPriorityAudio('تعذر الاستماع: '+e.message);setListeningControls()}};
 const ended=()=>{if(token===priorityToken){const heard=priorityStarted;clearPriorityAudio('انتهى الاستماع؛ يمكن تدوين ملاحظة دون تعديل النطق.');priorityStarted=heard;setListeningControls()}};
 try{
  let local=null;
  if(l.autoCard){
   local=await getChapterAudio(l.trackId);
   if(token!==priorityToken)return;
   requireAdmin(ticket);
   if(!local||local.hash!==l.hash||!(local.blob instanceof Blob))throw Error('الأرشيف المطابق غير متاح؛ تحقق من أرشيف الفصل.');
  }
  if(token!==priorityToken)return;requireAdmin(ticket);
  if(busy||recording||starting||preparing)throw Error('انتظر انتهاء المهمة الحالية.');
  priorityAudio=new Audio();
  if(local){priorityAudioURL=URL.createObjectURL(local.blob);priorityAudio.src=priorityAudioURL}
  else {if(!l.audio)throw Error('الصوت المرجعي غير متاح');priorityAudio.src=l.audio}
  const audio=priorityAudio;
  // Only enable a listening observation after actual playback, not after loading
  // a Blob or pressing a button. Pause/seek failures cannot mark a word heard.
  audio.onplaying=()=>{if(token===priorityToken){priorityStarted=true;setListeningControls()}};
  priorityPending=false;
  if(l.autoCard||Number.isFinite(l.end)){
   priorityPlayback=originalPlayback(audio,{start:l.start||0,end:l.end,ranges:l.reviewV13?.ranges,speed:1,repeat:1,onDone:ended,onError:failed});priorityPlayback.start();
  }else{
   audio.onended=ended;audio.onerror=()=>failed(Error('تعذر تشغيل التسجيل الأصلي'));audio.playbackRate=1;
   await audio.play();
  }
  if(token===priorityToken){$('ipa-listen-status').textContent='الصوت الأصلي — حدود البطاقة المحفوظة، دون قص أو توسعة.';setListeningControls()}
 }catch(e){failed(e)}
}
$('ipa-listen-category').onchange=()=>{if(isAdmin())filterListeningQueue()};
$('ipa-listen-prev').onclick=()=>{if(isAdmin()&&!busy&&!recording&&!starting&&!preparing&&listeningIndex>0){listeningIndex--;showListeningItem()}};
$('ipa-listen-next').onclick=()=>{if(isAdmin()&&!busy&&!recording&&!starting&&!preparing&&listeningIndex<listeningFiltered.length-1){listeningIndex++;showListeningItem()}};
$('ipa-listen-play').onclick=playListeningOriginal;
$('ipa-listen-stop').onclick=()=>{const heard=priorityStarted;clearPriorityAudio('توقف الاستماع.');priorityStarted=heard;setListeningControls()};
$('ipa-listen-open').onclick=()=>{if(!isAdmin()||busy||recording||starting||preparing)return;const o=listeningItem(),i=o?lessons.findIndex(l=>l.id===o.cardId):-1;if(i>=0){select(i);$('ipa-audit-details').open=true}};
$('ipa-listen-save').onclick=()=>{
 if(!isAdmin()||busy||recording||starting||preparing||!priorityStarted)return;
 const o=listeningItem(),l=o&&listeningLessons.get(o.cardId),choice=$('ipa-listen-answer').value;
 if(!o||!l||!choice)return;
 const i=/^candidate-(\d+)$/u.exec(choice),candidate=i?o.values[Number(i[1])]:null;
 if(i&&!candidate||!i&&!['different','unclear'].includes(choice))return;
 priorityNotes.set(listeningSignature(o,l),{cardId:o.cardId,wordIndex:o.wordIndex,word:o.word,category:o.category,choice,candidate,kind:'manual-listening-observation',date:new Date().toISOString()});
 $('ipa-listen-note-count').textContent='ملاحظات هذه الجلسة: '+listeningQueue.filter(x=>listeningNote(x)).length+' — صدّر التقرير قبل إغلاق التطبيق.';
 $('ipa-listen-status').textContent='سُجلت الملاحظة في هذه الجلسة فقط؛ لم تُعدّل البطاقة أو IPA أو النتيجة.';
};
$('ipa-audit-run').onclick=async()=>{
 if(!isAdmin()||busy||recording||starting||preparing)return;
 resetListeningQueue();const out=$('ipa-audit-status');out.textContent='جارٍ فحص البطاقات…';$('ipa-audit-run').disabled=true;ipaPriorityReport=null;$('ipa-audit-export').disabled=true;$('ipa-priority-status').textContent='';$('ipa-v48-status').textContent='';$('ipa-v49-status').textContent='';$('ipa-v50-status').textContent='';$('ipa-v51-status').textContent='';$('ipa-v52-status').textContent='';$('ipa-v53-status').textContent='';
 try{
  if(!autoLex)autoLex=await loadLexicon();
  if(!isAdmin())return;
  const auditor=getIPAAuditor();ipaReviewReport=auditor.summarize(lessons);ipaReviewCursor=-1;
  const a=ipaReviewReport;
  out.textContent='تم فحص '+a.total+' بطاقة. مطابقات قاموسية لجميع الكلمات: '+a.dictionary+'؛ اقتراح كامل يحتاج مراجعة: '+a.tentative+'؛ غير محسوم أو ناقص: '+a.unresolved+'. مجموع الكلمات: '+a.words+' · قاموسي مباشر: '+a.exact+' · سابق أو مشتق: '+(a.prior+a.derived)+' · متعدد أو مفقود: '+(a.ambiguous+a.missing)+'. اقتراح جامعي تجريبي: '+a.universityWords+' موضعًا في '+a.universityCards+' بطاقة. المرجع الموسع: '+a.supplementWords+' موضعًا في '+a.supplementCards+' بطاقة (المصدران محسوبان ضمن السابق أو المشتق). معالجة سياقية إضافية: '+a.contextWords+' موضعًا في '+a.contextCards+' بطاقة (قد تتداخل مع المصدر الموسع). لا يعني التطابق اللغوي تطابق الصوت.';
  $('ipa-audit-next').disabled=!a.reviewIds.length;
  const terms=$('ipa-audit-term-list');terms.replaceChildren();
  const priorities=prioritizeAudit(lessons,auditor,a);
  assertPriorityConsistency(a,priorities);
  ipaPriorityReport={kind:'letz-drill-ipa-priority-v57',date:new Date().toISOString(),summary:{total:a.total,dictionary:a.dictionary,tentative:a.tentative,unresolved:a.unresolved,words:a.words,ambiguous:a.ambiguous,missing:a.missing,emptyUnresolvedCards:a.emptyUnresolvedCards,v48:a.v48,v49:a.v49,v50:a.v50,v51:a.v51,v52:a.v52,v53:a.v53},terms:priorities};
  $('ipa-v48-status').textContent='V0.48 — الملخص والقائمة متطابقان. '+a.v48.proposals+' موضعًا باقتراحات سياقية جديدة في '+a.v48.proposalCards+' بطاقة. '+a.v48.annotated+' موضعًا في '+a.v48.annotatedCards+' بطاقة مع توضيح سبب الحاجة إلى السماع؛ لا تُعتمد اقتراحات IPA تلقائيًا.';
  $('ipa-v49-status').textContent='V0.49 (المرحلة السابقة): '+a.v49.proposals+' اقتراحًا في '+a.v49.proposalCards+' بطاقة؛ كان المتبقي '+a.v49.remaining+' موضعًا.';
  $('ipa-v50-status').textContent='V0.50: '+a.v50.proposals+' اقتراحًا إضافيًا من التصريفات والمركبات والمراجع، في '+a.v50.proposalCards+' بطاقة؛ المتبقي '+a.v50.remaining+' موضعًا. لا تُعتمد الاقتراحات تلقائيًا.';
  $('ipa-v51-status').textContent='V0.51: '+a.v51.proposals+' اقتراحًا لغويًا جديدًا في '+a.v51.proposalCards+' بطاقة؛ المتبقي '+a.v51.remaining+' موضعًا. مراجع فرنسية دون اعتماد: '+a.v51.referencePositions+'؛ أدلة سمعية من الموضع نفسه (V0.50): '+a.v51.evidencePositions+'.';
  $('ipa-v52-status').textContent='V0.52: '+a.v52.proposals+' اقتراحًا لغويًا جديدًا في '+a.v52.proposalCards+' بطاقة؛ بقي '+a.v52.remaining+' موضعًا. مراجع فرنسية جديدة دون اعتماد: '+a.v52.referencePositions+'؛ أدلة حدود من V0.51: '+a.v52.evidencePositions+'.';
  $('ipa-v53-status').textContent='V0.53: '+a.v53.proposals+' اقتراحًا لغويًا جديدًا في '+a.v53.proposalCards+' بطاقة؛ بقي '+a.v53.remaining+' موضعًا. '+a.v53.boundaryPositions+' موضعًا غير محسوم داخل التسجيلات الثلاثة؛ أدلة حدود V0.52 لثلاثة مواضع: '+a.v53.evidencePositions+'. لا اعتماد تلقائي.';


  installListeningQueue(priorities);
  $('ipa-priority-status').textContent=priorities.length+' كلمة مكتوبة مختلفة تحتاج مراجعة · '+(a.ambiguous+a.missing)+' موضعًا. ترتيب الأولوية بحسب عدد البطاقات المتأثرة، لا بحسب صحة النطق.';
  for(const w of priorities.slice(0,30)){
   const section=document.createElement('div');section.className='reference-audit';
   const p=document.createElement('p');p.className='note';p.dir='auto';p.textContent=w.word+' · '+w.affectedCards+' بطاقة · '+w.count+' موضعًا (متعدد: '+w.ambiguous+'، مفقود: '+w.missing+') · '+(w.values.length?w.values.join(' / '):'؟');
   const button=document.createElement('button');button.textContent='افتح مثالًا من البطاقات';button.onclick=()=>{
    if(!isAdmin()||busy||recording||starting||preparing)return;
    getIPAAuditor();if(!ipaPriorityReport||!ipaPriorityReport.terms.includes(w))return;
    const i=lessons.findIndex(l=>l.id===w.cardIds[0]);if(i>=0){select(i);$('ipa-audit-details').open=true}
   };
   section.append(p,button);terms.append(section);
  }
  $('ipa-audit-terms').hidden=!priorities.length;
  renderIPAAudit(current());
 }catch(e){ipaPriorityReport=null;ipaReviewReport=null;resetListeningQueue();$('ipa-v49-status').textContent='';$('ipa-v50-status').textContent='';$('ipa-v51-status').textContent='';$('ipa-v52-status').textContent='';$('ipa-v53-status').textContent='';$('ipa-audit-next').disabled=true;out.textContent='تعذر الفحص: '+e.message}
 finally{$('ipa-audit-run').disabled=false;setControls()}
};
$('ipa-audit-export').onclick=()=>{
 if(!isAdmin()||busy||recording||starting||preparing)return;
 getIPAAuditor();if(!ipaPriorityReport)return;
 const url=URL.createObjectURL(new Blob([JSON.stringify({...ipaPriorityReport,observations:listeningQueue.map(listeningNote).filter(Boolean),diagnostic:priorityProbeReport,boundaryDiagnostic:boundary52Report,trackAudit:track53Report,trackAlignment:track54Report,trackRefinement:track55Report,boundaryListeningReview:[...track55Notes.values()],trackFinal:track56Report,finalBoundaryListeningReview:[...track56Notes.values()],boundaryReview57:report57()},null,2)],{type:'application/json'}));
 const a=document.createElement('a');a.href=url;a.download='Letz-Drill-IPA-Priority-V057.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),5000);
};
// V0.50: test a small representative set of original references only.
// Retain one local ASR engine, decode temporarily, never write audio, IPA
// activation or learner scores. The result is exported with the audit.
$('ipa-probe-run').onclick=async()=>{
 if(!isAdmin()||busy||recording||starting||preparing||!ready||!restored||!asrReady||asrLoading||asrSwitching||activeJob||queueCount()>0)return;
 const auditor=getIPAAuditor();
 if(!auditor||!ipaPriorityReport||!listeningQueue.length)return;
 const ticket=adminTicket(),out=$('ipa-probe-status'),list=$('ipa-probe-rows');
 cancelAutoAdvance();feedback.stopSound();clearRef();clearOriginalTrack();bookModule?.pause();$('own-audio').pause();
 priorityProbeRunning=true;priorityProbeStop=false;priorityProbeReport=null;busy=true;compareRunning=true;
 list.replaceChildren();out.textContent='جارٍ اختيار عينة من المواضع المتبقية…';setControls();
 try{
  const sample=preparePriorityProbe(lessons,listeningQueue,{auditor,makeTarget:(text,ipa)=>makeBookTarget(text,ipa,pilotLessons,autoLex?.phones||{}),invalid:invalidMode});
  if(!sample.length)throw Error('لا يوجد أصلي مناسب للعينة.');
  const report=await runPriorityProbe(sample,{getAudio:comparisonReference,verify,score,
   stop:()=>priorityProbeStop||adminTicket()!==ticket||!ready||!asrReady,
   onStep:(n,total,stage,row)=>{out.textContent='البطاقة '+n+'/'+total+' · '+row.word+' · '+({audio:'قراءة المرجع',asr:'LuxASR '+modelName(asrModel),ipa:'اختبار بديل IPA'}[stage]||stage)}
  });
  priorityProbeReport={kind:'letz-drill-ipa-priority-probe-v51',date:new Date().toISOString(),asrModel,...report};
  out.textContent=(report.stopped?'توقف التشخيص. ':'انتهى التشخيص. ')+'العينة: '+report.planned+'؛ تعرف LuxASR مكتمل: '+report.completedASR+'؛ تطابق كتابي: '+report.asrExact+'؛ اختبار IPA لبدائل متاحة: '+report.candidateCards+'؛ بديلان أو أكثر: '+report.multipleCandidateCards+'؛ أخطاء: '+report.errors+'. لا يعني التطابق إثبات النطق. لم تُعدّل البطاقات أو النتائج.';
  for(const row of report.rows){
   const b=document.createElement('div');b.className='reference-audit';
   const title=document.createElement('strong');title.dir='auto';title.textContent=row.level+' · '+row.word+' · '+(categoryLabels49[row.category]||row.category);b.append(title);
   const detail=document.createElement('p');detail.className='note';detail.textContent=row.audioError||row.asr?.error||(row.asr?'LuxASR: '+row.asr.matched+'/'+row.asr.expectedWords+' كلمة · '+(row.asr.exact?'تطابق كتابي':'اختلاف كتابي؛ قد يكون من المحرك أو حدود المرجع'):'لم يكتمل التعرف');b.append(detail);
   if(row.asr?.text){const t=document.createElement('p');t.dir='ltr';t.textContent=row.asr.text;b.append(t)}
   const msg=document.createElement('p');msg.className='note';msg.textContent=row.ipaReason;b.append(msg);
   for(const v of row.ipa){const d=document.createElement('p');d.dir='auto';d.className='note';d.textContent=v.candidate+' · '+(v.error||('ثقة المحرك للجملة: '+pct(v.whole)+' · موضع الكلمة: '+pct(v.focus)+' · اكتمال: '+pct(v.completeness)));b.append(d)}
   list.append(b);
  }
 }catch(e){out.textContent='تعذر تشخيص العينة: '+e.message}
 finally{priorityProbeRunning=false;compareRunning=false;busy=false;setControls();void pump()}
};
$('ipa-probe-stop').onclick=()=>{if(priorityProbeRunning){priorityProbeStop=true;$('ipa-probe-stop').disabled=true;$('ipa-probe-status').textContent='سيتم التوقف بعد التحليل الحالي.'}};
// V0.52: use only archived source, Base and exact V0.51 Tiny windows.
// No edits, no attempts, no auto approval, no upload of audio.
$('ipa-boundary52-run').onclick=async()=>{
 if(asrModel!=='base'||!isAdmin()||busy||recording||starting||preparing||!ready||!restored||!asrReady||asrLoading||asrSwitching||activeJob||queueCount()>0||!ipaPriorityReport)return;
 const auditor=getIPAAuditor();if(!auditor||!ipaPriorityReport)return;
 const ticket=adminTicket(),out=$('ipa-boundary52-status'),list=$('ipa-boundary52-rows');
 cancelAutoAdvance();feedback.stopSound();clearRef();clearOriginalTrack();bookModule?.pause();$('own-audio').pause();
 boundary52Running=true;boundary52Stop=false;boundary52Report=null;busy=true;compareRunning=true;list.replaceChildren();out.textContent='جارٍ مطابقة البطاقات الثلاث…';setControls();
 try{
  const cases=boundaryCases52(lessons,{auditor,makeTarget:(text,ipa)=>makeBookTarget(text,ipa,pilotLessons,autoLex?.phones||{}),invalid:invalidMode});
  const result=await runBoundaries52(cases,{getAudio:comparisonReference,verify,score,compare:compareSmart,stop:()=>boundary52Stop||adminTicket()!==ticket||!ready||!asrReady||asrModel!=='base',onStep:(row,win,stage)=>out.textContent=row.word+' · '+boundaryLabels52[win.role]+' · '+({audio:'قراءة المرجع',asr:'LuxASR '+modelName(asrModel),ipa:'اختبار IPA'}[stage]||stage)});
  boundary52Report={kind:'letz-drill-ipa-boundary-v52',date:new Date().toISOString(),asrModel,...result};
  out.textContent=(result.stopped?'توقف التشخيص. ':'انتهى تشخيص الحدود. ')+'البطاقات المكتملة '+result.completedCards+'/'+result.planned+'؛ نوافذ Base مكتملة '+result.completedWindows+'/'+result.plannedWindows+'؛ مقارنات بنفس الحدود مع Tiny V0.51: '+result.sameWindowPairs+'؛ نوافذ IPA قابلة للاختبار '+result.ipaWindows+'؛ أخطاء '+result.errors+'. النتائج إرشادية فقط؛ جميع الحدود والبطاقات محفوظة.';
  for(const row of result.rows){
   const b=document.createElement('div');b.className='reference-audit';const p=document.createElement('strong');p.dir='auto';p.textContent=row.word+' · '+(row.text||row.id);b.append(p);
   if(row.error){const q=document.createElement('p');q.textContent=row.error;b.append(q)}
   for(const c of row.clips){
    const block=document.createElement('div');block.className='compare-card';
    const title=document.createElement('strong');title.textContent=boundaryLabels52[c.role]+' · '+c.start.toFixed(2)+'–'+c.end.toFixed(2)+' ث';block.append(title);
    const v=c.asr?.againstTarget,q=document.createElement('p');q.className='note';q.textContent=c.audioError||c.asr?.error||(v?'Base: '+v.matched+'/'+v.expectedWords+' كلمة'+(v.exact?' (تطابق كتابي)':''):'لم يكتمل')+' · '+(c.note||'');block.append(q);
    if(c.asr?.text){const t=document.createElement('p');t.dir='ltr';t.className='transcript';t.textContent=c.asr.text;block.append(t)}
    for(const [label,x] of [['السابق',c.asr?.againstPrevious],['التالي',c.asr?.againstNext]])if(x){const t=document.createElement('p');t.className='note';t.textContent='مقارنة مع '+label+': '+x.matched+'/'+x.expectedWords;block.append(t)}
    const t=document.createElement('p');t.className='note';t.textContent=c.ipa.length?c.ipa.map(x=>x.candidate+' · '+(x.error||pct(x.whole)+' · اكتمال '+pct(x.completeness))).join(' / '):row.ipaReason;block.append(t);
    if(!c.audioError){const btn=document.createElement('button');btn.textContent='استمع إلى هذه النافذة';btn.onclick=()=>playBoundary52(row.id,c);block.append(btn)}
    b.append(block);
   }
   list.append(b);
  }
 }catch(e){out.textContent='تعذر تشخيص الحدود: '+e.message}
 finally{boundary52Running=false;compareRunning=false;busy=false;setControls();void pump()}
};
$('ipa-boundary52-stop').onclick=()=>{if(boundary52Running){boundary52Stop=true;$('ipa-boundary52-stop').disabled=true;$('ipa-boundary52-status').textContent='سيتم التوقف بعد التحليل الحالي.'}};
async function playBoundary52(id,win){
 if(!isAdmin()||busy||recording||starting||preparing||!restored)return;
 const c=boundaryCases52(lessons,{invalid:invalidMode}).find(x=>x.id===id&&!x.error);
 if(!c||!c.windows.some(x=>x.role===win.role&&x.start===win.start&&x.end===win.end))return;
 const l=c.lesson,ticket=adminTicket();cancelAutoAdvance();feedback.stopSound();clearRef();clearOriginalTrack();bookModule?.pause();$('own-audio').pause();
 const token=++priorityToken;priorityPending=true;
 const status=$('ipa-boundary52-listen-status');status.textContent='جارٍ قراءة الصوت الأصلي…';
 try{
  const local=await getChapterAudio(l.trackId);if(token!==priorityToken)return;requireAdmin(ticket);
  if(!local||local.hash!==l.hash||!(local.blob instanceof Blob))throw Error('الأرشيف المطابق غير متاح');
  if(busy||recording||starting||preparing)throw Error('انتظر انتهاء المهمة الحالية');
  const end=win.end;priorityAudio=new Audio();priorityAudioURL=URL.createObjectURL(local.blob);priorityAudio.src=priorityAudioURL;
  const finish=message=>{if(token===priorityToken){clearPriorityAudio();status.textContent=message}};
  priorityPlayback=originalPlayback(priorityAudio,{start:win.start,end,speed:1,repeat:1,onDone:()=>finish('انتهى الاستماع؛ لا تغيير للحدود.'),onError:e=>finish('تعذر الاستماع: '+e.message)});
  priorityPending=false;status.textContent=boundaryLabels52[win.role]+' · '+win.start+'–'+end+' ث';priorityPlayback.start();
 }catch(e){if(token===priorityToken){clearPriorityAudio();status.textContent='تعذر الاستماع: '+e.message}}
}
$('ipa-boundary52-listen-stop').onclick=()=>{if(!isAdmin())return;clearPriorityAudio();$('ipa-boundary52-listen-status').textContent='توقف الاستماع.'};

// V0.53: 74 stored windows + 11 measured trial windows. Decode one original
// track at a time, cache only in memory, use the same analysis PCM path.
function createTrack53Reader(){
 let decoded=null,trackId=null,hash=null;
 return {
  async read(item,win){
   if(trackId!==item.trackId||hash!==item.hash||!decoded){
    decoded=null;trackId=null;hash=null;
    const source=await getChapterAudio(item.trackId);
    if(!source||source.hash!==item.hash||!(source.blob instanceof Blob))throw Error('الأرشيف المحلي المطابق غير متاح');
    const audioCtx=new AudioContext();
    try{decoded=await audioCtx.decodeAudioData(await source.blob.arrayBuffer())}
    finally{await audioCtx.close().catch(()=>{})}
    trackId=item.trackId;hash=item.hash;
   }
   if(!decoded||win.end>decoded.duration+.02)throw Error('النافذة تتجاوز التسجيل الأصلي');
   const temporary=encodeClip(decoded,win.start,win.end);
   return pcm(await temporary.arrayBuffer());
  },
  release(){decoded=null;trackId=null;hash=null}
 };
}
function renderTrack53(report){
 const out=$('track53-status'),list=$('track53-rows');list.replaceChildren();
 const c=report.countsSaved;
 out.textContent=(report.stopped?'توقف التدقيق — يمكن الاستئناف في الجلسة نفسها. ':'انتهى تدقيق التسجيلات. ')+'الحدود المحفوظة المكتملة '+report.completedSaved+'/74؛ النوافذ المؤقتة المكتملة '+report.completedTrial+'/11؛ المعالَجة '+report.processedWindows+'/85؛ أخطاء '+report.errors+'. التطابق الكتابي أو المكافئ '+(c.exact+c.equivalent)+'؛ احتمال انزياح '+c.suspect+'؛ جزئي أو غير محسوم '+(c.partial+c.unclear)+'. لم يتغير أي صوت أو بطاقة أو نتيجة.';
 const add=(parent,tag,txt,cls='')=>{const e=document.createElement(tag);e.className=cls;e.textContent=txt;parent.append(e);return e};
 for(const t of report.byTrack){
  const block=document.createElement('details');block.className='reference-audit';list.append(block);
  add(block,'summary',t.trackId+' · '+t.savedProcessed+'/'+t.plannedCards+' بطاقة · تطابق '+(t.saved.exact+t.saved.equivalent)+' · انزياح محتمل '+t.saved.suspect+' · مؤقت '+t.trialProcessed+'/'+t.trialPlanned);
  for(const row of report.rows.filter(r=>r.trackId===t.trackId)){
   const saved=row.clips.find(x=>x.role==='saved'),b=document.createElement('details');b.className='compare-card';block.append(b);
   add(b,'summary',row.id+' · '+trackStatus53[saved?.status||'pending']);
   if(row.text){const p=add(b,'p',row.text,'transcript');p.dir='ltr'}
   if(row.error)add(b,'p',row.error,'note');
   for(const win of row.windows){
    const clip=row.clips.find(c=>c.role===win.role);
    add(b,'strong',trackRole53[win.role]+' · '+win.start.toFixed(2)+'–'+win.end.toFixed(2)+' ث');
    if(!clip){add(b,'p','لم يُختبر بعد','note');continue}
    const q=clip.comparison;
    add(b,'p',clip.error||(trackStatus53[clip.status]+' · '+q.matched+'/'+q.expectedWords+' كلمة · تعديلات '+q.edits+' (ناقص '+q.missing+'، زائد '+q.extra+'، مختلف '+q.substitutions+')'),'note');
    if(clip.text){const p=add(b,'p',clip.text,'transcript');p.dir='ltr'}
    if(clip.duplicateTextMatch)add(b,'p','توجد بطاقة أخرى بالنص نفسه أو المكافئ؛ لا يمكن إثبات الموضع من الكلمات فقط.','note');
    if(clip.likelyOther){const x=clip.otherMatches.find(y=>y.id===clip.likelyOther);add(b,'p','أقرب إلى '+x.id+' · '+x.matched+'/'+x.expectedWords+' كلمة؛ مؤشر إرشادي لا إثبات صوتي.','note')}
    if(clip.prior52)add(b,'p','Base V0.52 لنفس النافذة: '+clip.prior52.comparison.matched+'/'+clip.prior52.comparison.expectedWords+' كلمة؛ تعديلات '+clip.prior52.comparison.edits,'note');
    if(!clip.error){const button=add(b,'button','استمع إلى هذه النافذة');button.onclick=()=>playTrack53(row.id,win)}
   }
  }
 }
 if(report.relocationHints.length){
  const b=document.createElement('details');b.className='reference-audit';list.append(b);add(b,'summary','مواضع أخرى محتملة للاستماع ('+report.relocationHints.length+')');
  for(const h of report.relocationHints){
   const p=add(b,'p',h.targetCardId+' ← '+h.sourceCardId+' · '+h.start.toFixed(2)+'–'+h.end.toFixed(2)+' ث · '+h.againstTarget.matched+'/'+h.againstTarget.expectedWords,'note');
   const btn=add(b,'button','استمع إلى النافذة المحفوظة هنا');btn.onclick=()=>playTrack53(h.sourceCardId,{role:'saved',start:h.start,end:h.end});
  }
 }
}
$('track53-run').onclick=async()=>{
 if(asrModel!=='base'||!isAdmin()||busy||recording||starting||preparing||!ready||!restored||!asrReady||asrLoading||asrSwitching||activeJob||queueCount()>0||!ipaPriorityReport)return;
 if(!getIPAAuditor()||!ipaPriorityReport)return;
 const ticket=adminTicket(),out=$('track53-status');
 if(track53Report&&!track53Report.stopped){
  if(!confirm('هل تريد إعادة التدقيق من البداية؟ صدّر التقرير السابق أولًا إن احتجت إليه.'))return;
  track53Plan=null;track53Report=null;
 }
 cancelAutoAdvance();feedback.stopSound();clearRef();clearOriginalTrack();clearPriorityAudio();bookModule?.pause();$('own-audio').pause();
 track53Running=true;track53Stop=false;busy=true;compareRunning=true;out.textContent='جارٍ مطابقة البطاقات مع الأرشيف…';setControls();
 const reader=createTrack53Reader();
 try{
  if(!track53Plan)track53Plan=await planTrackAudit53(lessons,{invalid:invalidMode});
  const result=await runTrackAudit53(track53Plan,{prior:track53Report,getAudio:reader.read,verify,compare:compareSmart,stop:()=>track53Stop||adminTicket()!==ticket||!ready||!asrReady||asrModel!=='base',
    onStep:({processed,total,item,win,stage})=>{out.textContent='النوافذ '+processed+'/'+total+' · '+item.id+' · '+trackRole53[win.role]+' · '+({audio:'قراءة المرجع',asr:'تحليل Base',done:'اكتمل'}[stage]||stage)}});
  track53Report={...result,date:new Date().toISOString()};
  renderTrack53(track53Report);
 }catch(e){out.textContent='تعذر تدقيق التسجيلات: '+e.message}
 finally{reader.release();track53Running=false;compareRunning=false;busy=false;setControls();void pump()}
};
$('track53-stop').onclick=()=>{if(track53Running){track53Stop=true;$('track53-stop').disabled=true;$('track53-status').textContent='سيتم التوقف بعد التحليل الحالي.'}};
async function playTrack53(id,win){
 if(!isAdmin()||busy||recording||starting||preparing||!restored)return;
 const item=track53Plan?.find(x=>x.id===id&&!x.error),l=lessons.find(x=>x.id===id);
 if(!l||l!==item?.lesson||!trackAuditScope53(l)||!item.windows.some(w=>w.role===win.role&&w.start===win.start&&w.end===win.end))return;
 const ticket=adminTicket();cancelAutoAdvance();feedback.stopSound();clearRef();clearOriginalTrack();clearPriorityAudio();bookModule?.pause();$('own-audio').pause();
 const token=++priorityToken;priorityPending=true;const status=$('track53-listen-status');status.textContent='جارٍ قراءة الصوت الأصلي…';
 try{
  const local=await getChapterAudio(l.trackId);if(token!==priorityToken)return;requireAdmin(ticket);
  if(!local||local.hash!==l.hash||!(local.blob instanceof Blob))throw Error('الأرشيف المطابق غير متاح');
  if(busy||recording||starting||preparing)throw Error('انتظر انتهاء المهمة الحالية');
  priorityAudio=new Audio();priorityAudioURL=URL.createObjectURL(local.blob);priorityAudio.src=priorityAudioURL;
  const finish=message=>{if(token===priorityToken){clearPriorityAudio();status.textContent=message}};
  priorityPlayback=originalPlayback(priorityAudio,{start:win.start,end:win.end,speed:1,repeat:1,onDone:()=>finish('انتهى الاستماع؛ لا تغيير للحدود.'),onError:e=>finish('تعذر الاستماع: '+e.message)});
  priorityPending=false;status.textContent=trackRole53[win.role]+' · '+win.start.toFixed(2)+'–'+win.end.toFixed(2)+' ث';priorityPlayback.start();
 }catch(e){if(token===priorityToken){clearPriorityAudio();status.textContent='تعذر الاستماع: '+e.message}}
}
$('track53-listen-stop').onclick=()=>{if(!isAdmin())return;clearPriorityAudio();$('track53-listen-status').textContent='توقف الاستماع.'};

// V0.54: independently recognize long original contexts and validate candidate
// windows. The report uses only memory; playback uses the archived MP3.
async function timedAlignment54(samples){
 const model=asrModel;
 if(model!=='base'||!asrReady)return {error:'Base غير جاهز',model};
 const marker=markInflight('track-alignment54',model);
 try{
  const v=await asrRequest('timed-transcribe',{samples:samples.buffer},[samples.buffer]);
  return {model,text:String(v.text||'').trim(),chunks:Array.isArray(v.chunks)?v.chunks:[]};
 }catch(e){return {model,error:String(e.message||e)}}
 finally{clearInflight(marker)}
}
function renderAlignment54(report){
 const out=$('track54-status'),list=$('track54-rows');list.replaceChildren();
 out.textContent=(report.stopped?'توقف الفحص — يمكن الاستئناف في الجلسة نفسها. ':'انتهت المحاذاة التجريبية. ')+'السياقات '+report.contextProcessed+'/'+report.contextPlanned+'؛ النوافذ الجديدة '+report.candidateProcessed+'/'+report.candidatePlanned+'؛ أخطاء '+report.errors+'؛ ضمن السلسلة غير المتداخلة: إبقاء '+report.retain+'، اقتراح للاستماع '+report.review+'، غير محسوم '+report.unresolved+'، غير متاح '+report.unavailable+'. لا تعديل للبطاقات أو النتائج.';
 const add=(parent,tag,txt,cls='')=>{const e=document.createElement(tag);e.className=cls;e.textContent=txt;parent.append(e);return e};
 const metric=w=>w? w.comparison.matched+'/'+w.comparison.expectedWords+' كلمة · تعديلات '+w.comparison.edits+' · تشابه '+Math.round(w.comparison.similarity*100)+'%':'—';
 const labels={'v53-saved':'حدود محفوظة (تقرير V0.53)','v53-trial':'مؤقتة (تقرير V0.53)','sequence-pause':'محاذاة تسلسلية مع فترات صمت','sequence-estimate':'محاذاة زمنية تقديرية','saved-pause':'تعديل الحدود إلى فترة صمت'};
 for(const t of report.tracks){
  const block=document.createElement('details');block.className='reference-audit';list.append(block);
  add(block,'summary',t.trackId+' · '+t.plannedCards+' بطاقة · '+t.rows.filter(r=>r.status==='review').length+' اقتراح · '+t.rows.filter(r=>r.status==='unresolved').length+' غير محسوم');
  if(t.error)add(block,'p',t.error,'note');
  if(t.contexts.some(c=>c.error))add(block,'p','تعذر بعض السياقات؛ لم تُستنتج حدود جديدة من نص منقطع. يمكن إعادة الفحص.','note');
  for(const row of t.rows){
   const b=document.createElement('details');b.className='compare-card';block.append(b);
   add(b,'summary',row.id+' · '+(row.status==='retain'?'إبقاء الحدود':row.status==='review'?'اقتراح للاستماع':'غير محسوم'));
   const tx=add(b,'p',row.text,'transcript');tx.dir='ltr';
   add(b,'p','مرتكزات الكلمات من السياق الطويل: '+row.anchors+'/'+row.expectedWords,'note');
   const old=row.baseline.find(x=>x.role==='saved');
   function listen(w,label){const button=add(b,'button',label);button.onclick=()=>playAlignment54(row.id,w)}
   if(old){add(b,'p','القديم '+old.start.toFixed(2)+'–'+old.end.toFixed(2)+' ث · '+metric(old),'note');listen(old,'استمع بالحدود الأصلية')}
   if(row.selected&&row.status==='review'){
    const w=row.selected;add(b,'strong','المقترح: '+w.start.toFixed(2)+'–'+w.end.toFixed(2)+' ث · '+labels[w.source]);
    add(b,'p',metric(w)+' · لا يعني التطابق تحققًا سمعيًا.','note');listen(w,'استمع بالحدود المقترحة');
   }
   for(const c of row.clips){
    add(b,'p',labels[c.source]+' · '+c.start.toFixed(2)+'–'+c.end.toFixed(2)+' ث · '+(c.error||metric(c))+(c.likelyOther?' · أقرب إلى '+c.likelyOther:'')+(c.duplicate?' · نص مكرر':'')+(c.quietStart?' · صمت عند البداية':'')+(c.quietEnd?' · صمت عند النهاية':''),'note');
    if(c.text){const p=add(b,'p',c.text,'transcript');p.dir='ltr'}
    if(!c.error&&!(row.selected?.source===c.source&&row.selected.start===c.start&&row.selected.end===c.end))listen(c,'استمع إلى النافذة التجريبية');
   }
   for(const w of row.baseline.filter(x=>x.role==='trial'))if(!(row.selected?.source==='v53-trial'&&row.selected.start===w.start&&row.selected.end===w.end)){
    add(b,'p','مؤقت V0.53 · '+w.start.toFixed(2)+'–'+w.end.toFixed(2)+' ث · '+metric(w),'note');listen(w,'استمع إلى نافذة V0.53');
   }
  }
 }
}
$('track54-run').onclick=async()=>{
 if(asrModel!=='base'||!isAdmin()||busy||recording||starting||preparing||!ready||!restored||!asrReady||asrLoading||asrSwitching||activeJob||queueCount()>0||!ipaPriorityReport)return;
 const ticket=adminTicket(),out=$('track54-status');
 if(track54Report&&!track54Report.stopped){
  if(!confirm('هل تريد إعادة المحاذاة؟ صدّر تقرير الأولويات السابق أولًا إن احتجت إليه.'))return;
  track54Report=null;track54Plan=null;
 }
 cancelAutoAdvance();feedback.stopSound();clearRef();clearOriginalTrack();clearPriorityAudio();bookModule?.pause();$('own-audio').pause();
 track54Running=true;track54Stop=false;busy=true;compareRunning=true;out.textContent='جارٍ مطابقة البطاقات مع الأرشيف…';setControls();
 const reader=createTrack53Reader();
 try{
  if(!track54Plan)track54Plan=await planAlignment54(lessons,{invalid:invalidMode});
  const result=await runAlignment54(track54Plan,{prior:track54Report,getAudio:reader.read,timed:timedAlignment54,verify,compare:compareSmart,stop:()=>track54Stop||adminTicket()!==ticket||!ready||!asrReady||asrModel!=='base',
   onStep:({trackId,stage,index,total,id})=>{out.textContent=trackId+' · '+(stage==='context'?'تحليل سياق متصل ':('اختبار حدود '+id+' · '))+index+'/'+total}});
  track54Report={...result,date:new Date().toISOString()};
  renderAlignment54(track54Report);
 }catch(e){out.textContent='تعذر المحاذاة: '+e.message}
 finally{reader.release();track54Running=false;compareRunning=false;busy=false;setControls();void pump()}
};
$('track54-stop').onclick=()=>{if(track54Running){track54Stop=true;$('track54-stop').disabled=true;$('track54-status').textContent='سيتم التوقف بعد التحليل الحالي.'}};
async function playAlignment54(id,w){
 if(!isAdmin()||busy||recording||starting||preparing||!restored)return;
 const item=track54Plan?.flatMap(t=>t.cards).find(c=>c.id===id&&!c.error),l=lessons.find(x=>x.id===id);
 const row=track54Report?.tracks?.flatMap(t=>t.rows).find(r=>r.id===id);
 if(!l||l!==item?.lesson||!trackAuditScope53(l)||!row||![...row.baseline,...row.clips.filter(c=>!c.error)].some(x=>x.start===w.start&&x.end===w.end))return;
 const ticket=adminTicket();cancelAutoAdvance();feedback.stopSound();clearRef();clearOriginalTrack();clearPriorityAudio();bookModule?.pause();$('own-audio').pause();
 const token=++priorityToken;priorityPending=true;const status=$('track54-listen-status');status.textContent='جارٍ قراءة الصوت الأصلي…';
 try{
  const local=await getChapterAudio(l.trackId);if(token!==priorityToken)return;requireAdmin(ticket);
  if(!local||local.hash!==l.hash||!(local.blob instanceof Blob))throw Error('الأرشيف المطابق غير متاح');
  if(busy||recording||starting||preparing)throw Error('انتظر انتهاء المهمة الحالية');
  priorityAudio=new Audio();priorityAudioURL=URL.createObjectURL(local.blob);priorityAudio.src=priorityAudioURL;
  const finish=message=>{if(token===priorityToken){clearPriorityAudio();status.textContent=message}};
  priorityPlayback=originalPlayback(priorityAudio,{start:w.start,end:w.end,speed:1,repeat:1,onDone:()=>finish('انتهى الاستماع؛ لا تغيير للحدود.'),onError:e=>finish('تعذر الاستماع: '+e.message)});
  priorityPending=false;status.textContent=w.start.toFixed(2)+'–'+w.end.toFixed(2)+' ث';priorityPlayback.start();
 }catch(e){if(token===priorityToken){clearPriorityAudio();status.textContent='تعذر الاستماع: '+e.message}}
}
$('track54-listen-stop').onclick=()=>{if(!isAdmin())return;clearPriorityAudio();$('track54-listen-status').textContent='توقف الاستماع.'};

// V0.55: refine the 17 unresolved cards with local neighboring trials;
// listening decisions are separate audit notes and never modify lesson data.
function metric55(w){const c=w?.comparison;return c?c.matched+'/'+c.expectedWords+' كلمة · تعديلات '+c.edits+' · تشابه '+Math.round(c.similarity*100)+'%':'—'}
const refinementLabels55={'neighbor-gap':'الفراغ بين الجمل','track-tail':'نهاية التسجيل','quiet-gap':'فراغ مع صمت','expanded-gap':'سياق الفراغ الموسع','quiet-adjustment':'حدود قرب الصمت','neighbor-edge':'حد مشترك مع الجار','two-neighbor-edges':'حدود الجارين','joint-seam':'حد مشترك تجريبي','joint-alternative':'بديل مشترك','local-context':'سياق محلي'};
function renderRefinement55(report){
 const out=$('track55-status'),list=$('track55-rows');list.replaceChildren();
 out.textContent=(report.stopped?'توقف الفحص — يمكن الاستئناف في الجلسة نفسها. ':'انتهى تدقيق الحدود المحلي. ')+'النوافذ '+report.processedWindows+'/'+report.plannedWindows+'؛ استُبقي '+report.unchanged+'؛ بديل للبطاقات المحددة سابقًا '+report.revised+'؛ اقتراح للبطاقات غير المحسومة سابقًا '+report.recovered+'/17؛ غير محسوم '+report.unresolved+'؛ غير متاح '+report.unavailable+'؛ أخطاء '+report.errors+'. لا تعديل للبطاقات أو النتائج.';
 const add=(parent,tag,txt,cls='')=>{const e=document.createElement(tag);e.className=cls;e.textContent=txt;parent.append(e);return e};
 for(const t of report.tracks){
  const block=document.createElement('details');block.className='reference-audit';list.append(block);
  add(block,'summary',t.trackId+' · '+t.rows.filter(r=>r.status==='recovered').length+' اقتراح جديد · '+t.rows.filter(r=>r.status==='unresolved').length+' غير محسوم');
  if(t.error)add(block,'p',t.error,'note');
  for(const r of t.rows.filter(x=>x.target||x.neighbor)){
   const b=document.createElement('details');b.className='compare-card';block.append(b);
   add(b,'summary',r.id+' · '+({unchanged:'إبقاء',revised:'بديل للمراجعة',recovered:'اقتراح جديد للمراجعة',unresolved:'غير محسوم'}[r.status]));
   const tx=add(b,'p',r.text,'transcript');tx.dir='ltr';
   function listen(w,label){const button=add(b,'button',label);button.onclick=()=>playRefinement55(r.id,w)}
   add(b,'p','الأصلي '+r.saved.start.toFixed(2)+'–'+r.saved.end.toFixed(2)+' ث · '+metric55(r.saved),'note');listen(r.saved,'استمع بالحدود الأصلية');
   if(r.previous){add(b,'p','اختيار V0.54 · '+r.previous.start.toFixed(2)+'–'+r.previous.end.toFixed(2)+' ث · '+metric55(r.previous),'note');listen(r.previous,'استمع إلى اختيار V0.54')}
   if(r.selected){add(b,'strong','اختيار السلسلة الحالية · '+r.selected.start.toFixed(2)+'–'+r.selected.end.toFixed(2)+' ث');add(b,'p',metric55(r.selected)+' · للمراجعة فقط','note');listen(r.selected,'استمع إلى الاختيار الحالي')}
   for(const c of r.clips){
    add(b,'p',(refinementLabels55[c.source]||c.source)+' · '+c.start.toFixed(2)+'–'+c.end.toFixed(2)+' ث · '+(c.error||metric55(c))+(c.likelyOther?' · أقرب إلى '+c.likelyOther:'')+(c.duplicate?' · نص مكرر':'')+(c.quietStart?' · صمت عند البداية':'')+(c.quietEnd?' · صمت عند النهاية':''),'note');
    if(c.text){const p=add(b,'p',c.text,'transcript');p.dir='ltr'}
    if(!c.error)listen(c,'استمع إلى النافذة التجريبية');
   }
  }
 }
}
function refreshReview55(){
 const previous=track55Queue[track55Cursor]?.id;
 track55Queue=track55Plan?reviewQueue55(track55Plan,track55Report):[];
 const i=track55Queue.findIndex(r=>r.id===previous);
 track55Cursor=i>=0?i:0;renderReview55();
}
function renderReview55(){
 const r=track55Queue[track55Cursor];
 $('track55-review-panel').hidden=!r;
 if(!r)return;
 const done=track55Queue.filter(x=>track55Notes.has(x.reviewKey)).length;
 $('track55-review-count').textContent=(track55Cursor+1)+' / '+track55Queue.length+' · تمت كتابة ملاحظات '+done+' / '+track55Queue.length;
 $('track55-review-id').textContent=r.id;$('track55-review-text').textContent=r.text;
 $('track55-review-original').textContent='الأصلي '+r.saved.start.toFixed(2)+'–'+r.saved.end.toFixed(2)+' ث · '+metric55(r.saved);
 $('track55-review-proposed').textContent='المقترح '+r.selected.start.toFixed(2)+'–'+r.selected.end.toFixed(2)+' ث · '+metric55(r.selected);
 const different=r.previous&&(r.previous.start!==r.selected.start||r.previous.end!==r.selected.end);
 $('track55-review-v54').hidden=!different;
 $('track55-review-v54-info').hidden=!different;
 $('track55-review-v54-info').textContent=different?'اختيار V0.54 '+r.previous.start.toFixed(2)+'–'+r.previous.end.toFixed(2)+' ث · '+metric55(r.previous):'';
 $('track55-review-judgment').value=track55Notes.get(r.reviewKey)?.judgment||'';
 $('track55-review-note').value=track55Notes.get(r.reviewKey)?.note||'';
 $('track55-review-result').textContent=track55Notes.has(r.reviewKey)?'ملاحظة محفوظة للتقرير في هذه الجلسة.':'لم تُسجل ملاحظة لهذا المقطع.';
 setControls();
}
function reviewStep55(step){
 if(!isAdmin()||busy||recording||starting||preparing||!track55Queue.length)return;
 clearPriorityAudio();track55Cursor=Math.max(0,Math.min(track55Queue.length-1,track55Cursor+step));renderReview55();
}
$('track55-review-prev').onclick=()=>reviewStep55(-1);
$('track55-review-next').onclick=()=>reviewStep55(1);
$('track55-review-save').onclick=()=>{
 if(!isAdmin()||busy||recording||starting||preparing)return;
 const r=track55Queue[track55Cursor];if(!r)return;
 const judgment=$('track55-review-judgment').value,note=$('track55-review-note').value.trim().slice(0,500);
 if(!['complete','previous-extra','next-extra','both-extra','start-missing','end-missing','both-missing','uncertain'].includes(judgment)){$('track55-review-result').textContent='اختر الحكم السمعي أولًا.';return}
 track55Notes.set(r.reviewKey,{id:r.id,trackId:r.trackId,start:r.selected.start,end:r.selected.end,judgment,note,date:new Date().toISOString(),kind:'manual-listening-opinion-not-applied'});
 renderReview55();
};
$('track55-review-clear').onclick=()=>{
 if(!isAdmin()||busy||recording||starting||preparing)return;
 const r=track55Queue[track55Cursor];if(!r)return;
 track55Notes.delete(r.reviewKey);renderReview55();
};
$('track55-review-play-original').onclick=()=>{const r=track55Queue[track55Cursor];if(r)void playRefinement55(r.id,r.saved)};
$('track55-review-play-proposed').onclick=()=>{const r=track55Queue[track55Cursor];if(r)void playRefinement55(r.id,r.selected)};
$('track55-review-v54').onclick=()=>{const r=track55Queue[track55Cursor];if(r?.previous)void playRefinement55(r.id,r.previous)};
$('track55-review-open').onclick=async()=>{
 if(!isAdmin()||busy||recording||starting||preparing||!restored||!ipaPriorityReport)return;
 const ticket=adminTicket();
 busy=true;setControls();
 try{
  if(!track55Plan)track55Plan=await planRefinement55(lessons,{invalid:invalidMode});
  requireAdmin(ticket);
  if(!track55Plan.some(t=>!t.error))throw Error('لا يوجد تسجيل مطابق لقائمة المراجعة');
 }catch(e){$('track55-status').textContent='تعذر فتح قائمة المراجعة: '+e.message;return}
 finally{busy=false;setControls();void pump()}
 refreshReview55();
};
$('track55-run').onclick=async()=>{
 if(asrModel!=='base'||!isAdmin()||busy||recording||starting||preparing||!ready||!restored||!asrReady||asrLoading||asrSwitching||activeJob||queueCount()>0||!ipaPriorityReport)return;
 const ticket=adminTicket(),out=$('track55-status');
 if(track55Report&&!track55Report.stopped){
  if(!confirm('هل تريد إعادة تحليل الحدود المحلية؟ صدّر التقرير السابق أولًا إن احتجت إليه.'))return;
  track55Report=null;track55Plan=null;
 }
 cancelAutoAdvance();feedback.stopSound();clearRef();clearOriginalTrack();clearPriorityAudio();bookModule?.pause();$('own-audio').pause();
 track55Running=true;track55Stop=false;busy=true;compareRunning=true;out.textContent='جارٍ مطابقة البطاقات مع تقرير V0.54 والأرشيف…';setControls();
 const reader=createTrack53Reader();
 try{
  if(!track55Plan)track55Plan=await planRefinement55(lessons,{invalid:invalidMode});
  const result=await runRefinement55(track55Plan,{prior:track55Report,getAudio:reader.read,verify,compare:compareSmart,stop:()=>track55Stop||adminTicket()!==ticket||!ready||!asrReady||asrModel!=='base',
   onStep:({processed,total,trackId,id,win})=>{out.textContent='النوافذ '+processed+'/'+total+' · '+trackId+' · '+id+' · '+(refinementLabels55[win.source]||win.source)}});
  track55Report={...result,date:new Date().toISOString()};
  renderRefinement55(track55Report);
 }catch(e){out.textContent='تعذر تدقيق الحدود المحلية: '+e.message}
 finally{reader.release();track55Running=false;compareRunning=false;busy=false;setControls();void pump()}
 if(isAdmin()&&adminTicket()===ticket)refreshReview55();
};
$('track55-stop').onclick=()=>{if(track55Running){track55Stop=true;$('track55-stop').disabled=true;$('track55-status').textContent='سيتم التوقف بعد التحليل الحالي.'}};
async function playRefinement55(id,w){
 if(!isAdmin()||busy||recording||starting||preparing||!restored)return;
 const t=track55Plan?.find(t=>!t.error&&t.rows.some(r=>r.id===id)),item=t?.rows.find(r=>r.id===id),l=lessons.find(x=>x.id===id);
 const row=track55Report?.tracks?.flatMap(t=>t.rows).find(r=>r.id===id);
 const allowed=item?[item.saved,item.selected,...item.alternatives,...(row?.clips||[]).filter(c=>!c.error)]:[];
 if(!l||l!==item?.lesson||!trackAuditScope53(l)||!allowed.some(x=>x&&x.start===w.start&&x.end===w.end))return;
 const ticket=adminTicket();cancelAutoAdvance();feedback.stopSound();clearRef();clearOriginalTrack();clearPriorityAudio();bookModule?.pause();$('own-audio').pause();
 const token=++priorityToken;priorityPending=true;const status=$('track55-listen-status');status.textContent='جارٍ قراءة الصوت الأصلي…';
 try{
  const local=await getChapterAudio(l.trackId);if(token!==priorityToken)return;requireAdmin(ticket);
  if(!local||local.hash!==l.hash||!(local.blob instanceof Blob))throw Error('الأرشيف المطابق غير متاح');
  if(busy||recording||starting||preparing)throw Error('انتظر انتهاء المهمة الحالية');
  priorityAudio=new Audio();priorityAudioURL=URL.createObjectURL(local.blob);priorityAudio.src=priorityAudioURL;
  const finish=message=>{if(token===priorityToken){clearPriorityAudio();status.textContent=message}};
  priorityPlayback=originalPlayback(priorityAudio,{start:w.start,end:w.end,speed:1,repeat:1,onDone:()=>finish('انتهى الاستماع؛ لا تغيير للحدود.'),onError:e=>finish('تعذر الاستماع: '+e.message)});
  priorityPending=false;status.textContent=w.start.toFixed(2)+'–'+w.end.toFixed(2)+' ث';priorityPlayback.start();
 }catch(e){if(token===priorityToken){clearPriorityAudio();status.textContent='تعذر الاستماع: '+e.message}}
}
$('track55-listen-stop').onclick=()=>{if(!isAdmin())return;clearPriorityAudio();$('track55-listen-status').textContent='توقف الاستماع.'};

// V0.57: direct listening review from the completed dual-model report.
// Draft decisions and applied overrides are persisted independently of attempts.
function review57Available(){return isAdmin()&&!busy&&!recording&&!starting&&!preparing&&restored&&!activeJob&&!queueCount()&&!asrSwitching&&!asrLoading&&!loading&&!bookLoading}
function review57Row(){return review57Rows[review57Cursor]}
function review57State(){return state57(saved.boundary57)}
function review57Window(){return {start:$('track57-start').value===''?NaN:Number($('track57-start').value),end:$('track57-end').value===''?NaN:Number($('track57-end').value)}}
function key57(r,w){return r.id+':'+w.start.toFixed(3)+':'+w.end.toFixed(3)}
function valid57(r,w){return r&&Number.isFinite(w.start)&&Number.isFinite(w.end)&&w.start>=0&&w.end<=r.duration&&w.end-w.start>=.12&&w.end-w.start<=20}
function review57Controls(){
 const ok=review57Available(),r=review57Row(),s=review57State();
 $('track57-open').disabled=!ok;
 $('track57-export').disabled=!isAdmin()||busy||recording||starting||preparing;
 $('track57-reset').disabled=!ok||!Object.keys(s.applied).length;
 $('track57-commit').disabled=!ok||!review57Plan||!Object.keys(s.drafts).length||conflicts57(review57Plan,s).length>0;
 $('track57-mode').disabled=!ok||!review57Plan;
 for(const id of ['track57-candidate','track57-start','track57-end','track57-listen','track57-original','track57-context','track57-note','track57-defer','track57-remove'])$(id).disabled=!ok||!r;
 $('track57-stage').disabled=!ok||!r||!valid57(r,review57Window())||review57Heard!==key57(r,review57Window());
 $('track57-prev').disabled=!ok||review57Cursor<=0;
 $('track57-next').disabled=!ok||review57Cursor>=review57Rows.length-1;
 $('track57-stop').disabled=!isAdmin()||!r;
}
function review57Save(next){
 // Same atomic storage write as the existing card import; never change history,
 // source cards, archive records, model caches or saved recordings.
 const updated={...saved,boundary57:next};
 try{localStorage.setItem(KEY,JSON.stringify(updated))}catch{throw Error('تعذر الحفظ المحلي؛ لم تتغير البيانات.')}
 saved=updated;
}
function review57Stats(){
 const s=review57State(),issues=review57Plan?conflicts57(review57Plan,s):[];
 const count=Object.keys(s.drafts).length,applied=Object.keys(s.applied).length;
 $('track57-summary').textContent='مراجعة V0.56: 5 غير محسومة + 3 مستدركة + 1 حد مجاور معدّل · '+count+' جاهزة للاعتماد · '+applied+' معتمدة محليًا · '+Object.keys(s.notes).length+' ملاحظة.';
 const box=$('track57-conflicts');box.replaceChildren();
 for(const x of issues){
  const p=document.createElement('p');p.className='note';p.textContent=x.ids.join(' / ')+' — '+x.reason+(x.seconds?' '+x.seconds.toFixed(3)+' ث':'');box.append(p);
  for(const id of x.ids)if(review57Plan?.some(t=>t.rows.some(r=>r.id===id))){
   const b=document.createElement('button');b.textContent='راجع '+id;b.onclick=()=>review57Jump(id);box.append(b);
  }
 }
 if(!issues.length&&count)box.textContent='لا يوجد تداخل بين الحدود المعلقة والبطاقات المجاورة الحالية؛ يمكنك الاعتماد.';
 review57Controls();
}
function review57Jump(id){
 if(!review57Available()||!review57Plan)return;
 clearPriorityAudio();$('track57-mode').value='all';review57Rows=reviewRows57(review57Plan,'all');review57Cursor=Math.max(0,review57Rows.findIndex(r=>r.id===id));render57();
}
function refresh57(){
 clearPriorityAudio();review57Rows=reviewRows57(review57Plan||[],$('track57-mode').value);review57Cursor=0;render57();
}
function render57(){
 const r=review57Row(),s=review57State();review57Heard=null;
 $('track57-panel').hidden=!r;
 if(!r){review57Stats();return}
 $('track57-count').textContent=(review57Cursor+1)+' / '+review57Rows.length+' · '+({unresolved:'غير محسومة',recovered:'مستدركة',revised:'حد مجاور معدّل',unchanged:'اقتراح سابق'}[r.status]);
 $('track57-id').textContent=r.id;$('track57-text').textContent=r.text;
 const options=candidates57(r),select=$('track57-candidate');select.replaceChildren();review57Options=options;
 const first=document.createElement('option');first.value='custom';first.textContent='حدود يدوية';select.append(first);
 options.forEach((w,i)=>{const o=document.createElement('option');o.value=String(i);o.textContent=w.label+' · '+w.start.toFixed(3)+'–'+w.end.toFixed(3)+' ث';select.append(o)});
 const pending=s.drafts[r.id]||s.applied[r.id];
 const best=r.status==='unresolved'?options.find(w=>w.rank>0)||options[0]:options[0];
 const w=pending||best||r.saved;
 const i=options.findIndex(x=>x.start===w.start&&x.end===w.end);
 select.value=i<0?'custom':String(i);$('track57-start').value=String(w.start);$('track57-end').value=String(w.end);
 $('track57-start').max=String(r.duration);$('track57-end').max=String(r.duration);
 $('track57-note').value=s.notes[r.id]?.note||'';
 $('track57-result').textContent=s.drafts[r.id]?'محفوظة في قائمة الاعتماد؛ لم تتغير البطاقة.':s.applied[r.id]?'معتمدة محليًا؛ يمكن إعادة مراجعتها.':'لم يعتمد هذا المقطع بعد.';
 $('track57-listen-status').textContent='';
 const t=review57Plan.find(t=>t.trackId===r.trackId),at=t.rows.indexOf(r),neighbors=$('track57-neighbors');neighbors.replaceChildren();
 for(const [label,n] of [['السابقة',t.rows[at-1]],['التالية',t.rows[at+1]]])if(n){
  const nw=proposed57(n,s),p=document.createElement('p');p.className='note';p.textContent=label+' · '+n.id+' · '+nw.start.toFixed(3)+'–'+nw.end.toFixed(3)+' ث';neighbors.append(p);
  const tx=document.createElement('p');tx.dir='ltr';tx.className='transcript';tx.textContent=n.text;neighbors.append(tx);
  const b=document.createElement('button');b.textContent='راجع البطاقة '+label;b.onclick=()=>review57Jump(n.id);neighbors.append(b);
 }
 review57Stats();
}
async function archive57(t){
 const local=await getChapterAudio(t.trackId);
 if(!local||!(local.blob instanceof Blob)||local.hash!==t.hash)throw Error('الأرشيف الأصلي المطابق غير متاح: '+t.trackId);
 const bytes=await crypto.subtle.digest('SHA-256',await local.blob.arrayBuffer());
 const hash=Array.from(new Uint8Array(bytes),n=>n.toString(16).padStart(2,'0')).join('');
 if(hash!==t.hash)throw Error('بصمة التسجيل غير مطابقة: '+t.trackId);
 return local;
}
$('track57-open').onclick=async()=>{
 if(!review57Available())return;
 const ticket=adminTicket();busy=true;setControls();$('track57-status').textContent='جارٍ مطابقة تقرير V0.56 والأرشيف الأصلي…';
 try{
  const plan=await planReview57(lessons,{invalid:invalidMode});
  for(const t of plan.filter(t=>!t.error))try{await archive57(t)}catch(e){t.error=e.message;t.rows=[]}
  requireAdmin(ticket);review57Plan=plan;$('track57-status').textContent=plan.filter(t=>!t.error).length+'/3 تسجيلات مطابقة · '+plan.filter(t=>!t.error).reduce((n,t)=>n+t.rows.length,0)+'/74 بطاقة؛ لا يلزم تشغيل المحركين.'+(plan.some(t=>t.error)?' · '+plan.filter(t=>t.error).map(t=>t.error).join('؛ '):'');
  refresh57();
 }catch(e){$('track57-status').textContent=e.message}
 finally{busy=false;setControls();void pump()}
};
$('track57-mode').onchange=()=>{if(review57Available())refresh57()};
for(const [id,delta] of [['track57-prev',-1],['track57-next',1]])$(id).onclick=()=>{if(!review57Available())return;clearPriorityAudio();review57Cursor=Math.max(0,Math.min(review57Rows.length-1,review57Cursor+delta));render57()};
function invalidate57(){review57Heard=null;clearPriorityAudio();$('track57-listen-status').textContent='استمع إلى الحدود المختارة كاملة قبل حفظها.';review57Controls()}
$('track57-candidate').onchange=()=>{const v=$('track57-candidate').value,w=review57Options[Number(v)];if(v!=='custom'&&w){$('track57-start').value=String(w.start);$('track57-end').value=String(w.end)}invalidate57()};
for(const id of ['track57-start','track57-end'])$(id).oninput=()=>{$('track57-candidate').value='custom';invalidate57()};
async function listen57(r,w,confirmable=false){
 if(!review57Available()||!r||!valid57(r,w)){$('track57-listen-status').textContent='راجع بداية المقطع ونهايته.';return}
 const ticket=adminTicket();review57Heard=null;cancelAutoAdvance();feedback.stopSound();clearRef();clearOriginalTrack();clearPriorityAudio();bookModule?.pause();$('own-audio').pause();
 const token=++priorityToken;priorityPending=true;review57Controls();const out=$('track57-listen-status');out.textContent='جارٍ قراءة الصوت الأصلي…';
 try{
  const local=await archive57(r);if(token!==priorityToken)return;requireAdmin(ticket);
  if(!review57Available()||review57Row()!==r)throw Error('تغيرت حالة المراجعة');
  priorityAudio=new Audio();priorityAudioURL=URL.createObjectURL(local.blob);priorityAudio.src=priorityAudioURL;
  const finish=(message,heard=false)=>{if(token===priorityToken){clearPriorityAudio();if(heard&&confirmable&&review57Row()===r&&key57(r,review57Window())===key57(r,w))review57Heard=key57(r,w);out.textContent=message;review57Controls()}};
  priorityPlayback=originalPlayback(priorityAudio,{start:w.start,end:w.end,speed:1,repeat:1,onDone:()=>finish(confirmable?'انتهى الاستماع؛ احفظ فقط إذا سمعت الجملة كاملة دون زيادة.':'انتهى الاستماع للمقارنة.',true),onError:e=>finish('تعذر الاستماع: '+e.message)});
  priorityPending=false;out.textContent=w.start.toFixed(3)+'–'+w.end.toFixed(3)+' ث';priorityPlayback.start();
 }catch(e){if(token===priorityToken){clearPriorityAudio();out.textContent='تعذر الاستماع: '+e.message;review57Controls()}}
}
$('track57-listen').onclick=()=>void listen57(review57Row(),review57Window(),true);
$('track57-original').onclick=()=>{const r=review57Row();if(r)void listen57(r,r.saved)};
$('track57-context').onclick=()=>{const r=review57Row(),t=review57Plan?.find(t=>t.trackId===r?.trackId);if(!t||!r)return;const at=t.rows.indexOf(r),w=review57Window(),s=review57State();if(!valid57(r,w))return;const a=t.rows[at-1],b=t.rows[at+1];void listen57(r,{start:Math.max(0,Math.min(w.start,a?proposed57(a,s).start:w.start-1)),end:Math.min(r.duration,Math.max(w.end,b?proposed57(b,s).end:w.end+1))})};
$('track57-stop').onclick=()=>{clearPriorityAudio();review57Heard=null;$('track57-listen-status').textContent='توقف الاستماع.';review57Controls()};
$('track57-stage').onclick=()=>{
 const r=review57Row(),w=review57Window();if(!review57Available()||!r||!valid57(r,w)||review57Heard!==key57(r,w))return;
 try{const d=makeDraft57(r,w),s=review57State();review57Save({...s,drafts:{...s.drafts,[r.id]:d},notes:{...s.notes,[r.id]:{judgment:'complete',note:$('track57-note').value.trim().slice(0,500),date:d.date}}});$('track57-result').textContent='حُفظت الحدود للمراجعة؛ لم تُطبّق بعد.';review57Heard=null;review57Stats()}
 catch(e){$('track57-result').textContent=e.message}
};
$('track57-defer').onclick=()=>{
 const r=review57Row();if(!review57Available()||!r)return;
 try{const s=review57State();review57Save({...s,notes:{...s.notes,[r.id]:{judgment:'uncertain',note:$('track57-note').value.trim().slice(0,500),date:new Date().toISOString()}}});$('track57-result').textContent='حُفظت الملاحظة فقط؛ لا تعديل للحدود.';review57Stats()}catch(e){$('track57-result').textContent=e.message}
};
$('track57-remove').onclick=()=>{
 const r=review57Row();if(!review57Available()||!r)return;
 try{const s=review57State(),drafts={...s.drafts};delete drafts[r.id];review57Save({...s,drafts});render57()}catch(e){$('track57-result').textContent=e.message}
};
function rebuild57(){const id=current()?.id;rebuildAuto(autoLex);index=Math.max(0,lessons.findIndex(l=>l.id===id));buildLessonList();render()}
$('track57-commit').onclick=async()=>{
 if(!review57Available()||!review57Plan)return;
 const s=review57State(),ticket=adminTicket(),count=Object.keys(s.drafts).length;
 if(!count||!confirm('اعتماد '+count+' حدًا تم الاستماع إليه؟ تبقى التسجيلات والبطاقات الأصلية وسجل النتائج محفوظة.'))return;
 clearPriorityAudio();busy=true;setControls();
 try{
  const plan=await planReview57(lessons,{invalid:invalidMode});
  for(const t of plan.filter(t=>t.rows.some(r=>s.drafts[r.id])))await archive57(t);
  requireAdmin(ticket);
  const next=commit57(plan,s);review57Save(next);rebuild57();
  $('track57-status').textContent='اعتمدت '+count+' بطاقة محليًا؛ لم تُمس التسجيلات أو النتائج السابقة.';render57();
 }catch(e){$('track57-status').textContent='تعذر الاعتماد: '+e.message}
 finally{busy=false;setControls();void pump()}
};
$('track57-reset').onclick=()=>{
 if(!review57Available()||!confirm('أعد جميع الحدود المعتمدة في V0.57 إلى الأصل وأبق الملاحظات والنتائج؟ ستُزال المسودات أيضًا.'))return;
 try{clearPriorityAudio();const s=review57State();review57Save({...s,applied:{},drafts:{}});rebuild57();$('track57-status').textContent='عادت الحدود الأصلية؛ النتائج السابقة محفوظة.';render57()}catch(e){$('track57-status').textContent=e.message}
};
function report57(){
 const s=review57State();return {kind:'letz-drill-boundary-review-v57',date:new Date().toISOString(),cardCount:lessons.length,baseline:evidence57Summary,...s,conflicts:review57Plan?conflicts57(review57Plan,s):null,tracks:review57Plan?.map(t=>({trackId:t.trackId,hash:t.hash,error:t.error,cardCount:t.rows.length}))||[]};
}
$('track57-export').onclick=()=>{if(!isAdmin()||busy||recording||starting||preparing)return;const u=URL.createObjectURL(new Blob([JSON.stringify(report57(),null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=u;a.download='Letz-Drill-Boundary-Review-V057.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),5000)};

// V0.56: same physical reference windows for Base and optional Small;
// separate model evidence and opinions. No write to cards, IPA or results.
const finalKinds56={target:'نافذة البطاقة',context:'سياق الجمل المتجاورة (للتشخيص فقط)','shared-seam':'حد مشترك مع البطاقة المجاورة'};
function renderFinal56(report){
 const out=$('track56-status'),list=$('track56-rows');list.replaceChildren();
 const modelLine=Object.entries(report.models).map(([m,v])=>modelName(m)+': '+v.processedWindows+'/'+v.plannedWindows+'، أخطاء '+v.errors+(v.stopped?' (متوقف)':'')).join(' · ');
 out.textContent=(modelLine||'لم يبدأ اختبار المحركات')+' · اختيارات V0.55 محفوظة '+(report.unchanged+report.revised)+'/66؛ بديل للحدود '+report.revised+'؛ اقتراح جديد '+report.recovered+'/8؛ غير محسوم '+report.unresolved+'؛ غير متاح '+report.unavailable+'؛ نوافذ مقارنة بين المحركين '+report.comparedWindows+'. كل النتائج إرشادية.';
 const add=(parent,tag,txt,cls='')=>{const e=document.createElement(tag);e.className=cls;e.textContent=txt;parent.append(e);return e};
 const labels={'not-compared':'لم تكتمل المقارنة','both-exact':'تطابق كتابي لدى المحركين','base-exact':'Base تطابق كامل','small-exact':'Small تطابق كامل','similar-metrics':'مؤشرات متقاربة؛ ليست تحققًا سمعيًا','different':'اختلاف المحركين'};
 for(const t of report.tracks){
  const block=document.createElement('details');block.className='reference-audit';list.append(block);
  add(block,'summary',t.trackId+' · '+t.rows.filter(r=>r.status==='recovered').length+' اقتراح جديد · '+t.rows.filter(r=>r.status==='unresolved').length+' غير محسوم');
  if(t.error)add(block,'p',t.error,'note');
  for(const r of t.rows.filter(x=>x.target||x.windows.length)){
   const b=document.createElement('details');b.className='compare-card';block.append(b);
   add(b,'summary',r.id+' · '+({unchanged:'إبقاء',revised:'بديل للمراجعة',recovered:'اقتراح جديد للمراجعة',unresolved:'غير محسوم'}[r.status]));
   const tx=add(b,'p',r.text,'transcript');tx.dir='ltr';
   function listen(w,label){const button=add(b,'button',label);button.onclick=()=>playFinal56(r.id,w)}
   add(b,'p','الأصلي '+r.saved.start.toFixed(2)+'–'+r.saved.end.toFixed(2)+' ث · '+metric55(r.saved),'note');listen(r.saved,'استمع بالحدود الأصلية');
   if(r.previous){add(b,'p','اختيار V0.55 · '+r.previous.start.toFixed(2)+'–'+r.previous.end.toFixed(2)+' ث · '+metric55(r.previous),'note');listen(r.previous,'استمع إلى اختيار V0.55')}
   if(r.selected){add(b,'strong','اختيار السلسلة الحالية · '+r.selected.start.toFixed(2)+'–'+r.selected.end.toFixed(2)+' ث');add(b,'p',metric55(r.selected)+(r.selected.evidence==='small-proposal'?' · اقتراح Small فقط؛ يحتاج استماعًا':' · للمراجعة فقط'),'note');listen(r.selected,'استمع إلى الاختيار الحالي')}
   for(const c of r.comparisons){
    const d=document.createElement('details');d.className='reference-audit';b.append(d);
    add(d,'summary',(finalKinds56[c.kind]||c.kind)+' · '+c.start.toFixed(2)+'–'+c.end.toFixed(2)+' ث · '+labels[c.status]);
    const tests=r.tests.filter(w=>w.start===c.start&&w.end===c.end&&w.kind===c.kind);
    for(const w of tests){
     add(d,'p',modelName(w.model)+' · '+(w.error||metric55(w))+(w.likelyOther?' · أقرب إلى '+w.likelyOther:'')+(w.duplicate?' · نص مكرر':''),'note');
     if(w.text){const p=add(d,'p',w.text,'transcript');p.dir='ltr'}
    }
    if(tests.some(w=>!w.error))listen(c,'استمع إلى النافذة نفسها');
   }
  }
 }
}
function refreshReview56(){
 const previous=track56Queue[track56Cursor]?.id,mode=$('track56-review-mode').value;
 const all=track56Plan?reviewQueue56(track56Plan,track56Report,true):[];
 track56Queue=all.filter(r=>mode==='unresolved'?r.unresolved:!r.unresolved);
 $('track56-review-summary').textContent='مقاطع مقترحة للمراجعة: '+all.filter(r=>!r.unresolved).length+'؛ حالات غير محسومة للاستماع: '+all.filter(r=>r.unresolved).length+'.';
 const i=track56Queue.findIndex(r=>r.id===previous);
 track56Cursor=i>=0?i:0;renderReview56();
}
function renderReview56(){
 const r=track56Queue[track56Cursor];
 $('track56-review-panel').hidden=!r;
 if(!r)return;
 const done=track56Queue.filter(x=>track56Notes.has(x.reviewKey)).length;
 $('track56-review-count').textContent=(track56Cursor+1)+' / '+track56Queue.length+' · تمت كتابة ملاحظات '+done+' / '+track56Queue.length;
 $('track56-review-id').textContent=r.id+(r.unresolved?' · غير محسوم — للاستماع فقط':'');$('track56-review-text').textContent=r.text;
 $('track56-review-original').textContent='الأصلي '+r.saved.start.toFixed(2)+'–'+r.saved.end.toFixed(2)+' ث · '+metric55(r.saved);
 $('track56-review-proposed').textContent=(r.unresolved?'نافذة محتملة غير معتمدة ':'المقترح ')+r.selected.start.toFixed(2)+'–'+r.selected.end.toFixed(2)+' ث · '+metric55(r.selected);
 const different=r.previous&&(r.previous.start!==r.selected.start||r.previous.end!==r.selected.end);
 $('track56-review-v55').hidden=!different;
 $('track56-review-v55-info').hidden=!different;
 $('track56-review-v55-info').textContent=different?'اختيار V0.55 '+r.previous.start.toFixed(2)+'–'+r.previous.end.toFixed(2)+' ث · '+metric55(r.previous):'';
 $('track56-review-judgment').value=track56Notes.get(r.reviewKey)?.judgment||'';
 $('track56-review-note').value=track56Notes.get(r.reviewKey)?.note||'';
 $('track56-review-result').textContent=track56Notes.has(r.reviewKey)?'ملاحظة محفوظة للتقرير في هذه الجلسة.':'لم تُسجل ملاحظة لهذا المقطع.';
 setControls();
}
function reviewStep56(step){
 if(!isAdmin()||busy||recording||starting||preparing||!track56Queue.length)return;
 clearPriorityAudio();track56Cursor=Math.max(0,Math.min(track56Queue.length-1,track56Cursor+step));renderReview56();
}
$('track56-review-prev').onclick=()=>reviewStep56(-1);
$('track56-review-next').onclick=()=>reviewStep56(1);
$('track56-review-mode').onchange=()=>{if(!isAdmin()||busy||recording||starting||preparing)return;clearPriorityAudio();refreshReview56()};
$('track56-review-save').onclick=()=>{
 if(!isAdmin()||busy||recording||starting||preparing)return;
 const r=track56Queue[track56Cursor];if(!r)return;
 const judgment=$('track56-review-judgment').value,note=$('track56-review-note').value.trim().slice(0,500);
 if(!['complete','previous-extra','next-extra','both-extra','start-missing','end-missing','both-missing','uncertain'].includes(judgment)){$('track56-review-result').textContent='اختر الحكم السمعي أولًا.';return}
 track56Notes.set(r.reviewKey,{id:r.id,trackId:r.trackId,start:r.selected.start,end:r.selected.end,unresolved:r.unresolved,judgment,note,date:new Date().toISOString(),kind:'manual-listening-opinion-not-applied'});
 renderReview56();
};
$('track56-review-clear').onclick=()=>{
 if(!isAdmin()||busy||recording||starting||preparing)return;
 const r=track56Queue[track56Cursor];if(!r)return;
 track56Notes.delete(r.reviewKey);renderReview56();
};
$('track56-review-play-original').onclick=()=>{const r=track56Queue[track56Cursor];if(r)void playFinal56(r.id,r.saved)};
$('track56-review-play-proposed').onclick=()=>{const r=track56Queue[track56Cursor];if(r)void playFinal56(r.id,r.selected)};
$('track56-review-v55').onclick=()=>{const r=track56Queue[track56Cursor];if(r?.previous)void playFinal56(r.id,r.previous)};
$('track56-review-open').onclick=async()=>{
 if(!isAdmin()||busy||recording||starting||preparing||!restored||!ipaPriorityReport)return;
 const ticket=adminTicket();
 busy=true;setControls();
 try{
  if(!track56Plan)track56Plan=await planFinal56(lessons,{invalid:invalidMode});
  requireAdmin(ticket);
  if(!track56Plan.some(t=>!t.error))throw Error('لا يوجد تسجيل مطابق لقائمة المراجعة');
 }catch(e){$('track56-status').textContent='تعذر فتح قائمة المراجعة: '+e.message;return}
 finally{busy=false;setControls();void pump()}
 refreshReview56();
};
$('track56-run').onclick=async()=>{
 if(!['base','small'].includes(asrModel)||!isAdmin()||busy||recording||starting||preparing||!ready||!restored||!asrReady||asrLoading||asrSwitching||activeJob||queueCount()>0||!ipaPriorityReport)return;
 const model=asrModel,ticket=adminTicket(),out=$('track56-status');
 const old=track56Models[model];
 if(old&&!old.stopped&&!old.errors){
  if(!confirm('هل تريد إعادة اختبار '+modelName(model)+'؟ ستبقى نتائج المحرك الآخر في هذه الجلسة.'))return;
  delete track56Models[model];
 }
 cancelAutoAdvance();feedback.stopSound();clearRef();clearOriginalTrack();clearPriorityAudio();bookModule?.pause();$('own-audio').pause();
 track56Running=true;track56Stop=false;busy=true;compareRunning=true;out.textContent='جارٍ مطابقة البطاقات مع تقرير V0.55 والأرشيف…';setControls();
 const reader=createTrack53Reader();
 try{
  if(!track56Plan)track56Plan=await planFinal56(lessons,{invalid:invalidMode});
  const result=await runFinalModel56(track56Plan,{model,prior:track56Models[model],getAudio:reader.read,verify,compare:compareSmart,stop:()=>track56Stop||adminTicket()!==ticket||!ready||!asrReady||asrModel!==model,
   onStep:({processed,total,trackId,id,win})=>{out.textContent=modelName(model)+' · '+processed+'/'+total+' · '+id+' · '+(finalKinds56[win.kind]||win.kind)}});
  track56Models[model]={...result,date:new Date().toISOString()};
  track56Report={...summarizeFinal56(track56Plan,track56Models),date:new Date().toISOString()};
  renderFinal56(track56Report);
 }catch(e){out.textContent='تعذر اختبار الحدود: '+e.message}
 finally{reader.release();track56Running=false;compareRunning=false;busy=false;setControls();void pump()}
 if(isAdmin()&&adminTicket()===ticket)refreshReview56();
};
$('track56-stop').onclick=()=>{if(track56Running){track56Stop=true;$('track56-stop').disabled=true;$('track56-status').textContent='سيتم التوقف بعد التحليل الحالي.'}};
async function playFinal56(id,w){
 if(!isAdmin()||busy||recording||starting||preparing||!restored)return;
 const t=track56Plan?.find(t=>!t.error&&t.rows.some(r=>r.id===id)),item=t?.rows.find(r=>r.id===id),l=lessons.find(x=>x.id===id);
 const row=track56Report?.tracks?.flatMap(t=>t.rows).find(r=>r.id===id);
 const allowed=item?[item.saved,item.selected,...item.best,...(row?.tests||[]).filter(c=>!c.error)]:[];
 if(!l||l!==item?.lesson||!trackAuditScope53(l)||!allowed.some(x=>x&&x.start===w.start&&x.end===w.end))return;
 const ticket=adminTicket();cancelAutoAdvance();feedback.stopSound();clearRef();clearOriginalTrack();clearPriorityAudio();bookModule?.pause();$('own-audio').pause();
 const token=++priorityToken;priorityPending=true;const status=$('track56-listen-status');status.textContent='جارٍ قراءة الصوت الأصلي…';
 try{
  const local=await getChapterAudio(l.trackId);if(token!==priorityToken)return;requireAdmin(ticket);
  if(!local||local.hash!==l.hash||!(local.blob instanceof Blob))throw Error('الأرشيف المطابق غير متاح');
  if(busy||recording||starting||preparing)throw Error('انتظر انتهاء المهمة الحالية');
  priorityAudio=new Audio();priorityAudioURL=URL.createObjectURL(local.blob);priorityAudio.src=priorityAudioURL;
  const finish=message=>{if(token===priorityToken){clearPriorityAudio();status.textContent=message}};
  priorityPlayback=originalPlayback(priorityAudio,{start:w.start,end:w.end,speed:1,repeat:1,onDone:()=>finish('انتهى الاستماع؛ لا تغيير للحدود.'),onError:e=>finish('تعذر الاستماع: '+e.message)});
  priorityPending=false;status.textContent=w.start.toFixed(2)+'–'+w.end.toFixed(2)+' ث';priorityPlayback.start();
 }catch(e){if(token===priorityToken){clearPriorityAudio();status.textContent='تعذر الاستماع: '+e.message}}
}
$('track56-listen-stop').onclick=()=>{if(!isAdmin())return;clearPriorityAudio();$('track56-listen-status').textContent='توقف الاستماع.'};

$('ipa-audit-next').onclick=()=>{
 if(!isAdmin()||busy||recording||starting||preparing)return;
 getIPAAuditor();
 if(!ipaReviewReport?.reviewIds.length)return;
 ipaReviewCursor=(ipaReviewCursor+1)%ipaReviewReport.reviewIds.length;
 const i=lessons.findIndex(l=>l.id===ipaReviewReport.reviewIds[ipaReviewCursor]);if(i>=0){select(i);$('ipa-audit-details').open=true}
};
function showWord(w){if(!autoLex)return;cancelAutoAdvance();const d=lookup(w,autoLex,pilotLessons),l=current(),rec=l?.phonetics?.find(x=>x.w===w);if([2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24].includes(l?.chapter)){d.ar=l.glosses?.[l.text.split(/\s+/).indexOf(w)]||d.ar;d.ipaNote='معنى في سياق البطاقة';}if(l?.autoCard){d.ipa=rec?.ipa||(!l.listeningOnly&&[2,3,4,5].includes(l.reviewRevision)?l.ipa.split(/\s+/)[l.text.split(/\s+/).indexOf(w)]:null);if(rec?.src)d.ipaNote=rec.src}const p=$('auto-word-popup');p.replaceChildren();const close=document.createElement('button');close.textContent='إغلاق';close.onclick=()=>p.hidden=true;const title=document.createElement('strong');title.textContent=w;const q=document.createElement('p');q.textContent=(d.ar||'معنى عربي غير متاح')+(d.ipa?' · ['+d.ipa+']':'');const grammar=document.createElement('p');grammar.textContent=[d.pos,d.lemma].filter(Boolean).join(' · ');p.append(close,title,q,grammar);if(d.ipaNote)p.append(Object.assign(document.createElement('p'),{textContent:d.ipaNote}));if(d.fr){const f=document.createElement('p');f.textContent='Français : '+d.fr;p.append(f)}if(d.verb){const v=document.createElement('p');v.dir='ltr';v.textContent='Infinitiv: '+d.lemma+' · Präsens (hien): '+d.verb[1]+(d.verb[2]?' · Präteritum: '+d.verb[2]:'')+' · Perfekt: '+d.verb[3];p.append(v)}const aw=getIPAAuditor()?.card(l).words.find(x=>x.word===w);if(aw&&aw.status!=='nonword'){const note=document.createElement('p');note.className='note';note.dir='auto';note.textContent=reviewLine(aw);p.append(note)}if(d.id){const a=document.createElement('a');a.textContent='LOD — تفاصيل وتصريف';a.target='_blank';a.rel='noopener';a.href='https://lod.lu/en/entry/'+encodeURIComponent(d.id);p.append(a)}p.hidden=false}
function stopStudyWord58(){
 studyWordToken58++;clearTimeout(studyWordTimer58);studyWordTimer58=null;
 if(studyVoice58){try{globalThis.speechSynthesis?.cancel()}catch{}studyVoice58=false}
 studyWordPlayback58?.stop();studyWordPlayback58=null;
 if(studyWordAudio58){studyWordAudio58.onended=null;studyWordAudio58.onerror=null;studyWordAudio58.pause();studyWordAudio58=null}
 if(studyWordURL58){URL.revokeObjectURL(studyWordURL58);studyWordURL58=null}
 $('study58-stop').disabled=true;
}
$('study58-stop').onclick=()=>{stopStudyWord58();$('study58-word-status').textContent='توقف الصوت.'};
function availableVoice58(){return globalThis.speechSynthesis?.getVoices?.().find(v=>v.localService&&/^lb(?:[-_]|$)/i.test(v.lang))||null}
function renderStudyWords58(l){
 if(!l)return;
 if(studyLocalRef58!==lessons){studyLocalRef58=lessons;studyLocal58=localWordCards58(lessons,x=>!invalidMode(x)&&!x.listeningOnly&&!manualMode(x)&&(x.autoCard?Number.isFinite(x.start)&&Number.isFinite(x.end)&&x.end>x.start:!!x.audio))}
 const lex=autoLex||studyLex58,rows=wordRows58(l,lex,studyLocal58);
 const list=$('study58-word-list');list.replaceChildren();
 $('study58-word-status').textContent='اضغطي على مكبر الصوت بجانب أي كلمة.';
 for(const w of rows){
  const line=document.createElement('div');line.className='study58-word-row';line.dir='ltr';
  const display=document.createElement('span');display.className='study58-word-label';display.lang='lb';display.textContent=w.raw;
  const gloss=document.createElement('span');gloss.className='study58-gloss';gloss.dir='rtl';
  gloss.textContent=w.gloss|| (lex?lookup(w.raw,lex,pilotLessons).ar||'':'');
  const controls=document.createElement('div');controls.className='study58-word-controls';
  let voiceChoice=null;
  if(w.sources.length>1){
   voiceChoice=document.createElement('select');voiceChoice.setAttribute('aria-label','اختيار نطق '+w.raw);
   w.sources.forEach((v,i)=>{const o=document.createElement('option');o.value=String(i);o.textContent='['+v.ipa+']'+(v.meaning?' · '+v.meaning:'');voiceChoice.append(o)});controls.append(voiceChoice);
  }
  const b=document.createElement('button');b.type='button';b.className='study58-play';b.textContent='🔊';b.title='استمعي إلى '+w.raw;b.setAttribute('aria-label',b.title);b.disabled=busy||recording||starting||preparing;
  b.onclick=()=>void playStudyWord58(w,w.sources[Number(voiceChoice?.value)||0],l);
  controls.append(b);line.append(display,gloss,controls);list.append(line);
 }
 if(!lex&&!studyLexPending58&&!studyLexTried58){studyLexPending58=true;studyLexTried58=true;loadLexicon().then(v=>{studyLex58=v;if(current())renderStudyWords58(current())}).catch(()=>{}).finally(()=>{studyLexPending58=false})}
}
async function playStudyWord58(w,source,lesson){
 if(busy||recording||starting||preparing||current()!==lesson)return;
 cancelAutoAdvance();feedback.stopSound();clearRef();clearOriginalTrack();$('own-audio').pause();
 const token=studyWordToken58,out=$('study58-word-status');$('study58-stop').disabled=false;
 const active=()=>token===studyWordToken58&&!document.hidden&&current()===lesson;
 function end(message){if(!active())return;stopStudyWord58();out.textContent=message}
 function fallback(){
  if(!active())return;
  clearTimeout(studyWordTimer58);
  if(studyWordAudio58){studyWordAudio58.onerror=null;studyWordAudio58.onended=null;studyWordAudio58.pause()}
  const voice=availableVoice58();
  if(voice&&globalThis.SpeechSynthesisUtterance){
   const u=new SpeechSynthesisUtterance(w.key);u.lang=voice.lang;u.voice=voice;u.rate=.9;
   studyVoice58=true;out.textContent=w.raw+' — صوت آلي لوكسمبورغي محلي (وليس التسجيل الأصلي).';
   u.onend=()=>end('انتهى الاستماع إلى الصوت الآلي.');u.onerror=()=>end('تعذر الصوت الآلي؛ استمعي إلى الجملة.');
   try{globalThis.speechSynthesis.speak(u);studyWordTimer58=setTimeout(()=>end('انتهت مهلة الصوت الآلي.'),15000);return}catch{}
  }
  end('لا يتوفر تسجيل مستقل لهذه الكلمة الآن. استمعي إلى الجملة الأصلية.');
 }
 const playLocal=async()=>{
  if(!active())return;
  const l=w.local;
  if(!l)return fallback();
  try{
   const a=new Audio();studyWordAudio58=a;
   if(l.autoCard){
    const local=await getChapterAudio(l.trackId);if(!active())return;
    if(!local||local.hash!==l.hash||!(local.blob instanceof Blob))return fallback();
    studyWordURL58=URL.createObjectURL(local.blob);a.src=studyWordURL58;
    out.textContent=w.raw+' — التسجيل الأصلي المحلي.';
    studyWordPlayback58=originalPlayback(a,{start:l.start,end:l.end,ranges:l.reviewV13?.ranges,repeat:1,speed:1,onDone:()=>end('انتهى الاستماع.'),onError:()=>fallback()});
    studyWordPlayback58.start();
   }else{
    a.src=l.audio;a.onended=()=>end('انتهى الاستماع.');a.onerror=fallback;
    out.textContent=w.raw+' — تسجيل أصلي.';
    studyWordTimer58=setTimeout(()=>end('تعذر تحميل التسجيل المستقل.'),18000);
    await a.play();
   }
  }catch{fallback()}
 };
 if(!source)return void playLocal();
 let format=0;
 const playLOD=()=>{
  if(!active())return;
  clearTimeout(studyWordTimer58);if(studyWordAudio58){studyWordAudio58.onerror=null;studyWordAudio58.onended=null;studyWordAudio58.pause()}
  if(format>=2)return void playLocal();
  const a=new Audio();studyWordAudio58=a;
  a.src=format++===0?source.ogg:source.aac;
  const fail=()=>{if(active()&&studyWordAudio58===a){a.onerror=null;a.onended=null;a.pause();playLOD()}};
  a.onerror=fail;a.onended=()=>{if(studyWordAudio58===a)end('انتهى الاستماع إلى نطق LOD.')};
  out.textContent=w.raw+' — نطق بشري من قاموس LOD.';
  studyWordTimer58=setTimeout(fail,18000);try{Promise.resolve(a.play()).catch(fail)}catch{fail()}
 };
 playLOD();
}
function renderStudyResult58(l,row,verification,old){
 const canWords=showWords(l),canIPA=showIPA(l);
 $('practice').dataset.meter58=canWords?'words':canIPA?'ipa':'none';
 const v=learnerFeedback58({result:row,verification,canWords,canIPA,old,threshold:advancePrefs.threshold});
 $('study58-title').textContent=v.title;$('study58-detail').textContent=v.detail;
 const vn=$('study58-variant-note');vn.hidden=!row?.variant58;vn.textContent=row?.variant58?.fallback?'تعذّر استخدام البدائل في هذه المحاولة؛ استُخدم الهدف الأصلي.':row?.variant58?'مرجع IPA لهذه المحاولة: '+row.variant58.count+' بديلًا متوافقًا؛ النتائج السابقة لم تُعد حسابها.':'';
 const reward=$('study58-feedback');
 if(v.celebrate&&row?.id===studyFresh58&&studyCelebrated58!==row.id&&!isAdmin()){
  studyCelebrated58=row.id;reward.classList.toggle('celebrate58',false);reward.classList.toggle('celebrate58',true);
  setTimeout(()=>reward.classList.toggle('celebrate58',false),1600);
 }else if(!v.celebrate)reward.classList.toggle('celebrate58',false);
 $('study58-retry').hidden=!(row?.id&&jobs.get(row.id)?.row.lexical?.status==='failed');
 const info=$('study58-mode-note');info.hidden=canWords||canIPA;info.textContent=invalidMode(l)?'هذه البطاقة محفوظة للمراجعة؛ انتقلي إلى التالية.':canRecordReference(l)?'يمكنك تسجيل نطقك ومقارنته بالصوت الأصلي.':'استمعي وكرري، ثم انتقلي عندما تكونين جاهزة.';
}
$('study58-retry').onclick=()=>{if(shownAttempt)void retryJob(shownAttempt)};

function render(){
  const l=current();if(!l)return;
  cancelAutoAdvance();clearRef();clearOriginalTrack();clearOwn();clearBlob();
  comparisonSample=null;resetComparison();
  $('model-compare').open=false;
  $('group').textContent=l.group;$('lesson-index').textContent='الجملة '+(index+1)+' من '+lessons.length+(l.reviewV13&&![2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24].includes(l.chapter)?' · رقمها السابق '+l.reviewV13.number:'');
  $('progress').style.width=((index+1)/lessons.length*100)+'%';
  $('sentence').textContent=(l.text||'مقطع يحتاج مراجعة');$('auto-notice').hidden=!l.autoCard;$('auto-word-popup').hidden=true;if(l.autoCard){$('auto-notice').textContent='بطاقة محلية · '+l.translationKind+(l.autoCard&&![2,3,4,5].includes(l.reviewRevision)?' · استورد المراجعة الخاصة قبل التقييم':invalidMode(l)?' · مرجع غير صالح؛ البطاقة محفوظة بلا تسجيل أو تقييم':manualMode(l)?' · تسجيل ومقارنة سمعية دون درجة':l.ipaOnly?' · تقييم IPA تجريبي بعد فرز محلي؛ دون مطابقة الكلمات':l.asrOnly?' · تدريب الكلمات فقط (LuxASR) دون درجة IPA':l.listeningOnly?' · للاستماع فقط؛ النطق أو الحدود يحتاجان تحققًا':l.provisional?' · IPA مقترح غير محقق':'')+' · '+(l.localIPA?'اختُبر IPA محليًا وفعّله المتعلم؛ مؤشر تجريبي غير معاير.':l.reviewV13?.reason||l.reviewV11?.reason||l.timingNote||'التوقيت آلي تقريبي؛ التقييم تجريبي.');$('sentence').replaceChildren();for(const w of (l.text||'مقطع يحتاج مراجعة').split(/\s+/u)){const b=document.createElement('button');b.className='auto-word';b.textContent=w;b.onclick=()=>showWord(w);$('sentence').append(b,document.createTextNode(' '))}}$('ipa').textContent=l.ipa?(l.listeningOnly?'IPA مقترح: ':'')+'['+l.ipa+']':l.ipaDraft?'IPA جزئي: '+l.ipaDraft:'IPA غير محقق';$('translation').textContent=l.ar;$('source').href=l.source;$('source').textContent=l.privateBook?'المصدر: INLL · تدريب شخصي':'المصدر: LOD';referenceAudio.src=l.autoCard?'':l.audio;$('original-track-panel').hidden=!l.autoCard;$('original-track-status').textContent='';
  $('study58-ipa').textContent=$('ipa').textContent;renderIPAAudit(l);
  renderActivation59(l);
  studyFresh58=null;studyCelebrated58=null;renderStudyWords58(l);
  const a=l.audit; $('reference-audit').hidden=!l.autoCard;$('native-test-result').textContent='';
  $('reference-audit-summary').textContent=a?((a.native?'IPA للأصل: '+pct(a.native.prob)+' · الاكتمال '+pct(a.native.completeness)+(a.control?' · تسجيل مختلف: '+pct(a.control.prob):''):'IPA للأصل: لم يتوفر هدف كامل')+' · LuxASR Base: '+(a.expectedWords?a.matched+'/'+a.expectedWords+' كلمة':'نص غير محسوم')+' · '+(l.reviewV13?.referenceChanged?'مؤشرات المرجع السابق فقط (لم نعد اختبار المرجع الجديد)':l.reviewV13?.reason||l.reviewV11?.reason||a.reason)):[2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24].includes(l.chapter)?'لم يُراجع المرجع سمعيًا بعد. استمع إلى الصوت الأصلي ثم اختبره محليًا.':'لم تُستورد مراجعة المرجع V0.9 بعد.';
  $('reference-audit-text').textContent=a?.asrText||'';
  const tiny=l.reviewV13?.referenceChanged?null:l.reviewV11?.tiny;$('reference-audit-tiny').hidden=!tiny;$('reference-audit-tiny').textContent=tiny?.skipped||('Tiny على المرجع: '+(tiny?.text||'لا نص')+' — فرضية آلية');
  $('test-target').textContent=l.text;$('test-result').hidden=true;$('test-state').textContent='';$('asr-test-results').hidden=true;
  const h=saved.history[l.id]||[];showStoredAttempt(h.at(-1));stats();
  for(const b of document.querySelectorAll('.list-item'))b.classList.toggle('current',Number(b.dataset.index)===index);
  saved.index=index;persist();setControls();
}
function select(i){if(busy||recording||starting||i<0||i>=lessons.length)return;index=i;render();showTab('practice');scrollToSentence()}
$('prev').onclick=()=>select(index-1);$('next').onclick=()=>select(index+1);
$('listen').onclick=async()=>{
  if(invalidMode(current()))return;
  cancelAutoAdvance();feedback.stopSound();
  if(directPlayback?.active||!referenceAudio.paused){clearRef();return}
  scrollToSentence();
  clearOriginalTrack();$('own-audio').pause();clearRef();const token=playToken,count=Number($('repeat').value);let remaining=count;
  referenceAudio.playbackRate=Number($('speed').value);
  const l=current(),start=l.start||0,end=l.end;
  if(l.autoCard){
   try{
    // All approved split cards use precisely scheduled playback, never the older
    // timer-based pause or automatic playback lead which could leak adjacent speech.
    if(l.split67Parent){
     $('listen').textContent='⏹ أوقف الصوت';
     directPlayback={active:true,stop:()=>{}};
     const ac=await activate68();if(token!==playToken||document.hidden)return;
     const local=await getChapterAudio(l.trackId);if(token!==playToken)return;
     if(!local||local.hash!==l.hash)throw Error('الصوت المحلي المطابق للبطاقة غير متاح');
     const buf=await buffer68(ac,local,l.hash);if(token!==playToken||document.hidden)return;
     directPlayback=schedule68(ac,buf,{start:l.start,end:l.end,ranges:l.reviewV13?.ranges,repeat:count,speed:Number($('speed').value),onDone:()=>{if(token===playToken)clearRef()},onError:e=>{if(token===playToken){$('record-status').textContent='تعذر تشغيل الصوت الدقيق: '+e.message;clearRef()}}});
     directPlayback.start();return;
    }
    if(!refBlobURL){const local=await getChapterAudio(l.trackId);if(token!==playToken)return;if(!local||local.hash!==l.hash)throw Error('الصوت المحلي المطابق للبطاقة غير متاح');refBlobURL=URL.createObjectURL(local.blob);referenceAudio.src=refBlobURL}
    const playbackStart=await playbackLead(l);if(token!==playToken||document.hidden)return;
    $('listen').textContent='⏹ أوقف الصوت';
    directPlayback=originalPlayback(referenceAudio,{start:playbackStart,end:l.end,ranges:l.reviewV13?.ranges,repeat:count,speed:Number($('speed').value),onDone:()=>{if(token===playToken)clearRef()},onError:e=>{if(token===playToken){$('record-status').textContent='تعذر تشغيل الصوت الأصلي: '+e.message;clearRef()}}});
    directPlayback.start();
   }catch(e){if(token===playToken){$('record-status').textContent=e.message;clearRef()}}
   return;
  }
  const cycle=()=>{if(token!==playToken)return;if(--remaining>0){referenceAudio.currentTime=start;referenceAudio.play().catch(e=>{$('record-status').textContent='تعذر تشغيل الصوت: '+e.message;clearRef()})}else clearRef()};
  if((start>0||l.autoCard)&&!Number.isFinite(referenceAudio.duration)){try{await new Promise((resolve,reject)=>{let timer=setTimeout(()=>reject(Error('تعذر تحميل بيانات التسجيل')),12000);referenceAudio.addEventListener('loadedmetadata',()=>{clearTimeout(timer);resolve()},{once:true});referenceAudio.addEventListener('error',()=>{clearTimeout(timer);reject(Error('تعذر تحميل التسجيل'))},{once:true});referenceAudio.load()})}catch(e){$('record-status').textContent=e.message;clearRef();return}}
  if(token!==playToken)return;referenceAudio.currentTime=start;referenceAudio.onended=cycle;referenceAudio.ontimeupdate=()=>{if(Number.isFinite(end)&&referenceAudio.currentTime>=end)cycle()};
  $('listen').textContent='⏹ أوقف الصوت';
  try{await referenceAudio.play()}catch(e){$('record-status').textContent='تعذر تشغيل الصوت: '+e.message;clearRef()}
};
function request(kind,extra={},transfer=[]){return new Promise((resolve,reject)=>{const id=++seq;pending.set(id,{resolve,reject});try{worker.postMessage({id,kind,...extra},transfer)}catch(e){pending.delete(id);reject(e)}})}
function failed(error){ready=false;for(const p of pending.values())p.reject(error);pending.clear();worker?.terminate();worker=null;$('engine-state').textContent='المحرك غير جاهز';$('engine-detail').textContent='تعذّر التشغيل. تحقق من الإنترنت أو الذاكرة وحاول مرة أخرى.';$('load-engine').hidden=false;setControls()}
function asrRequest(kind,extra={},transfer=[]){
 return new Promise((resolve,reject)=>{
  const id=++asrSeq;
  const timeout=setTimeout(()=>{if(asrPending.has(id)){asrPending.delete(id);reject(Error('انتهت مهلة المحرك الثاني'));asrFail('انتهت مهلة المحرك الثاني')}},kind==='init'?(asrModel==='small'?600000:300000):(asrModel==='small'?180000:90000));
  asrPending.set(id,{resolve,reject,timeout});
  try{asrWorker.postMessage({id,kind,...extra},transfer)}catch(e){clearTimeout(timeout);asrPending.delete(id);reject(e)}
 });
}
function stopASR(message){
 asrReady=false;
 for(const p of asrPending.values()){clearTimeout(p.timeout);p.reject(Error(message))}asrPending.clear();
 asrWorker?.terminate();asrWorker=null;
}
function asrFail(message){
 stopASR(message);asrLoading=false;
 if(!compareRunning){saved.asrPaused=true;persist()}
 $('asr-state').textContent='LuxASR غير جاهز';
 $('asr-detail').textContent=message+' — تُحفظ محاولاتك لإعادة التحقق.';
 $('load-asr').hidden=false;$('load-asr').textContent='إعادة تشغيل '+modelName(asrModel);
 if(!compareRunning)for(const j of jobs.values())if(j.row.lexical?.status==='queued')updateJob(j,{status:'failed',error:'المحرك غير جاهز؛ أعد التحقق من التسجيل.'});
 refreshJobs();
}
async function initASR(model=asrModel,manual=false,temporary=false){
 if(asrReady||asrLoading||asrSwitching||!ready||(busy&&!(temporary&&compareRunning))||recording||starting||preparing||activeJob)return;
 if(saved.asrPaused&&!manual){
  $('asr-state').textContent='LuxASR — بانتظار التشغيل';
  $('asr-detail').textContent=crashNote||'توقف التشغيل السابق. اختيارك محفوظ؛ اضغطي تشغيل لإعادة المحاولة.';
  $('load-asr').hidden=false;$('load-asr').textContent='تشغيل '+modelName(asrModel);setControls();return;
 }
 asrModel=normalizeModel(model);if(!temporary){saved.asrModel=asrModel;saved.asrPaused=false;persist()}
 $('asr-model').value=asrModel;asrLoading=true;$('load-asr').hidden=true;setControls();
 $('asr-state').textContent='تحميل محرك LuxASR '+modelName(asrModel)+'…';
 $('asr-detail').textContent=('تحميل النموذج '+modelName(asrModel)+' ('+({tiny:64,base:106,small:295})[asrModel]+' MB تقريبًا)، مرة واحدة.')+(crashNote?' '+crashNote:'');
 const marker=markInflight('init',asrModel);
 try{
  const instance=new Worker(new URL('./luxasr-worker.mjs?v=14',import.meta.url),{type:'module'});
  asrWorker=instance;
  instance.onerror=()=>{if(asrWorker===instance)asrFail('تعذر تشغيل المحرك الثاني؛ قد تكون الذاكرة غير كافية')};
  instance.onmessage=({data})=>{
   if(asrWorker!==instance)return;
   if(data.kind==='progress'){
    if(data.file?.endsWith('.onnx')&&Number.isFinite(data.loaded)&&data.total>0){
     const label=data.file.includes('encoder')?'جزء 1':'جزء 2';
     $('asr-detail').textContent='تحميل '+label+' — '+Math.round(data.loaded/data.total*100)+'%';
    }else if(data.status==='done')$('asr-detail').textContent='تهيئة النموذج…';
    return;
   }
   const p=asrPending.get(data.id);if(!p)return;clearTimeout(p.timeout);asrPending.delete(data.id);
   if(data.kind==='error')p.reject(Error(data.message));else p.resolve(data);
  };
  await asrRequest('init',{model:asrModel});
  if(asrWorker!==instance)throw Error('توقف محرك LuxASR');
  asrReady=true;if(!temporary){saved.asrPaused=false;persist()}
  $('asr-state').textContent='✓ LuxASR '+modelName(asrModel)+' جاهز';
  $('asr-detail').textContent='محرك مستقل للوكسمبورغية يعمل محليًا؛ التحقق تجريبي.';
 }catch(e){asrFail('تعذر تشغيل LuxASR: '+String(e.message).slice(0,120))}
 finally{clearInflight(marker);asrLoading=false;setControls();void pump()}
}
async function changeModel(){
 if(!isAdmin()){$('asr-model').value=asrModel;return}
 if(busy||recording||starting||preparing||asrLoading||asrSwitching||activeJob||!ready){$('asr-model').value=asrModel;return}
 cancelAutoAdvance();
 const model=normalizeModel($('asr-model').value);
 if(model===asrModel){if(!asrReady)void initASR(model,true);return}
 asrSwitching=true;stopASR('تم تغيير النموذج');
 asrModel=model;saved.asrModel=model;saved.asrPaused=false;persist();setControls();
 $('asr-state').textContent='تبديل المحرك…';$('asr-detail').textContent='إغلاق المحرك السابق قبل بدء الجديد.';
 // Give the browser a chance to release the terminated worker.
 await new Promise(resolve=>setTimeout(resolve,300));
 asrSwitching=false;await initASR(model,true);
}
$('asr-model').onchange=changeModel;
$('load-asr').onclick=()=>initASR(asrModel,true);
async function verify(samples,target){
 const model=asrModel,start=performance.now();
 if(!asrReady)return {error:'LuxASR غير جاهز',model};
 const marker=markInflight('transcribe',model);
 try{
  const v=await asrRequest('transcribe',{samples:samples.buffer},[samples.buffer]);
  if(!v.text?.trim())return {text:'',error:'لم ينتج المحرك الثاني نصًا',model,elapsedMs:performance.now()-start};
  return {text:v.text,model,elapsedMs:performance.now()-start,comparison:compareSmart(target,v.text)};
 }catch(e){return {error:String(e.message||e),model,elapsedMs:performance.now()-start}}
 finally{clearInflight(marker)}
}
async function init(){
  if(loading||ready)return;
  loading=true;$('load-engine').hidden=true;$('engine-state').textContent='تحميل محرك IPA العام…';$('engine-detail').textContent='حوالي 52 ميغابايت عند أول تشغيل.';
  try{
    worker=new Worker(new URL('./score-worker.mjs',import.meta.url),{type:'module'});
    worker.onmessage=({data})=>{
      if(data.kind==='progress'){
        $('engine-detail').textContent=data.stage==='download'?'التحميل: '+Math.round(data.loaded/data.total*100)+'%':data.stage==='cached'?'استرجاع النموذج المحفوظ…':'تهيئة نموذج الأصوات…';
        return;
      }
      const p=pending.get(data.id);if(!p)return;pending.delete(data.id);if(data.kind==='error')p.reject(Error(data.message));else p.resolve(data)
    };
    worker.onerror=()=>failed(Error('Worker failed'));
    const res=await request('init');if(res.language!=='ipa')throw Error('wrong language');
    ready=true;$('engine-state').textContent='✓ المحرك جاهز: IPA العام';$('engine-detail').textContent='التقييم على الجهاز · غير معاير للوكسمبورغية.';
  }catch(e){console.error(e);failed(e);$('engine-detail').textContent='تعذّر تحميل المحرك: '+String(e.message).slice(0,150)}
  finally{loading=false;setControls();if(ready){await restorePromise;void initASR(asrModel)}}
}
$('load-engine').onclick=init;
async function pcm(buffer){
  if(!context||context.state==='closed')context=new AudioContext();
  const audio=await context.decodeAudioData(buffer);
  const c=new OfflineAudioContext(1,Math.ceil(audio.duration*16000),16000);
  const node=c.createBufferSource();node.buffer=audio;node.connect(c.destination);node.start();
  return (await c.startRendering()).getChannelData(0).slice()
}
async function score(samples,target){const data=await request('score',{samples:samples.buffer,target},[samples.buffer]);return data.result}
function clearRecordingTimers(){
 clearTimeout(timer);clearTimeout(readyTimer);clearTimeout(cueTimer);clearTimeout(startWatchdog);
}
function cueStatus(message,active=false){
 $('cue-status').hidden=!message;$('cue-status').textContent=message||'';$('cue-status').classList.toggle('ready',active);
}
async function finishRecording(l,mime,role61){
  clearRecordingTimers();const blob=new Blob(chunks,{type:mime||'audio/webm'});
  stream?.getTracks().forEach(t=>t.stop());stream=null;recording=false;preparing=false;busy=true;cueStatus('جاري التحليل…');setControls();
  try{
    scrollToElement('result-panel');
    if(!blob.size)throw Error('لم يُلتقط أي صوت');
    $('record-status').textContent='جاري تحليل التسجيل…';
    const raw=await pcm(await blob.arrayBuffer());
    const {samples}=stripCapturedCue(raw);
    clearOwn();ownURL=URL.createObjectURL(wavBlob(samples));$('own-audio').src=ownURL;$('own-audio').hidden=false;
    if(samples.length<3200)throw Error('التسجيل قصير جدًا');
    let energy=0;for(let i=0;i<samples.length;i++)energy+=samples[i]*samples[i];if(Math.sqrt(energy/samples.length)<.001)throw Error('الصوت ضعيف جدًا، اقترب من الميكروفون');
    if(manualMode(l)){
      const row={id:attemptId(),time:new Date().toISOString(),role61,reference61:comparisonIdentity(l),manualOnly:true,referenceRevision:l.reviewRevision,referenceText:l.text,...(l.boundary57Original?{referenceBounds57:{start:l.start,end:l.end}}:{}),prob:null,completeness:null,words:[],lexical:{status:'manual'}};
      (saved.history[l.id]??=[]).push(row);persist();stats();shownAttempt=row.id;studyFresh58=row.id;++viewGeneration;
      displayResult(row,row.lexical);$('record-status').textContent=messageFor(row);return;
    }
    const second=samples.slice();
    let variantMeta58=null,scoredTarget61=null;
    let result;
    if(l.asrOnly)result={prob:null,completeness:null,words:[]};
    else {
      let expanded={target:l.target,changes:[]};
      if(saved.variantPolicy58!==false&&showIPA(l)){
       try{expanded=expandTarget58(l.target,autoLex||studyLex58)}catch(e){console.warn('IPA variants unavailable; using original reference',e)}
      }
      if(expanded.changes.length){
       try{result=await score(samples,expanded.target);scoredTarget61=expanded.target;variantMeta58={policy:VARIANT_POLICY58,count:expanded.changes.length}}
       catch(e){result=await score(second.slice(),l.target);scoredTarget61=l.target;variantMeta58={policy:VARIANT_POLICY58,count:0,fallback:true}}
      }else {result=await score(samples,l.target);scoredTarget61=l.target}
    }
    
    const ipaTarget61=await targetFingerprint61(scoredTarget61);
    const row={id:attemptId(),time:new Date().toISOString(),role61,reference61:comparisonIdentity(l),...(ipaTarget61?{ipaTarget61}:{}),asrOnly:!!l.asrOnly,...([4,5].includes(l.reviewRevision)?{referenceRevision:l.reviewRevision,referenceText:l.text,...(l.boundary57Original?{referenceBounds57:{start:l.start,end:l.end}}:{})}:{}),prob:result.prob,...(variantMeta58?{variant58:variantMeta58}:{}),completeness:result.completeness??null,words:result.words?.map(w=>({text:w.text,prob:w.prob,phones:w.phones?.map(ph=>({ipa:ph.ipa,prob:ph.prob}))||[]}))||[],lexical:{status:l.ipaOnly?'manual':'saving'},...(l.ipaOnly?{ipaOnly:true}: {})};
    // Persist the IPA score immediately, independently of the second engine.
    (saved.history[l.id]??=[]).push(row);persist();stats();studyFresh58=row.id;
    if(l.ipaOnly){
      row.ipaOnly=true;row.lexical={status:'manual'};persist();shownAttempt=row.id;++viewGeneration;
      displayResult(row,row.lexical,true);$('record-status').textContent=messageFor(row);
      await feedback.animate(row.prob,context,isAdmin()&&saved.feedbackSound!==false);return;
    }
    comparisonSample={lessonId:l.id,attemptId:row.id,samples:second.slice()};
    const j={row,lessonId:l.id,target:l.text};jobs.set(row.id,j);
    shownAttempt=row.id;++viewGeneration;bindAdvanceAttempt(l,row);
    displayResult(row,row.lexical,true);
    const animation=feedback.animate(row.prob,context,isAdmin()&&saved.feedbackSound!==false);
    $('record-status').textContent=messageFor(row);refreshJobs();
    const stored=await clips.put(row.id,second);
    if(stored==='session')row.retrySessionOnly=true;
    updateJob(j,asrReady?{status:'queued'}:{status:'failed',error:'المحرك غير جاهز؛ التسجيل محفوظ لإعادة التحقق.'});
    if(j.row.lexical.status==='failed'&&advanceIntent?.attemptId===row.id)cancelAutoAdvance();
    await animation;
  }catch(e){cancelAutoAdvance();$('record-status').textContent='تعذر التقييم: '+e.message}
  finally{if(advanceIntent&&!advanceIntent.attemptId)cancelAutoAdvance();busy=false;cueStatus('');setControls();void pump()}
}
$('record').onclick=async()=>{if(!canRecordReference(current()))return;
  if(recording){if(!preparing&&rec?.state==='recording'){if(context?.state==='suspended')context.resume().catch(()=>{});rec.stop()}return}
  if(recordUnavailable(current()))return;
  beginAutoAdvance(current());scrollToSentence();
  clearRef();clearOriginalTrack();clearOwn();comparisonSample=null;resetComparison();shownAttempt=null;++viewGeneration;displayResult(null);starting=true;cueStatus('تهيئة الميكروفون…');setControls();const l=current(),role61=isAdmin()?'admin':'learner';
  try{
    if([4,5].includes(l.reviewRevision)){const source=await getChapterAudio(l.trackId);if(!source||source.hash!==l.hash)throw Error('المرجع الصوتي المحلي غير مطابق؛ لم يبدأ التسجيل.');}
    if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)throw Error('التسجيل يتطلب Chrome حديثًا وصفحة HTTPS');
    context??=new AudioContext();await context.resume();
    stream=await navigator.mediaDevices.getUserMedia({audio:true});
    const mime=['audio/webm;codecs=opus','audio/mp4','audio/ogg;codecs=opus'].find(x=>MediaRecorder.isTypeSupported(x));
    rec=mime?new MediaRecorder(stream,{mimeType:mime}):new MediaRecorder(stream);
    chunks=[];rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
    rec.onstop=()=>finishRecording(l,rec.mimeType,role61);
    rec.onstart=()=>{
     clearTimeout(startWatchdog);
     preparing=true;recording=true;setControls();
     cueStatus('انتظر الإشارة الصوتية…');
     $('record-status').textContent='انتظر حتى تظهر عبارة تحدث الآن.';
     readyTimer=setTimeout(()=>{
      if(rec.state!=='recording')return;
      playReadyCue(context);
      cueTimer=setTimeout(()=>{
       if(rec.state!=='recording')return;
       preparing=false;cueStatus('✓ تحدث الآن',true);$('record-status').textContent='تحدث الآن، ثم اضغط إيقاف التسجيل.';setControls();
       timer=setTimeout(()=>{if(rec?.state==='recording')rec.stop()},30000);
      },330);
     },1300);
    };
    rec.onerror=e=>{cancelAutoAdvance();rec.onstop=null;rec.onstart=null;clearRecordingTimers();stream?.getTracks().forEach(t=>t.stop());stream=null;recording=false;preparing=false;busy=false;cueStatus('');$('record-status').textContent='تعذر التسجيل: '+(e.error?.message||'خطأ في الميكروفون');setControls();void pump()};
    preparing=true;rec.start();
    startWatchdog=setTimeout(()=>{
     if(preparing&&!recording){cancelAutoAdvance();rec.onstart=null;rec.onstop=null;if(rec.state!=='inactive')try{rec.stop()}catch{}stream?.getTracks().forEach(t=>t.stop());stream=null;preparing=false;cueStatus('');$('record-status').textContent='تعذر تهيئة التسجيل. حاول مرة أخرى.';setControls();void pump()}
    },8000);
  }catch(e){cancelAutoAdvance();clearRecordingTimers();stream?.getTracks().forEach(t=>t.stop());stream=null;preparing=false;cueStatus('');$('record-status').textContent='تعذر بدء التسجيل: '+e.message}
  finally{starting=false;setControls();void pump()}
};
// V0.59: inventory all cards; screen bounded local batches. A passed row
// never activates scoring until the administrator hears and confirms that card.
const status59={active:'مؤشر موجود',candidate:'مرشحة للفحص',unresolved:'IPA غير محسوم',draft:'هدف يحتاج تدقيقًا',boundary:'حدود صوت مؤجلة',manual:'مراجعة خاصة',invalid:'مرجع غير صالح'};
function candidateFor59(l){
 return candidate59(l,getIPAAuditor()?.card(l),{active:showIPA(l)&&!!l.target,invalid:invalidMode(l)});
}
function scope59(l){return l.autoCard?String(l.chapter||1):'pilot'}
function readiness59Controls(){
 const locked=!isAdmin(),blocked=busy||recording||starting||preparing;
 $('ipa59-scan').disabled=locked||blocked||!autoLex||!restored;
 $('ipa59-scope').disabled=locked||blocked;
 $('ipa59-run').disabled=locked||blocked||!ready||!restored||!asrReady||asrModel!=='base'||asrLoading||asrSwitching||!!activeJob||queueCount()>0||!readiness59;
 $('ipa59-stop').disabled=!screenRunning59||screenStop59;
 $('ipa59-export').disabled=locked||blocked||!readiness59;
 const l=current(),r=l&&screenRows59.get(l.id);
 $('ipa59-activate').disabled=locked||blocked||!r||!passed59(r,r.signature);
}
function renderActivation59(l){
 const r=l&&screenRows59.get(l.id);
 $('ipa59-activate').hidden=!(isAdmin()&&r&&passed59(r,r.signature)&&!l.localIPA);
 $('ipa59-activation-note').hidden=$('ipa59-activate').hidden;
}
function drawReadiness59(){
 if(!readiness59)return;
 const scope=$('ipa59-scope').value||'all',subset=readiness59.rows.filter(r=>scope==='all'||r.scope===scope);
 const counts={};for(const r of subset)counts[r.status]=(counts[r.status]||0)+1;
 const tested=subset.map(r=>screenRows59.get(r.id)).filter(Boolean);
 const passed=tested.filter(r=>passed59(r,r.signature)).length;
 $('ipa59-summary').textContent=subset.length+' بطاقة · '+Object.keys(status59).map(k=>status59[k]+': '+(counts[k]||0)).join(' · ')+' · فُحصت: '+tested.length+' · اجتازت الفرز: '+passed;
 const el=$('ipa59-rows');el.replaceChildren();
 // Only show the most recent 24 to avoid thousands of DOM nodes on phones.
 for(const row of tested.slice(-24).reverse()){
  const l=lessons.find(x=>x.id===row.id);if(!l)continue;
  const p=document.createElement('p');p.className='note';p.dir='auto';p.textContent=l.text+' — '+(row.activated?'فُعّل تجريبيًا':passed59(row,row.signature)?'اجتاز؛ استمع قبل التفعيل':row.error||'لم يجتز')+' · '+(row.ipa||'')+(Number.isFinite(row.native)?' · الأصل '+pct(row.native)+' · المختلف '+row.controls.map(pct).join(' / ')+' · كلمات '+(row.strictExact?'مطابقة':'غير مطابقة'):'');
  if(passed59(row,row.signature)&&!l.localIPA){const b=document.createElement('button');b.textContent='افتح البطاقة للاستماع والتفعيل';b.onclick=()=>{if(isAdmin()){select(lessons.findIndex(x=>x.id===row.id));$('reference-audit').open=true}};p.append(b)}
  el.append(p);
 }
}
$('ipa59-scan').onclick=()=>{
 if(!isAdmin()||busy||recording||starting||preparing||!autoLex||!restored)return;
 const auditor=getIPAAuditor();if(!auditor)return;
 const rows=lessons.map(l=>({id:l.id,scope:scope59(l),...candidate59(l,auditor.card(l),{active:showIPA(l)&&!!l.target,invalid:invalidMode(l)})}));
 readiness59={date:new Date().toISOString(),rows};
 const scope=$('ipa59-scope'),previous=scope.value||'all';scope.replaceChildren();
 for(const [value,name] of [['all','كل البطاقات'],...Array.from(new Set(rows.map(r=>r.scope))).map(k=>[k,k==='pilot'?'البطاقات المرجعية':(''+(lessons.find(l=>scope59(l)===k)?.group||k)).split(' · التسجيل')[0].replace(/ — التسجيل \d+/,' — الفصل الأول')])]){
  const o=document.createElement('option');o.value=value;o.textContent=name;scope.append(o)
 }
 scope.value=previous;drawReadiness59();setControls();
 $('ipa59-status').textContent='تم الجرد؛ اختر الفصل ثم اختبر ست بطاقات. لا تغيّر هذه العملية النتائج.';
};
$('ipa59-scope').onchange=drawReadiness59;
$('ipa59-run').onclick=async()=>{
 if(!isAdmin()||!readiness59||busy||recording||starting||preparing||!ready||!restored||!asrReady||asrModel!=='base'||asrLoading||asrSwitching||activeJob||queueCount()>0)return;
 const ticket=adminTicket(),scope=$('ipa59-scope').value||'all';
 const batch=readiness59.rows.filter(r=>r.status==='candidate'&&(scope==='all'||r.scope===scope)&&screenRows59.get(r.id)?.signature!==r.signature).sort((a,b)=>Number(b.dictionary)-Number(a.dictionary)).slice(0,6);
 if(!batch.length){$('ipa59-status').textContent='لا توجد مرشحات جديدة في هذا الجرد/الفصل. افحص فصلًا آخر أو راجع الحالات غير المحسومة.';return}
 cancelAutoAdvance();clearRef();clearOriginalTrack();busy=true;screenRunning59=true;screenStop59=false;setControls();
 try{
  for(const entry of batch){
   if(screenStop59||!asrReady)break;requireAdmin(ticket);
   const l=lessons.find(x=>x.id===entry.id),c=l&&candidateFor59(l);
   if(!c||c.status!=='candidate'||c.signature!==entry.signature)continue;
   const out=$('ipa59-status');out.textContent='فحص '+(batch.indexOf(entry)+1)+'/'+batch.length+' — '+l.text;
   const row={id:l.id,ipa:c.ipa,signature:c.signature,model:'base',date:new Date().toISOString(),controls:[]};
   try{
    const target=makeBookTarget(l.text,c.ipa,pilotLessons,autoLex?.phones||{}),samples=await comparisonReference(l);
    const r=await score(samples.slice(),target);row.native=r.prob;row.completeness=r.completeness;
    const controls=pilotLessons.filter(p=>p.text!==l.text).map(p=>({p,overlap:compareWords(l.text,p.text).matched})).sort((a,b)=>a.overlap-b.overlap).filter(x=>x.overlap===0).slice(0,2);
    if(controls.length!==2)throw Error('لا يوجد تسجيلان مختلفان بما يكفي');
    for(const {p} of controls){if(screenStop59)break;row.controls.push((await score(await clip(p),target)).prob)}
    if(screenStop59)break;
    const v=await verify(samples.slice(),l.text);row.strictExact=v.comparison?.strict?.exact===true;row.transcript=v.text||'';if(v.error)row.error=v.error;
   }catch(e){row.error=String(e.message||e)}
   requireAdmin(ticket);screenRows59.set(l.id,row);drawReadiness59();
  }
  $('ipa59-status').textContent=screenStop59?'أوقف الفحص؛ النتائج التي اكتملت باقية في هذه الجلسة.':'انتهت الدفعة. استمع إلى كل بطاقة ناجحة ثم أكّد تفعيلها. هذا فرز تجريبي وليس معيار دقة.';
 }catch(e){$('ipa59-status').textContent='توقف الفحص: '+e.message}
 finally{busy=false;screenRunning59=false;setControls();void pump()}
};
$('ipa59-stop').onclick=()=>{screenStop59=true;setControls()};
$('ipa59-export').onclick=()=>{
 if(!isAdmin()||busy||!readiness59)return;
 const data={version:'0.59',type:'IPA-readiness-experimental',date:new Date().toISOString(),inventory:readiness59,screened:[...screenRows59.values()]};
 const u=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'})),a=document.createElement('a');a.href=u;a.download='Letz-Drill-IPA-Readiness-V059-'+data.date.replace(/[:.]/g,'-')+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),5000);
};
$('ipa59-activate').onclick=()=>{
 if(!isAdmin()||busy||recording||starting||preparing)return;
 const l=current(),row=l&&screenRows59.get(l.id),c=l&&candidateFor59(l);
 if(c?.status!=='candidate'||!passed59(row,c.signature))return;
 if(!confirm('هل استمعت إلى التسجيل الأصلي وتأكدت من اكتمال الكلمات وتوافق IPA معه؟ تفعيل مؤشر تجريبي لهذه البطاقة فقط، دون تعديل النتائج السابقة.'))return;
 requireAdmin();
 const next={...saved,bookIPA13:{...saved.bookIPA13,[l.id]:{...row,confirmed:true,testedAt:row.date}}};
 try{localStorage.setItem(KEY,JSON.stringify(next))}catch(e){$('ipa59-activation-note').textContent='تعذر الحفظ؛ لم تتغير البطاقة أو النتائج.';return}
 saved=next;row.activated=true;
 if(readiness59){const q=readiness59.rows.find(v=>v.id===l.id);if(q)q.status='active'}
 rebuild57();drawReadiness59();$('native-test-result').textContent='فُعّل مؤشر IPA التجريبي لهذه البطاقة؛ بقيت المحاولات السابقة كما هي.';
};
$('native-test').onclick=async()=>{
 if(!isAdmin())return;
 const l=current();if(!l?.autoCard||invalidMode(l)||busy||recording||starting||preparing||!ready||!asrReady||activeJob||queueCount()>0)return;
 cancelAutoAdvance();clearRef();clearOriginalTrack();busy=true;setControls();const out=$('native-test-result');out.textContent='اختبار التسجيل الأصلي بالمحركين…';
 try{
  const local=await getChapterAudio(l.trackId);if(!local||local.hash!==l.hash)throw Error('التسجيل المحلي غير مطابق');
  const blob=await makeClip(local.blob,l.start,l.end,l.reviewV13?.ranges),samples=await pcm(await blob.arrayBuffer());
  let ipaPart='IPA غير مكتمل؛ اختبار الكلمات فقط.',screen=null;
  const storedRaw=[...(saved.bookAuto||[]),...(saved.chapterCards||[])].find(c=>c.id===l.id),raw=[2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24].includes(storedRaw?.chapter)?chapter2Proposal(storedRaw,autoLex,pilotLessons):storedRaw,draft=raw?.reviewRevision===5&&['words','manual'].includes(raw.reviewV13.mode)&&!l.localIPA;
  const candidateIPA=draft?(raw.reviewV13.trialIPA||raw.ipa):l.ipa;
  if(candidateIPA&&l.text){
   try{
    const target=makeBookTarget(l.text,candidateIPA,pilotLessons,autoLex?.phones||{}),r=await score(samples.slice(),target);
    ipaPart='IPA للأصل: '+pct(r.prob)+' · اكتمال '+pct(r.completeness);
    if(draft){
     // Two different pilot utterances selected by low lexical overlap.
     const controls=pilotLessons.filter(p=>p.text!==l.text).map(p=>({p,overlap:compareWords(l.text,p.text).matched})).sort((a,b)=>a.overlap-b.overlap).slice(0,2);
     if(controls.length===2){
      const scores=[];for(const {p} of controls){const control=await clip(p);scores.push((await score(control,target)).prob)}
      screen={native:r.prob,completeness:r.completeness,controls:scores,ipa:candidateIPA,signature:screenSignature(l,candidateIPA)};
      ipaPart+=' · تسجيلان مختلفان: '+scores.map(pct).join(' / ')+(passesLocalScreen(screen)?' · اجتاز الفرز التجريبي':' · لم يجتز الفرز');
     }
    }
   }catch(e){ipaPart='تعذر اختبار IPA: '+e.message;screen=null}
  }
  const v=await verify(samples.slice(),l.text);out.textContent=ipaPart+' · '+modelName(v.model)+': '+(v.comparison?v.comparison.matched+'/'+v.comparison.expectedWords+' كلمة':v.error||'—')+(v.text?' · '+v.text:'')+' · لم تُضف محاولة إلى سجل النطق.';
  if(draft&&screen&&asrModel==='base'&&v.comparison?.strict?.exact===true&&!holdTrack59(l)&&candidate59(l,getIPAAuditor()?.card(l)).signature===screen.signature&&passesLocalScreen(screen)&&isAdmin()){
   const variant=screen.ipa!==raw.ipa?'\nصيغة IPA بديلة: '+screen.ipa:'';
   if(confirm('اجتاز هدف IPA الفرز التجريبي على هذا الجهاز. '+variant+'\nهل استمعت إلى المقطع الأصلي وتحققت من اكتمال كلماته وتوافق رموز IPA المقترحة مع نطقه؟\nفعّل مؤشر IPA التجريبي لهذه البطاقة فقط؟ لا يمثل اختبارًا معياريًا، ولن تتغير النتائج السابقة.')){
    requireAdmin();if(current()?.id!==l.id)throw Error('تغيرت البطاقة.');
    const next={...saved,bookIPA13:{...saved.bookIPA13,[raw.id]:{...screen,confirmed:true,testedAt:new Date().toISOString()}}};
    try{localStorage.setItem(KEY,JSON.stringify(next))}catch(e){throw Error('تعذر حفظ تفعيل IPA؛ لم تتغير النتائج.')}
    saved=next;rebuildAuto(autoLex);index=lessons.findIndex(x=>x.id===raw.id);buildLessonList();render();
    $('native-test-result').textContent=ipaPart+' · فُعّل مؤشر IPA التجريبي محليًا. لم تتغير المحاولات السابقة.';
   }else out.textContent+=' · بقي IPA مقترحًا دون تقييم.';
  }
 }catch(e){out.textContent='تعذر اختبار الأصل: '+e.message}
 finally{busy=false;setControls();void pump()}
};
async function clip(l){const r=await fetch(l.audio);if(!r.ok)throw Error('التسجيل غير متاح');return pcm(await r.arrayBuffer())}
function resetComparison(){
 $('compare-status').textContent='';
}
async function comparisonReference(l){
 if(l.autoCard){
  const local=await getChapterAudio(l.trackId);
  if(!local||local.hash!==l.hash)throw Error('الصوت المحلي المطابق غير متاح. تحقق من أرشيف الفصل.');
  const blob=await makeClip(local.blob,l.start,l.end,l.reviewV13?.ranges);
  return pcm(await blob.arrayBuffer());
 }
 if(l.privateBook)throw Error('المقارنة غير متاحة لهذا المقطع الخاص.');
 return clip(l);
}
async function switchForComparison(model){
 if(asrReady&&asrModel===model)return true;
 stopASR('تبديل المحرك للاختبار');
 await new Promise(resolve=>setTimeout(resolve,300));
 await initASR(model,true,true);
 return asrReady&&asrModel===model;
}
function showComparisonResult(v,parent,reference=''){
 const box=document.createElement('div');box.className='compare-card';
 const title=document.createElement('strong');title.dir='ltr';title.textContent='LuxASR '+modelName(v.model);
 const detail=document.createElement('p'),transcript=document.createElement('p');transcript.className='transcript';transcript.dir='ltr';
 const c=v.comparison;
 detail.textContent=c?c.matched+' من '+c.expectedWords+' كلمة · '+pct(wordRatio(v))+' — التعديلات: '+c.edits+' ؛ زمن التعرف: '+(Number.isFinite(v.elapsedMs)?(v.elapsedMs/1000).toFixed(1)+' ثانية':'—'):(v.error||'تعذر التحقق');
 transcript.textContent=v.text||'';
 box.append(title,detail,transcript);
 if(c){const list=document.createElement('div');list.className='lex-words';for(const op of c.ops||[]){const b=document.createElement('span');b.className='lex-word'+(op.type==='match'?'':' different');b.textContent=op.type==='match'?'✓ '+op.expected+(op.equivalence?' ≡ '+op.recognized:''):op.type==='extra'?'+'+op.recognized:op.type==='missing'?op.expected+' (غير موجودة)':op.expected+' → '+op.recognized;list.append(b)}box.append(list)}
 if(reference){const analysis=document.createElement('div');analysis.className='language-analysis';renderLanguageAnalysis(reference,v,analysis);if(!analysis.hidden)box.append(analysis)}
 parent.append(box);
}
function renderComparisons(){
 const l=current();if(!l)return;
 const entry=comparisons[l.id]||{};
 const root=$('compare-results');root.replaceChildren();
 for(const kind of ['native','own']){
  const r=entry[kind];if(!r||!Array.isArray(r.results))continue;
  const section=document.createElement('section');section.className='compare-section';section.id='comparison-'+kind;
  const title=document.createElement('h3');title.textContent=kind==='native'?'الصوت البشري الأصلي':'تسجيل المتعلم';
  const date=document.createElement('p');date.className='note muted';
  const stamp=Date.parse(r.date);
  const labels=[Number.isFinite(stamp)?new Date(stamp).toLocaleString('ar'):null,kind==='own'?(r.attemptId===shownAttempt?'المحاولة المعروضة':'مقارنة محفوظة لمحاولة سابقة'):null,r.reference!==comparisonIdentity(l)?'مرجع سابق — لا يقارن مباشرة بالمرجع الحالي':null,r.alternate?'إعادة تحقق مستقلة دون تغيير الدرجة':null].filter(Boolean);
  date.textContent=labels.join(' · ');
  const grid=document.createElement('div');grid.className='compare-grid';
  for(const v of r.results)if(v&&typeof v==='object')showComparisonResult(v,grid,r.reference===comparisonIdentity(l)?l.text:'');
  section.append(title,date,grid);root.append(section);
 }
 root.hidden=!root.children.length;
 const archive=$('compare-archive'),archiveContent=$('compare-archive-content');archiveContent.replaceChildren();archive.hidden=!(Array.isArray(entry.archive)&&entry.archive.length);
 if(!archive.hidden){$('compare-archive-summary').textContent='مقارنات سابقة محفوظة ('+entry.archive.length+')';for(const item of [...entry.archive].reverse()){const section=document.createElement('section'),title=document.createElement('p');title.className='note';title.textContent=(item.kind==='native'?'الصوت الأصلي':'تسجيل المتعلم')+' · '+(item.result?.date||'');section.append(title);for(const v of item.result?.results||[])showComparisonResult(v,section,item.result?.reference===comparisonIdentity(l)?l.text:'');archiveContent.append(section)}}
 $('compare-storage-note').hidden=!comparisonSaveFailed;
}
async function recheckOther(){
 return compareModels(true,true);

}
async function compareModels(own=false,alternateOnly=false){
 const l=current();
 if((!alternateOnly&&!isAdmin())||!showWords(l)||busy||recording||starting||preparing||!ready||!restored||!asrReady||asrLoading||asrSwitching||activeJob||queueCount()>0)return;
 if(own&&!ownComparisonAvailable(l))return;
 const prior=alternateOnly?alternateReference(l):null;
 if(alternateOnly&&(!own||!prior))return;
 const initialModel=asrModel,order=alternateOnly?[alternateModel(prior)]:initialModel==='small'?['small','base']:['base','small'];
 if(alternateOnly&&order[0]==='small'&&!window.confirm('قد يحتاج Small تنزيلًا أوليًا يقارب 295 MB ويستغرق وقتًا أطول. إعادة التحقق لا تغيّر محاولتك أو نتيجتها المحفوظة. هل تتابع؟'))return;
 const comparedAttempt=own?shownAttempt:null;
 if(alternateOnly)beginAutoAdvance(l,comparedAttempt);else cancelAutoAdvance();
 clearRef();clearOriginalTrack();$('own-audio').pause();feedback.stopSound();resetComparison();
 busy=true;compareRunning=true;setControls();
 $('compare-status').textContent='تهيئة '+(own?'تسجيلك الأخير':'الصوت الأصلي')+' للمقارنة…';
 const results=prior?[prior]:[];
 let restoreOK=true, failure='';
 try{
  const samples=own?comparisonSample.samples:await comparisonReference(l);
  if(!samples||samples.length<800)throw Error('الصوت قصير جدًا أو غير متاح.');
  for(const model of order){
   $('compare-status').textContent='اختبار '+modelName(model)+'… قد يستغرق تنزيل Small الأول عدة دقائق.';
   const loaded=await switchForComparison(model);
   const v=loaded?await verify(samples.slice(),l.text):{model,error:'تعذر تحميل النموذج؛ راجع حالة المحرك والذاكرة.'};
   results.push(v);
  }
 }catch(e){failure=e.message||String(e)}
 finally{
  $('compare-status').textContent='إعادة المحرك الذي كان مختارًا قبل الاختبار…';
  try{restoreOK=await switchForComparison(initialModel)}catch{restoreOK=false}
  if(!restoreOK){
   stopASR('تعذر استعادة المحرك بعد المقارنة');asrModel=initialModel;
   saved.asrModel=asrModel;saved.asrPaused=true;persist();
   $('asr-model').value=asrModel;$('asr-state').textContent='LuxASR — بانتظار التشغيل';$('asr-detail').textContent='تعذرت استعادة المحرك. اختر النموذج واضغط تشغيل.';
   $('load-asr').hidden=false;$('load-asr').textContent='تشغيل '+modelName(asrModel);
  }
  const ok=results.filter(v=>v.comparison).length;
  // Never replace a complete saved comparison with an incomplete retry.
  const kind=own?'own':'native',previous=comparisons[l.id]?.[kind];
  let comparisonStored=false;
  if(ok===2||(!previous&&results.length)){
   comparisonStored=saveComparison(l,kind,{date:new Date().toISOString(),reference:comparisonIdentity(l),attemptId:comparedAttempt,alternate:alternateOnly,results});
  }
  const shown=own&&(saved.history[l.id]||[]).find(row=>row.id===shownAttempt);
  if(shown)displayResult(shown,shown.lexical,true);else renderComparisons();
  compareRunning=false;busy=false;setControls();
  if(alternateOnly&&shown)considerAutoAdvance(l,shown,results.at(-1),comparisonStored&&ok===2&&restoreOK&&!failure);
  void pump();
  $('compare-status').textContent=(failure?'تعذرت المقارنة: '+failure:ok===2?'انتهت المقارنة على الصوت نفسه ('+(own?'تسجيلك الأخير':'الصوت الأصلي')+').': 'اكتمل '+ok+' من اختبارين؛ راجع حالة المحركات.')+(ok<2&&previous?' تم الاحتفاظ بالمقارنة المحفوظة السابقة.':'')+' لم تتغير محاولات التدريب أو العدادات.'+(restoreOK?'':' تعذرت استعادة المحرك السابق؛ يمكنك تشغيل Base يدويًا.');
 }
}
$('compare-reference').onclick=()=>compareModels(false);
$('compare-own').onclick=()=>compareModels(true);
$('recheck-other').onclick=recheckOther;
$('run-test').onclick=async()=>{
 if(!isAdmin())return;
  if(!ready||busy||asrLoading||asrSwitching||activeJob||queueCount()>0||current()?.privateBook)return;
  const l=current(),wrong=pilotLessons[(index+15)%pilotLessons.length];
  cancelAutoAdvance();clearRef();busy=true;setControls();$('test-result').hidden=true;$('test-state').textContent='اختبار التسجيلين: انتظر قليلًا…';
  try{
    const original=await clip(l),different=await clip(wrong);
    const a=await score(original.slice(),l.target);
    const b=await score(different.slice(),l.target);
    $('matched').textContent=pct(a.prob);$('mismatched').textContent=pct(b.prob);$('wrong-sentence').textContent=wrong.text;
    $('test-summary').textContent=a.prob>b.prob?'المؤشر الأعلى للتسجيل المطابق في هذه المقارنة.':'لم يميز المحرك التسجيل المطابق في هذه المقارنة.';
    $('test-result').hidden=false;
    const block=$('asr-test-results');block.replaceChildren();block.hidden=false;
    if(asrReady){
     $('test-state').textContent='جاري اختبار LuxASR على التسجيلين…';
     for(const [label,samples] of [['التسجيل المطابق',original],['التسجيل المختلف',different]]){
      const checked=await verify(samples,l.text);const box=document.createElement('div');box.className='test-asr-block';
      const p=document.createElement('p');p.textContent=label+': '+(checked.comparison?checked.comparison.matched+' / '+checked.comparison.expectedWords+' كلمات مطابقة':checked.error);
      const tt=document.createElement('p');tt.className='transcript';tt.dir='ltr';tt.textContent=checked.text||'';box.append(p,tt);block.append(box)
     }
    }else block.textContent='LuxASR غير جاهز؛ أُجريت المقارنة بمحرك النطق فقط.';
    $('test-state').textContent='انتهى الاختبار؛ لم تُضف أي محاولة إلى سجل التدريب.';
  }catch(e){$('test-state').textContent='تعذر الاختبار: '+e.message}
  finally{busy=false;setControls();void pump()}
};
$('export-data').onclick=()=>{
 if(!isAdmin())return;
  const data={version:'0.68',variantPolicy58:saved.variantPolicy58!==false?VARIANT_POLICY58:'original',boundaryReview57:report57(),autoAdvance:{...advancePrefs},modelComparisons:comparisons,language:'lb',engine:'IPA + LuxASR (where available)',date:new Date().toISOString(),history:saved.history,lessons:lessons.map(l=>({id:l.id,text:l.text,ipa:l.ipa,...([2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24].includes(l.chapter)?{chapter:l.chapter,n:l.n,seq:l.seq,page:l.page,start:l.start,end:l.end}:{}),...(l.reviewV11?{reviewRevision:l.reviewRevision,start:l.start,end:l.end,priorReference:l.priorV11,mode:l.reviewV11.mode}:{}) ,...(l.reviewV13?{priorReferenceV13:l.priorV13,mode:l.localIPA?(l.ipaOnly?'local-ipa-only':'local-ipa-and-words'):l.reviewV13.mode,localIPA:saved.bookIPA13?.[l.id],originalNumber:l.reviewV13.number,ranges:l.reviewV13.ranges}: {})})),archivedLessons:[...(saved.bookArchived||[]),...splitParents67].map(l=>({id:l.id,text:l.text,ipa:l.ipa,start:l.start,end:l.end,reviewRevision:l.reviewRevision,priorReference:l.priorV11,priorReferenceV13:l.priorV13,archiveReason:saved.split67?.[l.id]?'مؤرشفة من التدريب بعد تقسيمها؛ الأصل والنتائج محفوظان':l.reviewV13?.reason,originalNumber:l.reviewV13?.number}))};
  const u=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=u;a.download='Letz-Drill-Pilot-Results-V068-'+data.date.replace(/[:.]/g,'-')+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),5000)
};

function makePrivateChapterLesson(raw,lex){
 const c=chapter2Proposal((raw.chapter===24?validateK24Card:raw.chapter===23?validateK23Card:raw.chapter===22?validateK22Card:raw.chapter===21?validateK21Card:raw.chapter===20?validateK20Card:raw.chapter===19?validateK19Card:raw.chapter===18?validateK18Card:raw.chapter===17?validateK17Card:raw.chapter===16?validateK16Card:raw.chapter===15?validateK15Card:raw.chapter===14?validateK14Card:raw.chapter===13?validateK13Card:raw.chapter===12?validateK12Card:raw.chapter===11?validateK11Card:raw.chapter===10?validateK10Card:raw.chapter===9?validateK9Card:raw.chapter===8?validateK8Card:raw.chapter===7?validateK7Card:raw.chapter===6?validateK6Card:raw.chapter===5?validateK5Card:raw.chapter===4?validateK4Card:raw.chapter===3?validateK3Card:validateK2Card)(raw,pilotLessons,lex),lex,pilotLessons),enabled=activeLocalIPA(effective57(c,saved.boundary57),saved.bookIPA13?.[c.id]),displayIPA=enabled||c.ipa||c.reviewV13.trialIPA||'';
 return {...effective57(c,saved.boundary57),ipa:displayIPA,...(enabled?{ipa:enabled,localIPA:true,listeningOnly:false,asrOnly:false}:{}),target:enabled?makeBookTarget(c.text,enabled,pilotLessons,lex.phones):null,
 phonetics:c.text.split(/\s+/).map((w,i)=>({w,ipa:displayIPA.split(/\s+/)[i]||null,src:enabled?'IPA مفعّل بعد الفرز المحلي':c.ipaProposalSource||'IPA مقترح من القاموس المحلي'})),
 group:c.chapter===24?'B1 — مراجعة الفصلين الخامس والسادس · التسجيل '+c.n:c.chapter===23?'B1 — الفصل السادس · التسجيل '+c.n:c.chapter===22?'B1 — الفصل الخامس · التسجيل '+c.n:c.chapter===21?'B1 — مراجعة الفصلين الثالث والرابع · التسجيل '+c.n:c.chapter===20?'B1 — الفصل الرابع · التسجيل '+c.n:c.chapter===19?'B1 — مراجعة الفصلين الأول والثاني · التسجيل '+c.n:c.chapter===18?'B1 — الفصل الثالث · التسجيل '+c.n:c.chapter===17?'B1 — الفصل الثاني · التسجيل '+c.n:c.chapter===16?'B1 — الفصل الأول · التسجيل '+c.n:c.chapter===15?'A2.1 — الفصل الثامن · التسجيل '+c.n:c.chapter===14?'A2.1 — الفصل السابع · التسجيل '+c.n:c.chapter===13?'A2.1 — الفصل السادس · التسجيل '+c.n:c.chapter===12?'A2.1 — الفصل الخامس · التسجيل '+c.n:c.chapter===11?'A2.1 — الفصل الرابع · التسجيل '+c.n:c.chapter===10?'A2.1 — الفصل الثالث · التسجيل '+c.n:c.chapter===9?'A2.1 — الفصل الثاني · التسجيل '+c.n:c.chapter===8?'A2.1 — الفصل الأول · التسجيل '+c.n:c.chapter===7?'A1 — مراجعة '+(c.n===105?'الفصول 1–4 · التسجيل 105':'الفصلين 5–6 · التسجيل 156 (ملف 194)'):'A1 — الفصل '+(c.chapter===6?'السادس':c.chapter===5?'الخامس':c.chapter===4?'الرابع':c.chapter===3?'الثالث':'الثاني')+' · التسجيل '+c.n,privateBook:true,autoCard:true,source:c.chapter===24?'https://sdl.inll.lu/':c.chapter===23?'https://sdl.inll.lu/':c.chapter===22?'https://sdl.inll.lu/':c.chapter===21?'https://sdl.inll.lu/':c.chapter===20?'https://sdl.inll.lu/':c.chapter===19?'https://sdl.inll.lu/':c.chapter===18?'https://sdl.inll.lu/':c.chapter===17?'https://sdl.inll.lu/':c.chapter===16?'https://sdl.inll.lu/':c.chapter===15?'https://sdl.inll.lu/':c.chapter===14?'https://sdl.inll.lu/':c.chapter===13?'https://sdl.inll.lu/':c.chapter===12?'https://sdl.inll.lu/':c.chapter===11?'https://sdl.inll.lu/':c.chapter===10?'https://sdl.inll.lu/':c.chapter===9?'https://sdl.inll.lu/':c.chapter===8?'https://sdl.inll.lu/':c.chapter===7?'https://sdl.inll.lu/book-a1-2017-2018-2020-2021/':'https://sdl.inll.lu/book-a1-2017-2018-2020-2021/kapitel-'+c.chapter+'/',audio:''};
}
$('k2-import').onclick=async()=>{
 const ticket=adminTicket(),json=$('k2-json').files?.[0],zip=$('k2-zip').files?.[0],out=$('k2-status');
 if(ticket===null||busy||recording||starting||preparing||!restored||loading||asrLoading||asrSwitching||activeJob||queueCount()>0)return;
 if(!json||!zip){out.textContent='اختر ملف JSON الخاص وأرشيف تسجيلات الفصل الثاني ZIP.';return}
 if(bookLoading||$('auto-zip').disabled){out.textContent='انتظر انتهاء إعداد الفصل الأول ثم أعد المحاولة.';return}
 cancelAutoAdvance();clearRef();bookModule?.pause();busy=true;$('book').inert=true;setControls();
 try{
  if(json.size>1024*1024)throw Error('ملف دفعة كبير جدًا');
  const lex=await loadLexicon(),cards=parseK2Pack(JSON.parse(await json.text()),pilotLessons,lex),next=stageK2Cards(saved,cards),count=next.length-(saved.chapterCards||[]).length;
  cards.forEach(c=>makePrivateChapterLesson(c,lex));out.textContent='جاري التحقق من البصمات الأصلية…';
  const audio=await prepareK2Audio(zip,cards,(n)=>out.textContent='التحقق من التسجيل '+n+'…');
  requireAdmin(ticket);
  if(!confirm('إضافة '+count+' بطاقة جديدة للفصل الثاني؟ لن تتغير البطاقات السابقة أو نتائجها. البطاقات الجديدة تحتاج مراجعة الصوت.')){out.textContent='أُلغي الاستيراد.';return}
  await storeK2Audio(audio,()=>requireAdmin(ticket));requireAdmin(ticket);
  const oldId=current()?.id,updated={...saved,chapterCards:next};
  try{localStorage.setItem(KEY,JSON.stringify(updated))}catch{throw Error('تعذر حفظ البطاقات؛ قد تكون الذاكرة ممتلئة. لم تتغير البطاقات السابقة.')}
  saved=updated;autoLex=lex;rebuildAuto(lex);index=Math.max(0,lessons.findIndex(l=>l.id===oldId));buildLessonList();render();
  out.textContent='أضيفت '+count+' بطاقة؛ الفصل الثاني: '+next.filter(c=>c.chapter===2).length+' بطاقة. البطاقات والنتائج السابقة محفوظة.';
  $('k2-json').value='';$('k2-zip').value='';
 }catch(e){out.textContent='تعذر استيراد الدفعة: '+e.message}
 finally{$('book').inert=false;busy=false;setControls();void pump()}
};
function k3StatusText(s){
 return 'الأرشيف المحلي: '+s.count+'/27 تسجيلًا أصليًا '+(s.complete?'✓ جاهز — يكفي ملف JSON في الدفعات التالية.':'· يلزم استكمال ZIP مرة واحدة.');
}
async function refreshK3Archive(){
 if(!isAdmin()||k3Checking||busy)return;
 k3Checking=true;setControls();
 try{const s=await archiveStatus();$('k3-archive-state').textContent=k3StatusText(s)}
 catch(e){$('k3-archive-state').textContent='تعذر التحقق من الأرشيف: '+e.message}
 finally{k3Checking=false;setControls()}
}
$('k3-refresh').onclick=refreshK3Archive;
function canImportK3(ticket){return ticket!==null&&!busy&&!recording&&!starting&&!preparing&&restored&&!loading&&!asrLoading&&!asrSwitching&&!activeJob&&!queueCount()&&!k3Checking&&!k4Checking&&!k5Checking&&!k6Checking&&!k7Checking&&!k8Checking&&!k9Checking&&!k10Checking&&!k11Checking&&!k12Checking&&!k13Checking&&!k14Checking&&!k15Checking&&!k16Checking&&!k17Checking&&!k18Checking&&!k19Checking&&!k20Checking&&!k21Checking&&!k22Checking&&!k23Checking&&!k24Checking&&!bookLoading&&!$('auto-zip').disabled}
$('k3-archive').onclick=async()=>{
 const ticket=adminTicket(),file=$('k3-zip').files?.[0],out=$('k3-status');
 if(!canImportK3(ticket))return;
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();busy=true;$('book').inert=true;setControls();
 try{
  const prior=await archiveStatus();requireAdmin(ticket);
  if(prior.complete){$('k3-archive-state').textContent=k3StatusText(prior);out.textContent='الأرشيف جاهز مسبقًا؛ لا حاجة لإعادة الاستيراد.';$('k3-zip').value='';return}
  if(!file)throw Error('اختر Kapitel3_mp3.zip الأصلي.');
  if(!confirm('حفظ الأصوات الأصلية للفصل الثالث مرة واحدة؟ تحتاج التسجيلات كلها نحو 16.5 MB من التخزين. لا تتغير البطاقات أو النتائج.')){out.textContent='أُلغيت الأرشفة.';return}
  const result=await archiveK3(file,{guard:()=>requireAdmin(ticket),progress:(done,total,n)=>{$('k3-archive-state').textContent=done+'/'+total+' · التحقق من التسجيل '+n+'…'}});
  $('k3-archive-state').textContent=k3StatusText(result);out.textContent='اكتملت الأرشفة. حُفظ '+result.added+' تسجيلًا جديدًا دون تغيير الصوت الأصلي. اختر ملف JSON عند إضافة البطاقات.';$('k3-zip').value='';
 }catch(e){out.textContent='تعذر إكمال الأرشفة: '+e.message+' — يمكنك استئنافها دون إعادة حفظ التسجيلات المكتملة.';try{$('k3-archive-state').textContent=k3StatusText(await archiveStatus())}catch{}}
 finally{$('book').inert=false;busy=false;setControls();void pump()}
};
$('k3-import').onclick=async()=>{
 const ticket=adminTicket(),file=$('k3-json').files?.[0],out=$('k3-status');
 if(!canImportK3(ticket))return;
 if(!file){out.textContent='اختر ملف JSON للدفعة.';return}
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();busy=true;$('book').inert=true;setControls();
 try{
  if(file.size>1024*1024)throw Error('ملف دفعة كبير جدًا');
  const status=await requireK3Audio();$('k3-archive-state').textContent=k3StatusText(status);
  const lex=await loadLexicon(),cards=parseK3Pack(JSON.parse(await file.text()),pilotLessons,lex),next=stageK3Cards(saved,cards),count=next.length-(saved.chapterCards||[]).length;
  cards.forEach(c=>makePrivateChapterLesson(c,lex));requireAdmin(ticket);
  if(!count){out.textContent='البطاقات موجودة مسبقًا؛ لم تُكرر ولم تتغير النتائج.';$('k3-json').value='';return}
  if(!confirm('إضافة '+count+' بطاقة جديدة للفصل الثالث من الأرشيف المحلي؟ لن تتغير البطاقات أو النتائج السابقة.')){out.textContent='أُلغي الاستيراد.';return}
  requireAdmin(ticket);
  const oldId=current()?.id,updated={...saved,chapterCards:next};
  try{localStorage.setItem(KEY,JSON.stringify(updated))}catch{throw Error('تعذر حفظ البطاقات. لم تتغير البطاقات السابقة.')}
  saved=updated;autoLex=lex;rebuildAuto(lex);index=Math.max(0,lessons.findIndex(l=>l.id===oldId));buildLessonList();render();
  out.textContent='أضيفت '+count+' بطاقة؛ الفصل الثالث: '+next.filter(c=>c.chapter===3).length+' بطاقة. البطاقات والنتائج السابقة محفوظة.';$('k3-json').value='';
 }catch(e){out.textContent='تعذر استيراد الدفعة: '+e.message;try{$('k3-archive-state').textContent=k3StatusText(await archiveStatus())}catch{}}
 finally{$('book').inert=false;busy=false;setControls();void pump()}
};
function k4StatusText(s){
 return 'الأرشيف المحلي: '+s.count+'/16 تسجيلًا أصليًا '+(s.complete?'✓ جاهز — يكفي ملف JSON في الدفعات التالية.':'· يلزم استكمال ZIP مرة واحدة.');
}
async function refreshK4Archive(){
 if(!isAdmin()||k4Checking||busy)return;
 k4Checking=true;setControls();
 try{const s=await archiveStatus4();$('k4-archive-state').textContent=k4StatusText(s)}
 catch(e){$('k4-archive-state').textContent='تعذر التحقق من الأرشيف: '+e.message}
 finally{k4Checking=false;setControls()}
}
$('k4-refresh').onclick=refreshK4Archive;
function canImportK4(ticket){return ticket!==null&&!busy&&!recording&&!starting&&!preparing&&restored&&!loading&&!asrLoading&&!asrSwitching&&!activeJob&&!queueCount()&&!k3Checking&&!k4Checking&&!k5Checking&&!k6Checking&&!k7Checking&&!k8Checking&&!k9Checking&&!k10Checking&&!k11Checking&&!k12Checking&&!k13Checking&&!k14Checking&&!k15Checking&&!k16Checking&&!k17Checking&&!k18Checking&&!k19Checking&&!k20Checking&&!k21Checking&&!k22Checking&&!k23Checking&&!k24Checking&&!bookLoading&&!$('auto-zip').disabled}
$('k4-archive').onclick=async()=>{
 const ticket=adminTicket(),file=$('k4-zip').files?.[0],out=$('k4-status');
 if(!canImportK4(ticket))return;
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();busy=true;$('book').inert=true;setControls();
 try{
  const prior=await archiveStatus4();requireAdmin(ticket);
  if(prior.complete){$('k4-archive-state').textContent=k4StatusText(prior);out.textContent='الأرشيف جاهز مسبقًا؛ لا حاجة لإعادة الاستيراد.';$('k4-zip').value='';return}
  if(!file)throw Error('اختر Kapitel4_mp3.zip الأصلي.');
  if(!confirm('حفظ الأصوات الأصلية للفصل الرابع مرة واحدة؟ تحتاج التسجيلات كلها نحو 11.2 MB من التخزين. لا تتغير البطاقات أو النتائج.')){out.textContent='أُلغيت الأرشفة.';return}
  const result=await archiveK4(file,{guard:()=>requireAdmin(ticket),progress:(done,total,n)=>{$('k4-archive-state').textContent=done+'/'+total+' · التحقق من التسجيل '+n+'…'}});
  $('k4-archive-state').textContent=k4StatusText(result);out.textContent='اكتملت الأرشفة. حُفظ '+result.added+' تسجيلًا جديدًا دون تغيير الصوت الأصلي. اختر ملف JSON عند إضافة البطاقات.';$('k4-zip').value='';
 }catch(e){out.textContent='تعذر إكمال الأرشفة: '+e.message+' — يمكنك استئنافها دون إعادة حفظ التسجيلات المكتملة.';try{$('k4-archive-state').textContent=k4StatusText(await archiveStatus4())}catch{}}
 finally{$('book').inert=false;busy=false;setControls();void pump()}
};
$('k4-import').onclick=async()=>{
 const ticket=adminTicket(),file=$('k4-json').files?.[0],out=$('k4-status');
 if(!canImportK4(ticket))return;
 if(!file){out.textContent='اختر ملف JSON للدفعة.';return}
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();busy=true;$('book').inert=true;setControls();
 try{
  if(file.size>1024*1024)throw Error('ملف دفعة كبير جدًا');
  const status=await requireK4Audio();$('k4-archive-state').textContent=k4StatusText(status);
  const lex=await loadLexicon(),cards=parseK4Pack(JSON.parse(await file.text()),pilotLessons,lex),next=stageK4Cards(saved,cards),count=next.length-(saved.chapterCards||[]).length;
  cards.forEach(c=>makePrivateChapterLesson(c,lex));requireAdmin(ticket);
  if(!count){out.textContent='البطاقات موجودة مسبقًا؛ لم تُكرر ولم تتغير النتائج.';$('k4-json').value='';return}
  if(!confirm('إضافة '+count+' بطاقة جديدة للفصل الرابع من الأرشيف المحلي؟ لن تتغير البطاقات أو النتائج السابقة.')){out.textContent='أُلغي الاستيراد.';return}
  requireAdmin(ticket);
  const oldId=current()?.id,updated={...saved,chapterCards:next};
  try{localStorage.setItem(KEY,JSON.stringify(updated))}catch{throw Error('تعذر حفظ البطاقات. لم تتغير البطاقات السابقة.')}
  saved=updated;autoLex=lex;rebuildAuto(lex);index=Math.max(0,lessons.findIndex(l=>l.id===oldId));buildLessonList();render();
  out.textContent='أضيفت '+count+' بطاقة؛ الفصل الرابع: '+next.filter(c=>c.chapter===4).length+' بطاقة. البطاقات والنتائج السابقة محفوظة.';$('k4-json').value='';
 }catch(e){out.textContent='تعذر استيراد الدفعة: '+e.message;try{$('k4-archive-state').textContent=k4StatusText(await archiveStatus4())}catch{}}
 finally{$('book').inert=false;busy=false;setControls();void pump()}
};
function k5StatusText(s){
 return 'الأرشيف المحلي: '+s.count+'/28 تسجيلًا أصليًا '+(s.complete?'✓ جاهز — يكفي ملف JSON في الدفعات التالية.':'· يلزم استكمال ZIP مرة واحدة.');
}
async function refreshK5Archive(){
 if(!isAdmin()||k5Checking||busy)return;
 k5Checking=true;setControls();
 try{const s=await archiveStatus5();$('k5-archive-state').textContent=k5StatusText(s)}
 catch(e){$('k5-archive-state').textContent='تعذر التحقق من الأرشيف: '+e.message}
 finally{k5Checking=false;setControls()}
}
$('k5-refresh').onclick=refreshK5Archive;
function canImportK5(ticket){return ticket!==null&&!busy&&!recording&&!starting&&!preparing&&restored&&!loading&&!asrLoading&&!asrSwitching&&!activeJob&&!queueCount()&&!k3Checking&&!k4Checking&&!k5Checking&&!k6Checking&&!k7Checking&&!k8Checking&&!k9Checking&&!k10Checking&&!k11Checking&&!k12Checking&&!k13Checking&&!k14Checking&&!k15Checking&&!k16Checking&&!k17Checking&&!k18Checking&&!k19Checking&&!k20Checking&&!k21Checking&&!k22Checking&&!k23Checking&&!k24Checking&&!bookLoading&&!$('auto-zip').disabled}
$('k5-archive').onclick=async()=>{
 const ticket=adminTicket(),file=$('k5-zip').files?.[0],out=$('k5-status');
 if(!canImportK5(ticket))return;
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();busy=true;$('book').inert=true;setControls();
 try{
  const prior=await archiveStatus5();requireAdmin(ticket);
  if(prior.complete){$('k5-archive-state').textContent=k5StatusText(prior);out.textContent='الأرشيف جاهز مسبقًا؛ لا حاجة لإعادة الاستيراد.';$('k5-zip').value='';return}
  if(!file)throw Error('اختر Kapitel5_mp3.zip الأصلي.');
  if(!confirm('حفظ الأصوات الأصلية للفصل الخامس مرة واحدة؟ تحتاج التسجيلات كلها نحو 17.8 MB من التخزين. لا تتغير البطاقات أو النتائج.')){out.textContent='أُلغيت الأرشفة.';return}
  const result=await archiveK5(file,{guard:()=>requireAdmin(ticket),progress:(done,total,n)=>{$('k5-archive-state').textContent=done+'/'+total+' · التحقق من التسجيل '+n+'…'}});
  $('k5-archive-state').textContent=k5StatusText(result);out.textContent='اكتملت الأرشفة. حُفظ '+result.added+' تسجيلًا جديدًا دون تغيير الصوت الأصلي. اختر ملف JSON عند إضافة البطاقات.';$('k5-zip').value='';
 }catch(e){out.textContent='تعذر إكمال الأرشفة: '+e.message+' — يمكنك استئنافها دون إعادة حفظ التسجيلات المكتملة.';try{$('k5-archive-state').textContent=k5StatusText(await archiveStatus5())}catch{}}
 finally{$('book').inert=false;busy=false;setControls();void pump()}
};
$('k5-import').onclick=async()=>{
 const ticket=adminTicket(),file=$('k5-json').files?.[0],out=$('k5-status');
 if(!canImportK5(ticket))return;
 if(!file){out.textContent='اختر ملف JSON للدفعة.';return}
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();busy=true;$('book').inert=true;setControls();
 try{
  if(file.size>1024*1024)throw Error('ملف دفعة كبير جدًا');
  const status=await requireK5Audio();$('k5-archive-state').textContent=k5StatusText(status);
  const lex=await loadLexicon(),cards=parseK5Pack(JSON.parse(await file.text()),pilotLessons,lex),next=stageK5Cards(saved,cards),count=next.length-(saved.chapterCards||[]).length;
  cards.forEach(c=>makePrivateChapterLesson(c,lex));requireAdmin(ticket);
  if(!count){out.textContent='البطاقات موجودة مسبقًا؛ لم تُكرر ولم تتغير النتائج.';$('k5-json').value='';return}
  if(!confirm('إضافة '+count+' بطاقة جديدة للفصل الخامس من الأرشيف المحلي؟ لن تتغير البطاقات أو النتائج السابقة.')){out.textContent='أُلغي الاستيراد.';return}
  requireAdmin(ticket);
  const oldId=current()?.id,updated={...saved,chapterCards:next};
  try{localStorage.setItem(KEY,JSON.stringify(updated))}catch{throw Error('تعذر حفظ البطاقات. لم تتغير البطاقات السابقة.')}
  saved=updated;autoLex=lex;rebuildAuto(lex);index=Math.max(0,lessons.findIndex(l=>l.id===oldId));buildLessonList();render();
  out.textContent='أضيفت '+count+' بطاقة؛ الفصل الخامس: '+next.filter(c=>c.chapter===5).length+' بطاقة. البطاقات والنتائج السابقة محفوظة.';$('k5-json').value='';
 }catch(e){out.textContent='تعذر استيراد الدفعة: '+e.message;try{$('k5-archive-state').textContent=k5StatusText(await archiveStatus5())}catch{}}
 finally{$('book').inert=false;busy=false;setControls();void pump()}
};
function k6StatusText(s){
 return 'الأرشيف المحلي: '+s.count+'/22 تسجيلًا أصليًا '+(s.complete?'✓ جاهز — يكفي ملف JSON في الدفعات التالية.':'· يلزم استكمال ZIP مرة واحدة.');
}
async function refreshK6Archive(){
 if(!isAdmin()||k6Checking||busy)return;
 k6Checking=true;setControls();
 try{const s=await archiveStatus6();$('k6-archive-state').textContent=k6StatusText(s)}
 catch(e){$('k6-archive-state').textContent='تعذر التحقق من الأرشيف: '+e.message}
 finally{k6Checking=false;setControls()}
}
$('k6-refresh').onclick=refreshK6Archive;
function canImportK6(ticket){return ticket!==null&&!busy&&!recording&&!starting&&!preparing&&restored&&!loading&&!asrLoading&&!asrSwitching&&!activeJob&&!queueCount()&&!k3Checking&&!k4Checking&&!k5Checking&&!k6Checking&&!k7Checking&&!k8Checking&&!k9Checking&&!k10Checking&&!k11Checking&&!k12Checking&&!k13Checking&&!k14Checking&&!k15Checking&&!k16Checking&&!k17Checking&&!k18Checking&&!k19Checking&&!k20Checking&&!k21Checking&&!k22Checking&&!k23Checking&&!k24Checking&&!bookLoading&&!$('auto-zip').disabled}
$('k6-archive').onclick=async()=>{
 const ticket=adminTicket(),file=$('k6-zip').files?.[0],out=$('k6-status');
 if(!canImportK6(ticket))return;
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();busy=true;$('book').inert=true;setControls();
 try{
  const prior=await archiveStatus6();requireAdmin(ticket);
  if(prior.complete){$('k6-archive-state').textContent=k6StatusText(prior);out.textContent='الأرشيف جاهز مسبقًا؛ لا حاجة لإعادة الاستيراد.';$('k6-zip').value='';return}
  if(!file)throw Error('اختر Kapitel-6_mp3.zip الأصلي.');
  if(!confirm('حفظ الأصوات الأصلية للفصل السادس مرة واحدة؟ تحتاج التسجيلات كلها نحو 12.9 MB من التخزين. لا تتغير البطاقات أو النتائج.')){out.textContent='أُلغيت الأرشفة.';return}
  const result=await archiveK6(file,{guard:()=>requireAdmin(ticket),progress:(done,total,n)=>{$('k6-archive-state').textContent=done+'/'+total+' · التحقق من التسجيل '+n+'…'}});
  $('k6-archive-state').textContent=k6StatusText(result);out.textContent='اكتملت الأرشفة. حُفظ '+result.added+' تسجيلًا جديدًا دون تغيير الصوت الأصلي. اختر ملف JSON عند إضافة البطاقات.';$('k6-zip').value='';
 }catch(e){out.textContent='تعذر إكمال الأرشفة: '+e.message+' — يمكنك استئنافها دون إعادة حفظ التسجيلات المكتملة.';try{$('k6-archive-state').textContent=k6StatusText(await archiveStatus6())}catch{}}
 finally{$('book').inert=false;busy=false;setControls();void pump()}
};
$('k6-import').onclick=async()=>{
 const ticket=adminTicket(),file=$('k6-json').files?.[0],out=$('k6-status');
 if(!canImportK6(ticket))return;
 if(!file){out.textContent='اختر ملف JSON للدفعة.';return}
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();busy=true;$('book').inert=true;setControls();
 try{
  if(file.size>1024*1024)throw Error('ملف دفعة كبير جدًا');
  const status=await requireK6Audio();$('k6-archive-state').textContent=k6StatusText(status);
  const lex=await loadLexicon(),cards=parseK6Pack(JSON.parse(await file.text()),pilotLessons,lex),next=stageK6Cards(saved,cards),count=next.length-(saved.chapterCards||[]).length;
  cards.forEach(c=>makePrivateChapterLesson(c,lex));requireAdmin(ticket);
  if(!count){out.textContent='البطاقات موجودة مسبقًا؛ لم تُكرر ولم تتغير النتائج.';$('k6-json').value='';return}
  if(!confirm('إضافة '+count+' بطاقة جديدة للفصل السادس من الأرشيف المحلي؟ لن تتغير البطاقات أو النتائج السابقة.')){out.textContent='أُلغي الاستيراد.';return}
  requireAdmin(ticket);
  const oldId=current()?.id,updated={...saved,chapterCards:next};
  try{localStorage.setItem(KEY,JSON.stringify(updated))}catch{throw Error('تعذر حفظ البطاقات. لم تتغير البطاقات السابقة.')}
  saved=updated;autoLex=lex;rebuildAuto(lex);index=Math.max(0,lessons.findIndex(l=>l.id===oldId));buildLessonList();render();
  out.textContent='أضيفت '+count+' بطاقة؛ الفصل السادس: '+next.filter(c=>c.chapter===6).length+' بطاقة. البطاقات والنتائج السابقة محفوظة.';$('k6-json').value='';
 }catch(e){out.textContent='تعذر استيراد الدفعة: '+e.message;try{$('k6-archive-state').textContent=k6StatusText(await archiveStatus6())}catch{}}
 finally{$('book').inert=false;busy=false;setControls();void pump()}
};
function k7StatusText(s){
 return 'الأرشيف المحلي: '+s.count+'/2 تسجيل أصلي '+(s.complete?'✓ جاهز — يكفي ملف JSON في الدفعات التالية.':'· يلزم استكمال ZIP مرة واحدة.');
}
async function refreshK7Archive(){
 if(!isAdmin()||k7Checking||busy)return;
 k7Checking=true;setControls();
 try{const s=await archiveStatus7();$('k7-archive-state').textContent=k7StatusText(s)}
 catch(e){$('k7-archive-state').textContent='تعذر التحقق من الأرشيف: '+e.message}
 finally{k7Checking=false;setControls()}
}
$('k7-refresh').onclick=refreshK7Archive;
function canImportK7(ticket){return ticket!==null&&!busy&&!recording&&!starting&&!preparing&&restored&&!loading&&!asrLoading&&!asrSwitching&&!activeJob&&!queueCount()&&!k3Checking&&!k4Checking&&!k5Checking&&!k6Checking&&!k7Checking&&!k8Checking&&!k9Checking&&!k10Checking&&!k11Checking&&!k12Checking&&!k13Checking&&!k14Checking&&!k15Checking&&!k16Checking&&!k17Checking&&!k18Checking&&!k19Checking&&!k20Checking&&!k21Checking&&!k22Checking&&!k23Checking&&!k24Checking&&!bookLoading&&!$('auto-zip').disabled}
$('k7-archive').onclick=async()=>{
 const ticket=adminTicket(),file=$('k7-zip').files?.[0],out=$('k7-status');
 if(!canImportK7(ticket))return;
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();busy=true;$('book').inert=true;setControls();
 try{
  const prior=await archiveStatus7();requireAdmin(ticket);
  if(prior.complete){$('k7-archive-state').textContent=k7StatusText(prior);out.textContent='الأرشيف جاهز مسبقًا؛ لا حاجة لإعادة الاستيراد.';$('k7-zip').value='';return}
  if(!file)throw Error('اختر WK1-WK2_mp3.zip الأصلي.');
  if(!confirm('حفظ الأصوات الأصلية للمراجعتين مرة واحدة؟ تحتاج التسجيلات كلها نحو 3.25 MB من التخزين. لا تتغير البطاقات أو النتائج.')){out.textContent='أُلغيت الأرشفة.';return}
  const result=await archiveK7(file,{guard:()=>requireAdmin(ticket),progress:(done,total,n)=>{$('k7-archive-state').textContent=done+'/'+total+' · التحقق من التسجيل '+n+'…'}});
  $('k7-archive-state').textContent=k7StatusText(result);out.textContent='اكتملت الأرشفة. حُفظ '+result.added+' تسجيلًا جديدًا دون تغيير الصوت الأصلي. اختر ملف JSON عند إضافة البطاقات.';$('k7-zip').value='';
 }catch(e){out.textContent='تعذر إكمال الأرشفة: '+e.message+' — يمكنك استئنافها دون إعادة حفظ التسجيلات المكتملة.';try{$('k7-archive-state').textContent=k7StatusText(await archiveStatus7())}catch{}}
 finally{$('book').inert=false;busy=false;setControls();void pump()}
};
$('k7-import').onclick=async()=>{
 const ticket=adminTicket(),file=$('k7-json').files?.[0],out=$('k7-status');
 if(!canImportK7(ticket))return;
 if(!file){out.textContent='اختر ملف JSON للدفعة.';return}
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();busy=true;$('book').inert=true;setControls();
 try{
  if(file.size>1024*1024)throw Error('ملف دفعة كبير جدًا');
  const status=await requireK7Audio();$('k7-archive-state').textContent=k7StatusText(status);
  const lex=await loadLexicon(),cards=parseK7Pack(JSON.parse(await file.text()),pilotLessons,lex),next=stageK7Cards(saved,cards),count=next.length-(saved.chapterCards||[]).length;
  cards.forEach(c=>makePrivateChapterLesson(c,lex));requireAdmin(ticket);
  if(!count){out.textContent='البطاقات موجودة مسبقًا؛ لم تُكرر ولم تتغير النتائج.';$('k7-json').value='';return}
  if(!confirm('إضافة '+count+' بطاقة جديدة للمراجعتين من الأرشيف المحلي؟ لن تتغير البطاقات أو النتائج السابقة.')){out.textContent='أُلغي الاستيراد.';return}
  requireAdmin(ticket);
  const oldId=current()?.id,updated={...saved,chapterCards:next};
  try{localStorage.setItem(KEY,JSON.stringify(updated))}catch{throw Error('تعذر حفظ البطاقات. لم تتغير البطاقات السابقة.')}
  saved=updated;autoLex=lex;rebuildAuto(lex);index=Math.max(0,lessons.findIndex(l=>l.id===oldId));buildLessonList();render();
  out.textContent='أضيفت '+count+' بطاقة؛ المراجعتان: '+next.filter(c=>c.chapter===7).length+' بطاقة. البطاقات والنتائج السابقة محفوظة.';$('k7-json').value='';
 }catch(e){out.textContent='تعذر استيراد الدفعة: '+e.message;try{$('k7-archive-state').textContent=k7StatusText(await archiveStatus7())}catch{}}
 finally{$('book').inert=false;busy=false;setControls();void pump()}
};
function k8StatusText(s){
 return 'الأرشيف المحلي: '+s.count+'/19 تسجيل أصلي '+(s.complete?'✓ جاهز — يكفي ملف JSON في الدفعات التالية.':'· يلزم استكمال ZIP مرة واحدة.');
}
async function refreshK8Archive(){
 if(!isAdmin()||k8Checking||busy)return;
 k8Checking=true;setControls();
 try{const s=await archiveStatus8();$('k8-archive-state').textContent=k8StatusText(s)}
 catch(e){$('k8-archive-state').textContent='تعذر التحقق من الأرشيف: '+e.message}
 finally{k8Checking=false;setControls()}
}
$('k8-refresh').onclick=refreshK8Archive;
function canImportK8(ticket){return ticket!==null&&!busy&&!recording&&!starting&&!preparing&&restored&&!loading&&!asrLoading&&!asrSwitching&&!activeJob&&!queueCount()&&!k3Checking&&!k4Checking&&!k5Checking&&!k6Checking&&!k7Checking&&!k8Checking&&!k9Checking&&!k10Checking&&!k11Checking&&!k12Checking&&!k13Checking&&!k14Checking&&!k15Checking&&!k16Checking&&!k17Checking&&!k18Checking&&!k19Checking&&!k20Checking&&!k21Checking&&!k22Checking&&!k23Checking&&!k24Checking&&!bookLoading&&!$('auto-zip').disabled}
$('k8-archive').onclick=async()=>{
 const ticket=adminTicket(),file=$('k8-zip').files?.[0],out=$('k8-status');
 if(!canImportK8(ticket))return;
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();busy=true;$('book').inert=true;setControls();
 try{
  const prior=await archiveStatus8();requireAdmin(ticket);
  if(prior.complete){$('k8-archive-state').textContent=k8StatusText(prior);out.textContent='الأرشيف جاهز مسبقًا؛ لا حاجة لإعادة الاستيراد.';$('k8-zip').value='';return}
  if(!file)throw Error('اختر SDL2_K1.zip الأصلي.');
  if(!confirm('حفظ الأصوات الأصلية للفصل الأول من A2.1 مرة واحدة؟ تحتاج التسجيلات كلها نحو 17.25 MB من التخزين. لا تتغير البطاقات أو النتائج.')){out.textContent='أُلغيت الأرشفة.';return}
  const result=await archiveK8(file,{guard:()=>requireAdmin(ticket),progress:(done,total,n)=>{$('k8-archive-state').textContent=done+'/'+total+' · التحقق من التسجيل '+n+'…'}});
  $('k8-archive-state').textContent=k8StatusText(result);out.textContent='اكتملت الأرشفة. حُفظ '+result.added+' تسجيلًا جديدًا دون تغيير الصوت الأصلي. اختر ملف JSON عند إضافة البطاقات.';$('k8-zip').value='';
 }catch(e){out.textContent='تعذر إكمال الأرشفة: '+e.message+' — يمكنك استئنافها دون إعادة حفظ التسجيلات المكتملة.';try{$('k8-archive-state').textContent=k8StatusText(await archiveStatus8())}catch{}}
 finally{$('book').inert=false;busy=false;setControls();void pump()}
};
$('k8-import').onclick=async()=>{
 const ticket=adminTicket(),file=$('k8-json').files?.[0],out=$('k8-status');
 if(!canImportK8(ticket))return;
 if(!file){out.textContent='اختر ملف JSON للدفعة.';return}
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();busy=true;$('book').inert=true;setControls();
 try{
  if(file.size>1024*1024)throw Error('ملف دفعة كبير جدًا');
  const status=await requireK8Audio();$('k8-archive-state').textContent=k8StatusText(status);
  const lex=await loadLexicon(),cards=parseK8Pack(JSON.parse(await file.text()),pilotLessons,lex),next=stageK8Cards(saved,cards),count=next.length-(saved.chapterCards||[]).length;
  cards.forEach(c=>makePrivateChapterLesson(c,lex));requireAdmin(ticket);
  if(!count){out.textContent='البطاقات موجودة مسبقًا؛ لم تُكرر ولم تتغير النتائج.';$('k8-json').value='';return}
  if(!confirm('إضافة '+count+' بطاقة جديدة للفصل الأول من A2.1 من الأرشيف المحلي؟ لن تتغير البطاقات أو النتائج السابقة.')){out.textContent='أُلغي الاستيراد.';return}
  requireAdmin(ticket);
  const oldId=current()?.id,updated={...saved,chapterCards:next};
  try{localStorage.setItem(KEY,JSON.stringify(updated))}catch{throw Error('تعذر حفظ البطاقات. لم تتغير البطاقات السابقة.')}
  saved=updated;autoLex=lex;rebuildAuto(lex);index=Math.max(0,lessons.findIndex(l=>l.id===oldId));buildLessonList();render();
  out.textContent='أضيفت '+count+' بطاقة؛ الفصل الأول من A2.1: '+next.filter(c=>c.chapter===8).length+' بطاقة. البطاقات والنتائج السابقة محفوظة.';$('k8-json').value='';
 }catch(e){out.textContent='تعذر استيراد الدفعة: '+e.message;try{$('k8-archive-state').textContent=k8StatusText(await archiveStatus8())}catch{}}
 finally{$('book').inert=false;busy=false;setControls();void pump()}
};
function k9StatusText(s){
 return 'الأرشيف المحلي: '+s.count+'/19 تسجيل أصلي '+(s.complete?'✓ جاهز — يكفي ملف JSON في الدفعات التالية.':'· يلزم استكمال ZIP مرة واحدة.');
}
async function refreshK9Archive(){
 if(!isAdmin()||k9Checking||busy)return;
 k9Checking=true;setControls();
 try{const s=await archiveStatus9();$('k9-archive-state').textContent=k9StatusText(s)}
 catch(e){$('k9-archive-state').textContent='تعذر التحقق من الأرشيف: '+e.message}
 finally{k9Checking=false;setControls()}
}
$('k9-refresh').onclick=refreshK9Archive;
function canImportK9(ticket){return ticket!==null&&!busy&&!recording&&!starting&&!preparing&&restored&&!loading&&!asrLoading&&!asrSwitching&&!activeJob&&!queueCount()&&!k3Checking&&!k4Checking&&!k5Checking&&!k6Checking&&!k7Checking&&!k8Checking&&!k9Checking&&!k10Checking&&!k11Checking&&!k12Checking&&!k13Checking&&!k14Checking&&!k15Checking&&!k16Checking&&!k17Checking&&!k18Checking&&!k19Checking&&!k20Checking&&!k21Checking&&!k22Checking&&!k23Checking&&!k24Checking&&!bookLoading&&!$('auto-zip').disabled}
$('k9-archive').onclick=async()=>{
 const ticket=adminTicket(),file=$('k9-zip').files?.[0],out=$('k9-status');
 if(!canImportK9(ticket))return;
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();busy=true;$('book').inert=true;setControls();
 try{
  const prior=await archiveStatus9();requireAdmin(ticket);
  if(prior.complete){$('k9-archive-state').textContent=k9StatusText(prior);out.textContent='الأرشيف جاهز مسبقًا؛ لا حاجة لإعادة الاستيراد.';$('k9-zip').value='';return}
  if(!file)throw Error('اختر SDL2_K2.zip الأصلي.');
  if(!confirm('حفظ الأصوات الأصلية للفصل الأول من A2.1 مرة واحدة؟ تحتاج التسجيلات كلها نحو 13.12 MB من التخزين. لا تتغير البطاقات أو النتائج.')){out.textContent='أُلغيت الأرشفة.';return}
  const result=await archiveK9(file,{guard:()=>requireAdmin(ticket),progress:(done,total,n)=>{$('k9-archive-state').textContent=done+'/'+total+' · التحقق من التسجيل '+n+'…'}});
  $('k9-archive-state').textContent=k9StatusText(result);out.textContent='اكتملت الأرشفة. حُفظ '+result.added+' تسجيلًا جديدًا دون تغيير الصوت الأصلي. اختر ملف JSON عند إضافة البطاقات.';$('k9-zip').value='';
 }catch(e){out.textContent='تعذر إكمال الأرشفة: '+e.message+' — يمكنك استئنافها دون إعادة حفظ التسجيلات المكتملة.';try{$('k9-archive-state').textContent=k9StatusText(await archiveStatus9())}catch{}}
 finally{$('book').inert=false;busy=false;setControls();void pump()}
};
$('k9-import').onclick=async()=>{
 const ticket=adminTicket(),file=$('k9-json').files?.[0],out=$('k9-status');
 if(!canImportK9(ticket))return;
 if(!file){out.textContent='اختر ملف JSON للدفعة.';return}
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();busy=true;$('book').inert=true;setControls();
 try{
  if(file.size>1024*1024)throw Error('ملف دفعة كبير جدًا');
  const status=await requireK9Audio();$('k9-archive-state').textContent=k9StatusText(status);
  const lex=await loadLexicon(),cards=parseK9Pack(JSON.parse(await file.text()),pilotLessons,lex),next=stageK9Cards(saved,cards),count=next.length-(saved.chapterCards||[]).length;
  cards.forEach(c=>makePrivateChapterLesson(c,lex));requireAdmin(ticket);
  if(!count){out.textContent='البطاقات موجودة مسبقًا؛ لم تُكرر ولم تتغير النتائج.';$('k9-json').value='';return}
  if(!confirm('إضافة '+count+' بطاقة جديدة للفصل الأول من A2.1 من الأرشيف المحلي؟ لن تتغير البطاقات أو النتائج السابقة.')){out.textContent='أُلغي الاستيراد.';return}
  requireAdmin(ticket);
  const oldId=current()?.id,updated={...saved,chapterCards:next};
  try{localStorage.setItem(KEY,JSON.stringify(updated))}catch{throw Error('تعذر حفظ البطاقات. لم تتغير البطاقات السابقة.')}
  saved=updated;autoLex=lex;rebuildAuto(lex);index=Math.max(0,lessons.findIndex(l=>l.id===oldId));buildLessonList();render();
  out.textContent='أضيفت '+count+' بطاقة؛ الفصل الثاني من A2.1: '+next.filter(c=>c.chapter===9).length+' بطاقة. البطاقات والنتائج السابقة محفوظة.';$('k9-json').value='';
 }catch(e){out.textContent='تعذر استيراد الدفعة: '+e.message;try{$('k9-archive-state').textContent=k9StatusText(await archiveStatus9())}catch{}}
 finally{$('book').inert=false;busy=false;setControls();void pump()}
};
function k10StatusText(s){
 return 'الأرشيف المحلي: '+s.count+'/27 تسجيل أصلي '+(s.complete?'✓ جاهز — يكفي ملف JSON في الدفعات التالية.':'· يلزم استكمال ZIP مرة واحدة.');
}
async function refreshK10Archive(){
 if(!isAdmin()||k10Checking||busy)return;
 k10Checking=true;setControls();
 try{const s=await archiveStatus10();$('k10-archive-state').textContent=k10StatusText(s)}
 catch(e){$('k10-archive-state').textContent='تعذر التحقق من الأرشيف: '+e.message}
 finally{k10Checking=false;setControls()}
}
$('k10-refresh').onclick=refreshK10Archive;
function canImportK10(ticket){return ticket!==null&&!busy&&!recording&&!starting&&!preparing&&restored&&!loading&&!asrLoading&&!asrSwitching&&!activeJob&&!queueCount()&&!k3Checking&&!k4Checking&&!k5Checking&&!k6Checking&&!k7Checking&&!k8Checking&&!k9Checking&&!k10Checking&&!k11Checking&&!k12Checking&&!k13Checking&&!k14Checking&&!k15Checking&&!k16Checking&&!k17Checking&&!k18Checking&&!k19Checking&&!k20Checking&&!k21Checking&&!k22Checking&&!k23Checking&&!k24Checking&&!bookLoading&&!$('auto-zip').disabled}
$('k10-archive').onclick=async()=>{
 const ticket=adminTicket(),file=$('k10-zip').files?.[0],out=$('k10-status');
 if(!canImportK10(ticket))return;
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();busy=true;$('book').inert=true;setControls();
 try{
  const prior=await archiveStatus10();requireAdmin(ticket);
  if(prior.complete){$('k10-archive-state').textContent=k10StatusText(prior);out.textContent='الأرشيف جاهز مسبقًا؛ لا حاجة لإعادة الاستيراد.';$('k10-zip').value='';return}
  if(!file)throw Error('اختر SDL2_K3-1.zip الأصلي.');
  if(!confirm('حفظ الأصوات الأصلية للفصل الأول من A2.1 مرة واحدة؟ تحتاج التسجيلات كلها نحو 21.64 MB من التخزين. لا تتغير البطاقات أو النتائج.')){out.textContent='أُلغيت الأرشفة.';return}
  const result=await archiveK10(file,{guard:()=>requireAdmin(ticket),progress:(done,total,n)=>{$('k10-archive-state').textContent=done+'/'+total+' · التحقق من التسجيل '+n+'…'}});
  $('k10-archive-state').textContent=k10StatusText(result);out.textContent='اكتملت الأرشفة. حُفظ '+result.added+' تسجيلًا جديدًا دون تغيير الصوت الأصلي. اختر ملف JSON عند إضافة البطاقات.';$('k10-zip').value='';
 }catch(e){out.textContent='تعذر إكمال الأرشفة: '+e.message+' — يمكنك استئنافها دون إعادة حفظ التسجيلات المكتملة.';try{$('k10-archive-state').textContent=k10StatusText(await archiveStatus10())}catch{}}
 finally{$('book').inert=false;busy=false;setControls();void pump()}
};
$('k10-import').onclick=async()=>{
 const ticket=adminTicket(),file=$('k10-json').files?.[0],out=$('k10-status');
 if(!canImportK10(ticket))return;
 if(!file){out.textContent='اختر ملف JSON للدفعة.';return}
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();busy=true;$('book').inert=true;setControls();
 try{
  if(file.size>1024*1024)throw Error('ملف دفعة كبير جدًا');
  const status=await requireK10Audio();$('k10-archive-state').textContent=k10StatusText(status);
  const lex=await loadLexicon(),cards=parseK10Pack(JSON.parse(await file.text()),pilotLessons,lex),next=stageK10Cards(saved,cards),count=next.length-(saved.chapterCards||[]).length;
  cards.forEach(c=>makePrivateChapterLesson(c,lex));requireAdmin(ticket);
  if(!count){out.textContent='البطاقات موجودة مسبقًا؛ لم تُكرر ولم تتغير النتائج.';$('k10-json').value='';return}
  if(!confirm('إضافة '+count+' بطاقة جديدة للفصل الأول من A2.1 من الأرشيف المحلي؟ لن تتغير البطاقات أو النتائج السابقة.')){out.textContent='أُلغي الاستيراد.';return}
  requireAdmin(ticket);
  const oldId=current()?.id,updated={...saved,chapterCards:next};
  try{localStorage.setItem(KEY,JSON.stringify(updated))}catch{throw Error('تعذر حفظ البطاقات. لم تتغير البطاقات السابقة.')}
  saved=updated;autoLex=lex;rebuildAuto(lex);index=Math.max(0,lessons.findIndex(l=>l.id===oldId));buildLessonList();render();
  out.textContent='أضيفت '+count+' بطاقة؛ الفصل الثالث من A2.1: '+next.filter(c=>c.chapter===10).length+' بطاقة. البطاقات والنتائج السابقة محفوظة.';$('k10-json').value='';
 }catch(e){out.textContent='تعذر استيراد الدفعة: '+e.message;try{$('k10-archive-state').textContent=k10StatusText(await archiveStatus10())}catch{}}
 finally{$('book').inert=false;busy=false;setControls();void pump()}
};
function k11StatusText(s){
 return 'الأرشيف المحلي: '+s.count+'/29 تسجيل أصلي '+(s.complete?'✓ جاهز — يكفي ملف JSON في الدفعات التالية.':'· يلزم استكمال ZIP مرة واحدة.');
}
async function refreshK11Archive(){
 if(!isAdmin()||k11Checking||busy)return;
 k11Checking=true;setControls();
 try{const s=await archiveStatus11();$('k11-archive-state').textContent=k11StatusText(s)}
 catch(e){$('k11-archive-state').textContent='تعذر التحقق من الأرشيف: '+e.message}
 finally{k11Checking=false;setControls()}
}
$('k11-refresh').onclick=refreshK11Archive;
function canImportK11(ticket){return ticket!==null&&!busy&&!recording&&!starting&&!preparing&&restored&&!loading&&!asrLoading&&!asrSwitching&&!activeJob&&!queueCount()&&!k3Checking&&!k4Checking&&!k5Checking&&!k6Checking&&!k7Checking&&!k8Checking&&!k9Checking&&!k10Checking&&!k11Checking&&!k12Checking&&!k13Checking&&!k14Checking&&!k15Checking&&!k16Checking&&!k17Checking&&!k18Checking&&!k19Checking&&!k20Checking&&!k21Checking&&!k22Checking&&!k23Checking&&!k24Checking&&!bookLoading&&!$('auto-zip').disabled}
$('k11-archive').onclick=async()=>{
 const ticket=adminTicket(),file=$('k11-zip').files?.[0],out=$('k11-status');
 if(!canImportK11(ticket))return;
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();busy=true;$('book').inert=true;setControls();
 try{
  const prior=await archiveStatus11();requireAdmin(ticket);
  if(prior.complete){$('k11-archive-state').textContent=k11StatusText(prior);out.textContent='الأرشيف جاهز مسبقًا؛ لا حاجة لإعادة الاستيراد.';$('k11-zip').value='';return}
  if(!file)throw Error('اختر SDL2_K4.zip الأصلي.');
  if(!confirm('حفظ الأصوات الأصلية للفصل الأول من A2.1 مرة واحدة؟ تحتاج التسجيلات كلها نحو 18.87 MB من التخزين. لا تتغير البطاقات أو النتائج.')){out.textContent='أُلغيت الأرشفة.';return}
  const result=await archiveK11(file,{guard:()=>requireAdmin(ticket),progress:(done,total,n)=>{$('k11-archive-state').textContent=done+'/'+total+' · التحقق من التسجيل '+n+'…'}});
  $('k11-archive-state').textContent=k11StatusText(result);out.textContent='اكتملت الأرشفة. حُفظ '+result.added+' تسجيلًا جديدًا دون تغيير الصوت الأصلي. اختر ملف JSON عند إضافة البطاقات.';$('k11-zip').value='';
 }catch(e){out.textContent='تعذر إكمال الأرشفة: '+e.message+' — يمكنك استئنافها دون إعادة حفظ التسجيلات المكتملة.';try{$('k11-archive-state').textContent=k11StatusText(await archiveStatus11())}catch{}}
 finally{$('book').inert=false;busy=false;setControls();void pump()}
};
$('k11-import').onclick=async()=>{
 const ticket=adminTicket(),file=$('k11-json').files?.[0],out=$('k11-status');
 if(!canImportK11(ticket))return;
 if(!file){out.textContent='اختر ملف JSON للدفعة.';return}
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();busy=true;$('book').inert=true;setControls();
 try{
  if(file.size>1024*1024)throw Error('ملف دفعة كبير جدًا');
  const status=await requireK11Audio();$('k11-archive-state').textContent=k11StatusText(status);
  const lex=await loadLexicon(),cards=parseK11Pack(JSON.parse(await file.text()),pilotLessons,lex),next=stageK11Cards(saved,cards),count=next.length-(saved.chapterCards||[]).length;
  cards.forEach(c=>makePrivateChapterLesson(c,lex));requireAdmin(ticket);
  if(!count){out.textContent='البطاقات موجودة مسبقًا؛ لم تُكرر ولم تتغير النتائج.';$('k11-json').value='';return}
  if(!confirm('إضافة '+count+' بطاقة جديدة للفصل الأول من A2.1 من الأرشيف المحلي؟ لن تتغير البطاقات أو النتائج السابقة.')){out.textContent='أُلغي الاستيراد.';return}
  requireAdmin(ticket);
  const oldId=current()?.id,updated={...saved,chapterCards:next};
  try{localStorage.setItem(KEY,JSON.stringify(updated))}catch{throw Error('تعذر حفظ البطاقات. لم تتغير البطاقات السابقة.')}
  saved=updated;autoLex=lex;rebuildAuto(lex);index=Math.max(0,lessons.findIndex(l=>l.id===oldId));buildLessonList();render();
  out.textContent='أضيفت '+count+' بطاقة؛ الفصل الرابع من A2.1: '+next.filter(c=>c.chapter===11).length+' بطاقة. البطاقات والنتائج السابقة محفوظة.';$('k11-json').value='';
 }catch(e){out.textContent='تعذر استيراد الدفعة: '+e.message;try{$('k11-archive-state').textContent=k11StatusText(await archiveStatus11())}catch{}}
 finally{$('book').inert=false;busy=false;setControls();void pump()}
};
function k12StatusText(s){
 return 'الأرشيف المحلي: '+s.count+'/16 تسجيل أصلي '+(s.complete?'✓ جاهز — يكفي ملف JSON في الدفعات التالية.':'· يلزم استكمال ZIP مرة واحدة.');
}
async function refreshK12Archive(){
 if(!isAdmin()||k12Checking||busy)return;
 k12Checking=true;setControls();
 try{const s=await archiveStatus12();$('k12-archive-state').textContent=k12StatusText(s)}
 catch(e){$('k12-archive-state').textContent='تعذر التحقق من الأرشيف: '+e.message}
 finally{k12Checking=false;setControls()}
}
$('k12-refresh').onclick=refreshK12Archive;
function canImportK12(ticket){return ticket!==null&&!busy&&!recording&&!starting&&!preparing&&restored&&!loading&&!asrLoading&&!asrSwitching&&!activeJob&&!queueCount()&&!k3Checking&&!k4Checking&&!k5Checking&&!k6Checking&&!k7Checking&&!k8Checking&&!k9Checking&&!k10Checking&&!k11Checking&&!k12Checking&&!k13Checking&&!k14Checking&&!k15Checking&&!k16Checking&&!k17Checking&&!k18Checking&&!k19Checking&&!k20Checking&&!k21Checking&&!k22Checking&&!k23Checking&&!k24Checking&&!bookLoading&&!$('auto-zip').disabled}
$('k12-archive').onclick=async()=>{
 const ticket=adminTicket(),file=$('k12-zip').files?.[0],out=$('k12-status');
 if(!canImportK12(ticket))return;
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();busy=true;$('book').inert=true;setControls();
 try{
  const prior=await archiveStatus12();requireAdmin(ticket);
  if(prior.complete){$('k12-archive-state').textContent=k12StatusText(prior);out.textContent='الأرشيف جاهز مسبقًا؛ لا حاجة لإعادة الاستيراد.';$('k12-zip').value='';return}
  if(!file)throw Error('اختر SDL2_K5.zip الأصلي.');
  if(!confirm('حفظ الأصوات الأصلية للفصل الأول من A2.1 مرة واحدة؟ تحتاج التسجيلات كلها نحو 18.22 MB من التخزين. لا تتغير البطاقات أو النتائج.')){out.textContent='أُلغيت الأرشفة.';return}
  const result=await archiveK12(file,{guard:()=>requireAdmin(ticket),progress:(done,total,n)=>{$('k12-archive-state').textContent=done+'/'+total+' · التحقق من التسجيل '+n+'…'}});
  $('k12-archive-state').textContent=k12StatusText(result);out.textContent='اكتملت الأرشفة. حُفظ '+result.added+' تسجيلًا جديدًا دون تغيير الصوت الأصلي. اختر ملف JSON عند إضافة البطاقات.';$('k12-zip').value='';
 }catch(e){out.textContent='تعذر إكمال الأرشفة: '+e.message+' — يمكنك استئنافها دون إعادة حفظ التسجيلات المكتملة.';try{$('k12-archive-state').textContent=k12StatusText(await archiveStatus12())}catch{}}
 finally{$('book').inert=false;busy=false;setControls();void pump()}
};
$('k12-import').onclick=async()=>{
 const ticket=adminTicket(),file=$('k12-json').files?.[0],out=$('k12-status');
 if(!canImportK12(ticket))return;
 if(!file){out.textContent='اختر ملف JSON للدفعة.';return}
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();busy=true;$('book').inert=true;setControls();
 try{
  if(file.size>1024*1024)throw Error('ملف دفعة كبير جدًا');
  const status=await requireK12Audio();$('k12-archive-state').textContent=k12StatusText(status);
  const lex=await loadLexicon(),cards=parseK12Pack(JSON.parse(await file.text()),pilotLessons,lex),next=stageK12Cards(saved,cards),count=next.length-(saved.chapterCards||[]).length;
  cards.forEach(c=>makePrivateChapterLesson(c,lex));requireAdmin(ticket);
  if(!count){out.textContent='البطاقات موجودة مسبقًا؛ لم تُكرر ولم تتغير النتائج.';$('k12-json').value='';return}
  if(!confirm('إضافة '+count+' بطاقة جديدة للفصل الأول من A2.1 من الأرشيف المحلي؟ لن تتغير البطاقات أو النتائج السابقة.')){out.textContent='أُلغي الاستيراد.';return}
  requireAdmin(ticket);
  const oldId=current()?.id,updated={...saved,chapterCards:next};
  try{localStorage.setItem(KEY,JSON.stringify(updated))}catch{throw Error('تعذر حفظ البطاقات. لم تتغير البطاقات السابقة.')}
  saved=updated;autoLex=lex;rebuildAuto(lex);index=Math.max(0,lessons.findIndex(l=>l.id===oldId));buildLessonList();render();
  out.textContent='أضيفت '+count+' بطاقة؛ الفصل الخامس من A2.1: '+next.filter(c=>c.chapter===12).length+' بطاقة. البطاقات والنتائج السابقة محفوظة.';$('k12-json').value='';
 }catch(e){out.textContent='تعذر استيراد الدفعة: '+e.message;try{$('k12-archive-state').textContent=k12StatusText(await archiveStatus12())}catch{}}
 finally{$('book').inert=false;busy=false;setControls();void pump()}
};
function k13StatusText(s){
 return 'الأرشيف المحلي: '+s.count+'/26 تسجيل أصلي '+(s.complete?'✓ جاهز — يكفي ملف JSON في الدفعات التالية.':'· يلزم استكمال ZIP مرة واحدة.');
}
async function refreshK13Archive(){
 if(!isAdmin()||k13Checking||busy)return;
 k13Checking=true;setControls();
 try{const s=await archiveStatus13();$('k13-archive-state').textContent=k13StatusText(s)}
 catch(e){$('k13-archive-state').textContent='تعذر التحقق من الأرشيف: '+e.message}
 finally{k13Checking=false;setControls()}
}
$('k13-refresh').onclick=refreshK13Archive;
function canImportK13(ticket){return ticket!==null&&!busy&&!recording&&!starting&&!preparing&&restored&&!loading&&!asrLoading&&!asrSwitching&&!activeJob&&!queueCount()&&!k3Checking&&!k4Checking&&!k5Checking&&!k6Checking&&!k7Checking&&!k8Checking&&!k9Checking&&!k10Checking&&!k11Checking&&!k12Checking&&!k13Checking&&!k14Checking&&!k15Checking&&!k16Checking&&!k17Checking&&!k18Checking&&!k19Checking&&!k20Checking&&!k21Checking&&!k22Checking&&!k23Checking&&!k24Checking&&!bookLoading&&!$('auto-zip').disabled}
$('k13-archive').onclick=async()=>{
 const ticket=adminTicket(),file=$('k13-zip').files?.[0],out=$('k13-status');
 if(!canImportK13(ticket))return;
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();busy=true;$('book').inert=true;setControls();
 try{
  const prior=await archiveStatus13();requireAdmin(ticket);
  if(prior.complete){$('k13-archive-state').textContent=k13StatusText(prior);out.textContent='الأرشيف جاهز مسبقًا؛ لا حاجة لإعادة الاستيراد.';$('k13-zip').value='';return}
  if(!file)throw Error('اختر SDL2_K6.zip الأصلي.');
  if(!confirm('حفظ الأصوات الأصلية للفصل الأول من A2.1 مرة واحدة؟ تحتاج التسجيلات كلها نحو 25.77 MB من التخزين. لا تتغير البطاقات أو النتائج.')){out.textContent='أُلغيت الأرشفة.';return}
  const result=await archiveK13(file,{guard:()=>requireAdmin(ticket),progress:(done,total,n)=>{$('k13-archive-state').textContent=done+'/'+total+' · التحقق من التسجيل '+n+'…'}});
  $('k13-archive-state').textContent=k13StatusText(result);out.textContent='اكتملت الأرشفة. حُفظ '+result.added+' تسجيلًا جديدًا دون تغيير الصوت الأصلي. اختر ملف JSON عند إضافة البطاقات.';$('k13-zip').value='';
 }catch(e){out.textContent='تعذر إكمال الأرشفة: '+e.message+' — يمكنك استئنافها دون إعادة حفظ التسجيلات المكتملة.';try{$('k13-archive-state').textContent=k13StatusText(await archiveStatus13())}catch{}}
 finally{$('book').inert=false;busy=false;setControls();void pump()}
};
$('k13-import').onclick=async()=>{
 const ticket=adminTicket(),file=$('k13-json').files?.[0],out=$('k13-status');
 if(!canImportK13(ticket))return;
 if(!file){out.textContent='اختر ملف JSON للدفعة.';return}
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();busy=true;$('book').inert=true;setControls();
 try{
  if(file.size>1024*1024)throw Error('ملف دفعة كبير جدًا');
  const status=await requireK13Audio();$('k13-archive-state').textContent=k13StatusText(status);
  const lex=await loadLexicon(),cards=parseK13Pack(JSON.parse(await file.text()),pilotLessons,lex),next=stageK13Cards(saved,cards),count=next.length-(saved.chapterCards||[]).length;
  cards.forEach(c=>makePrivateChapterLesson(c,lex));requireAdmin(ticket);
  if(!count){out.textContent='البطاقات موجودة مسبقًا؛ لم تُكرر ولم تتغير النتائج.';$('k13-json').value='';return}
  if(!confirm('إضافة '+count+' بطاقة جديدة للفصل الأول من A2.1 من الأرشيف المحلي؟ لن تتغير البطاقات أو النتائج السابقة.')){out.textContent='أُلغي الاستيراد.';return}
  requireAdmin(ticket);
  const oldId=current()?.id,updated={...saved,chapterCards:next};
  try{localStorage.setItem(KEY,JSON.stringify(updated))}catch{throw Error('تعذر حفظ البطاقات. لم تتغير البطاقات السابقة.')}
  saved=updated;autoLex=lex;rebuildAuto(lex);index=Math.max(0,lessons.findIndex(l=>l.id===oldId));buildLessonList();render();
  out.textContent='أضيفت '+count+' بطاقة؛ الفصل السادس من A2.1: '+next.filter(c=>c.chapter===13).length+' بطاقة. البطاقات والنتائج السابقة محفوظة.';$('k13-json').value='';
 }catch(e){out.textContent='تعذر استيراد الدفعة: '+e.message;try{$('k13-archive-state').textContent=k13StatusText(await archiveStatus13())}catch{}}
 finally{$('book').inert=false;busy=false;setControls();void pump()}
};
function k14StatusText(s){
 return 'الأرشيف المحلي: '+s.count+'/50 تسجيل أصلي '+(s.complete?'✓ جاهز — يكفي ملف JSON في الدفعات التالية.':'· يلزم استكمال ZIP مرة واحدة.');
}
async function refreshK14Archive(){
 if(!isAdmin()||k14Checking||busy)return;
 k14Checking=true;setControls();
 try{const s=await archiveStatus14();$('k14-archive-state').textContent=k14StatusText(s)}
 catch(e){$('k14-archive-state').textContent='تعذر التحقق من الأرشيف: '+e.message}
 finally{k14Checking=false;setControls()}
}
$('k14-refresh').onclick=refreshK14Archive;
function canImportK14(ticket){return ticket!==null&&!busy&&!recording&&!starting&&!preparing&&restored&&!loading&&!asrLoading&&!asrSwitching&&!activeJob&&!queueCount()&&!k3Checking&&!k4Checking&&!k5Checking&&!k6Checking&&!k7Checking&&!k8Checking&&!k9Checking&&!k10Checking&&!k11Checking&&!k12Checking&&!k13Checking&&!k14Checking&&!k15Checking&&!k16Checking&&!k17Checking&&!k18Checking&&!k19Checking&&!k20Checking&&!k21Checking&&!k22Checking&&!k23Checking&&!k24Checking&&!bookLoading&&!$('auto-zip').disabled}
$('k14-archive').onclick=async()=>{
 const ticket=adminTicket(),file=$('k14-zip').files?.[0],out=$('k14-status');
 if(!canImportK14(ticket))return;
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();busy=true;$('book').inert=true;setControls();
 try{
  const prior=await archiveStatus14();requireAdmin(ticket);
  if(prior.complete){$('k14-archive-state').textContent=k14StatusText(prior);out.textContent='الأرشيف جاهز مسبقًا؛ لا حاجة لإعادة الاستيراد.';$('k14-zip').value='';return}
  if(!file)throw Error('اختر SDL2_K7.zip الأصلي.');
  if(!confirm('حفظ الأصوات الأصلية للفصل الأول من A2.1 مرة واحدة؟ تحتاج التسجيلات كلها نحو 30.06 MB من التخزين. لا تتغير البطاقات أو النتائج.')){out.textContent='أُلغيت الأرشفة.';return}
  const result=await archiveK14(file,{guard:()=>requireAdmin(ticket),progress:(done,total,n)=>{$('k14-archive-state').textContent=done+'/'+total+' · التحقق من التسجيل '+n+'…'}});
  $('k14-archive-state').textContent=k14StatusText(result);out.textContent='اكتملت الأرشفة. حُفظ '+result.added+' تسجيلًا جديدًا دون تغيير الصوت الأصلي. اختر ملف JSON عند إضافة البطاقات.';$('k14-zip').value='';
 }catch(e){out.textContent='تعذر إكمال الأرشفة: '+e.message+' — يمكنك استئنافها دون إعادة حفظ التسجيلات المكتملة.';try{$('k14-archive-state').textContent=k14StatusText(await archiveStatus14())}catch{}}
 finally{$('book').inert=false;busy=false;setControls();void pump()}
};
$('k14-import').onclick=async()=>{
 const ticket=adminTicket(),file=$('k14-json').files?.[0],out=$('k14-status');
 if(!canImportK14(ticket))return;
 if(!file){out.textContent='اختر ملف JSON للدفعة.';return}
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();busy=true;$('book').inert=true;setControls();
 try{
  if(file.size>1024*1024)throw Error('ملف دفعة كبير جدًا');
  const status=await requireK14Audio();$('k14-archive-state').textContent=k14StatusText(status);
  const lex=await loadLexicon(),cards=parseK14Pack(JSON.parse(await file.text()),pilotLessons,lex),next=stageK14Cards(saved,cards),count=next.length-(saved.chapterCards||[]).length;
  cards.forEach(c=>makePrivateChapterLesson(c,lex));requireAdmin(ticket);
  if(!count){out.textContent='البطاقات موجودة مسبقًا؛ لم تُكرر ولم تتغير النتائج.';$('k14-json').value='';return}
  if(!confirm('إضافة '+count+' بطاقة جديدة للفصل الأول من A2.1 من الأرشيف المحلي؟ لن تتغير البطاقات أو النتائج السابقة.')){out.textContent='أُلغي الاستيراد.';return}
  requireAdmin(ticket);
  const oldId=current()?.id,updated={...saved,chapterCards:next};
  try{localStorage.setItem(KEY,JSON.stringify(updated))}catch{throw Error('تعذر حفظ البطاقات. لم تتغير البطاقات السابقة.')}
  saved=updated;autoLex=lex;rebuildAuto(lex);index=Math.max(0,lessons.findIndex(l=>l.id===oldId));buildLessonList();render();
  out.textContent='أضيفت '+count+' بطاقة؛ الفصل السابع من A2.1: '+next.filter(c=>c.chapter===14).length+' بطاقة. البطاقات والنتائج السابقة محفوظة.';$('k14-json').value='';
 }catch(e){out.textContent='تعذر استيراد الدفعة: '+e.message;try{$('k14-archive-state').textContent=k14StatusText(await archiveStatus14())}catch{}}
 finally{$('book').inert=false;busy=false;setControls();void pump()}
};
function k15StatusText(s){
 return 'الأرشيف المحلي: '+s.count+'/12 تسجيل أصلي '+(s.complete?'✓ جاهز — يكفي ملف JSON في الدفعات التالية.':'· يلزم استكمال ZIP مرة واحدة.');
}
async function refreshK15Archive(){
 if(!isAdmin()||k15Checking||busy)return;
 k15Checking=true;setControls();
 try{const s=await archiveStatus15();$('k15-archive-state').textContent=k15StatusText(s)}
 catch(e){$('k15-archive-state').textContent='تعذر التحقق من الأرشيف: '+e.message}
 finally{k15Checking=false;setControls()}
}
$('k15-refresh').onclick=refreshK15Archive;
function canImportK15(ticket){return ticket!==null&&!busy&&!recording&&!starting&&!preparing&&restored&&!loading&&!asrLoading&&!asrSwitching&&!activeJob&&!queueCount()&&!k3Checking&&!k4Checking&&!k5Checking&&!k6Checking&&!k7Checking&&!k8Checking&&!k9Checking&&!k10Checking&&!k11Checking&&!k12Checking&&!k13Checking&&!k14Checking&&!k15Checking&&!k16Checking&&!k17Checking&&!k18Checking&&!k19Checking&&!k20Checking&&!k21Checking&&!k22Checking&&!k23Checking&&!k24Checking&&!bookLoading&&!$('auto-zip').disabled}
$('k15-archive').onclick=async()=>{
 const ticket=adminTicket(),file=$('k15-zip').files?.[0],out=$('k15-status');
 if(!canImportK15(ticket))return;
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();busy=true;$('book').inert=true;setControls();
 try{
  const prior=await archiveStatus15();requireAdmin(ticket);
  if(prior.complete){$('k15-archive-state').textContent=k15StatusText(prior);out.textContent='الأرشيف جاهز مسبقًا؛ لا حاجة لإعادة الاستيراد.';$('k15-zip').value='';return}
  if(!file)throw Error('اختر SDL2_K8.zip الأصلي.');
  if(!confirm('حفظ الأصوات الأصلية للفصل الأول من A2.1 مرة واحدة؟ تحتاج التسجيلات كلها نحو 7.15 MB من التخزين. لا تتغير البطاقات أو النتائج.')){out.textContent='أُلغيت الأرشفة.';return}
  const result=await archiveK15(file,{guard:()=>requireAdmin(ticket),progress:(done,total,n)=>{$('k15-archive-state').textContent=done+'/'+total+' · التحقق من التسجيل '+n+'…'}});
  $('k15-archive-state').textContent=k15StatusText(result);out.textContent='اكتملت الأرشفة. حُفظ '+result.added+' تسجيلًا جديدًا دون تغيير الصوت الأصلي. اختر ملف JSON عند إضافة البطاقات.';$('k15-zip').value='';
 }catch(e){out.textContent='تعذر إكمال الأرشفة: '+e.message+' — يمكنك استئنافها دون إعادة حفظ التسجيلات المكتملة.';try{$('k15-archive-state').textContent=k15StatusText(await archiveStatus15())}catch{}}
 finally{$('book').inert=false;busy=false;setControls();void pump()}
};
$('k15-import').onclick=async()=>{
 const ticket=adminTicket(),file=$('k15-json').files?.[0],out=$('k15-status');
 if(!canImportK15(ticket))return;
 if(!file){out.textContent='اختر ملف JSON للدفعة.';return}
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();busy=true;$('book').inert=true;setControls();
 try{
  if(file.size>1024*1024)throw Error('ملف دفعة كبير جدًا');
  const status=await requireK15Audio();$('k15-archive-state').textContent=k15StatusText(status);
  const lex=await loadLexicon(),cards=parseK15Pack(JSON.parse(await file.text()),pilotLessons,lex),next=stageK15Cards(saved,cards),count=next.length-(saved.chapterCards||[]).length;
  cards.forEach(c=>makePrivateChapterLesson(c,lex));requireAdmin(ticket);
  if(!count){out.textContent='البطاقات موجودة مسبقًا؛ لم تُكرر ولم تتغير النتائج.';$('k15-json').value='';return}
  if(!confirm('إضافة '+count+' بطاقة جديدة للفصل الأول من A2.1 من الأرشيف المحلي؟ لن تتغير البطاقات أو النتائج السابقة.')){out.textContent='أُلغي الاستيراد.';return}
  requireAdmin(ticket);
  const oldId=current()?.id,updated={...saved,chapterCards:next};
  try{localStorage.setItem(KEY,JSON.stringify(updated))}catch{throw Error('تعذر حفظ البطاقات. لم تتغير البطاقات السابقة.')}
  saved=updated;autoLex=lex;rebuildAuto(lex);index=Math.max(0,lessons.findIndex(l=>l.id===oldId));buildLessonList();render();
  out.textContent='أضيفت '+count+' بطاقة؛ الفصل الثامن من A2.1: '+next.filter(c=>c.chapter===15).length+' بطاقة. البطاقات والنتائج السابقة محفوظة.';$('k15-json').value='';
 }catch(e){out.textContent='تعذر استيراد الدفعة: '+e.message;try{$('k15-archive-state').textContent=k15StatusText(await archiveStatus15())}catch{}}
 finally{$('book').inert=false;busy=false;setControls();void pump()}
};
function k16StatusText(s){
 return 'الأرشيف المحلي: '+s.count+'/17 تسجيل أصلي '+(s.complete?'✓ جاهز — يكفي ملف JSON في الدفعات التالية.':'· يلزم استكمال ZIP مرة واحدة.');
}
async function refreshK16Archive(){
 if(!isAdmin()||k16Checking||busy)return;
 k16Checking=true;setControls();
 try{const s=await archiveStatus16();$('k16-archive-state').textContent=k16StatusText(s)}
 catch(e){$('k16-archive-state').textContent='تعذر التحقق من الأرشيف: '+e.message}
 finally{k16Checking=false;setControls()}
}
$('k16-refresh').onclick=refreshK16Archive;
function canImportK16(ticket){return ticket!==null&&!busy&&!recording&&!starting&&!preparing&&restored&&!loading&&!asrLoading&&!asrSwitching&&!activeJob&&!queueCount()&&!k3Checking&&!k4Checking&&!k5Checking&&!k6Checking&&!k7Checking&&!k8Checking&&!k9Checking&&!k10Checking&&!k11Checking&&!k12Checking&&!k13Checking&&!k14Checking&&!k15Checking&&!k16Checking&&!k17Checking&&!k18Checking&&!k19Checking&&!k20Checking&&!k21Checking&&!k22Checking&&!k23Checking&&!k24Checking&&!bookLoading&&!$('auto-zip').disabled}
$('k16-archive').onclick=async()=>{
 const ticket=adminTicket(),file=$('k16-zip').files?.[0],out=$('k16-status');
 if(!canImportK16(ticket))return;
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();busy=true;$('book').inert=true;setControls();
 try{
  const prior=await archiveStatus16();requireAdmin(ticket);
  if(prior.complete){$('k16-archive-state').textContent=k16StatusText(prior);out.textContent='الأرشيف جاهز مسبقًا؛ لا حاجة لإعادة الاستيراد.';$('k16-zip').value='';return}
  if(!file)throw Error('اختر sdlb1_k1.zip الأصلي.');
  if(!confirm('حفظ الأصوات الأصلية للفصل الأول من B1 مرة واحدة؟ تحتاج التسجيلات كلها نحو 20.38 MB من التخزين. لا تتغير البطاقات أو النتائج.')){out.textContent='أُلغيت الأرشفة.';return}
  const result=await archiveK16(file,{guard:()=>requireAdmin(ticket),progress:(done,total,n)=>{$('k16-archive-state').textContent=done+'/'+total+' · التحقق من التسجيل '+n+'…'}});
  $('k16-archive-state').textContent=k16StatusText(result);out.textContent='اكتملت الأرشفة. حُفظ '+result.added+' تسجيلًا جديدًا دون تغيير الصوت الأصلي. اختر ملف JSON عند إضافة البطاقات.';$('k16-zip').value='';
 }catch(e){out.textContent='تعذر إكمال الأرشفة: '+e.message+' — يمكنك استئنافها دون إعادة حفظ التسجيلات المكتملة.';try{$('k16-archive-state').textContent=k16StatusText(await archiveStatus16())}catch{}}
 finally{$('book').inert=false;busy=false;setControls();void pump()}
};
$('k16-import').onclick=async()=>{
 const ticket=adminTicket(),file=$('k16-json').files?.[0],out=$('k16-status');
 if(!canImportK16(ticket))return;
 if(!file){out.textContent='اختر ملف JSON للدفعة.';return}
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();busy=true;$('book').inert=true;setControls();
 try{
  if(file.size>1024*1024)throw Error('ملف دفعة كبير جدًا');
  const status=await requireK16Audio();$('k16-archive-state').textContent=k16StatusText(status);
  const lex=await loadLexicon(),cards=parseK16Pack(JSON.parse(await file.text()),pilotLessons,lex),next=stageK16Cards(saved,cards),count=next.length-(saved.chapterCards||[]).length;
  cards.forEach(c=>makePrivateChapterLesson(c,lex));requireAdmin(ticket);
  if(!count){out.textContent='البطاقات موجودة مسبقًا؛ لم تُكرر ولم تتغير النتائج.';$('k16-json').value='';return}
  if(!confirm('إضافة '+count+' بطاقة جديدة للفصل الأول من B1 من الأرشيف المحلي؟ لن تتغير البطاقات أو النتائج السابقة.')){out.textContent='أُلغي الاستيراد.';return}
  requireAdmin(ticket);
  const oldId=current()?.id,updated={...saved,chapterCards:next};
  try{localStorage.setItem(KEY,JSON.stringify(updated))}catch{throw Error('تعذر حفظ البطاقات. لم تتغير البطاقات السابقة.')}
  saved=updated;autoLex=lex;rebuildAuto(lex);index=Math.max(0,lessons.findIndex(l=>l.id===oldId));buildLessonList();render();
  out.textContent='أضيفت '+count+' بطاقة؛ الفصل الأول من B1: '+next.filter(c=>c.chapter===16).length+' بطاقة. البطاقات والنتائج السابقة محفوظة.';$('k16-json').value='';
 }catch(e){out.textContent='تعذر استيراد الدفعة: '+e.message;try{$('k16-archive-state').textContent=k16StatusText(await archiveStatus16())}catch{}}
 finally{$('book').inert=false;busy=false;setControls();void pump()}
};
function k17StatusText(s){
 return 'الأرشيف المحلي: '+s.count+'/34 تسجيل أصلي '+(s.complete?'✓ جاهز — يكفي ملف JSON في الدفعات التالية.':'· يلزم استكمال ZIP مرة واحدة.');
}
async function refreshK17Archive(){
 if(!isAdmin()||k17Checking||busy)return;
 k17Checking=true;setControls();
 try{const s=await archiveStatus17();$('k17-archive-state').textContent=k17StatusText(s)}
 catch(e){$('k17-archive-state').textContent='تعذر التحقق من الأرشيف: '+e.message}
 finally{k17Checking=false;setControls()}
}
$('k17-refresh').onclick=refreshK17Archive;
function canImportK17(ticket){return ticket!==null&&!busy&&!recording&&!starting&&!preparing&&restored&&!loading&&!asrLoading&&!asrSwitching&&!activeJob&&!queueCount()&&!k3Checking&&!k4Checking&&!k5Checking&&!k6Checking&&!k7Checking&&!k8Checking&&!k9Checking&&!k10Checking&&!k11Checking&&!k12Checking&&!k13Checking&&!k14Checking&&!k15Checking&&!k16Checking&&!k17Checking&&!k18Checking&&!k19Checking&&!k20Checking&&!k21Checking&&!k22Checking&&!k23Checking&&!k24Checking&&!bookLoading&&!$('auto-zip').disabled}
$('k17-archive').onclick=async()=>{
 const ticket=adminTicket(),file=$('k17-zip').files?.[0],out=$('k17-status');
 if(!canImportK17(ticket))return;
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();busy=true;$('book').inert=true;setControls();
 try{
  const prior=await archiveStatus17();requireAdmin(ticket);
  if(prior.complete){$('k17-archive-state').textContent=k17StatusText(prior);out.textContent='الأرشيف جاهز مسبقًا؛ لا حاجة لإعادة الاستيراد.';$('k17-zip').value='';return}
  if(!file)throw Error('اختر sdlb1_k2.zip الأصلي.');
  if(!confirm('حفظ الأصوات الأصلية للفصل الثاني من B1 مرة واحدة؟ تحتاج التسجيلات كلها نحو 23.85 MB من التخزين. لا تتغير البطاقات أو النتائج.')){out.textContent='أُلغيت الأرشفة.';return}
  const result=await archiveK17(file,{guard:()=>requireAdmin(ticket),progress:(done,total,n)=>{$('k17-archive-state').textContent=done+'/'+total+' · التحقق من التسجيل '+n+'…'}});
  $('k17-archive-state').textContent=k17StatusText(result);out.textContent='اكتملت الأرشفة. حُفظ '+result.added+' تسجيلًا جديدًا دون تغيير الصوت الأصلي. اختر ملف JSON عند إضافة البطاقات.';$('k17-zip').value='';
 }catch(e){out.textContent='تعذر إكمال الأرشفة: '+e.message+' — يمكنك استئنافها دون إعادة حفظ التسجيلات المكتملة.';try{$('k17-archive-state').textContent=k17StatusText(await archiveStatus17())}catch{}}
 finally{$('book').inert=false;busy=false;setControls();void pump()}
};
$('k17-import').onclick=async()=>{
 const ticket=adminTicket(),file=$('k17-json').files?.[0],out=$('k17-status');
 if(!canImportK17(ticket))return;
 if(!file){out.textContent='اختر ملف JSON للدفعة.';return}
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();busy=true;$('book').inert=true;setControls();
 try{
  if(file.size>1024*1024)throw Error('ملف دفعة كبير جدًا');
  const status=await requireK17Audio();$('k17-archive-state').textContent=k17StatusText(status);
  const lex=await loadLexicon(),cards=parseK17Pack(JSON.parse(await file.text()),pilotLessons,lex),next=stageK17Cards(saved,cards),count=next.length-(saved.chapterCards||[]).length;
  cards.forEach(c=>makePrivateChapterLesson(c,lex));requireAdmin(ticket);
  if(!count){out.textContent='البطاقات موجودة مسبقًا؛ لم تُكرر ولم تتغير النتائج.';$('k17-json').value='';return}
  if(!confirm('إضافة '+count+' بطاقة جديدة للفصل الثاني من B1 من الأرشيف المحلي؟ لن تتغير البطاقات أو النتائج السابقة.')){out.textContent='أُلغي الاستيراد.';return}
  requireAdmin(ticket);
  const oldId=current()?.id,updated={...saved,chapterCards:next};
  try{localStorage.setItem(KEY,JSON.stringify(updated))}catch{throw Error('تعذر حفظ البطاقات. لم تتغير البطاقات السابقة.')}
  saved=updated;autoLex=lex;rebuildAuto(lex);index=Math.max(0,lessons.findIndex(l=>l.id===oldId));buildLessonList();render();
  out.textContent='أضيفت '+count+' بطاقة؛ الفصل الثاني من B1: '+next.filter(c=>c.chapter===17).length+' بطاقة. البطاقات والنتائج السابقة محفوظة.';$('k17-json').value='';
 }catch(e){out.textContent='تعذر استيراد الدفعة: '+e.message;try{$('k17-archive-state').textContent=k17StatusText(await archiveStatus17())}catch{}}
 finally{$('book').inert=false;busy=false;setControls();void pump()}
};
function k18StatusText(s){
 return 'الأرشيف المحلي: '+s.count+'/18 تسجيل أصلي '+(s.complete?'✓ جاهز — يكفي ملف JSON في الدفعات التالية.':'· يلزم استكمال ZIP مرة واحدة.');
}
async function refreshK18Archive(){
 if(!isAdmin()||k18Checking||busy)return;
 k18Checking=true;setControls();
 try{const s=await archiveStatus18();$('k18-archive-state').textContent=k18StatusText(s)}
 catch(e){$('k18-archive-state').textContent='تعذر التحقق من الأرشيف: '+e.message}
 finally{k18Checking=false;setControls()}
}
$('k18-refresh').onclick=refreshK18Archive;
function canImportK18(ticket){return ticket!==null&&!busy&&!recording&&!starting&&!preparing&&restored&&!loading&&!asrLoading&&!asrSwitching&&!activeJob&&!queueCount()&&!k3Checking&&!k4Checking&&!k5Checking&&!k6Checking&&!k7Checking&&!k8Checking&&!k9Checking&&!k10Checking&&!k11Checking&&!k12Checking&&!k13Checking&&!k14Checking&&!k15Checking&&!k16Checking&&!k17Checking&&!k18Checking&&!k19Checking&&!k20Checking&&!k21Checking&&!k22Checking&&!k23Checking&&!k24Checking&&!bookLoading&&!$('auto-zip').disabled}
$('k18-archive').onclick=async()=>{
 const ticket=adminTicket(),file=$('k18-zip').files?.[0],out=$('k18-status');
 if(!canImportK18(ticket))return;
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();busy=true;$('book').inert=true;setControls();
 try{
  const prior=await archiveStatus18();requireAdmin(ticket);
  if(prior.complete){$('k18-archive-state').textContent=k18StatusText(prior);out.textContent='الأرشيف جاهز مسبقًا؛ لا حاجة لإعادة الاستيراد.';$('k18-zip').value='';return}
  if(!file)throw Error('اختر sdlb1_k3.zip الأصلي.');
  if(!confirm('حفظ الأصوات الأصلية للفصل الثالث من B1 مرة واحدة؟ تحتاج التسجيلات كلها نحو 22.58 MB من التخزين. لا تتغير البطاقات أو النتائج.')){out.textContent='أُلغيت الأرشفة.';return}
  const result=await archiveK18(file,{guard:()=>requireAdmin(ticket),progress:(done,total,n)=>{$('k18-archive-state').textContent=done+'/'+total+' · التحقق من التسجيل '+n+'…'}});
  $('k18-archive-state').textContent=k18StatusText(result);out.textContent='اكتملت الأرشفة. حُفظ '+result.added+' تسجيلًا جديدًا دون تغيير الصوت الأصلي. اختر ملف JSON عند إضافة البطاقات.';$('k18-zip').value='';
 }catch(e){out.textContent='تعذر إكمال الأرشفة: '+e.message+' — يمكنك استئنافها دون إعادة حفظ التسجيلات المكتملة.';try{$('k18-archive-state').textContent=k18StatusText(await archiveStatus18())}catch{}}
 finally{$('book').inert=false;busy=false;setControls();void pump()}
};
$('k18-import').onclick=async()=>{
 const ticket=adminTicket(),file=$('k18-json').files?.[0],out=$('k18-status');
 if(!canImportK18(ticket))return;
 if(!file){out.textContent='اختر ملف JSON للدفعة.';return}
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();busy=true;$('book').inert=true;setControls();
 try{
  if(file.size>1024*1024)throw Error('ملف دفعة كبير جدًا');
  const status=await requireK18Audio();$('k18-archive-state').textContent=k18StatusText(status);
  const lex=await loadLexicon(),cards=parseK18Pack(JSON.parse(await file.text()),pilotLessons,lex),next=stageK18Cards(saved,cards),count=next.length-(saved.chapterCards||[]).length;
  cards.forEach(c=>makePrivateChapterLesson(c,lex));requireAdmin(ticket);
  if(!count){out.textContent='البطاقات موجودة مسبقًا؛ لم تُكرر ولم تتغير النتائج.';$('k18-json').value='';return}
  if(!confirm('إضافة '+count+' بطاقة جديدة للفصل الثالث من B1 من الأرشيف المحلي؟ لن تتغير البطاقات أو النتائج السابقة.')){out.textContent='أُلغي الاستيراد.';return}
  requireAdmin(ticket);
  const oldId=current()?.id,updated={...saved,chapterCards:next};
  try{localStorage.setItem(KEY,JSON.stringify(updated))}catch{throw Error('تعذر حفظ البطاقات. لم تتغير البطاقات السابقة.')}
  saved=updated;autoLex=lex;rebuildAuto(lex);index=Math.max(0,lessons.findIndex(l=>l.id===oldId));buildLessonList();render();
  out.textContent='أضيفت '+count+' بطاقة؛ الفصل الثالث من B1: '+next.filter(c=>c.chapter===18).length+' بطاقة. البطاقات والنتائج السابقة محفوظة.';$('k18-json').value='';
 }catch(e){out.textContent='تعذر استيراد الدفعة: '+e.message;try{$('k18-archive-state').textContent=k18StatusText(await archiveStatus18())}catch{}}
 finally{$('book').inert=false;busy=false;setControls();void pump()}
};
function k19StatusText(s){
 return 'الأرشيف المحلي: '+s.count+'/10 تسجيل أصلي '+(s.complete?'✓ جاهز — يكفي ملف JSON في الدفعات التالية.':'· يلزم استكمال ZIP مرة واحدة.');
}
async function refreshK19Archive(){
 if(!isAdmin()||k19Checking||busy)return;
 k19Checking=true;setControls();
 try{const s=await archiveStatus19();$('k19-archive-state').textContent=k19StatusText(s)}
 catch(e){$('k19-archive-state').textContent='تعذر التحقق من الأرشيف: '+e.message}
 finally{k19Checking=false;setControls()}
}
$('k19-refresh').onclick=refreshK19Archive;
function canImportK19(ticket){return ticket!==null&&!busy&&!recording&&!starting&&!preparing&&restored&&!loading&&!asrLoading&&!asrSwitching&&!activeJob&&!queueCount()&&!k3Checking&&!k4Checking&&!k5Checking&&!k6Checking&&!k7Checking&&!k8Checking&&!k9Checking&&!k10Checking&&!k11Checking&&!k12Checking&&!k13Checking&&!k14Checking&&!k15Checking&&!k16Checking&&!k17Checking&&!k18Checking&&!k19Checking&&!k20Checking&&!k21Checking&&!k22Checking&&!k23Checking&&!k24Checking&&!bookLoading&&!$('auto-zip').disabled}
$('k19-archive').onclick=async()=>{
 const ticket=adminTicket(),file=$('k19-zip').files?.[0],out=$('k19-status');
 if(!canImportK19(ticket))return;
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();busy=true;$('book').inert=true;setControls();
 try{
  const prior=await archiveStatus19();requireAdmin(ticket);
  if(prior.complete){$('k19-archive-state').textContent=k19StatusText(prior);out.textContent='الأرشيف جاهز مسبقًا؛ لا حاجة لإعادة الاستيراد.';$('k19-zip').value='';return}
  if(!file)throw Error('اختر sdlb1_wk1-2.zip الأصلي.');
  if(!confirm('حفظ الأصوات الأصلية لمراجعة الفصلين الأول والثاني من B1 مرة واحدة؟ تحتاج التسجيلات كلها نحو 12.52 MB من التخزين. لا تتغير البطاقات أو النتائج.')){out.textContent='أُلغيت الأرشفة.';return}
  const result=await archiveK19(file,{guard:()=>requireAdmin(ticket),progress:(done,total,n)=>{$('k19-archive-state').textContent=done+'/'+total+' · التحقق من التسجيل '+n+'…'}});
  $('k19-archive-state').textContent=k19StatusText(result);out.textContent='اكتملت الأرشفة. حُفظ '+result.added+' تسجيلًا جديدًا دون تغيير الصوت الأصلي. اختر ملف JSON عند إضافة البطاقات.';$('k19-zip').value='';
 }catch(e){out.textContent='تعذر إكمال الأرشفة: '+e.message+' — يمكنك استئنافها دون إعادة حفظ التسجيلات المكتملة.';try{$('k19-archive-state').textContent=k19StatusText(await archiveStatus19())}catch{}}
 finally{$('book').inert=false;busy=false;setControls();void pump()}
};
$('k19-import').onclick=async()=>{
 const ticket=adminTicket(),file=$('k19-json').files?.[0],out=$('k19-status');
 if(!canImportK19(ticket))return;
 if(!file){out.textContent='اختر ملف JSON للدفعة.';return}
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();busy=true;$('book').inert=true;setControls();
 try{
  if(file.size>1024*1024)throw Error('ملف دفعة كبير جدًا');
  const status=await requireK19Audio();$('k19-archive-state').textContent=k19StatusText(status);
  const lex=await loadLexicon(),cards=parseK19Pack(JSON.parse(await file.text()),pilotLessons,lex),next=stageK19Cards(saved,cards),count=next.length-(saved.chapterCards||[]).length;
  cards.forEach(c=>makePrivateChapterLesson(c,lex));requireAdmin(ticket);
  if(!count){out.textContent='البطاقات موجودة مسبقًا؛ لم تُكرر ولم تتغير النتائج.';$('k19-json').value='';return}
  if(!confirm('إضافة '+count+' بطاقة جديدة لمراجعة الفصلين الأول والثاني من B1 من الأرشيف المحلي؟ لن تتغير البطاقات أو النتائج السابقة.')){out.textContent='أُلغي الاستيراد.';return}
  requireAdmin(ticket);
  const oldId=current()?.id,updated={...saved,chapterCards:next};
  try{localStorage.setItem(KEY,JSON.stringify(updated))}catch{throw Error('تعذر حفظ البطاقات. لم تتغير البطاقات السابقة.')}
  saved=updated;autoLex=lex;rebuildAuto(lex);index=Math.max(0,lessons.findIndex(l=>l.id===oldId));buildLessonList();render();
  out.textContent='أضيفت '+count+' بطاقة؛ مراجعة الفصلين الأول والثاني من B1: '+next.filter(c=>c.chapter===19).length+' بطاقة. البطاقات والنتائج السابقة محفوظة.';$('k19-json').value='';
 }catch(e){out.textContent='تعذر استيراد الدفعة: '+e.message;try{$('k19-archive-state').textContent=k19StatusText(await archiveStatus19())}catch{}}
 finally{$('book').inert=false;busy=false;setControls();void pump()}
};
function k20StatusText(s){
 return 'الأرشيف المحلي: '+s.count+'/20 تسجيل أصلي '+(s.complete?'✓ جاهز — يكفي ملف JSON في الدفعات التالية.':'· يلزم استكمال ZIP مرة واحدة.');
}
async function refreshK20Archive(){
 if(!isAdmin()||k20Checking||busy)return;
 k20Checking=true;setControls();
 try{const s=await archiveStatus20();$('k20-archive-state').textContent=k20StatusText(s)}
 catch(e){$('k20-archive-state').textContent='تعذر التحقق من الأرشيف: '+e.message}
 finally{k20Checking=false;setControls()}
}
$('k20-refresh').onclick=refreshK20Archive;
function canImportK20(ticket){return ticket!==null&&!busy&&!recording&&!starting&&!preparing&&restored&&!loading&&!asrLoading&&!asrSwitching&&!activeJob&&!queueCount()&&!k3Checking&&!k4Checking&&!k5Checking&&!k6Checking&&!k7Checking&&!k8Checking&&!k9Checking&&!k10Checking&&!k11Checking&&!k12Checking&&!k13Checking&&!k14Checking&&!k15Checking&&!k16Checking&&!k17Checking&&!k18Checking&&!k19Checking&&!k20Checking&&!k21Checking&&!k22Checking&&!k23Checking&&!k24Checking&&!bookLoading&&!$('auto-zip').disabled}
$('k20-archive').onclick=async()=>{
 const ticket=adminTicket(),file=$('k20-zip').files?.[0],out=$('k20-status');
 if(!canImportK20(ticket))return;
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();busy=true;$('book').inert=true;setControls();
 try{
  const prior=await archiveStatus20();requireAdmin(ticket);
  if(prior.complete){$('k20-archive-state').textContent=k20StatusText(prior);out.textContent='الأرشيف جاهز مسبقًا؛ لا حاجة لإعادة الاستيراد.';$('k20-zip').value='';return}
  if(!file)throw Error('اختر sdlb1_k4.zip الأصلي.');
  if(!confirm('حفظ الأصوات الأصلية للفصل الرابع من B1 مرة واحدة؟ تحتاج التسجيلات كلها نحو 26.48 MB من التخزين. لا تتغير البطاقات أو النتائج.')){out.textContent='أُلغيت الأرشفة.';return}
  const result=await archiveK20(file,{guard:()=>requireAdmin(ticket),progress:(done,total,n)=>{$('k20-archive-state').textContent=done+'/'+total+' · التحقق من التسجيل '+n+'…'}});
  $('k20-archive-state').textContent=k20StatusText(result);out.textContent='اكتملت الأرشفة. حُفظ '+result.added+' تسجيلًا جديدًا دون تغيير الصوت الأصلي. اختر ملف JSON عند إضافة البطاقات.';$('k20-zip').value='';
 }catch(e){out.textContent='تعذر إكمال الأرشفة: '+e.message+' — يمكنك استئنافها دون إعادة حفظ التسجيلات المكتملة.';try{$('k20-archive-state').textContent=k20StatusText(await archiveStatus20())}catch{}}
 finally{$('book').inert=false;busy=false;setControls();void pump()}
};
$('k20-import').onclick=async()=>{
 const ticket=adminTicket(),file=$('k20-json').files?.[0],out=$('k20-status');
 if(!canImportK20(ticket))return;
 if(!file){out.textContent='اختر ملف JSON للدفعة.';return}
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();busy=true;$('book').inert=true;setControls();
 try{
  if(file.size>1024*1024)throw Error('ملف دفعة كبير جدًا');
  const status=await requireK20Audio();$('k20-archive-state').textContent=k20StatusText(status);
  const lex=await loadLexicon(),cards=parseK20Pack(JSON.parse(await file.text()),pilotLessons,lex),next=stageK20Cards(saved,cards),count=next.length-(saved.chapterCards||[]).length;
  cards.forEach(c=>makePrivateChapterLesson(c,lex));requireAdmin(ticket);
  if(!count){out.textContent='البطاقات موجودة مسبقًا؛ لم تُكرر ولم تتغير النتائج.';$('k20-json').value='';return}
  if(!confirm('إضافة '+count+' بطاقة جديدة للفصل الرابع من B1 من الأرشيف المحلي؟ لن تتغير البطاقات أو النتائج السابقة.')){out.textContent='أُلغي الاستيراد.';return}
  requireAdmin(ticket);
  const oldId=current()?.id,updated={...saved,chapterCards:next};
  try{localStorage.setItem(KEY,JSON.stringify(updated))}catch{throw Error('تعذر حفظ البطاقات. لم تتغير البطاقات السابقة.')}
  saved=updated;autoLex=lex;rebuildAuto(lex);index=Math.max(0,lessons.findIndex(l=>l.id===oldId));buildLessonList();render();
  out.textContent='أضيفت '+count+' بطاقة؛ الفصل الرابع من B1: '+next.filter(c=>c.chapter===20).length+' بطاقة. البطاقات والنتائج السابقة محفوظة.';$('k20-json').value='';
 }catch(e){out.textContent='تعذر استيراد الدفعة: '+e.message;try{$('k20-archive-state').textContent=k20StatusText(await archiveStatus20())}catch{}}
 finally{$('book').inert=false;busy=false;setControls();void pump()}
};
function k21StatusText(s){
 return 'الأرشيف المحلي: '+s.count+'/24 تسجيل أصلي '+(s.complete?'✓ جاهز — يكفي ملف JSON في الدفعات التالية.':'· يلزم استكمال ZIP مرة واحدة.');
}
async function refreshK21Archive(){
 if(!isAdmin()||k21Checking||busy)return;
 k21Checking=true;setControls();
 try{const s=await archiveStatus21();$('k21-archive-state').textContent=k21StatusText(s)}
 catch(e){$('k21-archive-state').textContent='تعذر التحقق من الأرشيف: '+e.message}
 finally{k21Checking=false;setControls()}
}
$('k21-refresh').onclick=refreshK21Archive;
function canImportK21(ticket){return ticket!==null&&!busy&&!recording&&!starting&&!preparing&&restored&&!loading&&!asrLoading&&!asrSwitching&&!activeJob&&!queueCount()&&!k3Checking&&!k4Checking&&!k5Checking&&!k6Checking&&!k7Checking&&!k8Checking&&!k9Checking&&!k10Checking&&!k11Checking&&!k12Checking&&!k13Checking&&!k14Checking&&!k15Checking&&!k16Checking&&!k17Checking&&!k18Checking&&!k19Checking&&!k20Checking&&!k21Checking&&!k22Checking&&!k23Checking&&!k24Checking&&!bookLoading&&!$('auto-zip').disabled}
$('k21-archive').onclick=async()=>{
 const ticket=adminTicket(),file=$('k21-zip').files?.[0],out=$('k21-status');
 if(!canImportK21(ticket))return;
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();busy=true;$('book').inert=true;setControls();
 try{
  const prior=await archiveStatus21();requireAdmin(ticket);
  if(prior.complete){$('k21-archive-state').textContent=k21StatusText(prior);out.textContent='الأرشيف جاهز مسبقًا؛ لا حاجة لإعادة الاستيراد.';$('k21-zip').value='';return}
  if(!file)throw Error('اختر sdlb1_wk3-4.zip الأصلي.');
  if(!confirm('حفظ الأصوات الأصلية لمراجعة الفصلين الثالث والرابع من B1 مرة واحدة؟ تحتاج التسجيلات كلها نحو 14.94 MB من التخزين. لا تتغير البطاقات أو النتائج.')){out.textContent='أُلغيت الأرشفة.';return}
  const result=await archiveK21(file,{guard:()=>requireAdmin(ticket),progress:(done,total,n)=>{$('k21-archive-state').textContent=done+'/'+total+' · التحقق من التسجيل '+n+'…'}});
  $('k21-archive-state').textContent=k21StatusText(result);out.textContent='اكتملت الأرشفة. حُفظ '+result.added+' تسجيلًا جديدًا دون تغيير الصوت الأصلي. اختر ملف JSON عند إضافة البطاقات.';$('k21-zip').value='';
 }catch(e){out.textContent='تعذر إكمال الأرشفة: '+e.message+' — يمكنك استئنافها دون إعادة حفظ التسجيلات المكتملة.';try{$('k21-archive-state').textContent=k21StatusText(await archiveStatus21())}catch{}}
 finally{$('book').inert=false;busy=false;setControls();void pump()}
};
$('k21-import').onclick=async()=>{
 const ticket=adminTicket(),file=$('k21-json').files?.[0],out=$('k21-status');
 if(!canImportK21(ticket))return;
 if(!file){out.textContent='اختر ملف JSON للدفعة.';return}
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();busy=true;$('book').inert=true;setControls();
 try{
  if(file.size>1024*1024)throw Error('ملف دفعة كبير جدًا');
  const status=await requireK21Audio();$('k21-archive-state').textContent=k21StatusText(status);
  const lex=await loadLexicon(),cards=parseK21Pack(JSON.parse(await file.text()),pilotLessons,lex),next=stageK21Cards(saved,cards),count=next.length-(saved.chapterCards||[]).length;
  cards.forEach(c=>makePrivateChapterLesson(c,lex));requireAdmin(ticket);
  if(!count){out.textContent='البطاقات موجودة مسبقًا؛ لم تُكرر ولم تتغير النتائج.';$('k21-json').value='';return}
  if(!confirm('إضافة '+count+' بطاقة جديدة لمراجعة الفصلين الثالث والرابع من B1 من الأرشيف المحلي؟ لن تتغير البطاقات أو النتائج السابقة.')){out.textContent='أُلغي الاستيراد.';return}
  requireAdmin(ticket);
  const oldId=current()?.id,updated={...saved,chapterCards:next};
  try{localStorage.setItem(KEY,JSON.stringify(updated))}catch{throw Error('تعذر حفظ البطاقات. لم تتغير البطاقات السابقة.')}
  saved=updated;autoLex=lex;rebuildAuto(lex);index=Math.max(0,lessons.findIndex(l=>l.id===oldId));buildLessonList();render();
  out.textContent='أضيفت '+count+' بطاقة؛ مراجعة الفصلين الثالث والرابع من B1: '+next.filter(c=>c.chapter===21).length+' بطاقة. البطاقات والنتائج السابقة محفوظة.';$('k21-json').value='';
 }catch(e){out.textContent='تعذر استيراد الدفعة: '+e.message;try{$('k21-archive-state').textContent=k21StatusText(await archiveStatus21())}catch{}}
 finally{$('book').inert=false;busy=false;setControls();void pump()}
};
function k22StatusText(s){
 return 'الأرشيف المحلي: '+s.count+'/23 تسجيل أصلي '+(s.complete?'✓ جاهز — يكفي ملف JSON في الدفعات التالية.':'· يلزم استكمال ZIP مرة واحدة.');
}
async function refreshK22Archive(){
 if(!isAdmin()||k22Checking||busy)return;
 k22Checking=true;setControls();
 try{const s=await archiveStatus22();$('k22-archive-state').textContent=k22StatusText(s)}
 catch(e){$('k22-archive-state').textContent='تعذر التحقق من الأرشيف: '+e.message}
 finally{k22Checking=false;setControls()}
}
$('k22-refresh').onclick=refreshK22Archive;
function canImportK22(ticket){return ticket!==null&&!busy&&!recording&&!starting&&!preparing&&restored&&!loading&&!asrLoading&&!asrSwitching&&!activeJob&&!queueCount()&&!k3Checking&&!k4Checking&&!k5Checking&&!k6Checking&&!k7Checking&&!k8Checking&&!k9Checking&&!k10Checking&&!k11Checking&&!k12Checking&&!k13Checking&&!k14Checking&&!k15Checking&&!k16Checking&&!k17Checking&&!k18Checking&&!k19Checking&&!k20Checking&&!k21Checking&&!k22Checking&&!k23Checking&&!k24Checking&&!bookLoading&&!$('auto-zip').disabled}
$('k22-archive').onclick=async()=>{
 const ticket=adminTicket(),file=$('k22-zip').files?.[0],out=$('k22-status');
 if(!canImportK22(ticket))return;
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();busy=true;$('book').inert=true;setControls();
 try{
  const prior=await archiveStatus22();requireAdmin(ticket);
  if(prior.complete){$('k22-archive-state').textContent=k22StatusText(prior);out.textContent='الأرشيف جاهز مسبقًا؛ لا حاجة لإعادة الاستيراد.';$('k22-zip').value='';return}
  if(!file)throw Error('اختر sdlb1_k5.zip الأصلي.');
  if(!confirm('حفظ الأصوات الأصلية للفصل الخامس من B1 مرة واحدة؟ تحتاج التسجيلات كلها نحو 25.54 MB من التخزين. لا تتغير البطاقات أو النتائج.')){out.textContent='أُلغيت الأرشفة.';return}
  const result=await archiveK22(file,{guard:()=>requireAdmin(ticket),progress:(done,total,n)=>{$('k22-archive-state').textContent=done+'/'+total+' · التحقق من التسجيل '+n+'…'}});
  $('k22-archive-state').textContent=k22StatusText(result);out.textContent='اكتملت الأرشفة. حُفظ '+result.added+' تسجيلًا جديدًا دون تغيير الصوت الأصلي. اختر ملف JSON عند إضافة البطاقات.';$('k22-zip').value='';
 }catch(e){out.textContent='تعذر إكمال الأرشفة: '+e.message+' — يمكنك استئنافها دون إعادة حفظ التسجيلات المكتملة.';try{$('k22-archive-state').textContent=k22StatusText(await archiveStatus22())}catch{}}
 finally{$('book').inert=false;busy=false;setControls();void pump()}
};
$('k22-import').onclick=async()=>{
 const ticket=adminTicket(),file=$('k22-json').files?.[0],out=$('k22-status');
 if(!canImportK22(ticket))return;
 if(!file){out.textContent='اختر ملف JSON للدفعة.';return}
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();busy=true;$('book').inert=true;setControls();
 try{
  if(file.size>1024*1024)throw Error('ملف دفعة كبير جدًا');
  const status=await requireK22Audio();$('k22-archive-state').textContent=k22StatusText(status);
  const lex=await loadLexicon(),cards=parseK22Pack(JSON.parse(await file.text()),pilotLessons,lex),next=stageK22Cards(saved,cards),count=next.length-(saved.chapterCards||[]).length;
  cards.forEach(c=>makePrivateChapterLesson(c,lex));requireAdmin(ticket);
  if(!count){out.textContent='البطاقات موجودة مسبقًا؛ لم تُكرر ولم تتغير النتائج.';$('k22-json').value='';return}
  if(!confirm('إضافة '+count+' بطاقة جديدة للفصل الخامس من B1 من الأرشيف المحلي؟ لن تتغير البطاقات أو النتائج السابقة.')){out.textContent='أُلغي الاستيراد.';return}
  requireAdmin(ticket);
  const oldId=current()?.id,updated={...saved,chapterCards:next};
  try{localStorage.setItem(KEY,JSON.stringify(updated))}catch{throw Error('تعذر حفظ البطاقات. لم تتغير البطاقات السابقة.')}
  saved=updated;autoLex=lex;rebuildAuto(lex);index=Math.max(0,lessons.findIndex(l=>l.id===oldId));buildLessonList();render();
  out.textContent='أضيفت '+count+' بطاقة؛ الفصل الخامس من B1: '+next.filter(c=>c.chapter===22).length+' بطاقة. البطاقات والنتائج السابقة محفوظة.';$('k22-json').value='';
 }catch(e){out.textContent='تعذر استيراد الدفعة: '+e.message;try{$('k22-archive-state').textContent=k22StatusText(await archiveStatus22())}catch{}}
 finally{$('book').inert=false;busy=false;setControls();void pump()}
};
function k23StatusText(s){
 return 'الأرشيف المحلي: '+s.count+'/20 تسجيل أصلي '+(s.complete?'✓ جاهز — يكفي ملف JSON في الدفعات التالية.':'· يلزم استكمال ZIP مرة واحدة.');
}
async function refreshK23Archive(){
 if(!isAdmin()||k23Checking||busy)return;
 k23Checking=true;setControls();
 try{const s=await archiveStatus23();$('k23-archive-state').textContent=k23StatusText(s)}
 catch(e){$('k23-archive-state').textContent='تعذر التحقق من الأرشيف: '+e.message}
 finally{k23Checking=false;setControls()}
}
$('k23-refresh').onclick=refreshK23Archive;
function canImportK23(ticket){return ticket!==null&&!busy&&!recording&&!starting&&!preparing&&restored&&!loading&&!asrLoading&&!asrSwitching&&!activeJob&&!queueCount()&&!k3Checking&&!k4Checking&&!k5Checking&&!k6Checking&&!k7Checking&&!k8Checking&&!k9Checking&&!k10Checking&&!k11Checking&&!k12Checking&&!k13Checking&&!k14Checking&&!k15Checking&&!k16Checking&&!k17Checking&&!k18Checking&&!k19Checking&&!k20Checking&&!k21Checking&&!k22Checking&&!k23Checking&&!k24Checking&&!bookLoading&&!$('auto-zip').disabled}
$('k23-archive').onclick=async()=>{
 const ticket=adminTicket(),file=$('k23-zip').files?.[0],out=$('k23-status');
 if(!canImportK23(ticket))return;
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();busy=true;$('book').inert=true;setControls();
 try{
  const prior=await archiveStatus23();requireAdmin(ticket);
  if(prior.complete){$('k23-archive-state').textContent=k23StatusText(prior);out.textContent='الأرشيف جاهز مسبقًا؛ لا حاجة لإعادة الاستيراد.';$('k23-zip').value='';return}
  if(!file)throw Error('اختر sdlb1_k6.zip الأصلي.');
  if(!confirm('حفظ الأصوات الأصلية للفصل السادس من B1 مرة واحدة؟ تحتاج التسجيلات كلها نحو 20.53 MB من التخزين. لا تتغير البطاقات أو النتائج.')){out.textContent='أُلغيت الأرشفة.';return}
  const result=await archiveK23(file,{guard:()=>requireAdmin(ticket),progress:(done,total,n)=>{$('k23-archive-state').textContent=done+'/'+total+' · التحقق من التسجيل '+n+'…'}});
  $('k23-archive-state').textContent=k23StatusText(result);out.textContent='اكتملت الأرشفة. حُفظ '+result.added+' تسجيلًا جديدًا دون تغيير الصوت الأصلي. اختر ملف JSON عند إضافة البطاقات.';$('k23-zip').value='';
 }catch(e){out.textContent='تعذر إكمال الأرشفة: '+e.message+' — يمكنك استئنافها دون إعادة حفظ التسجيلات المكتملة.';try{$('k23-archive-state').textContent=k23StatusText(await archiveStatus23())}catch{}}
 finally{$('book').inert=false;busy=false;setControls();void pump()}
};
$('k23-import').onclick=async()=>{
 const ticket=adminTicket(),file=$('k23-json').files?.[0],out=$('k23-status');
 if(!canImportK23(ticket))return;
 if(!file){out.textContent='اختر ملف JSON للدفعة.';return}
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();busy=true;$('book').inert=true;setControls();
 try{
  if(file.size>1024*1024)throw Error('ملف دفعة كبير جدًا');
  const status=await requireK23Audio();$('k23-archive-state').textContent=k23StatusText(status);
  const lex=await loadLexicon(),cards=parseK23Pack(JSON.parse(await file.text()),pilotLessons,lex),next=stageK23Cards(saved,cards),count=next.length-(saved.chapterCards||[]).length;
  cards.forEach(c=>makePrivateChapterLesson(c,lex));requireAdmin(ticket);
  if(!count){out.textContent='البطاقات موجودة مسبقًا؛ لم تُكرر ولم تتغير النتائج.';$('k23-json').value='';return}
  if(!confirm('إضافة '+count+' بطاقة جديدة للفصل السادس من B1 من الأرشيف المحلي؟ لن تتغير البطاقات أو النتائج السابقة.')){out.textContent='أُلغي الاستيراد.';return}
  requireAdmin(ticket);
  const oldId=current()?.id,updated={...saved,chapterCards:next};
  try{localStorage.setItem(KEY,JSON.stringify(updated))}catch{throw Error('تعذر حفظ البطاقات. لم تتغير البطاقات السابقة.')}
  saved=updated;autoLex=lex;rebuildAuto(lex);index=Math.max(0,lessons.findIndex(l=>l.id===oldId));buildLessonList();render();
  out.textContent='أضيفت '+count+' بطاقة؛ الفصل السادس من B1: '+next.filter(c=>c.chapter===23).length+' بطاقة. البطاقات والنتائج السابقة محفوظة.';$('k23-json').value='';
 }catch(e){out.textContent='تعذر استيراد الدفعة: '+e.message;try{$('k23-archive-state').textContent=k23StatusText(await archiveStatus23())}catch{}}
 finally{$('book').inert=false;busy=false;setControls();void pump()}
};
function k24StatusText(s){
 return 'الأرشيف المحلي: '+s.count+'/8 تسجيل أصلي '+(s.complete?'✓ جاهز — يكفي ملف JSON في الدفعات التالية.':'· يلزم استكمال ZIP مرة واحدة.');
}
async function refreshK24Archive(){
 if(!isAdmin()||k24Checking||busy)return;
 k24Checking=true;setControls();
 try{const s=await archiveStatus24();$('k24-archive-state').textContent=k24StatusText(s)}
 catch(e){$('k24-archive-state').textContent='تعذر التحقق من الأرشيف: '+e.message}
 finally{k24Checking=false;setControls()}
}
$('k24-refresh').onclick=refreshK24Archive;
function canImportK24(ticket){return ticket!==null&&!busy&&!recording&&!starting&&!preparing&&restored&&!loading&&!asrLoading&&!asrSwitching&&!activeJob&&!queueCount()&&!k3Checking&&!k4Checking&&!k5Checking&&!k6Checking&&!k7Checking&&!k8Checking&&!k9Checking&&!k10Checking&&!k11Checking&&!k12Checking&&!k13Checking&&!k14Checking&&!k15Checking&&!k16Checking&&!k17Checking&&!k18Checking&&!k19Checking&&!k20Checking&&!k21Checking&&!k22Checking&&!k23Checking&&!k24Checking&&!bookLoading&&!$('auto-zip').disabled}
$('k24-archive').onclick=async()=>{
 const ticket=adminTicket(),file=$('k24-zip').files?.[0],out=$('k24-status');
 if(!canImportK24(ticket))return;
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();busy=true;$('book').inert=true;setControls();
 try{
  const prior=await archiveStatus24();requireAdmin(ticket);
  if(prior.complete){$('k24-archive-state').textContent=k24StatusText(prior);out.textContent='الأرشيف جاهز مسبقًا؛ لا حاجة لإعادة الاستيراد.';$('k24-zip').value='';return}
  if(!file)throw Error('اختر sdlb1_wk5-6.zip الأصلي.');
  if(!confirm('حفظ الأصوات الأصلية لمراجعة الفصلين الخامس والسادس من B1 مرة واحدة؟ تحتاج التسجيلات كلها نحو 13.41 MB من التخزين. لا تتغير البطاقات أو النتائج.')){out.textContent='أُلغيت الأرشفة.';return}
  const result=await archiveK24(file,{guard:()=>requireAdmin(ticket),progress:(done,total,n)=>{$('k24-archive-state').textContent=done+'/'+total+' · التحقق من التسجيل '+n+'…'}});
  $('k24-archive-state').textContent=k24StatusText(result);out.textContent='اكتملت الأرشفة. حُفظ '+result.added+' تسجيلًا جديدًا دون تغيير الصوت الأصلي. اختر ملف JSON عند إضافة البطاقات.';$('k24-zip').value='';
 }catch(e){out.textContent='تعذر إكمال الأرشفة: '+e.message+' — يمكنك استئنافها دون إعادة حفظ التسجيلات المكتملة.';try{$('k24-archive-state').textContent=k24StatusText(await archiveStatus24())}catch{}}
 finally{$('book').inert=false;busy=false;setControls();void pump()}
};
$('k24-import').onclick=async()=>{
 const ticket=adminTicket(),file=$('k24-json').files?.[0],out=$('k24-status');
 if(!canImportK24(ticket))return;
 if(!file){out.textContent='اختر ملف JSON للدفعة.';return}
 cancelAutoAdvance();clearRef();clearOriginalTrack();bookModule?.pause();busy=true;$('book').inert=true;setControls();
 try{
  if(file.size>1024*1024)throw Error('ملف دفعة كبير جدًا');
  const status=await requireK24Audio();$('k24-archive-state').textContent=k24StatusText(status);
  const lex=await loadLexicon(),cards=parseK24Pack(JSON.parse(await file.text()),pilotLessons,lex),next=stageK24Cards(saved,cards),count=next.length-(saved.chapterCards||[]).length;
  cards.forEach(c=>makePrivateChapterLesson(c,lex));requireAdmin(ticket);
  if(!count){out.textContent='البطاقات موجودة مسبقًا؛ لم تُكرر ولم تتغير النتائج.';$('k24-json').value='';return}
  if(!confirm('إضافة '+count+' بطاقة جديدة لمراجعة الفصلين الخامس والسادس من B1 من الأرشيف المحلي؟ لن تتغير البطاقات أو النتائج السابقة.')){out.textContent='أُلغي الاستيراد.';return}
  requireAdmin(ticket);
  const oldId=current()?.id,updated={...saved,chapterCards:next};
  try{localStorage.setItem(KEY,JSON.stringify(updated))}catch{throw Error('تعذر حفظ البطاقات. لم تتغير البطاقات السابقة.')}
  saved=updated;autoLex=lex;rebuildAuto(lex);index=Math.max(0,lessons.findIndex(l=>l.id===oldId));buildLessonList();render();
  out.textContent='أضيفت '+count+' بطاقة؛ مراجعة الفصلين الخامس والسادس من B1: '+next.filter(c=>c.chapter===24).length+' بطاقة. البطاقات والنتائج السابقة محفوظة.';$('k24-json').value='';
 }catch(e){out.textContent='تعذر استيراد الدفعة: '+e.message;try{$('k24-archive-state').textContent=k24StatusText(await archiveStatus24())}catch{}}
 finally{$('book').inert=false;busy=false;setControls();void pump()}
};
function makeAutoLesson(c,lex){
 if(c.reviewRevision===5)validateV13Card(c,pilotLessons,lex);
 else if(c.reviewRevision===4)validateV11Card(c,pilotLessons,lex);
 else if(c.asrOnly&&(!c.listeningOnly||!c.text||c.reviewRevision!==3||c.audit?.screen!=='words'))throw Error('بطاقة تحقق الكلمات غير صالحة');
 if(typeof c.text!=='string'||typeof c.ipa!=='string'||!Number.isFinite(c.start)||!Number.isFinite(c.end)||c.start<0||c.end<=c.start||c.end-c.start>(c.listeningOnly?120:20)||c.end>c.seconds+.1||!/^auto-A1-0[0-9]{2}-[0-9]+$/.test(c.id)||!/^[a-f0-9]{64}$/.test(c.hash))throw Error('مقطع غير صالح للتقييم؛ راجع النص والتوقيت.');
 const enabled=activeLocalIPA(c,saved.bookIPA13?.[c.id]);
 const target=c.listeningOnly&&!enabled?null:makeBookTarget(c.text,enabled||c.ipa,pilotLessons,lex.phones);
 return {...c,...(enabled?{ipa:enabled,localIPA:true,ipaOnly:c.manualOnly&&c.editorial==='L',listeningOnly:false,asrOnly:false}:{}),target,group:'A1 — التسجيل '+String(c.n).padStart(2,'0'),privateBook:true,autoCard:true,source:'https://sdl.inll.lu/book-a1-2017-2018-2020-2021/kapitel-1/',audio:''}
}
const privateChapterOrder=(a,b)=>(a.chapter>=7?a.chapter-6:0)-(b.chapter>=7?b.chapter-6:0)||a.n-b.n||a.start-b.start;
function rebuildAuto(lex){const keep=lessons.filter(l=>!l.autoCard);let auto=[];for(const c of saved.bookAuto||[]){try{auto.push(makeAutoLesson(c,lex))}catch(e){console.warn('Invalid saved card',c.id)}}auto.sort((a,b)=>a.n-b.n||a.start-b.start);const chapter=[];for(const c of saved.chapterCards||[]){try{chapter.push(makePrivateChapterLesson(c,lex))}catch(e){console.warn('Invalid private chapter card',c.id)}}chapter.sort(privateChapterOrder);splitParents67=[];lessons=[...keep,...auto,...chapter].flatMap(l=>{const children=children67(l,saved.split67?.[l.id]);if(!children)return [l];splitParents67.push(l);return children.map(c=>{const p=chapter2Proposal(c,lex,pilotLessons),ipa=p.ipa||p.reviewV13?.trialIPA||'';return {...p,ipa,phonetics:p.text.split(/\s+/u).map((w,i)=>({w,ipa:ipa.split(/\s+/u)[i]||null,src:'اقتراح IPA للمقطع؛ لم يُفعّل التقييم'}))}})})}
function buildLessonList(){const list=$('lesson-list');list.replaceChildren();let group='';lessons.forEach((l,i)=>{if(group!==l.group){group=l.group;const h=document.createElement('h3');h.className='list-group';h.textContent=group;list.append(h)}const b=document.createElement('button');b.className='list-item';b.dataset.index=i;b.textContent=(i+1)+'. '+(l.text||'مقطع يحتاج مراجعة')+(l.reviewV13&&![2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24].includes(l.chapter)?' · ['+l.reviewV13.number+']':'');b.onclick=()=>select(i);list.append(b)})}
const bookCallbacks={
 pilot(){return pilotLessons},
 hasCard(id){return (saved.bookAuto||[]).some(c=>c.id===id)},
 archiveAttempts(id){const rows=saved.history[id]||[];return {count:rows.length,bestIPA:Math.max(-1,...rows.map(r=>r.prob).filter(Number.isFinite)),bestWords:Math.max(-1,...rows.map(r=>wordRatio(r.lexical)).filter(Number.isFinite))}},
 applyReviewV13(result,lex){requireAdmin();
 if(busy||recording||starting||preparing||activeJob||queueCount()>0||!pilotLessons.length)throw Error('انتظر انتهاء التحليل والتحقق المعلق.');
 const next=stagePracticeV13(saved,result,pilotLessons,lex),previous=current()?.id;
 for(const c of next.bookAuto)makeAutoLesson(c,lex);
 // Preserve the selected card, or choose the following surviving card if archived.
 const oldIndex=index,oldList=lessons.map(l=>l.id);
 const surviving=new Set([...lessons.filter(l=>!l.autoCard).map(l=>l.id),...next.bookAuto.map(l=>l.id),...(next.chapterCards||[]).map(l=>l.id)]);
 const selected=surviving.has(previous)?previous:oldList.slice(oldIndex+1).find(id=>surviving.has(id))||oldList.slice(0,oldIndex).reverse().find(id=>surviving.has(id));
 const activeIds=[...lessons.filter(l=>!l.autoCard).map(l=>l.id),...([...next.bookAuto].sort((a,b)=>a.n-b.n||a.start-b.start)).map(c=>c.id),...([...(next.chapterCards||[])].sort(privateChapterOrder)).map(c=>c.id)];
 next.index=Math.max(0,activeIds.indexOf(selected));
 try{localStorage.setItem(KEY,JSON.stringify(next))}catch(e){throw Error('تعذر حفظ المراجعة؛ لم تتغير البطاقات أو النتائج. قد تكون الذاكرة ممتلئة.')}
 saved=next;autoLex=lex;rebuildAuto(lex);index=next.index;buildLessonList();render();
 },
 applyReviewV11(result,lex){requireAdmin();
 if(saved.bookReviewV13===REVISION13)throw Error('لا يمكن الرجوع إلى مراجعة أقدم بعد V0.13.');
 if(busy||recording||starting||preparing||activeJob||queueCount()>0||!pilotLessons.length)throw Error('انتظر انتهاء التحليل والتحقق المعلق.');
 const next=stagePracticeV11(saved,result,pilotLessons,lex),previous=current()?.id;
 for(const c of next.bookAuto)makeAutoLesson(c,lex);
 // Single atomic write: the marker and all practice cards commit together. The
 // secondary automation projection is rebuilt from the same authoritative cards.
 try{localStorage.setItem(KEY,JSON.stringify(next))}catch(e){throw Error('تعذر حفظ المراجعة؛ لم تتغير البطاقات أو النتائج. قد تكون الذاكرة ممتلئة.')}
 saved=next;autoLex=lex;rebuildAuto(lex);index=Math.max(0,lessons.findIndex(l=>l.id===previous));buildLessonList();render();
 },
 applyReview(cards,superseded,lex){requireAdmin();
 if(saved.bookReviewV11===REVISION)throw Error('لا يمكن استبدال مراجعة V0.11 بمراجعة أقدم.');

 if(busy||recording||starting||preparing||!pilotLessons.length)throw Error('انتظر انتهاء التحليل');
 const map=new Map(cards.map(c=>[c.id,c])),old=saved.bookAuto||[],archive=saved.bookArchived||[],retired=new Set(superseded),previous=current()?.id;
 const next=[];for(const c of old){if(retired.has(c.id)){const r=cards.find(x=>x.supersedes===c.id);if(r&&r.previous){if(['text','ipa','start','end'].some(k=>r.previous[k]!==c[k]))throw Error('توجد بطاقة معتمدة بتعديل لاحق؛ لم يتم استبدالها');const v={...r,approved:true};makeAutoLesson(v,lex);next.push(v)}continue;}const r=map.get(c.id);if(!r){next.push(c);continue}if(['text','ipa','start','end'].some(k=>c[k]!==r[k])){if(r.reviewRevision!==3||!r.previous||['text','ipa','start','end','listeningOnly','reviewRevision'].some(k=>c[k]!==r.previous[k])||(!c.listeningOnly&&c.ipa!==r.ipa))throw Error('توجد بطاقة معتمدة بتعديل لاحق؛ لم يتم استبدالها');}else if(r.reviewRevision===3&&c.reviewRevision===2&&r.previous&&c.listeningOnly!==r.previous.listeningOnly)throw Error('توجد بطاقة معدلة شخصيًا؛ لم يتم استبدالها');const v={...r,approved:true};makeAutoLesson(v,lex);next.push(v)}
 const oldArchived=saved.bookArchived;saved.bookAuto=next;saved.bookArchived=[...archive,...old.filter(c=>retired.has(c.id)&&!archive.some(a=>a.id===c.id))];
 try{localStorage.setItem(KEY,JSON.stringify(saved))}catch(e){saved.bookAuto=old;saved.bookArchived=oldArchived;throw Error('تعذر حفظ المراجعة المحلية')}
 autoLex=lex;rebuildAuto(lex);index=Math.max(0,lessons.findIndex(l=>l.id===previous));buildLessonList();render();
 },
 promoteListening(c,lex){requireAdmin();if(busy||recording||starting||preparing)throw Error('انتظر انتهاء التحليل');const old=saved.bookAuto||[],prior=old.find(x=>x.id===c.id);if(!prior?.listeningOnly)throw Error('البطاقة غير موجودة ضمن الاستماع');makeAutoLesson(c,lex);saved.bookAuto=old.map(x=>x.id===c.id?{...c,approved:true}:x);try{localStorage.setItem(KEY,JSON.stringify(saved))}catch(e){saved.bookAuto=old;throw e}const currentId=current()?.id;autoLex=lex;rebuildAuto(lex);index=Math.max(0,lessons.findIndex(l=>l.id===currentId));buildLessonList();render()},
 addCards(cards,lex){requireAdmin();if(busy||recording||starting||preparing||!pilotLessons.length)throw Error('انتظر انتهاء التحليل');const previous=current()?.id;const next=[...(saved.bookAuto||[])];let count=0;for(const c of cards){if(c.reviewV13?.mode==='archived'||(saved.bookArchived||[]).some(a=>a.id===c.id)||next.some(x=>x.id===c.id))continue;makeAutoLesson(c,lex);next.push({...c,approved:true});count++}const old=saved.bookAuto;saved.bookAuto=next;try{localStorage.setItem(KEY,JSON.stringify(saved))}catch(e){saved.bookAuto=old;throw Error('تعذر حفظ البطاقات؛ قد تكون الذاكرة المحلية ممتلئة.')}autoLex=lex;rebuildAuto(lex);index=Math.max(0,lessons.findIndex(l=>l.id===previous));buildLessonList();render();return count},
 beginBatch(){if(!isAdmin())return false;if(!this.canTranscribe()||loading)return false;busy=true;worker?.terminate();worker=null;ready=false;$('engine-state').textContent='IPA متوقف مؤقتًا لتحرير الذاكرة';setControls();return true},
 batchReady(){return asrReady},
 endBatch(){busy=false;setControls();void init()},
 async timedTranscribe(blob,progress){if(!asrReady||!busy)throw Error('LuxASR غير جاهز');let marker;try{const samples=await pcm(await blob.arrayBuffer());const bounds=chunkBounds(samples);const out=[];for(let i=0;i<bounds.length;i++){progress(i+1,bounds.length);const [a,b]=bounds[i],part=samples.slice(a,b);if(part.length<800)continue;marker=markInflight('book-batch',asrModel);const v=await asrRequest('timed-transcribe',{samples:part.buffer},[part.buffer]);clearInflight(marker);marker=null;out.push(...normalizeSegments(v,a/16000,(b-a)/16000))}return out}finally{if(marker)clearInflight(marker)}},

 beginPdf(){if(!isAdmin())return false;if(busy||recording||starting||preparing||loading||asrLoading||asrSwitching||activeJob||queueCount()>0)return false;busy=true;stopASR('تحرير الذاكرة لاستخراج الكتاب');worker?.terminate();worker=null;ready=false;$('engine-state').textContent='تم تحرير الذاكرة لاستخراج الكتاب';$('asr-state').textContent='LuxASR متوقف مؤقتًا';setControls();return true},
 endPdf(){busy=false;setControls();void init()},
 canTranscribe(){return asrReady&&!busy&&!activeJob&&!queueCount()&&!recording&&!starting&&!preparing&&!asrLoading&&!asrSwitching},
 async transcribe(file,progress){requireAdmin();if(!this.canTranscribe())throw Error('المحرك غير جاهز');busy=true;setControls();let marker;
 try{const samples=await pcm(await file.arrayBuffer());const size=16000*15,count=Math.ceil(samples.length/size),pieces=[];for(let i=0;i<count;i++){progress(i+1,count);const chunk=samples.slice(i*size,Math.min(samples.length,(i+1)*size));if(chunk.length<800)continue;marker=markInflight('book-transcribe',asrModel);const result=await asrRequest('transcribe',{samples:chunk.buffer},[chunk.buffer]);clearInflight(marker);marker=null;pieces.push(result.text||'')}return pieces.join(' ').trim()||(()=>{throw Error('لم يظهر نص من الصوت')})()}finally{if(marker)clearInflight(marker);busy=false;setControls();void pump()}},
 suggest(text){requireAdmin();return suggestIPA(text,pilotLessons)},
 practice(data){requireAdmin();if(busy||recording||starting||preparing||!pilotLessons.length)throw Error('انتظر تهيئة التطبيق');const target=makeBookTarget(data.text,data.ipa,pilotLessons);const lesson={id:'private-'+data.track.id+'-'+attemptId(),group:'A1 — جمل خاصة من الفصل الأول',text:data.text,ipa:data.ipa,ar:data.ar,audio:data.track.audio,source:data.source,start:data.start,end:data.end,target,privateBook:true};saved.bookLessons??=[];saved.bookLessons.push(lesson);lessons.push(lesson);persist();buildLessonList();select(lessons.length-1)}
};

restorePromise=(async()=>{
  try{
    const response=await fetch('./lessons.json');if(!response.ok)throw Error('lessons not found');
    pilotLessons=await response.json();if(!pilotLessons.length)throw Error('empty lessons');
    const personal=Array.isArray(saved.bookLessons)?saved.bookLessons.filter(l=>l.privateBook&&l.target?.format==='pronunciada-target'&&typeof l.text==='string'&&l.audio?.startsWith('https://sdl.inll.lu/')):[];saved.bookLessons=personal;lessons=[...pilotLessons,...personal];if(saved.bookAuto?.length||saved.chapterCards?.length){try{autoLex=await loadLexicon();rebuildAuto(autoLex)}catch(e){console.warn('Local cards unavailable',e)}}
    index=Math.max(0,Math.min(lessons.length-1,Number(saved.index)||0));buildLessonList();
    await restoreJobs();render();
  }catch(e){restored=true;setControls();$('sentence').textContent='تعذر تحميل الدروس';$('record-status').textContent=e.message}
  try{
    const r=await fetch('./test-report.json');if(!r.ok)throw Error();
    const d=(await r.json()).summary;
    $('lab-results').textContent='في '+d.count+' مقارنة: حصل التسجيل المطابق على مؤشر أعلى في '+d.matchedHigher+' مقارنة. الوسيط للمطابق '+pct(d.matchedMedian)+'، وللمختلف '+pct(d.mismatchedMedian)+'. هذه نتائج فصل أولية وليست دقة معتمدة.';
  }catch{$('lab-results').textContent='ملف نتائج الاختبار غير متاح.'}
})();
(async()=>{
 try{const r=await fetch('./asr-test-report.json');const d=await r.json();$('asr-lab-results').textContent='اختبار LuxASR المحلّي على '+d.selected.count+' تسجيلًا بشريًا: Base طابق '+d.selected.exact+' جمل و'+Math.round(d.selected.wordMatchRate*100)+'% من الكلمات المرجعية؛ Tiny طابق '+d.tiny.exact+' جمل و'+Math.round(d.tiny.wordMatchRate*100)+'% من الكلمات المرجعية. هذه عينة صغيرة وليست معيارًا معتمدًا.'}catch{}
})();
$('study58-variants').onchange=()=>{if(!isAdmin())return;saved.variantPolicy58=$('study58-variants').checked;persist()};
// V0.62 progress view and explicit transfer. The imported summary never joins saved.history.
function progressOptions61(scope){return {history:saved.history,lessons:[...lessons,...splitParents67],identity:comparisonIdentity,legacy:legacyAttempt,scope}}
const reportNumber61=n=>Number.isFinite(n)?String(n):'—';
function renderTrend61(el,t,label){
 const p=document.createElement('p');p.className='progress61-trend';
 p.textContent=t.comparableCards===0?label+': لا توجد بعد محاولتان قابلتان للمقارنة في يومين مختلفين.':label+': '+t.comparableCards+' بطاقة قابلة للمقارنة؛ تحسّن '+t.improved+'، استقرار '+t.stable+'، انخفاض '+t.declined+'؛ متوسط التغير '+(t.meanChangePoints>0?'+':'')+t.meanChangePoints+' نقطة مئوية.';
 el.append(p);
}
function reportData61(){
 const p=$('progress61-period').value||'today';
 return reportSource62==='imported'?imported62?.reports[p]||null:localReport62(progressOptions61($('progress61-scope').value||'legacy'),p);
}
function clearReport62(){
 clearText64('admin');
 $('progress61-bars').replaceChildren();$('progress61-trends').replaceChildren();
 for(const id of ['progress61-activity','progress61-last','progress61-count','progress61-cards','progress61-days','progress61-complete','progress61-week','progress61-coverage','progress62-asof','progress62-status'])$(id).textContent='';
}
function renderProgress61(){
 if(!isAdmin()||!restored)return;
 const remote=reportSource62==='imported';
 $('progress62-source').value=reportSource62;
 $('progress61-scope').disabled=remote;$('progress62-local-scope').hidden=remote;
 $('progress62-forget').disabled=!imported62||transferBusy62;
 $('progress61-export').disabled=remote||transferBusy62;
 $('progress64-text-share').disabled=remote||transferBusy62||busy||recording||starting||preparing;
 if(remote)clearText64('admin');
 $('progress62-import-file').disabled=transferBusy62;
 $('progress62-share-toggle').checked=shareShow62;
 $('progress62-asof').textContent=remote?(imported62?'آخر ملف مستورد: '+new Date(imported62.createdAt).toLocaleString('ar',{timeZone:'Europe/Luxembourg',dateStyle:'medium',timeStyle:'short'})+(day61(imported62.createdAt)!==day61(Date.now())?' — ملخص سابق؛ استورد ملفًا حديثًا لمعرفة نشاط اليوم.':' — لقطة اليوم، لا تُحدّث تلقائيًا.')+' · '+(imported62.scope==='learner'?'التدريب المصنّف فقط':'التدريب والسجل السابق'):'لم تستورد ملخصًا بعد. اختَر الملف الذي شاركته زوجتك.'):'بيانات التدريب المخزنة على هذا الهاتف فقط.';
 const r=reportData61();
 $('progress62-metrics').hidden=!r;
 if(!r){$('progress61-bars').replaceChildren();$('progress61-trends').replaceChildren();return}
 const dayLabel=remote?r.today:'اليوم';
 $('progress61-activity').textContent=r.todayAttempts?'سُجّل في '+dayLabel+': '+r.todayAttempts+' محاولة.':'لا توجد محاولات مسجلة في '+dayLabel+'.';
 $('progress61-last').textContent=r.lastActivity?'آخر محاولة: '+new Date(r.lastActivity).toLocaleString('ar',{timeZone:'Europe/Luxembourg',dateStyle:'medium',timeStyle:'short'}):'لا توجد محاولة مؤرخة.';
 $('progress61-count').textContent=reportNumber61(r.attempts);
 $('progress61-cards').textContent=reportNumber61(r.cards);
 $('progress61-days').textContent=reportNumber61(r.activeDays);
 $('progress61-complete').textContent=reportNumber61(r.completeWords);
 $('progress61-week').textContent='آخر 7 أيام حتى '+r.today+': '+r.weekAttempts+' محاولة · السبعة السابقة: '+r.previousWeekAttempts+' محاولة.';
 $('progress61-coverage').textContent='مؤشرات IPA: '+r.ipaScores+' · مقارنة سمعية: '+r.manual+' · تحقق غير مكتمل: '+r.unverified+' · سجل سابق غير مصنّف: '+r.legacyAttempts+(r.undated?' · محاولات دون تاريخ صالح (خارج الإحصاء الزمني): '+r.undated:'');
 const b=$('progress61-bars');b.replaceChildren();
 const max=Math.max(1,...r.daily.map(d=>d.attempts));
 for(const d of r.daily){
  const line=document.createElement('div');line.className='progress61-bar-row';
  const date=document.createElement('span');date.textContent=d.date.slice(5);date.dir='ltr';
  const track=document.createElement('div');track.className='progress61-track';
  const fill=document.createElement('div');fill.style.width=(100*d.attempts/max)+'%';track.append(fill);
  const number=document.createElement('b');number.textContent=d.attempts;line.append(date,track,number);b.append(line);
 }
 const period=$('progress61-period').value||'today';
 const trend=period==='today'?(remote?imported62.reports['7']:localReport62(progressOptions61($('progress61-scope').value||'legacy'),'7')):r;
 $('progress62-chart-title').textContent=period==='all'?'النشاط اليومي — آخر 14 يومًا':'النشاط اليومي';
 $('progress62-trend-title').textContent=period==='today'?'التغيّر خلال آخر 7 أيام':'التغيّر في النتائج';
 const t=$('progress61-trends');t.replaceChildren();renderTrend61(t,trend.words,'مطابقة الكلمات');renderTrend61(t,trend.ipa,'مؤشر النطق التجريبي');
}

// V0.64: readable Arabic text is the default learner share action.
// The existing JSON file export/import remains in administration.
function textAllowed64(mode){
 return mode==='learner'?!isAdmin()&&shareShow62:isAdmin()&&reportSource62==='local';
}
function clearText64(mode){
 $('progress64-'+mode+'-preview').hidden=true;
 $('progress64-'+mode+'-text').value='';
 $('progress64-'+mode+'-status').textContent='';
}
async function showShareText64(mode){
 if(!textAllowed64(mode)||!restored||busy||recording||starting||preparing||transferBusy62)return;
 transferBusy62=true;setControls();
 try{
  const scope=mode==='learner'?'legacy':$('progress61-scope').value==='learner'?'learner':'legacy';
  const text=reportText64(progressOptions61(scope));
  const box=$('progress64-'+mode+'-text');
  box.value=text;$('progress64-'+mode+'-preview').hidden=false;
  // No await before shareText64 invokes navigator.share; preserve browser activation.
  const result=await shareText64(text);
  if(textAllowed64(mode))$('progress64-'+mode+'-status').textContent=result==='shared'?'تحققي من إرسال التقرير إلى المستلم في تطبيق المشاركة.':result==='cancelled'?'أُلغيت المشاركة. يمكنك نسخ التقرير أدناه.':'انسخي التقرير ثم الصقيه في واتساب. لا حاجة إلى ملف.';
 }catch(e){if(textAllowed64(mode))$('progress64-'+mode+'-status').textContent='تعذر إعداد التقرير: '+String(e.message||e)}
 finally{transferBusy62=false;setControls();if(isAdmin()&&!$('progress61').hidden)renderProgress61()}
}
async function copyReport64(mode){
 if(!textAllowed64(mode))return;
 const box=$('progress64-'+mode+'-text'),text=box.value;if(!text)return;
 const copied=await copyText64(text);
 if(!textAllowed64(mode))return;
 if(!copied){box.focus();box.select();try{box.setSelectionRange(0,text.length)}catch{}}
 $('progress64-'+mode+'-status').textContent=copied?'تم نسخ التقرير. افتحي واتساب والصقيه في المحادثة.':'اضغطي «نسخ» للنص المحدد، ثم الصقيه في واتساب.';
}
for(const mode of ['learner','admin']){
 $('progress64-'+mode+'-copy').onclick=()=>void copyReport64(mode);
 $('progress64-'+mode+'-close').onclick=()=>clearText64(mode);
}

function sourceID62(){
 let id=localStorage.getItem(SOURCE_KEY62);
 if(!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id||'')){id=crypto.randomUUID();localStorage.setItem(SOURCE_KEY62,id)}
 return id;
}
function status62(text){
 // The optional learner button has its own live message; do not reveal imported data.
 if(isAdmin())$('progress62-status').textContent=text;else $('share-progress62-status').textContent=text;
}
async function shareLocal62(learner=false){
 if(!restored||busy||recording||starting||preparing||transferBusy62||(!learner&&!isAdmin())||(learner&&!shareShow62))return;
 transferBusy62=true;setControls();
 try{
  const scope=learner?'legacy':$('progress61-scope').value==='learner'?'learner':'legacy';
  const data=makeSnapshot62(progressOptions61(scope),sourceID62()),name=snapshotName62(data),json=JSON.stringify(data,null,2);
  // Only a deliberate tap can invoke the operating system share sheet. No uploads here.
  const blob=new Blob([json],{type:'application/json'});
  let file;try{file=new File([blob],name,{type:'application/json'})}catch{}
  if(file&&navigator.share&&navigator.canShare?.({files:[file]})){
   try{await navigator.share({files:[file],title:'ملخص تدريب اللوكسمبورغية'});status62('تم فتح المشاركة/إتمامها؛ اختاري المستلم من تطبيق المشاركة.');return}
   catch(e){if(e?.name==='AbortError'){status62('أُلغيت المشاركة.');return}}
  }
  const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),5000);
  status62('تم إعداد ملف الملخص للتنزيل. شاركه من مجلد التنزيلات مع الشخص الذي تختاره.');
 }catch(e){status62('تعذر إعداد الملخص: '+String(e.message||e))}
 finally{transferBusy62=false;setControls();if(isAdmin()&&!$('progress61').hidden)renderProgress61()}
}
$('open-progress61').onclick=()=>{if(isAdmin()&&restored&&!busy&&!recording&&!starting&&!preparing){reportSource62=imported62?'imported':'local';$('progress61-period').value='today';$('progress62-status').textContent='';showTab('progress61');renderProgress61()}};
$('progress62-source').onchange=()=>{if(isAdmin()){reportSource62=$('progress62-source').value==='imported'?'imported':'local';renderProgress61()}};
$('progress61-period').onchange=renderProgress61;
$('progress61-scope').onchange=()=>{clearText64('admin');renderProgress61()};
$('progress61-refresh').onclick=renderProgress61;
$('progress61-export').onclick=()=>{if(isAdmin()&&reportSource62==='local')void shareLocal62()};
$('share-progress62').onclick=()=>void showShareText64('learner');
$('progress64-text-share').onclick=()=>void showShareText64('admin');
$('progress62-share-toggle').onchange=()=>{
 if(!isAdmin())return;
 try{const yes=$('progress62-share-toggle').checked;localStorage.setItem(SHARE_KEY62,yes?'1':'0');shareShow62=yes;status62(yes?'ظهر زر المشاركة الاختياري في شاشة التدريب؛ لا إرسال بلا ضغط المستخدم.':'أُخفي زر المشاركة من شاشة التدريب.')}catch{status62('تعذر حفظ الاختيار.')}
 setControls();renderProgress61();
};
$('progress62-import-file').onchange=async()=>{
 if(!isAdmin()||transferBusy62)return;
 const input=$('progress62-import-file'),file=input.files?.[0];if(!file)return;
 transferBusy62=true;renderProgress61();
 try{
  if(file.size>128*1024)throw Error('اختر ملف ملخص التقدم الصغير، وليس نسخة النتائج الكاملة.');
  const raw=JSON.parse(await file.text()),next=validateSnapshot62(raw);
  if(!isAdmin())return;
  if(next.sourceId===localStorage.getItem(SOURCE_KEY62))throw Error('هذا الملخص صادر من الهاتف الحالي؛ اختر الملخص الذي أرسلته زوجتك.');
  const order=compareSnapshot62(imported62,next);
  if(order==='older'||order==='same'){status62(order==='older'?'هذا الملف أقدم من الملخص المحفوظ؛ لم يُستبدل.':'هذا الملخص محفوظ بالفعل.');return}
  if(order==='different'&&!confirm('هذا الملف من هاتف مختلف عن مصدر الملخص السابق. هل تريد استبدال ملخص المتابعة فقط؟'))return;
  requireAdmin();
  localStorage.setItem(SNAPSHOT_KEY62,JSON.stringify(next));imported62=next;reportSource62='imported';$('progress61-period').value='today';
  status62('تم استيراد الملخص؛ لم تُعدّل أي بطاقة أو نتيجة تدريب على هاتفك.');
 }catch(e){if(isAdmin())status62('تعذر الاستيراد: '+String(e.message||e))}
 finally{input.value='';transferBusy62=false;if(isAdmin())renderProgress61()}
};
$('progress62-forget').onclick=()=>{
 if(!isAdmin()||transferBusy62||!imported62||!confirm('حذف ملخص المتابعة المستورد فقط؟ لن تُحذف محاولات التدريب على أي هاتف.'))return;
 try{localStorage.removeItem(SNAPSHOT_KEY62);imported62=null;reportSource62='local';status62('تم حذف الملخص المستورد فقط.');renderProgress61()}catch{status62('تعذر إزالة الملخص.')}
};

function backupAvailable63(){return isAdmin()&&restored&&!busy&&!recording&&!starting&&!preparing&&!activeJob&&!queueCount()&&!loading&&!asrLoading&&!asrSwitching&&!bookLoading&&!transferBusy62}
function backupStatus63(s){if(isAdmin())$('backup63-status').textContent=s}
function backupGuard63(ticket){requireAdmin(ticket)}
function backupStart63(){if(!backupAvailable63())throw Error('انتظر اكتمال العمل الجاري وافتح الإدارة.');const ticket=adminTicket();cancelAutoAdvance();clearRef();bookModule?.pause();busy=true;setControls();return ticket}
function backupFinish63(){busy=false;setControls();void pump()}
$('open-backup63').onclick=()=>showTab('backup63');
$('backup63-export').onclick=async()=>{
 if(!backupAvailable63())return;
 if(!confirm('النسخة تحتوي النتائج والبطاقات والأصوات الأصلية المحفوظة، وقد تحتوي تسجيلات ميكروفون معلقة. احتفظ بها في مكان خاص. أغلق أي تبويب آخر للتطبيق قبل المتابعة.'))return;
 let started=false;
 try{
  const ticket=backupStart63();started=true;
  const guard=()=>backupGuard63(ticket);
  if(!persist())throw Error('تعذر حفظ الحالة الحالية.');
  const storage=localSnapshot63(),tracks=await readStore63('track'),retries=await readStore63('retry');
  const expected=pilotLessons.length+(saved.bookAuto||[]).length+(saved.chapterCards||[]).length+(saved.bookLessons||[]).length+splitExtra67(saved);
  if(expected!==lessons.length)throw Error('بعض البطاقات المخزنة لم تظهر في التدريب. لا تُصدر نسخة ناقصة؛ راجع الإدارة.');
  // Include retry clips held in memory when the browser could not persist them.
  for(const id of await clips.keys()){guard();const v=await clips.get(id);if(v)retries.set(id,v)}
  backupStatus63('التحقق من بصمات الصوت الأصلي…');
  const {file}=await createBackup63({storage,tracks,retries,cardCount:lessons.length,guard,progress:(i,n)=>backupStatus63('فحص التسجيلات: '+i+' / '+n)});
  guard();
  if(JSON.stringify(localSnapshot63())!==JSON.stringify(storage))throw Error('تغيرت بيانات الهاتف أثناء التصدير. أغلق التبويبات الأخرى وأعد المحاولة.');
  const url=URL.createObjectURL(file),a=document.createElement('a');a.href=url;a.download=backupName63();a.click();setTimeout(()=>URL.revokeObjectURL(url),120000);
  backupStatus63('تم إعداد ملف النسخة: '+lessons.length+' بطاقة، '+tracks.size+' تسجيل أصلي محلي، '+retries.size+' تسجيل مؤقت. الحجم '+(file.size/1048576).toFixed(1)+' MB. تأكد من اكتمال التنزيل.');
 }catch(e){backupStatus63('تعذر التصدير: '+String(e.message||e))}
 finally{if(started)backupFinish63()}
};
$('backup63-restore').onclick=()=>{if(backupAvailable63())$('backup63-file').click()};
$('backup63-file').onchange=async()=>{
 const input=$('backup63-file'),file=input.files?.[0];input.value='';if(!file||!backupAvailable63())return;
 let started=false,committed=false,added=false;
 try{
  const ticket=backupStart63();started=true;const guard=()=>backupGuard63(ticket);
  backupStatus63('التحقق من محتوى النسخة دون تعديل الهاتف…');
  const data=await readBackup63(file,{guard,progress:(i,n)=>backupStatus63('التحقق من الصوت: '+i+' / '+n)});
  guard();
  const before=localSnapshot63();checkLocal63(before,data.manifest.storage);
  const oldTracks=await readStore63('track'),oldRetries=await readStore63('retry');
  const newTracks=await additions63('track',oldTracks,data.tracks,guard),newRetries=await additions63('retry',oldRetries,data.retries,guard);
  // Validate all stored card records with the same application validators, without committing.
  const lex=autoLex||await loadLexicon(),original=saved;let count=pilotLessons.length;
  try{
   saved=data.main;
   for(const c of saved.bookAuto||[]){const l=makeAutoLesson(c,lex),children=children67(l,saved.split67?.[l.id]);if(saved.split67?.[l.id]&&!children)throw Error('تقسيم غير مطابق: '+l.id);count+=children?.length||1}
   for(const c of saved.chapterCards||[]){const l=makePrivateChapterLesson(c,lex),children=children67(l,saved.split67?.[l.id]);if(saved.split67?.[l.id]&&!children)throw Error('تقسيم غير مطابق: '+l.id);count+=children?.length||1}
   splitExtra67(saved);
   for(const l of saved.bookLessons||[]){if(!l.privateBook||l.target?.format!=='pronunciada-target'||typeof l.text!=='string'||!l.audio?.startsWith('https://sdl.inll.lu/'))throw Error('بطاقة شخصية غير صالحة: '+l.id);count++}
  }finally{saved=original}
  if(count!==data.manifest.cardCount)throw Error('عدد البطاقات لا يطابق النسخة؛ لم تُستعد.');
  guard();
  if(!confirm('النسخة بتاريخ '+new Date(data.manifest.createdAt).toLocaleString('ar')+'، تحتوي '+count+' بطاقة و'+data.tracks.size+' تسجيلًا أصليًا محليًا. لن تستبدل بيانات تدريب مختلفة. أغلق التبويبات الأخرى. هل تستعيدها الآن؟'))return;
  guard();
  // Only additive audio writes. A failed restore cannot remove or replace existing audio.
  backupStatus63('حفظ التسجيلات الأصلية دون تحويل…');
  await addStore63('track',newTracks);added=newTracks.length>0;
  guard();await addStore63('retry',newRetries);added=added||newRetries.length>0;
  guard();
  const latest=localSnapshot63();
  if(JSON.stringify(latest)!==JSON.stringify(before))throw Error('تغيرت بيانات الهاتف أثناء الاستعادة. أعد المحاولة بعد إغلاق التبويبات الأخرى.');
  commitLocal63(localStorage,before,data.manifest.storage);committed=true;
  backupStatus63('اكتملت الاستعادة. يُعاد تشغيل التطبيق الآن…');
  window.location.reload();
 }catch(e){backupStatus63((committed?'حُفظت النسخة؛ أعد تحميل الصفحة: ':'لم يُستبدل سجل التدريب: ')+String(e.message||e)+(added&&!committed?' (أضيفت ملفات صوت مطابقة فقط، دون حذف أي ملف.)':''))}
 finally{if(started&&!committed)backupFinish63()}
};

mountAdmin();
onAdminChange(v=>{
 if(!v){clearOriginalTrack();splitAudit65?.stop();splitApply67?.stop();splitRefine68?.stop();if(!$('split65').hidden){$('split65').hidden=true;$('practice').hidden=false;}}
 if(v&&!$('book').hidden){void refreshK3Archive();void refreshK4Archive();void refreshK5Archive();void refreshK6Archive();void refreshK7Archive();void refreshK8Archive();void refreshK9Archive();void refreshK10Archive();void refreshK11Archive();void refreshK12Archive();void refreshK13Archive();void refreshK14Archive();void refreshK15Archive();void refreshK16Archive();void refreshK17Archive();void refreshK18Archive();void refreshK19Archive();void refreshK20Archive();void refreshK21Archive();void refreshK22Archive();void refreshK23Archive();void refreshK24Archive();}
 if(!v){clearReport62();$('progress62-import-file').value='';}
 if(!v&&($('test').hidden===false||$('progress61').hidden===false||$('backup63').hidden===false)){$('test').hidden=true;$('progress61').hidden=true;$('backup63').hidden=true;$('backup63-file').value='';$('backup63-status').textContent='';$('practice').hidden=false;for(const b of document.querySelectorAll('nav button'))b.classList.toggle('selected',b.dataset.tab==='practice')}
 setControls();
});
splitAudit65=mountSplitAudit65({
 canOpen:()=>isAdmin()&&restored&&!busy&&!recording&&!starting&&!preparing,
 available:backupAvailable63,open:()=>showTab('split65'),cards:()=>[...(saved.bookAuto||[]),...(saved.chapterCards||[])],
 model:()=>asrModel,asrReady:()=>asrReady&&['base','small'].includes(asrModel),start:backupStart63,guard:backupGuard63,finish:backupFinish63,
 archive:archive57,
 recognize:async(local,w,text)=>{
  const samples=await pcm(await (await makeClip(local.blob,w.start,w.end,w.ranges)).arrayBuffer());
  return verify(samples,text);
 }
});
async function commitSplit67(rows,mode){
  const ticket=backupStart63();
  try{
   const old=saved,previous=current()?.id;
   for(const r of rows){const a=await archive57(r);backupGuard63(ticket);if(r.refine68===true)validateWindows68(r,a.seconds)}
   const {next,add}=stageApplication67(old,rows,mode);
   if(!add)return 0;
   for(const r of rows){
    if(old.split67?.[r.id])continue;
    const source=lessons.find(l=>l.id===r.id);
    const kids=source&&children67(source,next.split67[r.id]);
    if(!kids||kids.length!==r.parts.length)throw Error('لا تطابق المرجع الحالي: '+r.id);
   }
   backupGuard63(ticket);
   if(saved!==old)throw Error('تغيرت بيانات التدريب؛ أعد المحاولة.');
   try{localStorage.setItem(KEY,JSON.stringify(next))}catch(e){throw Error('تعذر حفظ التقسيم؛ لم تُعدّل البيانات.')}
   saved=next;rebuildAuto(autoLex);
   if(lessons.length!==pilotLessons.length+(saved.bookAuto||[]).length+(saved.chapterCards||[]).length+(saved.bookLessons||[]).length+splitExtra67(saved))throw Error('أعد فتح التطبيق لتحميل القائمة الجديدة؛ الأصل محفوظ.');
   index=Math.max(0,lessons.findIndex(l=>l.id===previous||l.split67Parent===previous));buildLessonList();render();return add;
  }finally{backupFinish63()}
}
const splitAPI68={available:backupAvailable63,cards:()=>[...(saved.bookAuto||[]),...(saved.chapterCards||[])],applied:id=>!!saved.split67?.[id],ticket:adminTicket,guard:backupGuard63,archive:archive57,commit:commitSplit67};
splitApply67=mountSplitApply67(splitAPI68);
splitRefine68=mountSplitRefine68({...splitAPI68,asrReady:()=>asrReady&&['base','small'].includes(asrModel),start:backupStart63,finish:backupFinish63,recognize:verify});
setControls();init();
if('serviceWorker' in navigator&&window.isSecureContext)navigator.serviceWorker.register('./sw.js',{scope:'./'}).catch(console.warn);

export {bookCallbacks};

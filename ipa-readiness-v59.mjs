// Local, conservative IPA readiness triage. No automatic scoring activation.
// These references still need manual listening and experimental acoustic screening.
import {passesLocalScreen,screenSignature} from './book-review-v13.mjs';
const HOLD_TRACKS=new Set(['B1-K1-009','B1-K2-049','B1-K3-063']);
const norm=s=>String(s||'').normalize('NFC').replace(/[ˈˌ.]/g,'').replace(/:/g,'ː').replace(/ɡ/g,'g');
export const holdTrack59=l=>HOLD_TRACKS.has(l?.trackId);
export function candidate59(l,a,{active=false,invalid=false}={}){
 if(invalid)return {status:'invalid'};
 if(active)return {status:'active'};
 if(!l?.autoCard||l.reviewRevision!==5||l.reviewV13?.mode!=='words')return {status:'manual'};
 if(holdTrack59(l))return {status:'boundary'};
 const ipa=l.reviewV13.trialIPA||l.ipa;
 if(!a||a.status==='unresolved'||!a.n||a.counts?.nonword)return {status:'unresolved',proposal:a?.draft||'',unresolved:(a?.words||[]).filter(w=>['missing','ambiguous','nonword'].includes(w.status)).map(w=>({word:w.word,status:w.status,values:w.values||[]}))};
 if(!ipa)return {status:'draft',proposal:a.draft,reason:'no-engine-target'};
 const parts=ipa.trim().split(/\s+/u);
 if(parts.length!==a.words.length||!a.words.every((w,i)=>w.ipa&&[w.ipa,...(w.values||[])].some(v=>norm(v)===norm(parts[i]))))return {status:'draft',proposal:a.draft,existing:ipa,reason:'target-review'};
 if(!l.hash||!l.trackId||!Number.isFinite(l.start)||!Number.isFinite(l.end)||l.end<=l.start||l.end-l.start>20)return {status:'boundary'};
 return {status:'candidate',ipa,signature:screenSignature(l,ipa),dictionary:a.status==='dictionary'};
}
export function passed59(screen,signature){
 return !!screen&&!screen.error&&screen.signature===signature&&screen.model==='base'&&screen.strictExact===true&&passesLocalScreen(screen);
}
// The initial default is Base; existing explicit choices are preserved, and a
// legacy/current in-flight marker pauses startup without downgrading the choice.
export function recoverModel59(preferred,marker){
 const model=['tiny','base','small'].includes(preferred)?preferred:'base';
 return {model,interrupted:['tiny','base','small'].includes(marker?.model)};
}

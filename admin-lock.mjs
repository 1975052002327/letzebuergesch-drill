// Device-local guard against accidental changes. Not encryption or OS-level access control.
const KEY='letz-drill-admin-v10', LIMIT=5*60*1000, HIDDEN_LIMIT=60*1000;
const ITER=180000, ATTEMPTS=5, WAIT=60000;
const encoder=new TextEncoder();
const hex=b=>Array.from(b,x=>x.toString(16).padStart(2,'0')).join('');
const bytes=s=>Uint8Array.from(s.match(/../g),x=>parseInt(x,16));
const random=n=>hex(globalThis.crypto.getRandomValues(new Uint8Array(n)));
async function digest(secret,salt){
 const key=await crypto.subtle.importKey('raw',encoder.encode(secret),'PBKDF2',false,['deriveBits']);
 return hex(new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:bytes(salt),iterations:ITER},key,256)));
}
function equal(a,b){if(typeof a!=='string'||a.length!==b.length)return false;let d=0;for(let i=0;i<a.length;i++)d|=a.charCodeAt(i)^b.charCodeAt(i);return d===0}
function read(){
 const raw=localStorage.getItem(KEY);if(raw==null)return null;
 const a=JSON.parse(raw);
 if(a?.version!==1||!['pin','recovery'].every(k=>/^[0-9a-f]{32}$/.test(a[k]?.salt)&&/^[0-9a-f]{64}$/.test(a[k]?.hash))||!Number.isInteger(a.failures)||a.failures<0||!Number.isFinite(a.until))throw Error('تعذر قراءة بيانات الحماية. لا تمسح بيانات التطبيق؛ احتفظ بالنسخة الحالية.');
 return a;
}
function write(a){localStorage.setItem(KEY,JSON.stringify(a))}
function validate(pin,again){if(!/^[0-9]{6,12}$/.test(pin))throw Error('اختر رمزًا من 6 إلى 12 رقمًا.');if(pin!==again)throw Error('الرمزان غير متطابقين.')}
const normalize=s=>s.toLowerCase().replace(/[-\s]/g,'');
let open=false,epoch=0,last=0,hiddenAt=0,timer=null,working=false;
const listeners=new Set();
function notify(){for(const f of listeners){try{f(open)}catch(e){console.warn(e)}}}
function schedule(){clearTimeout(timer);if(open){timer=setTimeout(()=>{if(isAdmin())schedule()},Math.max(1,LIMIT-(Date.now()-last)));timer?.unref?.()}}
export function lockAdmin(){clearTimeout(timer);epoch++;if(open){open=false;notify()}}
export function isAdmin(){if(open&&(Date.now()-last>=LIMIT||(hiddenAt&&Date.now()-hiddenAt>=HIDDEN_LIMIT)))lockAdmin();return open}
export function adminTicket(){return isAdmin()?epoch:null}
export function requireAdmin(ticket){if(!isAdmin()||(ticket!==undefined&&ticket!==epoch))throw Error('🔒 افتح وضع الإدارة أولًا.')}
export function onAdminChange(f){listeners.add(f);return()=>listeners.delete(f)}
export function adminConfigured(){return !!read()}
function opened(){open=true;epoch++;last=Date.now();hiddenAt=0;schedule();notify()}
async function exclusive(f){if(working)throw Error('انتظر العملية الحالية.');working=true;try{return await f()}finally{working=false}}
async function credentials(pin){
 const code=random(16),p=random(16),r=random(16);
 return {record:{version:1,pin:{salt:p,hash:await digest(pin,p)},recovery:{salt:r,hash:await digest(code,r)},failures:0,until:0},code:code.match(/.{4}/g).join('-').toUpperCase()};
}
function nearly(a){if(a.until>Date.now())throw Error('محاولات كثيرة. انتظر دقيقة ثم حاول مجددًا.')}
async function check(a,kind,secret){
 nearly(a);const hash=await digest(secret,a[kind].salt);
 if(!equal(hash,a[kind].hash)){
  a.failures++;if(a.failures>=ATTEMPTS){a.failures=0;a.until=Date.now()+WAIT}
  write(a);throw Error('الرمز غير صحيح.');
 }
}
export async function setupAdmin(pin,again){return exclusive(async()=>{
 if(read())throw Error('الحماية معدّة بالفعل.');validate(pin,again);
 const e=epoch,{record,code}=await credentials(pin);if(read()||epoch!==e)throw Error('أُلغي الإعداد؛ أعد المحاولة.');
 write(record);opened();return code;
})}
export async function unlockAdmin(pin){return exclusive(async()=>{
 const a=read();if(!a)throw Error('أنشئ رمز الإدارة أولًا.');const e=epoch;await check(a,'pin',pin);
 if(epoch!==e)throw Error('أُلغي فتح الإدارة.');a.failures=0;a.until=0;write(a);opened();
})}
export async function recoverAdmin(code,pin,again){return exclusive(async()=>{
 const a=read();if(!a)throw Error('لم تُعدّ الحماية بعد.');validate(pin,again);const e=epoch;
 await check(a,'recovery',normalize(code));const v=await credentials(pin);
 if(epoch!==e)throw Error('أُلغي الاسترداد.');write(v.record);opened();return v.code;
})}
export async function replaceAdmin(oldPin,pin,again){return exclusive(async()=>{
 const t=adminTicket();requireAdmin(t);const a=read();validate(pin,again);
 await check(a,'pin',oldPin);const v=await credentials(pin);requireAdmin(t);write(v.record);opened();return v.code;
})}
export function adminActivity(){if(isAdmin()){last=Date.now();schedule()}}
export function adminVisibility(hidden){if(hidden){hiddenAt=Date.now()}else{isAdmin();hiddenAt=0}}
export function mountAdmin(){
 const $=id=>document.getElementById(id);
 if(!$('admin-toggle'))return;
 const panel=$('admin-panel'),error=$('admin-message'),form=$('admin-form'),code=$('admin-recovery-display');
 let mode='unlock',serial=0;
 function clear(){for(const id of ['admin-pin','admin-new','admin-confirm','admin-recovery'])$(id).value='';error.textContent='';code.textContent='';code.hidden=true}
 function renderMode(next){
  mode=next;serial++;clear();
  $('admin-pin-row').hidden=!['unlock','change'].includes(mode);
  $('admin-recovery-row').hidden=mode!=='recover';
  $('admin-new-row').hidden=mode==='unlock';$('admin-confirm-row').hidden=mode==='unlock';
  $('admin-submit').textContent=mode==='unlock'?'فتح الإدارة':mode==='setup'?'إنشاء رمز الإدارة':mode==='recover'?'استرداد الإدارة':'تغيير الرمز';
  $('admin-help').textContent=mode==='setup'?'أنشئ رمزًا خاصًا بك، ثم احتفظ برمز الاسترداد خارج التطبيق.':mode==='recover'?'أدخل رمز الاسترداد الذي حفظته، واختر رمز إدارة جديدًا.':mode==='change'?'سيصدر رمز استرداد جديد؛ احتفظ به.':'أدخل رمز الإدارة لفتح الأدوات المحمية.';
  $('admin-forgot').hidden=mode!=='unlock';form.hidden=false;
 }
 function sync(v){
  document.documentElement?.classList.toggle('admin-unlocked',v);
  $('admin-toggle').textContent=v?'🔓 الإدارة مفتوحة — اقفل':'🔒 الإدارة';
  $('admin-change').hidden=!v;
  if(!v){panel.hidden=true;serial++;clear()}
 }
 sync(false);onAdminChange(sync);
 $('admin-toggle').onclick=()=>{
  if(isAdmin()){lockAdmin();return}
  if(!panel.hidden){panel.hidden=true;serial++;clear();return}
  panel.hidden=false;try{renderMode(adminConfigured()?'unlock':'setup')}catch(e){form.hidden=true;error.textContent=e.message}
 };
 $('admin-close').onclick=()=>{lockAdmin();panel.hidden=true;serial++;clear()};
 $('admin-forgot').onclick=()=>renderMode('recover');
 $('admin-change').onclick=()=>{panel.hidden=false;renderMode('change')};
 form.onsubmit=async e=>{
  e?.preventDefault();if(panel.hidden)return;const s=serial,pin=$('admin-pin').value,newPin=$('admin-new').value,again=$('admin-confirm').value,recovery=$('admin-recovery').value;
  $('admin-submit').disabled=true;error.textContent='';
  try{
   let result;
   if(mode==='setup')result=await setupAdmin(newPin,again);
   else if(mode==='unlock')await unlockAdmin(pin);
   else if(mode==='recover')result=await recoverAdmin(recovery,newPin,again);
   else result=await replaceAdmin(pin,newPin,again);
   if(s!==serial||panel.hidden){lockAdmin();return}
   clear();form.hidden=true;
   if(result){code.hidden=false;code.textContent='احفظ رمز الاسترداد الآن (لا ترسله لأحد): '+result;error.textContent='الإدارة مفتوحة. دوّن الرمز قبل إغلاق هذه اللوحة.'}
   else{panel.hidden=true}
  }catch(e){if(s===serial)error.textContent=e.message}
  finally{$('admin-submit').disabled=false}
 };
 document.addEventListener?.('pointerdown',adminActivity,{passive:true,capture:true});
 document.addEventListener?.('keydown',adminActivity,{capture:true});
 document.addEventListener?.('visibilitychange',()=>adminVisibility(document.hidden));
 window.addEventListener?.('pagehide',lockAdmin);
 window.addEventListener?.('storage',e=>{if(e.key===KEY)lockAdmin()});
}

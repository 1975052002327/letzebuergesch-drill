// Independent app cache. Never delete or modify caches belonging to other apps.
const CACHE='letz-drill-pilot-shell-v22';
const ASSETS=["./", "./index.html", "./style.css", "./app.mjs", "./score-worker.mjs", "./pronunciada.mjs", "./pronunciada-module.mjs", "./pronunciada-module.wasm", "./pronunciada-ipa.bin", "./lessons.json", "./test-report.json", "./manifest.json", "./icon-192.png", "./icon-512.png", "./audio-01.ogg", "./audio-02.ogg", "./audio-03.ogg", "./audio-04.ogg", "./audio-05.ogg", "./audio-06.ogg", "./audio-07.ogg", "./audio-08.ogg", "./audio-09.ogg", "./audio-10.ogg", "./audio-11.ogg", "./audio-12.ogg", "./audio-13.ogg", "./audio-14.ogg", "./audio-15.ogg", "./audio-16.ogg", "./audio-17.ogg", "./audio-18.ogg", "./audio-19.ogg", "./audio-20.ogg", "./audio-21.ogg", "./audio-22.ogg", "./audio-23.ogg", "./audio-24.ogg", "./audio-25.ogg", "./audio-26.ogg", "./audio-27.ogg", "./audio-28.ogg", "./audio-29.ogg", "./audio-30.ogg", "./style.css?v=17.1", "./app.mjs?v=22", "./word-check.mjs","./smart-language.mjs","./chapter2-ipa.mjs","./original-playback.mjs","./playback-lead.mjs", "./record-audio.mjs", "./luxasr-worker.mjs","./luxasr-worker.mjs?v=14","./word-feedback.mjs?v=17", "./luxasr-runtime.mjs", "./ort-wasm-simd-threaded.jsep.mjs", "./ort-wasm-simd-threaded.jsep.wasm", "./asr-test-report.json", "./score-feedback.mjs?v=13", "./score-feedback.mjs", "./pending-audio.mjs?v=04", "./pending-audio.mjs", "./a1-k1.json", "./book-study.mjs", "./book-import.mjs", "./book-target.mjs", "./pdf.min.mjs", "./pdf.worker.min.mjs","./book-archive.mjs","./chapter2-import.mjs","./chapter3-import.mjs","./chapter3-catalog.mjs","./chapter4-import.mjs","./chapter4-catalog.mjs","./chapter5-import.mjs","./chapter5-catalog.mjs","./chapter6-import.mjs","./chapter6-catalog.mjs","./reviews-import.mjs","./reviews-catalog.mjs","./book-auto-core.mjs","./book-auto-ui.mjs","./book-language.mjs","./book-lexicon.json","./book-review-import.mjs","./book-clip.mjs","./book-phones.mjs","./book-review-v09.mjs","./admin-lock.mjs","./book-review-v11.mjs","./book-review-v13.mjs","./book-study.mjs?v=13","./book-auto-ui.mjs?v=13","./book-review-import.mjs?v=13","./book-clip.mjs?v=13","./book-clip.mjs?v=17.1"];
// Reuse unchanged V0.16 shell assets and fill the new cache sequentially instead of
// fetching all large WASM/script/audio assets in parallel. Model caches are separate.
const CHANGED=new Set(['./reviews-import.mjs','./reviews-catalog.mjs','./chapter6-import.mjs','./chapter6-catalog.mjs','./chapter5-import.mjs','./chapter5-catalog.mjs','./chapter4-import.mjs','./chapter4-catalog.mjs','./book-archive.mjs','./chapter3-import.mjs','./chapter3-catalog.mjs','./','./index.html','./style.css','./style.css?v=17.1','./app.mjs','./app.mjs?v=22','./word-feedback.mjs?v=17','./smart-language.mjs','./chapter2-ipa.mjs','./original-playback.mjs','./playback-lead.mjs','./book-clip.mjs','./book-clip.mjs?v=13','./book-clip.mjs?v=17.1']);
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE),old=(await caches.has('letz-drill-pilot-shell-v21'))?await caches.open('letz-drill-pilot-shell-v21'):(await caches.has('letz-drill-pilot-shell-v20'))?await caches.open('letz-drill-pilot-shell-v20'):(await caches.has('letz-drill-pilot-shell-v19'))?await caches.open('letz-drill-pilot-shell-v19'):(await caches.has('letz-drill-pilot-shell-v18'))?await caches.open('letz-drill-pilot-shell-v18'):(await caches.has('letz-drill-pilot-shell-v172'))?await caches.open('letz-drill-pilot-shell-v172'):(await caches.has('letz-drill-pilot-shell-v171'))?await caches.open('letz-drill-pilot-shell-v171'):(await caches.has('letz-drill-pilot-shell-v17'))?await caches.open('letz-drill-pilot-shell-v17'):(await caches.has('letz-drill-pilot-shell-v16-k2'))?await caches.open('letz-drill-pilot-shell-v16-k2'):null;
 for(const asset of ASSETS){
  const u=new URL(asset,self.registration.scope).href;
  const previous=!CHANGED.has(asset)&&old?await old.match(u):null;
  const response=previous||await fetch(new Request(u,{cache:'reload'}));
  if(!response.ok)throw Error('Cannot cache '+asset);
  await cache.put(u,response);
 }
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{await caches.delete('letz-drill-pilot-shell-v01');await caches.delete('letz-drill-pilot-shell-v02');await caches.delete('letz-drill-pilot-shell-v03');await caches.delete('letz-drill-pilot-shell-v04');await caches.delete('letz-drill-pilot-shell-v05');await caches.delete('letz-drill-pilot-shell-v06');await caches.delete('letz-drill-pilot-shell-v07');await caches.delete('letz-drill-pilot-shell-v08');await caches.delete('letz-drill-pilot-shell-v09');await caches.delete('letz-drill-pilot-shell-v10');for(const name of ['letz-drill-pilot-shell-v16-k2','letz-drill-pilot-shell-v17','letz-drill-pilot-shell-v171','letz-drill-pilot-shell-v172'])await caches.delete(name);await caches.delete('letz-drill-pilot-shell-v18');await caches.delete('letz-drill-pilot-shell-v19');await caches.delete('letz-drill-pilot-shell-v20');await caches.delete('letz-drill-pilot-shell-v21');await self.clients.claim()})()));
self.addEventListener('fetch',event=>{
  const u=new URL(event.request.url),scope=new URL(self.registration.scope);
  if(event.request.method!=='GET'||u.origin!==scope.origin||!u.href.startsWith(scope.href))return;
  event.respondWith(caches.open(CACHE).then(async cache=>{
    if(event.request.mode==='navigate'){
      try{return await fetch(event.request)}catch{return await cache.match('./index.html')||Response.error()}
    }
    const hit=await cache.match(event.request);
    return hit||fetch(event.request);
  }));
});

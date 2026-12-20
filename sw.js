// Independent app cache. Never delete or modify caches belonging to other apps.
const CACHE='letz-drill-pilot-shell-v03';
const ASSETS=["./", "./index.html", "./style.css", "./app.mjs", "./score-worker.mjs", "./pronunciada.mjs", "./pronunciada-module.mjs", "./pronunciada-module.wasm", "./pronunciada-ipa.bin", "./lessons.json", "./test-report.json", "./manifest.json", "./icon-192.png", "./icon-512.png", "./audio-01.ogg", "./audio-02.ogg", "./audio-03.ogg", "./audio-04.ogg", "./audio-05.ogg", "./audio-06.ogg", "./audio-07.ogg", "./audio-08.ogg", "./audio-09.ogg", "./audio-10.ogg", "./audio-11.ogg", "./audio-12.ogg", "./audio-13.ogg", "./audio-14.ogg", "./audio-15.ogg", "./audio-16.ogg", "./audio-17.ogg", "./audio-18.ogg", "./audio-19.ogg", "./audio-20.ogg", "./audio-21.ogg", "./audio-22.ogg", "./audio-23.ogg", "./audio-24.ogg", "./audio-25.ogg", "./audio-26.ogg", "./audio-27.ogg", "./audio-28.ogg", "./audio-29.ogg", "./audio-30.ogg", "./style.css?v=03", "./app.mjs?v=03", "./word-check.mjs", "./record-audio.mjs", "./luxasr-worker.mjs", "./luxasr-runtime.mjs", "./ort-wasm-simd-threaded.jsep.mjs", "./ort-wasm-simd-threaded.jsep.wasm", "./asr-test-report.json", "./score-feedback.mjs?v=03", "./score-feedback.mjs"];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil((async()=>{await caches.delete('letz-drill-pilot-shell-v01');await caches.delete('letz-drill-pilot-shell-v02');await self.clients.claim()})()));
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

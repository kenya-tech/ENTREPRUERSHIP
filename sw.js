// Network first, so students always get the newest notes; the saved copy is used when offline.
const CACHE="finsphere-v3";
const FILES=["./","index.html","style.css","realestate.js","intl-notes.js","internationalfinance.js","app.js","effects.js","highlight.js","notebook.js","topicpdf.js","pwa.js","social.js","lib/pdf-lib.min.js","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("finsphere-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{
 const url=new URL(e.request.url);
 if(e.request.method!=="GET"||url.origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(res=>{
  if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));}
  return res;
 }).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||(e.request.mode==="navigate"?caches.match("index.html"):Response.error()))));
});

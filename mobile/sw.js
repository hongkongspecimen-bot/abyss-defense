const CACHE='abyss-mobile-ffcdc6c0-fix1';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
 if(u.pathname.includes('/parts/')||u.pathname.endsWith('.png')||u.pathname.endsWith('.webmanifest')){
  e.respondWith(caches.open(CACHE).then(async c=>{const hit=await c.match(e.request);
   if(hit)return hit;const r=await fetch(e.request);if(r.ok)c.put(e.request,r.clone());return r}))}
 else{e.respondWith(fetch(e.request).then(r=>{const cl=r.clone();
   caches.open(CACHE).then(c=>c.put(e.request,cl));return r}).catch(()=>caches.match(e.request)))}});

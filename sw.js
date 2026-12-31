const N='velo-v1';
self.addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(['./','manifest.json','icon-192.png']))));
self.addEventListener('fetch',e=>{if(new URL(e.request.url).origin===location.origin)e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))});

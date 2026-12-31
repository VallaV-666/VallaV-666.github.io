const N='velo-v2',MAPA='velo-mapa';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(N).then(c=>c.addAll(['./','manifest.json','icon-192.png'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
async function guardar(nome,req,r){if(r.ok||r.type==='opaque')await (await caches.open(nome)).put(req,r.clone());return r}
self.addEventListener('fetch',e=>{
  const req=e.request,u=new URL(req.url),mapa=u.host==='tiles.openfreemap.org',lib=u.host==='cdn.jsdelivr.net';
  if(req.method!=='GET'||!(mapa||lib||u.origin===location.origin))return;
  const nome=mapa||lib?MAPA:N,rede=()=>fetch(req).then(r=>guardar(nome,req,r));
  if(lib||(mapa&&/\.(pbf|png)$/.test(u.pathname)))e.respondWith(caches.match(req).then(c=>c||rede()));
  else e.respondWith(rede().catch(()=>caches.match(req)));
});

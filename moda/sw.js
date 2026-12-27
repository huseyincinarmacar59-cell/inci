/* Gezgin Moda: çevrimdışı açılış ve hızlı yükleme */
const C='gezgin-moda-v10';
const STATIC=['./','index.html','manifest.json','icon-192.png','icon-512.png','icon-maskable-512.png','icon-180.png','gizlilik.html','kosullar.html','yazi/gm-latin.woff2','yazi/gm-latin-ext.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(STATIC)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin!==location.origin)return;                       /* Firebase vb. dokunma */
 const page=r.mode==='navigate'||u.pathname.endsWith('.html')||u.pathname.endsWith('/');
 if(page){/* önce ağ: güncellemeler hemen gelsin; ağ yoksa kayıttan aç */
  e.respondWith(fetch(r,{cache:'no-store'}).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));return}
 e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res})))});

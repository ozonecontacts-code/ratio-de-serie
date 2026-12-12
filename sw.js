const CACHE = 'ratio-de-serie-v27';
const HOME = new URL('./index.html', self.registration.scope).href;
self.addEventListener('install', e => e.waitUntil((async()=>{const c=await caches.open(CACHE); await c.add(new Request(HOME,{cache:'reload'})); await self.skipWaiting();})()));
self.addEventListener('activate', e => e.waitUntil((async()=>{for(const k of await caches.keys()) if(k.startsWith('ratio-de-serie-')&&k!==CACHE) await caches.delete(k); await self.clients.claim();})()));
self.addEventListener('fetch', e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return; e.respondWith((async()=>{const c=await caches.open(CACHE);try{const r=await fetch(e.request,{cache:'no-cache'});if(r.ok){await c.put(e.request,r.clone());if(e.request.mode==='navigate')await c.put(HOME,r.clone());}return r;}catch(err){return (await c.match(e.request))||(e.request.mode==='navigate'?await c.match(HOME):undefined)||Response.error();}})());});

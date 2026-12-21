const CACHE='dandan-pocket-v1';
const ASSETS=['./index.html','./pocket-poker.html','./pocket-territory.html'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(ASSETS.map(a=>new Request(new URL(a,self.registration.scope),{cache:'reload'})));await self.skipWaiting();})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('dandan-pocket-')&&k!==CACHE)await caches.delete(k);await self.clients.claim();})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),scope=new URL(self.registration.scope);if(e.request.method!=='GET'||u.origin!==scope.origin)return;let asset=ASSETS.find(a=>new URL(a,scope).pathname===u.pathname);if(e.request.mode==='navigate'&&u.pathname===scope.pathname)asset='./index.html';if(!asset)return;e.respondWith((async()=>{const c=await caches.open(CACHE);return await c.match(new URL(asset,scope))||await fetch(e.request);})());});

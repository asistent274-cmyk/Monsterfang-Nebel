const C='nebelsaga-v1';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
const EXT=['https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'];
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(C);await c.addAll(FILES);for(const u of EXT){try{await c.put(u,await fetch(new Request(u,{mode:'no-cors'})))}catch(x){}}self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==C)await caches.delete(k);await self.clients.claim()})())});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const same=new URL(r.url).origin===location.origin;
 e.respondWith((async()=>{const c=await caches.open(C);
  if(same){try{const n=await fetch(r);c.put(r,n.clone());return n}catch(x){return (await c.match(r))||(await c.match('./index.html'))}}
  const h=await c.match(r);if(h)return h;try{const n=await fetch(r);c.put(r,n.clone());return n}catch(x){return Response.error()}})())});

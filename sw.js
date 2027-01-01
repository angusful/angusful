const CACHE='collection-img-v1';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url);
  const m=url.pathname.match(/\/img\/(\d{3})\.webp$/);
  if(!m) return;
  e.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    const hit=await cache.match(e.request);
    if(hit) return hit;
    const r=await fetch('img/'+m[1]+'.txt');
    const b64=(await r.text()).trim();
    const bin=atob(b64); const bytes=new Uint8Array(bin.length);
    for(let i=0;i<bin.length;i++) bytes[i]=bin.charCodeAt(i);
    const resp=new Response(bytes,{headers:{'Content-Type':'image/webp'}});
    cache.put(e.request,resp.clone());
    return resp;
  })());
});

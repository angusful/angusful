// 照片改由頁面 JS 直接載入，舊 Service Worker 自行註銷並清快取
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys.map(k=>caches.delete(k)));
  await self.registration.unregister();
  const cs=await clients.matchAll({type:'window'});
  cs.forEach(c=>c.navigate(c.url));
})()));

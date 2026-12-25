self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.mode==='navigate')e.respondWith(fetch(e.request).catch(()=>new Response('<meta charset="utf-8"><h3>ইন্টারনেট সংযোগ নেই</h3>',{headers:{'Content-Type':'text/html;charset=utf-8'}})))});

const C="mufakkirati-v3";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png"])).catch(()=>{}));});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!=="GET"||u.origin!==location.origin)return;
 if(u.pathname.includes("/mushaf/")){e.respondWith(caches.open(C).then(c=>c.match(r).then(m=>m||fetch(r).then(n=>{if(n.ok)c.put(r,n.clone());return n;}))));return;}
 e.respondWith(fetch(r).then(n=>{if(n.ok){const cl=n.clone();caches.open(C).then(c=>c.put(r,cl));}return n;}).catch(()=>caches.match(r).then(m=>m||caches.match("./index.html"))));});

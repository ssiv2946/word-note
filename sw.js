const V='note-86fef5f3',CORE=['./','pdf.min.js','pdf.worker.min.js','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('note-')&&x!==V&&x!=='note-font'&&x!=='note-audio').map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
if(r.mode==='navigate')return e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(V).then(c=>c.put('./',y))}return x}).catch(()=>caches.match('./')));
if(u.hostname.endsWith('fonts.googleapis.com')||u.hostname.endsWith('fonts.gstatic.com'))return e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>{const y=x.clone();caches.open('note-font').then(c=>c.put(r,y));return x})));
if(u.origin===location.origin&&u.pathname.includes('/a/'))return e.respondWith(caches.match(u.pathname).then(m=>m||fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open('note-audio').then(c=>c.put(u.pathname,y))}return x})));
if(u.origin===location.origin)e.respondWith(caches.match(r).then(m=>m||fetch(r)))});

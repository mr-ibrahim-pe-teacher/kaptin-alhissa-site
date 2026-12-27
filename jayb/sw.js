/* «جيب الكابتن» بلا إنترنت: الشبكة أولًا، والنسخة المحفوظة عند انقطاعها. لا يحفظ إلا ملفات الموقع نفسه، ولا يلمس /api */
const N='jayb-1',ok=u=>u.origin===location.origin&&!u.pathname.startsWith('/api/')&&!u.pathname.startsWith('/_vercel/');
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.add('./')).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('message',e=>e.waitUntil(caches.open(N).then(c=>Promise.all(e.data.filter(u=>ok(new URL(u))).map(u=>c.add(u).catch(()=>{}))))));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!ok(u))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:e.request.mode==='navigate'}).then(r=>r||Response.error())))});

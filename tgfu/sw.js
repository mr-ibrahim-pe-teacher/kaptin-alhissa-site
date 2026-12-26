// يحفظ اللوح على الجهاز ليعمل بلا إنترنت، ويحدّثه عند توفر نسخة جديدة
const V='lawha-93341286e4',FILES=['./','manifest.webmanifest','../sowar/icon-192.png','../sowar/logo-45.png'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('lawha-')&&n!==V).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin||new URL(r.url).pathname.slice(new URL(registration.scope).pathname.length).includes('/'))return;const page=r.mode==='navigate'&&!r.url.includes('lawha_taktikiya');e.respondWith(caches.match(page?'./':r,{ignoreSearch:true}).then(h=>h||fetch(r)))});

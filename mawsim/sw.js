// يحفظ اللوح على الجهاز ليعمل بلا إنترنت، ويحدّثه عند توفر نسخة جديدة. بيانات المواسم في localStorage ولا تمسّها التحديثات
const V='mawsim-bd021ab4e5',FILES=['./','manifest.webmanifest','../sowar/icon-192.png','../sowar/logo-45.png'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('mawsim-')&&n!==V).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin||r.url.includes('lawh_almawsim'))return;if(r.url.includes('tahmeel')){e.respondWith(fetch(r).catch(()=>caches.match('./')));return}e.respondWith(caches.open(V).then(c=>c.match(r.mode==='navigate'?'./':r,{ignoreSearch:true})).then(h=>h||fetch(r)))});

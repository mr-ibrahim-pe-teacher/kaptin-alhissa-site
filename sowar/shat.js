/* «اسأل الكابتن» شات عائم في كل صفحة: صورة المعلم، ثم نافذة محادثة. تبقى المحادثة عند الانتقال بين الصفحات، وتُمحى بإغلاق المتصفح */
{const D=document,R=D.documentElement,IMG=D.currentScript.dataset.img,SS={g(k){try{return sessionStorage.getItem(k)}catch(e){}},s(k,v){try{v==null?sessionStorage.removeItem(k):sessionStorage.setItem(k,v)}catch(e){}}},
AR=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]),el=(t,c,x)=>{const e=D.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e},
me=()=>{try{const m=JSON.parse(localStorage.getItem('kh.me'));return m&&m.t&&R.classList.contains('mem')?m:null}catch(e){}};
/* عند انتهاء الحد تُقفل الأداة حتى تُفتح وحدها: u حد المعلم، s حد الموقع، o نفاد الرصيد (طلب الكابتن ٣٠ ديسمبر) */
const LK={g(){try{const x=JSON.parse(localStorage.getItem('kh.lk'));return x&&x.u>Date.now()&&(x.k!=='u'||x.e===(me()||{}).e)?x:null}catch(e){}},s(k){const n=Date.now(),D=864e5,G=108e5;try{localStorage.setItem('kh.lk',JSON.stringify({k,e:(me()||{}).e,u:k==='o'?n+36e5:Math.ceil((n+G)/D)*D-G}))}catch(e){}},t:{u:'انتهت أسئلتك اليوم. يفتح الكابتن غدًا.',s:'اكتملت أسئلة الموقع اليوم. يفتح الكابتن غدًا.',o:'الكابتن مغلق الآن. يعود قريبًا.'}},qufl=()=>{const k=LK.g();P.querySelector('form').hidden=!!k;const x=P.querySelector('.lkd');x.hidden=!k;if(k)x.textContent=LK.t[k.k]};window.KHLK=()=>LK.g();
let H=[];try{H=JSON.parse(SS.g('kh.sh'))||[]}catch(e){}
let P,L,Q,B,busy=false;
const F=el('button','fab np');F.type='button';F.setAttribute('aria-label','اسأل الكابتن: افتح المحادثة');F.setAttribute('aria-expanded','false');F.innerHTML='<img src="'+IMG+'" width="68" height="68" alt=""><i></i><span>اسأل الكابتن</span>';D.body.append(F);
/* نص الإجابة إلى عناصر، بلا innerHTML */
const inl=(n,s)=>{let i=0;for(const m of s.matchAll(/\*\*(.+?)\*\*|\[([^\]]+)\]\((\/[a-z0-9\/-]+\/)\)/g)){n.append(s.slice(i,m.index));const x=el(m[1]?'b':'a','',m[1]||m[2]);if(m[3])x.href=m[3];n.append(x);i=m.index+m[0].length}n.append(s.slice(i))},
say=(who,a)=>{const d=el('div','bb '+who);let u;for(const l of a.split('\n').map(x=>x.trim()).filter(Boolean)){const r=who==='kp'&&/^(?:([-•])|([0-9٠-٩]+)[.)])\s+(.*)/.exec(l),k=r?r[1]?'UL':'OL':'';if(r){if(u?.tagName!==k){u=D.createElement(k);d.append(u)}const li=el('li');inl(li,r[3]);u.append(li)}else{u=null;const p=el('p');who==='kp'?inl(p,l.replace(/^#+\s*/,'')):p.textContent=l;d.append(p)}}
const w=el('div','rw '+who);if(who==='kp'){const i=el('img');i.src=IMG;i.alt='';i.width=i.height=34;w.append(i)}w.append(d);L.append(w);return w},
end=w=>{L.scrollTop=w&&w.offsetHeight>L.clientHeight*.7?w.offsetTop-12:L.scrollHeight},
join=()=>{const w=say('kp','سجّل مرة واحدة لأجيبك. التسجيل مجاني، وسؤالك محفوظ حتى تعود.'),a=el('a','cta','سجّل الآن');a.href='/tasjil/?r='+encodeURIComponent(location.pathname);w.lastChild.append(a);end()};
async function send(q){q=q.trim();if(busy||q.length<4)return;if(LK.g())return qufl();const m=me();say('mm',q);Q.value='';if(!m){SS.s('kh.q',q);return join()}
busy=B.disabled=true;const t=say('kp','…');t.classList.add('ty');t.setAttribute('aria-label','الكابتن يكتب');end();const last=H[H.length-1];let msg,code='';
try{const r=await fetch('/api/musaid/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({e:m.e,t:m.t,q,pq:last?.[0],pa:last?.[1]})});if(!r.ok){if(r.status===502)code=(await r.json().catch(()=>({}))).c||'';throw r.status}const d=await r.json();t.remove();const w=say('kp',d.a);H=[...H,[q,d.a]].slice(-8);SS.s('kh.sh',JSON.stringify(H));
P.querySelector('.lf').textContent=d.left?'بقي لك اليوم'+(d.left>2?' '+AR(d.left)+' أسئلة':d.left===2?' سؤالان':' سؤال واحد'):'انتهت أسئلة اليوم. نلتقي غدًا.';if(!d.left)LK.s('u');end(w)}
catch(s){t.remove();if(s===401){SS.s('kh.q',q);join()}else{msg=s===429?'انتهت أسئلة اليوم، وهي خمسة. نلتقي غدًا.':s===402?'اكتملت أسئلة الموقع اليوم. أعود غدًا.':s===503?'لست متاحًا الآن. أعود قريبًا.':'لم تصل الإجابة، ولم يُحسب السؤال. أعد المحاولة.'+(code?' (الرمز: '+code+')':'');say('kp',msg);if(s===429||s===402||s===503)LK.s(s===429?'u':s===402?'s':'o');else Q.value=q;end()}}
busy=B.disabled=false;qufl()}
function make(){P=el('section','cht np');P.hidden=true;P.setAttribute('role','dialog');P.setAttribute('aria-label','محادثة اسأل الكابتن');P.innerHTML='<header><img src="'+IMG+'" width="48" height="48" alt=""><div><b>اسأل الكابتن</b><small class="lf">مساعد ذكي لحصتك</small></div><button type="button" class="x" aria-label="أغلق المحادثة">✕</button></header><div class="lg" role="log" aria-live="polite"></div><form><textarea rows="1" maxlength="500" aria-label="سؤالك" placeholder="اكتب سؤالك…"></textarea><button aria-label="أرسل"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M21 3 3 11l7 3 3 7z" fill="currentColor"/></svg></button></form><p class="lkd" role="status" hidden></p><p class="nt">الإجابة من ذكاء اصطناعي، وقد تخطئ، فراجعها قبل التطبيق. لا تكتب اسم أي طالب. يصل النص إلى خدمة Claude بلا اسمك ولا بريدك.</p>';
D.body.append(P);L=P.querySelector('.lg');Q=P.querySelector('textarea');B=P.querySelector('form button');
say('kp','أهلًا بك! أنا الكابتن. ماذا تحتاج لحصتك اليوم؟');
if(!H.length){const c=el('div','ch');for(const x of['لعبة تمرير لـ ٣٠ طالبًا في مساحة صغيرة','إحماء ممتع بلا أدوات للصف الثالث','طالب يرفض المشاركة، ماذا أفعل؟']){const b=el('button','',x);b.type='button';b.onclick=()=>{c.remove();send(x)};c.append(b)}L.append(c)}
for(const[q,a]of H){say('mm',q);say('kp',a)}
P.querySelector('.x').onclick=()=>open(false);P.onkeydown=e=>{if(e.key==='Escape')open(false)};
P.querySelector('form').onsubmit=e=>{e.preventDefault();send(Q.value)};Q.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();send(Q.value)}}}
function open(on,focus=true){if(!P)make();P.hidden=!on;R.classList.toggle('cho',on);F.setAttribute('aria-expanded',on);SS.s('kh.so',on?'1':null);if(on){qufl();end();if(focus&&!LK.g()&&matchMedia('(min-width:821px)').matches)Q.focus()}else F.focus({preventScroll:true})}
F.onclick=()=>open(true);
/* كل رابط لـ«اسأل الكابتن» في الموقع يفتح المحادثة في مكانها */
addEventListener('click',e=>{const a=e.target.closest('a[href]');if(a&&a.origin===location.origin&&a.pathname==='/musaid/'&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){e.preventDefault();open(true)}});
const q=SS.g('kh.q');if(q&&me()){SS.s('kh.q');open(true,false);Q.value=q}else if(SS.g('kh.so')&&innerWidth>820)open(true,false)}

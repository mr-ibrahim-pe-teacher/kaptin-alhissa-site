/* اختبارات اللياقة: اختيار المرحلة والعنصر، وأربعة عدّادات، و«كم تحسّنت؟»، والطباعة. لا يُحفظ أي رقم */
(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],AR=n=>String(n).replace('.','٫').replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const has=(e,m)=>e.dataset.s.split(' ').includes(m);let cur=new URLSearchParams(location.search).get('t'),S,stop=()=>{},lock,was;
const beep=(f=880,t=.18)=>KHS.tone(f,t);
const awake=on=>{on?navigator.wakeLock?.request('screen').then(l=>lock=l).catch(()=>{}):(lock?.release(),lock=null)};
const show=(k,go)=>{stop();cur=k;$$('#lg .k').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===k));$$('.lt').forEach(a=>{a.hidden=a.id!==k;$$('.lnote',a).forEach(n=>n.hidden=n.dataset.n!==S.m)});if(go)$('#'+k).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};
/* بيب تيست: الخطة كلها تُحسب أولًا، فكل صفارة في وقتها من ساعة الجهاز. صفارة للشوط، وثلاث للمستوى الجديد، ثم يُنطق رقمه */
let PL=[],BD=20,BS='mutamad';
const bip=(s=BS,d=BD)=>{stop();BS=s;BD=+d;PL=KHS.plan(BS,BD);for(const[i,v]of[['#bs',BS],['#bd',String(BD)]])$$(i+' button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v));let t=0;$('#bl').innerHTML=PL.map(x=>`<tr data-l="${x.l}"><th>${AR(x.l)}</th><td>${AR(x.v)}</td><td>${AR(x.s.toFixed(1))}</td><td>${AR(x.n)}</td><td>${AR(t+=x.n)}</td></tr>`).join('')};
$$('#bs button').forEach(b=>b.onclick=()=>bip(b.dataset.v));$$('#bd button').forEach(b=>b.onclick=()=>bip(BS,b.dataset.v));$('#bt').onclick=()=>{KHS.whistle();setTimeout(()=>KHS.say('المستوى 1'),900)};
window.KHLINK=()=>$('link[rel=canonical]').href+'?t='+cur;
const shuttle=(N,E,done)=>{const Q=[];let t=0,i=0,last=9;for(const x of PL)for(let n=1;n<=x.n;n++)Q.push({t:t+=x.s*1000,l:x.l,n,of:x.n});
 const lv=l=>{$$('#bl tr').forEach(r=>r.classList.toggle('on',+r.dataset.l===l));setTimeout(()=>KHS.say('المستوى '+l),l>1?1000:900)},put=()=>{const q=Q[i];N.textContent=AR(i);E.textContent=q?`المستوى ${AR(q.l)} (${AR(q.n)} من ${AR(q.of)})`:'اكتمل الاختبار'};
 E.textContent='استعداد';N.textContent=AR(5);
 return{tick:ms=>{const c=ms-5000;if(c<0){const n=Math.ceil(-c/1000);if(n!==last){last=n;N.textContent=AR(n);KHS.tone(700,.1,.5)}return}
  if(last){last=0;KHS.whistle();lv(1);put()}
  const l0=Q[i].l,i0=i;while(Q[i]&&c>=Q[i].t)i++;if(i===i0)return;if(!Q[i]){KHS.whistle(1.2);put();return done()}if(Q[i].l>l0){KHS.beeps(3);lv(Q[i].l)}else KHS.beeps(1);put()},
  stop:()=>{$$('#bl tr').forEach(r=>r.classList.remove('on'));if(!last&&Q[i])E.textContent=`توقف عند المستوى ${AR(Q[i].l)}، والمسافة ${AR(i*BD)} مترًا`}}};
const stage=s=>{S=s;if(was!==s.m){was=s.m;bip({tufula:'tamhidi',ibtidai:'mutadarrij'}[s.m]||'mutamad')}const B=$$('#lg .k');B.forEach(b=>b.hidden=!has(b,S.m));const f=B.find(b=>b.dataset.v===cur&&!b.hidden)||B.find(b=>!b.hidden);show(f.dataset.v)};
/* رمز المحطة يفتح اختبارها، والمرحلة تتبعه إن كان لا يناسب المحفوظة */
const q=cur&&$(`#lg [data-v="${CSS.escape(cur)}"]`);S=IKH($('#lq'),'kh.liyaqa',stage);if(q&&!has(q,S.m)){$(`[data-g=m] [data-v="${q.dataset.s.split(' ')[0]}"]`).click();show(cur=q.dataset.v)}
$$('#lg .k').forEach(b=>b.onclick=()=>show(b.dataset.v,true));
/* العدّادات: كلها من ساعة الجهاز فلا تتأخر */
for(const c of $$('.lc')){const T=c.dataset.c,N=$('strong',c),E=$('em',c),B=$('button',c),zero=N.textContent;let run=0,id=0,best=[],sh;
 const end=()=>{if(!run)return;run=0;sh?.stop();sh=null;clearInterval(id);awake(0);B.textContent='مرة أخرى'};
 B.onclick=()=>{if(run){if(T==='sw'){const v=(performance.now()-run)/1000;N.textContent=AR(v.toFixed(1));best=[...best,v.toFixed(1)].slice(-4);E.textContent='محاولاتك: '+best.map(AR).join('، ')}beep(660);return end()}
  stop();stop=()=>{end();N.textContent=zero;E.textContent='';B.textContent='ابدأ';best=[]};const z=run=performance.now();B.textContent='إيقاف';awake(1);let last=-1;if(T==='bip')sh=shuttle(N,E,end);else beep(990,.35);
  if(T==='cd'||T==='cad')E.textContent='';
  id=setInterval(()=>{const t=performance.now()-z;
   if(sh)sh.tick(t);else if(T==='sw')N.textContent=AR((t/1000).toFixed(1));
   else if(T==='cd'){const n=Math.max(0,Math.ceil(30-t/1000));if(n!==last){last=n;N.textContent=AR(n);if(n&&n<4)beep(660)}if(!n){beep(990,.6);end()}}
   else if(T==='cad'){const n=Math.floor(t/3000);if(n!==last){if(last>=0)beep();last=n;N.textContent=AR(n);if(n===75)end()}}
  },T==='sw'?100:25)}}
const num=s=>{s=s.trim().replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[٫,،]/,'.');return/^\d+(\.\d+)?$/.test(s)?+s:null};
$$('.lqk').forEach(f=>{const [a,b]=$$('input',f),p=$('p',f),t0=p.textContent;f.onsubmit=e=>e.preventDefault();f.oninput=()=>{const x=num(a.value),y=num(b.value);f.classList.remove('up');if(x===null||y===null)return p.textContent=t0;const d=Math.round((y-x)*f.dataset.d*10)/10;f.classList.toggle('up',d>0);p.textContent=d>0?`تحسّن بمقدار ${AR(d)} ${f.dataset.u}. أحسنت!`:d===0?'الرقم نفسه. ثبات جيد، والمحاولة القادمة بعد أسبوعين.':'اليوم أقل من السابق، وهذا طبيعي. محاولة أخرى في يوم آخر قد تكون أفضل.'}});
/* الطباعة: تظهر المحطات أو البطاقة وحدها، ثم تعود الصفحة كما كانت */
const print=(cls,on)=>{stop();document.body.classList.add(cls);on();addEventListener('afterprint',()=>{document.body.classList.remove(cls);$('#card').hidden=true;show(cur)},{once:true});window.print()};
$('#pday').onclick=()=>print('pday',()=>$$('.lt').forEach(a=>{a.hidden=!LDAY[S.m].includes(a.id)}));
$('#pcard').onclick=()=>print('pcard',()=>{$('#card').hidden=false;$$('.lt').forEach(a=>a.hidden=true);$$('#card tr[data-s]').forEach(r=>r.hidden=!has(r,S.m))})})();

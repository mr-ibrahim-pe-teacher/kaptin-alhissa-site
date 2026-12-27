/* اختبارات اللياقة: اختيار المرحلة والعنصر، وأربعة عدّادات، و«كم تحسّنت؟»، والطباعة. لا يُحفظ أي رقم */
(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],AR=n=>String(n).replace('.','٫').replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const has=(e,m)=>e.dataset.s.split(' ').includes(m);let cur=new URLSearchParams(location.search).get('t'),S,stop=()=>{},ac,lock;
const beep=(f=880,t=.18)=>{try{ac??=new(window.AudioContext||webkitAudioContext)();ac.resume();const o=ac.createOscillator(),g=ac.createGain();o.type='square';o.frequency.value=f;g.gain.setValueAtTime(.2,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+t);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+t)}catch(e){}};
const awake=on=>{on?navigator.wakeLock?.request('screen').then(l=>lock=l).catch(()=>{}):(lock?.release(),lock=null)};
const show=(k,go)=>{stop();cur=k;$$('#lg .k').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===k));$$('.lt').forEach(a=>{a.hidden=a.id!==k;$$('.lnote',a).forEach(n=>n.hidden=n.dataset.n!==S.m)});if(go)$('#'+k).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};
const stage=s=>{S=s;const B=$$('#lg .k');B.forEach(b=>b.hidden=!has(b,S.m));const f=B.find(b=>b.dataset.v===cur&&!b.hidden)||B.find(b=>!b.hidden);show(f.dataset.v)};
/* رمز المحطة يفتح اختبارها، والمرحلة تتبعه إن كان لا يناسب المحفوظة */
const q=cur&&$(`#lg [data-v="${CSS.escape(cur)}"]`);S=IKH($('#lq'),'kh.liyaqa',stage);if(q&&!has(q,S.m)){$(`[data-g=m] [data-v="${q.dataset.s.split(' ')[0]}"]`).click();show(cur=q.dataset.v)}
$$('#lg .k').forEach(b=>b.onclick=()=>show(b.dataset.v,true));
/* العدّادات: كلها من ساعة الجهاز فلا تتأخر */
for(const c of $$('.lc')){const T=c.dataset.c,N=$('strong',c),E=$('em',c),B=$('button',c),zero=N.textContent;let run=0,id=0,best=[];
 const end=()=>{if(!run)return;run=0;clearInterval(id);awake(0);B.textContent='مرة أخرى'};
 B.onclick=()=>{if(run){if(T==='sw'){const v=(performance.now()-run)/1000;N.textContent=AR(v.toFixed(1));best=[...best,v.toFixed(1)].slice(-4);E.textContent='محاولاتك: '+best.map(AR).join('، ')}beep(660);return end()}
  stop();stop=()=>{end();N.textContent=zero;E.textContent='';B.textContent='ابدأ';best=[]};const z=run=performance.now();B.textContent='إيقاف';awake(1);beep(990,.35);let last=-1,sp=S.m==='tufula'?6.5:8.5,lv=1,lap=0,inl=0,next=72e3/sp;
  if(T==='bip'){N.textContent=AR(1);E.textContent='المستوى '+AR(1)}else if(T!=='sw')E.textContent='';
  id=setInterval(()=>{const t=performance.now()-z;
   if(T==='sw')N.textContent=AR((t/1000).toFixed(1));
   else if(T==='cd'){const n=Math.max(0,Math.ceil(30-t/1000));if(n!==last){last=n;N.textContent=AR(n);if(n&&n<4)beep(660)}if(!n){beep(990,.6);end()}}
   else if(T==='cad'){const n=Math.floor(t/3000);if(n!==last){if(last>=0)beep();last=n;N.textContent=AR(n);if(n===75)end()}}
   else if(t>=next){lap++;inl++;if(inl>=Math.round(sp*1000/60/20)){lv++;inl=0;sp+=.5;beep(1175,.5)}else beep();next+=72e3/sp;N.textContent=AR(lap+1);E.textContent='المستوى '+AR(lv)+' · اكتمل '+AR(lap)}
  },T==='sw'?100:25)}}
const num=s=>{s=s.trim().replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[٫,،]/,'.');return/^\d+(\.\d+)?$/.test(s)?+s:null};
$$('.lqk').forEach(f=>{const [a,b]=$$('input',f),p=$('p',f),t0=p.textContent;f.onsubmit=e=>e.preventDefault();f.oninput=()=>{const x=num(a.value),y=num(b.value);f.classList.remove('up');if(x===null||y===null)return p.textContent=t0;const d=Math.round((y-x)*f.dataset.d*10)/10;f.classList.toggle('up',d>0);p.textContent=d>0?`تحسّن بمقدار ${AR(d)} ${f.dataset.u}. أحسنت!`:d===0?'الرقم نفسه. ثبات جيد، والمحاولة القادمة بعد أسبوعين.':'اليوم أقل من السابق، وهذا طبيعي. محاولة أخرى في يوم آخر قد تكون أفضل.'}});
/* الطباعة: تظهر المحطات أو البطاقة وحدها، ثم تعود الصفحة كما كانت */
const print=(cls,on)=>{stop();document.body.classList.add(cls);on();addEventListener('afterprint',()=>{document.body.classList.remove(cls);$('#card').hidden=true;show(cur)},{once:true});window.print()};
$('#pday').onclick=()=>print('pday',()=>$$('.lt').forEach(a=>{a.hidden=!LDAY[S.m].includes(a.id)}));
$('#pcard').onclick=()=>print('pcard',()=>{$('#card').hidden=false;$$('.lt').forEach(a=>a.hidden=true);$$('#card tr[data-s]').forEach(r=>r.hidden=!has(r,S.m))})})();

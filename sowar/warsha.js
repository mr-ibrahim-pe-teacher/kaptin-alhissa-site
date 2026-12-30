/* عرض الورشة: المقدّم يختار القالب والعناوين والأنشطة، والعرض يُبنى على اختياره. من اليمين إلى اليسار، وكل شيء يبقى على الجهاز ولا شيء يُرسل */
(()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],AR=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]).replace('.','٫'),D=$('#deck'),A=[...D.querySelector('.dkin').children],R=document.documentElement;
let S={shakl:'',mud:'30',shi:'1',mak:'b',sel:null,ism:'',mad:'',tar:''},i=0,L=A;try{S={...S,...JSON.parse(localStorage.getItem('kh.warsha')||'{}')}}catch(e){}
const id=location.pathname;let sel=S.sel&&Array.isArray(S.sel[id])?S.sel[id]:null;
const save=()=>{S.sel={...S.sel,[id]:sel};try{localStorage.setItem('kh.warsha',JSON.stringify(S))}catch(e){}};
const min=s=>sel?+s.dataset.a||+s.dataset.d||0:+(S.mud==='15'?s.dataset.c:s.dataset.a),dq=n=>n===1?'دقيقة واحدة':n===2?'دقيقتان':AR(n)+(n>10?' دقيقة':' دقائق');
const on=s=>s.hasAttribute('data-k')||(sel?sel.includes(s.dataset.u):min(s)>0);
function show(){A.forEach(s=>s.hidden=s!==L[i]);$('#wn').textContent=`${AR(i+1)} من ${AR(L.length)}`;const m=min(L[i]);$('#wd').textContent=m?dq(m):'';$('#wnt').replaceChildren($(`template[data-n="${L[i].dataset.i}"]`).content.cloneNode(true));
 $('[data-g="-1"]').disabled=!i;$('[data-g="1"]').disabled=i===L.length-1}
function set(){const j=R.dataset.j==='banat'?'jb':'jg',q=$$('.qlb').filter(b=>!b.classList.contains(j));if(!q.some(b=>b.dataset.v===S.shakl))S.shakl=q[0].dataset.v;D.dataset.t=S.shakl;D.dataset.l=S.shi;D.dataset.n=S.ism||S.mad?S.mak:'0';
 const c=L[i];A.forEach(s=>s.toggleAttribute&&s.classList.contains('sl')&&s.toggleAttribute('data-x',!on(s)));L=A.filter(s=>s.classList.contains('sl')&&!s.hasAttribute('data-x'));i=Math.max(0,L.indexOf(c));const I=new Set(L.map(s=>s.dataset.i));
 L.forEach((s,k)=>s.querySelector('.pn').textContent=k?AR(k+1):'');
 $$('[data-h]').forEach(x=>x.hidden=!I.has(x.dataset.h));const h=$$('.wah li:not([hidden])');h.slice(6).forEach(x=>x.hidden=true);$('.wah').classList.toggle('two',h.length>4);
 $$('[data-w]').forEach(g=>g.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',S[g.dataset.w]===b.dataset.v&&!(sel&&g.dataset.w==='mud'))));$$('[data-uk]').forEach(b=>b.setAttribute('aria-pressed',I.has(b.dataset.uk)));
 $('#s1').textContent=$('.qlb[aria-pressed=true] b').textContent;$('#s2').textContent=dq(L.reduce((n,s)=>n+min(s),0));
 $$('[data-f]').forEach(x=>{x.textContent=S[x.dataset.f];x.hidden=!S[x.dataset.f]});$$('.who3').forEach(x=>x.textContent=[S.ism,S.mad,S.tar].filter(Boolean).join('  ·  '));$$('.wrq').forEach(x=>x.classList.toggle('nl',S.shi==='0'));show()}
const go=d=>{if(D.classList.contains('blk')){D.classList.remove('blk');return}const n=d===-99?0:d===99?L.length-1:i+d;if(n<0||n>=L.length)return;i=n;show()};
$$('[data-w] button').forEach(b=>b.onclick=()=>{const w=b.closest('[data-w]').dataset.w;S[w]=b.dataset.v;if(w==='mud')sel=null;save();set()});
$$('[data-uk]').forEach(b=>b.onclick=()=>{const c=new Set(sel||L.filter(s=>s.dataset.u).map(s=>s.dataset.u)),u=b.dataset.uk;c.has(u)?c.delete(u):c.add(u);sel=[...c];save();set();const n=L.findIndex(s=>s.dataset.u===u);if(n>=0){i=n;show()}});
$$('[data-in]').forEach(x=>{x.value=S[x.dataset.in];x.oninput=()=>{S[x.dataset.in]=x.value.trim();save();set()}});
$('[data-yom]').onclick=()=>{const x=$('[data-in=tar]');x.value=new Intl.DateTimeFormat('ar-EG',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(new Date());x.oninput()};
$$('[data-g]').forEach(b=>b.onclick=()=>go(+b.dataset.g));addEventListener('jins',set);
/* لوحة المفاتيح وجهاز التقليب كالعروض المعروفة: السهم الأيسر يتقدّم، وB تعتم الشاشة */
const full=()=>document.fullscreenElement===D||D.classList.contains('big');
addEventListener('keydown',ev=>{if(ev.target.closest('input,textarea'))return;const k={ArrowLeft:1,PageDown:1,ArrowRight:-1,PageUp:-1,Home:-99,End:99}[ev.key]||(full()&&{ArrowDown:1,ArrowUp:-1}[ev.key])||(/^( |Enter)$/.test(ev.key)&&!ev.target.closest('button,a,summary')&&(ev.key===' '||full())?1:0);
 if(full()&&/^[bB.ﻻلا]$/.test(ev.key)){D.classList.toggle('blk');return}if(!full()&&/^(Home|End)$/.test(ev.key))return;if(k){ev.preventDefault();go(k)}if(ev.key==='Escape')big(false)});
let x0=null;D.addEventListener('touchstart',ev=>x0=ev.touches[0].clientX,{passive:true});D.addEventListener('touchend',ev=>{const d=ev.changedTouches[0].clientX-x0;if(Math.abs(d)>50)go(d>0?1:-1)});
/* ملء الشاشة، وفي الآيفون (لا يدعمه) يملأ العرض الصفحة. الشاشة لا تنطفئ أثناء العرض */
let wl=null,idl=0;const wake=async v=>{try{if(v)wl=await navigator.wakeLock.request('screen');else{wl?.release();wl=null}}catch(e){}};
const big=v=>{D.classList.toggle('big',v);document.body.style.overflow=v?'hidden':'';wake(v)};
$$('[data-full]').forEach(b=>b.onclick=()=>{if(b.dataset.full==='0'){i=0;show()}if(D.requestFullscreen)D.requestFullscreen().catch(()=>big(true));else big(true);D.focus()});
$('[data-ex]').onclick=()=>{D.classList.remove('blk');if(document.fullscreenElement)document.exitFullscreen();big(false)};$$('[data-go]').forEach(b=>b.onclick=()=>go(+b.dataset.go));
document.addEventListener('fullscreenchange',()=>{wake(!!document.fullscreenElement);D.classList.remove('blk','idle')});
D.onmousemove=()=>{D.classList.remove('idle');clearTimeout(idl);if(full())idl=setTimeout(()=>D.classList.add('idle'),2500)};
D.onclick=ev=>{if(ev.target.closest('a,button'))return;if(full()&&!ev.target.closest('[data-nog] .sb'))go(ev.clientX>innerWidth*.85?-1:1)};
/* عدّاد الأنشطة الحركية */
$$('[data-tm]').forEach(tm=>{let t0=0,r=0;const s=tm.querySelector('span'),tick=()=>{tm.querySelector('output').textContent=AR(((performance.now()-t0)/1000).toFixed(1))+' ث';r=requestAnimationFrame(tick)};tm.onclick=()=>{if(r){cancelAnimationFrame(r);r=0;s.textContent='أعد العدّ'}else{t0=performance.now();tick();s.textContent='أوقف العدّ'}}});
/* قرار في ١٠ ثوانٍ */
$$('.s-qarar').forEach(s=>{const Q=[...s.querySelectorAll('.q1')],t=s.querySelector('.qt');let k=0,r=0;const stop=()=>{clearInterval(r);r=0},put=n=>{t.textContent=AR(n);t.classList.toggle('z',!n)};
 s.querySelectorAll('[data-qz]').forEach(b=>b.onclick=()=>{const w=b.dataset.qz,q=Q[k];if(w==='t'){stop();let n=10;put(n);r=setInterval(()=>{put(--n);if(!n)stop()},1000)}
  else if(w==='s'){stop();q.classList.add('done');q.querySelectorAll('li')[+q.dataset.s].classList.add('ok');q.querySelector('.qsb').hidden=false}
  else{stop();put(10);k=(k+1)%Q.length;Q.forEach((x,j)=>{x.hidden=j!==k;x.classList.remove('done');x.querySelector('.ok')?.classList.remove('ok');x.querySelector('.qsb').hidden=true})}})});
/* لوحة التحدي */
$$('.s-lawha').forEach(s=>{let pt=10,n=2;const P=[0,0,0,0],T=[...s.querySelectorAll('[data-tm2]')],q=j=>s.querySelectorAll('.lq').forEach(x=>{x.hidden=x.dataset.lq!==j;x.querySelector('.qsb').hidden=true});
 s.querySelectorAll('[data-lz]').forEach(b=>b.onclick=()=>{pt=+b.dataset.pt;b.classList.add('off');q(b.dataset.lz)});s.querySelectorAll('[data-la]').forEach(b=>b.onclick=()=>{b.closest('.lq').querySelector('.qsb').hidden=false});s.querySelectorAll('[data-lc]').forEach(b=>b.onclick=()=>q(''));
 T.forEach((d,j)=>d.querySelectorAll('button').forEach(b=>b.onclick=()=>{P[j]=Math.max(0,P[j]+pt*+b.dataset.d);d.querySelector('output').textContent=AR(P[j])}));
 s.querySelector('.ltn').onclick=()=>{n=n===4?2:n+1;T.forEach((d,j)=>d.hidden=j>=n);s.querySelector('.ltn output').textContent=AR(n)}});
/* رتّب الخطوات */
$$('.s-rattib').forEach(s=>{const U=s.querySelector('.rz');let n=0;const mix=()=>{n=0;const l=[...U.children];l.forEach(x=>{const b=x.firstElementChild;b.className='';b.querySelector('u').textContent=''});do l.sort(()=>Math.random()-.5);while(l.some((x,j)=>x.firstElementChild.dataset.o==j));U.append(...l)};
 U.onclick=ev=>{const b=ev.target.closest('button');if(!b||b.classList.contains('ok'))return;if(+b.dataset.o===n){n++;b.classList.add('ok');b.querySelector('u').textContent=AR(n)}else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no')}};s.querySelector('[data-rz]').onclick=mix;mix()});
/* الطباعة: العرض بالعرض (شريحة في كل صفحة)، والأوراق بالطول */
$$('[data-p]').forEach(b=>b.onclick=()=>{const p=b.dataset.p,st=document.createElement('style'),k=p==='s'?'pw-s':'pw-h';st.textContent=p==='s'?'@page{size:A4 landscape;margin:8mm}':'@page{size:A4 portrait;margin:12mm}';document.head.append(st);document.body.classList.add(k);$$('.wrq').forEach(x=>x.classList.toggle('on',x.dataset.wq===p));
 addEventListener('afterprint',()=>{st.remove();document.body.classList.remove(k)},{once:true});print()});
set()})();

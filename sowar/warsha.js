/* عرض الورشة: المقدّم يختار القالب والعناوين والأنشطة، والعرض يُبنى على اختياره. من اليمين إلى اليسار، وكل شيء يبقى على الجهاز ولا شيء يُرسل */
(()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],AR=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]).replace('.','٫'),D=$('#deck'),BX=D.querySelector('.dkin'),R=document.documentElement;
let S={shakl:'',mud:'k',shi:'1',mak:'b',vid:'1',zuh:'1',sel:null,ism:'',mad:'',tar:''},i=0,all=true,A=[...BX.children],L=A,ed=false;try{S={...S,...JSON.parse(localStorage.getItem('kh.warsha')||'{}')}}catch(e){}
const id=location.pathname;let sel=S.sel&&Array.isArray(S.sel[id])?S.sel[id]:null;
const save=()=>{S.sel={...S.sel,[id]:sel};try{localStorage.setItem('kh.warsha',JSON.stringify(S))}catch(e){}};
if(!$(`[data-w=mud] [data-v="${S.mud}"]`))S.mud='k';const MU=$('[data-w=mus]');if(MU&&!MU.querySelector(`[data-v="${S.mus}"]`))S.mus=MU.querySelector('button').dataset.v;const lv=s=>!MU||!s.dataset.mu||s.dataset.mu.includes(S.mus);   /* mus مستوى الطلاب، وp1 وp2 باقات جاهزة */
const kul=()=>all||!sel&&S.mud==='k',min=s=>kul()||sel?+s.dataset.a||+s.dataset.d||0:+({15:s.dataset.c,30:s.dataset.a,60:s.dataset.l}[S.mud]||(s.dataset.q||'').includes(S.mud)&&s.dataset.d||0),dq=n=>n===1?'دقيقة واحدة':n===2?'دقيقتان':AR(n)+(n>10?' دقيقة':' دقائق');
const on=s=>s.hasAttribute('data-k')||(kul()?!!s.dataset.u&&lv(s):sel?sel.includes(s.dataset.u):min(s)>0);
const full=()=>document.fullscreenElement===D||D.classList.contains('big');
function show(){A.forEach(s=>s.hidden=s!==L[i]);if(!L[i].matches('[data-nog]'))fit(L[i]);$('#wn').textContent=`${AR(i+1)} من ${AR(L.length)}`;const m=min(L[i]);$('#wd').textContent=m?dq(m):'';const tp=$(`template[data-n="${L[i].dataset.i}"]`);$('#wnt').replaceChildren(tp?tp.content.cloneNode(true):'');mark();lay();
 $('[data-g="-1"]').disabled=!i;$('[data-g="1"]').disabled=i===L.length-1}
function set(){const j=R.dataset.j==='banat'?'jb':'jg',q=$$('.qlb').filter(b=>!b.classList.contains(j));if(!q.some(b=>b.dataset.v===S.shakl))S.shakl=q[0].dataset.v;D.dataset.t=S.shakl;D.dataset.l=S.shi;D.dataset.vd=S.vid;D.dataset.n=S.ism||S.mad?S.mak:'0';
 const c=L[i];A.forEach(s=>s.toggleAttribute&&s.classList.contains('sl')&&s.toggleAttribute('data-x',!on(s)));L=A.filter(s=>s.classList.contains('sl')&&!s.hasAttribute('data-x'));i=Math.max(0,L.indexOf(c));const I=new Set(L.map(s=>s.dataset.i));
 L.forEach((s,k)=>s.querySelector('.pn').textContent=k?AR(k+1):'');
 $$('[data-h]').forEach(x=>x.hidden=!x.dataset.h.split(' ').some(k=>I.has(k)));const h=$$('.wah li:not([hidden])');h.slice(6).forEach(x=>x.hidden=true);$('.wah').classList.toggle('two',h.length>4);
 $$('[data-w]').forEach(g=>g.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',S[g.dataset.w]===b.dataset.v&&!(sel&&g.dataset.w==='mud'))));$$('[data-uk]').forEach(b=>b.setAttribute('aria-pressed',I.has(b.dataset.uk)));
 $('#s1').textContent=$('.qlb[aria-pressed=true] b').textContent;$('#s2').textContent=dq(L.reduce((n,s)=>n+min(s),0));
 $$('[data-f]').forEach(x=>{x.textContent=S[x.dataset.f];x.hidden=!S[x.dataset.f]});$('[data-msh]').hidden=!(S.ism||S.mad||S.tar);$$('.who3').forEach(x=>x.textContent=[S.ism,S.mad,S.tar].filter(Boolean).join('  ·  '));$$('.wrq').forEach(x=>x.classList.toggle('nl',S.shi==='0'));show()}
/* الظهور خطوة خطوة في العرض وحده (طلب الكابتن ٣١ ديسمبر): العنوان والصورة أولًا، ثم جزء مع كل ضغطة. الرجوع يعيد الشريحة السابقة كاملة */
let st=0;const PT='.sh0,.shb,.shx,.isl li,.wah li,.wg li,.wj li,.wl li,.w2 dl>div,.s-madh tr:not(:first-child),.wr>div,.wm figure,.wb,.wjf,.wq,.wn';
const parts=s=>s.matches('.s-cover,.s-masdar,.s-rattib,.s-mine,[data-nog]')?[]:[...s.querySelectorAll(PT)].filter(x=>x.offsetHeight&&!x.parentElement.closest(PT));
function lay(nw){const v=full()&&S.zuh!=='0',s=L[i],P=parts(s);BX.querySelectorAll('.stp,.stn').forEach(x=>x.classList.remove('stp','stn'));$('[data-zuh]').textContent=S.zuh==='0'?'بالتوالي':'مرة واحدة';if(!v)return false;
 P.forEach((x,j)=>{x.classList.toggle('stp',j>=st);x.classList.toggle('stn',!!nw&&j===st-1)});s.querySelector('.wvd')?.classList.toggle('stp',st<P.length);return st<P.length}
$('[data-zuh]').onclick=()=>{S.zuh=S.zuh==='0'?'1':'0';st=S.zuh==='0'?999:0;save();set();D.focus()};
/* فيديو القناة: مشغّل يوتيوب فوق الشريحة بلا تشغيل تلقائي، لأن يوتيوب يحسب المشاهدة من زر التشغيل نفسه، وأي زر أو سهم يغلقه ويعيد الشريحة نفسها */
const vx=()=>{const o=D.querySelector('.wvo');if(o){o.remove();D.focus()}return!!o};
$$('[data-fr]').forEach(b=>{b.hidden=Date.now()<Date.parse(b.dataset.fr);if(b.hidden)$('[data-in=vid]')?.closest('label').remove()});$$('[data-vid]').forEach(b=>b.onclick=()=>{vx();const o=document.createElement('div'),f=document.createElement('iframe'),c=document.createElement('button');o.className='wvo np'+(b.dataset.z==='1'?' z':'');f.src='https://www.youtube.com/embed/'+b.dataset.vid+'?playsinline=1&rel=0';f.title=b.textContent;f.allow='encrypted-media; picture-in-picture';f.referrerPolicy='strict-origin-when-cross-origin';c.type='button';c.textContent='✕ إغلاق الفيديو';c.onclick=vx;o.append(f,c);D.append(o);c.focus()});
const go=d=>{if(vx())return;if(D.classList.contains('blk')){D.classList.remove('blk');return}if(d===1&&full()&&S.zuh!=='0'&&st<parts(L[i]).length){st++;lay(true);return}const n=d===-99?0:d===99?L.length-1:i+d;if(n<0||n>=L.length)return;i=n;st=d===1||d===-99?0:999;show()};
$$('[data-w] button').forEach(b=>b.onclick=()=>{const w=b.closest('[data-w]').dataset.w;S[w]=b.dataset.v;if(w==='mud'||w==='mus')sel=null;save();set();if(w==='shakl')fitAll()});
$$('[data-uk]').forEach(b=>b.onclick=()=>{const c=new Set(sel||L.filter(s=>s.dataset.u).map(s=>s.dataset.u)),u=b.dataset.uk;c.has(u)?c.delete(u):c.add(u);sel=[...c];save();set();const n=L.findIndex(s=>s.dataset.u===u);if(n>=0){i=n;show()}});
$$('[data-in]').forEach(x=>{x.value=S[x.dataset.in];x.oninput=()=>{S[x.dataset.in]=x.value.trim();save();set()}});
$('[data-msh]').onclick=()=>{for(const k of['ism','mad','tar']){S[k]='';$(`[data-in=${k}]`).value=''}save();set()};
$$('[data-g]').forEach(b=>b.onclick=()=>go(+b.dataset.g));addEventListener('jins',set);
/* لوحة المفاتيح وجهاز التقليب كالعروض المعروفة: السهم الأيسر يتقدّم، وB تعتم الشاشة */
addEventListener('keydown',ev=>{if(ev.target.closest('input,textarea')||ev.target.isContentEditable)return;const k={ArrowLeft:1,PageDown:1,ArrowRight:-1,PageUp:-1,Home:-99,End:99}[ev.key]||(full()&&{ArrowDown:1,ArrowUp:-1}[ev.key])||(/^( |Enter)$/.test(ev.key)&&!ev.target.closest('button,a,summary')&&(ev.key===' '||full())?1:0);
 if(full()&&/^[bB.ﻻلا]$/.test(ev.key)){D.classList.toggle('blk');return}if(!full()&&/^(Home|End)$/.test(ev.key))return;if(k){ev.preventDefault();go(k)}if(ev.key==='Escape'&&!vx())big(false)});
let x0=null;D.addEventListener('touchstart',ev=>x0=ev.touches[0].clientX,{passive:true});D.addEventListener('touchend',ev=>{const d=ev.changedTouches[0].clientX-x0;if(!ed&&Math.abs(d)>50)go(d>0?1:-1)});
/* ملء الشاشة، وفي الآيفون (لا يدعمه) يملأ العرض الصفحة. الشاشة لا تنطفئ أثناء العرض */
let wl=null,idl=0;const wake=async v=>{try{if(v)wl=await navigator.wakeLock.request('screen');else{wl?.release();wl=null}}catch(e){}};
const big=v=>{D.classList.toggle('big',v);document.body.style.overflow=v?'hidden':'';wake(v);lay();if(!v&&!all)edit(true)};
$$('[data-full]').forEach(b=>b.onclick=()=>{edit(false);const g=R.dataset.j==='banat'?'.jb':'.jg';$$('#deck img[loading=lazy]').forEach(m=>{if(!m.closest(g))m.loading='eager'});st=0;if(b.dataset.full){i=0;show()}if(D.requestFullscreen)D.requestFullscreen().catch(()=>big(true));else big(true);D.focus()});
$('[data-ex]').onclick=()=>{vx();D.classList.remove('blk');if(document.fullscreenElement)document.exitFullscreen();big(false)};$$('[data-go]').forEach(b=>b.onclick=()=>go(+b.dataset.go));
document.addEventListener('fullscreenchange',()=>{wake(!!document.fullscreenElement);D.classList.remove('blk','idle');lay()});
D.onmousemove=()=>{D.classList.remove('idle');clearTimeout(idl);if(full())idl=setTimeout(()=>D.classList.add('idle'),2500)};
D.onclick=ev=>{if(ed){if(ev.target.closest('.wf')&&!ev.target.closest('.edt'))$('#wfi').click();return}if(ev.target.closest('a,button'))return;if(full()&&!ev.target.closest('[data-nog] .sb'))go(ev.clientX>innerWidth*.85?-1:1)};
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
$('[data-tz]')?.addEventListener('click',ev=>{const p=$('#tz');p.hidden=!p.hidden;ev.currentTarget.setAttribute('aria-expanded',!p.hidden)});
/* الطباعة: العرض بالعرض (شريحة في كل صفحة)، والأوراق بالطول */
$$('[data-p]').forEach(b=>b.onclick=()=>{const p=b.dataset.p,st=document.createElement('style'),k=p==='s'?'pw-s':'pw-h';st.textContent=p==='s'?'@page{size:A4 landscape;margin:8mm}':'@page{size:A4 portrait;margin:12mm}';document.head.append(st);document.body.classList.add(k);$$('.wrq').forEach(x=>x.classList.toggle('on',x.dataset.wq===p));
 addEventListener('afterprint',()=>{st.remove();document.body.classList.remove(k)},{once:true});print()});
/* تعديل المقدّم: يكتب فوق أي كلام، ويضع صوره، ويضيف شرائحه. لكل صياغة (بنين أو بنات) تعديلاتها، وتُحفظ على الجهاز وحده (IndexedDB) */
const J=()=>R.dataset.j==='banat'?'banat':'banin',nw=()=>({t:{},p:{},m:[]});let E={banin:nw(),banat:nw()},U=[],DB=null,rdy=0,arm=null;
const idb=f=>new Promise((ok,no)=>{const q=indexedDB.open('kh-warsha',1);q.onupgradeneeded=()=>q.result.createObjectStore('e');q.onerror=()=>no(q.error);q.onsuccess=()=>{const t=q.result.transaction('e','readwrite'),x=f(t.objectStore('e'));t.oncomplete=()=>{ok(x.result);q.result.close()};t.onerror=t.onabort=()=>no(t.error)}});
const say=m=>$('#wem').textContent=m,keep=()=>idb(o=>o.put(E,id)).catch(()=>say('لم يُحفظ التعديل: مساحة التخزين في هذا المتصفح لا تكفي أو مغلقة. احفظ ملف ورشتي قبل إغلاق الصفحة.'));
const txt=s=>[...s.querySelectorAll('h2 span,.sb *')].filter(x=>!x.children.length&&(x.textContent.trim()||x._t!==undefined)&&!x.closest('button,output,svg,.who2,.wsh,.wi,u,.qc,.lt'));
const fig=s=>[...s.querySelectorAll('.wf')].find(f=>!f.classList.contains(J()==='banat'?'jb':'jg'));
/* الكلام الطويل يصغر حتى تسعه الشريحة */
function fit(s){const b=s.querySelector('.sb'),h=s.querySelector('h2');if(s.matches('.s-cover')||s.offsetWidth<120)return true;b.style.zoom='';let z=1;const over=()=>{const o=s.getBoundingClientRect();let t=1e9,e=-1e9,l=1e9;b.querySelectorAll(':scope>*,.w2>*').forEach(x=>{const q=x.getBoundingClientRect();if(q.height){t=Math.min(t,q.top);e=Math.max(e,q.bottom);l=Math.min(l,q.left)}});const hb=h.getBoundingClientRect().bottom,m=Math.min(o.top+o.height*.912,...[...s.querySelectorAll('footer,.nmw')].map(x=>x.getBoundingClientRect()).filter(x=>x.height&&x.top>hb).map(x=>x.top));return e-t>m-b.getBoundingClientRect().top-o.height*.006||l<o.left-1};while(over()&&z>.55){z-=.04;b.style.zoom=z}return!over()}
/* يُحسب مرة لكل الشرائح (النسبة لا تتغيّر بحجم الشاشة)، فيصح في العرض وفي الطباعة */
const fitAll=()=>A.forEach(s=>{if(!s.matches('.sl:not([data-nog])'))return;const h=s.hidden,x=s.hasAttribute('data-x');s.hidden=false;s.removeAttribute('data-x');fit(s);s.hidden=h;s.toggleAttribute('data-x',x)});
const emp=x=>{const c=x.closest('li,tr,.shb,.shx,.wq,.wn');if(c)c.classList.toggle('emp',!txt(c.closest('.sl')).some(y=>c.contains(y)&&y.textContent.trim()&&!(c.matches('.shb,.shx')&&y.closest('b'))))};
function put(x,v){const o=[...x.childNodes],a=x.hasAttribute('data-asis');x._t=x.textContent.trim();x.replaceChildren(v);x.setAttribute('data-asis','');emp(x);U.push(()=>{x.replaceChildren(...o);delete x._t;if(!a)x.removeAttribute('data-asis');x.closest('.emp')?.classList.remove('emp')})}
function pic(s,u){let f=fig(s);const m=new Image();m.src=u;m.alt='';const w=s.querySelector('.w2');if(f){const o=[...f.childNodes],c=f.className;f.replaceChildren(m);f.classList.remove('tall','wfg','wfs');U.push(()=>{f.replaceChildren(...o);f.className=c})}else if(w){f=document.createElement('figure');f.className='wf';f.append(m);w.append(f);w.classList.add('up');U.push(()=>{f.remove();w.classList.remove('up')})}else return;m.decode().then(()=>f.classList.toggle('tall',!f.matches('.wcv')&&m.naturalHeight>m.naturalWidth)).then(()=>s===L[i]&&fit(s)).catch(()=>{})}
function mine(m){const s=document.createElement('section');s.className='sl s-mine';for(const[k,v]of Object.entries({id:m.id,i:m.id,k:'',a:2,c:2,l:2,d:2,asis:'',fit:''}))s.dataset[k]=v;s.hidden=true;
 const h=document.createElement('h2'),hs=document.createElement('span'),b=document.createElement('div'),w=document.createElement('div'),t=document.createElement('p');hs.textContent=m.h;h.append(hs);b.className='sb';w.className='w2';t.className='wt2';t.textContent=m.x;w.append(t);
 if(m.p){const f=document.createElement('figure'),g=new Image();f.className='wf';g.src=m.p;g.alt='';f.append(g);w.append(f)}else{const f=document.createElement('figure');f.className='wf wfe';f.textContent='اضغط لتضيف صورة';w.append(f)}
 b.append(w);s.append(h,b,...[...BX.querySelector('.s-ahdaf').children].filter(x=>x.matches('footer,.nmw')).map(x=>x.cloneNode(true)));return s}
const undo=()=>{while(U.length)U.pop()()};
function apply(c){undo();BX.querySelectorAll('.s-mine').forEach(x=>x.remove());const e=E[J()];
 for(const m of e.m){const a=BX.querySelector(`[data-id="${m.a}"]`)||BX.querySelector('[data-id=khitta]');let z=a;while(z.nextElementSibling?.matches('template,.s-mine'))z=z.nextElementSibling;z.after(mine(m))}
 A=[...BX.children];A.filter(s=>s.matches('.sl:not(.s-mine)')).forEach(s=>{const k=s.dataset.id,T=e.t[k]||{};let n=0;txt(s).forEach(x=>{const v=T[x.textContent.trim()];if(v!==undefined){put(x,v);n++}});if(e.p[k]){pic(s,e.p[k]);n++}s.toggleAttribute('data-fit',!!n)});fitAll();
 const cur=c||L[i]?.dataset.id;set();const n=L.findIndex(s=>s.dataset.id===cur);if(n>=0){i=n;show()}}
function mark(){BX.querySelectorAll('.edt').forEach(x=>{x.classList.remove('edt');x.removeAttribute('contenteditable')});const s=L[i],m=s.matches('.s-mine'),e=$$('[data-e]'),q=k=>e.find(b=>b.dataset.e===k);disarm();if(!ed)return;
 txt(s).filter(x=>!x.matches('.wfe')).forEach(x=>{x.classList.add('edt');x.setAttribute('contenteditable','true')});q('img').disabled=!m&&!fig(s)&&!s.querySelector('.w2');q('del').disabled=!m&&!s.dataset.u;q('rst').hidden=m||!s.hasAttribute('data-fit');
 say(q('img').disabled?'اضغط على أي كلمة في الشريحة، وعدّلها.':'اضغط على أي كلمة في الشريحة، وعدّلها.')}
function edit(v){document.activeElement?.blur?.();ed=v;D.classList.toggle('ed',v);$$('.wed').forEach(x=>x.hidden=!v);document.body.classList.toggle('wtd',v);mark()}
function commit(x){const s=x.closest('.sl'),v=x.innerText.replace(/\s+\n/g,'\n').trim(),e=E[J()],k=s.dataset.id;if(s.matches('.s-mine')){const m=e.m.find(m=>m.id===k);if(!m)return;m[x.matches('.wt2')?'x':'h']=v}
 else{const o=x._t0;if(o===undefined)return;const T=e.t[k]||={};if(v===o)delete T[o];else T[o]=v;if(!Object.keys(T).length)delete e.t[k]}
 delete x._t0;keep();apply(k);say(fit(L[i])?'حُفظ التعديل.':'الكلام أطول من الشريحة. اختصره، أو أضف شريحة بعدها.')}
D.addEventListener('focusin',ev=>{const x=ev.target;if(x.matches?.('.edt')){x._t0=x._t??x.textContent.trim();x._v=x.innerText;x.setAttribute('data-asis','');if(x._t===undefined)x._o=[...x.childNodes].map(n=>n.cloneNode(true))}});
D.addEventListener('focusout',ev=>{const x=ev.target;if(!x.matches?.('.edt'))return;const ch=x.innerText!==x._v;if(x._o){const v=x.innerText;if(!x.closest('.s-mine')){x.removeAttribute('data-asis')}if(ch){const n=x._o;const t=v;x.replaceChildren(...n);x._pv=t}delete x._o}if(ch){if(x._pv!==undefined){const t=x._pv;delete x._pv;x.setAttribute('data-asis','');x.textContent=t}commit(x)}});
D.addEventListener('keydown',ev=>{if(ev.target.matches?.('.edt')&&(ev.key==='Escape'||(ev.key==='Enter'&&!ev.target.matches('.wt2')))){ev.preventDefault();ev.target.blur()}});
D.addEventListener('paste',ev=>{if(!ev.target.closest?.('.edt'))return;ev.preventDefault();document.execCommand('insertText',false,ev.clipboardData.getData('text/plain').replace(/\s+/g,' '))});
const shrink=f=>new Promise((ok,no)=>{const u=URL.createObjectURL(f),m=new Image();m.onload=()=>{const z=Math.min(1,1400/Math.max(m.naturalWidth,m.naturalHeight)),c=document.createElement('canvas');c.width=m.naturalWidth*z;c.height=m.naturalHeight*z;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(m,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',.85))};m.onerror=()=>{URL.revokeObjectURL(u);no()};m.src=u});
$('#wfi').onchange=async ev=>{const f=ev.target.files[0],s=L[i],k=s.dataset.id,e=E[J()];ev.target.value='';if(!f)return;try{const u=await shrink(f);if(s.matches('.s-mine'))e.m.find(m=>m.id===k).p=u;else e.p[k]=u;keep();apply(k);say('حُفظت الصورة.')}catch(x){say('لم تُفتح الصورة. جرّب صورة JPG أو PNG.')}};
const disarm=()=>{if(arm){arm.b.textContent=arm.t;arm=null}},sure=b=>{if(arm?.b===b){disarm();return true}disarm();arm={b,t:b.textContent};b.textContent='اضغط مرة أخرى للتأكيد';return false};
const okE=x=>{const o=nw(),str=v=>typeof v==='string'&&v.length<4000,im=v=>typeof v==='string'&&/^data:image\/(jpeg|png|webp);base64,[\w+/=]+$/.test(v);if(!x||typeof x!=='object')return o;for(const[k,T]of Object.entries(x.t||{}))if(T&&typeof T==='object'){o.t[k]={};for(const[a,b]of Object.entries(T))if(str(a)&&str(b))o.t[k][a]=b}
 for(const[k,v]of Object.entries(x.p||{}))if(im(v))o.p[k]=v;for(const m of Array.isArray(x.m)?x.m:[])if(m&&/^m\d+$/.test(m.id)&&/^[\w-]+$/.test(m.a)&&str(m.h)&&str(m.x))o.m.push({id:m.id,a:m.a,h:m.h,x:m.x,p:im(m.p)?m.p:''});return o};
$('#wff').onchange=async ev=>{const f=ev.target.files[0];ev.target.value='';if(!f)return;try{const x=JSON.parse(await f.text());if(x.kh!=='warsha'||x.id!==id)throw 0;E={banin:okE(x.E?.banin),banat:okE(x.E?.banat)};for(const k of['shakl','mud','mus','shi','mak','vid','zuh','ism','mad','tar'])if(typeof x.S?.[k]==='string')S[k]=x.S[k].slice(0,60);sel=Array.isArray(x.sel)?x.sel.map(String):null;$$('[data-in]').forEach(q=>q.value=S[q.dataset.in]);save();await keep();apply();say('فُتح ملف ورشتك بكل تعديلاتك.')}catch(e){say('هذا الملف ليس ملف هذه الورشة.')}};
/* «عرض» يعرض ما يراه المقدّم: الورشة كلها، أو ورشته بعد «تخصيص قبل العرض». والتخصيص يفتح على التعديل مباشرة */
const tkh=v=>{all=!v;$('#tkh').hidden=$('#tkh2').hidden=!v;const b=$('[data-tkh]');b.setAttribute('aria-expanded',v);b.classList.toggle('on',v);edit(false);set();if(v)edit(true)};$('[data-tkh]').onclick=()=>tkh(all);
document.addEventListener('fullscreenchange',()=>{if(!full()&&!all)edit(true)});
$$('[data-e]').forEach(b=>b.onclick=()=>{const w=b.dataset.e,s=L[i],k=s.dataset.id,e=E[J()];
 if(w==='img')$('#wfi').click();else if(w==='imp')$('#wff').click();
 else if(w==='new'){const m={id:'m'+Date.now(),a:s.matches('.s-mine')?e.m.find(m=>m.id===k).a:k,h:'اكتب العنوان',x:'اكتب شرحك هنا',p:''};const n=e.m.findIndex(m=>m.id===k);n<0?e.m.unshift(m):e.m.splice(n+1,0,m);keep();apply(m.id)}
 else if(w==='del'){if(!s.matches('.s-mine')){$(`[data-uk="${s.dataset.u}"]`).click();say('حُذفت من ورشتك. تعيدها من «خيارات أخرى»، ثم «العناوين والأنشطة».')}else if(sure(b)){e.m=e.m.filter(m=>m.id!==k);keep();const p=L[i-1].dataset.id;apply(p)}}
 else if(w==='rst'){if(sure(b)){delete e.t[k];delete e.p[k];keep();apply(k);say('عادت الشريحة إلى أصلها.')}}
 else{const{sel:_,...q}=S,a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({kh:'warsha',id,S:q,sel,E})],{type:'application/json'}));a.download='warshati.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9000);say('حُفظ ملف ورشتك في التنزيلات. افتحه من الزر نفسه على الجهاز الآخر.')}});
/* نعيد الأصل قبل تبديل الصياغة، ثم نضع تعديلات الصياغة الجديدة بعد أن يكتمل التبديل */
document.addEventListener('click',ev=>{if(ev.target.closest('.jns button')){edit(false);undo()}},true);
const start=()=>{if(++rdy>=2)apply()};addEventListener('jinst',()=>{rdy<2?start():apply();if(!all)edit(true)});
set();idb(o=>o.get(id)).then(x=>{if(x)E={banin:okE(x.banin),banat:okE(x.banat)}}).catch(()=>{}).then(start);const ref=()=>{if(rdy>=2)fitAll()};document.fonts?.ready.then(ref);document.fonts?.addEventListener('loadingdone',ref);BX.addEventListener('load',e=>{const s=e.target.closest('.sl');if(s&&!s.hidden)fit(s)},true);addEventListener('beforeprint',ref)})();

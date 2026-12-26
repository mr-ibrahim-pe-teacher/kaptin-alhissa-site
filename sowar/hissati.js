/* «جهّز حصتي»: يبني حصة كاملة من hissa.js (يكتبه hissati.py من hissati.txt ومن ألعاب اللوح). لا يرسل شيئًا، والرابط يحمل الاختيارات */
(()=>{const D=HISSA,$=s=>document.querySelector(s),AR=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]),ST=$('#st'),OUT=$('#out'),UP='../';
const NAME={tufula:'طفولة',ibtidai:'ابتدائي',idadi:'إعدادي',thanawi:'ثانوي'},IX={tufula:0,ibtidai:1,idadi:2,thanawi:3},NET=['taira','risha'],TACT=['qadam','salla','yad'];
const S=IKH(ST,'kh.hissa',c=>{const t=c.m==='tufula';ST.querySelectorAll('[data-tf]').forEach(e=>e.hidden=(e.dataset.tf==='1')!==t);ST.querySelector('[data-g=k]').closest('section').hidden=c.p==='c'});
const fem=()=>S.j==='banat';
const F=t=>!fem()?t:t.replace(/زميل غير مراقَب/g,'زميلة غير مراقَبة').replace(/الزميل الخالي/g,'الزميلة الخالية').replace(/زميله/g,'زميلتها').replace(/الطالب(?=[\s،.]|$)/g,'الطالبة').replace(/الطفل(?=[\s،.]|$)/g,'الطفلة').replace(/الطلاب/g,'الطالبات').replace(/طلابك/g,'طالباتك').replace(/اللاعبين/g,'اللاعبات');
/* أفعال الأهداف والأدوار تعود كلها على الطالبة. أما الشرح ففاعله المعلم أو الفريق، فلا يتغيّر */
const V=t=>!fem()?t:F(t.replace(/(^|\s)أن ي/g,'$1أن ت').replace(/ وي/g,' وت').replace(/ثم ي/g,'ثم ت').replace(/^ي/,'ت'));
/* الأنواع: لعبة تكشف المشكلة ثم المهارة (الألعاب الهجومية)، أو المهارة ثم اللعبة (الشبكة وألعاب القوى واللياقة والطفولة) */
const TIME={T:{30:[4,6,3,6,7,4],40:[5,7,3,7,12,6],45:[5,8,3,8,15,6]},S:{30:[4,6,6,3,7,4],40:[5,7,7,3,12,6],45:[5,8,8,3,15,6]}};
const COL={W:['#FFB347','#A65A00'],G:['#C6F24E','#4F7A00'],Q:['#5BB8FF','#1763B8'],K:['#4FD8C4','#0B7568'],R:['#FFD34D','#8A6500'],C:['#C9A6FF','#6A42C2']};
const act=()=>S.m==='tufula'?S.b:S.a,cls=()=>S.p==='c',lvl=()=>IX[S.m],tools=()=>cls()?'':S.k.join(''),ram=()=>S.t==='ramadan';
const fit=x=>x.s.includes(lvl())&&x.p.includes(cls()?'c':'m')&&[...x.k].every(c=>tools().includes(c))&&(!ram()||x.h!==0);
const pool=()=>{const a=act(),W=D.ihma.filter(fit),C=D.tahdia.filter(fit);let K=((cls()&&S.m!=='tufula')?D.mahara.fasl:D.mahara[a]||[]).filter(fit),G=[];
 if(S.m==='tufula'){G=(D.luba[a]||[]).filter(fit);if(!K.length)K=D.mahara.haraka.filter(fit);if(!G.length)G=D.luba.haraka.filter(fit)}
 else if(cls())G=D.luba.fasl.filter(fit);else if(D.luba[a])G=D.luba[a].filter(fit);
 else G=D.alaab.filter(g=>g.s.includes(lvl())&&(TACT.includes(a)?!g.sp&&(g.y!=='shot'||a==='yad'):g.sp===a)&&[...g.k].every(c=>tools().includes(c)||NET.includes(a)));
 if(!cls()&&!G.length)G=D.luba.hurra.filter(fit);if(!K.length)K=D.mahara.liyaqa.filter(fit);
 const Q=S.m==='tufula'?D.sual.tufula:TACT.includes(a)&&!cls()?D.sual.hujum:D.sual.mahara;
 return{W,G,Q,K,C,T:D.istratijiya.filter(x=>x.s.includes(lvl())),B:D.badil.filter(x=>x.s.includes(lvl()))}};
let P,I={},run=null;const at=k=>P[k][(I[k]||0)%P[k].length],e=t=>{const s=document.createElement('i');s.textContent=t;return s.innerHTML};
const tact=()=>TACT.includes(act())&&S.m!=='tufula'&&!cls();
const phases=()=>{const T=tact(),t=TIME[T?'T':'S'][ram()?30:+S.t],w=at('W'),g=at('G'),k=at('K'),c=at('C'),gl=g.u?`المبدأ: ${e(g.pr)}. جولة قصيرة، ثم نوقف اللعب عند أول مشكلة ونسأل. <a href="${UP}alaab/${g.u}/">شاهدها بالحركة</a>`:e(g.d);
 const li=(k,m,t,b,d)=>({k,m,t,b,d}),hard=x=>ram()?'النسخة نفسها، وبجهد هادئ وراحة أطول.':'أضف: '+e(x);
 const sk=li('K',0,T?'تدريب المهارة':'المهارة خطوة خطوة',k.n,e(k.d)),q=li('Q',0,'اسأل طلابك',at('Q'),'سؤال واحد، ودقيقة تفكير، ثم إجابتان.');
 const L=T?[li('W',0,'إحماء',w.n,e(w.d)),li('G',0,'لعبة تكشف المشكلة',g.n,gl),q,sk,li('R',0,'عودة إلى اللعب',g.n+' من جديد',hard(g.hard)),li('C',0,'تهدئة وختام',c.n,e(c.d))]:[li('W',0,'إحماء',w.n,e(w.d)),sk,li('R',0,'المهارة بتدرّج',ram()?'نبطئ ونتقن':'نرفع المستوى',ram()?'أداء بطيء، والزميل يلاحظ نقطة واحدة.':e(k.hard)),q,li('G',0,'لعبة تطبيقية',g.n,gl),li('C',0,'تهدئة وختام',c.n,e(c.d))];
 L.forEach((x,i)=>{x.m=t[i];x.b=F(x.b);x.t=F(x.t);x.d=fem()?x.d.replace(/>[^<]+|^[^<]+/g,F):x.d});return L};
const R='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.3 6M20 5v6h-6"/></svg>',ul=L=>'<ul>'+L.map(x=>`<li>${e(F(x))}</li>`).join('')+'</ul>';
const title=()=>cls()&&S.m!=='tufula'&&!['liyaqa','quwa'].includes(S.a)?'حصة '+D.nashat[S.a]+' داخل الفصل':'حصة '+D.nashat[act()];
const sub=()=>[NAME[S.m]+' '+(S.m==='tufula'?'':fem()?'بنات':'بنين'),cls()?'داخل الفصل':'ملعب أو صالة',ram()?'حصة رمضان، ٣٠ دقيقة':AR(S.t)+' دقيقة'].map(x=>x.trim()).join(' · ');
const link=()=>{const u=new URLSearchParams({m:S.m,j:S.j,a:S.a,b:S.b,p:S.p,t:S.t,k:S.k.join('.'),i:['W','G','Q','K','C','T','B'].map(k=>I[k]||0).join('.')});return D.url+'?'+u};
const kit=()=>{const g=at('G'),L=new Set(g.tools||[]);if(!cls()){for(const x of [at('W'),at('K'),g]){const k=x.k||'';if(!g.tools||x!==g){if(k.includes('k')&&![...L].some(t=>/كر/.test(t)))L.add('كرات خفيفة');if(k.includes('q')&&![...L].some(t=>/أقماع/.test(t)))L.add('أقماع');if(k.includes('t')&&![...L].some(t=>/أطواق/.test(t)))L.add('أطواق')}}if(NET.includes(act())){if(![...L].some(t=>/شبكة/.test(t)))L.add('شبكة أو حبل');if(act()==='risha'&&![...L].some(t=>/مضارب/.test(t)))L.add('مضارب وريش')}if(act()==='quwa'){if(/عصا/.test(at('K').d+g.d)||/العصا/.test(at('K').n))L.add('عصا تتابع');if(at('K').n==='الوثب الطويل')L.add('مرتبة أو حفرة رمل')}}else L.add('ورق وأقلام');if(![...L].some(x=>/صافرة/.test(x))&&!cls())L.add('صافرة');return[...L]};
const draw=()=>{const L=phases(),g=at('G'),k=at('K'),b=at('B'),t=at('T'),T=tact(),own={W:'W',G:'G',Q:'Q',K:'K',C:'C'};
 const goal=V(T&&g.u?g.g[lvl()-1]:k.g),cue=k.c,safe=[...(cls()?D.salama.c:D.salama.m),...(ram()?D.salama.ramadan:[]),...(act()==='quwa'&&!cls()?D.salama.quwa:[])];
 OUT.innerHTML=`<button class="op" id="ed">عدّل الاختيارات</button><h2 class="ht" id="ht" tabindex="-1">${title()}</h2><p class="nt">${sub()}</p><div class="run" id="run" hidden role="timer"><strong></strong><span></span><button></button></div>
<div class="bar5" aria-hidden="true">${L.map(x=>`<i style="--k:${COL[x.k][0]};flex:${x.m}"></i>`).join('')}</div>
<div class="sx"><h2>الهدف</h2><p class="gl">${e(goal)}</p></div><div class="sx"><h2>خطوات الحصة</h2><div class="tl">${L.map((x,i)=>`<div class="ph1" data-i="${i}" style="--k:${COL[x.k][0]};--kd:${COL[x.k][1]}"><em>${AR(x.m)}<small>${x.m>10?'دقيقة':'دقائق'}</small></em><span><small class="t">${x.t}</small><b>${e(x.b)}</b></span>${own[x.k]&&P[x.k].length>1?`<button data-r="${x.k}" aria-label="غيّر ${x.t}">${R}</button>`:'<span></span>'}<p>${x.d}</p></div>`).join('')}</div></div>
<div class="act np"><button class="gx" id="rn">شغّل الحصة</button><button class="op" onclick="print()">اطبعها</button><a class="wa" id="wa" target="_blank" rel="noopener">${D.wa}أرسلها لزميل</a></div>
<div class="sx"><h2>الأدوات</h2><div class="tgs">${kit().map(x=>`<span>${e(x)}</span>`).join('')}</div></div>
<div class="sx two"><div><h3>الاستراتيجية: ${e(t.n)}</h3><p>${e(F(t.d))}</p><button class="op np" data-r="T">استراتيجية أخرى</button></div><div><h3>دور من لا يشارك: ${e(b.n)}</h3><p>${e(V(b.d))}</p><button class="op np" data-r="B">دور آخر</button></div>
<div><h3>أسهل</h3>${ul([k.easy,...(g.easyL||[g.easy]).slice(0,2)])}</div><div><h3>أصعب</h3>${ram()?'<p>في رمضان نزيد الدقة، لا السرعة.</p>':ul([k.hard,...(g.hardL||[g.hard]).slice(0,2)])}</div></div>
<div class="sx"><h2>السلامة</h2>${ul(safe)}</div>
<div class="sx"><h2>بطاقة ملاحظة</h2><table class="obs"><thead><tr><th>أبحث عن</th><th>نعم</th><th>أحيانًا</th><th>ليس بعد</th></tr></thead><tbody>${cue.map(c=>`<tr><td>${e(c)}</td><td></td><td></td><td></td></tr>`).join('')}</tbody></table></div>
${cls()?'':`<div class="sx"><h2>خطة بديلة إذا أُغلق الملعب</h2><p class="gl">${S.m==='tufula'?'«رحلة إلى الغابة» داخل الفصل: حكاية يتحرك الأطفال مع أحداثها في أماكنهم.':'نشاط «حلّل الموقف» على السبورة، ثم <a href="'+UP+'tahaddiyat/?m='+S.m+'&n=riyada">تحدٍّ رياضي متدرّج</a> على الشاشة.'}</p></div>`}`;
 const u=link();try{history.replaceState(null,'',u.slice(u.indexOf('?')))}catch(e){}
 $('#wa').href='https://wa.me/?text='+encodeURIComponent(title()+' ('+sub()+')\n'+L.map(x=>AR(x.m)+' د · '+x.t+': '+x.b).join('\n')+'\n'+u+D.chl);
 $('#ed').onclick=()=>{halt();OUT.hidden=true;ST.hidden=false;try{history.replaceState(null,'',location.pathname)}catch(e){}ST.scrollIntoView({block:'start'})};
 OUT.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{const k=b.dataset.r,y=scrollY;halt();I[k]=((I[k]||0)+1)%P[k].length;draw();scrollTo(0,y);OUT.querySelector(`[data-r=${k}]`)?.focus({preventScroll:true})});$('#rn').onclick=()=>play(L,0)};
/* عدّاد الحصة: ينتقل بين الخطوات، ويحسب من الساعة */
let ac;const beep=()=>{try{ac??=new(window.AudioContext||webkitAudioContext)();ac.resume();const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=880;g.gain.setValueAtTime(.25,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.7);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+.7)}catch(e){}};
let lock=null;const halt=()=>{clearInterval(run);run=null;lock?.release?.().catch(()=>{});lock=null;const r=$('#run');if(r)r.hidden=true;OUT.querySelectorAll('.now').forEach(x=>x.classList.remove('now'))};
const play=(L,i)=>{halt();if(i>=L.length){beep();const r=$('#run');r.hidden=false;r.querySelector('strong').textContent='✓';r.querySelector('span').textContent='انتهت الحصة. أحسنتم!';const b=r.querySelector('button');b.textContent='أغلق';b.onclick=halt;return}
 beep();navigator.wakeLock?.request('screen').then(l=>{if(run)lock=l;else l.release()}).catch(()=>{});const r=$('#run'),c=OUT.querySelector(`[data-i="${i}"]`),end=Date.now()+L[i].m*6e4;c.classList.add('now');r.hidden=false;r.querySelector('span').textContent=L[i].t+': '+L[i].b;const b=r.querySelector('button');b.textContent=i+1<L.length?'التالي':'إنهاء';b.onclick=()=>play(L,i+1);
 const tick=()=>{const s=Math.max(0,Math.ceil((end-Date.now())/1000));r.querySelector('strong').textContent=AR(Math.floor(s/60))+':'+AR(String(s%60).padStart(2,'0'));if(!s)play(L,i+1)};run=setInterval(tick,250);tick();c.scrollIntoView({block:'center',behavior:'smooth'})};
const build=(keep)=>{P=pool();if(!keep){I={};for(const k in P)I[k]=Math.floor(Math.random()*P[k].length)}ST.hidden=true;OUT.hidden=false;draw()};
$('#go').onclick=()=>{build();$('#ht').focus({preventScroll:true});OUT.scrollIntoView({block:'start'})};
const u=new URLSearchParams(location.search).get('i');if(u){const v=u.split('.').map(x=>Math.abs(parseInt(x))||0);['W','G','Q','K','C','T','B'].forEach((k,n)=>I[k]=v[n]||0);build(true)}
window.HB={pool,S,phases,set:o=>{Object.assign(S,o);build()}}})();

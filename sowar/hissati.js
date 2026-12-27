/* «جهّز حصتي»: يبني حصة كاملة من hissa.js (يكتبه hissati.py من hissati.txt ومن ألعاب اللوح). لا يرسل شيئًا، والرابط يحمل الاختيارات */
(()=>{const D=HISSA,$=s=>document.querySelector(s),AR=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]),ST=$('#st'),OUT=$('#out'),UP='../';
const NAME={tufula:'طفولة',ibtidai:'ابتدائي',idadi:'إعدادي',thanawi:'ثانوي'},IX={tufula:0,ibtidai:1,idadi:2,thanawi:3},NET=['taira','risha'],TACT=['qadam','salla','yad'];
const S=IKH(ST,'kh.hissa',c=>{const t=c.m==='tufula';ST.querySelectorAll('[data-tf]').forEach(e=>e.hidden=(e.dataset.tf==='1')!==t);ST.querySelector('[data-g=k]').closest('section').hidden=c.p==='c'});
const fem=()=>S.j==='banat';
const F=t=>!fem()?t:t.replace(/زميل غير مراقَب/g,'زميلة غير مراقَبة').replace(/الزميل الخالي/g,'الزميلة الخالية').replace(/زميله/g,'زميلتها').replace(/الطالب(?=[\s،.]|$)/g,'الطالبة').replace(/الطفل(?=[\s،.]|$)/g,'الطفلة').replace(/الطلاب/g,'الطالبات').replace(/طلابك/g,'طالباتك').replace(/اللاعبين/g,'اللاعبات');
/* أفعال الأهداف والأدوار تعود كلها على الطالبة. أما الشرح ففاعله المعلم أو الفريق، فلا يتغيّر */
const V=t=>!fem()?t:F(t.replace(/(^|\s)أن ي/g,'$1أن ت').replace(/ وي/g,' وت').replace(/ثم ي/g,'ثم ت').replace(/^ي/,'ت'));
/* الأنواع: لعبة تكشف المشكلة ثم المهارة (الألعاب الهجومية)، أو المهارة ثم اللعبة (الشبكة وألعاب القوى واللياقة والطفولة) */
/* الإحماء ١٠ دقائق بأربع مراحل، وللطفولة ٥ دقائق (C)، كما في دليل حكومة ACT لعمر ٣ إلى ٥: Five minutes */
const TIME={T:{30:[10,4,2,5,5,4],40:[10,6,3,7,9,5],45:[10,7,3,8,11,6]},S:{30:[10,5,4,2,5,4],40:[10,7,6,3,9,5],45:[10,8,7,3,11,6]},C:{30:[5,6,5,3,7,4],40:[5,7,7,3,12,6],45:[5,8,8,3,15,6]}},WT=()=>S.m==='tufula'?[2,1,1,1]:[3,2,2,3];
const rs=(k,c='')=>`<img class="ic rsm ${c}" src="${UP}sowar/r-${D.r[k]}.webp" width="96" height="96" alt="">`,Hd=(k,t,n=2)=>`<h${n}>${rs(k,'hi')}${t}</h${n}>`;
const TI=t=>rs(/كر/.test(t)?'kura':/أقماع/.test(t)?'cone':/أطواق/.test(t)?'hoop':/صافرة/.test(t)?'whistle':/شبكة/.test(t)?'net':/مضارب/.test(t)?'risha':/ورق/.test(t)?'mulahaza':/عصا/.test(t)?'quwa':'adawat');
const COL={W:['#FFB347','#A65A00'],G:['#C6F24E','#4F7A00'],Q:['#5BB8FF','#1763B8'],K:['#4FD8C4','#0B7568'],R:['#FFD34D','#8A6500'],C:['#C9A6FF','#6A42C2']};
const cls=()=>S.p==='c',lvl=()=>IX[S.m],tools=()=>cls()?'':S.k.join(''),
/* ألعاب الكرة بلا كرات لا معنى لها: نبني حصة لياقة ونقول ذلك */
noBall=()=>S.m!=='tufula'&&!cls()&&[...TACT,'taira'].includes(S.a)&&!S.k.includes('k'),act=()=>S.m==='tufula'?S.b:noBall()?'liyaqa':S.a;
const fit=x=>x.s.includes(lvl())&&x.p.includes(cls()?'c':'m')&&[...x.k].every(c=>tools().includes(c));
const pool=()=>{const a=act(),W=D.ihma.filter(fit),C=D.tahdia.filter(fit);let K=((cls()&&S.m!=='tufula')?D.mahara.fasl:D.mahara[a]||[]).filter(fit),G=[];
 if(S.m==='tufula'){G=(D.luba[a]||[]).filter(fit);if(!K.length)K=D.mahara.haraka.filter(fit);if(!G.length)G=D.luba.haraka.filter(fit)}
 else if(cls())G=D.luba.fasl.filter(fit);else if(D.luba[a])G=D.luba[a].filter(fit);
 else G=D.alaab.filter(g=>g.s.includes(lvl())&&(TACT.includes(a)?!g.sp&&(g.y!=='shot'||a==='yad'):g.sp===a)&&[...g.k].every(c=>tools().includes(c)||c==='q'||NET.includes(a)));/* الأقماع لها بديل: أي علامة */
 if(!cls()&&!G.length)G=D.luba.hurra.filter(fit);if(!K.length)K=D.mahara.liyaqa.filter(fit);
 const Q=S.m==='tufula'?D.sual.tufula:TACT.includes(a)&&!cls()?D.sual.hujum:D.sual.mahara;
 const J=D.mafasil.filter(fit),E=D.itala.filter(fit);let X=((cls()&&S.m!=='tufula')?D.khas.fasl:D.khas[a]||[]).filter(fit);if(!X.length)X=(S.m==='tufula'?D.khas.haraka:D.khas.liyaqa).filter(fit);
 return{W,J,E,X,G,Q,K,C,T:D.istratijiya.filter(x=>x.s.includes(lvl())),B:D.badil.filter(x=>x.s.includes(lvl()))}};
let P,I={},run=null;const at=k=>P[k][(I[k]||0)%P[k].length],e=t=>{const s=document.createElement('i');s.textContent=t;return s.innerHTML};
const tact=()=>TACT.includes(act())&&S.m!=='tufula'&&!cls();
const phases=()=>{const T=tact(),t=TIME[S.m==='tufula'?'C':T?'T':'S'][+S.t],g=at('G'),k=at('K'),c=at('C'),gl=g.u?`المبدأ: ${e(g.pr)}. جولة قصيرة، ثم نوقف اللعب عند أول مشكلة ونسأل. <a href="${UP}alaab/${g.u}/">شاهدها بالحركة</a>`:e(g.d);
 const li=(k,m,t,b,d)=>({k,m,t,b,d}),hard=x=>'<span>أضف:</span> <span>'+e(x)+'</span>';
 const sk=li('K',0,T?'تدريب المهارة':'المهارة خطوة خطوة',k.n,e(k.d)),q=li('Q',0,'اسأل طلابك',at('Q'),'سؤال واحد، ودقيقة تفكير، ثم إجابتان.');
 const wm=WT(),W4=[['W','تسخين عام','flame',1],['J','تحريك المفاصل','mafasil',3],['E','إطالة متحركة','shams',2],['X','إحماء خاص بالنشاط',act(),act()==='qadam'?4:0]].map(([k,t,r,g],i)=>({k,m:wm[i],t,b:F(at(k).n),d:F(e(at(k).d)),r,g})),wl=li('W',0,'إحماء','أربع مراحل تتدرّج','من الحركة السهلة إلى حركة الدرس نفسها.');wl.sub=W4;
 const L=T?[wl,li('G',0,'لعبة تكشف المشكلة',g.n,gl),q,sk,li('R',0,'عودة إلى اللعب',g.n+' من جديد',hard(g.hard)),li('C',0,'تهدئة وختام',c.n,e(c.d))]:[wl,sk,li('R',0,'المهارة بتدرّج','نرفع المستوى',e(k.hard)),q,li('G',0,'لعبة تطبيقية',g.n,gl),li('C',0,'تهدئة وختام',c.n,e(c.d))];
 L.forEach((x,i)=>{x.m=t[i];x.b=F(x.b);x.t=F(x.t);x.d=fem()?x.d.replace(/>[^<]+|^[^<]+/g,F):x.d});return L};
const R='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.3 6M20 5v6h-6"/></svg>',ul=L=>'<ul>'+L.map(x=>`<li>${e(F(x))}</li>`).join('')+'</ul>';
const title=()=>cls()&&S.m!=='tufula'&&!['liyaqa','quwa'].includes(S.a)?'حصة '+D.nashat[S.a]+' داخل الفصل':'حصة '+D.nashat[act()];
const sub=()=>[NAME[S.m]+' '+(S.m==='tufula'?'':fem()?'بنات':'بنين'),cls()?'داخل الفصل':'ملعب أو صالة',AR(S.t)+' دقيقة'].map(x=>x.trim()).join(' · ');
const link=()=>{const u=new URLSearchParams({m:S.m,j:S.j,a:S.a,b:S.b,p:S.p,t:S.t,k:S.k.join('.'),i:['W','G','Q','K','C','T','B','J','E','X'].map(k=>I[k]||0).join('.')});return D.url+'?'+u};
const kit=()=>{const g=at('G'),L=new Set(g.tools||[]);if(!cls()){for(const x of [at('W'),at('X'),at('K'),g]){const k=x.k||'';if(!g.tools||x!==g){if(k.includes('k')&&![...L].some(t=>/كر/.test(t)))L.add('كرات خفيفة');if(k.includes('q')&&![...L].some(t=>/أقماع/.test(t)))L.add('أقماع');if(k.includes('t')&&![...L].some(t=>/أطواق/.test(t)))L.add('أطواق')}}if(NET.includes(act())){if(![...L].some(t=>/شبكة/.test(t)))L.add('شبكة أو حبل');if(act()==='risha'&&![...L].some(t=>/مضارب/.test(t)))L.add('مضارب وريش')}if(act()==='quwa'){if(/عصا/.test(at('K').d+g.d)||/العصا/.test(at('K').n))L.add('عصا تتابع');if(at('K').n==='الوثب الطويل')L.add('مرتبة أو حفرة رمل')}}else L.add('ورق وأقلام');if(![...L].some(x=>/صافرة/.test(x))&&!cls())L.add('صافرة');return[...L]};
const draw=()=>{const L=phases(),g=at('G'),k=at('K'),b=at('B'),t=at('T'),T=tact(),PI={W:'flame',G:act()in D.r?act():'kura',Q:'soal',K:'khatawat',R:'badil',C:'tahdia'},own={G:'G',Q:'Q',K:'K',C:'C'};
 const goal=V(T&&g.u?g.g[lvl()-1]:k.g),cue=k.c,safe=[...(cls()?D.salama.c:D.salama.m),...(act()==='quwa'&&!cls()?D.salama.quwa:[])];
 OUT.innerHTML=`<button class="op" id="ed">عدّل الاختيارات</button><h2 class="ht" id="ht" tabindex="-1">${title()}</h2><p class="nt">${sub()}</p>${noBall()?`<p class="nt">${D.nashat[S.a]} تحتاج إلى كرات. لم تخترها، فهذه حصة لياقة وحركة.</p>`:""}<div class="run" id="run" hidden role="timer"><strong></strong><span></span><button></button></div>
<div class="bar5" aria-hidden="true">${L.map(x=>`<i style="--k:${COL[x.k][0]};flex:${x.m}"></i>`).join('')}</div>
<div class="sx">${Hd('hadaf','الهدف')}<p class="gl">${e(goal)}</p></div><div class="sx">${Hd('khatawat','خطوات الحصة')}<div class="tl">${L.map((x,i)=>`<div class="ph1" data-i="${i}" style="--k:${COL[x.k][0]};--kd:${COL[x.k][1]}"><em>${rs(PI[x.k])}${AR(x.m)}<small>${x.m>10?'دقيقة':x.m===2?'دقيقتان':'دقائق'}</small></em><span><small class="t">${x.t}</small><b>${e(x.b)}</b></span>${own[x.k]&&P[x.k].length>1?`<button data-r="${x.k}" aria-label="غيّر ${x.t}">${R}</button>`:'<span></span>'}<p>${x.d}</p>${x.sub?`<ol class="w4">${x.sub.map((y,j)=>`<li data-i="${i}.${j}">${S.j==='banin'&&!cls()&&S.m!=='tufula'&&y.g?`<img class="pc" src="${UP}sowar/ihma${y.g}.webp" width="400" height="299" alt="">`:`<span class="pc">${rs(y.r)}</span>`}<small class="t">${AR(j+1)}. ${y.t} · ${y.m===1?'دقيقة':y.m===2?'دقيقتان':AR(y.m)+' دقائق'}</small><b>${e(y.b)}</b><p>${y.d}</p>${P[y.k].length>1?`<button data-r="${y.k}" aria-label="غيّر ${y.t}">${R}</button>`:''}</li>`).join('')}</ol>`:''}</div>`).join('')}</div></div>
<div class="act np"><button class="gx" id="rn">شغّل الحصة</button><button class="op" onclick="print()">اطبعها</button><a class="wa" id="wa" target="_blank" rel="noopener">${D.wa}أرسلها لزميل</a></div>
<div class="sx">${Hd('adawat','الأدوات')}<div class="tgs">${kit().map(x=>`<span>${TI(x)}${e(x)}</span>`).join('')}</div>${g.tools?`<p class="nt">العدد لمجموعة واحدة، فاضربه في عدد المجموعات.${tact()&&!S.k.includes('q')?' وبدل الأقماع: زجاجات بلاستيك أو أي علامة آمنة.':''}</p>`:''}</div>
<div class="sx two"><div>${Hd('istratijiya','الاستراتيجية: '+e(t.n),3)}<p>${e(F(t.d))}</p><button class="op np" data-r="T">استراتيجية أخرى</button></div><div>${Hd('dawr','دور من لا يشارك: '+e(b.n),3)}<p>${e(V(b.d))}</p><button class="op np" data-r="B">دور آخر</button></div>
<div>${Hd('ashal','أسهل',3)}${ul([k.easy,...(g.easyL||[g.easy]).slice(0,2)])}</div><div>${Hd('asab','أصعب',3)}${ul([k.hard,...(g.hardL||[g.hard]).slice(0,2)])}</div></div>
<div class="sx">${Hd('salama','السلامة')}${ul(safe)}</div>
<div class="sx">${Hd('mulahaza','بطاقة ملاحظة')}<table class="obs"><thead><tr><th>أبحث عن</th><th>نعم</th><th>أحيانًا</th><th>ليس بعد</th></tr></thead><tbody>${cue.map(c=>`<tr><td>${e(c)}</td><td></td><td></td><td></td></tr>`).join('')}</tbody></table></div>
${cls()?'':`<div class="sx">${Hd('madrasa','خطة بديلة إذا أُغلق الملعب')}<p class="gl">${S.m==='tufula'?'«رحلة إلى الغابة» داخل الفصل: حكاية يتحرك الأطفال مع أحداثها في أماكنهم.':'نشاط «حلّل الموقف» على السبورة، ثم <a href="'+UP+'tahaddiyat/?m='+S.m+'&n=riyada">تحدٍّ رياضي متدرّج</a> على الشاشة.'}</p></div>`}`;
 const u=link();try{history.replaceState(null,'',u.slice(u.indexOf('?')))}catch(e){}
 $('#wa').href='https://wa.me/?text='+encodeURIComponent(title()+' ('+sub()+')\n'+L.map(x=>AR(x.m)+' د · '+x.t+': '+(x.sub?x.sub.map(y=>y.b).join('، '):x.b)).join('\n')+'\n'+u+D.chl);
 $('#ed').onclick=()=>{halt();OUT.hidden=true;ST.hidden=false;try{history.replaceState(null,'',location.pathname)}catch(e){}ST.scrollIntoView({block:'start'})};
 OUT.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{const k=b.dataset.r,y=scrollY;halt();I[k]=((I[k]||0)+1)%P[k].length;draw();scrollTo(0,y);OUT.querySelector(`[data-r=${k}]`)?.focus({preventScroll:true})});$('#rn').onclick=()=>play(L.flatMap((x,i)=>x.sub?x.sub.map((y,j)=>({...y,i:i+'.'+j,t:'إحماء، '+y.t})):[{...x,i}]),0)};
/* عدّاد الحصة: ينتقل بين الخطوات، ويحسب من الساعة */
let ac;const beep=()=>{try{ac??=new(window.AudioContext||webkitAudioContext)();ac.resume();const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=880;g.gain.setValueAtTime(.25,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.7);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+.7)}catch(e){}};
let lock=null;const halt=()=>{clearInterval(run);run=null;lock?.release?.().catch(()=>{});lock=null;const r=$('#run');if(r)r.hidden=true;OUT.querySelectorAll('.now').forEach(x=>x.classList.remove('now'))};
const play=(L,i)=>{halt();if(i>=L.length){beep();const r=$('#run');r.hidden=false;r.querySelector('strong').textContent='✓';r.querySelector('span').textContent='انتهت الحصة. أحسنتم!';const b=r.querySelector('button');b.textContent='أغلق';b.onclick=halt;return}
 beep();navigator.wakeLock?.request('screen').then(l=>{if(run)lock=l;else l.release()}).catch(()=>{});const r=$('#run'),c=OUT.querySelector(`[data-i="${L[i].i}"]`),end=Date.now()+L[i].m*6e4;c.classList.add('now');r.hidden=false;r.querySelector('span').textContent=L[i].t+': '+L[i].b;const b=r.querySelector('button');b.textContent=i+1<L.length?'التالي':'إنهاء';b.onclick=()=>play(L,i+1);
 const tick=()=>{const s=Math.max(0,Math.ceil((end-Date.now())/1000));r.querySelector('strong').textContent=AR(Math.floor(s/60))+':'+AR(String(s%60).padStart(2,'0'));if(!s)play(L,i+1)};run=setInterval(tick,250);tick();c.scrollIntoView({block:'center',behavior:'smooth'})};
const build=(keep)=>{P=pool();if(!keep){I={};for(const k in P)I[k]=Math.floor(Math.random()*P[k].length)}ST.hidden=true;OUT.hidden=false;draw()};
$('#go').onclick=()=>{build();$('#ht').focus({preventScroll:true});OUT.scrollIntoView({block:'start'})};
const u=new URLSearchParams(location.search).get('i');if(u){const v=u.split('.').map(x=>Math.abs(parseInt(x))||0);['W','G','Q','K','C','T','B','J','E','X'].forEach((k,n)=>I[k]=v[n]||0);build(true)}
window.HB={pool,S,phases,set:o=>{Object.assign(S,o);build()}}})();

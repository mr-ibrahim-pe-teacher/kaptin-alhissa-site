/* سلّم التحديات: مرحلة ← نوع ← طريقة لعب، ثم أسئلة تصعد من السهل إلى الصعب. الأسئلة في asila.js (يكتبه sullam.py) */
(()=>{const {AR,beep,count,mix,$}=TV,T=document.querySelector('.tv'),B=ASILA,ST=document.getElementById('st'),PL=document.getElementById('pl');
const LV=['','سهل','متوسط','صعب'],PTS=['','نقطة','نقطتان','٣ نقاط'],TEAM=['الصقور','النجوم'],TYPES=['haraka','riyada','thaqafa','alam','awasim','ramadan'],SEC={tufula:20,ibtidai:15,idadi:12,thanawi:10};
/* الاختيارات: تُحفظ على الجهاز، والرابط ?m=&n= يسبقها */
const S=IKH(ST,'kh.sullam',c=>{for(const b of ST.querySelectorAll('[data-f]'))b.textContent=c.j==='banat'?b.dataset.f:b.dataset.b});
const fem=()=>S.j==='banat',G=(m,f)=>fem()?f:m;
/* الأسئلة الأخيرة لا تعود قريبًا */
let seen=[];try{seen=JSON.parse(localStorage.getItem('kh.asila'))||[]}catch(e){}
const mark=q=>{seen=[...seen.filter(x=>x!==q),q].slice(-240);try{localStorage.setItem('kh.asila',JSON.stringify(seen))}catch(e){}};
const make=(t,lv,used)=>{const L=mix(B[t][S.m][lv-1]).filter(x=>!used.has(t+x[0])).sort((a,b)=>seen.indexOf(t+a[0])-seen.indexOf(t+b[0]));const x=L[0];if(!x)return null;used.add(t+x[0]);mark(t+x[0]);const n=S.m==='tufula'?2:3;
 if(t==='haraka')return{t,lv,n:x[0],d:x[1],s:x[2],a:x[3]};
 if(t==='alam'||t==='awasim'){const o=mix(B[t][S.m].flat().filter(y=>y[1]!==x[1])).slice(0,n).map(y=>y[1]);return{t,lv,fl:t==='alam'?x[0]:'',q:t==='alam'?'علم أي دولة؟':'ما عاصمة '+x[0]+'؟',ok:x[1],o:mix([x[1],...o])}}
 return{t,lv,q:x[0],ok:x[1],o:mix(x.slice(1))}};
let R=[],i=0,s=[0,0],turn=0,stole=0,stop=()=>{},good=0;
const btn=(t,f,c='')=>{const b=document.createElement('button');b.textContent=t;b.onclick=f;b.className=c;return b},P=(...b)=>$('.pb').replaceChildren(...b);
const scr=(...h)=>{$('.scr').innerHTML=h.join('')},sc=()=>{const X=T.querySelector('.sc2');if(!X)return;X.querySelectorAll('span').forEach((x,k)=>{x.querySelector('b').textContent=AR(s[k]);x.classList.toggle('on',k===turn&&R[i]?.t!=='haraka')})};
const ladder=()=>{document.getElementById('ld').innerHTML=R.map((q,k)=>`<i class="${k<i?'d':k===i?'n':''}" style="height:${28+k*(72/(R.length-1))}%"></i>`).join('');const z=[1,2,3].filter(l=>R.some(q=>q.lv===l));const e=document.getElementById('lz');e.style.gridTemplateColumns=z.map(l=>R.filter(q=>q.lv===l).length+'fr').join(' ');e.innerHTML=z.map(l=>`<span${R[i]?.lv===l?' class="on"':''}>${LV[l]}</span>`).join('')};
const head=()=>S.w==='fr'?`<div class="sc2"><span>${TEAM[0]}<b></b></span><u class="tm" role="timer"></u><span>${TEAM[1]}<b></b></span></div>`:`<u class="tm one" role="timer"></u>`;
const tick=n=>$('.tm').textContent=AR(n);
const start=()=>{const from=+S.l,plan=from===1?[1,1,1,1,2,2,2,2,3,3]:from===2?[2,2,2,2,3,3,3,3]:[3,3,3,3],used=new Set();let bag=[];R=plan.map(l=>{if(S.n!=='mix')return make(S.n,l,used);if(!bag.length)bag=mix(TYPES);return make(bag.pop(),l,used)}).filter(Boolean);i=0;s=[0,0];good=0;ST.hidden=true;PL.hidden=false;show();PL.scrollIntoView({block:'start'})};
const show=()=>{stop();stole=0;turn=i%2;ladder();const q=R[i];T.dataset.m='';T.dataset.t=q.t;
 if(q.t==='haraka'){scr(head(),`<p class="qn">${LV[q.lv]} · ${PTS[q.lv]}</p><p class="big"></p><p class="how"></p><p class="ask"></p>`);$('.big').textContent=q.n;$('.how').textContent=q.d;$('.ask').textContent=q.a;tick(q.s);sc();P(btn('ابدأ العدّاد',e=>{e.target.disabled=true;beep(990,.4);stop=count(q.s,tick,()=>judge(q))}),btn('تخطَّ العدّاد',()=>{stop();judge(q)},'alt'));return}
 scr(head(),`<p class="qn">${LV[q.lv]} · ${PTS[q.lv]}${S.w==='fr'?' · الدور على '+TEAM[turn]:''}</p>`,q.fl?`<img class="flg" src="../sowar/alam/${q.fl}.svg" width="240" height="180" alt="علم دولة">`:'',`<p class="big q"></p><div class="an"></div><p class="ask" aria-live="polite"></p>`);$('.big').textContent=q.q;
 q.o.forEach((o,k)=>{const b=btn('',()=>pick(b,o));b.append(Object.assign(document.createElement('i'),{textContent:AR(k+1)}),o);$('.an').append(b)});sc();
 if(S.w==='saf'){$('.ask').textContent=G('قفوا عند رقم إجابتكم، أو ارفعوه بأصابعكم','قفن عند رقم إجابتكن، أو ارفعنه بأصابعكن');P(btn('اكشف الإجابة',()=>reveal(0)))}else P();
 stop=count(S.w==='saf'?20:SEC[S.m],tick,()=>S.w==='saf'?0:miss())};
const pick=(b,o)=>{const q=R[i];if(S.w==='saf')return reveal(0);stop();if(o===q.ok){if(S.w==='fr')s[turn]+=q.lv;else s[0]+=q.lv;good++;beep(990,.35);return reveal(1)}b.disabled=true;b.classList.add('no');beep(220,.3);miss()};
/* في مسابقة الفريقين تنتقل الفرصة إلى الفريق الآخر مرة واحدة */
const miss=()=>{stop();if(S.w==='fr'&&!stole){stole=1;turn=1-turn;sc();$('.qn').textContent='الفرصة الآن ل'+(turn?'لنجوم':'لصقور');stop=count(SEC[S.m],tick,miss);return}reveal(-1)};
const reveal=v=>{stop();$('.tm').textContent=v>0?'✓':'';T.dataset.m='end';const q=R[i];$('.an').querySelectorAll('button').forEach(b=>{b.disabled=true;if(b.lastChild.textContent===q.ok)b.classList.add('ok')});$('.ask').textContent=v>0?(S.w==='fr'?'إجابة صحيحة لفريق '+TEAM[turn]:G('أحسنتَ!','أحسنتِ!')):'الإجابة: '+q.ok;sc();P(btn(i+1<R.length?'التالي':'النتيجة',next))};
const judge=q=>{stop();$('.tm').textContent='';T.dataset.m='end';const g=(a,b)=>()=>{s[0]+=a*q.lv;s[1]+=b*q.lv;good+=a||b?1:0;next()};if(S.w==='fr')P(btn('نقاط '+TEAM[0],g(1,0)),btn('نقاط '+TEAM[1],g(0,1)),btn('للفريقين معًا',g(1,1),'alt'));else P(btn('نجح التحدي',g(1,0)),btn('نحاول لاحقًا',g(0,0),'alt'))};
const next=()=>{const a=R[i].lv;i++;if(i>=R.length)return end();if(R[i].lv>a)rest();else show()};
/* استراحة حركة قصيرة بين المستويين. وفي رمضان حركتها هادئة */
const rest=()=>{ladder();T.dataset.m='';const calm=S.n==='ramadan'||S.n==='haraka',m=calm?['تنفّس البالون','شهيق هادئ من الأنف، ثم زفير طويل. ٥ مرات.']:mix(B.haraka[S.m][0])[0];scr(`<p class="qn">استراحة قبل المستوى ${R[i].lv===2?'المتوسط':'الصعب'}</p><p class="big"></p><p class="how"></p><p class="ask">${S.w==='fr'?TEAM[0]+' '+AR(s[0])+' · '+TEAM[1]+' '+AR(s[1]):''}</p>`);$('.big').textContent=m[0];$('.how').textContent=m[1];P(btn('اصعد إلى المستوى '+(R[i].lv===2?'المتوسط':'الصعب'),show))};
const end=()=>{stop();ladder();beep(990,.6);T.dataset.m='end';const all=R.reduce((a,q)=>a+q.lv,0);let t,h;
 if(S.w==='fr'){t=s[0]===s[1]?'تعادل! أحسن الفريقان':'الفائز: '+TEAM[s[0]>s[1]?0:1];h=TEAM[0]+' '+AR(s[0])+' · '+TEAM[1]+' '+AR(s[1])+'. صافحوا بعضكم الآن.'}
 else if(S.w==='saf'&&S.n!=='haraka'){t='وصلتم إلى القمة!';h=AR(R.length)+' خطوات على السلّم. أي سؤال كان أصعب؟'}
 else{t=AR(s[0])+' من '+AR(all)+' نقطة';h=s[0]>=all*.8?G('أنت جاهز لمستوى أعلى.','أنتِ جاهزة لمستوى أعلى.'):G('جرّب مرة أخرى، فالأسئلة تتغيّر.','جرّبي مرة أخرى، فالأسئلة تتغيّر.')}
 scr('<p class="qn">نهاية التحدي</p><p class="big fin"></p><p class="how"></p>');$('.big').textContent=t;$('.how').textContent=h;P(btn('تحدٍّ جديد',start),btn('غيّر الاختيارات',back,'alt'))};
const back=()=>{stop();PL.hidden=true;ST.hidden=false;ST.scrollIntoView({block:'start'})};
document.getElementById('go').onclick=start;document.getElementById('bk').onclick=back})();

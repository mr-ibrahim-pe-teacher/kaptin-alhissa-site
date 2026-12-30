/* «لوح الحصة»: ٤٠ دقيقة من lawh_d.js (يكتبه lawh.py من lawh.txt). المعلم يختار، ولا شيء عشوائي. لا يرسل شيئًا، والرابط يحمل الاختيارات */
(()=>{let D=LAWH;const DB=LAWH,$=s=>document.querySelector(s),AR=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]),ST=$('#st'),OUT=$('#out');
const NAME={ibtidai:'ابتدائي',idadi:'إعدادي',thanawi:'ثانوي'},IX={ibtidai:1,idadi:2,thanawi:3},e=t=>{const s=document.createElement('i');s.textContent=t;return s.innerHTML};
const rs=(k,c='')=>`<img class="ic rsm ${c}" src="../sowar/r-${D.r[k]}.webp" width="96" height="96" alt="">`;
let N=28,H=null,sk='',C={},tab=0,S;
/* بنات: نسخة مؤنثة من المحتوى كله، من قاموس D.f الذي يكتبه lawh.py */
const deep=x=>typeof x==='string'?DB.f[x]||x:Array.isArray(x)?x.map(deep):x&&typeof x==='object'?Object.fromEntries(Object.entries(x).map(([k,v])=>[k,deep(v)])):x;let DG;
const banat=()=>S.j==='banat',J=(m,f)=>banat()?f:m,jins=()=>{D=banat()?DG||(DG={...DB,...Object.fromEntries(['rukn','sihhi','ijtimai','amma','khitam','mahara'].map(k=>[k,deep(DB[k])]))}):DB};
const NOW={taira:'shabaka',risha:'shabaka',quwa:'quwa',jimbaz:'jimbaz'},GG=k=>k==='H'?D.sihhi[S.a]||D.sihhi.amm:[...D.ijtimai[NOW[S.a]||'hujum'],...D.ijtimai.amm],AA=()=>[...M().a,...(M().khas?[]:D.amma[NOW[S.a]||'hujum'])];
/* اسم الأداة المعدودة: كرة أو ريشة أو عصا، أو لا شيء في الجري والوثب */
const AD=()=>{const w=M().wahda;return w?w[0]==='-'?null:w:S.a==='jimbaz'?['مرتبة واحدة','مرتبتين','مراتب','مرتبة']:S.a==='risha'?['ريشة واحدة','ريشتين','ريش','ريشة']:['كرة واحدة','كرتين','كرات','كرة']},ad=n=>{const w=AD();return n===1?w[0]:n===2?w[1]:AR(n)+' '+(n<11?w[2]:w[3])};
const lv=()=>IX[S.m],M=()=>D.mahara[S.a].find(x=>x.id===sk);
function skills(){const L=D.mahara[S.a].filter(x=>x.ism[1].includes(lv()));if(!L.some(x=>x.id===sk))sk=L[0].id;
 $('#lhm').innerHTML=L.map(x=>`<button class="o" data-s="${x.id}" aria-pressed="${x.id===sk}">${e(x.ism[0])}</button>`).join('');$('#lhm').querySelectorAll('button').forEach(b=>b.onclick=()=>{sk=b.dataset.s;skills()});hv()}
/* عدد الأدوات المتاحة: null = تكفي الجميع */
const hv=()=>{const w=AD();$('#lhq').hidden=!w;if(w)$('#lhqt').textContent={كرات:'الكرات المتاحة',ريش:'الريش المتاح',مراتب:'المراتب المتاحة',حبال:'الحبال المتاحة'}[w[2]]||w[2]+' متاحة';$('#lhh').textContent=H===null?'تكفي':AR(H)};document.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>{const d=+b.dataset.h;H=H===null?(d<0?Math.max(1,Math.ceil(N/2)-1):null):H+d;if(H!==null&&H>N)H=null;if(H!==null&&H<1)H=1;hv()});
const num=v=>{N=Math.min(60,Math.max(6,v));$('#lhn').textContent=AR(N)};document.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>num(N+ +b.dataset.n));
const fit=L=>L.filter(x=>x.s.includes(lv())),cnt=(n,a,b,c)=>n===1?a+' واحد'+(a.endsWith('ة')?'ة':''):n===2?b:AR(n)+' '+(n<11?c:a);
IKH(ST,'kh.lawh',s=>{S=s;jins();skills()});
/* توزيع الطلاب: لا يبقى أحد خارج المجموعات. الزائدون ينضمّون واحدًا إلى كل مجموعة */
const dist=(z,b)=>{if(!AD())b=0;const tk=(q,G)=>q?` ${J('تحتاج','تحتاجين')} ${ad(G)}.`:'';
 if(z>=20){const q=b?Math.round(N/2):0;return['الجميع معًا.',b?H!==null&&H<q?` كل ما عندك: ${ad(H)}.`:tk(1,q):'']}
 let G=Math.max(1,Math.floor(N/z)),qs=0;if(b&&H!==null&&G*b>H){const g=Math.max(1,Math.floor(H/b));G=N/g>8?Math.min(G,H):g;qs=1}
 const r=Math.max(0,N-G*z),sz=z+Math.floor(r/G),x=r%G,f=z===6,W=n=>cnt(n,...(f?['ملعب','ملعبان','ملاعب']:['مجموعة','مجموعتان','مجموعات']));
 if(z===1&&!qs)return[J('كل طالب وحده، والكل يعمل معًا.','كل طالبة وحدها، والكل يعمل معًا.'),tk(b,G*b)];
 const t=x?`${W(G-x)} من ${AR(sz)}، و${W(x)} من ${AR(sz+1)}`:`${W(G)} من ${AR(Math.min(sz,N))}`;
 const ex=f&&(sz>z||x)&&!(qs&&sz>8)?NOW[S.a]==='shabaka'?` ${J('اللاعب الزائد يكمل','اللاعبة الزائدة تكمل')} أحد الفريقين.`:` ${J('اللاعب الزائد محايد يلعب مع من معه الكرة','اللاعبة الزائدة محايدة تلعب مع من معها الكرة')}.`:'';
 /* الأدوات أقل من المطلوب: مجموعات أكبر، ومن ليس معه أداة يؤدي الحركة نفسها بجواره، فلا يقف أحد */
 const kf=qs&&sz>z?` المتاح ${ad(H)}، ${z===1?J('ولا يكفي كل الطلاب، فقسمناهم مجموعات','ولا يكفي كل الطالبات، فقسمناهن مجموعات'):'ولا يكفي مجموعات من '+AR(z)+'، فكبّرناها'}. ${f?'العبوا على ملعب أوسع':S.a==='jimbaz'?'من ليس على المرتبة يثبت في وضع توازن بجوارها، والتبديل كل ٣٠ ثانية':J('من ليس معه أداة يؤدي الحركة نفسها بجوار زميله، والتبديل كل ٣٠ ثانية','من ليس معها أداة تؤدي الحركة نفسها بجوار زميلتها، والتبديل كل ٣٠ ثانية')}.`:'';
 return[t+'.'+ex,(kf&&f?kf:kf)||tk(b,G*b)]};
const opt=(k,L)=>{const i=Math.min(C[k]||0,L.length-1);return`<div class="lhc" role="group">${L.map((x,j)=>`<button data-c="${k}" data-i="${j}" aria-pressed="${j===i}">${e(x.n)}</button>`).join('')}</div>`},at=(k,L)=>L[Math.min(C[k]||0,L.length-1)];
const T=t=>e(t.replaceAll('{م}',M().ism[0])),P=[['W',10,'الإحماء','flame','#FFB347','#A65A00'],['A',13,'الهدف الأول','hadaf','#C6F24E','#4F7A00'],['H',6,'الهدف الثاني','heart','#FF8A7A','#B93A2B'],['J',6,'الهدف الثالث','sadaqa','#5BB8FF','#1763B8'],['K',5,'الختام','tahdia','#C9A6FF','#6A42C2']];
/* الأهداف برسومها وحدها، بلا كلمات (طلب الكابتن ٣٠ ديسمبر): كرة اللعبة المختارة، وقلب، ومصافحة. الاسم لقارئ الشاشة فقط */
const pic=i=>rs(i===1?S.a:P[i][3]),isG=i=>i>0&&i<4;
const who=(z,b)=>{const[t,q]=dist(z,b);return`<p class="lhw">${rs('users')}<span><b>الكل يشارك:</b> ${t}${q}</span></p>`};
/* النقاط: في الابتدائي رقم مشترك بلا فائز ولا خاسر (طلب الكابتن ٣٠ ديسمبر) */
const MUSH='في الابتدائي نجمع النقاط معًا، ونحاول زيادة رقمنا في الجولة الثانية، بلا فائز ولا خاسر.',nuq=()=>lv()===1?'نجمع نقاطنا معًا، ونحاول زيادة رقمنا في الجولة الثانية، بلا فائز ولا خاسر.':'جولتان، والأعلى نقاطًا يفوز بالجولة.',tan=x=>lv()===1&&!x.own&&/نقط|نقاط|ضد/.test(x.d)?MUSH:'';
const nqt=(a,b)=>`<p class="lhw">${rs('najma')}<span><b>النقاط:</b> ${a?e(a)+' ':''}${b}</span></p>`;
const active=x=>`<p class="lhd">${x.own?e(x.d):T(x.d)}</p>${x.z?who(x.z,x.b):''}${tan(x)?nqt('',tan(x)):''}<h3>الفروق الفردية</h3><div class="lh3"><div>${rs('ashal')}<b>يحتاج دعمًا</b><p>${T(x.easy)}</p></div><div>${rs('bolt')}<b>في المستوى</b><p>النشاط كما هو.</p></div><div>${rs('asab')}<b>متقدّم</b><p>${T(x.hard)}</p></div></div><p class="lhs">${rs('istratijiya')}<span><b>الاستراتيجية المقترحة: ${e(x.st)}.</b> ${e(x.why)}</span></p>`;
const goal=(t,i)=>`<p class="lhg">${pic(i)}<span>${T(t)}</span></p>`;
/* قالبان لكل هدف: هدف جاهز، أو المعلم يكتب تصوّره للنشاط واللوح يقترح الهدف وأنشطة قريبة بقواعد هنا، بلا اتصال ولا حفظ. وتنويه بالحدود يفتح «اسأل الكابتن» بالسؤال مكتوبًا دون إرسال (طلب الكابتن ٣٠ ديسمبر) */
let Q={};const KS=['A','H','J'],q=k=>Q[k]||(Q[k]={on:0,t:'',i:0}),TI={H:[['أثناء النشاط','مرتين على الأقل'],['بعد الجري','دون خطأ']],J:[['أثناء اللعب','في ٤ مواقف من ٥'],['أثناء النشاط','٣ مرات على الأقل']]};
const HZ=['في ٤ محاولات صحيحة من ٦','في ٦ محاولات صحيحة من ٨','في ٧ محاولات صحيحة من ١٠'],DHN=[['عند سؤال المعلم','دون خطأ'],['بعد مشاهدة نموذج','في محاولتين من ٣']];
const FI3L={التعاون:'يتعاون',الاحترام:'يحترم',التشجيع:'يشجّع',المشاركه:'يشارك',الالتزام:'يلتزم',المساعده:'يساعد',القياده:'يقود',التمرير:'يمرّر',الاستلام:'يستلم',التسديد:'يسدّد',التصويب:'يصوّب',الجري:'يجري',القفز:'يقفز',الرمي:'يرمي',المحافظه:'يحافظ',معرفه:'يعرف',قياس:'يقيس'};
const sigha=(t,k='A')=>{t=t.trim().replace(/\s+/g,' ').replace(/[.،؛]+$/,'').replace(/^(أن|ان)\s+/,'');let w=t.split(' '),v=w[0],F=S.j==='banat',B=v.replace(/[\u064b-\u0652]/g,'');const W=F?'الطالبة':'الطالب';
 if(/^(ال)?(طالب|طالبة|متعلم|متعلمة|تلميذ|تلميذة)$/.test(B)&&w[1]){w.shift();v=w[0];B=v.replace(/[\u064b-\u0652]/g,'')}
 const fi=FI3L[B.replace(/[أإآ]/g,'ا').replace(/ة$/,'ه')];if(fi){v=B=fi}
 const f=B.length>2&&(B[0]==='ي'||F&&B[0]==='ت'&&!/^ت..ي.$/.test(B));if(!f)return`أن ${F?'ت':'ي'}${k==='A'?'ؤدّي':'ُظهر'} ${W} ${w.join(' ')}`;
 let r=w.slice(1);if(/^(الطالب|الطالبة|المتعلم|المتعلمة|التلميذ|التلميذة)$/.test(r[0]||''))r.shift();return`أن ${F&&v[0]==='ي'?'ت'+v.slice(1):v} ${W}${r.length?' '+r.join(' '):''}`};
const DM=/[\u064b-\u0652]/g,SHZ={يجرون:'يجري',يرمون:'يرمي',يمشون:'يمشي',يؤدون:'يؤدي',يعدون:'يعدّ',يعدان:'يعدّ'},mufrad=w=>{const c=w.replace(DM,''),h=/^و(?=ي)/.test(c)?'و':'',x=c.slice(h.length);return SHZ[x]?h+SHZ[x]:/^ي.{2,}(ون|ان)$/.test(x)?h+x.slice(0,-2):w};
/* الفعل قد يأتي بعد «كل اثنين»: نبدأ الهدف من أول فعل. بلا فعل لا نؤلّف جملة ركيكة، بل نعرض أهداف اللوح */
const fil=t=>{const w=t.trim().split(/[.\n]/)[0].replace(/^(أن|ان)\s+/,'').split(/\s+/),c=w.map(x=>x.replace(DM,'').replace(/[،؛:]/g,'')),N0=c[0].replace(/[أإآ]/g,'ا').replace(/ة$/,'ه');if(FI3L[N0])return w.join(' ');const i=c.findIndex(x=>/^ي.{2,}/.test(x)&&!/^(يمين|يسار|يوم|يمنى|يسرى|يوميا)/.test(x)||S.j==='banat'&&x===c[0]&&/^ت.{2,}/.test(x)&&!/^ت..ي.$/.test(x));return i<0?'':w.slice(i).map(mufrad).join(' ')};
const iqtirah=k=>{const l=lv(),v=fil(q(k).t);if(!v){if(k==='A')return M().hadaf[l-1].map(x=>x.g);return GG(k).map(x=>[qurb(q(k).t,x.n+' '+x.g),x.g]).sort((a,b)=>b[0]-a[0]).map(x=>x[1]).slice(0,3)}
 /* فعل واحد لكل هدف: «يمرر الكرة ويتحرك» هدفان. ثم نضيف الناقص فقط (الشرط، المعيار) بحكم مدقّق الهدف نفسه */
 const Pz=v.split(/\s+(?:ثم\s+و?(?=ي)|و(?=ي.{2,}(?:\s|$)))/).map(x=>x.replace(/[،؛]$/,'')).filter(x=>x.length>3),z=(Pz.length?Pz:[v]).map(x=>qiyas(sigha(x,k))),kam=(b,sh,mi)=>{const f=fahs(b).parts;b=/بدقة/.test(b)&&!/[0-9٠-٩]/.test(b)?b.replace(/ ?بدقة/,''):b;const cr=/[0-9٠-٩]|مرتين|مرات|محاول|دون /.test(b),cd=f.cond,X=[b+(cd?'':' '+sh)+(cr?'':'، '+mi)+'.'];if(!cd)X.push(b.replace(/^(\S+ \S+ \S+)/,'$1 '+sh)+(cr?'':'، '+mi)+'.');return X.reduce((a,x)=>fahs(x).score>fahs(a).score?x:a)};
 const dhn=/^أن [يت](شرح|ذكر|حدد|حدّد|صف|سمي|سمّي)(?=\s)/;
 const L=k==='A'?[l-1,l].map((i,j)=>[/^(من|تحت|بين|أثناء|أمام|داخل)/.test(M().sullam[i])?M().sullam[i].replace(/، ([٠-٩]+ أمتار)/,' ومن مسافة $1'):'أثناء اللعب '+M().sullam[i],HZ[Math.min(2,l-1+j)]]):TI[k],o=k==='A'?z:z.slice(-1),W=j=>dhn.test(o[j]||o[0])?DHN[j]:L[j];
 return[...new Set([kam(o[0],...W(0)),kam(o[1]||o[0],...W(1)),qiyas(sigha(v,k))+'.'])]};
/* الفعل الذي لا يُرى («يعرف») يُبدَّل ببديل يُقاس من قائمة المدقّق */
const qiyas=b=>b.replace(/^أن (\S+)/,(x,v)=>{const y=v.replace(DM,''),f=/^ت/.test(y),h=SAAB[f?'ي'+y.slice(1):y];if(!h)return x;const w=h.split(/ [\/(]/)[0].split(' ')[0];return'أن '+(f?'ت'+w.slice(1):w)});
const JZ=[['an','أن'],['verb','الفعل'],['subj','الفاعل'],['content','المحتوى'],['cond','الشرط'],['crit','المعيار']];
const tadqiq=(g,k)=>{const r=fahs(g.replaceAll('{م}',M().ism[0])),m=r.msgs.filter(x=>x[0]!=='ok').slice(0,2);return`<div class="lhf np"><p><b>مدقّق الهدف: ${AR(r.score)} من ٦</b>${JZ.map(([c,t])=>`<span class="${r.parts[c]?'y':'n'}">${r.parts[c]?'✓':'✗'} ${t}</span>`).join('')}</p>${m.length?`<ul>${m.map(x=>`<li>${e(x[1])}</li>`).join('')}</ul>`:''}<small><b>ملاحظة:</b> المدقّق يفحص أركان الهدف وصياغته، ولا يفحص معناه ولا ارتباطه بالمهارة. هذا قرارك أنت.</small><button data-f="${k}">عدّله في مدقّق الهدف</button></div>`};
const ADAD=[[/[3٣] ضد [3٣]/,6],[/(اثنين|ثنائي|زوج|زميله|زميلها)/,2],[/(ثلاثة|[3٣] (طلاب|لاعبين))/,3],[/(أربعة|اربعة|[4٤] (طلاب|لاعبين))/,4]];
const khass=(k,L)=>{const t=q(k).t.trim(),z=(ADAD.find(x=>x[0].test(t))||[0,0])[1],o=L[0];return{n:'تصوّري',d:t,z,b:0,own:1,easy:'مسافة أقصر، أو وقت أطول، أو زميل يساعد.',hard:'مساحة أضيق، أو محاولات أسرع، أو شرط إضافي.',st:o.st,why:o.why}};
const nuss=x=>x.replace(/[\u064b-\u0652]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').split(/[^\u0621-\u064a]+/).map(w=>w.replace(/^(وال|بال|ال)/,'').replace(/^[يتن](?=...)/,'')).filter(w=>w.length>2);
const qurb=(t,x)=>{const A=nuss(t),B=nuss(x);return A.reduce((c,w)=>c+(B.some(z=>z.slice(0,3)===w.slice(0,3))?1:0),0)};
const cur=k=>{const l=lv(),Z=q(k),own=Z.on&&Z.t.trim().length>3;if(k==='A'){const L=fit(AA()),GA=M().hadaf[l-1];if(Z.on){if(!own)return{g:'',L:[],ck:'Ao'};const O=[khass(k,L),...L];return{g:iqtirah(k)[Z.i],L:O,ck:'Ao',a:at('Ao',O)}}return{G:GA,g:at('A',GA).g,L,ck:'Aa',a:at('Aa',L)}}
 const G=GG(k).filter(x=>x.a.some(y=>y.s.includes(l)));
 if(Z.on){if(!own)return{g:'',L:[],ck:k+'o'};const L=G.flatMap(x=>fit(x.a).map(y=>({...y,_:qurb(Z.t,x.n+' '+x.g+' '+y.n+' '+y.d)}))).sort((a,b)=>b._-a._).slice(0,3);L.unshift(khass(k,L));return{g:iqtirah(k)[Z.i],L,ck:k+'o',a:at(k+'o',L)}}
 const i=Math.min(C[k]||0,G.length-1),L=fit(G[i].a);return{G,g:G[i].g,L,ck:k+i,a:at(k+i,L)}};
const MITHAL={A:'كل اثنين يمرّران الكرة ويتحرّكان في الملعب',H:'كل طالب يجري دقيقة ثم يعدّ نبضه',J:'كل أربعة يتعاونون على رقم واحد'};
const natij=k=>{const x=cur(k),Z=q(k),i=KS.indexOf(k)+1;if(Z.on&&!x.g)return`<p class="lhe">اكتب تصوّرك، فيظهر هنا هدف مقترح وأنشطة قريبة منه.</p>`;
 return(Z.on?`<small class="lht">${fil(Z.t)?'أهداف مقترحة من كلامك':'أهداف قريبة من كلامك'}، اختر واحدًا</small><div class="lhr np">${iqtirah(k).map((t,j)=>`<button data-r="${k}" data-i="${j}" aria-pressed="${j===Z.i}">${T(t)}</button>`).join('')}</div>`:x.G?`<small class="lht">اختر الهدف</small>${opt(k,x.G)}`:'')+`<div${Z.on?' class="lhq"':''}>${goal(x.g,i)}</div>${Z.on?tadqiq(x.g,k):''}<small class="lht">${Z.on?'نشاطك، وأنشطة قريبة منه':'اختر النشاط'}</small>${opt(x.ck,x.L)}${active(x.a)}`};
const hadaf=k=>{const Z=q(k);return`<div class="lhm2 np" role="group" aria-label="طريقة كتابة الهدف"><button data-o="${k}" data-i="0" aria-pressed="${!Z.on}">هدف جاهز</button><button data-o="${k}" data-i="1" aria-pressed="${!!Z.on}">أكتب تصوّري</button></div>${Z.on?`<label class="lhn2 np"><span>اكتب تصوّرك للنشاط</span><textarea data-w="${k}" rows="2" maxlength="180" placeholder="مثال: ${MITHAL[k]}">${e(Z.t)}</textarea></label><div class="lhv np">${rs('mulahaza')}<p><b>حدود اللوح:</b> يصوغ هدفًا من كلامك ويقترح أنشطة قريبة، ولا يفهم كل التفاصيل. تحتاج توضيحًا أكثر؟</p>${window.KHLK&&KHLK()?'<button disabled>اسأل الكابتن مغلق الآن</button>':`<button data-ask="${k}">اسأل الكابتن</button>`}</div>`:''}<div data-z="${k}">${natij(k)}</div>`};
/* نص للنسخ: جزء واحد أو الحصة كلها */
const nashat=a=>`النشاط: ${a.n}\n${a.d}${a.z?`\nالتنظيم: ${dist(a.z,a.b).join('')}`:''}${tan(a)?`\nالنقاط: ${tan(a)}`:''}\nيحتاج دعمًا: ${a.easy}\nمتقدّم: ${a.hard}\nالاستراتيجية: ${a.st}. ${a.why}`;
const nass=i=>{const m=M(),dq=P[i][1],H=`${P[i][2]} (${AR(dq)} ${dq>10?'دقيقة':'دقائق'})`;let t;
 if(!i){const g=['الجري الخفيف','الجري بأشكال مختلفة','الإطالات الحركية'],L=at('L',fit(m.l));t=D.rukn.map((R,j)=>{const x=at('R'+j,fit(R));return`${AR(j+1)}. ${g[j]}: ${x.d}`}).join('\n')+`\n٤. لعبة صغيرة «${L.n}»: ${L.d}\nالنقاط: ${L.p} ${nuq()}`}
 else if(i<4){const x=cur(KS[i-1]);t=x.a?`${x.g}\n${nashat(x.a)}${i===1&&m.salama?`\nالسلامة: ${m.salama[0]}`:''}`:''}else t=`${at('K',fit(D.khitam)).d}\nسؤال الدرس: ${m.sual[0]}`;
 return t&&H+'\n'+t.replaceAll('{م}',m.ism[0])};
/* يفتح الشات العائم والسؤال مكتوب فيه، والمعلم هو من يرسله */
const sual=k=>{const t=q(k).t.trim(),F=document.querySelector('.fab'),x=`أريد مساعدة في نشاط لدرس «${M().ism[0]}» (${D.nashat[S.a]}، ${NAME[S.m]}، ${AR(N)} ${J('طالبًا','طالبة')}).${t?' تصوّري: '+t+'.':''} اقترح هدفًا، وتنظيمًا يشارك فيه الجميع في وقت واحد بلا طوابير.`;if(!F)return location.href='../musaid/';if(F.getAttribute('aria-expanded')!=='true')F.click();const A=document.querySelector('.cht textarea');if(A){A.value=x;A.style.cssText='height:150px;max-height:none;border-radius:16px';A.focus();A.scrollTop=0}};
const open_=u=>window.open(u,'_blank','noopener');
const insakh=async(t,b)=>{let ok=1;try{await navigator.clipboard.writeText(t)}catch(_){const x=document.createElement('textarea');x.value=t;document.body.append(x);x.select();ok=document.execCommand('copy');x.remove()}const o=b.textContent;b.textContent=ok?'تم النسخ ✓':'تعذّر النسخ';setTimeout(()=>b.textContent=o,1600)};
const draw=()=>{jins();const m=M(),l=lv(),LL=fit(m.l),g4=['الإحماء العام والجري الخفيف','الجري بأشكال مختلفة','الإطالات الحركية'],mn=[2,3,2,3];
 const li=at('L',LL),B=[
 `<div class="lh4">${D.rukn.map((R,i)=>{const L=fit(R),x=at('R'+i,L);return`<div><h3><i>${AR(i+1)}</i>${g4[i]}<em>${AR(mn[i])} د</em></h3>${opt('R'+i,L)}<p>${e(x.d)}</p></div>`}).join('')}<div class="on"><h3><i>٤</i>لعبة صغيرة من عنوان الدرس<em>٣ د</em></h3>${opt('L',LL)}<p>${e(li.d)}</p>${who(li.z,li.b)}${nqt(li.p,nuq())}</div></div>`,
 `${hadaf('A')}${m.salama?`<p class="lhw lhsl">${rs('salama')}<span><b>السلامة أولًا:</b> ${e(m.salama[0])}</span></p>`:''}<h3>تدرّج المهارة</h3><ol class="lhl">${m.sullam.map((x,i)=>`<li${i===l-1||i===l?' class="on"':''}>${e(x)}</li>`).join('')}</ol><div class="lh2"><div><h3>نقاط الأداء</h3><ul>${m.nuqat.map(x=>`<li>${e(x)}</li>`).join('')}</ul></div><div><h3>خطأ شائع</h3><p>${e(m.khata[0])}</p><p><b>${J('قل له','قولي لها')}:</b> ${e(m.khata[1])}</p></div></div><p class="lhr2 np"><b>راجعنا مهارات هذه اللعبة على:</b> ${DB.masdar[S.a].map(x=>`<a href="${x[1]}" target="_blank" rel="noopener">${e(x[0])}</a>`).join('، ')}</p>`,
 hadaf('H'),hadaf('J'),
 `<small class="lht">اختر التهدئة</small>${opt('K',fit(D.khitam))}<p class="lhd">${e(at('K',fit(D.khitam)).d)}</p><p class="lhs">${rs('soal')}<span><b>سؤال الدرس:</b> ${e(m.sual[0])}</span></p><p class="lhs">${rs('adawat')}<span><b>جمع الأدوات:</b> كل مجموعة تعيد أدواتها معًا.</span></p>`];
 OUT.innerHTML=`<div class="lhh"><div><h2 id="ht" tabindex="-1">${e(m.ism[0])}</h2><p>${D.nashat[S.a]} · ${NAME[S.m]} ${S.j==='banat'?'بنات':'بنين'} · ${AR(N)} ${J('طالبًا','طالبة')} · ٤٠ دقيقة</p></div><button class="op np" id="ed">غيّر الدرس</button></div>
<div class="lhb" role="tablist">${P.map((p,i)=>`<button role="tab" data-t="${i}" aria-selected="${i===tab}" style="--k:${p[4]};--kd:${p[5]};--f:${p[1]}"${isG(i)?` class="g" aria-label="${p[2]}، ${AR(p[1])} دقائق"`:''}>${pic(i)}${isG(i)?'':`<span>${p[2]}</span>`}<em>${AR(p[1])} د</em></button>`).join('')}</div>
${P.map((p,i)=>`<section class="lhp" role="tabpanel" style="--k:${p[4]};--kd:${p[5]}"${i===tab?'':' data-off'}><h3 class="lhx">${isG(i)?pic(i):p[2]+'،'} ${AR(p[1])} ${p[1]>10?'دقيقة':'دقائق'}</h3>${B[i]}<button class="lhk np" data-k="${i}">انسخ هذا الجزء</button></section>`).join('')}
<div class="act np"><button class="gx" id="nx">${tab<4?isG(tab+1)?`<span>التالي</span>${pic(tab+1)}`:'التالي: '+P[tab+1][2]:'اطبع الحصة'}</button><button class="op" id="cp">انسخ الحصة كلها</button>${tab<4?'<button class="op" id="pr">اطبع الحصة</button>':''}</div>`;
 const again=f=>{const y=scrollY;f();draw();scrollTo(0,y)};
 OUT.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{again(()=>tab=+b.dataset.t);OUT.querySelector(`[data-t="${tab}"]`).focus({preventScroll:true})});
 const foc=x=>{const y=OUT.querySelector(x);y&&y.focus({preventScroll:true})};
 OUT.onclick=ev=>{const b=ev.target.closest('button');if(!b)return;const{c,i,r,o,k,ask,f}=b.dataset;if(f){try{localStorage.setItem('hadaf-v1',cur(f).g.replaceAll('{م}',M().ism[0]))}catch(_){}return open_('../hadaf/')}if(ask)return sual(ask);
  if(c)again(()=>C[c]=+i),foc(`[data-c="${c}"][data-i="${i}"]`);else if(r)again(()=>q(r).i=+i),foc(`[data-r="${r}"][data-i="${i}"]`);
  else if(o){again(()=>q(o).on=+i);foc(+i?`[data-w="${o}"]`:`[data-o="${o}"][data-i="0"]`)}
  else if(k)insakh(nass(+k)||'',b);else if(b.id==='cp')insakh(`${m.ism[0]}، ${D.nashat[S.a]}، ${NAME[S.m]}، ٤٠ دقيقة\n\n`+P.map((_,z)=>nass(z)).filter(Boolean).join('\n\n'),b)};
 OUT.oninput=ev=>{const w=ev.target.dataset.w;if(!w)return;q(w).t=ev.target.value;q(w).i=0;C[w+'o']=0;OUT.querySelector(`[data-z="${w}"]`).innerHTML=natij(w)};
 $('#ed').onclick=()=>{OUT.hidden=true;ST.hidden=$('#ld').hidden=false};$('#nx').onclick=()=>tab<4?(tab++,draw(),OUT.scrollIntoView({block:'start'})):print();if($('#pr'))$('#pr').onclick=()=>print()};
const open=()=>{ST.hidden=$('#ld').hidden=true;OUT.hidden=false;draw()};$('#go').onclick=()=>{tab=0;C={};Q={};open();$('#ht').focus({preventScroll:true});OUT.scrollIntoView({block:'start'})};num(N);
window.LH={AA,iqtirah,S,kur:v=>{H=v},dist,nass,sigha,q,open,set:(o,t)=>{Object.assign(S,o);if(o.sk)sk=o.sk;tab=t||0;open()}}})();

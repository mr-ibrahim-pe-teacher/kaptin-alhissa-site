{const N=s=>s.replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/[«»"'.,،؛:!؟?()]/g,' ').replace(/\s+/g,' ').trim();
const HARD={'يفهم':'يشرح بكلماته / يحدد','يعرف':'يذكر / يحدد','يدرك':'يحدد / يختار','يتقن':'يؤدي بنجاح (مع عدد ومعيار)','يحب':'يشارك طوعًا / يسجّل نشاطًا','يقدر':'يصافح / يتقبل','يثق':'يتطوع لعرض المهارة','يتعلم':'يؤدي / يطبّق','يستوعب':'يشرح / يحدد','يتذكر':'يذكر / يعدّد','يعي':'يحدد','يتعرف':'يحدد / يسمّي','يكتسب':'يؤدي','ينمي':'يؤدي (مع معيار)','يطور':'يؤدي (مع معيار)','يستمتع':'يشارك طوعًا','يشعر':'يعبّر / يصف','يلم':'يذكر','يحلل':'يحدد خطأين في أداء زميله','يقتنع':'يختار / يبرّر','يهتم':'يلتزم / يشارك'};
const MS=new Set('يؤدي يمرر يصوب يستقبل ينطط يثب يتزن يتمركز يتحرك يراقب يختار يجري يركل يرمي يلقف يسدد يدحرج يقفز يقطع يغلق يرسل يضرب يحاور يدافع يهاجم يمسك يلتقط يجتاز يكتم يضع يقيس يحسب يصمم يسجل يطبق يستخدم يعدد يذكر يحدد يشرح يصف يقارن يرتب يصنف يسمي يكتب يحافظ يتعاون يشجع يصافح يلتزم يتقبل يتولى يقدم يساعد يحترم ينتظر يعتذر يشارك يتطوع يعبر يبرر ينصت يعد يقبل يلمس يسقط ينطلق يدفع يسلم يستلم يرفع يراوغ يغير يتبادل يوقف يهبط يعود يقف يبطئ يثبت يثني يمد يضم يخطو ينقل ينتقل ينهي ينزل يفتح يبقي يبعد يخدع يصد يصحح يقود يتكلم يرخي يزيد يخفض يحجز يرتقي يميل يوجه يسحب ينظر يشد يخرج يعبر يتاخر يؤخر يمنع يتارجح يلتقط يدور يعيد يستعد يتقدم يبدا يصل يترك يحرك يمشي'.split(' ').map(N));
const TEACH=['يشرح','يوضح','يعرض','يقدم','يعلم','يدرب','يناقش'].map(N);
const SUBJ=['الطالب','الطلاب','التلميذ','التلاميذ','المتعلم','المتعلمون','المتعلمين','الطالبة','الطالبات','التلميذة','التلميذات','المتعلمة','المتعلمات'].map(N);
const CONDSTRONG=['اثناء','لحظة','باستخدام','بواسطة','داخل','عند','امام'];
const NUMW=['واحد','واحدة','اثنين','اثنتين','ثلاث','ثلاثة','اربع','اربعة','خمس','خمسة','ست','ستة','سبع','سبعة','ثمان','ثماني','ثمانية','تسع','تسعة','عشر','عشرة','عشرين','ثلاثين','اربعين','خمسين','ستين','مئة','مائة','نصف','ربع','مرتين','مرتان','دقيقة','دقيقتين','ثانية','ثوان','متر','مترين','امتار','مرة','مرات','محاولات','محاولة','مواقف','%','بالمئة','بالمائة','نقطتين','نقطتان','خطاين','مهارتين','قاعدتين','فائدتين','تمرينين'];
const isNum=t=>/[0-9٠-٩]/.test(t)||NUMW.includes(t)||NUMW.some(w=>w.length>3&&(t==='ب'+w||t==='و'+w||t==='ل'+w));
const stem=t=>t.replace(/^(و|ف|ثم)/,'');
const UNIT=['مرة','مرات','مرتين','محاولة','محاولات','ثانية','ثوان','ثواني','دقيقة','دقائق','دقيقتين','مواقف','موقف','%','بالمئة','تمريرات','تمريرة','اهداف','نقاط','لفات','لفة'];
const LEAD=['في','خلال','لمدة','اقل','اكثر','بنجاح','بنسبة','بمعدل','بدقة'];
const critLead=(t,nx)=>['بنجاح','بنسبة','بمعدل','بدقة','متتالية','متتاليه','متتالين','متتاليتين'].includes(t)||((t==='دون'||t==='بدون')&&/^(خطا|اعتراض|توقف|اخطاء|سقوط|لمس)/.test(nx))||(['في','بعد','عند','مع'].includes(t)&&/^(جميع|كل)$/.test(nx))||(LEAD.includes(t)&&isNum(nx));
/* الفاعل المؤنث: تمرّر الطالبة = يمرّر الطالب في القوائم */
const FM=['الطالبة','التلميذة','المتعلمة','المعلمة','المدرسة'].map(N);let fs=false;const Y=t=>fs&&/^ت/.test(t)?'ي'+t.slice(1):t;
const J=()=>document.documentElement.dataset.j==='banat',G=t=>!J()?t:t.replace(/^أن ي/,'أن ت').replace(/^ي/,'ت').replace(/الطالب(?=[ .،]|$)/g,'الطالبة').replace(/المعلم(?=[ .،]|$)/g,'المعلمة').replace(/زميله/g,'زميلتها').replace(/زملائه/g,'زميلاتها').replace(/لزميل(?= )/g,'لزميلة').replace(/نبضه/g,'نبضها').replace(/فريقه/g,'فريقها').replace(/قدرته/g,'قدرتها').replace(/بكلماته/g,'بكلماتها');
function analyze(raw){
 const toks=N(raw).split(' ').filter(Boolean),cls=toks.map(()=>'content'),out={toks,cls,parts:{},msgs:[],verbs:[],score:0};
 if(!toks.length)return out;fs=toks.some(t=>FM.includes(t));
 let i=0;
 if(toks[0]==='ان'){cls[0]='an';out.parts.an=1;i=1}else out.msgs.push(['bad','ابدأ الهدف بـ«أنْ»: «أنْ + فعل مضارع…».']);
 const v=toks[i];if(v){cls[i]='verb';out.verbs.push(v)}
 const si=toks.findIndex((t,k)=>k>i&&SUBJ.includes(t)),te=toks.findIndex((t,k)=>k>i&&(['المعلم','المدرس','المعلمة','المدرسه','المدرسة'].includes(t)));
 if(te>-1&&(si<0||te<si)){out.msgs.push(['bad','الفاعل هنا هو المعلم. الهدف يصف ما يفعله الطالب، لا ما يشرحه المعلم.']);cls[te]='bad';out.teacher=1}
 if(si>-1){cls[si]='subj';out.parts.subj=1}else if(!out.teacher)out.msgs.push(['bad','لا يوجد فاعل: اذكر «الطالب» بعد الفعل.']);
 if(v){if(HARD[Y(v)]!==undefined){out.msgs.push(['bad',`الفعل «${v}» يصعب قياسه. جرّب: ${HARD[Y(v)]}.`]);out.hard=1}
  else if(TEACH.includes(Y(v))&&out.teacher){}
  else if(MS.has(Y(v)))out.parts.verb=1;
  else if(/^[يت]/.test(v)){out.parts.verb=1;out.msgs.push(['warn',`تأكد أن «${v}» فعل تستطيع أن تراه وتعدّه في الملعب.`])}
  else out.msgs.push(['bad','بعد «أنْ» ضع فعلًا مضارعًا (يمرّر، يصوّب، يحدّد…).'])}
 let mode='content',cc=0;const start=Math.max(i+1,si+1);
 for(let k=start;k<toks.length;k++){const t=toks[k],nx=toks[k+1]||'',pv=toks[k-1]||'',st=stem(t);
  if(cls[k]==='bad')continue;
  if(k>start&&(t.startsWith('و')||pv==='ثم'||pv==='او')&&(MS.has(Y(st))||HARD[Y(st)]!==undefined)&&st!==v){cls[k]='verb2';out.verbs.push(st);continue}
  if(mode!=='crit'){
   if(critLead(t,nx))mode='crit';
   else if(/^واحد[هة]$/.test(t)&&/^ب(يد|قدم|لمسة|لمسه)$/.test(pv)||pv==='اخر');
   else if(isNum(t)){
    if(nx==='ضد'||pv==='ضد'||pv==='بين'||/مسافة|ارتفاع|بعد|عرض|طول/.test(toks.slice(Math.max(start,k-2),k).join(' '))){if(mode==='content')mode='cond'}
    else if(mode==='content'&&k===start&&!UNIT.includes(nx)){cls[k]='crit';continue}
    else if(UNIT.includes(nx)||UNIT.includes(t)||(nx==='من'&&isNum(toks[k+2]||'')))mode='crit';
    else if(mode==='content')mode='crit'}
   else if(CONDSTRONG.includes(t)||(t==='من'&&/^(مسافة|وضع|خط|علامة|نقطة|منطقة|داخل|خارج|اسفل|اعلي|الثبات|الحركة|الجري|القرفصاء|الوقوف|الجلوس)/.test(nx))||(t==='بعد'&&/^(مشاهدة|سماع|عرض|الجري|اللعب|التمرين|الاحماء|المجهود|اداء|تنفيذ|استلام|تمريرة|رمية|ضرب|خطوة|ثلاث|التنطيط|مسك|ثني|الوثب|تمرير|وصول|المراوغة|ابتعاد|رمي|ارتداد|التقاط|الخداع|خداع|الصد|كل|الضربة|الارتقاء|عبور|القفز|دفعة|اخر|العجلة|الهبوط|الثبات|الارسال|الاستلام|الدوران)/.test(nx))||(t==='في'&&/^(مساحة|ملعب|لعبة|مباراة|موقف|منطقة)/.test(nx))||(t==='فوق'&&/^(الشبكة|الشبكه|حبل)/.test(nx))||t==='بين'||t==='ضد')mode='cond'}
  if(mode==='content')cc++;
  cls[k]=mode}
 if(!cc){let k=start;while(k<toks.length&&cls[k]==='cond'&&!CONDSTRONG.includes(toks[k]))cls[k++]='content';if(cls[k]==='cond')cc=k-start;else for(let j=start;j<k;j++)cls[j]='cond'}
 if(cc)out.parts.content=1;else out.msgs.push(['bad','أين المحتوى؟ اذكر المهارة أو المفهوم (مثلًا: الكرة تمريرة صدرية).']);
 if(cls.includes('cond'))out.parts.cond=1;else out.msgs.push(['warn','لا يوجد شرط: متى أو أين أو بأي أداة؟ (من مسافة ٤ أمتار، أثناء لعبة ٣ ضد ٢، بعد مشاهدة نموذج…).']);
 if(cls.includes('crit'))out.parts.crit=1;else out.msgs.push(['bad','لا يوجد معيار: كم مرة؟ في كم ثانية؟ (بنجاح ٧ من ١٠ محاولات، في أقل من ٢٠ ثانية…). بلا معيار لا يوجد تقييم.']);
 if(out.verbs.length>1){out.msgs.push(['bad',`هدف مركّب: فيه أكثر من فعل (${out.verbs.join('، ')}). افصله إلى هدفين، لكل هدف فعل واحد.`]);out.compound=1}
 if(out.hard||out.teacher)delete out.parts.verb;
 if(out.teacher)delete out.parts.subj;
 out.score=Math.max(0,Object.keys(out.parts).length-(out.compound?1:0));
 if(out.score===6&&!out.msgs.some(m=>m[0]==='bad'))out.msgs.unshift(['ok','هدف سلوكي مكتمل: تستطيع أن تلاحظه وتقيسه في نهاية الحصة.']);
 return out}
window.fahs=analyze;window.SAAB=HARD}
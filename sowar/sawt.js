/* أصوات الملعب المشتركة: صفارة ونغمات بأعلى صوت آمن للسماعة، ونطق رقم المستوى، وجدول الجري المكوكي، وزر المشاركة */
window.KHS=(()=>{let ac,out;
/* على آيفون: «playback» يجعل الصوت مسموعًا حتى والهاتف على الوضع الصامت */
const ctx=()=>{if(!ac){try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}ac=new(window.AudioContext||webkitAudioContext)();out=chain(ac)}if(ac.state!=='running')ac.resume();return ac};
const chain=c=>{const k=c.createDynamicsCompressor(),g=c.createGain();k.threshold.value=-12;k.knee.value=4;k.ratio.value=16;k.attack.value=.002;k.release.value=.08;g.gain.value=1.25;k.connect(g).connect(c.destination);return k};
const env=(c,o,t,d,v)=>{const g=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.setValueAtTime(v,t+Math.max(.01,d-.05));g.gain.linearRampToValueAtTime(0,t+d);g.connect(o);return g};
const osc=(c,g,type,f,t,d)=>{const o=c.createOscillator();o.type=type;o.frequency.value=f;o.connect(g);o.start(t);o.stop(t+d+.02);return o};
/* صفارة الحكم: نغمتان متقاربتان حول ٣ كيلوهرتز حيث الأذن أشد حساسية، مع ارتعاش الكرة الصغيرة */
const wh=(c,o,t,d)=>{const g=env(c,o,t,d,.5);for(const f of[2850,3080]){const s=osc(c,g,'square',f,t,d),l=c.createOscillator(),m=c.createGain();l.frequency.value=38;m.gain.value=130;l.connect(m).connect(s.frequency);l.start(t);l.stop(t+d+.02)}};
const run=f=>{try{const c=ctx();f(c,out,c.currentTime+.01)}catch(e){}};
const tone=(f=880,d=.2,v=.7,at=0)=>run((c,o,t)=>osc(c,env(c,o,t+at,d,v),'square',f,t+at,d));
const say=x=>{try{const S=speechSynthesis,V=S.getVoices(),a=V.find(v=>/^ar/i.test(v.lang));if(V.length&&!a)return false;S.cancel();const u=new SpeechSynthesisUtterance(x);u.lang=a?a.lang:'ar-SA';if(a)u.voice=a;u.volume=1;u.rate=.95;S.speak(u);return true}catch(e){return false}};
/* الجري المكوكي: tamhidi يبدأ من ٦٫٥، وmutadarrij من ٨ ثم نصف كل مستوى، وmutamad ‏٨ ثم ٩ ثم نصف. والمستوى نحو دقيقة */
const plan=(k,D=20)=>Array.from({length:k==='mutamad'?21:20},(_,i)=>{const v=k==='tamhidi'?6.5+i/2:k==='mutadarrij'?8+i/2:i?8.5+i/2:8,s=D*3.6/v,q=60/s;return{l:i+1,v,s,n:D===15?Math.ceil(q-1e-6):Math.floor(q+1e-6)+1}});
/* المشاركة: نافذة الهاتف نفسها، وإن لم توجد يُنسخ الرابط */
document.addEventListener('click',async e=>{const b=e.target.closest('[data-sh]');if(!b)return;const url=(window.KHLINK?.()||document.querySelector('link[rel=canonical]').href),text=b.dataset.sh;
 if(navigator.share)try{return await navigator.share({title:text,text,url})}catch(x){if(x.name==='AbortError')return}
 const old=b.textContent;try{await navigator.clipboard.writeText(text+'\n'+url);b.textContent='نُسخ الرابط'}catch(x){prompt('الرابط',url);return}setTimeout(()=>b.textContent=old,2500)});
return{tone,say,plan,wh,chain,whistle:(d=.75)=>run((c,o,t)=>wh(c,o,t,d)),beeps:n=>{for(let i=0;i<n;i++)tone(1950,i===n-1&&n>1?.4:.17,.7,i*.24)}}})();

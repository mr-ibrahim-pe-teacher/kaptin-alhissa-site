/* أدوات شاشة التحديات: صفارة قصيرة بالمتصفح، وعدّاد، وملء الشاشة. تستعملها صفحات tahaddiyat */
window.TV=(()=>{let ac,on=true;const AR=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const beep=(f=880,t=.12)=>{if(!on)return;try{ac??=new(window.AudioContext||webkitAudioContext)();ac.resume();const o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.25,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+t);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+t)}catch(e){}};
/* عدّاد تنازلي: يحسب من الساعة لا من عدد النبضات، فلا يتأخر إن انشغل الجهاز */
const count=(s,tick,end)=>{let last=s,t=0;const z=performance.now()+s*1000;tick(s);t=setInterval(()=>{const n=Math.max(0,Math.ceil((z-performance.now())/1000));if(n!==last){last=n;tick(n);if(n&&n<4)beep(660)}if(!n){clearInterval(t);beep(990,.6);end()}},100);return()=>clearInterval(t)};
const mix=L=>L.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
/* سحب بلا تكرار حتى تنتهي القائمة */
const bag=f=>{let B=[],k;return()=>{const L=f(),n=L.map(x=>x.n||x).join();if(!B.length||k!==n){B=mix(L);k=n}return B.pop()}};
const T=document.querySelector('.tv');T.querySelectorAll('.tb button').forEach(b=>b.onclick=()=>{if(b.dataset.t==='snd'){on=!on;b.textContent=on?'الصوت يعمل':'الصوت مغلق';b.setAttribute('aria-pressed',on);beep()}else document.fullscreenElement?document.exitFullscreen():T.requestFullscreen()});
if(!T.requestFullscreen)T.querySelector('[data-t=full]').remove();else document.addEventListener('fullscreenchange',()=>T.querySelector('[data-t=full]').textContent=document.fullscreenElement?'اخرج من ملء الشاشة':'املأ الشاشة');
return{AR,beep,count,bag,mix,$:s=>T.querySelector(s)}})();

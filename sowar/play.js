/* مشغّل اللعبة: يحرّك اللاعبين والكرة خطوة بعد خطوة من بيانات games.json. يستعمله كل من صفحة اللعبة وتحدي القرار */
window.KP=(root,d)=>{const svg=root.querySelector('svg'),G=new Map(),pos={};let run=0;
svg.querySelectorAll('g[data-i]').forEach(g=>{const i=+g.dataset.i;G.has(i)?G.get(i).push(g):G.set(i,[g])});
const acts=new Set([...d.good.S,...d.wrong.S].flatMap(s=>s.a)),vis=(i,v)=>(G.get(i)||[]).forEach(g=>g.style.visibility=v?'visible':'hidden');
const put=(i,x,y)=>{const f=d.first[i];if(!f)return;pos[i]=[x,y];(G.get(i)||[]).forEach(g=>g.setAttribute('transform',`translate(${x-f[0]} ${y-f[1]})`))};
const reset=()=>{run++;for(const i in d.first)put(i,...d.first[i]);acts.forEach(i=>vis(i,false))};
const wait=(ms,n)=>new Promise(r=>setTimeout(()=>r(n===run),ms));
const move=(s,n)=>new Promise(r=>{const t0=performance.now(),k=1150;(function f(now){if(n!==run)return r(false);const t=Math.max(0,(now-t0)/k);
for(const [i,p,T,z] of s.m){const a=Math.min(1,t/T),u=z?a:a*a*(3-2*a),v=1-u;put(i,v*v*p[0]+2*v*u*p[2]+u*u*p[4],v*v*p[1]+2*v*u*p[3]+u*u*p[5]-(z?5*a*(1-a):0))}
t<s.T?requestAnimationFrame(f):r(true)})(t0)});
return{reset,stop:()=>run++,async play(mode,say){reset();const n=run,S=d[mode].S;let old=[];
for(const [k,s] of S.entries()){old.forEach(i=>vis(i,false));s.a.forEach(i=>vis(i,true));old=s.a;say(s.say,k,s);if(!await wait(k?250:500,n)||!await move(s,n)||!await wait(Math.max(900,s.say.length*(k<S.length-1?34:12)),n))return false}
return true}}};
document.querySelectorAll('.play[data-auto]').forEach(R=>{const d=JSON.parse(R.querySelector('script').textContent),K=KP(R,d),q=R.querySelector('.pq'),Q=q.textContent,B=[...R.querySelectorAll('.pb button')],T=B.map(b=>b.textContent);K.reset();
B.forEach((b,i)=>b.onclick=async()=>{const m=b.dataset.m;B.forEach((x,j)=>{x.textContent=T[j];x.classList.toggle('on',x===b)});R.dataset.m=m;
const ok=await K.play(m,(t,k)=>q.textContent=t);if(ok){b.textContent='↻ '+T[i];b.classList.remove('on')}})});

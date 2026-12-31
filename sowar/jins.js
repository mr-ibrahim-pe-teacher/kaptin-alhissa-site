/* زر «بنين / بنات» أعلى الموقع: يحوّل صياغة الصفحة إلى المؤنث من m.json (يكتبه muannath.py وقت البناء)، ويبدّل الصور (.jb للبنين، .jg للبنات). الاختيار يُحفظ على الجهاز فقط */
(()=>{const R=document.documentElement,AT=['placeholder','aria-label','title','alt'],B=document.querySelectorAll('.jns button');let D=null,on=false,L=[],T=document.title;
const swap=(o,k,get,set)=>{const v=get();if(!v)return;const t=v.trim().replace(/\s+/g,' '),f=D[t];if(!f)return;L.push([o,set,v,v.replace(v.trim(),()=>f)]);set(L[L.length-1][3])};
const walk=n=>{if(n.nodeType===3){const p=n.parentElement;if(p&&!p.closest('script,style,textarea,[data-asis]'))swap(n,0,()=>n.data,x=>{n.data=x});return}
 if(n.nodeType!==1||n.matches('script,style,[data-asis]'))return;for(const a of AT)if(n.hasAttribute(a))swap(n,a,()=>n.getAttribute(a),x=>n.setAttribute(a,x));for(const c of [...n.childNodes])walk(c)};
const mo=new MutationObserver(M=>{for(const m of M){if(m.type==='characterData')walk(m.target);else for(const n of m.addedNodes)if(n.isConnected)walk(n)}mo.takeRecords()});
const go=()=>{on=true;L=[];if(D[T])document.title=D[T];walk(document.body);mo.observe(document.body,{childList:true,subtree:true,characterData:true})};
const set=async(j,first)=>{for(const b of B)b.setAttribute('aria-pressed',b.value===j);R.dataset.j=j;
 if(j==='banat'){if(!D)try{const r=await fetch('m.json'+(document.querySelector('.jns')?.dataset.v||''));D=r.ok?await r.json():{}}catch(e){D={}}if(R.dataset.j==='banat'&&!on)go()}
 else if(on){mo.disconnect();on=false;document.title=T;for(const [,s,o] of L.reverse())s(o);L=[]}
 R.classList.remove('jw');dispatchEvent(new CustomEvent('jinst',{detail:j}));if(!first){try{localStorage.setItem('kh.j',j)}catch(e){}dispatchEvent(new CustomEvent('jins',{detail:j}))}};
for(const b of B)b.onclick=()=>set(b.value);
if(R.dataset.j==='banat')set('banat',1);else{for(const b of B)b.setAttribute('aria-pressed',b.value==='banin');dispatchEvent(new CustomEvent('jinst',{detail:'banin'}))}})();

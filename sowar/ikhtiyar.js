/* اختيارات بأزرار: IKH(المكان، اسم الحفظ، عند التغيير) ترجع كائنًا فيه القيمة الحالية لكل مجموعة. الرابط يسبق المحفوظ */
window.IKH=(box,key,on=()=>{})=>{const S={},U=new URLSearchParams(location.search);let M={};try{M=JSON.parse(localStorage.getItem(key))||{}}catch(e){}
for(const g of box.querySelectorAll('[data-g]')){const k=g.dataset.g,B=[...g.querySelectorAll('button')],many=g.hasAttribute('data-many'),V=B.map(b=>b.dataset.v);
 const set=v=>{S[k]=v;for(const b of B)b.setAttribute('aria-pressed',many?v.includes(b.dataset.v):v===b.dataset.v)};
 const def=many?B.filter(b=>b.hasAttribute('data-on')).map(b=>b.dataset.v):(B.find(b=>b.hasAttribute('data-on'))||B[0]).dataset.v;
 const ok=v=>many?Array.isArray(v)&&v.every(x=>V.includes(x)):V.includes(v),u=U.get(k),w=u===null?null:many?u.split('.').filter(Boolean):u;
 const J=k==='j'&&document.documentElement.dataset.j==='banat'?'banat':null;set(w!==null&&ok(w)?w:J&&ok(J)?J:ok(M[k])?M[k]:def);
 if(k==='j')addEventListener('jins',e=>{if(!box.hidden&&ok(e.detail)){set(e.detail);on(S)}});
 for(const b of B)b.onclick=()=>{set(many?(S[k].includes(b.dataset.v)?S[k].filter(x=>x!==b.dataset.v):[...S[k],b.dataset.v]):b.dataset.v);try{localStorage.setItem(key,JSON.stringify(S))}catch(e){}on(S)}}
on(S);return S};

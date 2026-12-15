/* ===== zzz_a11y (round 39, function QC): tabs pause on hover/focus and carry ARIA; carousel reachable by keyboard. Loads last. ===== */
const A11Y_TABS=(r,bSel,pSel,ms,onSet,extra)=>{const B=[...r.querySelectorAll(bSel)],P=[...r.querySelectorAll(pSel)];if(!B.length)return;
 let k=0,auto=!RM;const sec=r.closest('section')||r,id='t'+Math.random().toString(36).slice(2,7);
 const list=B[0].parentElement;list.setAttribute('role','tablist');
 B.forEach((b,j)=>{b.setAttribute('role','tab');b.id=`${id}-b${j}`;if(P[j]){P[j].id=`${id}-p${j}`;b.setAttribute('aria-controls',P[j].id);P[j].setAttribute('role','tabpanel');P[j].setAttribute('aria-labelledby',b.id)}});
 const tick=n=>{if(!auto||k!==n)return;if(sec.matches(':hover,:focus-within'))return TO(()=>tick(n),1200);set((n+1)%B.length)};
 const set=n=>{k=n;B.forEach((b,j)=>{const on=j===n;b.classList.toggle('on',on);b.classList.toggle('hold',!auto);b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1});
  P.forEach((p,j)=>{p.classList.toggle('on',j===n);p.toggleAttribute('inert',j!==n)});if(onSet)onSet(n,B,P);if(auto)TO(()=>tick(n),ms)};
 B.forEach((b,j)=>{b.onclick=()=>{auto=false;set(j)};
  b.onkeydown=e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!d)return;e.preventDefault();const n=(j+d+B.length)%B.length;auto=false;set(n);B[n].focus()}});
 sec.addEventListener('focusin',e=>{if(B.includes(e.target))auto=false},{once:false});
 if(extra)extra(B,P);set(0)};
RUN.f7a=r=>A11Y_TABS(r,'.f7-ls button','.f7-sv',7000,(n,B,P)=>{P.forEach((p,j)=>{if(j!==n)p.classList.remove('go')});f7play(P[n])});
RUN.arTab=r=>A11Y_TABS(r,'.ar-tl button','.ar-pane',5200);
RUN.howB=r=>A11Y_TABS(r,'.how-rail button','.how-fw',5000,(n,B)=>B.forEach((b,j)=>b.classList.toggle('done',j<n)),
 (B,P)=>{P.forEach(p=>p.removeAttribute('inert'));r.querySelectorAll('.how-fw').forEach((f,j)=>f.addEventListener('click',()=>B[j]&&B[j].click()))});
/* How it works layout 1 shows all four screens at once, so none is inert */
{const _s=RUN.howB;RUN.howB=r=>{_s(r);const fix=()=>r.querySelectorAll('.how-fw[inert]').forEach(p=>p.removeAttribute('inert'));fix();new MutationObserver(fix).observe(r,{subtree:true,attributes:true,attributeFilter:['inert']})}}
/* mobile feature carousel: keyboard reachable */
new MutationObserver(()=>document.querySelectorAll('.f7-trk:not([tabindex])').forEach(t=>{t.tabIndex=0;t.setAttribute('role','region');t.setAttribute('aria-label','Features')})).observe(document.body,{childList:true,subtree:true});

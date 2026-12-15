/* r42 (Kofo, 15 Dec): FAQ heading is just "Frequently asked questions", no eyebrow.
   Topic tabs now filter: only the chosen topic's questions show. */
FAQ2.head='Frequently asked questions';
SEC.FAQ=()=>{const G=FAQ2_GROUPS();
 return `<section class="zs fq" id="faq">${SEL('faq','FAQ')}<div class="in fq-in"><div class="fq-side"><h2>${FAQ2.head}</h2>
  <div class="fq-nav" role="tablist" aria-label="FAQ topics" aria-orientation="vertical">${G.map((g,i)=>`<button type="button" role="tab" id="fq-t-${g.id}" aria-controls="fq-g-${g.id}" aria-selected="${i===0}" tabindex="${i===0?0:-1}"${i===0?' class="on"':''}>${g.t}</button>`).join('')}</div>
  <p class="fq-more">Still have a question? <button type="button" class="fq-ask" data-r39="walk">Book a walkthrough</button></p></div>
  <div class="fq-main">${G.map((g,gi)=>`<div class="fq-g" id="fq-g-${g.id}" role="tabpanel" aria-labelledby="fq-t-${g.id}"${gi?' hidden':''}>${g.ks.map((k,i)=>FAQ2_ITEM(k,i===0)).join('')}</div>`).join('')}<p class="fq-more fq-more2">Still have a question? <button type="button" class="fq-ask" data-r39="walk">Book a walkthrough</button></p></div></div></section>`};
const FQ_SEL=t=>{const nav=t.closest('.fq-nav'),sec=t.closest('.fq');
 nav.querySelectorAll('[role=tab]').forEach(b=>{const on=b===t;b.classList.toggle('on',on);b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;
  const p=sec.querySelector('#'+b.getAttribute('aria-controls'));if(p)p.hidden=!on});
 if(matchMedia('(max-width:760px)').matches)t.scrollIntoView({block:'nearest',inline:'center',behavior:'smooth'})};
document.addEventListener('click',e=>{const t=e.target.closest('.fq-nav [role=tab]');if(t)FQ_SEL(t)});
document.addEventListener('keydown',e=>{const t=e.target.closest&&e.target.closest('.fq-nav [role=tab]');if(!t)return;
 const T=[...t.parentNode.querySelectorAll('[role=tab]')],i=T.indexOf(t);let j=-1;
 if(['ArrowDown','ArrowRight'].includes(e.key))j=(i+1)%T.length;else if(['ArrowUp','ArrowLeft'].includes(e.key))j=(i-1+T.length)%T.length;else if(e.key==='Home')j=0;else if(e.key==='End')j=T.length-1;
 if(j>=0){e.preventDefault();T[j].focus();FQ_SEL(T[j])}});

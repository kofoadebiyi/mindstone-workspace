/* ===== zy_end (round 38): structure and layout fixes for LOGO band, WHO, FAQ, CLOSE. No copy changes:
   every visible string is read from the existing copy objects (ARCH_COPY, CV, FAQ_COPY) or from the variables below. ===== */

/* ---------- Logo band: label from a variable, label sits right before the logos, real alt names ---------- */
const END_BAND={label:'Trusted by teams at', /* lead: set the label text here */
 logos:[['qima','QIMA'],['epignosis','Epignosis'],['memrise','Memrise'],['risk-ledger','Risk Ledger']]};
SEC.BAND=()=>`<section class="zband zb2"><div class="in"><span class="zb-l">${END_BAND.label}</span><div class="zlogos">${END_BAND.logos.map(([f,n])=>`<img class="lg-${f}" src="${(window.LOGOSRC||{})[f]||'img/'+f+'.svg'}" alt="${n}">`).join('')}</div></div></section>`;

/* ---------- WHO: employee screen becomes a weekly-email card (strings live in ARCH_COPY._.ui.empMail) ---------- */
ARCH_COPY._.ui.empMail=ARCH_COPY._.ui.empMail||{
 from:'Mindstone',subj:'Your AI tips this week',note:'Only you see these tips',
 tips:[[ARCH_COPY._.ui.emp[1],ARCH_COPY._.ui.emp[2]]],btn:ARCH_COPY._.ui.emp[3]};
const END_LOCK='<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="7" width="10" height="7" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M5.5 7V5.2a2.5 2.5 0 015 0V7" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
ARCH_UI.emp=()=>{const m=ARCH_C().ui.empMail;return `<div class="ar-ui ar-mail"><div class="ar-mh"><span class="ar-mi">${ARCH_MK}</span><div><b>${m.subj}</b><small>${m.from}</small></div></div>
 ${m.tips.map(([t,p])=>`<div class="ar-mt"><small>${t}</small><p>${p}</p></div>`).join('')}
 <div class="ar-mf"><span class="ar-lk">${END_LOCK}${m.note}</span><span class="ar-btn g">${m.btn}</span></div></div>`};

/* WHO render: same three layouts; letter 1 adds a stacked list for phones (tabs + preview only from 641px up) */
SEC.WHO=()=>{const k=pk('who'),C=ARCH_C(),h=C.whoH,l=C.whoL,R=ARCH_R();
 if(k!==1)return ARCH_WHO();
 return `<section class="zs ar-who ar-wb">${SEL('who','Who it’s for')}<div class="in"><div class="ar-2h"><div><div class="k"><i></i>${C.whoK}</div><h2>${h}</h2></div>${LD(l)}</div>
  <div class="ar-tabs" data-run="arTab"><div class="ar-tl">${R.map(([id,r,t,p],i)=>`<button data-i="${i}"><small>${r}</small><b>${t}</b><p>${p}</p><i><em></em></i></button>`).join('')}</div>
  <div class="ar-tv">${R.map(([id],i)=>`<div class="ar-pane" data-i="${i}">${ARCH_UI[id]()}</div>`).join('')}</div></div>
  <div class="ar-mob">${R.map(([id,r,t,p])=>`<div class="ar-card"><div class="ar-tx"><small>${r}</small><h3>${t}</h3><p>${p}</p></div><div class="ar-stage">${ARCH_UI[id]()}</div></div>`).join('')}</div></div></section>`};

/* ---------- FAQ: one column (max 820px) in every layout, eyebrow, any number of items ---------- */
FAQ_COPY.kicker=FAQ_COPY.kicker||'FAQ';
SEC.FAQ=()=>{const k=pk('faq'),Q=FAQ_LIST(),h=FAQ_COPY.head[dir],sub=FAQ_COPY.sub;
 return `<section class="zs pq pq1 pq1-${'abc'[k]}">${SEL('faq','FAQ')}<div class="in"><div class="pq-col"><div class="pq-hd"><div class="k"><i></i>${FAQ_COPY.kicker}</div><h2>${h}</h2><p class="lds">${sub}</p></div>
  <div class="pq-acc">${Q.map((x,i)=>PROOF_ITEM(x,i,i===0)).join('')}</div></div></div></section>`};

/* ---------- CLOSE: real link (copy unchanged, from CV.close) ---------- */
SEC.CLOSE=()=>`<section class="zs closer2" id="register">${SEL('close','Close')}<div class="in"><h2>${CV.close[dir][0]}</h2><p class="lds" style="margin-left:auto;margin-right:auto">${CV.close[dir][1]}</p><div style="margin-top:30px"><a class="btn2" href="#register">Register for a free trial</a></div></div></section>`;

/* mobile bar: create it now as a real link, so zz_mcta.js finds it and only toggles it */
(()=>{if(document.querySelector('.mcta'))return;const b=document.createElement('a');b.className='mcta';b.href='#register';b.textContent='Register for a free trial';document.body.appendChild(b)})();

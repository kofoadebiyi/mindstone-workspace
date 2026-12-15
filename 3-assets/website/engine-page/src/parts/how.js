/* ===== HOW IT WORKS (agent: how). Rebel's four steps are the facts; copy rewritten for the buyer. ===== */
/* ALL visible strings live in HOW_COPY. Swap copy here; markup below reads only from it.
   steps: shared across directions unless HOW_COPY[dir].steps is set. head[k] = [headline, subhead] for hero letter A/B/C. */
const HOW_COPY={
 kicker:'How it works', cta:'See it in action',
 steps:[
  ['Set access','We build your dashboard. You choose who sees it.'],
  ['Connect your AI','The tools you already pay for, cleared by your own IT review.'],
  ['Set goals','A Champion and a goal for each team, tied to numbers you already track.'],
  ['Act on progress','See what’s moving, and the next step for every team.']],
 ui:{ /* words inside the step screens: keep them this short */
  acc:['Leaders','Champions','Everyone'],
  tools:['Claude','ChatGPT','Copilot'], approved:'Approved by IT',
  champ:['Priya Shah','Finance Champion','Goal: close in 3 days'],
  next:['7.0','3.4','days to close','Next step','Share the close skill with Procurement']},
 m:{head:[['Prove AI’s impact on the numbers you already report.','Connect your AI tools, give each team a goal, and track the change in one dashboard.'],
    ['See what AI changes, team by team.','Your AI tools feed one dashboard. Each team gets a Champion and a goal, so every gain ties to a number.'],
    ['From AI use to proven outcomes.','Connect your tools, set a goal for each team, and watch the numbers move.']]},
 i:{head:[['Get to results without another rollout.','Connect the AI you already pay for, put a Champion on each team, and act on the next step.'],
    ['Move from AI rollout to results, faster.','We set it up with you. Your Champions lead, and the Engine shows where to act next.'],
    ['Less setup. More results.','No new tool for your people. A Champion and a goal for each team, and a clear next step.']]},
 c:{head:[['Everything an AI leader would set up, without the hire.','Connect your AI tools, give each team a Champion and a goal, and give every leader a view of progress.'],
    ['AI leadership for every team, not one new hire.','A Champion leads each team. Every leader sees progress and the next step.'],
    ['Skip the search. Switch on the system.','Connect your AI tools, set goals with your Champions, and track progress in one view.']]},
 o:{head:[['Everything you need to lead AI change.','Connect your AI tools, give each team a Champion and a goal, and act on what the data shows.'],
    ['Your AI program, run on one system.','Champions on every team, goals tied to your numbers, and the next step always in view.'],
    ['Report progress without chasing anyone.','Your AI tools feed one view. Champions lead each team toward a goal you set.']]}};
const HOW_S=()=>HOW_COPY[dir].steps||HOW_COPY.steps;
/* keep C5.how in step with what renders, for anyone reading it */
['m','i','c','o'].forEach(d=>{C5.how[d]=HOW_COPY[d].head.map(([h,l])=>({h,l,st:(HOW_COPY[d].steps||HOW_COPY.steps).map(([t,p])=>[t,p])}))});

/* Step visuals: the action, almost no words. Tarrowline demo data only. */
const HOW_TG=on=>`<i class="hv-tg ${on?'on':''}"><b></b></i>`;
const HOW_CK='<svg viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-7"/></svg>';
const HOW_V={
 acc:()=>`<div class="hv hv-acc">${[['lead',1],['priya',1],['fin',0]].map(([p,o],i)=>`<div style="--i:${i}">${av(p)}<b>${HOW_COPY.ui.acc[i]}</b>${HOW_TG(o)}</div>`).join('')}</div>`,
 con:()=>`<div class="hv hv-con"><div class="hv-tools">${[['cl','✳'],['gp','◎'],['co','◆']].map(([c,g],i)=>`<span class="hv-tool ${c}" style="--i:${i}"><i>${g}</i>${HOW_COPY.ui.tools[i]}</span>`).join('')}</div><span class="hv-ok">${HOW_CK}${HOW_COPY.ui.approved}</span></div>`,
 champ:()=>{const [n,r,g]=HOW_COPY.ui.champ;return `<div class="hv hv-ch">${av('priya')}<div><b>${n}</b><span>${r}</span></div><em class="hv-goal">${g}</em></div>`},
 next:()=>{const [a,b,u,l,t]=HOW_COPY.ui.next;return `<div class="hv hv-nx"><div class="hv-num"><s>${a}</s><svg viewBox="0 0 24 12"><path d="M1 6h20M16 1l5 5-5 5"/></svg><b>${b}</b><span>${u}</span></div><div class="hv-act"><small>${l}</small><b>${t}</b></div></div>`}};
const HOW_F=['acc','con','champ','next'];

const HOW_HD=k=>{const [h,l]=HOW_COPY[dir].head[k];return `<div class="k"><i></i>${HOW_COPY.kicker}</div><h2>${h}</h2><p class="lds">${l}</p>`};
const HOW_CTA=()=>`<div class="hw-cta"><span class="btn2">${HOW_COPY.cta}</span></div>`;

/* A: four cards, each with one product moment on top */
const HOW_A=()=>`<section class="zs dark how how-a">${SEL('how',HOW_COPY.kicker)}<div class="in"><div class="how-hd">${HOW_HD(0)}</div>
 <div class="how-cards" data-run="field">${HOW_S().map(([t,p],i)=>`<div class="how-card ${RV(i,.12)}"><div class="how-vis">${HOW_V[HOW_F[i]]()}</div><div class="how-tx"><small>0${i+1}</small><b>${t}</b><p>${p}</p></div></div>`).join('')}</div>${HOW_CTA()}</div></section>`;

/* B: horizontal stepper, one large stage below (auto-advances) */
const HOW_B=()=>`<section class="zs dark how how-b">${SEL('how',HOW_COPY.kicker)}<div class="in"><div class="how-hd ctr">${HOW_HD(1)}</div>
 <div class="how-tabs" data-run="howB"><div class="how-rail">${HOW_S().map(([t,p],i)=>`<button data-i="${i}"><span class="how-dot">${i+1}</span><b>${t}</b><p>${p}</p><i class="how-pg"><em></em></i></button>`).join('')}</div>
 <div class="how-stage">${HOW_F.map((x,i)=>`<div class="how-fw" data-i="${i}"><div class="how-step-m"><span class="how-dot">${i+1}</span><b>${HOW_S()[i][0]}</b><p>${HOW_S()[i][1]}</p></div>${HOW_V[x]()}</div>`).join('')}</div></div>
 <div class="ctr">${HOW_CTA()}</div></div></section>`;

/* C: light. Sticky header left, vertical timeline right, a small moment beside each step */
const HOW_C=()=>`<section class="zs how how-c">${SEL('how',HOW_COPY.kicker)}<div class="in how-2c"><div class="how-side">${HOW_HD(2)}${HOW_CTA()}</div>
 <ol class="how-tl" data-run="field">${HOW_S().map(([t,p],i)=>`<li class="${RV(i,.15)}"><span class="how-n">${i+1}</span><div class="how-tx"><b>${t}</b><p>${p}</p></div><div class="how-vis">${HOW_V[HOW_F[i]]()}</div></li>`).join('')}</ol></div></section>`;

SEC.S3=()=>{const k=pk('how');return k===0?HOW_A():k===1?HOW_B():HOW_C()};
RUN.howB=r=>{const I=[...r.querySelectorAll('.how-rail button')],F=[...r.querySelectorAll('.how-fw')];let k=0,auto=!RM;
 const set=n=>{k=n;I.forEach((b,j)=>{b.classList.toggle('on',j===n);b.classList.toggle('done',j<n);b.classList.toggle('hold',!auto)});F.forEach((f,j)=>f.classList.toggle('on',j===n));if(auto)TO(()=>{if(auto&&k===n)set((n+1)%I.length)},5000)};
 I.forEach((b,j)=>b.onclick=()=>{auto=false;set(j)});set(0)};

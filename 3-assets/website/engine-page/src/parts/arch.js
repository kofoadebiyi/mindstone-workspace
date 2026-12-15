/* ===== arch: page architecture + WHO (for everyone responsible for AI success) + STACK (works across your AI stack) ===== */
/* ===== ARCH_COPY: every visible string for WHO and STACK. Copywriters: edit here only. `_` is shared; a direction key overrides any field. ===== */
const ARCH_COPY={
 _:{
  whoK:'Who it’s for',stackK:'Your AI stack',
  roles:{lead:'Leaders',champ:'AI Champions',emp:'Employees'},
  champ:['Know where to focus.','See which workflows are stuck and get a playbook to redesign them with AI.'],
  emp:['Get help in the flow of work.','Nudges and tips inside the AI tools they already use, right when they need them.'],
  goalK:'Tarrowline Finance goal',goalB:'Close the books in 3 days',
  pts:[['One view of every tool','Usage, time saved and cost, compared side by side.'],['Help inside the tool in use','Nudges and tips appear where people already work.'],['Keep the tools you have','No switching. Add the Engine to the stack you’ve built.']],
  core:'Transformation Engine',winT:'Connected AI tools · Tarrowline',winOk:'Connected',winPpl:'people',winTot:['All tools','Usage, time saved and cost in one view'],
  ui:{lead:['Finance','On track','Month-end close','3.4',' days','from 7.0 · goal 3 days','$16,600 back each month'],
      champ:['Priya Shah','Finance Champion','Workflows run with AI','18 of 24','Next to redesign','Intercompany matching','Manual','AI-assisted','Open playbook'],
      emp:['Claude','Write the March variance commentary','You’ve rewritten this 4 times. Paste an example of the format you want.','Show me'],
      nudges:[['Write the March variance commentary','You’ve rewritten this 4 times. Paste an example of the format you want.','Show me','fin'],
       ['Match these bank lines to the ledger','You’ve done this by hand for 4 weeks. I built you a skill for it.','Run once','fin'],
       ['Summarize this supplier contract','Your team has a contract-review skill. It checks the payment terms too.','Use the skill','x3'],
       ['Draft the Q1 board update','Start from last quarter’s update. I can pull in the new numbers.','Start from Q4','priya']]}},
 m:{whoH:'Built for everyone who owns AI success.',whoL:'Leaders see the return. AI Champions see where to focus. Employees get help in the moment.',
    lead:['Prove the return, team by team.','Progress on the goals you already track, and what AI is worth next to what it costs.'],goal:'One goal, three views of it.',
    stackH:'Every AI tool, measured the same way.',stackL:'Usage, time saved and cost across Claude, ChatGPT, Microsoft 365 Copilot and Rebel, in one view.'},
 i:{whoH:'Help at every level of AI change.',whoL:'The Engine steps in for leaders, AI Champions and the people doing the work.',
    lead:['Know where to step in.','See which teams are moving, which have stalled, and what it’s worth to fix.'],goal:'One goal. Help at every level.',
    stackH:'Help that follows people into any AI tool.',stackL:'The Engine works across Claude, ChatGPT, Microsoft 365 Copilot and Rebel, so help reaches people in the tool they already have open.'},
 c:{whoH:'Not one hire. Support at every level.',whoL:'A Chief AI Officer can’t sit in every team. The Engine works with your leaders, your AI Champions and every employee.',
    lead:['Get the weekly read on AI.','Every team’s progress and return, ready for your next leadership meeting.'],goal:'One goal, worked on at every level.',
    stackH:'One view across your whole AI stack.',stackL:'Every AI tool you pay for, compared on the same terms. Your people keep the tools they use.'},
 o:{whoH:'Equip everyone who makes AI succeed.',whoL:'You own the outcome. The Engine gives your leaders, AI Champions and employees what each needs to get there.',
    lead:['Lead with evidence.','Progress and return for every team, ready to share with your CEO and board.'],goal:'One goal. Everyone equipped for it.',
    stackH:'Works across the AI tools you already have.',stackL:'Keep the tools you’ve rolled out. The Engine connects to Claude, ChatGPT, Microsoft 365 Copilot and Rebel.'}};
const ARCH_C=()=>({...ARCH_COPY._,...ARCH_COPY[dir]});

/* Tools the Engine reads today (privacy doc / parts/FACTS_V2.md): Claude (Cowork), ChatGPT (Work, Codex), Microsoft 365 Copilot, Rebel. Never Gemini. */
const ARCH_T=[['Claude','#D97757',612],['ChatGPT','#10A37F',488],['Copilot','#2563EB',391],['Rebel','#4F46E5',96]];
const ARCH_GL={Claude:'<svg viewBox="0 0 20 20"><path d="M10 2.5v15M2.5 10h15M4.7 4.7l10.6 10.6M15.3 4.7L4.7 15.3" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg>',
 ChatGPT:'<svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="5.6" fill="none" stroke="#fff" stroke-width="2.2"/><circle cx="10" cy="10" r="1.6" fill="#fff"/></svg>',
 Copilot:'<svg viewBox="0 0 20 20"><path d="M4 13.5c0-4 2.5-7.5 6-7.5s6 3.5 6 7.5" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/><circle cx="7.4" cy="12.4" r="1.3" fill="#fff"/><circle cx="12.6" cy="12.4" r="1.3" fill="#fff"/></svg>',
 Rebel:'<svg viewBox="0 0 20 20"><path d="M6.5 16V4h4.2a3.4 3.4 0 010 6.8H6.5M10.4 10.8L14 16" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'};
const ARCH_TI=(n,c,s='')=>`<span class="ar-ti ${s}" style="background:${c}">${ARCH_GL[n]}</span>`;
const ARCH_MK=`<span class="ar-mk">//m</span>`;

/* ---------- WHO ---------- */
const ARCH_R=()=>{const C=ARCH_C();return [['lead',C.roles.lead,...C.lead],['champ',C.roles.champ,...C.champ],['emp',C.roles.emp,...C.emp]]};
/* product moments (Tarrowline) */
const ARCH_UI={
 lead:()=>{const u=ARCH_C().ui.lead;return `<div class="ar-ui ar-lead"><div class="ar-uh"><span>${u[0]}</span><em class="ar-ok">${u[1]}</em></div>
  <small>${u[2]}</small><div class="ar-big">${u[3]}<span>${u[4]}</span></div><div class="ar-sub">${u[5]}</div>
  <div class="ar-bar"><i style="width:88%"></i></div><div class="ar-chip">${u[6]}</div></div>`},
 champ:()=>{const u=ARCH_C().ui.champ;return `<div class="ar-ui ar-champ"><div class="ar-uh">${av('priya')}<span><b>${u[0]}</b> · ${u[1]}</span></div>
  <div class="ar-wf"><span>${u[2]}</span><b>${u[3]}</b></div><div class="ar-bar"><i style="width:75%"></i></div>
  <div class="ar-next"><small>${u[4]}</small><b>${u[5]}</b><div class="ar-stp"><em>${u[6]}</em><i>→</i><em class="on">${u[7]}</em></div><span class="ar-btn">${u[8]}</span></div></div>`},
 emp:()=>{const u=ARCH_C().ui.emp;return `<div class="ar-ui ar-emp"><div class="ar-uh">${ARCH_TI('Claude','#D97757','sm')}<span>${u[0]}</span></div>
  <div class="ar-u">${u[1]}</div>
  <div class="ar-nd"><div class="h">${ARCH_MK}<span>Mindstone</span>${av('fin')}</div><p>${u[2]}</p><span class="ar-btn g">${u[3]}</span></div></div>`}};
const ARCH_WHO=()=>{const k=pk('who'),C=ARCH_C(),h=C.whoH,l=C.whoL,R=ARCH_R();
 const hd=`<h2>${h}</h2>${LD(l)}`;
 if(k===0)return `<section class="zs ar-who ar-wa">${SEL('who','Who it’s for')}<div class="in"><div class="ctr"><div class="k"><i></i>${C.whoK}</div>${hd}</div>
  <div class="ar-3" data-run="field">${R.map(([id,r,t,p],i)=>`<div class="ar-card ${RV(i)}"><div class="ar-stage">${ARCH_UI[id]()}</div><div class="ar-tx"><small>${r}</small><h3>${t}</h3><p>${p}</p></div></div>`).join('')}</div></div></section>`;
 if(k===1)return `<section class="zs ar-who ar-wb">${SEL('who','Who it’s for')}<div class="in"><div class="ar-2h"><div><div class="k"><i></i>${C.whoK}</div><h2>${h}</h2></div>${LD(l)}</div>
  <div class="ar-tabs" data-run="arTab"><div class="ar-tl">${R.map(([id,r,t,p],i)=>`<button data-i="${i}"><small>${r}</small><b>${t}</b><p>${p}</p><i><em></em></i></button>`).join('')}</div>
  <div class="ar-tv">${R.map(([id],i)=>`<div class="ar-pane" data-i="${i}">${ARCH_UI[id]()}</div>`).join('')}</div></div></div></section>`;
 return `<section class="zs ar-who ar-wc">${SEL('who','Who it’s for')}<div class="in"><div class="ctr"><div class="k"><i></i>${C.whoK}</div>${hd}</div>
  <div class="ar-rows" data-run="field">${R.map(([id,r,t,p],i)=>`<div class="ar-row ${RV(i,.15)}"><div class="ar-tx"><small>${r}</small><h3>${t}</h3><p>${p}</p></div><div class="ar-stage">${ARCH_UI[id]()}</div></div>`).join('')}</div></div></section>`};

/* ---------- STACK ---------- */
const ARCH_STACK=()=>{const k=pk('stack'),C=ARCH_C(),h=C.stackH,l=C.stackL,ARCH_PTS=C.pts;
 if(k===0){const P=[[16,22],[84,22],[16,78],[84,78]];
  return `<section class="zs ar-st ar-sa">${SEL('stack','AI stack')}<div class="in"><div class="ctr"><div class="k"><i></i>${C.stackK}</div><h2>${h}</h2>${LD(l)}</div>
  <div class="ar-hub" data-run="field"><svg class="ar-ln" viewBox="0 0 100 100" preserveAspectRatio="none">${P.map(([x,y])=>`<path d="M50 50 L${x} ${y}"/>`).join('')}</svg>
   <div class="ar-core"><span class="ar-mk">//m</span><b>${C.core}</b></div>
   ${ARCH_T.map(([n,c],i)=>`<div class="ar-tp" style="left:${P[i][0]}%;top:${P[i][1]}%"><div class="ar-tool ${RV(i+1,.15)}">${ARCH_TI(n,c)}<b>${n}</b></div></div>`).join('')}</div>
  <div class="ar-pts">${ARCH_PTS.map(([t,p])=>`<div><b>${t}</b><p>${p}</p></div>`).join('')}</div></div></section>`}
 if(k===1)return `<section class="zs ar-st ar-sb">${SEL('stack','AI stack')}<div class="in ar-2c"><div><div class="k"><i></i>${C.stackK}</div><h2>${h}</h2>${LD(l)}
  <ul class="ar-ul">${ARCH_PTS.map(([t,p])=>`<li>${CK}<span><b>${t}.</b> ${p}</span></li>`).join('')}</ul></div>
  <div class="ar-win" data-run="field"><div class="ar-wt"><i></i><i></i><i></i><span>${C.winT}</span></div>
   ${ARCH_T.map(([n,c,p],i)=>`<div class="ar-tr ${RV(i,.1)}">${ARCH_TI(n,c)}<b>${n}</b><i><em style="width:${Math.round(p/6.4)}%;background:${c}"></em></i><span class="ar-pp">${p} ${C.winPpl}</span><em class="ar-ok">${C.winOk}</em></div>`).join('')}
   <div class="ar-tot"><span>${C.winTot[0]}</span><b>${C.winTot[1]}</b></div></div></div></section>`;
 const NUD=C.ui.nudges;
 return `<section class="zs ar-st ar-sc">${SEL('stack','AI stack')}<div class="in"><div class="ctr"><div class="k"><i></i>${C.stackK}</div><h2>${h}</h2>${LD(l)}</div>
  <div class="ar-sw" data-run="arTab"><div class="ar-tl ar-tl4">${ARCH_T.map(([n,c],i)=>`<button data-i="${i}">${ARCH_TI(n,c,'sm')}<b>${n}</b><i><em></em></i></button>`).join('')}</div>
  <div class="ar-tv">${ARCH_T.map(([n,c],i)=>{const [q,t,b,p]=NUD[i];return `<div class="ar-pane" data-i="${i}"><div class="ar-ui ar-tw"><div class="ar-uh">${ARCH_TI(n,c,'sm')}<span>${n}</span></div><div class="ar-u">${q}</div><div class="ar-nd"><div class="h">${ARCH_MK}<span>Mindstone</span>${av(p)}</div><p>${t}</p><span class="ar-btn g">${b}</span></div></div></div>`}).join('')}</div></div>
  <div class="ar-pts">${ARCH_PTS.map(([t,p])=>`<div><b>${t}</b><p>${p}</p></div>`).join('')}</div></div></section>`};

/* tabs: auto-rotate until clicked */
RUN.arTab=r=>{const B=[...r.querySelectorAll('.ar-tl button')],P=[...r.querySelectorAll('.ar-pane')];let k=0,auto=!RM;
 const set=n=>{k=n;B.forEach((b,j)=>{b.classList.toggle('on',j===n);b.classList.toggle('hold',!auto)});P.forEach((p,j)=>p.classList.toggle('on',j===n));
  if(auto)TO(()=>{if(auto&&k===n)set((n+1)%B.length)},5200)};
 B.forEach((b,j)=>b.onclick=()=>{auto=false;set(j)});set(0)};

SEC.WHO=ARCH_WHO;SEC.STACK=ARCH_STACK;
/* Recommended order (Kofo: PROOF between features and How it works). FLOWW, FIELD and S5 are cut: FLOWW's job moves into WHO (employees) and STACK; FIELD into PROOF; S5 into FAQ. */
const ARCH_ORDER=['BAND','FEAT','PROOF','S3','WHO','STACK','FAQ','CLOSE'];
ORDER=ARCH_ORDER.filter(n=>SEC[n]);
/* Parts load alphabetically, so PROOF/FAQ don't exist yet here and a later part may reset ORDER.
   Lead: after all parts, set ORDER=ARCH_ORDER.filter(n=>SEC[n]) (or drop the ORDER line in proof.js). */

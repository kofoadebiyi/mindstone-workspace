/* ================= PROOF (credibility band) + FAQ (objections) — part: proof =================
   ALL VISIBLE STRINGS ARE IN PROOF_COPY and FAQ_COPY below, so new copy can drop in.
   Sources for every fact are in parts/proof.md. No placeholders left.
   A/B/C follow the hero letter via pk(). */

const PROOF_COPY={
 kicker:'Why it works',
 head:{ /* per direction: h = headline, l = line under it */
  m:{h:'Built on real AI transformations.',l:'The Engine measures what Mindstone’s transformation partners learned to look for while supporting real companies through AI change.'},
  i:{h:'Built on what works in real AI transformations.',l:'The help it sends comes from what Mindstone’s transformation partners have seen get teams moving at real companies.'},
  c:{h:'The experience of an AI leader, built in.',l:'The Engine is built on what Mindstone’s transformation partners learned running AI change at real companies.'},
  o:{h:'Built on what has worked for other AI owners.',l:'The playbooks you and your AI Champions get come from what Mindstone’s transformation partners learned supporting real companies.'}},
 /* stats (all approved in the Sales Reference Framework → Social Proof Library; see proof.md).
    pre/n/dec/suf build the numeral (n animates), l = label, who = customer, src = note shown under "Show notes" */
 stats:[
  {pre:'',n:10000,dec:0,suf:'+',l:'professionals coached by Mindstone',who:'',src:'mindstone.com/llms.txt “10,000+ professionals coached”. Kofo to confirm figure (Sales Reference Framework has 15,000+, not on mindstone.com)'},
  {pre:'',n:79,dec:0,suf:'%',l:'daily active users after a 3-week AI Champion phase',who:'Epignosis',src:'Sales Reference Framework → Social Proof Library, Epignosis (approved there). Confirm cleared for external use'},
  {pre:'',n:50,dec:0,suf:'+',l:'agentic workflows across 12 departments in the first 3 months',who:'Epignosis',src:'Sales Reference Framework → Social Proof Library, Epignosis. Confirm cleared'},
  {pre:'',n:7,dec:0,suf:'',l:'company-wide skills created by teams in the 3-week Champion phase',who:'Epignosis',src:'Sales Reference Framework → Social Proof Library, Epignosis. Confirm cleared'}],
 rowStats:[0,1,2], footStats:[1,2,3],
 caseLabel:'At Epignosis', caseStats:[1,2,3],
 resultsNote:'Results from Mindstone coaching programs and AI Champion networks. The Engine is built on what they taught us.',
 learnedLead:'Learned from',
 learned:[['Coaching programs','for leaders and whole teams'],['AI Champion networks','in every department'],['PACE sessions','with leadership teams']],
 bigCaption:'professionals coached by Mindstone. What their teams needed to change is built into the Engine.',
 flowLabel:'What the Engine learned from',
 engine:'The Transformation Engine'};

const FAQ_COPY={
 head:{m:'Questions finance and IT will ask.',i:'Before you say yes.',c:'What leaders ask before they bring it in.',o:'What you’ll be asked, and what you can say.'},
 sub:'Anything else? Ask us when you register.',
 order:['roi','data','tools','setup','build','champ'],
 /* q = question, a = answer (HTML allowed). Facts checked: see proof.md */
 items:{
  roi:{q:'Can we really prove a return on AI?',a:'Yes, in the numbers you already report. The Engine values the time AI saves at the hourly rates you set and puts it next to what you spend on each AI tool. Each team’s goals are tied to outcomes you already track, like days to close or reply time, against baselines you set. So you see whether AI use is moving them, team by team.'},
  data:{q:'What data do you see, and who sees it?',a:'Your prompts and replies stay in your environment. The Engine’s collector runs in your own cloud, which you control, and keeps them there, encrypted with a key Mindstone never receives. It only talks outbound to Mindstone; nothing can open a connection into your network. Mindstone receives usage figures: counts, costs, estimated time saved and the names of the tools and skills people use. The one exception is success stories, short filtered write-ups of a piece of work, which people can keep private. In the dashboard, your leaders see usage by person, AI Champions see their own teams, and only each person sees their own tips. <a href="https://transformation.mindstone.com/privacy" target="_blank" rel="noopener">Read exactly what goes where</a>.'},
  tools:{q:'Which AI tools does it work with?',a:'Claude (Cowork), ChatGPT (Work and Codex), Microsoft 365 Copilot and Rebel, Mindstone’s own AI workspace. Your admins connect each one. For Copilot that’s your own Microsoft Entra app, with nothing installed on anyone’s computer. Your people keep using the tools they already have.'},
  setup:{q:'How long does setup take, and what do we need to do?',a:'A Mindstone transformation partner runs the kickoff, sets up the Engine with you and maps your baselines. Your IT and security team reviews and approves the connection to each AI tool. You pick one AI Champion per team and set goals from outcomes you already track. The partner then helps you read the signals and prepare leadership reviews, until your team runs it on its own.'},
  build:{q:'Could we build this in-house?',a:'You can count usage in-house. The hard part is tying it to business goals, finding the step where work is stuck, and getting help to people inside their AI tools. The Engine does that now, and it’s built on what Mindstone’s transformation partners learned at real companies. That isn’t something you can pull from a usage export.'},
  champ:{q:'Does it replace our AI Champions or coaching?',a:'No. It makes them go further. The Engine handles the routine follow-up inside people’s AI tools, like a tip mid-task or a skill built for work they keep doing by hand. It tells your Champions and coaches where a person is needed, with a playbook for what to do.'}},
 /* per-direction overrides: only the fields that change */
 dir:{
  m:{roi:{a:'Yes, in the numbers you already report. Time saved is valued at the hourly rates you set and shown next to what each AI tool costs. Each team’s goals are tied to outcomes you already track, like days to close, against baselines you set. Every figure traces back to real work in your AI tools, so finance can check it.'}},
  i:{champ:{a:'No. It gives them a head start. The Engine steps in on its own where a tip or a skill is enough, inside the AI tool people already use. When it takes a person, it tells your Champions and coaches where to go and which play to run, then tracks whether it worked.'}},
  c:{build:{q:'Could we hire for this, or build it in-house?',a:'You could. But one hire can’t be in every team at once, and an in-house build usually stops at counting usage. The Engine covers every team from day one and puts the view in every leader’s hands. It’s built on what Mindstone’s transformation partners learned running AI change at real companies.'},
     roi:{a:'Yes. Time saved is valued at the hourly rates you set, next to what each AI tool costs, so your CFO can check the math. Each team’s goals are tied to outcomes you already report, against baselines you set.'}},
  o:{champ:{q:'Does it do the AI owner’s job, or replace our Champions?',a:'Neither. You own the outcome and make the calls. The Engine gives you the evidence, the priorities and the playbooks, and it handles routine follow-up inside people’s AI tools so your Champions can focus where a person is needed.'}}}};

/* ---------- PROOF render ---------- */
const PROOF_FMT=x=>x.n.toLocaleString('en-US',{minimumFractionDigits:x.dec,maximumFractionDigits:x.dec});
const PROOF_B=x=>`<b data-n="${x.n}" data-d="${x.dec}" data-p="${x.pre}">${x.pre}${PROOF_FMT(x)}${x.suf?`<em>${x.suf}</em>`:''}</b>`;
const PROOF_NUM=(x,i,cls='')=>`<div class="pf-st ${cls} ${RV(i,.15)}">${PROOF_B(x)}<span>${x.who?`<strong>${x.who}</strong> `:''}${x.l}</span><small class="demo">Source: ${x.src}</small></div>`;
SEC.PROOF=()=>{const k=pk('proof'),P=PROOF_COPY,c=P.head[dir],K=`<div class="k"><i></i>${P.kicker}</div>`;
 const src=`<p class="pf-src">${P.learnedLead} ${P.learned.map(([a])=>`<span>${a}</span>`).join('<i></i>')}</p>`;
 if(k===0)return `<section class="zs pf pf-a">${SEL('proof','Credibility')}<div class="in"><div class="pf-hd">${K}<h2>${c.h}</h2><p class="lds">${c.l}</p></div>
  <div class="pf-row" data-run="pfnum">${P.rowStats.map((j,i)=>PROOF_NUM(P.stats[j],i)).join('')}</div><p class="pf-note">${P.resultsNote}</p>${src}</div></section>`;
 if(k===1){const s0=P.stats[0];return `<section class="zs pf pf-b">${SEL('proof','Credibility')}<div class="in"><div class="pf-hd">${K}<h2>${c.h}</h2></div>
  <div class="pf-2" data-run="pfnum"><div class="pf-case ${RV(0)}"><small>${P.caseLabel}</small>${P.caseStats.map((j,i)=>{const x=P.stats[j];return `<div class="pf-cs ${i?'':'big'}">${PROOF_B(x)}<span>${x.l}</span><small class="demo">Source: ${x.src}</small></div>`}).join('')}</div>
  <div class="pf-col"><p class="lds">${c.l}</p>${PROOF_NUM(s0,1,'h')}<p class="pf-note">${P.resultsNote}</p>${src}</div></div></div></section>`}
 const s0=P.stats[0];
 return `<section class="zs pf pf-c">${SEL('proof','Credibility')}<div class="in"><div class="pf-hd">${K}<h2>${c.h}</h2></div>
  <div class="pf-big" data-run="pfnum"><div class="pf-hero ${RV(0)}">${PROOF_B(s0)}<span>${P.bigCaption}</span><small class="demo">Source: ${s0.src}</small></div>
  <div class="pf-flow"><small>${P.flowLabel}</small>${P.learned.map(([a,b],i)=>`<div class="${RV(i+1,.15)}"><b>${a}</b><span>${b}</span></div>`).join('')}<div class="pf-eng ${RV(4,.15)}">${P.engine}</div></div></div>
  <div class="pf-foot" data-run="pfnum">${P.footStats.map(j=>{const x=P.stats[j];return `<div>${PROOF_B(x)}<span><strong>${x.who}</strong> ${x.l}</span></div>`}).join('')}</div><p class="pf-note">${P.resultsNote}</p></div></section>`};

/* count-up for sourced numerals only */
RUN.pfnum=r=>{r.querySelectorAll('.R').forEach(x=>x.classList.remove('hide'));
 r.querySelectorAll('b[data-n]').forEach(b=>{const to=+b.dataset.n,d=+b.dataset.d||0,pre=b.dataset.p||'',em=b.querySelector('em'),sx=em?em.outerHTML:'';if(RM||!to)return;let t0=null;
  const f=t=>{if(!t0)t0=t;const k=Math.min(1,(t-t0)/1200),e=1-Math.pow(1-k,3);b.innerHTML=pre+(to*e).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d})+sx;if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)})};

/* ---------- FAQ render (accessible accordion: real buttons, aria-expanded/controls, labelled regions) ---------- */
const FAQ_LIST=()=>FAQ_COPY.order.map(k=>Object.assign({},FAQ_COPY.items[k],(FAQ_COPY.dir[dir]||{})[k]||{}));
const PROOF_ITEM=(x,i,open)=>`<div class="pq-i ${open?'on':''}"><h3><button type="button" id="pq-b${i}" aria-expanded="${open}" aria-controls="pq-p${i}"><span>${x.q}</span><i aria-hidden="true"></i></button></h3><div class="pq-p" id="pq-p${i}" role="region" aria-labelledby="pq-b${i}"><div><p>${x.a}</p></div></div></div>`;
SEC.FAQ=()=>{const k=pk('faq'),Q=FAQ_LIST(),h=FAQ_COPY.head[dir],sub=FAQ_COPY.sub;
 if(k===0)return `<section class="zs pq pq-a">${SEL('faq','FAQ')}<div class="in pq-2"><div class="pq-hd"><h2>${h}</h2><p class="lds">${sub}</p></div><div class="pq-acc">${Q.map((x,i)=>PROOF_ITEM(x,i,i===0)).join('')}</div></div></section>`;
 if(k===1)return `<section class="zs pq pq-b">${SEL('faq','FAQ')}<div class="in"><div class="pq-hd"><h2>${h}</h2><p class="lds">${sub}</p></div><div class="pq-grid"><div class="pq-acc">${Q.map((x,i)=>i%2?'':PROOF_ITEM(x,i,i===0)).join('')}</div><div class="pq-acc">${Q.map((x,i)=>i%2?PROOF_ITEM(x,i,false):'').join('')}</div></div></div></section>`;
 return `<section class="zs pq pq-c">${SEL('faq','FAQ')}<div class="in"><div class="pq-hd ctr"><h2>${h}</h2><p class="lds">${sub}</p></div><div class="pq-acc pq-one">${Q.map((x,i)=>PROOF_ITEM(x,i,i===0)).join('')}</div></div></section>`};
/* one delegated handler, so the accordion works before it scrolls into view */
document.addEventListener('click',e=>{const b=e.target.closest('.pq-i button');if(!b)return;const q=b.closest('.pq-i'),o=!q.classList.contains('on');q.classList.toggle('on',o);b.setAttribute('aria-expanded',o)});

ORDER=['BAND','FEAT','PROOF','S3','FAQ','CLOSE'];

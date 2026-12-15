/* ===== zy_mid (round 38): credibility band structure + How it works step screens and layout.
   No section copy here. Headlines, subs, step titles/bodies and band lines come from CV / HOW_COPY / PROOF_COPY (set by the lead).
   Only the short words inside the step screens live in HOW_COPY.ui (screen labels). ===== */

/* ---------- shared helpers ---------- */
const ZM_NB=s=>String(s==null?'':s).replace(/(\d)-(week|month|day|minute|hour)/g,'$1‑$2'); /* keep "3-week" on one line */

/* ---------- CREDIBILITY BAND ---------- */
/* Letter 2 flow: PACE (internal jargon) out, transformation partners in. Lead may override PROOF_COPY.learned later. */
PROOF_COPY.learned=PROOF_COPY.learned.map(r=>/^PACE/i.test(r[0])?['Transformation partners','who set it up with you']:r);
PROOF_COPY.resultsNote='';           /* "before the Engine" note removed in every letter */
if(!PROOF_COPY.caseLabel||PROOF_COPY.caseLabel==='At Epignosis')PROOF_COPY.caseLabel='At Epignosis, with a Mindstone AI Champion program';

const ZM_L=x=>ZM_NB(x.l);
const ZM_NUM=(x,i,cls='')=>`<div class="pf-st ${cls} ${RV(i,.15)}">${PROOF_B(x)}<span>${ZM_L(x)}</span><small class="demo">Source: ${x.src}</small></div>`;
SEC.PROOF=()=>{const k=pk('proof'),P=PROOF_COPY,c=P.head[dir],K=P.kicker?`<div class="k"><i></i>${P.kicker}</div>`:'';
 const own=P.stats.find(x=>!x.who)||P.stats[0], cs=P.caseStats.map(j=>P.stats[j]);
 const lede=c.l?`<p class="lds">${c.l}</p>`:'';
 /* r39: heading left, line right (no empty quadrant); one shared baseline for the numbers */
 const HD=`<div class="pf-hd zm-hd2${lede?'':' zm-solo'}"><div>${K}<h2>${c.h}</h2></div>${lede}</div>`;
 /* A: Mindstone-wide number, then the Epignosis pair under one label */
 if(k===0){const pair=P.rowStats.map(j=>P.stats[j]).filter(x=>x.who);
  return `<section class="zs pf pf-a zm-pf">${SEL('proof','Credibility')}<div class="in">${HD}
  <div class="pf-row zm-row" data-run="pfnum">${ZM_NUM(own,0)}<div class="zm-grp"><small class="zm-cap">${P.caseLabel}</small><div class="zm-pair">${pair.map((x,i)=>ZM_NUM(x,i+1)).join('')}</div></div></div></div></section>`}
 /* B: Epignosis card left; Mindstone-wide number right, centred on the card */
 if(k===1)return `<section class="zs pf pf-b zm-pf">${SEL('proof','Credibility')}<div class="in">${HD}
  <div class="pf-2 zm-2b" data-run="pfnum"><div class="pf-case ${RV(0)}"><small>${P.caseLabel}</small>${cs.map((x,i)=>`<div class="pf-cs ${i?'':'big'}">${PROOF_B(x)}<span>${ZM_L(x)}</span><small class="demo">Source: ${x.src}</small></div>`).join('')}</div>
  <div class="pf-col">${ZM_NUM(own,1,'h zm-own')}</div></div></div></section>`;
 /* C: heading left, big number right; Epignosis row under one label */
 return `<section class="zs pf pf-c zm-pf">${SEL('proof','Credibility')}<div class="in"><div class="zm-c2"><div class="pf-hd">${K}<h2>${c.h}</h2>${lede}</div>
  <div class="pf-big" data-run="pfnum"><div class="pf-hero ${RV(0)}">${PROOF_B(own)}<span>${ZM_NB(P.bigCaption)}</span><small class="demo">Source: ${own.src}</small></div></div></div>
  <small class="zm-cap zm-fcap">${P.caseLabel}</small><div class="pf-foot zm-foot" data-run="pfnum">${P.footStats.map(j=>{const x=P.stats[j];return `<div>${PROOF_B(x)}<span>${ZM_L(x)}</span></div>`}).join('')}</div></div></section>`};

/* ---------- HOW IT WORKS: step screens (actions, not text). Tarrowline demo data. ---------- */
Object.assign(HOW_COPY.ui,{
 setup:['Your partner','You','Baseline set'],
 tools4:[['cl','Claude'],['gp','ChatGPT'],['co','Copilot'],['rb','Rebel']], approved:'Approved by your IT',
 cloud:'Your cloud',
 goal:['Priya Shah','Finance Champion','days to close','Goal','Back it','Backed'],
 example:'Example'});
if(HOW_COPY.ui.privacyLink==null)HOW_COPY.ui.privacyLink='See exactly what goes where'; /* placeholder; lead sets final text */
HOW_COPY.ui.privacyHref=HOW_COPY.ui.privacyHref||'#privacy';

const ZM_CK='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7"/></svg>';
const ZM_MARK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 17V8l7 5 7-5v9"/></svg>';
const ZM_TOOL={cl:'<svg viewBox="0 0 24 24"><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4"/></svg>',
 gp:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.5"/></svg>',
 co:'<svg viewBox="0 0 24 24"><path d="M12 4l7 8-7 8-7-8z"/></svg>',
 rb:'<svg viewBox="0 0 24 24"><path d="M7 19V5h6a4 4 0 010 8H7m5 0l5 6"/></svg>'};
const ZM_BUB='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6a2 2 0 012-2h12a2 2 0 012 2v8a2 2 0 01-2 2H10l-4 4v-4H6a2 2 0 01-2-2z"/></svg>';
const ZM_LOCK='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>';
const ZM_BARS='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19v-5M10 19V9M15 19v-7M20 19V5"/></svg>';

HOW_V.setup=()=>{const [p,y,b]=HOW_COPY.ui.setup;return `<div class="hv zv zv-setup">
 <div class="zv-pair"><figure>${av('coach')}<figcaption>${p}</figcaption></figure>
 <i class="zv-link" aria-hidden="true"></i>
 <figure>${av('fin')}<figcaption>${y}</figcaption></figure></div>
 <span class="hv-ok zv-chip">${b}${ZM_CK}</span></div>`};
HOW_V.tools=()=>`<div class="hv zv zv-tools"><div class="zv-tiles">${HOW_COPY.ui.tools4.map(([c,n],i)=>`<span class="zv-t ${c}" style="--i:${i}"><i>${ZM_TOOL[c]}</i>${n}</span>`).join('')}</div><span class="hv-ok zv-chip">${ZM_CK}${HOW_COPY.ui.approved}</span></div>`;
HOW_V.cloud=()=>`<div class="hv zv zv-cloud"><div class="zv-box"><small>${ZM_LOCK}${HOW_COPY.ui.cloud}</small><div class="zv-bubs"><i>${ZM_BUB}</i><i>${ZM_BUB}</i></div></div>
 <div class="zv-out" aria-hidden="true"><i class="zv-line"><b>${ZM_BARS}</b></i></div><span class="xav zv-ms zv-dst" title="Mindstone">${ZM_MARK}</span></div>`;
HOW_V.goal=()=>{const [n,r,u,g,bk,bd]=HOW_COPY.ui.goal,X=HOW_COPY.ui.example,from=7,to=3.4,goal=3,max=7.6;
 const pc=v=>(v/max*100).toFixed(1)+'%';
 return `<div class="hv zv zv-goal"><em class="zv-ex">${X}</em><div class="zv-who">${av('priya')}<div><b>${n}</b><span>${r}</span></div></div>
 <div class="zv-bar" style="--from:${pc(from)};--to:${pc(to)};--goal:${pc(goal)}"><i class="zv-fill"></i><i class="zv-gm"><small>${g}: ${goal} days</small></i></div>
 <div class="zv-nums"><s>7.0</s><b>3.4</b><span>${u}</span>${dir==='o'?`<button type="button" class="zv-back" tabindex="-1"><span>${bk}</span><span>${bd} ${ZM_CK}</span></button>`:''}</div></div>`};
HOW_V.champ=()=>`<div class="hv zv zv-champ">${HOW_COPY.ui.champs.map(([t,a],i)=>`<div class="zv-row" style="--i:${i}"><b>${t}</b>${av(a)}<span class="zv-crown">${ZM_CK}</span></div>`).join('')}</div>`;
HOW_COPY.ui.champs=HOW_COPY.ui.champs||[['Finance','priya'],['Procurement','shead']];
HOW_F.splice(0,HOW_F.length,'setup','tools','cloud','goal');
/* Screens follow the step copy, so the lead can reorder or merge steps without touching this file.
   Override with HOW_COPY.ui.frames (array of 4 keys) and HOW_COPY.ui.privacyStep (index) if needed. */
const ZM_FR=()=>{if(HOW_COPY.ui.frames)return HOW_COPY.ui.frames;const used=new Set();
 return HOW_S().map(([t,p],i)=>{const T=t.toLowerCase(),B=(t+' '+p).toLowerCase();
  const k=/champion/.test(T)?'champ':/prompt|cloud|environment|your data/.test(T)?'cloud':/tool|\bai you\b|pay for/.test(T)?'tools':/expert|set ?up|baseline|partner|started/.test(T)&&!used.has('setup')?'setup':/goal|return|act|decide|next|picture|measur/.test(T)?'goal':i===0?'setup':['setup','tools','cloud','goal'][i];
  used.add(k);return k})};
const ZM_PS=()=>HOW_COPY.ui.privacyStep!=null?HOW_COPY.ui.privacyStep:Math.max(0,HOW_S().findIndex(([t,p])=>/cloud|environment|prompts/i.test(t+' '+p)));

/* ---------- HOW renderers (same structure as how.js, plus the step-3 privacy link slot) ---------- */
const ZM_PL=i=>i===ZM_PS()&&HOW_COPY.ui.privacyLink?`<a class="zm-pl" href="${HOW_COPY.ui.privacyHref}">${HOW_COPY.ui.privacyLink} <span aria-hidden="true">→</span></a>`:'';
const ZM_HA=()=>`<section class="zs dark how how-a zm-how">${SEL('how',HOW_COPY.kicker)}<div class="in"><div class="how-hd">${HOW_HD(0)}</div>
 <div class="how-cards" data-run="field">${HOW_S().map(([t,p],i)=>`<div class="how-card ${RV(i,.12)}"><div class="how-tx"><small>0${i+1}</small><b>${t}</b><p>${p}</p>${ZM_PL(i)}</div><div class="how-vis">${HOW_V[HOW_F[i]]()}</div></div>`).join('')}</div>${HOW_CTA()}</div></section>`;
const ZM_HB=()=>`<section class="zs dark how how-b zm-how">${SEL('how',HOW_COPY.kicker)}<div class="in"><div class="how-hd ctr">${HOW_HD(1)}</div>
 <div class="how-tabs" data-run="howB"><div class="how-rail">${HOW_S().map(([t,p],i)=>`<button data-i="${i}"><span class="how-dot">${i+1}</span><b>${t}</b><p>${p}</p><i class="how-pg"><em></em></i></button>`).join('')}</div>
 <div class="how-stage">${HOW_F.map((x,i)=>`<div class="how-fw" data-i="${i}"><div class="how-step-m"><span class="how-dot">${i+1}</span><b>${HOW_S()[i][0]}</b><p>${HOW_S()[i][1]}</p></div>${HOW_V[x]()}${ZM_PL(i)}</div>`).join('')}</div></div>
 <div class="ctr">${HOW_CTA()}</div></div></section>`;
const ZM_HC=()=>`<section class="zs how how-c zm-how">${SEL('how',HOW_COPY.kicker)}<div class="in how-2c"><div class="how-side">${HOW_HD(2)}${HOW_CTA()}</div>
 <ol class="how-tl" data-run="field">${HOW_S().map(([t,p],i)=>`<li class="${RV(i,.15)}"><span class="how-n">${i+1}</span><div class="how-tx"><b>${t}</b><p>${p}</p>${ZM_PL(i)}</div><div class="how-vis">${HOW_V[HOW_F[i]]()}</div></li>`).join('')}</ol></div></section>`;
SEC.S3=()=>{const k=pk('how');HOW_F.splice(0,HOW_F.length,...ZM_FR());return k===0?ZM_HA():k===1?ZM_HB():ZM_HC()};

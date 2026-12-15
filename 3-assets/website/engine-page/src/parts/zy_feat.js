/* ===== zy_feat (round 38): features section screens, demo data and layout fixes. Card copy lives in zx_copy.js (lead); screens follow it. =====
   Demo canon (Tarrowline): close 7.0 -> 3.4 days (goal 3); $16,600 back a month for $1,100 of AI; 46 hours a week;
   18 of 24 Finance workflows; Priya Shah = Finance Champion; Leo Grant = Procurement. One skill-usage count: 38 uses.
   Product answers (r38/answers.md): no cross-company benchmarks, no value ranking of next actions, leaders see the whole
   company, Champion playbook is live, in-tool tips and the skill-building nudge are roadmap ("Coming soon"). */

/* ---------- m + i (feat_mi) ---------- */
/* "Where to step in": a signal read from usage data, not from reading conversations. Tags stay (locked m card 4). */
FMI_BN[1]=['Cultural','#D97706','Procurement’s AI use flat for 3 weeks','Needs a leader'];
FMI_BN[2]=['Personal','#9333EA','5 people in Finance haven’t used AI in 3 weeks','For your AI Champion'];

/* i: suggested next actions. No $ per action, no ranking, nothing already done (bank reconciliation is done in m). */
/* Each next action has an owner (card 3 copy): Priya Shah = Finance Champion, Jordan Lee = Sales, Leo Grant = Procurement */
FMI_ROI.splice(0,FMI_ROI.length,['Automate invoice matching','Finance','priya'],['Share the proposal skill','Sales','rep'],['Run a trust clinic','Procurement','shead']);
FMI_P.roi=()=>`<div class="fmi-rk zyf-na">${FMI_ROI.map(([t,w,p])=>`<div class="r">${av(p)}<div class="tx"><b>${t}</b><small>Owner: ${PE[p][0]}</small></div><em class="tm">${w}</em></div>`).join('')}</div>`;
/* i card 2: the Champion playbook (live: guide cards, rituals, 4-week start plan) */
FMI_P.champ=()=>`<div class="fmi-who">${av('mkt')}<div><b>Chloe Park</b><span>AI Champion · Marketing</span></div></div>
  <div class="fmi-stk"><small>Where the team is stuck</small><b>Excited about AI, but no workflow has changed</b></div>
  <div class="fmi-play"><div><small>From your playbook · week 2</small><b>Redesign one workflow together</b></div>${FMI_BT('Open playbook')}</div>`;
FMI_B.i.champ=()=>FMI_COL(`<div class="fmi-k">${FMI_P.champ()}</div>`,FMI_CH('✓ 3 workflows changed this month','bl','g'));
FMI_A.i.champ=()=>`<div class="fmi-k">${FMI_P.champ()}</div>`;
FMI_C.i.champ=()=>FMI_WIN('Champion support','Marketing',FMI_P.champ().replace(/<div class="fmi-who">[\s\S]*?<\/div><\/div>/,''));
FMI_P.dg=()=>`<div class="fmi-dg">${FMI_TAG('Needs support','#D97706')}<b>Procurement: AI use flat for 3 weeks, 4 of 11 active</b><span>Also in Thursday’s leader email</span></div>`;
FMI_P.br=()=>`<div class="fmi-br">${av('shead')}<div><small>Next action for Leo Grant</small><b>Run a trust clinic</b></div>${FMI_BT('Open')}</div>`;
FMI_P.human=()=>FMI_P.dg()+FMI_P.br();

FMI_A.i.roi=()=>`<div class="fmi-k">${FMI_HD('Suggested next actions')}${FMI_P.roi()}</div>`;
FMI_B.i.roi=()=>FMI_COL(`<div class="fmi-k">${FMI_HD('Suggested next actions')}${FMI_P.roi()}</div>`,'');
FMI_C.i.roi=()=>FMI_WIN('Suggested next actions','This week',FMI_P.roi());
FMI_B.i.human=()=>FMI_COL(`<div class="fmi-k">${FMI_P.dg()}</div><div class="fmi-k fmi-k2">${FMI_P.br()}</div>`,FMI_CH('✓ Clinic booked for Thursday','tr','g'),'hu');
FMI_A.i.human=()=>`<div class="fmi-k">${FMI_P.human()}</div>`;
FMI_C.i.human=()=>FMI_WIN('Where to step in','Procurement',FMI_P.human());

/* m1 adoption: no cross-company benchmark (removed), confidence no longer echoes the 3.4-day close */
FMI_B.m.adopt=()=>FMI_COL(`<div class="fmi-k"><small class="fmi-ey">Customer Success · 15 people</small><div class="fmi-vs"><div class="mu"><span>Active</span><b>100%</b></div><div><span>Beyond look-ups</span><b>27%</b></div></div>${SBAR(FMI_TEAMS[0][2])}</div>
   <div class="fmi-k fmi-k2">${FMI_P.insight()}</div>`,'','ad');
/* r39: no chips that claim a roadmap skill already ran, no stray cursor name */
FMI_B.m.nudge=()=>FMI_COL(`<div class="fmi-k fmi-chat">${FMI_CHAT(0,0)}</div>`,'');
FMI_B.i.adopt=()=>FMI_COL(`<div class="fmi-k fmi-chat">${FMI_CHAT(1,0)}</div>`,'');
/* m1 "Where to step in": the clinic chip sits on the Procurement (Cultural) card it belongs to */
FMI_B.m.interv=()=>FMI_COL(`<div class="fmi-fan">${FMI_BN.map(([k,c,t,w],i)=>`<div class="fmi-k f${i}">${FMI_TAG(k,c)}<b>${t}</b><span>${w}</span>${i===1?FMI_CH('✓ Clinic booked for Thursday','tr zyf-cl','g'):''}</div>`).join('')}</div>`,'');
/* m2 month-end close: value tile first so the dollar line is never cut */
FMI_C.m.impact=()=>FMI_WIN('Month-end close','Finance',`<div class="fmi-tiles zyf-t3"><div><small>Days to close</small><b>7.0 → 3.4</b><em>Goal: 3 days</em></div><div><small>Hours back</small><b>46</b><em>a week</em></div><div class="g"><small>Value back</small><b>$16,600</b><em>a month, for $1,100 of AI</em></div></div>`);

/* re-register (feat_mi copied function refs into V8 at load) */
[['a',FMI_A],['b',FMI_B],['c',FMI_C]].forEach(([L,S])=>['m','i'].forEach(d=>Object.keys(S[d]).forEach(k=>{V8[`fmi${L}_${d}_${k}`]=S[d][k]})));
/* "I built you a skill" nudge: roadmap for customers, so tag it */
['a','b','c'].forEach(L=>[['m','nudge'],['i','adopt']].forEach(([d,k])=>{const key=`fmi${L}_${d}_${k}`,f=V8[key];
 V8[key]=()=>f().replace('<span>Mindstone</span></div>',`<span>Mindstone</span><em class="zyf-soon${d==='i'?' q':''}">Coming soon</em></div>`)}));

/* ---------- c + o (feat_co) ---------- */
Object.assign(XC,{
 cLive:()=>`<div class="fco-sig">${XT('Needs support','#F59E0B')}<b>Procurement: AI use flat for 3 weeks</b></div><div class="x-tl">${[['Mon','Flagged'],['Tue','Leo told'],['Thu','Clinic run']].map(([d,t])=>`<div class="on"><i></i><small>${d}</small><b>${t}</b></div>`).join('')}</div>`,
 cKeep:()=>`<div class="fco-sk"><span class="ic">${MK9}</span><div><b>Bank reconciliation</b><span>Skill · used 38 times</span></div></div><div class="fco-path"><small>Now used in</small>${['Finance','Operations','Procurement'].map(t=>`<span>${t}</span>`).join('')}</div>`,
 oMeet:()=>`<div class="zyf-rep">${[['Value back','$16,600','a month'],['AI spend','$1,100','a month'],['Time back','46 hrs','a week'],['Finance close','7.0 → 3.4','days · goal: 3']].map(([l,v,s],i)=>`<div${i===0?' class="g"':''}><small>${l}</small><b>${v}</b><em>${s}</em></div>`).join('')}</div><div class="zyf-trk"><i></i>4 of 6 teams on track</div><div class="x-act">${XB('Share with leadership')}</div>`,
 oChamp:()=>`<div class="fco-ch"><div class="p">${av('rep')}<div><b>Jordan Lee · Sales</b><span>“The team has no time.”</span></div></div><div class="fco-br"><small>${MK9}Playbook</small><b>No time? Start with one 15-minute task the team repeats.</b>${XB('Open playbook')}</div></div>`,
 oPlan:()=>`<div class="fco-pl">${[['Forecasting workflow · Sales','Owner: Jordan Lee',1],['Trust clinic · Procurement','Owner: Leo Grant',1],['Lunch &amp; Learn · Pause?','Owner: you',0]].map(([t,o,on])=>`<div class="r"><i class="${on?'on':''}">${on?'✓':''}</i><b>${t}<small class="zyf-own">${o}</small></b></div>`).join('')}</div><div class="x-act">${XB('Back these two')}</div>`});
Object.assign(XW,{cEvery:['This week',''],cLead:['Teams',''],cLive:['Alerts',''],oMeet:['AI update · November',''],oPlan:['Suggested next actions','']});
/* r39: chips that restate the card heading are cut; only real product events stay */
Object.assign(XCH,{cEvery:[],cLead:[['g','Sales fluency ▲ 9 pts']],cLive:[],cKeep:[],oMeet:[],oNeeds:[],oChamp:[],oPlan:[]});

/* ---------- demo-data label on every features section ---------- */
const ZYF_PREV=SEC.FEAT;
SEC.FEAT=()=>{const h=ZYF_PREV(),a=h.indexOf('<div class="ctr">');if(a<0)return h;const b=h.indexOf('</div>',a);
 return h.slice(0,b)+'<p class="zyf-demo"><i></i>Example · Tarrowline, a demo company</p>'+h.slice(b)};

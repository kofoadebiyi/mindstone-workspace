/* ===== feat_mi: feature section (FEAT) for Measurement (m) and Intervention (i) =====
   A = floating product cards in a compact two-row bento
   B = floating collage (cards + chips), shown as a stepped tab layout on desktop
   C = cropped app windows in a compact two-row bento, text on top
   Phones (<=900px) use the shared swipe carousel (F8M) for all three. */
const FMI_FEAT0=SEC.FEAT;

/* Copy stays in the shared data objects (F8.m / MG for Measurement, IX.i for Intervention) so copywriters can swap it.
   Visuals are matched to cards by the data key, falling back to position. */
const FMI_KEYS={m:['adopt','flu','nudge','interv','impact'],i:['adopt','champ','roi','human']};
const FMI_KMAP={adopt:'adopt',cAdopt:'adopt',aTeams:'adopt',stick:'flu',cStick:'flu',aStick:'flu',nudge:'nudge',cNud:'nudge',aNud:'nudge',interv:'interv',cInt:'interv',aInt:'interv',worth:'impact',cImp:'impact',aImp:'impact',
 iAdopt:'adopt',iChamp:'champ',iRoi:'roi',iHuman:'human'};
const FMI_DATA=(d,k)=>{const L='abc'[k];
 if(d==='m'){const {h,l}=F8.m[k];return {h,l,f:MG[L].map(([v,t,p],i)=>[FMI_KMAP[v]||FMI_KEYS.m[i],t,p])}}
 const X=IX.i;return {h:X.h,l:X.l,f:X.f.map(([v,t,p],i)=>[FMI_KMAP[v]||FMI_KEYS.i[i],t,p])}};

/* ---- shared bits ---- */
const FMI_ST=[['Manual','#CBD5E1'],['AI-assisted','#A5B4FC'],['Agentic','#6366F1'],['Autonomous','#3730A3']];
const FMI_HD=(t,s)=>`<div class="fmi-hd"><b>${t}</b>${s?`<small>${s}</small>`:''}</div>`;
const FMI_BT=(t,g)=>`<span class="fmi-bt${g?' g':''}">${t}</span>`;
const FMI_CH=(t,pos,c='')=>`<span class="fmi-ch ${pos} ${c}">${t}</span>`;
const FMI_PILL=s=>`<em class="fmi-pl s${s}">${FMI_ST[s][0]}</em>`;
const FMI_STACK=v=>`<div class="fmi-sb">${v.map((n,j)=>n?`<i style="--w:${(n/24*100).toFixed(1)}%;background:${FMI_ST[j][1]}"><span${j>1?' class="w"':''}>${n}</span></i>`:'').join('')}</div>`;
const FMI_LEG=`<div class="fmi-lg">${FMI_ST.map(([t,c])=>`<span><i style="background:${c}"></i>${t}</span>`).join('')}</div>`;
const FMI_TEAMS=[['Customer Success',100,[0,60,13,20,7]],['Finance',93,[7,21,29,29,14]],['Sales',88,[12,44,26,14,4]],['Marketing',72,[28,38,20,10,4]]];
const FMI_CHAT=(tip,cur)=>`<div class="fmi-app"><span class="fmi-cl-ic">${TOOL_SVG.cl}</span>Claude</div><div class="fmi-u">Match these bank lines to the ledger</div>
 <div class="mg-nd"><div class="h">${MK9}<span>Mindstone</span></div><p>You’ve done this by hand for 4 weeks. I built you a skill.</p><div class="bt"><span class="g">Run once</span><span>Schedule weekly</span></div>${cur?CUR('Felix'):''}</div>
 ${tip?`<div class="fmi-tip"><b>${MK9} Tip</b><span>You’ve rewritten this 4 times. Paste an example of the format you want.</span></div>`:''}`;
const FMI_BN=[['Technical','#0284C7','Copilot can’t open the ERP export','IT · 9 people blocked'],['Cultural','#D97706','Procurement doesn’t trust AI quote checks','Needs a leader'],['Personal','#9333EA','5 people in Finance haven’t moved in 3 weeks','For your AI Champion']];
const FMI_TAG=(t,c)=>`<em class="fmi-tag" style="color:${c};background:${c}17">${t}</em>`;
const FMI_ROI=[['Automate bank reconciliation','$16,600'],['Share the proposal skill','$9,200'],['Trust clinic for Procurement','$7,100']];
const FMI_FLOW=[['Bank reconciliation',0,3],['Invoice matching',0,2],['Variance commentary',1,2],['Supplier queries',0,1],['Board pack',0,0]];
/* clean, readable Sankey: SVG draws only nodes and bands (stretched to the box), labels are HTML so they stay 12px at any width */
const FMI_SK={l:[['Manual',16,'#CBD5E1'],['AI-assisted',8,'#A5B4FC']],r:[['Manual',6,'#CBD5E1'],['AI-assisted',9,'#A5B4FC'],['Agentic',6,'#6366F1'],['Autonomous',3,'#3730A3']],
 f:[[0,0,6],[0,1,6],[0,2,3],[0,3,1],[1,1,3],[1,2,3],[1,3,2]]};
const FMI_SANK=()=>{const g=4,u=(100-g*(FMI_SK.r.length-1))/24,nw=2.4;
 const lay=ns=>{const t=ns.reduce((a,n)=>a+n[1]*u,0)+g*(ns.length-1);let y=(100-t)/2;return ns.map(n=>{const o={y,h:n[1]*u};y+=o.h+g;return o})};
 const L=lay(FMI_SK.l),R=lay(FMI_SK.r),lo=L.map(n=>n.y),ro=R.map(n=>n.y),x0=nw,x1=100-nw,m=50;
 const hex=(c,a)=>{const n=parseInt(c.slice(1),16);return `rgba(${n>>16},${(n>>8)&255},${n&255},${a})`};
 const bands=FMI_SK.f.map(([a,b,v])=>{const h=v*u,ya=lo[a],yb=ro[b];lo[a]+=h;ro[b]+=h;
  return `<path d="M${x0},${ya} C${m},${ya} ${m},${yb} ${x1},${yb} L${x1},${yb+h} C${m},${yb+h} ${m},${ya+h} ${x0},${ya+h}Z" style="fill:${hex(FMI_SK.r[b][2],b===0?.5:.42)}"/>`}).join('');
 const nodes=L.map((n,i)=>`<rect x="0" y="${n.y}" width="${nw}" height="${n.h}" style="fill:${FMI_SK.l[i][2]}"/>`).join('')+R.map((n,i)=>`<rect x="${100-nw}" y="${n.y}" width="${nw}" height="${n.h}" style="fill:${FMI_SK.r[i][2]}"/>`).join('');
 const lab=(ns,P)=>ns.map((n,i)=>`<span style="top:${(P[i].y+P[i].h/2).toFixed(1)}%"><b>${n[0]}</b><em>${n[1]}</em></span>`).join('');
 return `<div class="fmi-sk"><div class="hd"><span>8 weeks ago</span><span>Now</span></div><div class="bd"><div class="lb l">${lab(FMI_SK.l,L)}</div><svg class="fmi-skv" viewBox="0 0 100 100" preserveAspectRatio="none">${bands}${nodes}</svg><div class="lb r">${lab(FMI_SK.r,R)}</div></div></div>`};
/* cropped app window */
const FMI_WIN=(title,sub,body,nav)=>`<div class="fmi-w${nav?' hasnav':''}"><div class="fmi-wt"><i></i><i></i><i></i></div><div class="fmi-wb">${nav?`<div class="fmi-nav">${nav.map((n,i)=>`<span class="${i===1?'on':''}">${n}</span>`).join('')}</div>`:''}<div class="fmi-wm"><div class="fmi-wh"><b>${title}</b>${sub?`<span>${sub}</span>`:''}</div>${body}</div></div></div>`;
const FMI_NAV=['Overview','Teams','Workflows','Nudges','Value'];

/* ---- body pieces (reused across styles) ---- */
const FMI_P={
 adoptRows:(n=4)=>`<div class="fmi-tb">${FMI_TEAMS.slice(0,n).map(([t,a,m],i)=>`<div class="r${i===0?' hl':''}"><b>${t}</b><span class="a">${a}%</span>${SBAR(m)}</div>`).join('')}</div>`,
 insight:(btn=1)=>`<div class="fmi-ins"><div class="t"><span class="ic">!</span><b>Insight</b></div><p>Everyone is active, but <b>9 of 15</b> only use AI to look things up.</p><div class="rc"><span><small>Recommended</small>Share the ticket-summary skill with those 9.</span>${btn?FMI_BT('Send nudge'):''}</div></div>`,
 shift:()=>`<div class="fmi-sh"><div><small>8 weeks ago</small>${FMI_STACK([16,8,0,0])}</div><div><small>Now</small>${FMI_STACK([6,9,6,3])}</div></div>${FMI_LEG}`,
 flowRows:()=>`<div class="fmi-fr">${FMI_FLOW.map(([t,a,b])=>`<div class="r${a===b?' mu':''}"><b>${t}</b>${FMI_PILL(a)}<span class="fmi-ar">→</span>${FMI_PILL(b)}</div>`).join('')}</div>`,
 bnRows:(who=1)=>`<div class="fmi-bn">${FMI_BN.map(([k,c,t,w])=>`<div class="r">${FMI_TAG(k,c)}<div><b>${t}</b>${who?`<span>${w}</span>`:''}</div></div>`).join('')}</div>`,
 impact:()=>`<div class="fmi-kp"><div><small>Days to close</small><b>3.4</b><em>was 7.0</em></div><div><small>Hours back</small><b>46</b><em>a week</em></div></div>
  <div class="fmi-sv"><small>Per month</small><div><span>AI spend</span><i><em style="--w:.066"></em></i><b>$1,100</b></div><div><span>Value back</span><i class="g"><em style="--w:1"></em></i><b>$16,600</b></div></div>`,
 champ:()=>`<div class="fmi-who">${av('mkt')}<div><b>Chloe Park</b><span>AI Champion · Marketing</span></div></div>
  <div class="fmi-stk"><small>Where the team is stuck</small><b>Excited about AI, but no workflow has changed</b></div>
  <div class="fmi-play"><div><small>Next play</small><b>Coaching session · 30 min</b></div>${FMI_BT('Add to Thursday')}</div>`,
 roi:()=>`<div class="fmi-rk">${FMI_ROI.map(([t,v],i)=>`<div class="r${i===0?' hl':''}"><em>${i+1}</em><b>${t}</b><strong>${v}<small>/mo</small></strong></div>`).join('')}</div>`,
 dg:()=>`<div class="fmi-dg">${FMI_TAG('Trust gap','#D97706')}<b>Procurement re-checks AI quote checks that were already right</b><span>Spotted in the work this week</span></div>`,
 br:()=>`<div class="fmi-br">${av('ops')}<div><small>Brief for Marcus Bell</small><b>Run a trust clinic</b></div>${FMI_BT('Open')}</div>`,
 human:()=>FMI_P.dg()+FMI_P.br()};

/* ---- A: floating product cards ---- */
const FMI_A={
 m:{adopt:()=>`<div class="fmi-k w4">${FMI_HD('How each team uses AI','Last 28 days')}${FMI_P.adoptRows(3)}${FMI_P.insight()}</div>`,
  flu:()=>`<div class="fmi-k">${FMI_HD('Finance workflows','18 of 24 now run with AI')}${FMI_P.shift()}</div>`,
  nudge:()=>`<div class="fmi-k fmi-chat">${FMI_CHAT()}</div>`,
  interv:()=>`<div class="fmi-k">${FMI_HD('Where to step in','3 bottlenecks this week')}${FMI_P.bnRows()}</div>`,
  impact:()=>`<div class="fmi-k">${FMI_HD('Month-end close','Finance · goal: 3 days')}${FMI_P.impact()}</div>`},
 i:{adopt:()=>`<div class="fmi-k fmi-chat">${FMI_CHAT(1)}</div>`,
  champ:()=>`<div class="fmi-k">${FMI_P.champ()}</div>`,
  roi:()=>`<div class="fmi-k">${FMI_HD('Next steps','Ranked by value to your goals')}${FMI_P.roi()}</div>`,
  human:()=>`<div class="fmi-k">${FMI_P.human()}</div>`}};

/* ---- B: collage, chips anchored to the main card ---- */
const FMI_COL=(main,chips,cls='')=>`<div class="fmi-col ${cls}"><div class="fmi-an">${main}${chips}</div></div>`;
const FMI_B={
 m:{adopt:()=>FMI_COL(`<div class="fmi-k"><small class="fmi-ey">Customer Success · 15 people</small><div class="fmi-vs"><div class="mu"><span>Active</span><b>100%</b></div><div><span>Teammate or more</span><b>27%</b></div></div>${SBAR(FMI_TEAMS[0][2])}</div>
   <div class="fmi-k fmi-k2">${FMI_P.insight()}</div>`,FMI_CH('Confidence <b>3.4 / 5</b>','tr')+FMI_CH('Other companies <b>20%</b>','tl','dsh'),'ad'),
  flu:()=>FMI_COL(`<div class="fmi-k fmi-skc"><small class="fmi-ey">Finance workflows · <b class="gr">18 of 24 now run with AI</b></small>${FMI_SANK()}</div>`,FMI_CH('Skill reused <b>38×</b>','tr')+FMI_CH('✓ Bank reconciliation now autonomous','bl','g')),
  nudge:()=>FMI_COL(`<div class="fmi-k fmi-chat">${FMI_CHAT(0,1)}</div>`,FMI_CH('✓ 212 lines matched in 4 minutes','bl','g')+FMI_CH('Runs every Monday','tr')),
  interv:()=>FMI_COL(`<div class="fmi-fan">${FMI_BN.map(([k,c,t,w],i)=>`<div class="fmi-k f${i}">${FMI_TAG(k,c)}<b>${t}</b><span>${w}</span></div>`).join('')}</div>`,FMI_CH('✓ Clinic booked for Thursday','br','g')),
  impact:()=>FMI_COL(`<div class="fmi-k fmi-big"><small>Back each month</small><b>$16,600</b><em>for $1,100 of AI spend</em><svg viewBox="0 0 200 50" preserveAspectRatio="none"><path d="M0 40 C40 38 60 36 90 28 S150 12 200 8 V50 H0Z" style="fill:rgba(99,102,241,.1);stroke:none"/><path d="M0 40 C40 38 60 36 90 28 S150 12 200 8" style="fill:none;stroke:#6366F1;stroke-width:2.5" vector-effect="non-scaling-stroke"/></svg></div>`,FMI_CH('Close: <b>7.0 → 3.4 days</b>','tl','g')+FMI_CH('<b>46 hours</b> a week back','br'))},
 i:{adopt:()=>FMI_COL(`<div class="fmi-k fmi-chat">${FMI_CHAT(1,1)}</div>`,FMI_CH('✓ 212 lines matched in 4 minutes','tl','g')),
  champ:()=>FMI_COL(`<div class="fmi-k">${FMI_P.champ()}</div>`,FMI_CH('Playbook <b>Workflow redesign</b>','tr')+FMI_CH('✓ 3 workflows changed this month','bl','g')),
  roi:()=>FMI_COL(`<div class="fmi-k">${FMI_HD('Next steps','Ranked by value to your goals')}${FMI_P.roi()}</div>`,FMI_CH('Goal: <b>close the books in 3 days</b>','tl')+FMI_CH('$32,900 a month in reach','br','g')),
  human:()=>FMI_COL(`<div class="fmi-k">${FMI_P.dg()}</div><div class="fmi-k fmi-k2">${FMI_P.br()}</div>`,FMI_CH('✓ Clinic booked for Thursday','tr','g'),'hu')}};

/* ---- C: cropped app windows ---- */
const FMI_C={
 m:{adopt:()=>FMI_WIN('Teams','Last 28 days',`${FMI_P.adoptRows(4)}<div class="fmi-irow"><span class="ic">!</span><span><b>Customer Success:</b> all active, but 60% use AI like a search engine.</span>${FMI_BT('Share a skill')}</div>`,FMI_NAV),
  flu:()=>FMI_WIN('Finance workflows','18 of 24 run with AI',`<div class="fmi-frh"><span>Workflow</span><span>8 weeks ago → now</span></div>${FMI_P.flowRows()}`),
  nudge:()=>FMI_WIN('Claude','',`<div class="fmi-chat c">${FMI_CHAT().replace(/<div class="fmi-app">.*?<\/div>/,'')}</div>`),
  interv:()=>FMI_WIN('Where to step in','This week',FMI_P.bnRows()),
  impact:()=>FMI_WIN('Month-end close','Finance',`<div class="fmi-tiles"><div><small>Days to close</small><b>7.0 → 3.4</b><em>Goal: 3</em></div><div><small>Hours back</small><b>46</b><em>a week</em></div><div class="g"><small>Value back</small><b>$16,600</b><em>a month, for $1,100 of AI</em></div></div>`)},
 i:{adopt:()=>FMI_WIN('Claude','',`<div class="fmi-chat c">${FMI_CHAT(1).replace(/<div class="fmi-app">.*?<\/div>/,'')}</div>`),
  champ:()=>FMI_WIN('Champion support','Marketing',FMI_P.champ().replace(/<div class="fmi-who">[\s\S]*?<\/div><\/div>/,'')),
  roi:()=>FMI_WIN('Next steps','Ranked by value',FMI_P.roi()+`<div class="fmi-goal">Goal: close the books in 3 days</div>`),
  human:()=>FMI_WIN('Where to step in','Procurement',FMI_P.human())}};

/* register visuals so the phone carousel (F8M/F8CV) can use them too */
[['a',FMI_A],['b',FMI_B],['c',FMI_C]].forEach(([L,S])=>['m','i'].forEach(d=>Object.keys(S[d]).forEach(k=>{V8[`fmi${L}_${d}_${k}`]=S[d][k]})));

const FMI_FEAT=()=>{const k=pk('feat'),L='abc'[k],C=FMI_DATA(dir,k);
 const F=C.f.map(([key,t,p])=>[V8[`fmi${L}_${dir}_${key}`]?`fmi${L}_${dir}_${key}`:`fmi${L}_${dir}_${FMI_KEYS[dir][0]}`,t,p]);
 const head=`<div class="ctr"><h2>${C.h}</h2>${LD(C.l)}</div>`;
 let dk;
 if(L==='b')dk=`<div class="fmi-tabs fmi-n${F.length} f7-dk" data-run="f7a"><div class="f7-ls">${F.map(([v,t,p],i)=>`<button data-i="${i}"><h3>${t}</h3><p>${p}</p><i><b></b></i></button>`).join('')}</div>
  <div class="f7-stg">${F.map(([v],i)=>`<div class="f7-sv" data-i="${i}">${F8CV(v)}</div>`).join('')}</div></div>`;
 else{const card=([v,t,p],i)=>{const tx=`<div class="fmi-t"><h3>${t}</h3><p>${p}</p></div>`,vi=`<div class="fmi-v">${F8CV(v)}</div>`;
   return `<div class="fmi-c c${i+1}" data-run="f7">${L==='c'?tx+vi:vi+tx}</div>`};
  dk=`<div class="fmi-g fmi-g${L} fmi-n${F.length} f7-dk">${F.map(card).join('')}</div>`}
 return `<section class="zs f7 fmi fmiL-${L}">${SEL('feat','Features')}<div class="in">${head}${F8M(F)}${dk}</div></section>`};
SEC.FEAT=()=>(dir==='m'||dir==='i')?FMI_FEAT():FMI_FEAT0();

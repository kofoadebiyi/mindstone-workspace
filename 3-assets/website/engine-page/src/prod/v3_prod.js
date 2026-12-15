const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const MOB=()=>matchMedia('(max-width:900px)').matches;
const DIRS=[['m','Measurement'],['i','Intervention'],['c','Chief AI Officer'],['o','Owner']];
const MAP={m:'measure',i:'intervene',c:'caio',o:'owner'};
let dir='m',des='b',NOTES=false;const PROD_PICK={"feat": 1, "proof": 0, "how": 1, "who": 1, "faq": 1};
const HEROPICK={m:1,i:1,c:0,o:0,m:1};
const H={
 prod:{m:'Measure what AI changes. <span class="mu">Not just who logs in.</span>',i:'See where to step in. <span class="mu">Before a team stalls.</span>',c:'Everything a Chief AI Officer would track. <span class="mu">Already tracked.</span>',o:'The evidence to lead AI. <span class="mu">In one place.</span>'},
 steer:{m:'From a stalled number <span class="mu">to the step behind it.</span>',i:'Dashboards report the drift. <span class="mu">This corrects it.</span>',c:'What a Chief AI Officer does on Monday. <span class="mu">Every Monday.</span>',o:'You set the goal. <span class="mu">It finds what’s in the way.</span>'},
 follow:{m:'When a number stalls, <span class="mu">help goes out.</span>',i:'Help arrives <span class="mu">where the work happens.</span>',c:'The follow-up of a Chief AI Officer. <span class="mu">Without the hire.</span>',o:'It does the follow-up. <span class="mu">You make the calls.</span>'}};
const PE={ana:['Ana Reyes',0],priya:['Priya Shah',1],lead:['Laura Hayes',2],rep:['Jordan Lee',3],fin:['Felix Moreau',4],mkt:['Chloe Park',5],cs:['Sam Okafor',6],ops:['Marcus Bell',7],shead:['Leo Grant',1],coach:['Nina Alvarez',3],eng:['Maya Chen',5],x1:['Omar Haddad',7],x2:['Jonah Kim',0],x3:['Hannah Price',4]};
const AVC=['#6366F1,#8B5CF6','#0EA5E9,#6366F1','#F59E0B,#EF4444','#10B981,#0EA5E9','#EC4899,#8B5CF6','#14B8A6,#22C55E','#F97316,#F59E0B','#64748B,#334155'];
const av=(k,c='')=>{const [n,i]=PE[k];if(typeof FACE!=='undefined'&&FACE[k])return `<span class="xav xav-img ${c}" title="${n}"><img src="${FACE[k]}" alt=""></span>`;return `<span class="xav ${c}" title="${n}" style="background:linear-gradient(135deg,${AVC[i]})">${n.split(' ').map(w=>w[0]).join('')}</span>`};
const CK='<svg viewBox="0 0 12 12"><path d="M2 6.5l2.5 2.5L10 3.5"/></svg>';
const ICON={obj:'<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6"/><circle cx="8" cy="8" r="2.5"/></svg>',team:'<svg viewBox="0 0 16 16"><circle cx="6" cy="6" r="2.5"/><path d="M1.5 14c0-2.5 2-4 4.5-4s4.5 1.5 4.5 4"/><path d="M11 4a2 2 0 110 4M12 10c1.6.4 2.5 1.8 2.5 4"/></svg>',val:'<svg viewBox="0 0 16 16"><path d="M2 13l4-5 3 3 5-7"/><path d="M10 4h4v4"/></svg>',act:'<svg viewBox="0 0 16 16"><path d="M3 8h7M7 4l4 4-4 4"/><path d="M13 3v10"/></svg>',wf:'<svg viewBox="0 0 16 16"><rect x="2" y="2" width="5" height="5" rx="1"/><rect x="9" y="9" width="5" height="5" rx="1"/><path d="M7 4.5h3.5V9"/></svg>',home:'<svg viewBox="0 0 16 16"><path d="M2.5 7L8 2.5 13.5 7v6.5h-11z"/></svg>',ch:'<svg viewBox="0 0 16 16"><path d="M8 1.5l1.9 4 4.4.5-3.3 3 .9 4.4L8 11.2 4.1 13.4l.9-4.4-3.3-3 4.4-.5z"/></svg>'};
/* smooth path through points (catmull-rom) */
const smooth=P=>{let d=`M${P[0][0]} ${P[0][1]}`;for(let i=0;i<P.length-1;i++){const p0=P[i-1]||P[i],p1=P[i],p2=P[i+1],p3=P[i+2]||p2;d+=` C${p1[0]+(p2[0]-p0[0])/6} ${p1[1]+(p2[1]-p0[1])/6} ${p2[0]-(p3[0]-p1[0])/6} ${p2[1]-(p3[1]-p1[1])/6} ${p2[0]} ${p2[1]}`}return d};
const spark=(v,c,lo)=>{const mx=Math.max(...v),mn=Math.min(...v),r=mx-mn||1;const P=v.map((y,i)=>[i/(v.length-1)*80+2,lo?((y-mn)/r)*18+3:21-((y-mn)/r)*18]);return `<svg class="spk" viewBox="0 0 84 24"><path pathLength="1" d="${smooth(P)}" stroke="${c}"/></svg>`};

/* ---------- product views (fictional demo company: Tarrowline) ---------- */
const STG=[['Non-use','#CBD5E1'],['Search engine replacement','#C7D2FE'],['Thought partner','#A5B4FC'],['Teammate','#818CF8'],['Operating system','#6366F1']];
const SK=(x,y,w,c,lbl)=>`<path class="zflow" pathLength="1" d="M${x[0]} ${x[1]} C${(x[0]+y[0])/2} ${x[1]} ${(x[0]+y[0])/2} ${y[1]} ${y[0]} ${y[1]}" stroke="${c}" stroke-width="${w}"/>`;
const sankey=()=>{const L={h:[150,62],d:[150,150]},R={a:[560,40],g:[560,105],u:[560,160]};
 const F=[['h','a',6,58,46],['h','g',5,70,98],['h','u',1,83,157],['d','a',3,138,62],['d','g',3,152,113],['d','u',2,164,166]];
 return `<svg class="sk" viewBox="0 0 700 190">${F.map(([f,t,n,y1,y2],i)=>`<g style="--d:${i*.12}s">${SK([156,y1],[554,y2],n*5,'#A5B4FC')}${(()=>{const t=f==='h'?.22:.78,e=3*t*t-2*t*t*t;return `<text class="skn" x="${156+398*t}" y="${y1+(y2-y1)*e+4}">${n}</text>`})()}</g>`).join('')}
 <rect x="142" y="30" width="14" height="64" rx="3" fill="#334155"/><rect x="142" y="126" width="14" height="46" rx="3" fill="#64748B"/>
 <text class="skl" x="132" y="66" text-anchor="end">Human (12)</text><text class="skl" x="132" y="153" text-anchor="end">Deterministic (8)</text>
 <rect x="554" y="22" width="14" height="48" rx="3" fill="#818CF8"/><rect x="554" y="84" width="14" height="42" rx="3" fill="#4F46E5"/><rect x="554" y="148" width="14" height="22" rx="3" fill="#1E1B4B"/>
 <text class="skl" x="578" y="50">AI-assisted (9)</text><text class="skl" x="578" y="109">Agentic (8)</text><text class="skl" x="578" y="163">Autonomous (3)</text></svg>`};
const VIEWS=[
 {nav:'Adoption',ic:'team',crumb:'Adoption',html:()=>`<div class="zvh"><h4>AI adoption by team</h4><span>Last 28 days</span></div>
 <div class="lg">${STG.map(([a,c])=>`<span><i style="background:${c}"></i>${a}</span>`).join('')}</div>
 ${[['Customer Success',[0,13,27,33,27],'Racing ahead','g'],['Engineering',[5,5,24,28,38],'Racing ahead','g'],['Marketing',[15,31,31,15,8],'Speeding up',''],['Sales',[5,16,42,26,11],'Busy, low value','w'],['Finance',[43,29,29,0,0],'Stuck','r']]
  .map(([t,w,l,k],r)=>`<div class="mr zt1 ${k==='r'?'hot':''}"><b>${t}<span class="xstk">${[['cs','x1','ana'],['eng','x2','x3'],['mkt','x1','x3'],['rep','shead','x2'],['fin','priya','x1']][r].map(p=>av(p)).join('')}</span></b><div class="st">${w.map((x,i)=>`<i data-w="${x}%" style="background:${STG[i][1]}">${x>=13?`<em class="${i>=3?'lt':''}">${x}%</em>`:''}</i>`).join('')}</div><span class="zpl ${k}">${l}</span></div>`).join('')}
 <div class="zcall"><b>Finance is stuck.</b> 43% haven’t used AI this month, and only 9% of the rest touches month-end close.</div>`},
 {nav:'Workflows',ic:'wf',crumb:'Workflows · Finance',html:()=>`<div class="zvh"><h4>Month-end close, step by step</h4><span>Finance</span></div>
 <div class="kp k3"><div><span>Steps changed</span><b>1 of 5</b></div><div><span>Still by hand</span><b>64 h</b><em style="color:#9CA3AF">a month</em></div><div><span>Days to close</span><b>7.0</b><em style="color:#E11D48">no change</em></div></div>
 <div class="zwf"><div class="zwh"><span>Step</span><span>Before</span><span></span><span>Now</span></div>
 ${[['Collect statements','Manual','AI-assisted','as'],['Bank reconciliations','Manual','Still manual · no template','mn hot'],['Intercompany matching','Manual','Still manual','mn'],['Variance commentary','Manual','Still manual','mn'],['Board pack','Manual','Still manual','mn']].map(([t,b,n,k],i)=>`<div class="zwr" style="--i:${i}"><b>${t}</b><span class="zst mn">${b}</span><i>→</i><span class="zst ${k}">${n}</span></div>`).join('')}</div>`},
 {nav:'Return',ic:'val',crumb:'Return on AI',html:()=>`<div class="zvh"><h4>Return on AI spend</h4><span>This quarter</span></div>
 <div class="zroi"><div><span>Estimated value</span><b>$412k</b></div><div><span>AI spend</span><b>$96k</b></div><div class="x"><span>Return</span><b>4.3×</b></div></div>
 <div class="zinv">${[['Claude','Marketing, Customer Success',15,70,'g','Paying back'],['ChatGPT','Sales',18,22,'w','Barely'],['Copilot','Finance',9,4,'r','Not yet']].map(([a,b,c,v,k,l])=>`<div class="vc"><div><b>${a}</b><br><small>${b}</small></div><div class="bars"><i class="vv ${k!=='g'?'zlo':''}" data-w="${v/70*100}%"></i><i class="vcost" data-w="${c/70*100}%"></i></div><div style="text-align:right"><b>$${v}k</b> <small>on $${c}k</small><br><span class="zpl ${k}">${l}</span></div></div>`).join('')}</div>
 <div class="zfoot">Value = hours saved × your rate. Bars: value (color) against spend (grey).</div>`},
 {nav:'Next moves',ic:'act',crumb:'Next moves',html:()=>`<div class="zvh"><h4>Next moves</h4><span>Ranked by likely effect on a goal</span></div>
 <div class="znm"><small>In the flow of work</small>${[['Skill','Reconciliation skill for 9 people in Finance','Close time'],['Prompt','Ana’s call-prep prompt for 14 Sales reps','Prep time'],['Tip','Brand guide tip for Marketing’s drafts','Rework']].map(([t,a,g])=>`<div><span class="ztool2">${t}</span><b>${a}</b><em>${g}</em></div>`).join('')}
 <small>With people</small>${[['coach','Coach','Nina reworks the close checklist with Finance','Close time'],['ana','Champion','Ana runs call prep with 6 Sales reps','Prep time']].map(([p,t,a,g])=>`<div><span class="ztool2 zpp">${av(p)}${t}</span><b>${a}</b><em>${g}</em></div>`).join('')}</div>`}];
const TABS=[['Who’s ahead, who’s stuck',''],['Which work has changed',''],['What’s paying back',''],['Where to step in','']];
const app=()=>`<div class="app"><aside class="sb"><div class="zws"><b>T</b>Tarrowline<em>⌄</em></div>
 <div class="nv">${ICON.home}Overview</div>${VIEWS.map((v,i)=>`<div class="nv" data-n="${i}">${ICON[v.ic]}${v.nav}</div>`).join('')}<div class="nv">${ICON.ch}Champions</div>
 <div class="sbh">Connected</div>${['Claude','ChatGPT','Copilot'].map(s=>`<div class="src"><i></i>${s}<em>Live</em></div>`).join('')}</aside>
 <div class="mn"><div class="tb">Tarrowline <span>/</span> <b class="crumb">${VIEWS[0].crumb}</b><div class="seg"><span>30d</span><span class="on">90d</span><span>12m</span></div>${av('lead','me2')}</div>
 <div class="vws">${VIEWS.map((v,i)=>`<div class="vw" data-i="${i}">${v.html()}</div>`).join('')}</div></div></div>`;

/* ---------- sections ---------- */
const PT=[['Sales','Uses it daily',.92,'shead','“My reps love it.”','Win rate','21%'],['Finance','Barely started',.22,'fin','“We tried it once.”','Days to close','7.0'],['Marketing','Getting going',.58,'mkt','“Drafts are faster.”','Campaigns a quarter','12'],['Customer Success','Uses it daily',.88,'cs','“Saves me hours.”','Reply time','9 h'],['Engineering','Uses it daily',.8,'eng','“Hard to say.”','Cycle time','6 days']];
const BAND=()=>`<section class="zband"><div class="in"><span>Trusted by teams at</span><div class="zlogos">${['qima','epignosis','memrise','risk-ledger'].map(f=>`<img class="lg-${f}" src="${(window.LOGOSRC||{})[f]||'img/'+f+'.svg'}" alt="${f}">`).join('')}</div></div></section>`;
const QUOTE=()=>`<section class="zs zq"><div class="in"><blockquote>“We are spending a lot of money on this. <span>What does it mean?</span>”</blockquote><cite>A leader we interviewed about their AI program</cite></div></section>`;
const WK=[7.2,7.0,7.1,7.0,6.9,6.8,5.8,5.0,4.4,3.9,3.4,3.1];
const px=(w,v)=>[(w-1)/11*1100,(8-v)/6*300];
const STEPS=[['','Connect the AI your teams already use.','ChatGPT, Claude, Copilot and your own agents. Nothing new for your people to learn.'],
 ['','See what’s holding a team back.','Finance used AI every day, but month-end close didn’t move. The Engine found why: bank reconciliations, still done by hand, eat most of the week.'],
 ['','Send the right help, in the flow of work.','A skill inside the assistant the team already uses. A coach or Champion when it takes more.'],
 ['','Watch the number move.','Close went from 7 days to 3.4. If it hadn’t moved, you’d know, and the Engine would go after the next cause.']];
const CLOSESTEPS=[['Collect',.4,.4,'Changed'],['Reconciliations',4.4,.5,'By hand'],['Intercompany',.9,.9,''],['Commentary',.7,.7,''],['Board pack',.6,.6,'']];
const canvas=()=>{const X=w=>40+(w-1)/11*560,Y=v=>16+(8-v)/6*170;const P=WK.map((v,i)=>[X(i+1),Y(v)]);
 const dA=smooth(P.slice(0,6)),dB=smooth(P.slice(5));
 return `<div class="xg q0">
 <div class="xg-hd"><div><small>Finance · goal: close the books in 3 days</small><b>Days to close</b></div><span class="xg-st"><em class="s0">Flat for 6 weeks</em><em class="s2">Help on the way</em><em class="s3">On track</em></span></div>
 <div class="xg-src"><span>Reading from</span>${['Claude','ChatGPT','Copilot','Agents'].map((s,i)=>`<i style="--i:${i}">${s}</i>`).join('')}</div>
 <div class="xg-ch"><svg viewBox="0 0 640 214">
  ${[7,5,3].map(v=>`<line class="xg-gl" x1="40" x2="600" y1="${Y(v)}" y2="${Y(v)}"/><text class="xg-yl" x="30" y="${Y(v)+4}" text-anchor="end">${v}d</text>`).join('')}
  <line class="xg-tg" x1="40" x2="600" y1="${Y(3)}" y2="${Y(3)}"/><text class="xg-tt" x="44" y="${Y(3)-6}">Goal · 3 days</text>
  <path class="xg-ar" d="${dB} L${X(12)} 200 L${X(6)} 200 Z"/>
  <path class="xg-a" pathLength="1" d="${dA}"/><path class="xg-b" pathLength="1" d="${dB}"/>
  <line class="xg-mk" x1="${X(6)}" x2="${X(6)}" y1="8" y2="200"/>
  <circle class="xg-d0" cx="${X(6)}" cy="${Y(WK[5])}" r="4.5"/><circle class="xg-d1" cx="${X(12)}" cy="${Y(3.1)}" r="5.5"/>
  ${[1,4,7,10,12].map(w=>`<text class="xg-xl" x="${X(w)}" y="208" text-anchor="middle">wk ${w}</text>`).join('')}
 </svg>
 <div class="xg-why"><b>Why it’s flat</b><span>Reconciliations, by hand</span></div>
 <div class="xg-help">${[['sk','Reconciliation skill','In the assistant they use'],['co','Coaching session','Rework the close checklist'],['ch','Champion check-in','At month-end']].map(([k,a,b],i)=>`<div style="--i:${i}"><span class="xg-ic ${k}"></span><b>${a}</b><small>${b}</small></div>`).join('')}</div>
 <div class="xg-big"><b>3.1 days</b><span>from 7.0 · same team, same tools</span></div></div>
 <div class="xg-br"><div class="xg-bl"><span class="b0">Where the 7 days go</span><span class="b3">Where the 3.1 days go</span></div>
  <div class="xg-bar">${CLOSESTEPS.map(([t,a,b,s],i)=>`<div class="xg-seg ${i===1?'hot':''} ${i===0?'ok':''}" style="--a:${a};--b:${b}"><b>${t}</b><small>${i===1?'<span class="b0">4.4 days · by hand</span><span class="b3">0.5 days · with a skill</span>':i===0?'0.4d · AI':a+'d'}</small></div>`).join('')}<div class="xg-free"><span>3.9 days back</span></div></div></div>
 </div>`};
const JOBS=[['Spot which teams have drifted','Every team, every week, against its goal','Handled by the Engine'],['Find the cause in the work','The routine step still done by hand, the skill nobody reuses','Handled by the Engine'],['Nudge people in the moment','A prompt in the work, based on what’s stuck','Handled by the Engine'],['Bring in people who can help','Your Champions, plus Mindstone’s transformation partners','Handled with Mindstone']];
const TOASTS=[['n','N','Nudge','Finance team · now','Month-end close is still mostly manual. Try the reconciliation skill on this month’s accounts.',['Open skill','Later']],['c','CH','Champion match','Sales · 2 min ago','Ana from Customer Success can run call prep with your reps. Thursday works for 4 of 6.',['Book','Not now']],['p','TP','Coaching session','Finance · 1 h ago','Your transformation partner booked 45 minutes to rework the close checklist with the team.',['Add to calendar']],['s','★','Worth sharing','Customer Success · 3 h ago','The reply skill is now reused by 7 of 9 people. Share it with Sales as a playbook?',['Share','Dismiss']]];
const S4=()=>`<section class="zs"><div class="in fu"><div><div class="k"><i></i>In the flow of work</div><h2>${H.follow[dir]}</h2>
 <p class="lds">The follow-up runs itself, in the tools your people already use. You keep the decisions.</p>
 <div class="jobs" data-run="jobs"><div class="zjl">Runs every week</div>${JOBS.map(([t,s,h])=>`<div class="zjob"><span class="ck">${CK}</span><div><b>${t}</b><span>${s}</span></div></div>`).join('')}
 <div class="zjl">Yours</div><div class="zjob you"><span class="ck">→</span><div><b>Decide where to invest next</b><span>With the evidence in front of you</span></div></div></div></div>
 <div class="zstage feed" data-run="feed">${TOASTS.map(([k,a,t,m,p,b])=>`<div class="toast"><span class="ic ic-${k}">${a}</span><div><div class="hd"><b>${t}</b>· ${m}</div><p>${p}</p><div class="bt">${b.map(x=>`<span>${x}</span>`).join('')}</div></div></div>`).join('')}</div></div></section>`;
const CHATS=[['ChatGPT','Sales','Summarize this account before my call with Acme tomorrow.','Here’s a summary of Acme’s last three orders and open tickets…','Prompt','Your team has a call-prep prompt that also pulls the last meeting’s notes. Try it?','Use prompt'],
 ['Copilot','Finance','Match these bank lines to the ledger and flag anything off.','I found 212 matches. 14 lines need a closer look…','Skill','Finance has a reconciliation skill that does this in one step, with your template.','Use skill'],
 ['Claude','Customer Success','Draft a reply to this refund request.','Here’s a draft that keeps the tone warm and offers…','Tip','Nice. 7 of your teammates reuse this. Save it as a team skill?','Save skill']];
const DAYP=['rep','fin','mkt','cs','ops','fin'],DAYH=['ana','','','','','priya'];
const DAY=[['09:10','Sales','A teammate’s prompt','Prep me for my call with Acme tomorrow.','Here’s a summary of Acme’s last three orders and open tickets.','Ana’s call-prep prompt also pulls your last meeting notes. 14 reps on your team use it.','Use Ana’s prompt','Sales is working to cut call prep time'],
 ['10:40','Finance','A faster way','Match these bank lines to the ledger and flag anything off.','I found 212 matches. 14 lines need a closer look.','Your team has a reconciliation skill that does this in one step, in your template.','Run the skill','Month-end close is Finance’s goal'],
 ['13:15','Marketing','A quick tip','Write a launch email for the new plan. Friendly, not salesy, short…','Here’s a first draft for the launch email.','Add your brand guide once, and every draft starts in your voice. It takes two minutes.','Show me how','Drafts here get rewritten by hand'],
 ['15:30','Customer Success','Make it reusable','Draft a reply to this refund request.','Here’s a reply that keeps the tone warm and offers a credit.','You’ve written replies like this 6 times this week. Save it as a skill your team can reuse?','Save as skill','Reply time is a team goal'],
 ['16:50','Operations','Hand it to an agent','Pull this week’s numbers into the Friday report.','Here’s the report with this week’s figures.','This report runs the same way every Friday. Set it up as an agent, and just review it.','Set up agent','this report runs the same steps every week'],
 ['17:20','Finance','Bring in a person','Why won’t these intercompany lines match?','The entity codes look different between the two ledgers.','Priya, your Finance Champion, fixed this last month. Book 15 minutes with her?','Book 15 min','Felix got stuck on the same step three times']];
const BENTO=()=>`<div class="bento" data-run="bento">
 <div class="bx w4 zval"><small>Return</small><h3>See the return in dollars.</h3><p>Time saved, valued at the hourly rates you set, next to what you spend on each AI tool. And the business numbers each team is working to move.</p>
  <div class="zeq R hide"><div><span>Hours saved</span><b>420 h</b></div><i>×</i><div><span>Your rate</span><b>$85/h</b></div><i>=</i><div class="tot"><span>Finance, this quarter</span><b class="cnt" data-to="35700">$35,700</b></div></div>
  <div class="zbase R hide"><span>Days to close: before <b>7.0</b></span><span>now <b>3.1</b></span><span class="zpl g">Goal met</span></div><div class="xrt R hide"><div><span>Value from AI, all teams</span><b>$412k</b></div><div><span>Spend on AI tools</span><b>$96k</b></div><div><span>Return</span><b>4.3×</b></div></div></div>
 <div class="bx w2 priv"><small>Privacy</small><h3>Conversations stay in your cloud.</h3><p>The Engine reads AI use inside your own environment and keeps the text there, encrypted. Mindstone gets usage figures, not what people wrote.</p>
  <div class="xpv R hide"><div class="xpv-a"><small>Your cloud</small><div class="xpv-l"><span class="blur">Match these bank lines to the ledger and…</span></div><div class="xpv-l"><span class="blur">Draft a reply to this refund request, keep…</span></div><em><svg viewBox="0 0 16 16"><rect x="3" y="7" width="10" height="7" rx="1.5"/><path d="M5.5 7V5a2.5 2.5 0 015 0v2"/></svg>Encrypted, stays here</em></div>
  <div class="xpv-ar">↓</div><div class="xpv-b"><small>Mindstone</small><b>Finance</b><span>412 prompts · 38 h saved</span></div></div></div>
 <div class="bx w3"><small>Build or buy</small><h3>More than a dashboard.</h3>
  <div class="ih"><div class="h"></div><div class="h">In-house</div><div class="h">Engine</div>${[['Usage across tools','y','y'],['Tied to your goals','n','y'],['Finds where work is stuck','n','y'],['Help in the flow of work','n','y'],['Champions and coaching','n','y']].map(([a,b,c],i)=>`<div class="R hide" style="transition-delay:${i*.2}s">${a}</div><div class="${b} R hide" style="transition-delay:${i*.2}s">${b==='y'?'✓':'—'}</div><div class="${c} R hide" style="transition-delay:${i*.2+.1}s">✓</div>`).join('')}</div></div>
 <div class="bx w3 zsetup"><small>Setup</small><h3>Works with the AI you already pay for.</h3><p>Claude, ChatGPT and Microsoft 365 Copilot today, plus your agents. No new tool for your people to learn.</p>
  <div class="zorb R hide"><div class="hub">Engine</div>${[['Claude',''],['ChatGPT',''],['Copilot',''],['Agents','']].map(([t,k],i)=>`<span class="sat zs${i}"><i></i>${t}</span>`).join('')}<svg viewBox="0 0 400 200" preserveAspectRatio="none">${[[70,40],[330,40],[70,160],[330,160]].map(([x,y])=>`<path pathLength="1" d="M200 100 L${x} ${y}"/>`).join('')}</svg></div></div>
 </div>`;
/* ---------- round 9: sections rebuilt from the Mobbin sense check. A/B/C follow the hero letter. ---------- */
Object.assign(PE,{ceo:['Grace Turner',6],cfo:['Daniel Ross',2],it:['Ravi Patel',3],hr:['Ellen Moss',5],coo:['Tom Avery',0]});
const PICK={};const pk=s=>(s in PROD_PICK?PROD_PICK[s]:Math.min(HEROPICK[dir],2));
const SEL=(s,lbl)=>`<div class="xtag" data-sec="${s}">${'ABC'[pk(s)]} · ${lbl}</div>`;
const LD=l=>l?`<p class="lds">${l}</p>`:'';
const RV=(i,s=.12)=>`R hide" style="transition-delay:${(i*s).toFixed(2)}s`;

/* ================= COPY ================= */
const C5={
prob:{
 m:[{t:'Most companies can tell you how many people use AI. Very few can tell you *what* it *changed*. Which teams work differently now. Which tools earn their cost. Which goals moved because of it. That’s what your CEO and CFO will ask, and a login count won’t answer them.'},
    {h:'Three questions an AI usage report can’t answer.',l:'It shows who opened the tool. Leaders need to know what happened next.',it:[['Is the work different?','Usage won’t tell you if month-end close is shorter or proposals go out faster.'],['Is it paying for itself?','Spend is on one report and time saved is in a survey. No one has put them side by side.'],['Where should the next dollar go?','Without that, next year’s AI budget is a guess.']]},
    {h:'Ask what AI has returned, and you get a pile of reports.',l:'License exports, a pulse survey, a Slack channel of wins. Turning them into one honest answer takes weeks, every quarter.',q:['ceo','What are we actually getting from AI?','CEO'],ch:[['file','Copilot license report.xlsx'],['chart','Pulse survey · 212 replies'],['chat','#ai-wins · 38 posts'],['file','ChatGPT admin export.csv'],['quote','“My reps love it. I think it’s saving time?”'],['chart','Tool spend · Q3'],['quote','“We tried it once.”'],['file','Champions tracker v4'],['chat','“Can someone pull numbers for Thursday?”'],['file','Coaching attendance.xlsx']]}],
 i:[{t:'AI programs rarely fail all at once. A team *stops* opening the tool. A workflow *never changes*. One person’s great prompt stays with one person. No one notices until the quarterly review, and by then the quarter is gone.'},
    {h:'Knowing a team is behind doesn’t tell you what to do about it.',l:'A dashboard can flag that Finance is lagging. Three questions are still open.',it:[['Why is it stuck?','The tool, the skill or the process? The usage chart looks the same for all three.'],['Who should help?','A coach, a Champion, a better prompt? Most leaders pick one and hope.'],['When?','Help that arrives a month late lands on a team that has already given up.']]},
    {h:'By the time a stall shows up in a report, the team has already moved on.',l:'The signs were there for weeks. They were spread across tools no one was watching.',q:['lead','Why did Finance stop using it?','Head of AI programs'],ch:[['chart','Finance · last used 23 days ago'],['file','40 Copilot seats unused'],['quote','“We tried it once.”'],['chat','Skill shared by 1 person'],['chart','Q3 review · in 6 weeks'],['quote','“Not sure it fits how we close.”'],['file','Help desk: 0 AI tickets'],['chat','#finance-ops · no AI mentions'],['chart','Prompts per person ↓ 4 weeks'],['file','Coaching invite · not accepted']]}],
 c:[{t:'Somebody has to run AI change. Set goals for each team, see what’s stuck, line up help and report the return. In most companies that job is *split* between the COO, IT, HR and Finance, and each of them *already has a full-time job*.'},
    {h:'Every company rolling out AI needs this work done.',l:'Most hand it to people who already have a day job.',it:[['Track every team, every week.','Today: IT pulls license reports when someone asks.'],['Find what’s holding teams back.','Today: no one. It surfaces when a team complains.'],['Report the return to the board.','Today: Finance estimates it from a survey, once a quarter.']]},
    {h:'AI change is everyone’s side project.',l:'Pieces of the job sit with four leaders. None of them owns the whole thing.',q:['ceo','Who’s actually running our AI program?','CEO'],ch:[['quote','COO · sets AI goals once a year'],['file','IT · license reports on request'],['chat','HR · coaching when teams ask'],['chart','Finance · ROI from a survey'],['quote','“I thought IT had this.”'],['file','AI policy v2 · 2024'],['chat','Champions · 6 volunteers'],['chart','Board deck · slide 14 TBD'],['quote','“Is anyone tracking Marketing?”'],['file','Vendor renewals · Q1']]}],
 o:[{t:'You’re the one accountable for AI paying off. But the work happens in *every team*, in tools you don’t control, and the evidence is spread across all of them. So every update to the CEO *starts from scratch*.'},
    {h:'Owning AI means answering for teams you don’t run.',l:'Three things make that hard.',it:[['You can’t see every team.','Some are racing ahead, some haven’t started, and the reports look the same.'],['You can’t be in every team.','The help people need is different in Sales, Finance and Ops.'],['You can’t prove it by Friday.','The numbers live in four tools and a survey.']]},
    {h:'Your next AI update to the CEO is due Friday.',l:'Here’s what you’ll be working from.',q:['ceo','Can you send me where we are with AI?','CEO'],ch:[['file','Copilot license report.xlsx'],['chart','Pulse survey · 212 replies'],['chat','#ai-wins · 38 posts'],['quote','“Sales says it’s great.”'],['file','ChatGPT admin export.csv'],['chart','Tool spend · Q3'],['quote','“Finance hasn’t started.”'],['file','Champions tracker v4'],['chat','“Need this by Thursday”'],['file','Last quarter’s deck']]}]},
tour:{
 m:[{h:'See what AI is doing for each team.',l:'How many people use it, which work it changed and what it returns, measured against the goals each team already has.',t:['How deep AI goes','Which work changed','What it returns','Where to act'],s:0},
    {h:'Every number your board will ask about, in one place.',l:'Use, changed work and return for every team, kept current every week.',t:['Use','Changed work','Return','Next moves'],s:0},
    {h:'Track AI the way you track revenue.',l:'Return on spend by tool and by team, next to the work it changed.',t:['Adoption','Workflows','Return','Next moves'],s:2}],
 i:[{h:'See where to step in, and what to send.',l:'The Engine ranks the next move for every team by how likely it is to move a goal.',t:['Where to step in','Who’s ahead, who’s stuck','Which work changed','What’s paying back'],o:[3,0,1,2],s:0},
    {h:'Find the stuck team, and the step holding it back.',l:'Then see the help most likely to get it moving.',t:['Who’s stuck','The stuck step','The fix','The payback'],o:[0,1,3,2],s:0},
    {h:'Every team, with its next move.',l:'Who’s ahead, who’s stuck and what to do about it, in one view.',t:['Who’s ahead, who’s stuck','Which work changed','What’s paying back','Where to step in'],s:0}],
 c:[{h:'Everything an AI leader would keep track of, kept up to date.',l:'Progress, changed work, return and next moves for every team, refreshed every week.',t:['Every team’s progress','The work that changed','The return','This week’s plan'],s:0},
    {h:'A Monday briefing on every team, written for you.',l:'What moved, what’s stuck and what to do next.',t:['What moved','What’s stuck','What it’s worth','What’s next'],s:0},
    {h:'Run AI change like any other function.',l:'Goals, progress, return and a plan for every team.',t:['Progress','Workflows','Return','Plan'],s:0}],
 o:[{h:'Every team in one view, ready for your next update.',l:'See who’s moving, what changed and what it’s worth, without asking anyone for a spreadsheet.',t:['Every team','What changed','What it’s worth','What to do next'],s:0},
    {h:'Know which team needs help before they ask.',l:'And send it without chasing anyone.',t:['Who needs help','What’s stuck','Your next moves','The payback'],o:[0,1,3,2],s:0},
    {h:'Walk into the board meeting with the return already worked out.',l:'Return, changed work and the plan, ready when you’re asked.',t:['The return','The change','The teams','The plan'],o:[2,1,0,3],s:0}]},
how:{
 m:[{"h": "From AI activity to business results.", "l": "We set it up with you and your IT team approves it. Your AI Champions lead the change, and you watch progress on the goals you already track.", "f": ["acc", "src", "champ", "chg"], "st": [["Get set up.", "We build your dashboard with you. You decide who sees what."], ["Connect your AI tools.", "Claude, ChatGPT, Copilot or Rebel, approved through your own IT and security review."], ["Pick Champions. Set goals.", "One AI Champion per team. Goals tied to outcomes you already track, like days to close the books."], ["See what’s changing.", "Usage, time saved and progress on each goal, with clear next steps for you and your Champions."]]}, {"h": "See results without running another project.", "l": "We do the setup. You pick the Champions and the goals, and the Engine shows what’s changing and what to do next."}, {"h": "Up and running on the goals you already report on.", "l": "Your IT team approves the connection, one Champion per team leads the change, and every result ties back to an outcome you already track."}],
 i:[{"h": "From AI activity to business results.", "l": "We set it up with you and your IT team approves it. Your AI Champions lead the change, and you watch progress on the goals you already track.", "f": ["acc", "src", "champ", "chg"], "st": [["Get set up.", "We build your dashboard with you. You decide who sees what."], ["Connect your AI tools.", "Claude, ChatGPT, Copilot or Rebel, approved through your own IT and security review."], ["Pick Champions. Set goals.", "One AI Champion per team. Goals tied to outcomes you already track, like days to close the books."], ["See what’s changing.", "Usage, time saved and progress on each goal, with clear next steps for you and your Champions."]]}, {"h": "See results without running another project.", "l": "We do the setup. You pick the Champions and the goals, and the Engine shows what’s changing and what to do next."}, {"h": "Up and running on the goals you already report on.", "l": "Your IT team approves the connection, one Champion per team leads the change, and every result ties back to an outcome you already track."}],
 c:[{"h": "From AI activity to business results.", "l": "We set it up with you and your IT team approves it. Your AI Champions lead the change, and you watch progress on the goals you already track.", "f": ["acc", "src", "champ", "chg"], "st": [["Get set up.", "We build your dashboard with you. You decide who sees what."], ["Connect your AI tools.", "Claude, ChatGPT, Copilot or Rebel, approved through your own IT and security review."], ["Pick Champions. Set goals.", "One AI Champion per team. Goals tied to outcomes you already track, like days to close the books."], ["See what’s changing.", "Usage, time saved and progress on each goal, with clear next steps for you and your Champions."]]}, {"h": "See results without running another project.", "l": "We do the setup. You pick the Champions and the goals, and the Engine shows what’s changing and what to do next."}, {"h": "Up and running on the goals you already report on.", "l": "Your IT team approves the connection, one Champion per team leads the change, and every result ties back to an outcome you already track."}],
 o:[{"h": "From AI activity to business results.", "l": "We set it up with you and your IT team approves it. Your AI Champions lead the change, and you watch progress on the goals you already track.", "f": ["acc", "src", "champ", "chg"], "st": [["Get set up.", "We build your dashboard with you. You decide who sees what."], ["Connect your AI tools.", "Claude, ChatGPT, Copilot or Rebel, approved through your own IT and security review."], ["Pick Champions. Set goals.", "One AI Champion per team. Goals tied to outcomes you already track, like days to close the books."], ["See what’s changing.", "Usage, time saved and progress on each goal, with clear next steps for you and your Champions."]]}, {"h": "See results without running another project.", "l": "We do the setup. You pick the Champions and the goals, and the Engine shows what’s changing and what to do next."}, {"h": "Up and running on the goals you already report on.", "l": "Your IT team approves the connection, one Champion per team leads the change, and every result ties back to an outcome you already track."}]},
flow:{
 m:[{h:'Help that shows up where people work, and shows up in the numbers.',l:'When someone could do a task a better way, the Engine tells them inside the AI tool they already have open. Then it tracks whether that help moved the goal.'},
    {h:'Six kinds of help. Each one measured.',l:'Every suggestion is sent for a reason, and the Engine checks whether it worked.'},
    {h:'Measured and helped in the same place.',l:'The Engine reads progress from the AI tools your teams already use. That’s also where the help appears.'}],
 i:[{h:'It helps people in the middle of the task.',l:'No one has to stop work, open another app or book a session. The help appears inside the AI tool they already have open.'},
    {h:'The right help for the moment.',l:'A teammate’s prompt, a faster way, a person who has solved it before. Each one sent because of something the Engine saw.'},
    {h:'Six ways it steps in.',l:'All of them inside the tools people already use.'}],
 c:[{h:'What a good AI leader would tell each person, if they had the time.',l:'The Engine says it for them, inside the AI tool each person already uses, at the moment it’s useful.'},
    {h:'A coach for every employee, inside the tools they use.',l:'No sessions to book. The advice arrives while the work is happening.'},
    {h:'The playbook, one moment at a time.',l:'Six kinds of help an AI leader would send, sent when they’ll land.'}],
 o:[{h:'Get every team moving without pulling anyone out of their work.',l:'You don’t have to chase, schedule or remind. The Engine helps people inside the AI tool they already use, and tells you what changed.'},
    {h:'Help you’d send yourself, if you had the time.',l:'Each one sent when it will land, and tracked so you know it worked.'},
    {h:'Nothing new to roll out.',l:'The help shows up inside whichever AI tool each team already uses.'}]},
field:{
 m:[{h:'Measured against companies that have done this.',l:'Mindstone runs coaching programs, AI Champion networks and PACE sessions with companies like yours. What we learn there shapes the benchmarks the Engine measures you against.'},
    {h:'Benchmarks from real AI programs.'},
    {h:'What it learns from every program.',l:'Each coaching program, Champion network and PACE session Mindstone runs adds to what the Engine knows.'}],
 i:[{h:'It knows which help works, because we’ve watched it work.',l:'Mindstone runs coaching programs, AI Champion networks and PACE sessions. The Engine learns from them which help people act on, and when.'},
    {h:'Every program teaches it what to send next.'},
    {h:'What it learns from every program.',l:'Each coaching program, Champion network and PACE session Mindstone runs adds to what the Engine knows.'}],
 c:[{h:'The experience of an AI leader who has done this many times.',l:'The Engine’s playbook comes from the coaching programs, AI Champion networks and PACE sessions Mindstone runs with companies like yours.'},
    {h:'Experience you can’t hire fast enough.'},
    {h:'What it brings on day one.',l:'Each coaching program, Champion network and PACE session Mindstone runs adds to what the Engine knows.'}],
 o:[{h:'You’re not the first person to own this.',l:'The Engine starts with what has worked in the coaching programs, AI Champion networks and PACE sessions Mindstone runs. And when a team needs a person, our coaches are there.'},
    {h:'Backed by the people who run these programs.'},
    {h:'What you start with.',l:'Each coaching program, Champion network and PACE session Mindstone runs adds to what the Engine knows.'}]},
trust:{
 m:['Questions finance and IT will ask.','How the numbers are worked out, and where the data goes.','Why not measure it yourself?'],
 i:['Before you say yes.','What it sees, and what it doesn’t.','What you get that a dashboard can’t do.'],
 c:['What leaders ask before they bring it in.','Checked like a senior hire.','Build the role, hire for it, or switch it on.'],
 o:['What you’ll be asked, and what you can say.','Answers you can stand behind.','Your options for running AI change.']},
close:{
 m:['See what AI is doing for your business.','Start measuring what AI changed.','Get the numbers before the board asks.'],
 i:['Find the stuck team this week.','See where to step in.','Start fixing what’s stalled.'],
 c:['Put an AI leader to work this month.','Fill the role without the search.','Run AI change like you hired for it.'],
 o:['Lead your AI program with evidence.','Walk into your next review with the answer.','See every team. Get every team moving.']}};
const cp=s=>C5[s][dir][pk(s)];
const CP={tour:C5.tour};

/* ================= 1. PROBLEM (type-led) ================= */
const words=t=>t.split(' ').map(w=>{const em=/\*/.test(w);w=w.replace(/\*/g,'');return `<span class="${em?'em':''}">${w}</span>`}).join(' ');
const ICO={file:'<path d="M4 2h5l3 3v9H4z"/><path d="M9 2v3h3"/>',chart:'<path d="M3 13V8M7 13V4M11 13V9M14 13H2"/>',chat:'<path d="M2.5 3.5h11v7h-6l-3 2.5v-2.5h-2z"/>',quote:'<path d="M3 9c0-3 1.5-4.5 3.5-5M3 9h3v3.5H3zM9 9c0-3 1.5-4.5 3.5-5M9 9h3v3.5H9z"/>'};
const P_ST=c=>`<section class="zs n5-st">${SEL('prob','Problem')}<div class="in"><div class="k"><i></i>The problem</div><p class="n5-big" data-run="words">${words(c.t)}</p></div></section>`;
const P_LS=c=>`<section class="zs n5-ls">${SEL('prob','Problem')}<div class="in n5-2c"><div><div class="k"><i></i>The problem</div><h2>${c.h}</h2>${LD(c.l)}</div>
 <ol class="n5-ol" data-run="field">${c.it.map(([t,p],i)=>`<li class="${RV(i,.15)}"><small>0${i+1}</small><div><b>${t}</b><p>${p}</p></div></li>`).join('')}</ol></div></section>`;
const SPOTS=[[6,14],[74,8],[2,52],[83,46],[14,84],[70,82],[30,2],[52,92],[92,20],[40,70]];
const P_SC=c=>`<section class="zs n5-sc">${SEL('prob','Problem')}<div class="in"><div class="ctr"><div class="k"><i></i>The problem</div><h2>${c.h}</h2>${LD(c.l)}</div>
 <div class="n5-field" data-run="scatter">${c.ch.map(([k,t],i)=>`<span class="n5-chip" style="${SPOTS[i][0]>60?`right:${100-SPOTS[i][0]-8}%`:`left:${SPOTS[i][0]}%`};top:${SPOTS[i][1]}%;--i:${i};--d:${6+i%4*1.7}s"><svg viewBox="0 0 16 16">${ICO[k]}</svg>${t}</span>`).join('')}
 <div class="n5-q">${av(c.q[0])}<div><small>${PE[c.q[0]][0]}, ${c.q[2]}</small><b>${c.q[1]}</b></div></div></div></div></section>`;
const S1=()=>{const c=cp('prob'),k=pk('prob');return k===0?P_ST(c):k===1?P_LS(c):P_SC(c)};

/* ================= 2. PRODUCT TOUR (the one place for the dashboard) ================= */
const S2=()=>{const c=cp('tour'),o=c.o||[0,1,2,3];return `<section class="zs">${SEL('tour','Product')}<div class="in"><div class="ctr"><div class="k"><i></i>The Transformation Engine</div><h2>${c.h}</h2>${LD(c.l)}</div>
 <div class="tour" data-run="tour" data-o="${o.join('')}" data-s="${c.s||0}"><div class="tabs2">${c.t.map((a,i)=>`<button class="tab2" data-i="${i}"><span class="pg"></span><b>${a}</b><span></span></button>`).join('')}</div>
 <div class="zstage">${app()}</div>
 <div class="cur"><svg viewBox="0 0 22 22" width="22" height="22"><path d="M3 2l15 8-6.5 1.5L8.5 18z" fill="#111827" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg><span class="tag3">${av('lead')}</span></div></div></div></section>`};

/* ================= 3. HOW IT WORKS (one small product moment per step, no charts) ================= */
const FR={
 src:()=>`<div class="qf qf-src"><small>Connected</small>${[['Claude','612 people'],['ChatGPT','488 people'],['Copilot','391 people'],['Rebel','96 people']].map(([a,b],i)=>`<div style="--i:${i}"><i></i><b>${a}</b><span>${b}</span></div>`).join('')}<em class="qf-ok">✓ Approved by IT and security · 4 Nov</em></div>`,
 goal:()=>`<div class="qf qf-goal"><div class="qf-h">${av('fin')}<div><b>Finance</b><span>Goal: close the books in 3 days</span></div></div><div class="qf-big"><b>7.0</b><span>days to close</span></div><div class="qf-row"><span class="zpl w">No change in 6 weeks</span><span>AI use: daily, 38 of 41 people</span></div></div>`,
 step:()=>`<div class="qf qf-step"><small>Where the 7 days go</small><div class="qf-bar">${CLOSESTEPS.map(([n,d],i)=>`<i class="${i===1?'hot':''}" style="flex-grow:${d};--i:${i}"></i>`).join('')}</div><div class="qf-lg">${CLOSESTEPS.map(([n,d],i)=>`<span class="${i===1?'hot':''}"><b>${d}d</b>${n}</span>`).join('')}</div><p><b>Reconciliations: 4.4 days.</b> Still matched by hand.</p></div>`,
 help:()=>`<div class="qf qf-help"><div class="qf-u">${av('fin')}<p>Match these bank lines to the ledger.</p></div><div class="qf-m"><div class="xd-mh"><span class="m">M</span><b>Mindstone</b><em>A faster way</em></div><p>Your team has a reconciliation skill that does this in one step.</p><div class="bt"><span>Run the skill</span><span class="g">Not now</span></div></div><div class="qf-also">${av('priya')}<span>Priya Shah, Finance Champion, is booked for Thursday</span></div></div>`,
 price:()=>`<div class="qf qf-price"><small>Month-end close · cost per month</small><div class="qf-ln"><span>People’s time, at your rates</span><b>$23,500</b></div><div class="qf-ln"><span>AI spend</span><b>$1,100</b></div><div class="qf-ln t"><span>Now</span><b>$24,600</b></div><div class="qf-ln o"><span>Before AI</span><b>$41,200</b></div><span class="zpl g">Return: $16,600 a month</span></div>`,
 why:()=>`<div class="qf qf-why"><small>Why Finance is stuck on reconciliations</small>${[['Not sure where AI fits',5,1],['Uses it only for quick searches',4,0],['Doesn’t trust the output',3,0]].map(([t,n,h],i)=>`<div class="${h?'hot':''}"><b>${t}</b><span>${n} people</span></div>`).join('')}<p>Top cause: they don’t know AI can match bank lines.</p></div>`,
 acc:()=>`<div class="qf qf-acc"><small>Who sees what</small>${[['Leadership team','All teams'],['AI Champions','Their own team'],['Everyone','Their own progress']].map(([a,b],i)=>`<div style="--i:${i}"><b>${a}</b><span>${b}</span></div>`).join('')}<em>Dashboard built with Mindstone · you can change this any time</em></div>`,
 champ:()=>`<div class="qf qf-champ"><small>Champions and goals</small>${[['priya','Finance','Close the books in 3 days',0],['shead','Sales','Proposals out in 1 day',0],['mkt','Marketing','Launch content in half the time',0],['','Legal','Pick a Champion',1]].map(([p,t,g,o])=>`<div class="${o?'open':''}">${o?'<i class="qf-dot">+</i>':av(p)}<span><b>${t}</b><em>${g}</em></span></div>`).join('')}</div>`,
 chg:()=>`<div class="qf qf-chg"><small>Finance · last 6 weeks</small><div class="qf-kp"><div><b>38/41</b><span>use AI daily</span></div><div><b>46 hrs</b><span>saved a week</span></div><div><b>7.0 → 5.2</b><span>days to close</span></div></div><div class="qf-nx"><span>Next step</span><p>Priya: show the reconciliations team how to check AI’s matches.</p></div></div>`,
 route:()=>`<div class="qf qf-route"><small>For your AI Champion</small><div class="qf-h">${av('priya')}<div><b>Priya Shah</b><span>Finance Champion</span></div></div><p><b>Talk to the reconciliations team.</b> Three people don’t trust AI’s matches yet. Show them how to check its work.</p><div class="qf-row"><span class="zpl w">Needs a person</span><span>Based on 6 weeks of work</span></div></div>`,
 plan:()=>`<div class="qf qf-plan"><small>This week’s plan</small>${[['Reconciliation skill sent to Finance','Done by Mindstone','s'],['Prompt tips sent to Sales','Done by Mindstone','s'],['Talk to Procurement about checking AI work','Needs a leader','p'],['Pick an AI Champion for Legal','Needs you','p']].map(([t,w,c])=>`<div><b>${t}</b><span class="${c}">${w}</span></div>`).join('')}</div>`,
 proof:()=>`<div class="qf qf-proof"><small>Days to close</small><div class="qf-ft"><s>7.0</s><svg viewBox="0 0 24 12"><path d="M1 6h20M16 1l5 5-5 5"/></svg><b class="cnt2" data-to="3.4">3.4</b></div><div class="qf-row"><span>Return on AI: <b>$16,600 a month</b>, at your rates</span></div><span class="zpl g">Ready for the board pack</span></div>`};
const S3=()=>{const k=pk('how'),c=C5.how[dir][k],base=C5.how[dir][0],st=base.st,f=base.f;
 const hd=`<div class="k"><i></i>How it works</div><h2>${c.h}</h2>${LD(c.l)}`,cta=`<div class="hw-cta"><span class="btn2">See it in action</span></div>`;
 if(k===0)return `<section class="zs dark">${SEL('how','How it works')}<div class="in">${hd}<div class="n5-hw4" data-run="field">${st.map(([t,p],i)=>`<div class="n5-card ${RV(i,.15)}">${FR[f[i]]()}<small>0${i+1}</small><b>${t}</b><p>${p}</p></div>`).join('')}</div>${cta}</div></section>`;
 if(k===1)return `<section class="zs dark">${SEL('how','How it works')}<div class="in">${hd}<div class="n5-hw4 mob-only" data-run="field">${st.map(([t,p],i)=>`<div class="n5-card R">${FR[f[i]]()}<small>0${i+1}</small><b>${t}</b><p>${p}</p></div>`).join('')}</div><div class="n5-hws dk-only" data-run="hws"><div class="n5-list">${st.map(([t,p],i)=>`<button data-i="${i}"><span class="n5-pr"><i></i></span><small>0${i+1}</small><b>${t}</b><p>${p}</p></button>`).join('')}</div>
  <div class="n5-stage">${f.map((x,i)=>`<div class="n5-fw" data-i="${i}">${FR[x]()}</div>`).join('')}</div></div>${cta}</div></section>`;
 return `<section class="zs n5-txt">${SEL('how','How it works')}<div class="in">${hd}<div class="n5-steps" data-run="field">${st.map(([t,p],i)=>`<div class="${RV(i,.15)}"><span>${i+1}</span><b>${t}</b><p>${p}</p></div>`).join('')}</div>${cta}</div></section>`};

/* ================= 4. IN THE FLOW OF WORK ================= */
const REPLY=['Acme has three open orders and one support ticket about late delivery. Your last call was on 3 March, when they asked about volume pricing.','I matched 212 lines. 14 need a closer look: 9 are timing differences and 5 have no ledger entry.','Subject: Meet the new Team plan. Hi {first_name}, your team can now share prompts and skills in one place…','Hi Jamie, I’m sorry the order arrived damaged. I’ve added a $40 credit to your account, and a replacement ships today.','This week: revenue $1.42M (up 3%), 18 new accounts, churn 0.6%. Pipeline coverage is 3.1×.','The entity codes differ: the UK ledger uses TL-UK-01, the parent uses TLUK1. That’s why the lines don’t match.'];
const MOM=[0,1,3,5];
const V_MOM=()=>`<div class="n5-mo" data-run="day"><div class="n5-ml">${MOM.map((d,j)=>{const [t,team,kind]=DAY[d];return `<button class="xd-s" data-i="${j}">${av(DAYP[d])}<span><small>${PE[DAYP[d]][0]} · ${team}</small><b>${kind}</b></span></button>`}).join('')}<div class="xd-line"><i></i></div></div>
 <div class="xd-stage">${MOM.map((d,j)=>{const [t,team,kind,q,a,tip,btn,why]=DAY[d];return `<div class="xd-w" data-i="${j}"><div class="xd-bar"><span class="xd-dots"><i></i><i></i><i></i></span><b>AI assistant</b><em>${t}</em></div>
  <div class="xd-body"><div class="xd-u"><div>${q}</div>${av(DAYP[d])}</div><div class="xd-a"><span class="xd-av"></span><div>${REPLY[d]}</div></div></div>
  <div class="xd-m"><div class="xd-mh"><span class="m">M</span>${DAYH[d]?av(DAYH[d],'xd-hp'):''}<b>Mindstone</b><em>${kind}</em></div><p>${tip}</p><div class="bt"><span>${btn}</span><span class="g">Not now</span></div><span class="xd-why">Sent because: ${why.charAt(0).toLowerCase()+why.slice(1)}</span></div>
  <div class="xd-in"><span>Ask anything</span><i></i></div></div>`}).join('')}</div>
 <p class="xd-cap">Works inside Claude, ChatGPT and Microsoft 365 Copilot.</p></div>`;
const V_CARDS=()=>`<div class="n5-cards" data-run="field">${DAY.map(([t,team,kind,q,a,tip,btn,why],i)=>`<div class="n5-hc ${RV(i,.1)}"><div class="n5-mini"><div class="xd-u"><div>${q}</div>${av(DAYP[i])}</div><div class="n5-mm"><div class="xd-mh"><span class="m">M</span>${DAYH[i]?av(DAYH[i],'xd-hp'):''}<b>Mindstone</b></div><p>${tip}</p><span class="n5-btn">${btn}</span></div></div>
 <b>${kind}</b><span>${team} · sent because ${why.charAt(0).toLowerCase()+why.slice(1)}</span></div>`).join('')}</div>`;
const V_TXT=c=>`<div class="n5-2c n5-flt"><div><div class="k"><i></i>Inside the tools people use</div><h2>${c.h}</h2>${LD(c.l)}<p class="n5-note">Works inside Claude, ChatGPT and Microsoft 365 Copilot.</p></div>
 <div class="n5-kl" data-run="field">${DAY.map(([t,team,kind,q,a,tip,btn,why],i)=>`<div class="${RV(i,.08)}"><b>${kind}</b><p>${tip}</p><small>Sent because ${why.charAt(0).toLowerCase()+why.slice(1)}</small></div>`).join('')}</div></div>`;
const FLOWW=()=>{const c=cp('flow'),k=pk('flow');
 if(k===2)return `<section class="zs">${SEL('flow','Flow of work')}<div class="in">${V_TXT(c)}</div></section>`;
 return `<section class="zs xd-sec">${SEL('flow','Flow of work')}<div class="in"><div class="ctr"><div class="k"><i></i>Inside the tools people use</div><h2>${c.h}</h2>${LD(c.l)}</div>${k===0?V_MOM():V_CARDS()}</div></section>`};

/* ================= 5. WHY IT WORKS (type-led) ================= */
const SRC=[['Coaching programs','People learning to do their own work with AI, in cohorts.'],['AI Champion networks','People in each department who help their teams adopt AI.'],['PACE sessions','Facilitated sessions that build AI capability in a team.']];
const LEARN=['Where teams usually stall, and why','Which help people actually act on','When a coach works better than a tip','What a Champion should do next'];
const FIELD=()=>{const c=cp('field'),k=pk('field');
 if(k===0)return `<section class="zs n5-fd">${SEL('field','Credibility')}<div class="in"><div class="k"><i></i>Why it works</div><h2 class="n5-h2l">${c.h}</h2><div class="n5-2c n5-fa"><p class="lds">${c.l}</p><div class="n5-src" data-run="field">${SRC.map(([t,p],i)=>`<div class="${RV(i)}"><b>${t}</b><span>${p}</span></div>`).join('')}</div></div></div></section>`;
 if(k===1)return `<section class="zs n5-fd n5-fb">${SEL('field','Credibility')}<div class="in ctr"><div class="k"><i></i>Why it works</div><h2>${c.h}</h2><p class="n5-line" data-run="field">${SRC.map(([t],i)=>`<span class="${RV(i,.2)}">${t}</span>`).join('<i></i>')}</p><p class="lds">Every program Mindstone runs adds to what the Engine knows about getting teams to change how they work.</p></div></section>`;
 return `<section class="zs n5-fd">${SEL('field','Credibility')}<div class="in n5-2c"><div><div class="k"><i></i>Why it works</div><h2>${c.h}</h2>${LD(c.l)}</div><ol class="n5-ol" data-run="field">${LEARN.map((t,i)=>`<li class="${RV(i)}"><small>0${i+1}</small><div><b>${t}</b></div></li>`).join('')}</ol></div></section>`};

/* ================= 6. OBJECTIONS ================= */
const QA=[['How do you put a number on AI?','Time saved, valued at the hourly rates you set, next to what you spend on each AI tool. Alongside that, the business numbers each team is working to move, like days to close or reply time.'],
 ['What happens to what people type?','Conversations stay in your own cloud, encrypted. Mindstone receives usage figures: counts, costs, time saved and the names of the skills and tools used. Leaders see who is using AI and how much. The one exception is success stories: short, filtered summaries that people can choose to keep private.'],
 ['Which AI tools does it work with?','Claude, ChatGPT and Microsoft 365 Copilot today, plus Rebel and your own agents. Your people keep using the tools they have.'],
 ['Why not build it in-house?','You can count usage in-house. Tying it to business goals, finding the step that’s stuck and sending help inside people’s tools is the hard part, and that’s what the Engine does.'],
 ['Who sets it up?','We do, with you. Mindstone sets up the connection in your cloud and works with you on the first goals.']];
const T_FAQ=h=>`<div class="n5-2c n5-faq"><div><h2>${h}</h2><p class="lds">Anything else, ask us directly.</p></div><div class="n5-acc" data-run="acc">${QA.map(([q,a],i)=>`<div class="n5-qi ${i===0?'on':''}"><button><span>${q}</span><i></i></button><div><p>${a}</p></div></div>`).join('')}</div></div>`;
const T_GRID=h=>`<div class="ctr"><h2>${h}</h2></div><div class="n5-tg" data-run="field">
 <div class="${RV(0)}"><small>The return</small><b>Time saved, in dollars, next to what AI costs.</b><p>Hours saved × the hourly rates you set, compared with spend on each AI tool. Plus the business numbers each team is moving.</p></div>
 <div class="${RV(1)}"><small>Your data</small><b>Conversations stay in your cloud.</b><ul><li>${CK}Conversation text: stays in your environment, encrypted</li><li>${CK}Mindstone receives: usage counts, costs, time saved, names of skills and tools</li><li>${CK}Leaders see: who uses AI and how much</li></ul><p>Success stories are the exception: short, filtered summaries people can keep private.</p></div>
 <div class="${RV(2)}"><small>Build or buy</small><b>Counting usage is the easy part.</b><p>Linking it to goals, finding the stuck step and helping people inside their tools is the hard part to build. The Engine does it now, and Mindstone’s coaches are there when a team needs a person.</p></div></div>`;
const T_CMP=h=>`<div class="ctr"><h2>${h}</h2></div><div class="xc3" data-run="bento"><div class="xc3-g"><div></div><div class="h">Build it in-house</div><div class="h">Hire an AI leader</div><div class="h on">Transformation Engine</div>
 ${[['Sees every team, every week','Usage only','With a team behind them','Yes'],['Ties AI to business goals','Months of work','Yes','Yes'],['Finds the step that’s stuck','No','Case by case','For every team'],['Helps people inside their AI tools','No','No','Yes'],['Coaching and Champions','No','Has to build it','From Mindstone'],['Set up','By your team','After the hire','With Mindstone']].map(([a,b,c,d],i)=>`<div class="R hide" style="transition-delay:${i*.1}s">${a}</div><div class="n R hide" style="transition-delay:${i*.1}s">${b}</div><div class="n R hide" style="transition-delay:${i*.1}s">${c}</div><div class="y R hide" style="transition-delay:${i*.1+.05}s">${CK}${d}</div>`).join('')}</div></div>`;
const S5=()=>{const k=pk('trust'),h=C5.trust[dir][k];return `<section class="zs stone" style="background:#F7F7FA">${SEL('trust','Objections')}<div class="in">${k===0?T_FAQ(h):k===1?T_GRID(h):T_CMP(h)}</div></section>`};
const CLOSE=()=>`<section class="zs closer2">${SEL('close','Close')}<div class="in"><h2>${C5.close[dir][pk('close')]}</h2><p class="lds" style="margin-left:auto;margin-right:auto">Start a free trial. We’ll set it up with you.</p><div style="margin-top:30px"><span class="btn2">Register for a free trial</span></div></div></section>`;


/* ---------- motion ---------- */


/* ================= FEATURES (round 11): three features, one moment each ================= */
const F7O={m:['see','prove','act'],i:['see','act','prove'],c:['see','prove','act'],o:['see','prove','act']};
const F7C={
 m:{see:['See where AI is working','Track every team’s progress week by week, and catch a stall while there’s still time to fix it.'],
    prove:['Prove the return','Time saved, valued at your rates, next to what each AI tool costs.'],
    act:['Help people in their work','Tips appear inside the AI tools your teams already use. Coaches go where the numbers say they’re needed.']},
 i:{see:['Spot the stall early','See which teams are pulling ahead, which have stopped, and the step holding them back.'],
    act:['Help inside the work','The next step shows up in the AI tool people already have open. When a tip isn’t enough, a coach steps in.'],
    prove:['Back what works','See which tools and help paid off, so your next dollar goes there.']},
 c:{see:['Track every team','A current read on every department, without anyone pulling a report.'],
    prove:['Report the return','Value against spend for every tool and team, worked out so your CFO can check it.'],
    act:['Coach every employee','Advice inside each person’s AI tool, plus coaches and AI Champions sent where they’ll count most.']},
 o:{see:['See every team at once','One view of who is moving and who is stuck, ready to share with your CEO.'],
    prove:['Show what AI is worth','The return on every AI tool, ready for your next board update.'],
    act:['Get teams moving','Help reaches people inside their AI tools, and coaches go where they’re needed. You don’t have to chase anyone.']}};
const F7H={
 m:[['See what AI changed in every team.','The Engine reads activity from the AI tools your teams use and ties it to the goals each team already has.'],
    ['Business impact, team by team.','The Engine links AI activity to the results each team is working on, then helps the teams that are behind.'],
    ['From usage to impact.','See where AI is changing the work, put a value on it, and help the teams that are behind.']],
 i:[['It watches the work, then acts on it.','The Engine spots where AI change has stalled and sends help to the people involved, inside the AI tools they use.'],
    ['How the system drives AI change.','It finds the teams that are stuck, helps them inside their work and tracks what that help returns.'],
    ['Where the return comes from.','The Engine finds where AI change has stalled, helps people past it inside their work and shows what each step returns.']],
 c:[['Everything a Chief AI Officer does, every week.','Track every team, report the return and get help to the people who need it.'],
    ['What’s in the box.','The three jobs a Chief AI Officer spends the week on, handled by the Engine.'],
    ['The work of the role, running every week.','Tracking, reporting and coaching, the way a Chief AI Officer would do them.']],
 o:[['Everything your next AI update needs.','Where each team stands, what AI has returned and the help already on its way.'],
    ['Know what each team needs.','See who is stuck and what will help, then send that help from the same place.'],
    ['The evidence, kept current.','Progress for every team, the return on every tool and help sent where the numbers point.']]};

const LN=(v,c)=>{const P=v.map((y,i)=>[i/(v.length-1)*116+2,26-y*22]);return `<svg class="f7-ln" viewBox="0 0 120 30" preserveAspectRatio="none"><path pathLength="1" d="${smooth(P)}" stroke="${c}"/></svg>`};
const V7={
 see:()=>`<div class="f7-ui f7-see"><div class="f7-lb">Teams · last 12 weeks</div>
  ${[['cs','Customer Success',[.05,.12,.2,.3,.38,.5,.58,.66,.74,.82,.9,.96],'#10B981',0],['eng','Engineering',[.05,.08,.15,.22,.3,.36,.45,.55,.62,.7,.76,.84],'#6366F1',0],['rep','Sales',[.04,.06,.1,.14,.2,.28,.33,.4,.46,.52,.6,.66],'#6366F1',0],['fin','Finance',[.04,.1,.18,.26,.3,.31,.31,.31,.31,.31,.31,.31],'#E11D48',1]]
  .map(([p,t,v,c,s],i)=>`<div class="f7-tr ${s?'st':''}" style="--i:${i}">${av(p)}<b>${t}</b>${LN(v,c)}${s?'<span class="f7-tag">Stalled</span>':''}</div>`).join('')}</div>`,
 prove:()=>`<div class="f7-ui f7-pr"><div class="f7-lb">Return on AI spend</div><div class="f7-big"><b class="cu" data-to="4.3">4.3</b><span>×</span></div>
  <div class="f7-bar"><span>Value</span><i style="--w:1"></i><b>$412k</b></div><div class="f7-bar c"><span>Spend</span><i style="--w:.233"></i><b>$96k</b></div></div>`,
 act:()=>`<div class="f7-act"><div class="f7-ui f7-q">${av('fin')}<span class="typ" data-t="Match these bank lines to the ledger"></span><i class="f7-car"></i></div>
  <div class="f7-ui f7-sg"><span class="m">M</span><p>Priya’s reconciliation skill does this in one step.</p><span class="f7-go">Run it</span></div>
  <div class="f7-lnk"></div><div class="f7-ui f7-pp">${av('coach')}<p><b>Nina, coach</b>Booked with Finance · Thu</p></div></div>`};
const F7CV=(f)=>`<div class="f7-cv f7-${f}c">${V7[f]()}</div>`;

/* ================= FEATURES (round 14): product-true visuals, positioning copy ================= */
const I9={
 users:'<svg viewBox="0 0 16 16"><circle cx="6" cy="5.5" r="2.5"/><path d="M1.5 14c0-2.6 2-4.2 4.5-4.2s4.5 1.6 4.5 4.2"/><path d="M10.8 3.3a2.3 2.3 0 010 4.4M12.2 9.9c1.4.5 2.3 1.9 2.3 4.1"/></svg>',
 clock:'<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6"/><path d="M8 4.8V8l2.2 1.4"/></svg>',
 star:'<svg viewBox="0 0 16 16"><path d="M8 1.8l1.9 3.9 4.3.6-3.1 3 .7 4.3L8 11.6l-3.8 2 .7-4.3-3.1-3 4.3-.6z"/></svg>',
 flow:'<svg viewBox="0 0 16 16"><rect x="1.8" y="2.2" width="5" height="4" rx="1.2"/><rect x="9.2" y="9.8" width="5" height="4" rx="1.2"/><path d="M4.3 6.2v2.6c0 .9.7 1.6 1.6 1.6h3.3"/></svg>',
 bolt:'<svg viewBox="0 0 16 16"><path d="M9 1.8L3.6 9h4l-.8 5.2L12.4 7h-4z"/></svg>',
 shield:'<svg viewBox="0 0 16 16"><path d="M8 1.8l5 1.9v4c0 3.2-2.1 5.4-5 6.5-2.9-1.1-5-3.3-5-6.5v-4z"/><path d="M5.8 8l1.6 1.6 2.9-3"/></svg>',
 cap:'<svg viewBox="0 0 16 16"><path d="M1.5 6.2L8 3l6.5 3.2L8 9.4z"/><path d="M4.2 7.6v3c1 1 2.4 1.5 3.8 1.5s2.8-.5 3.8-1.5v-3"/></svg>',
 flag:'<svg viewBox="0 0 16 16"><path d="M3.5 14V2.5M3.5 3h8l-1.8 2.8L11.5 8.6h-8"/></svg>',
 plug:'<svg viewBox="0 0 16 16"><path d="M6 1.8v3M10 1.8v3M4.2 4.8h7.6v2.4a3.8 3.8 0 01-7.6 0zM8 11v3.2"/></svg>',
 card:'<svg viewBox="0 0 16 16"><rect x="1.8" y="3.5" width="12.4" height="9" rx="1.6"/><circle cx="8" cy="8" r="1.7"/></svg>',
 target:'<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6"/><circle cx="8" cy="8" r="2.6"/></svg>',
 arr:'<svg viewBox="0 0 16 16"><path d="M3 8h9.5M8.5 4l4 4-4 4"/></svg>',
 chk:'<svg viewBox="0 0 16 16"><path d="M3.2 8.4l3 3 6.6-6.8"/></svg>',
 dl:'<svg viewBox="0 0 16 16"><rect x="1.8" y="3.5" width="12.4" height="9" rx="1.6"/><circle cx="8" cy="8" r="1.7"/></svg>',
 copy:'<svg viewBox="0 0 16 16"><rect x="5" y="5" width="8.5" height="8.5" rx="1.6"/><path d="M11 5V3.6c0-.6-.5-1.1-1.1-1.1H3.6c-.6 0-1.1.5-1.1 1.1v6.3c0 .6.5 1.1 1.1 1.1H5"/></svg>'};
const T9=(k,c='')=>`<span class="f9-tile ${c}">${I9[k]}</span>`;
const H9=(e,t,s)=>`<div class="f9-hd">${e?`<small>${e}</small>`:''}<b>${t}</b>${s?`<p>${s}</p>`:''}</div>`;
const BT9=(a,b,c='')=>`<span class="f9-bt ${c}"><em class="s0">${a} ${I9.arr}</em><em class="s1">${I9.chk} ${b}</em></span>`;
const MK9='<b class="f9-mk">//m</b>';
const ST9=['Not using AI','Getting started','Apply','Business value'];
const V8={
 /* Impact Dashboard · Journey progress */
 depth:()=>`<div class="f9-k f9-dp">${H9('Journey progress','How your people are progressing')}
  <div class="f9-lg"><span><i class="s"></i>Similar size companies</span><span><i></i>Tarrowline</span></div>
  <div class="f9-cols">${ST9.map((s,i)=>{const a=[.34,.40,.20,.06][i],b=[.10,.28,.42,.20][i];return `<div style="--i:${i}"><div class="f9-pr"><i class="s" style="--h:${a}"></i><i style="--h:${b}"></i></div><span>${s}</span></div>`}).join('')}</div></div>`,
 /* Compare and learn · workflows */
 changed:()=>`<div class="f9-k f9-ch">${H9('','Work now running with AI','Finance · workflows reused across the team')}
  ${[['Month-end reconciliation',67,9],['Invoice matching',41,6],['Supplier query replies',23,4]].map(([t,r,p],i)=>`<div class="f9-row" style="--i:${i}">${T9('flow')}<div><b>${t}</b><small>Finance · <span class="cu" data-d="0" data-to="${r}">${r}</span> runs · ${p} people</small></div></div>`).join('')}
  <div class="f9-cmp"><small>Workflows delegated / person</small><div><span>Finance</span><i><em style="--w:.86"></em></i><b>11.4</b></div><div><span>Company</span><i class="g"><em style="--w:.8"></em></i><b>9.2</b></div></div></div>`,
 /* Overview · value estimate vs AI cost */
 worth:()=>`<div class="f9-k f9-vl"><div class="f9-th">${T9('star')}<span>Value estimate vs AI cost</span></div>
  <div class="f9-big">$412k–<br>$690k</div><p class="f9-mut">capacity created vs spend</p>
  <div class="f9-vc"><span>Value</span><i><em style="--w:1"></em></i><b>$412k–$690k</b></div><div class="f9-vc"><span>Cost</span><i class="g"><em style="--w:.16"></em></i><b>$96,400</b></div></div>`,
 /* Overview · wins, a business number the customer owns */
 goal:()=>`<div class="f9-wins"><div class="f9-k f9-win" style="--i:0"><small class="f9-tag">${I9.shield} Finance</small><b>Month-end close down from <u>7</u> to <u>3</u> days</b><p>Linked to the reconciliation workflow 9 people now use. Tarrowline owns the close measure.</p></div>
  <div class="f9-k f9-win" style="--i:1"><small class="f9-tag">${I9.bolt} Sales</small><b>Demos per rep moved from <u>3</u> to <u>5</u> a day</b><p>Demo prep reused by 11 people.</p></div></div>`,
 /* Overview · trend */
 trend:()=>`<div class="f9-k f9-tr">${H9('Follow-up','Month-end close, Finance','Share of steps done with AI’s help or by AI')}
  <div class="f9-plot"><svg viewBox="0 0 300 120" preserveAspectRatio="none"><path class="ar" d="M0 104 C40 98 70 92 100 82 S150 78 170 80 S200 50 230 34 S275 18 300 12 L300 120 L0 120Z"/><path class="ln" pathLength="1" d="M0 104 C40 98 70 92 100 82 S150 78 170 80 S200 50 230 34 S275 18 300 12"/></svg>
  <span class="f9-pin" style="left:57%;top:64%">Workflow clinic</span><i class="f9-dot" style="left:57%;top:66.5%"></i></div>
  <div class="f9-ax">${['Jan','Feb','Mar','Apr','May','Jun'].map(m=>`<span>${m}</span>`).join('')}</div>
  <div class="f9-ft"><div><small>Steps with AI now</small><b>70%</b></div><div><small>Since the clinic</small><b>+34 points</b></div></div></div>`,
 /* Overview · next steps */
 moves:()=>`<div class="f9-k f9-ns">${H9('Next steps','What to do now','Three actions from this week’s data')}
  <div class="f9-a" style="--i:0">${T9('plug')}<div><b>Run a Finance workflow clinic</b><p>Only 6 of 14 Finance members were active in the past 7 days.</p><small>${I9.users} Finance · Priya Shah</small>${BT9('Open action','Clinic booked')}</div></div>
  <div class="f9-a sm" style="--i:1">${T9('star')}<div><b>Capture the Sales call-prep story</b></div></div>
  <div class="f9-a sm" style="--i:2">${T9('shield')}<div><b>Review licence use in Engineering</b></div></div></div>`,
 /* Rebel in the AI tool people already use */
 assist:()=>`<div class="f9-as"><div class="f9-win2"><div class="f9-bar"><i></i><i></i><i></i><span>Your AI assistant</span></div>
  <div class="f9-msg"><span class="who">You</span><span class="typ" data-t="Summarize this contract for the client"></span></div>
  <div class="f9-cmpz"><span class="t0">Summarize this contract for the client</span><span class="t1">Summarize this contract in 5 bullets for the client’s CFO…</span>${MK9}</div></div>
  <div class="f9-k f9-rb"><div class="f9-rh">${MK9}<span>Mindstone</span><em>Suggestion</em></div><div class="f9-imp"><small>Improved prompt</small>Summarize this contract in 5 bullets for the client’s CFO…</div>
  <div class="f9-bts"><span class="c">${I9.copy} Copy</span><span class="r">Replace prompt</span></div></div></div>`,
 /* Champion view · check-ins, plus coach office hours */
 people:()=>`<div class="f9-pp"><div class="f9-k f9-ci" style="--i:0"><span class="f9-vw">${I9.users} Your AI Champion’s view</span>
  <div class="f9-a">${T9('clock')}<div><b>Check in with Marta Silva</b><p>Not active in 34 days. Worth a check-in.</p><small>${I9.users} Finance analyst · Getting started</small>${BT9('Send a nudge','Nudge sent')}</div></div></div>
  <div class="f9-k f9-ci" style="--i:1"><div class="f9-a">${T9('cap')}<div><b>Practice office hours</b><p>Bring one real task and work through it with a Mindstone coach.</p></div></div></div></div>`,
 /* Objectives */
 goals:()=>`<div class="f9-k f9-gs">${H9('Objectives','AI goals by team')}
  ${[['Finance','Close the books in 3 days',.62,'On track',''],['Sales','Halve call prep time',.8,'On track',''],['Support','Reply within 4 hours',.3,'Needs support','w']].map(([t,g,w,s,c],i)=>`<div class="f9-g" style="--i:${i}">${T9('target')}<div><div class="r"><small>${t}</small><em class="f9-pill ${c}">${s}</em></div><b>${g}</b><i><em style="--w:${w}"></em></i></div></div>`).join('')}</div>`,
 /* Usage & cost · licences */
 tools:()=>`<div class="f9-k f9-tl">${H9('','AI licences in use','Active in the past 30 days')}
  ${[['Claude',120,112],['ChatGPT',80,71],['Copilot',150,61]].map(([t,s,a],i)=>`<div class="f9-t" style="--i:${i}"><b>${t}</b><i><em style="--w:${(a/s).toFixed(2)}"></em></i><span>${a} of ${s}</span></div>`).join('')}
  <div class="f9-al">${T9('card','w')}<div><b>89 Copilot licences need activation</b><small>$2,670 a month unused</small></div></div></div>`,
 /* Champion candidates */
 champs:()=>`<div class="f9-k f9-cc">${H9('AI Champions','Champion candidates','Found from how people already use AI')}
  ${[['Ana Reyes','Customer Success · 14 skills shared',1],['Dev Patel','Operations · 9 skills shared',0],['Lena Hart','Legal · 6 skills shared',0]].map(([n,m,b],i)=>`<div class="f9-p" style="--i:${i}">${T9('users')}<div><b>${n}</b><small>${m}</small></div>${b?BT9('Invite','Invited','sm'):'<span class="f9-bt sm o"><em>Invite</em></span>'}</div>`).join('')}
  <div class="f9-cft"><span>Teams with an AI Champion</span><b>6 of 8</b></div></div>`,
 /* Overview header + stat cards + export */
 update:()=>`<div class="f9-k f9-up"><div class="f9-uh"><div><small>Companies › Tarrowline</small><b>Tarrowline</b></div><span class="f9-ex"><em class="s0">${I9.dl} Export report</em><em class="s1">${I9.chk} Report ready</em></span></div>
  <div class="f9-st">${[['users','Active this week','69%','412 of 600 people used AI'],['clock','Days gained / person','27','each year, across 600 people']].map(([ic,l,v,s],i)=>`<div style="--i:${i}"><div class="f9-th">${T9(ic)}<span>${l}</span></div><b>${v}</b><small>${s}</small></div>`).join('')}</div>
  <div class="f9-vc"><span>Value</span><i><em style="--w:1"></em></i><b>$412k–$690k</b></div><div class="f9-vc"><span>Cost</span><i class="g"><em style="--w:.16"></em></i><b>$96,400</b></div></div>`,
 /* Wins feed */
 wins:()=>`<div class="f9-k f9-wf">${H9('','Wins: stories behind the numbers')}
  <div class="f9-w" style="--i:0"><small class="f9-tag">${I9.users} Customer Success</small><b>Refund replies now take minutes</b><p>Ana’s reply skill is used by 7 of 9 people on her team.</p></div>
  <div class="f9-w" style="--i:1"><small class="f9-tag">${I9.shield} Legal</small><b>NDA turnaround down to same-day</b></div>
  <div class="f9-note">${I9.chk} Stories are shared after 3 days unless the author keeps them private.</div></div>`,
/* Compare and learn · borrow from other teams */
 gap:()=>`<div class="f9-k f9-ch">${H9('','Shared practices to use next','Finance hasn’t picked these up yet')}
  ${[['Invoice matching','Operations',52,8],['Contract summaries','Legal',61,10],['Weekly variance notes','Sales',45,12]].map(([t,d,r,p],i)=>`<div class="f9-row ar" style="--i:${i}">${T9('flow')}<div><b>${t}</b><small>${d} · ${r} runs · ${p} people</small></div><span class="f9-go">${I9.arr}</span></div>`).join('')}
  <div class="f9-sg">${I9.bolt}<span><b>What this suggests:</b> Start with invoice matching. It’s closest to Finance’s day-to-day work.</span></div></div>`,
 /* Compare and learn · active reach */
 teams:()=>`<div class="f9-k f9-rc">${H9('','Active reach across teams','People active with AI in the past 7 days')}
  ${[['Marketing',.42],['Legal',.5],['Finance',.43,1],['Sales',.58],['Engineering',.67],['Support',.75],['HR',.92]].map(([t,w,h],i)=>`<div class="f9-r ${h?'h':''}" style="--i:${i}"><span>${t}</span><i><em style="--w:${w}"></em></i><b>${Math.round(w*100)}%</b></div>`).join('')}
  <div class="f9-sg">${I9.bolt}<span><b>What this suggests:</b> Finance is 17 points below the company average. Start with a check-in list.</span></div></div>`};

/* round 17 visuals */
V8.depth=()=>`<div class="f9-k f9-qu">${H9('Depth of use','How Finance uses AI','14 people, past 30 days')}
  ${[['Like a search engine','Quick questions, one at a time',8,.57],['As a thought partner','Drafting and thinking work through',4,.29],['Handing it whole tasks','AI runs steps on its own',2,.14]].map(([t,s,n,w],i)=>`<div class="f9-q ${i===2?'qt':''}" style="--i:${i}"><div class="r"><b>${t}</b><span>${n} people</span></div><small>${s}</small><i><em style="--w:${w}"></em></i></div>`).join('')}
  <div class="f9-sg">${I9.bolt}<span><b>Why it matters:</b> month-end close needs whole tasks handed to AI. Only 2 people work that way.</span></div></div>`;
V8.split=()=>`<div class="f9-k f9-sp">${H9('Changed work','How Finance work gets done','Share of steps in each workflow')}
  <div class="f9-sl"><span><i class="h"></i>People only</span><span><i class="a"></i>With AI’s help</span><span><i class="o"></i>AI on its own</span></div>
  ${[['Month-end close',[.3,.45,.25],[.9,.1,0]],['Invoice matching',[.15,.35,.5],[.85,.15,0]],['Supplier queries',[.7,.3,0],[.95,.05,0]]].map(([t,[h,a,o],[h0,a0,o0]],i)=>`<div class="f9-w2" style="--i:${i}"><b>${t}</b><div class="bar" style="--h0:${h0};--a0:${a0};--o0:${o0};--h:${h};--a:${a};--o:${o}"><em class="h"></em><em class="a"></em><em class="o"></em></div></div>`).join('')}
  <div class="f9-ft"><div><small>Steps done by people only</small><b>88% → 38%</b></div><div><small>Since</small><b>March</b></div></div></div>`;
V8.worth=()=>`<div class="f9-k f9-cs">${H9('Return','Cost to run month-end close','Per month, people’s time plus AI')}
  ${[['Before','$41,200','',1,0],['Now','$24,600','$1,100 AI',.57,.03]].map(([t,v,ai,w,x],i)=>`<div class="f9-c b${i}" style="--i:${i}"><div class="r"><span>${t}</span><b>${v}</b></div><i><em style="--w:${w}"></em>${x?`<em class="ai" style="--w:${x}"></em>`:''}</i>${ai?`<small>includes ${ai}</small>`:''}</div>`).join('')}
  <div class="f9-rt"><small>Return on AI for this workflow</small><b>$16,600 a month</b></div><div class="mg-ret2 f9"><span>Days to close <b>7.0 → 3.4</b></span><span>Hours back <b>46 a week</b></span></div></div>`;
V8.goal=()=>`<div class="f9-k f9-gp">${H9('Business outcomes','Finance goal: close the books in 3 days')}
  <div class="f9-num"><b class="cu" data-from="7.0" data-to="3.4">3.4</b><span>days to close</span><em>was 7.0</em></div>
  <div class="f9-plot sm"><svg viewBox="0 0 300 120" preserveAspectRatio="none"><path class="ln" pathLength="1" d="M0 20 C40 20 70 24 100 26 S150 50 180 70 S240 88 300 92"/></svg><span class="f9-gl" style="top:84%">Goal · 3 days</span></div>
  <div class="f9-lk">${T9('flow')}<div><b>Linked work</b><small>Month-end close · 25% now run by AI on its own</small></div></div></div>`;
V8.teams=()=>`<div class="f9-k f9-rc">${H9('','How well each team uses AI','People handing AI whole tasks, past 30 days')}
  ${[['Marketing',.42],['Legal',.5],['Finance',.14,1],['Sales',.58],['Engineering',.67],['Support',.55],['HR',.46]].map(([t,w,h],i)=>`<div class="f9-r ${h?'h':''}" style="--i:${i}"><span>${t}</span><i><em style="--w:${w}"></em></i><b>${Math.round(w*100)}%</b></div>`).join('')}
  <div class="f9-sg">${I9.bolt}<span><b>What this suggests:</b> Finance mostly uses AI like a search engine. Its close work needs more.</span></div></div>`;
V8.blockers=()=>`<div class="f9-k f9-bk">${H9('Blockers','What’s holding Finance back','From how 14 people use AI this month')}
  ${[['Use it only for quick searches',8,'s','Mindstone helps in the tool'],['Not sure where AI fits their work',5,'s','Mindstone helps in the tool'],['Don’t trust what it produces',4,'p','Needs a leader'],['Worried about getting it wrong',3,'p','Needs a leader']].map(([t,n,c,w],i)=>`<div class="f9-b" style="--i:${i}"><div><b>${t}</b><em class="f9-who ${c}">${w}</em></div><span>${n}</span></div>`).join('')}</div>`;
V8.moves=()=>`<div class="f9-k f9-ns">${H9('Next steps','What to do now','From this week’s signals')}
  <div class="f9-a" style="--i:0">${T9('bolt')}<div><em class="f9-who s">Mindstone does this</em><b>Show Finance the reconciliation skill in their AI tools</b><p>12 of 14 people still match bank lines by hand.</p>${BT9('Approve','Rolling out')}</div></div>
  <div class="f9-a" style="--i:1">${T9('users')}<div><em class="f9-who p">Needs a leader</em><b>Talk to Procurement about checking AI work</b><p>Buyers redo 36% of AI quote checks that were right. It’s a trust gap.</p></div></div></div>`;
V8.assist=()=>`<div class="f9-as"><div class="f9-win2"><div class="f9-bar"><i></i><i></i><i></i><span>Your AI assistant</span></div>
  <div class="f9-msg"><span class="who">You</span><span class="typ" data-t="Match these bank lines to the ledger"></span></div>
  <div class="f9-cmpz"><span class="t0">Match these bank lines to the ledger</span><span class="t1">Running Bank reconciliation skill…</span>${MK9}</div></div>
  <div class="f9-k f9-rb"><div class="f9-rh">${MK9}<span>Mindstone</span><em>Built for you</em></div><div class="f9-imp"><small>Bank reconciliation</small>You’ve done this by hand for 4 weeks. I built you a skill for it.</div>
  <div class="f9-bts"><span class="c">Run once</span><span class="r">Schedule weekly</span></div></div></div>`;
V8.nudge=()=>V8.assist();
V8.interv=()=>`<div class="f9-k f9-ns">${H9('Interventions','Where a person should step in')}
  <div class="f9-a" style="--i:0">${T9('users')}<div><em class="f9-who p">Needs a leader</em><b>Talk to Procurement about checking AI work</b><p>Buyers redo 36% of AI quote checks that were right. It’s a trust gap.</p></div></div>
  <div class="f9-a" style="--i:1">${T9('plug')}<div><em class="f9-who p">For your AI Champion</em><b>Run a reconciliation clinic for Finance</b><p>Nudges haven’t moved 5 people in three weeks.</p></div></div></div>`;
V8.learn=()=>`<div class="f9-k f9-ls">${H9('Tips in the flow of work','A better way, at the right moment','Shown in Claude while the work is open')}
  <div class="f9-tip"><div class="f9-tu"><span class="who">You</span>Make this summary shorter. No, shorter. Use bullets.</div><div class="f9-tm"><div class="f9-rh">${MK9}<span>Mindstone</span><em>Tip</em></div><p>You’ve rewritten this 4 times. Paste an example of the format you want, and you’ll get it first time.</p>${BT9('Add an example','Not now')}</div></div></div>`;
V8.usage=()=>`<div class="f9-k f9-us">${H9('Usage','Who uses AI, and where','Last 30 days · 1,600 people')}
  ${[['Claude',612,'#D97757'],['ChatGPT',488,'#10A37F'],['Copilot',391,'#2563EB'],['Rebel',96,'#8B5CF6']].map(([t,n,c],i)=>`<div class="f9-ur" style="--i:${i}"><span class="d" style="background:${c}"></span><b>${t}</b><i><em style="width:${Math.round(n/6.2)}%;background:${c}"></em></i><span class="n">${n}</span></div>`).join('')}
  <div class="f9-uf"><span>Active this week</span><b>69%</b></div></div>`;
const FL={usage:`<span class="f9-fl f9-fl-a"><i class="up"></i>+8% active this week</span>`,
 depth:`<span class="f9-fl f9-fl-b">${av('priya')}<span><b>Priya Shah</b>Hands AI whole tasks</span></span>`,
 worth:`<span class="f9-fl f9-fl-c"><small>Cost of this workflow</small><b>−40%</b></span>`,
 nudge:`<span class="f9-fl f9-fl-d"><svg viewBox="0 0 22 22" width="22" height="22"><path d="M3 2l15 8-6.5 1.5L8.5 18z" fill="#111827" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg><em>Felix</em></span>`};
const F8={
 m:[{h:'The intelligent way to prove and scale AI ROI',l:'Track adoption, fluency, impact, and intervene in the flow of work.',g:1,f:[['usage','Usage','See who uses AI, which tools, and how often, across every team.'],['depth','Fluency','Know who hands AI whole tasks and who still uses it like a search engine.'],['worth','Impact','Put a dollar figure on changed work, and link it to the goals you track.'],['nudge','Intervene in the flow of work','Nudges and short lessons reach people inside the AI tools they already use.']]},{h:'The intelligent way to prove and scale AI ROI',l:'Track adoption, fluency, impact, and intervene in the flow of work.',g:1,f:[['usage','Usage','See who uses AI, which tools, and how often, across every team.'],['depth','Fluency','Know who hands AI whole tasks and who still uses it like a search engine.'],['worth','Impact','Put a dollar figure on changed work, and link it to the goals you track.'],['nudge','Intervene in the flow of work','Nudges and short lessons reach people inside the AI tools they already use.']]},{h:'The intelligent way to prove and scale AI ROI',l:'Track adoption, fluency, impact, and intervene in the flow of work.',g:1,f:[['usage','Usage','See who uses AI, which tools, and how often, across every team.'],['depth','Fluency','Know who hands AI whole tasks and who still uses it like a search engine.'],['worth','Impact','Put a dollar figure on changed work, and link it to the goals you track.'],['nudge','Intervene in the flow of work','Nudges and short lessons reach people inside the AI tools they already use.']]}],
 i:[{h:'Get every team past the AI plateau.',l:'',f:[['nudge','Nudge people at the right moment','When someone does a task the slow way, a short prompt in their AI tool points to a better one, like a skill a colleague already built.'],['interv','Step in where a nudge isn’t enough','When a team is stuck on trust or purpose, the Engine recommends an intervention, like a workflow clinic or a leader conversation, and who should run it.'],['learn','Teach the skill while the task is open','A two-minute lesson inside the AI tool, built around the work in front of them. People learn by doing it.']]},
    {h:'An AI coach in every tool, for every employee.',l:'',f:[['nudge','Nudges','Short prompts inside Claude, ChatGPT, Copilot or Rebel, sent when the Engine sees a better way to do the task.'],['interv','Interventions','Recommended actions for leaders and AI Champions, from a check-in to a workflow clinic, when a team needs more than a prompt.'],['learn','Learning in the flow of work','Short lessons inside the AI tool, tied to the task at hand, so new skills stick.']]},
    {h:'The right help for everyone driving AI change.',l:'',f:[['nudge','For employees: a nudge at the right moment','A better way to do the task, shown in the AI tool they already use.'],['interv','For leaders and AI Champions: where to step in','The interventions worth their time, with the team and the reason.'],['learn','For anyone new to AI: learning inside the task','A short lesson on the work they’re doing, right where they’re doing it.']]}],
 c:[{h:'Everything a Chief AI Officer does, without the hire.',l:'',f:[['nudge','Nudge every team, every day','No Chief AI Officer can sit beside every employee. The Engine can, with a short prompt in their AI tool when there’s a better way.'],['interv','Plan the interventions','The Engine picks where a clinic, a Champion or a leader conversation will move things most, and lines it up.'],['learn','Coach people inside the work','Short lessons appear in the AI tool, built around the task people are doing.']]},
    {h:'A running AI program from week one.',l:'',f:[['nudge','Nudges','Sent to employees inside the AI tools they already use, from the first week.'],['interv','Interventions','A weekly plan of where a person should step in, ranked by what will move most.'],['learn','Learning in the flow of work','Lessons inside the AI tool, so nobody waits for the next workshop.']]},
    {h:'What every leader needs from a Chief AI Officer.',l:'',f:[['nudge','For employees: a nudge when it helps','A better way to do the task, in the AI tool they use.'],['interv','For leaders: interventions worth their time','Where to step in, which team, and why.'],['learn','For every team: learning that fits the job','Short lessons built around the work each team actually does.']]}],
 o:[{h:'Help every team without being in every team.',l:'',f:[['nudge','Let nudges do the first pass','Most people just need a pointer. The Engine sends it in their AI tool, so you don’t have to chase.'],['interv','Know where you’re needed','When it takes a person, you get the intervention to run, the team and the reason.'],['learn','Get people learning without booking a session','Short lessons in the AI tool, built around the task they’re doing.']]},
    {h:'Three ways to move every team.',l:'',f:[['nudge','Nudges','Prompts inside the AI tool when there’s a better way to do the task, sent automatically.'],['interv','Interventions','A ranked list of where you or your AI Champions should step in, with the reason.'],['learn','Learning in the flow of work','Short lessons inside the AI tool, tied to the task people are doing.']]},
    {h:'Built for whoever owns AI at your company.',l:'',f:[['nudge','Nudges that do the chasing for you','Every employee gets a pointer in their AI tool when there’s a better way.'],['interv','Interventions you can act on this week','Where to step in, who should run it, and why.'],['learn','Learning that happens in the work','Short lessons in the AI tool, on the task in front of them.']]}]};
const F8CV=v=>`<div class="f7-cv f9-cv f9-v-${v}"><div class="f9-fr"><div class="f9-wb"><i></i><i></i><i></i><span>Mindstone</span></div>${V8[v]()}${FL[v]||''}</div></div>`;
const F8M=F=>`<div class="f7-mob" data-run="f7m"><div class="f7-trk">${F.map(([v,t,p],i)=>`<div class="f7-sl" data-i="${i}">${F8CV(v)}<h3>${t}</h3><p>${p}</p></div>`).join('')}</div><div class="f7-nav"><span class="f7-ct"><b>1</b> / ${F.length}</span><span class="f7-dt">${F.map((x,i)=>`<i data-i="${i}"></i>`).join('')}</span></div></div>`;

/* ===== round 27: Measurement grids, three approaches ===== */
const TL=[['Claude',612,'#D97757'],['ChatGPT',488,'#10A37F'],['Copilot',391,'#2563EB'],['Rebel',96,'#8B5CF6']];
const CUR=(n,c='#7C3AED')=>`<span class="mg-cur"><svg viewBox="0 0 22 22" width="20" height="20"><path d="M3 2l15 8-6.5 1.5L8.5 18z" fill="#111827" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg><em style="background:${c}">${n}</em></span>`;
/* B: collage */
V8.cUse=()=>`<div class="mg-col mg-cu">${TL.map(([t,n,c],i)=>`<span class="mg-chip p${i}"><i style="background:${c}"></i>${t}<b>${n}</b></span>`).join('')}
 <div class="mg-stat"><div class="xstk">${['priya','fin','mkt','rep','cs'].map(p=>av(p)).join('')}</div><b>1,104</b><span>people used AI this week</span></div><span class="mg-chip g p4">▲ 8% on last week</span></div>`;
V8.cFlu=()=>`<div class="mg-col mg-cf">${[['fin','Asks it quick questions','l0'],['mkt','Drafts and thinks with it','l1'],['priya','Hands it whole tasks','l2']].map(([p,t,c],i)=>`<div class="mg-lv ${c}" style="--i:${i}">${av(p)}<div><b>${PE[p][0]}</b><span>${t}</span></div></div>`).join('')}</div>`;
V8.cImp=()=>`<div class="mg-col mg-ci"><div class="mg-big"><small>Back each month</small><b>$16,600</b><em class="mg-sub">plus 46 hours a week</em><svg viewBox="0 0 200 50" preserveAspectRatio="none"><path d="M0 40 C40 38 60 36 90 28 S150 12 200 8 V50 H0Z" fill="#6366F1" fill-opacity=".08" stroke="none"/><path d="M0 40 C40 38 60 36 90 28 S150 12 200 8" fill="none" stroke="#6366F1" stroke-width="2.5" vector-effect="non-scaling-stroke"/></svg></div>
 <span class="mg-chip p5">For <b>$1,100</b> of AI spend</span><span class="mg-chip g p6">Close: 7.0 → 3.4 days</span></div>`;
V8.cNud=()=>`<div class="mg-col mg-cn"><div class="mg-chat"><div class="u">Match these bank lines to the ledger</div><div class="mg-nd"><div class="h">${MK9}<span>Mindstone</span></div><p>You’ve matched these by hand for 4 weeks. I built you a skill that does it in one step.</p><div class="bt"><span class="g">Run once</span><span>Schedule weekly</span></div></div></div>${CUR('Felix')}<div class="mg-row"><span class="mg-chip g p7">✓ 212 lines matched in 4 minutes</span><span class="mg-chip p8">Runs every Monday</span></div></div>`;
/* C: cropped app windows */
const WIN=(nav,body,cls='')=>`<div class="mg-win ${cls}"><div class="mg-wt"><i></i><i></i><i></i></div><div class="mg-wb">${nav?`<div class="mg-nav">${nav.map((n,i)=>`<span class="${i===0?'on':''}">${n}</span>`).join('')}</div>`:''}<div class="mg-main">${body}</div></div></div>`;
V8.aFlu=()=>WIN(null,`<div class="mg-h"><b>Finance · 14 people</b></div>${[['priya','Hands it whole tasks','m2'],['mkt','Drafts and thinks with it','m1'],['fin','Asks it quick questions','m0'],['cs','Asks it quick questions','m0']].map(([p,t,c])=>`<div class="mg-pr">${av(p)}<b>${PE[p][0]}</b><span class="pl ${c}">${t}</span></div>`).join('')}`);
V8.aImp=()=>WIN(null,`<div class="mg-h"><b>Month-end close</b><span>Cost per month</span></div><div class="mg-bb"><div><small>Before</small><i style="height:100%" class="o"></i><b>$41,200</b></div><div><small>Now</small><i style="height:60%"></i><b>$24,600</b></div></div><div class="mg-ret">$16,600 back each month · for $1,100 of AI spend</div>`);
V8.aNud=()=>WIN(null,`<div class="mg-h"><b>Claude</b></div><div class="mg-chat sm"><div class="u">Match these bank lines to the ledger</div><div class="mg-nd"><div class="h">${MK9}<span>Mindstone</span></div><p>You’ve matched these by hand for 4 weeks. I built you a skill that does it in one step.</p><div class="bt"><span class="g">Run once</span><span>Schedule weekly</span></div></div></div>`);

/* r28: adoption and fluency */
const SG5=[['Non-use','#E2E8F0'],['Search engine replacement','#C7D2FE'],['Thought partner','#A5B4FC'],['Teammate','#818CF8'],['Operating system','#6366F1']];
const TM5=[['Customer Success',100,[0,60,13,20,7],3.4],['Finance',93,[7,21,29,29,14],3.9],['Sales',88,[12,44,26,14,4],3.1],['Marketing',72,[28,38,20,10,4],2.8],['Legal',41,[59,30,8,3,0],2.2]];
const OC5=[15,38,27,15,5];
const SBAR=(m,cls='')=>`<span class="ad-bar ${cls}">${m.map((w,j)=>w?`<i style="width:${w}%;background:${SG5[j][1]}">${w>=18?w+'%':''}</i>`:'').join('')}</span>`;
const SLEG=(n=5)=>`<div class="ad-lg">${SG5.slice(0,n).map(([t,c])=>`<span><i style="background:${c}"></i>${t}</span>`).join('')}</div>`;
const WKS=[[30,42,18,8,2],[26,42,20,10,2],[22,40,22,12,4],[18,38,24,14,6],[14,34,26,18,8],[12,30,28,20,10],[8,26,28,24,14],[7,21,29,29,14]];
const WCOL=()=>`<div class="ad-wk">${WKS.map((m,i)=>`<div style="--i:${i}">${[...m].reverse().map((w,j)=>`<i style="height:${w}%;background:${SG5[4-j][1]}"></i>`).join('')}<small>W${i+1}</small></div>`).join('')}</div>`;
V8.adopt=()=>`<div class="f9-k ad-k">${H9('','How each team uses AI','Last 28 days · one stage per person')}
 <div class="ad-tb"><div class="hd"><span>Team</span><span>Active</span><span>How they use it</span><span>Confidence</span></div>
 ${TM5.map(([t,a,m,c],i)=>`<div class="rw${i===0?' hl':''}" style="--i:${i}"><b>${t}</b><span class="ad-ac">${a}%</span>${SBAR(m)}<span class="ad-cf">${c.toFixed(1)}<em>/5</em></span></div>`).join('')}
 <div class="rw ocx"><b>Other companies</b><span class="ad-ac">81%</span>${SBAR(OC5,'dash')}<span class="ad-cf">3.2<em>/5</em></span></div></div>
 ${SLEG()}<div class="ad-note"><b>Customer Success:</b> everyone is active, but 60% still use AI like a search engine.</div></div>`;
V8.stick=()=>`<div class="f9-k ad-k">${H9('','Finance, week by week','14 people · last 8 weeks')}${WCOL()}
 <div class="ad-st">${[['Active every week','12 of 14'],['Skills reused','38','▲ 11'],['Automations running weekly','9','▲ 3'],['Prompt quality','3.8','▲ 0.6']].map(([t,v,d])=>`<div><span>${t}</span><b>${v}${d?`<em>${d}</em>`:''}</b></div>`).join('')}</div></div>`;
V8.cAdopt=()=>`<div class="mg-col mg-ca"><div class="ad-mini"><small>Other teams</small>${TM5.slice(1,4).map(([t,a,m])=>`<div><b>${t}</b>${SBAR(m)}</div>`).join('')}</div><div class="ad-cc"><small>Customer Success · 15 people</small>
 <div class="ad-vs"><div class="mu"><span>Active</span><b>100%</b></div><div><span>Using AI as a teammate or more</span><b>27%</b></div></div>${SBAR(TM5[0][2])}</div>
 <div class="ad-ins"><div class="ad-ins-h"><span class="ad-ins-i">!</span><b>Insight</b><em>Customer Success</em></div><p>Everyone is active, but <b>9 of 15</b> only use AI to look things up.</p><div class="ad-ins-r"><span>Recommended</span><p>Share the ticket-summary skill with those 9 people.</p><div class="ad-ins-b"><i>Send nudge</i><i class="g">Dismiss</i></div></div></div>
 <span class="mg-chip q2">Confidence <b>3.4 / 5</b></span><span class="mg-chip dsh q3">Other companies <b>20%</b></span></div>`;
const SKN={l:[['Manual',16,'#CBD5E1'],['AI-assisted',8,'#A5B4FC']],r:[['Manual',6,'#CBD5E1'],['AI-assisted',9,'#A5B4FC'],['Agentic',6,'#6366F1'],['Autonomous',3,'#3730A3']],
 f:[[0,0,6],[0,1,6],[0,2,3],[0,3,1],[1,1,3],[1,2,3],[1,3,2]]};
const SANK=()=>{const u=6.6,g=9,x0=74,x1=200,w=10,H=SKN.r.reduce((s,n)=>s+n[1]*u,0)+g*(SKN.r.length-1);
 const lay=(ns,gap)=>{const t=ns.reduce((s,n)=>s+n[1]*u,0)+gap*(ns.length-1);let y=(H-t)/2;return ns.map(n=>{const o={y,h:n[1]*u};y+=o.h+gap;return o})};
 const L=lay(SKN.l,20),R=lay(SKN.r,g),lo=L.map(n=>n.y),ro=R.map(n=>n.y);
 const paths=SKN.f.map(([a,b,v])=>{const h=v*u,ya=lo[a],yb=ro[b];lo[a]+=h;ro[b]+=h;const m=(x0+w+x1)/2;
  return `<path d="M${x0+w},${ya} C${m},${ya} ${m},${yb} ${x1},${yb} L${x1},${yb+h} C${m},${yb+h} ${m},${ya+h} ${x0+w},${ya+h}Z" fill="${SKN.r[b][2]}"/>`}).join('');
 const nl=L.map((n,i)=>`<rect x="${x0}" y="${n.y}" width="${w}" height="${n.h}" rx="3" fill="${SKN.l[i][2]}"/><text x="${x0-7}" y="${n.y+n.h/2-1}" text-anchor="end">${SKN.l[i][0]}</text><text class="n" x="${x0-7}" y="${n.y+n.h/2+12}" text-anchor="end">${SKN.l[i][1]}</text>`).join('');
 const nr=R.map((n,i)=>`<rect x="${x1}" y="${n.y}" width="${w}" height="${n.h}" rx="3" fill="${SKN.r[i][2]}"/><text x="${x1+w+7}" y="${n.y+n.h/2+4}">${SKN.r[i][0]} <tspan class="n">${SKN.r[i][1]}</tspan></text>`).join('');
 return `<svg class="ad-sk" viewBox="0 -18 300 ${H+22}"><text class="hd" x="${x0+w/2}" y="-7" text-anchor="middle">8 weeks ago</text><text class="hd" x="${x1+w/2}" y="-7" text-anchor="middle">Now</text>${paths}${nl}${nr}</svg>`};
V8.cStick=()=>`<div class="mg-col mg-cs2"><div class="ad-cc sk"><small>Finance workflows · <b style="color:#15803D">18 of 24 now run with AI</b></small>${SANK()}</div>
 <span class="mg-chip q5">Skill reused <b>38×</b></span><span class="mg-chip q6">Bank reconciliation now autonomous</span></div>`;
V8.aTeams=()=>WIN(['Overview','Teams','Workflows','Nudges','Reports'],`<div class="mg-h"><b>Teams</b><span>Last 28 days</span></div><div class="ad-tb wide"><div class="hd"><span>Team</span><span>Active</span><span>How they use it</span><span>Confidence</span></div>
 ${TM5.map(([t,a,m,c],i)=>`<div class="rw${i===0?' hl':''}" style="--i:${i}"><b>${t}</b><span class="ad-ac">${a}%</span>${SBAR(m)}<span class="ad-cf">${c.toFixed(1)}<em>/5</em></span></div>`).join('')}
 <div class="rw ocx"><b>Other companies</b><span class="ad-ac">81%</span>${SBAR(OC5,'dash')}<span class="ad-cf">3.2<em>/5</em></span></div></div>${SLEG()}`,'wide');
V8.aStick=()=>WIN(null,`<div class="mg-h"><b>Finance · last 8 weeks</b></div>${WCOL()}<div class="ad-st c">${[['Active every week','12 of 14'],['Skills reused','38','▲ 11']].map(([t,v,d])=>`<div><span>${t}</span><b>${v}${d?`<em>${d}</em>`:''}</b></div>`).join('')}</div>`);

const BN=[['Technical','#0EA5E9','Copilot can’t open the ERP export','IT · 9 people blocked'],['Cultural','#F59E0B','Procurement doesn’t trust AI quote checks','Needs a leader'],['Personal','#A855F7','5 people in Finance haven’t moved in 3 weeks','For your AI Champion']];
V8.cInt=()=>`<div class="mg-col mg-ch">${BN.map(([k,c,t,w],i)=>`<div class="ad-bn b${i}"><em style="color:${c};background:${c}1A">${k}</em><b>${t}</b><span>${w}</span></div>`).join('')}<span class="mg-chip g q7">Clinic booked for Thursday</span></div>`;
V8.aInt=()=>WIN(null,`<div class="mg-h"><b>Where to step in</b></div>${BN.map(([k,c,t,w])=>`<div class="ad-in"><em style="color:${c};background:${c}1A">${k}</em><div><b>${t}</b><span>${w}</span></div></div>`).join('')}`);
const MG={a:[['adopt','Pinpoint where adoption is thriving, stalling, or falling flat.','Usage metrics only tell half the story. See how your teams actually use AI day-to-day, and uncover the friction, blockers, and wins.'],['stick','Chart the shift from manual to AI workflows.','Map the evolution of how work gets done to separate isolated experiments from real transformation.'],['nudge','Nudge smarter habits without slowing teams down.','Deliver real-time contextual guidance right inside the AI tools people already use, helping them learn without time away from work.'],['interv','Target human support and intervention with better signals.','Automatically surface high-stakes technical, cultural, and personal bottlenecks, so leaders and experts know when and how to step in.'],['worth','Ground AI ROI in outcomes that matter to your business.','Measure the real impact of transformed workflows across your specific operational outcomes, reclaimed capacity, and the true economics of tokens spent versus value created.']],
 b:[['cAdopt','Pinpoint where adoption is thriving, stalling, or falling flat.','Usage metrics only tell half the story. See how your teams actually use AI day-to-day, and uncover the friction, blockers, and wins.'],['cStick','Chart the shift from manual to AI workflows.','Map the evolution of how work gets done to separate isolated experiments from real transformation.'],['cNud','Nudge smarter habits without slowing teams down.','Deliver real-time contextual guidance right inside the AI tools people already use, helping them learn without time away from work.'],['cInt','Target human support and intervention with better signals.','Automatically surface high-stakes technical, cultural, and personal bottlenecks, so leaders and experts know when and how to step in.'],['cImp','Ground AI ROI in outcomes that matter to your business.','Measure the real impact of transformed workflows across your specific operational outcomes, reclaimed capacity, and the true economics of tokens spent versus value created.']],
 c:[['aTeams','Pinpoint where adoption is thriving, stalling, or falling flat.','Usage metrics only tell half the story. See how your teams actually use AI day-to-day, and uncover the friction, blockers, and wins.'],['aStick','Chart the shift from manual to AI workflows.','Map the evolution of how work gets done to separate isolated experiments from real transformation.'],['aNud','Nudge smarter habits without slowing teams down.','Deliver real-time contextual guidance right inside the AI tools people already use, helping them learn without time away from work.'],['aInt','Target human support and intervention with better signals.','Automatically surface high-stakes technical, cultural, and personal bottlenecks, so leaders and experts know when and how to step in.'],['aImp','Ground AI ROI in outcomes that matter to your business.','Measure the real impact of transformed workflows across your specific operational outcomes, reclaimed capacity, and the true economics of tokens spent versus value created.']]};
const MFEAT=k=>{const {h,l}=F8.m[k],L='abc'[k],F=MG[L],M=F8M(F);
 const card=([v,t,p],i)=>`<div class="mg-c c${i+1}" data-run="f7"><div class="mg-v">${F8CV(v)}</div><div class="mg-t"><h3>${t}</h3><p>${p}</p></div></div>`;
 return `<section class="zs f7 mgs">${SEL('feat','Features')}<div class="in"><div class="ctr"><h2>${h}</h2>${LD(l)}</div>${M}<div class="mg mgg-${L} f7-dk">${F.map(card).join('')}</div></div></section>`};
/* ===== round 30: Intervention, Chief AI Officer, Owner feature grids ===== */
const XT=(t,c)=>`<em class="x-tag" style="color:${c};background:${c}1A">${t}</em>`;
const XB=(t,g)=>`<span class="x-btn${g?' g':''}">${t}</span>`;
const XC={
 iAdopt:()=>`<div class="x-chat"><div class="u">Match these bank lines to the ledger</div><div class="mg-nd"><div class="h">${MK9}<span>Mindstone</span></div><p>I built you a skill for this.</p><div class="bt"><span class="g">Run once</span><span>Schedule weekly</span></div></div>
  <div class="x-les"><small>${MK9}Tip</small><b>Add an example of the format you want.</b></div></div>`,
 iChamp:()=>`<div class="x-prob"><small>Your team</small><b>Excited, but no workflow has changed</b></div>
  <div class="x-ses"><div><small>Recommended play</small><b>Coaching session · 30 min</b></div>${XB('Add to Thursday')}</div>`,
 iRoi:()=>`<div class="x-rk">${[['Automate bank reconciliation','$16,600'],['Share the proposal skill','$9,200'],['Trust clinic for Procurement','$7,100']].map(([t,v],i)=>`<div class="r" style="--i:${i}"><em>${i+1}</em><div><b>${t}</b></div><strong>${v}<small>/mo</small></strong></div>`).join('')}</div>`,
 iHuman:()=>`${BN.map(([k,c,t,w])=>`<div class="ad-in"><em style="color:${c};background:${c}1A">${k}</em><div><b>${t}</b></div></div>`).join('')}<div class="x-brief"><div><small>Brief for Leo Grant</small><b>Run a trust clinic</b></div>${XB('Open')}</div>`,
 cEvery:()=>`<div class="x-feed">${[['Nudge','#7C3AED','212 people shown a faster way','All teams'],['Playbook','#0EA5E9','Marketing’s Champion got the next session','Marketing'],['Tip','#16A34A','48 people shown how to hand AI the whole task','Finance, Ops'],['Flag','#F59E0B','Procurement needs a leader conversation','Procurement']].map(([k,c,t,w],i)=>`<div class="f" style="--i:${i}">${XT(k,c)}<div><b>${t}</b><span>${w}</span></div></div>`).join('')}</div>`,
 cLead:()=>`<div class="x-lead">${SBAR([12,44,26,14,4])}<div class="x-li"><span class="ok">Working</span><b>Proposal skill, used by 14 people</b></div><div class="x-li"><span class="st">Stuck</span><b>Forecasts still built by hand</b></div><div class="x-li"><span class="nx">Next</span><b>Run a Learning Pod on forecasting</b></div></div>`,
 cLive:()=>`<div class="x-sig"><small>Spotted in the work</small><b>Procurement re-checks 36% of AI quote checks that were right</b>${XT('Trust gap','#F59E0B')}</div><div class="x-tl">${[['Mon','Spotted'],['Tue','Brief to Leo'],['Thu','Clinic booked']].map(([d,t],i)=>`<div class="${i<2?'on':''}"><i></i><small>${d}</small><b>${t}</b></div>`).join('')}</div>`,
 cKeep:()=>`<div class="x-path">${[['Finance',9],['Operations',8],['Procurement',6]].map(([t,n],i)=>`${i?'<i class="ar">→</i>':''}<div><b>${t}</b><span>${n} people</span></div>`).join('')}</div><div class="x-kp"><div><small>Used</small><b>214 times</b></div><div><small>People</small><b>23</b></div><div><small>In the library</small><b>Since March</b></div></div>`,
 oMeet:()=>`<div class="x-rep"><div><small>Teammate or more</small><b>41%</b><em>▲ 12 pts</em></div><div><small>Back each month</small><b>$38,300</b></div><div><small>Teams on track</small><b>4 of 6</b></div></div><div class="x-nx"><small>What comes next</small><b>Trust clinic for Procurement · Learning Pod for Legal</b></div><div class="x-act">${XB('Share')}${XB('Download',1)}</div>`,
 oNeeds:()=>`<div class="x-nd">${[['Finance','Most people just need the skill','Nudge','#7C3AED'],['Marketing','Excited, but no workflow has changed','Playbook','#0EA5E9'],['Procurement','Doesn’t trust AI’s checks','You','#F59E0B'],['Legal','Haven’t started','Tips','#16A34A']].map(([t,s,h,c],i)=>`<div class="r" style="--i:${i}"><div><b>${t}</b><span>${s}</span></div>${XT(h,c)}</div>`).join('')}</div>`,
 oChamp:()=>`<div class="x-ch">${[['mkt','Marketing','Running a coaching session on Thursday','ok'],['priya','Finance','Sharing the reconciliation skill with Ops','ok'],['rep','Sales','Manager says the team has no time','st']].map(([p,t,s,c])=>`<div class="r">${av(p)}<div><b>${PE[p][0]} · ${t}</b><span class="${c}">${s}</span></div></div>`).join('')}<div class="x-tip"><small>Suggested for Jordan</small><b>Agree one short trial with a clear stop point.</b></div></div>`,
 oPlan:()=>`<div class="x-pl">${[['Back a forecasting workflow in Sales','$9,200 a month',1],['Trust clinic for Procurement','Leo Grant to run',1],['Pause Lunch & Learn','Low turnout for 3 months',0]].map(([t,s,on])=>`<div class="r"><i class="${on?'on':''}">${on?'✓':''}</i><div><b>${t}</b><span>${s}</span></div></div>`).join('')}</div><div class="x-act">${XB('Approve plan')}${XB('Edit',1)}</div>`
};
const XW={iAdopt:['Claude',''],iChamp:['Champion support','Marketing'],iRoi:['Next actions','Ranked by value'],iHuman:['Where to step in',''],cEvery:['This week across Tarrowline','6 teams · 1,604 people'],cLead:['Sales · for Leo Grant','Your team, last 28 days'],cLive:['Procurement',''],cKeep:['Bank reconciliation skill','Built by Priya Shah, Finance'],oMeet:['AI program · November','Ready for your leadership team'],oNeeds:['What each team needs',''],oChamp:['Your AI Champions','4 Champions · this week'],oPlan:['Plan for December','Drafted from 6 weeks of work']};
const XCH={iAdopt:[['g','✓ 212 lines matched in 4 minutes'],['','Runs every Monday']],iChamp:[['g','3 workflows changed this month']],iRoi:[['','Goal: close the books in 3 days'],['g','$33,800 a month in reach']],iHuman:[['g','Brief ready'],['','Clinic booked for Thursday']],
 cEvery:[['','Running in 6 teams'],['g','No meeting needed']],cLead:[['','A view for every leader'],['g','▲ 9 pts this month']],cLive:[['','Found mid-quarter'],['g','Clinic booked']],cKeep:[['g','Shared with 2 more teams'],['','Stays when people move on']],
 oMeet:[['g','Shared with the leadership team'],['','Board pack ready']],oNeeds:[['','One view, every team'],['g','2 fixed this month']],oChamp:[['','A brief for every Champion'],['g','Help for the hard moments']],oPlan:[['','You decide'],['g','The Engine follows through']]};
Object.keys(XC).forEach(k=>{const [t,s]=XW[k];
 V8['xa_'+k]=()=>`<div class="f9-k x-k">${H9('',t,s)}${XC[k]()}</div>`;
 V8['xb_'+k]=()=>`<div class="mg-col x-col"><div class="ad-cc x-cc">${H9('',t,s)}${XC[k]()}</div>${(XCH[k]||[]).map(([c,x],i)=>`<span class="mg-chip ${c} xk${i+1}">${x}</span>`).join('')}</div>`;
 V8['xc_'+k]=()=>WIN(null,`<div class="mg-h"><b>${t}</b>${s?`<span>${s}</span>`:''}</div>${XC[k]()}`);});
V8.xc_wide=k=>WIN(k==='iAdopt'?null:['Overview','Teams','Next actions','Champions','Reports'],`<div class="mg-h"><b>${XW[k][0]}</b><span>${XW[k][1]}</span></div>${XC[k]()}`,'wide');
const IX={
 i:{h:'The fastest path from AI rollout to results.',l:'Built on what has worked at real companies, the Engine drives adoption, changes how work gets done, and gets you to ROI sooner.',f:[
  ['iAdopt','Drive adoption with real-time support.','Nudges and tips appear inside the AI tools people already use, right when they need them. People get better at AI as they work, with no time away from the job.'],
  ['iChamp','Equip AI Champions to redesign how work gets done.','Champions get proven playbooks, the next session to run, and support for the hard moments, like a team that’s excited about AI but hasn’t changed a single workflow.'],
  ['iRoi','Focus effort where ROI comes fastest.','Every recommended action is ranked by the value it unlocks against your goals, so teams start with the workflows that pay back first.'],
  ['iHuman','Step in faster, with the diagnosis done.','When a team needs a person, the Engine pinpoints what’s stuck, why, and who should step in, with a brief based on how other companies solved it.']]},
 c:{h:'Everything a Chief AI Officer does, without the hire.',l:'The Engine is built on what Mindstone’s transformation partners have learned supporting real companies. It works in every team, every day, and your whole leadership team can use it.',f:[
  ['cEvery','Cover every team from day one.','A new hire takes months to ramp up and can only focus on a few teams. The Engine works across all of them at once, nudging people, guiding AI Champions, and flagging where leaders should step in.'],
  ['cLead','Put AI leadership in every leader’s hands.','Each leader gets a view of how their team uses AI, what’s stuck, and what to do next, so progress never depends on one person.'],
  ['cLive','Catch problems early, not at the quarterly review.','The Engine spots issues in the work as they happen, like a team that doesn’t trust AI’s output, and lines up the fix.'],
  ['cKeep','Build AI know-how that stays with the company.','Skills, playbooks and what’s working are kept in one place and shared across teams. Nothing walks out the door when people move on.']]},
 o:{h:'Everything you need to lead AI change.',l:'You own the outcome. The Engine gives you the evidence, the priorities and the support for your AI Champions, so you can lead with confidence.',f:[
  ['oMeet','Show leadership what AI is delivering.','Report progress by team, the return so far and what comes next, in a view you can share as is.'],
  ['oNeeds','See what every team needs, without chasing.','Know where each team is stuck and the right fix for it, whether that’s a nudge, a Champion session or your time.'],
  ['oChamp','Back your AI Champions with proven playbooks.','Give every Champion a brief for their team and support for the hard moments, based on what has worked at real companies.'],
  ['oPlan','Decide where to invest next, with the data in hand.','The Engine drafts next month’s plan from what’s working. You choose what to back.']]}};
const XFEAT=k=>{const {h,l,f}=IX[dir],L='abc'[k];
 const F=f.map(([v,t,p],i)=>[(L==='c'&&i===0?'xcw_':'x'+L+'_')+v,t,p]);
 F.forEach(([v])=>{if(v.startsWith('xcw_')&&!V8[v]){const b=v.slice(4);V8[v]=()=>V8.xc_wide(b)}});
 const card=([v,t,p],i)=>`<div class="mg-c c${i+1}" data-run="f7"><div class="mg-v">${F8CV(v)}</div><div class="mg-t"><h3>${t}</h3><p>${p}</p></div></div>`;
 return `<section class="zs f7 mgs">${SEL('feat','Features')}<div class="in"><div class="ctr"><h2>${h}</h2>${LD(l)}</div>${F8M(F)}<div class="mg mgg-${L} mg4 f7-dk">${F.map(card).join('')}</div></div></section>`};

const FEAT=()=>{const k=pk('feat'),{h,l,f:F}=F8[dir][k];const hd=`<h2>${h}</h2>${LD(l)}`,M=F8M(F);

 if(dir==='m')return MFEAT(k);
 if(IX[dir])return XFEAT(k);
 if(k===0)return `<section class="zs f7">${SEL('feat','Features')}<div class="in"><div class="ctr">${hd}</div>${M}<div class="f7-3 f7-dk${F.length===4?' f7-4':''}">${F.map(([v,t,p])=>`<div class="f7-card" data-run="f7">${F8CV(v)}<h3>${t}</h3><p>${p}</p></div>`).join('')}</div></div></section>`;
 if(k===1)return `<section class="zs f7">${SEL('feat','Features')}<div class="in"><div class="ctr">${hd}</div>${M}<div class="f7-ac f7-dk" data-run="f7a"><div class="f7-ls">${F.map(([v,t,p],i)=>`<button data-i="${i}"><h3>${t}</h3><p>${p}</p><i><b></b></i></button>`).join('')}</div>
  <div class="f7-stg">${F.map(([v],i)=>`<div class="f7-sv" data-i="${i}">${F8CV(v)}</div>`).join('')}</div></div></div></section>`;
 return `<section class="zs f7">${SEL('feat','Features')}<div class="in"><div class="ctr">${hd}</div>${M}<div class="f7-bn f7-dk">${F.map(([v,t,p],i)=>`<div class="f7-card ${i===0&&F.length===3?'wide':''}" data-run="f7">${F8CV(v)}<div class="f7-tx"><h3>${t}</h3><p>${p}</p></div></div>`).join('')}</div></div></section>`};

const f7play=el=>{el.classList.remove('go');void el.offsetWidth;el.classList.add('go');const g=GEN;
 el.querySelectorAll('.cu').forEach(n=>{const to=+n.dataset.to,D=+(n.dataset.d??1);if(RM){n.textContent=to.toFixed(D);return}const fr=+(n.dataset.from||0);n.textContent=fr.toFixed(D);TO(()=>{const t0=performance.now();const f=t=>{if(g!==GEN)return;const k=Math.min(1,(t-t0)/1400);n.textContent=(fr+(to-fr)*(1-Math.pow(1-k,3))).toFixed(D);if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)},500)});
 el.querySelectorAll('.typ').forEach(n=>{const s=n.dataset.t;if(RM){n.textContent=s;return}n.textContent='';let j=0;const st=()=>{if(g!==GEN)return;n.textContent=s.slice(0,++j);if(j<s.length)TO(st,38)};TO(st,500)})};

let TIM=[],OBS=[],GEN=0;const TO=(f,ms)=>TIM.push(setTimeout(f,ms));
const grow=root=>root.querySelectorAll('[data-w]').forEach(e=>e.style.width=e.dataset.w);
const RUN={
 usage(r){r.classList.add('run');if(RM)return;const g=GEN;r.querySelectorAll('.ct').forEach(e=>{let v=+e.dataset.v;const step=()=>{if(g!==GEN)return;v+=Math.ceil(Math.random()*(v>10000?40:3));e.textContent=v.toLocaleString('en-US');TO(step,500+Math.random()*700)};TO(step,600)})},
 tour(r){const T=[...r.querySelectorAll('.tab2')],V=[...r.querySelectorAll('.vw')],N=[...r.querySelectorAll('.nv[data-n]')],cr=r.querySelector('.crumb'),cur=r.querySelector('.cur'),O=(r.dataset.o||'0123').split('').map(Number);let i=0,auto=!RM;
  const set=k=>{i=k;T.forEach((b,j)=>{b.classList.toggle('on',j===k);b.classList.toggle('hold',!auto)});V.forEach((v,j)=>{v.classList.toggle('on',j===O[k]);if(j===O[k])grow(v);else v.querySelectorAll('[data-w]').forEach(e=>e.style.width=0)});N.forEach((n,j)=>n.classList.toggle('on',j===O[k]));cr.textContent=VIEWS[O[k]].crumb;
   if(auto)TO(()=>{if(auto&&i===k)go((k+1)%T.length)},7000)};
  const at=(el,dx,dy)=>{const a=r.getBoundingClientRect(),b=el.getBoundingClientRect();cur.style.transform=`translate(${b.left-a.left+dx}px,${b.top-a.top+dy}px)`};
  const go=k=>{const nv=N[O[k]];if(MOB()||!nv){set(k);return}at(nv,118,6);TO(()=>{cur.classList.remove('clk');void cur.offsetWidth;cur.classList.add('clk');set(k)},1050)};
  T.forEach((b,j)=>b.onclick=()=>{auto=false;set(j)});N.forEach((n,j)=>n.onclick=()=>{auto=false;set(O.indexOf(j))});
  const st=r.querySelector('.zstage');const a=r.getBoundingClientRect(),b=st.getBoundingClientRect();cur.style.transform=`translate(${b.left-a.left+b.width*.62}px,${b.top-a.top+b.height*.55}px)`;set(+(r.dataset.s||0))},
 steer(r){const I=[...r.querySelectorAll('.zm-it')],cv=r.querySelector('.xg');let k=0,auto=!RM;
  const set=n=>{k=n;I.forEach((b,j)=>{b.classList.toggle('on',j===n);b.classList.toggle('done',j<n);b.classList.toggle('hold',!auto)});cv.className='xg q'+n;if(auto)TO(()=>{if(auto&&k===n)set((n+1)%4)},n===3?7000:5200)};
  I.forEach((b,j)=>b.onclick=()=>{auto=false;set(j)});set(RM?3:0)},
 mdi(){},
 f7(r){f7play(r)},
 f7m(r){const T=r.querySelector('.f7-trk'),S=[...r.querySelectorAll('.f7-sl')],D=[...r.querySelectorAll('.f7-dt i')],ct=r.querySelector('.f7-ct b'),seen=new Set();
  const set=n=>{D.forEach((d,j)=>d.classList.toggle('on',j===n));ct.textContent=n+1;if(!seen.has(n)){seen.add(n);f7play(S[n])}};
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.intersectionRatio>.6)set(+e.target.dataset.i)}),{root:T,threshold:[.6]});S.forEach(x=>io.observe(x));OBS.push(io);
  D.forEach((d,j)=>d.onclick=()=>T.scrollTo({left:S[j].offsetLeft-S[0].offsetLeft,behavior:RM?'auto':'smooth'}));set(0)},
 f7a(r){const B=[...r.querySelectorAll('.f7-ls button')],P=[...r.querySelectorAll('.f7-sv')];let k=0,auto=!RM;
  const set=n=>{k=n;B.forEach((b,j)=>{b.classList.toggle('on',j===n);b.classList.toggle('hold',!auto)});P.forEach((p,j)=>{p.classList.toggle('on',j===n);if(j!==n)p.classList.remove('go')});f7play(P[n]);
   if(auto)TO(()=>{if(auto&&k===n)set((n+1)%B.length)},7000)};
  B.forEach((b,j)=>b.onclick=()=>{auto=false;set(j)});set(0)},
 words(r){const W=[...r.querySelectorAll('span')];if(RM){W.forEach(w=>w.classList.add('on'));return}const f=()=>{const b=r.getBoundingClientRect(),vh=innerHeight,p=(vh*.82-b.top)/(b.height+vh*.25);const n=Math.round(Math.max(0,Math.min(1,p))*W.length);W.forEach((w,j)=>w.classList.toggle('on',j<n))};addEventListener('scroll',f,{passive:true});OBS.push({disconnect:()=>removeEventListener('scroll',f)});f()},
 scatter(r){r.classList.add('run')},
 acc(r){const Q=[...r.querySelectorAll('.n5-qi')];Q.forEach(q=>q.querySelector('button').onclick=()=>{const o=q.classList.contains('on');Q.forEach(x=>x.classList.remove('on'));if(!o)q.classList.add('on')})},
 hws(r){const I=[...r.querySelectorAll('.n5-list button')],F=[...r.querySelectorAll('.n5-fw')];let k=0,auto=!RM;
  const set=n=>{k=n;I.forEach((b,j)=>{b.classList.toggle('on',j===n);b.classList.toggle('done',j<n);b.classList.toggle('hold',!auto)});F.forEach((f,j)=>f.classList.toggle('on',j===n));if(auto)TO(()=>{if(auto&&k===n)set((n+1)%I.length)},5600)};
  I.forEach((b,j)=>b.onclick=()=>{auto=false;set(j)});set(0)},
 xp(r){r.classList.add('run')},xk(r){r.classList.add('run')},xr(r){r.classList.add('run')},xo(r){r.classList.add('run')},xk6(r){r.classList.add('run')},xh4(r){r.classList.add('run')},
 surf(r){const W=[...r.querySelectorAll('.xs-w')],L=[...r.querySelectorAll('.xs-lb span')];let k=0,auto=!RM;
  const set=n=>{k=n;W.forEach((w,j)=>{const d=(j-n+W.length)%W.length;w.style.setProperty('--d',d);w.classList.toggle('on',d===0)});L.forEach((l,j)=>l.classList.toggle('on',j===n));if(auto)TO(()=>{if(auto&&k===n)set((n+1)%W.length)},3200)};
  L.forEach((l,j)=>l.onclick=()=>{auto=false;set(j)});set(0)},
 day(r){const S=[...r.querySelectorAll('.xd-s')],W=[...r.querySelectorAll('.xd-w')],ln=r.querySelector('.xd-line i');let k=0,auto=!RM;
  const set=n=>{k=n;S.forEach((s,j)=>{s.classList.toggle('on',j===n);s.classList.toggle('done',j<n)});W.forEach((w,j)=>w.classList.toggle('on',j===n));ln.style.width=(n/(S.length-1)*100)+'%';
   if(auto)TO(()=>{if(auto&&k===n)set((n+1)%S.length)},6000)};
  S.forEach((s,j)=>s.onclick=()=>{auto=false;set(j)});set(0)},
 chat(r){const T=[...r.querySelectorAll('.zct span')],W=[...r.querySelectorAll('.zcw')];let k=0,auto=!RM;
  const set=n=>{k=n;T.forEach((t,j)=>t.classList.toggle('on',j===n));W.forEach((w,j)=>w.classList.toggle('on',j===n));if(auto)TO(()=>{if(auto&&k===n)set((n+1)%W.length)},5200)};
  T.forEach((t,j)=>t.onclick=()=>{auto=false;set(j)});set(0)},
 field(r){r.classList.add('run');r.querySelectorAll('.R').forEach(e=>e.classList.remove('hide'))},
 jobs(r){const J=[...r.querySelectorAll('.zjob:not(.you)')];J.forEach((j,k)=>RM?j.classList.add('zdone'):TO(()=>j.classList.add('zdone'),400+k*700))},
 feed(r){const F=[...r.querySelectorAll('.toast')];F.forEach((t,k)=>RM?t.classList.add('on'):TO(()=>t.classList.add('on'),300+k*900))},
 bento(r){r.classList.add('run');r.querySelectorAll('.R').forEach(e=>e.classList.remove('hide'));const n=r.querySelector('.cnt');if(!n||RM)return;const to=+n.dataset.to;n.textContent='$0';TO(()=>{const t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/1200);n.textContent='$'+Math.round(to*(1-Math.pow(1-k,3))).toLocaleString('en-US');if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)},1300)}};
const arm=()=>{GEN++;TIM.forEach(clearTimeout);TIM=[];OBS.forEach(o=>o.disconnect());OBS=[];
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);RUN[e.target.dataset.run](e.target)}}),{threshold:.3});
 document.querySelectorAll('[data-run]').forEach(el=>io.observe(el));OBS.push(io)};

const SEC={BAND,FEAT,S3,FLOWW,FIELD,S5,CLOSE};let ORDER=['BAND','FEAT','S3','FLOWW','FIELD','S5','CLOSE'];
/*PARTS*/
/* ---------- render ---------- */
const dirsEl=document.getElementById('dirs'),desEl=document.getElementById('des'),board=document.getElementById('board');
dirsEl.insertAdjacentHTML('beforeend',DIRS.map(([k,n])=>`<button data-d="${k}">${n}</button>`).join(''));
const show=()=>{const d=HB.D.find(x=>x.id===MAP[dir]),hi=Math.min(HEROPICK[dir],d.opts.length-1);
 dirsEl.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.d===dir));desEl.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.v===des));
 document.body.classList.toggle('dc',des==='c');document.body.classList.toggle('notes',NOTES);
 board.innerHTML=`<div class="why2"><span class="nt"><b>Round 27.</b> Fresh pass as a website copywriter: buyer-outcome headlines, one-line subs, feature titles that state the value, bodies that say how. A: jobs, B: capabilities, C: who it’s for. Demo company: Tarrowline (fictional).</span>
 <div class="dirs" style="margin-top:10px"><span style="color:#64748B">Hero</span><span class="hsel">${d.opts.map((o,i)=>`<button data-h="${i}" class="${i===hi?'on':''}">${'ABC'[i]}</button>`).join('')}</span><span class="demo">Locked hero options for this direction.</span></div></div>
 <div class="page">${HB.frame(d,d.opts[hi])}${ORDER.map(n=>SEC[n]()).join('')}</div>`;
 HB.run();arm();try{history.replaceState(null,'','#'+dir+'-'+des)}catch(e){}};
board.addEventListener('click',e=>{const x=e.target.closest('.xsel button');if(x){const s=x.parentNode.dataset.s,sec=x.closest('section'),top=sec.getBoundingClientRect().top;PICK[dir+'.'+s]=+x.dataset.k;show();const n=document.querySelector(`.xsel[data-s="${s}"]`).closest('section');scrollTo(0,scrollY+n.getBoundingClientRect().top-top);return}const b=e.target.closest('.hsel button');if(b){HEROPICK[dir]=+b.dataset.h;const y=scrollY;show();scrollTo(0,y)}});
dirsEl.onclick=e=>{const b=e.target.closest('button');if(b){dir=b.dataset.d;show()}};
desEl.insertAdjacentHTML('beforeend','<button id="ntb" style="margin-left:12px">Show notes</button>');
document.getElementById('ntb').onclick=e=>{e.stopPropagation();NOTES=!NOTES;e.target.classList.toggle('on',NOTES);e.target.textContent=NOTES?'Hide notes':'Show notes';document.body.classList.toggle('notes',NOTES)};
desEl.onclick=e=>{if(e.target.id==='ntb')return;const b=e.target.closest('button');if(b){des=b.dataset.v;show()}};
{const h=location.hash.slice(1).split('-');}
show();

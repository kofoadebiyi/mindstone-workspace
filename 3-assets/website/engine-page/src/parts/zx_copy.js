/* ===== zx_copy: round 38 copy (r38/copy_principles.md). Loads after every section part. Hero + m features stay locked. ===== */
const HOW_ST=last=>[
 ['Agree the goals and the baseline','A transformation partner works with your leaders to pick the goals and record where each team starts, like days to close in Finance.'],
 ['Connect the AI tools you already pay for','Your admins connect Claude, ChatGPT, Copilot or Rebel. Conversations stay in your own cloud.'],
 ['Name an AI Champion in each team','Each Champion owns their team’s goal, with a playbook for moving it.'],
 last];
const CV_SUB='Fill in a short form. We’ll set it up with you on the AI tools you already use.';
const CV={
 how:{
  m:{h:['From a real baseline to a return you can prove.','Every gain is measured from where you started.'],
     st:HOW_ST(['Track the return and grow it','See which goals are moving, what AI costs, and the next step for each team.'])},
  i:{h:['Set up with you. Working inside the tools your people already use.','No new app to roll out. A transformation partner supports your Champions until you run it yourselves.'],
     st:HOW_ST(['Act on what changes each week','See which teams need support, with a next step, an owner and a way to tell it worked.'])},
  c:{h:['The groundwork an AI leader would spend months on, done with you.',''],
     st:HOW_ST(['Act on it every week','Each leader sees progress against the goals, with the next step for each team.'])},
  o:{h:['Set up with an expert. Run by you.',''],
     st:HOW_ST(['Report the return and decide what’s next','Take the numbers to leadership, and choose which next steps to back.'])}},
 proof:{
  m:{h:'Built on what got real teams using AI every day.',l:'From Mindstone’s coaching and AI Champion programs inside real companies.'},
  i:{h:'Every tip and playbook comes from programs that worked.',l:''},
  c:{h:'Built on what transformation partners learned inside real companies.',l:'From Mindstone’s coaching and AI Champion programs.'},
  o:{h:'Playbooks proven in real AI programs, ready for your teams.',l:''}},
 who:{
  m:{h:'Leaders see the return. Champions and teams see what to do next.',r:['See what AI is returning against your goals, and where to invest next.','See where your team is stuck, with a playbook to move it.','Get a weekly tip based on how you actually use AI.']},
  i:{h:'Help at every level, from the leader to the person doing the work.',r:['See which teams need support, and who owns the next step.','Get a playbook for what your team needs right now.','Get a tip each week based on how you use AI.']},
  c:{h:'One system every leader can use, not one person’s update.',r:['Progress against goals, without waiting for a report.','Lead the change in your team, with a playbook and support.','Get a tip each week based on how you use AI.']},
  o:{h:'Built for the person who owns AI. Useful to everyone you lead.',r:['The numbers and the next step for each team.','A playbook and support to lead the change in their team.','A tip each week based on how they use AI.']}},
 stack:{
  m:['Measures the AI tools you already pay for.','Claude, ChatGPT, Microsoft 365 Copilot and Rebel, connected by your own admins.'],
  i:['Works with the AI tools your people already use.','Claude, ChatGPT, Microsoft 365 Copilot and Rebel, connected by your own admins.'],
  c:['Runs on the AI tools you already pay for.','Claude, ChatGPT, Microsoft 365 Copilot and Rebel, connected by your own admins.'],
  o:['Works with the AI tools you already own.','Claude, ChatGPT, Microsoft 365 Copilot and Rebel, connected by your own admins.']},
 close:{
  m:['See what AI is really returning.',CV_SUB],
  i:['Find out which teams need help first.',CV_SUB],
  c:['Give every team the support of a Chief AI Officer.',CV_SUB],
  o:['Walk into your next leadership review with the evidence.',CV_SUB]},
 closeSub:'Fill in a short form. A transformation partner sets up the Engine with you, on the AI tools you already use.',
 ix:{
  i:{h:'Know where AI change is stalling, and act on it this week.',l:'Reports tell you adoption is flat. They don’t tell you which team is stuck or what to do next.',f:[
     ['Drive adoption with help that fits each person','Generic courses rarely change daily habits. Each person gets a weekly tip based on how they actually use AI. Coming soon: repeated manual tasks turned into a skill.'],
     ['Give every AI Champion a plan for their team','Champions are keen but often unsure what to do next. They get a playbook for their team’s situation, from a 4-week start plan to rituals that keep it going.'],
     ['Know the next step for every team','A chart without an owner changes nothing. Each suggested next step comes with an owner, the steps to take and how you’ll know it worked.'],
     ['Step in before a team stalls','Usage drops quietly. Every Thursday, leaders get a short email naming the teams that need support, so the right person steps in early.']]},
  c:{h:'The work of a Chief AI Officer, done across every team.',l:'Set the baseline, find the stuck teams, back the Champions, report the return. The Engine does this every week.',f:[
     ['Cover every team from the first month','A new AI leader takes months to learn how each team works. The Engine shows how every team uses AI as soon as your tools are connected.'],
     ['Put the same picture in front of every leader','No waiting for one person’s monthly update. Every leader sees adoption, fluency and impact against the goals their teams own.'],
     ['Catch problems while the work is happening','The Engine flags the teams that need support and suggests the next step, with an owner and a way to tell it worked.'],
     ['Keep what works when people move on','When an AI leader leaves, much of what they know leaves too. Skills, playbooks and progress stay in the Engine, so the next person starts where things stand.']]},
  o:{h:'You own the AI results. The Engine gives you the evidence.',l:'Numbers from your own teams, and a plan for what comes next.',f:[
     ['Show leadership what AI is delivering','Adoption, time saved and AI spend in one report, set against goals your company already tracks. No more pulling numbers from four admin consoles.'],
     ['See which teams need you, without chasing','Instead of asking every team for an update, see how each one uses AI and which need support this week.'],
     ['Back your AI Champions with a proven playbook','Champions get a playbook from Mindstone’s AI Champion programs: guidance for common situations, team rituals and a four-week start plan.'],
     ['Decide what to back next','Suggested next steps come with an owner and a measure of success. You choose which to back, and your Champions carry them into the work.']]}}};

/* How it works: per-direction head (same for A/B/C) and steps; screen 1 becomes the baseline */
['m','i','c','o'].forEach(d=>{HOW_COPY[d].head=[0,1,2].map(()=>CV.how[d].h);HOW_COPY[d].steps=CV.how[d].st;
 C5.how[d]=HOW_COPY[d].head.map(([h,l])=>({h,l,st:CV.how[d].st}))});
HOW_COPY.ui.tools=['Claude','ChatGPT','Copilot'];HOW_COPY.ui.approved='Approved by your IT';
HOW_COPY.ui.champ=['Priya Shah','Finance Champion','Goal: 3 days'];
HOW_COPY.ui.next=['7.0','3.4','days to close','Next','Share the close skill'];
HOW_COPY.ui.privacyLink='How we handle your data';
HOW_V.acc=()=>`<div class="hv hv-ch">${av('lead')}<div><b>Baseline set</b><span>Finance · month-end close</span></div><em class="hv-goal">7.0 days</em></div>`;

/* Credibility band */
['m','i','c','o'].forEach(d=>{PROOF_COPY.head[d]=CV.proof[d]});
PROOF_COPY.kicker='';PROOF_COPY.resultsNote='';

/* FAQ: one shared set; c swaps the in-house question for the Chief AI Officer one */
FAQ_COPY.head={m:'What leaders ask us first.',i:'What leaders ask us first.',c:'What leaders ask us first.',o:'What leaders ask us first.'};
FAQ_COPY.sub='Anything else? Your transformation partner will walk you through it.';
FAQ_COPY.order=['roi','watched','data','reports','tools','setup','build'];
FAQ_COPY.items={
 roi:{q:'How do you measure ROI?',a:'Against a baseline you agree at the start, with three numbers. Time saved: an AI estimate for each conversation, valued at an hourly rate you set for each team. AI spend: seats and usage for each tool. Goal progress: the measures your teams already report, like days to close. You see the value created next to what AI costs.'},
 watched:{q:'Will our people feel watched?',a:'Be open with them from the start. Leaders see AI usage by name, and AI Champions see only their own teams. The Engine shows how much people use AI and what kind of work it does for them, not what they wrote. The Thursday leader email shows team counts only, never names.'},
 data:{q:'Can Mindstone read our conversations?',a:'No. Prompts and replies are stored by the collector, software that runs in your own cloud, encrypted with a key Mindstone never receives. Mindstone sees usage figures: activity, cost, estimated time saved and the names of tools and skills used. The one exception is success stories, which share filtered text and can be turned off. The Engine is hosted on Google Cloud in the EU, and a DPA is available on request.'},
 reports:{q:'Why not use Copilot’s or ChatGPT’s own admin reports?',a:'Those reports count activity inside one tool. The Engine puts Claude, ChatGPT, Copilot and Rebel in one view for each person, sets that use against your goals and your AI spend, and suggests the next step for each team.'},
 tools:{q:'Which AI tools does it work with?',a:'Claude (Claude Cowork), ChatGPT (ChatGPT Work and Codex), Microsoft 365 Copilot, and Rebel, Mindstone’s own AI workspace. Your admins connect each one. Copilot connects through your own Microsoft Entra app, with nothing installed on people’s computers.'},
 setup:{q:'What happens when we start a free trial?',a:'You fill in a short form. A transformation partner then sets it up with you: a kickoff with your leaders, choosing AI Champions, connecting your AI tools and recording your baseline. They help you read the first results and prepare your first leadership review.'},
 build:{q:'Why not build it in-house?',a:'You could count usage yourselves. Proving the return also takes a baseline, a collector that keeps conversations in your own cloud, a way to value time saved, and playbooks for when a team is stuck. The Engine brings all four, with a transformation partner to set it up.'}};
FAQ_COPY.dir={m:{},i:{},o:{},
 c:{build:{q:'Why not hire a Chief AI Officer?',a:'One hire has one calendar and can’t sit in every team. When they leave, much of the know-how leaves too. The Engine covers every team at once, every leader can use it, and the progress stays in the system.'}}};

/* Who it's for + stack */
const WHO_L={m:'',i:'',c:'',o:''};
ARCH_COPY.c.lead[0]='See every team for yourself.';ARCH_COPY.o.lead[0]='Go into reviews with evidence.';
['m','i','c','o'].forEach(d=>{const w=CV.who[d],A=ARCH_COPY[d];A.whoH=w.h;A.whoL=WHO_L[d];
 A.lead=[A.lead[0],w.r[0]];A.champ=[ARCH_COPY._.champ[0],w.r[1]];A.emp=[ARCH_COPY._.emp[0],w.r[2]];
 A.stackH=CV.stack[d][0];A.stackL=CV.stack[d][1]});

/* Features i/c/o: keep keys (they pick the screens), swap titles and bodies */
['i','c','o'].forEach(d=>{const X=IX[d],N=CV.ix[d];X.h=N.h;X.l=N.l;X.f=X.f.map((r,j)=>[r[0],N.f[j][0]+'.',N.f[j][1]])});

/* Close: same CTA as the hero */
['m','i','c','o'].forEach(d=>{C5.close[d]=[0,1,2].map(()=>CV.close[d][0])});
SEC.CLOSE=()=>`<section class="zs closer2">${SEL('close','Close')}<div class="in"><h2>${CV.close[dir][0]}</h2><p class="lds" style="margin-left:auto;margin-right:auto">${CV.close[dir][1]}</p><div style="margin-top:30px"><a class="btn2" href="#register">Register for a free trial</a></div></div></section>`;

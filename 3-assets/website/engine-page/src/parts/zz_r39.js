/* ===== zz_r39: working CTAs (trial form, walkthrough, data drawer), full FAQ, eyebrow cuts.
   Facts: parts/FACTS_V2.md, r38/answers.md, privacy.md (transformation.mindstone.com/privacy, 14 Dec 2026).
   Form posts to HubSpot's form submission endpoint once R39_HS.form has a GUID (see hubspot-form.md). ===== */

/* ---------- eyebrows the headings already cover ---------- */
Object.keys(ARCH_COPY).forEach(k=>{if(ARCH_COPY[k]&&typeof ARCH_COPY[k]==='object'&&'whoK' in ARCH_COPY[k])ARCH_COPY[k].whoK=''});
HOW_COPY.cta='Book a walkthrough';

/* ---------- FAQ: grouped, every answer checked against the fact pack ---------- */
const FAQ2={
 head:'Questions leaders ask before they start.',
 groups:[
  ['value','Value and ROI',['roi','time','when','bench']],
  ['data','Data, privacy and security',['read','where','inbound','who','watched']],
  ['setup','Setup and tools',['tools','install','partner','tips']],
  ['people','AI Champions and teams',['champ','employees']],
  ['start','Trial and alternatives',['trial','after','reports','build','caio']]],
 items:{
  roi:{q:'How do you measure the return on AI?',a:'Against a baseline you agree at the start, using three numbers. <b>Time saved:</b> an estimate for each AI conversation, valued at an hourly rate you set for each team. <b>AI spend:</b> seat and usage costs for each tool. <b>Goal progress:</b> the measures your teams already report, such as days to close the books. Leaders see the value created next to what AI costs.'},
  time:{q:'How is time saved worked out, and how accurate is it?',a:'For each conversation, AI estimates the minutes saved, with a low and a high range. You set the hourly rate for each team, so the value reflects your own costs. It is an estimate, not a stopwatch, and we label it that way. That’s why we also track the goal measures your teams already trust, such as days to close.'},
  when:{q:'How soon will we see results?',a:'Usage appears as soon as your tools are connected, measured against the baseline you set at the start. From then on, leaders get a weekly email with what changed and which teams need support.'},
  bench:{q:'Can we compare ourselves with other companies?',a:'Not today. There isn’t yet enough comparable data to make that fair, so we don’t show it. The Engine compares each team with its own baseline and with your goals.'},
  read:{q:'Can Mindstone read our conversations?',a:'No. Prompts and replies stay in a small program called the collector, which runs in your own cloud and is encrypted with a key Mindstone never receives. Mindstone receives usage figures only: activity, cost, estimated time saved and the names of the tools and skills used. The one exception is success stories, short filtered write-ups of a piece of work, which you can turn off.'},
  where:{q:'Where is our data hosted, and can we sign a DPA?',a:'The Engine is hosted on Google Cloud in the EU. A few service providers are outside the EU; they are listed in our privacy notice. A data processing agreement is available on request.'},
  inbound:{q:'Does anything connect into our network?',a:'No. The collector only sends data out to Mindstone. Nothing at Mindstone can open a connection into your network.'},
  who:{q:'Who in our company sees what?',a:'<b>Leaders</b> see AI usage across the company, by name. <b>AI Champions</b> see only their own teams. <b>Admins</b> manage who has access, but don’t see each person’s usage. <b>Each employee</b> is the only one who sees their own tips. Your transformation partner gets a view-only version of what leaders see.'},
  watched:{q:'Will our people feel watched?',a:'Tell them about it from the start. Leaders do see usage by name, and this can’t be turned off. What they see is how much people use AI and what kind of work it does for them, never what they wrote. The weekly leader email shows team counts only, with no names.'},
  tools:{q:'Which AI tools does it work with?',a:'Claude (including Cowork), ChatGPT (including Work and Codex), Microsoft 365 Copilot, and Rebel, Mindstone’s own AI workspace. The Engine only sees the tools you connect, so AI used outside them isn’t counted.'},
  install:{q:'Do our people need to install anything or switch tools?',a:'No. Your admins connect each tool once, and people keep working in the tools they already use. Copilot connects through your own Microsoft Entra app, with nothing installed on anyone’s computer.'},
  partner:{q:'What does a transformation partner do?',a:'A named expert, from Mindstone or a partner firm, who runs the kickoff with your leaders, helps choose your AI Champions, connects your tools and records your baseline. They then help you read the results, support your Champions and prepare leadership reviews, until your team runs it on its own.'},
  tips:{q:'How do tips reach people?',a:'Each person gets a weekly tip based on how they use AI, by email and on their own progress page. Rebel users also get them inside Rebel. Tips inside Claude, ChatGPT and Copilot are on our roadmap.'},
  champ:{q:'What is an AI Champion, and do we need them?',a:'An AI Champion is someone in a team who leads its day-to-day AI change. You name one for each team you start with. The Engine shows them how their own teams are doing and gives them a playbook: guide cards for common situations, team rituals and a four-week start plan.'},
  employees:{q:'What do employees get out of it?',a:'A weekly tip based on their own AI use, which only they can see, plus their own progress page. They don’t need to learn a new tool or fill in anything.'},
  trial:{q:'What happens when we register for a free trial?',a:'You fill in a short form. A transformation partner gets in touch to set up a kickoff, then connects your tools and records your baseline with you. Nothing is installed on anyone’s computer.'},
  after:{q:'What happens when the trial ends?',a:'Nothing renews by itself. Your transformation partner talks with you about what the trial showed and whether to continue.'},
  reports:{q:'Why not use Copilot’s or ChatGPT’s own admin reports?',a:'Those reports count activity inside one tool. The Engine puts Claude, ChatGPT, Copilot and Rebel in one view for each person, groups people by the kind of work AI does for them rather than how often they open it, sets that against your goals and spend, and suggests a next step with an owner.'},
  build:{q:'Why not build it in-house?',a:'You can count usage yourselves. Proving the return also takes a baseline, a collector that keeps conversations in your own cloud, a way to value time saved, and playbooks for when a team is stuck. The Engine comes with all four.'},
  caio:{q:'Why not hire a Chief AI Officer?',a:'One person can’t sit in every team, and when they leave, much of what they know leaves too. The Engine covers every team at once, every leader can use it, and the progress stays in the system.'}},
 /* c leads its alternatives with the hire question; others don't show it */
 dir:{m:{drop:['caio']},i:{drop:['caio']},o:{drop:['caio']},c:{first:'caio'}}};

const FAQ2_GROUPS=()=>{const D=FAQ2.dir[dir]||{};return FAQ2.groups.map(([id,t,ks])=>{
 let k=ks.filter(x=>!(D.drop||[]).includes(x));if(D.first&&k.includes(D.first))k=[D.first,...k.filter(x=>x!==D.first)];
 return {id,t,ks:k}})};
const FAQ2_ITEM=(k,open)=>{const x=FAQ2.items[k],id='fq-'+k;
 return `<div class="fq-it${open?' on':''}"><h4><button type="button" aria-expanded="${open}" aria-controls="${id}" id="${id}-b"><span>${x.q}</span><i aria-hidden="true"></i></button></h4><div class="fq-a" id="${id}" role="region" aria-labelledby="${id}-b"${open?'':' hidden'}><p>${x.a}</p></div></div>`};
SEC.FAQ=()=>{const G=FAQ2_GROUPS();
 return `<section class="zs fq" id="faq">${SEL('faq','FAQ')}<div class="in fq-in"><div class="fq-side"><div class="k"><i></i>FAQ</div><h2>${FAQ2.head}</h2>
  <nav class="fq-nav" aria-label="FAQ topics">${G.map((g,i)=>`<a href="#fq-g-${g.id}"${i===0?' class="on"':''}>${g.t}</a>`).join('')}</nav>
  <p class="fq-more">Still have a question? <button type="button" class="fq-ask" data-r39="walk">Book a walkthrough</button></p></div>
  <div class="fq-main">${G.map((g,gi)=>`<div class="fq-g" id="fq-g-${g.id}"><h3>${g.t}</h3>${g.ks.map((k,i)=>FAQ2_ITEM(k,gi===0&&i===0)).join('')}</div>`).join('')}</div></div></section>`};

/* FAQPage structured data for the current direction (answer engines read this) */
const R39_LD=()=>{let s=document.getElementById('faq-ld');if(!s){s=document.createElement('script');s.type='application/ld+json';s.id='faq-ld';document.head.appendChild(s)}
 const ks=FAQ2_GROUPS().flatMap(g=>g.ks),strip=h=>h.replace(/<[^>]+>/g,'');
 s.textContent=JSON.stringify({'@context':'https://schema.org','@type':'FAQPage',mainEntity:ks.map(k=>({'@type':'Question',name:FAQ2.items[k].q,acceptedAnswer:{'@type':'Answer',text:strip(FAQ2.items[k].a)}}))})};

/* ---------- data drawer ---------- */
const R39_DATA=`<div class="r39-dh"><small>Transformation Engine</small><h2 id="r39-t">How we handle your data</h2><p>The short version: your conversations stay with you. Mindstone sees how AI is used, not what people wrote.</p></div>
<div class="r39-db">
 <h3>Your conversations stay in your cloud</h3>
 <p>A small program called the collector runs in your own cloud. You run it, and you hold its keys and storage. Prompts, replies and tool calls are read and kept only inside the collector, encrypted with a key Mindstone never receives.</p>
 <h3>What Mindstone receives</h3>
 <ul><li>Usage figures for each person and day: activity, costs and tokens</li><li>Estimated minutes saved</li><li>The names of the AI tools and skills used</li></ul>
 <p>Not the words of your conversations. The one exception is <b>success stories</b>: short, filtered write-ups of a piece of work, sent so you can share wins. You can turn them off.</p>
 <h3>Nothing connects in</h3>
 <p>The collector only sends data out to Mindstone. Nothing at Mindstone can open a connection into your network.</p>
 <h3>Who sees what</h3>
 <table class="r39-tb"><tbody>
  <tr><th>Leaders</th><td>AI usage across the company, by name</td></tr>
  <tr><th>AI Champions</th><td>Their own teams only</td></tr>
  <tr><th>Admins</th><td>Who has access, not each person’s usage</td></tr>
  <tr><th>Each employee</th><td>Their own tips and progress, seen only by them</td></tr>
  <tr><th>Transformation partner</th><td>A view-only version of what leaders see</td></tr></tbody></table>
 <h3>Tools you connect, approved by your IT</h3>
 <p>Your admins connect Claude, ChatGPT, Microsoft 365 Copilot and Rebel. Copilot uses your own Microsoft Entra app, with nothing installed on anyone’s computer. The Engine only sees the tools you connect.</p>
 <h3>Hosting and contracts</h3>
 <p>Hosted on Google Cloud in the EU. A few service providers are outside the EU; they’re listed in the privacy notice. A data processing agreement is available on request.</p>
 <p class="r39-src"><a href="https://transformation.mindstone.com/privacy" target="_blank" rel="noopener">Read the full privacy notice <span aria-hidden="true">↗</span></a></p>
</div>
<div class="r39-df"><button type="button" class="btn2" data-r39="trial">Register for a free trial</button></div>`;

/* ---------- trial / walkthrough form ---------- */
const R39_MODE={
 trial:{k:'Free trial',h:'Register for a free trial',l:'Tell us a little about your company. A transformation partner will email you to set up your kickoff.',b:'Register for a free trial',
  ok:n=>`Thanks${n?', '+n:''}. A transformation partner will email you to set up your kickoff.`},
 walk:{k:'Walkthrough',h:'Book a walkthrough',l:'See the Engine on demo data with a transformation partner, and bring your questions about your own rollout.',b:'Request a walkthrough',
  ok:n=>`Thanks${n?', '+n:''}. A transformation partner will email you to find a time.`}};
const R39_FORM=m=>{const M=R39_MODE[m];return `<div class="r39-fh"><small>${M.k}</small><h2 id="r39-t">${M.h}</h2><p>${M.l}</p></div>
<form class="r39-f" novalidate data-mode="${m}">
 <div class="r39-row"><label>First name<input name="first" autocomplete="given-name" required></label><label>Last name<input name="last" autocomplete="family-name" required></label></div>
 <label>Work email<input name="email" type="email" autocomplete="email" required></label>
 <div class="r39-row"><label>Company<input name="company" autocomplete="organization" required></label><label>Job title<input name="title" autocomplete="organization-title" required></label></div>
 <label>Company size<select name="size" required><option value="">Select</option><option value="under-100">Under 100 people</option><option value="100-500">100 to 500</option><option value="500-1000">500 to 1,000</option><option value="1000+">More than 1,000</option></select></label>
 ${R39_HS.sendTools?'':'<!--'}<fieldset><legend>AI tools you use today <span>(optional)</span></legend><div class="r39-ch">${['Claude','ChatGPT','Microsoft 365 Copilot','Rebel','None yet'].map(t=>`<label><input type="checkbox" name="tools" value="${t}"><span>${t}</span></label>`).join('')}</div></fieldset>${R39_HS.sendTools?'':'-->'}
 <p class="r39-err" role="alert" hidden></p>
 <button class="btn2 r39-sub" type="submit">${M.b}</button>
 <p class="r39-fine">We use these details only to contact you about this request. See the <a href="https://transformation.mindstone.com/privacy" target="_blank" rel="noopener">privacy notice</a>.</p>
</form>`};


/* ---------- HubSpot: portal 146597480. Set R39_HS.form to the new form's GUID (spec: hubspot-form.md). Empty = nothing is sent. ---------- */
const R39_HS={portal:'146597480',form:'b2c3f171-cdff-4695-8517-b100b19b4223',sendTools:false,
 payload(d,mode){const F=[],add=(n,v)=>{if(v!==undefined&&v!==null&&String(v).trim()!=='')F.push({objectTypeId:'0-1',name:n,value:String(v).trim()})};
  add('firstname',d.first);add('lastname',d.last);add('email',d.email);add('company',d.company);add('jobtitle',d.title);
  if(d.size&&d.size!=='under-100')add('numemployees',d.size);
  add('company_size',{'under-100':'Under 100','100-500':'100-500','500-1000':'500-1000','1000+':'1000+'}[d.size]);
  add('form_source',`Engine page | ${mode==='walk'?'Walkthrough':'Free trial'} | ${d.te_direction}${d.te_layout}`);
  if(this.sendTools)add('ai_tools_in_use',d.tools);
  ['utm_source','utm_medium','utm_campaign','utm_content','utm_term'].forEach(k=>add(k,d[k]));
  const hutk=(document.cookie.match(/(?:^|; )hubspotutk=([^;]+)/)||[])[1];
  return {fields:F,context:Object.assign({pageUri:location.href,pageName:document.title},hutk?{hutk}:{})}}};

const R39={last:null,
 hidden(){const q=new URLSearchParams(location.search),o={te_direction:dir,te_layout:typeof pk==='function'?pk('faq'):''};
  ['utm_source','utm_medium','utm_campaign','utm_content','utm_term'].forEach(k=>{if(q.get(k))o[k]=q.get(k)});return o},
 open(kind){clearTimeout(this.t);const ae=document.activeElement;if(ae&&!ae.closest('#r39'))this.last=ae;let o=document.getElementById('r39');
  if(!o){o=document.createElement('div');o.id='r39';document.body.appendChild(o)}
  const drawer=kind==='data';
  o.className='r39 '+(drawer?'r39-drawer':'r39-modal');
  o.innerHTML=`<div class="r39-bg" data-r39="close"></div><div class="r39-p" role="dialog" aria-modal="true" aria-labelledby="r39-t"><button type="button" class="r39-x" data-r39="close" aria-label="Close">×</button><div class="r39-c">${drawer?R39_DATA:R39_FORM(kind)}</div></div>`;
  document.documentElement.classList.add('r39-lock');
  requestAnimationFrame(()=>{o.classList.add('on');(o.querySelector('input,select')||o.querySelector('.r39-x')).focus()});
  const f=o.querySelector('form');if(f)f.addEventListener('submit',e=>{e.preventDefault();this.submit(f)})},
 close(){const o=document.getElementById('r39');if(!o)return;o.classList.remove('on');document.documentElement.classList.remove('r39-lock');
  this.t=setTimeout(()=>{o.innerHTML='';o.className='r39'},200);if(this.last&&this.last.focus)this.last.focus()},
 submit(f){const E=f.querySelector('.r39-err'),bad=[];
  f.querySelectorAll('[required]').forEach(i=>{const ok=i.value.trim()!==''&&(i.type!=='email'||/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(i.value.trim()));i.setAttribute('aria-invalid',!ok);if(!ok)bad.push(i)});
  const em=f.email.value.trim().toLowerCase(),free=/@(gmail|googlemail|yahoo|hotmail|outlook|live|icloud|aol|proton|protonmail)\./.test(em);
  if(!bad.length&&free){bad.push(f.email);f.email.setAttribute('aria-invalid','true')}
  if(bad.length){E.textContent=free&&bad.length===1?'Please use your work email address.':'Please fill in the highlighted fields.';E.hidden=false;bad[0].focus();return}
  const data=Object.assign(Object.fromEntries(new FormData(f)),{tools:[...f.querySelectorAll('[name=tools]:checked')].map(x=>x.value).join(';')},this.hidden());
  window.R39_LAST_SUBMIT=data;
  const done=()=>this.thanks(f);
  if(!R39_HS.form){console.warn('[r39] no HubSpot form id set: submission not sent',data);return done()}
  const sb=f.querySelector('.r39-sub');sb.disabled=true;sb.textContent='Sending…';
  fetch(`https://api.hsforms.com/submissions/v3/integration/submit/${R39_HS.portal}/${R39_HS.form}`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(R39_HS.payload(data,f.dataset.mode))})
   .then(r=>{if(!r.ok)throw r;done()})
   .catch(()=>{sb.disabled=false;sb.textContent=R39_MODE[f.dataset.mode].b;E.textContent='Something went wrong. Please try again in a moment.';E.hidden=false})},
 thanks(f){
  const M=R39_MODE[f.dataset.mode],c=f.closest('.r39-c');
  c.innerHTML=`<div class="r39-ok"><span class="r39-tick" aria-hidden="true"></span><h2 id="r39-t" tabindex="-1">${M.ok(f.first.value.trim())}</h2><button type="button" class="btn2" data-r39="close">Done</button></div>`;
  c.querySelector('h2').focus()}};

/* what a click means */
const R39_KIND=el=>{const a=el.closest('[data-r39],a,button,.btn,.btn2,.nb,.mcta,.zm-pl');if(!a)return null;
 if(a.dataset.r39)return [a,a.dataset.r39];
 if(a.closest('#r39'))return null;
 const t=(a.textContent||'').replace(/\s+/g,' ').trim(),h=a.getAttribute('href')||'';
 if(/^Register for a free trial/i.test(t)||/^Start (a |your )?free trial/i.test(t)||h==='#register')return [a,'trial'];
 if(/^(See it in action|Book a walkthrough|Book a demo)/i.test(t))return [a,'walk'];
 if(a.classList.contains('zm-pl')||h==='#privacy'||/^How we handle your data/i.test(t))return [a,'data'];
 return null};
document.addEventListener('click',e=>{const r=R39_KIND(e.target);if(!r)return;e.preventDefault();
 if(r[1]==='close')return R39.close();R39.open(r[1])});
document.addEventListener('keydown',e=>{const o=document.getElementById('r39');
 if(o&&o.classList.contains('on')){if(e.key==='Escape')return R39.close();
  if(e.key==='Tab'){const f=[...o.querySelectorAll('button,a[href],input,select,[tabindex]:not([tabindex="-1"])')].filter(x=>!x.disabled&&x.offsetParent);if(!f.length)return;
   const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}
  return}
 if((e.key==='Enter'||e.key===' ')&&e.target.matches('[data-r39-btn]')){e.preventDefault();e.target.click()}});

/* FAQ accordion + topic links; span buttons become keyboard buttons; empty eyebrows go */
document.addEventListener('click',e=>{const b=e.target.closest('.fq-it button');
 if(b){const it=b.closest('.fq-it'),on=!it.classList.contains('on');it.classList.toggle('on',on);b.setAttribute('aria-expanded',on);it.querySelector('.fq-a').hidden=!on;return}
 const n=e.target.closest('.fq-nav a');if(n){e.preventDefault();const g=document.querySelector(n.getAttribute('href'));
  n.parentNode.querySelectorAll('a').forEach(x=>x.classList.toggle('on',x===n));
  if(g){g.scrollIntoView({behavior:'smooth',block:'start'});const f=g.querySelector('.fq-it:not(.on) button');if(f&&!g.querySelector('.fq-it.on'))f.click()}}});
const R39_TIDY=()=>{document.querySelectorAll('.k').forEach(k=>{if(!k.textContent.trim())k.remove()});
 document.querySelectorAll('span.btn,span.btn2,span.nb').forEach(s=>{if(!s.hasAttribute('role')&&R39_KIND(s)){s.setAttribute('role','button');s.tabIndex=0;s.setAttribute('data-r39-btn','')}});
 const hh=document.querySelector('.page .hero h2, .page section h2');if(hh&&!hh.hasAttribute('aria-level')){hh.setAttribute('role','heading');hh.setAttribute('aria-level','1')}
 if(document.querySelector('.fq'))R39_LD()};
new MutationObserver(()=>{clearTimeout(R39_TIDY.t);R39_TIDY.t=setTimeout(R39_TIDY,30)}).observe(document.body,{childList:true,subtree:true});
setTimeout(R39_TIDY,0);
/* Epignosis: context said once, in the label above the numbers */
PROOF_COPY.caseLabel='Epignosis, with a Mindstone AI Champion program';

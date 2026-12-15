/* ===== feat_co: feature section for Chief AI Officer (c) and Owner (o) ===== */
/* Copy: each card = a pain that blocks the hero promise, solved. Screens: one point each, few words, max 2 chips. */
IX.c={h:'AI leadership in every team, without the hire.',
 l:'One hire takes months to ramp up and can only be in a few rooms. The Engine works in every team from day one, and your whole leadership team can use it. It’s built on what Mindstone’s transformation partners have learned at real companies.',f:[
 ['cEvery','Reach every team from day one.','No search, no ramp-up. The Engine nudges people, guides AI Champions and flags where a leader should step in, across every team at once.'],
 ['cLead','Make every leader an AI leader.','Each leader sees how their team uses AI, what’s stuck and what to do next. Progress doesn’t wait on one person’s calendar.'],
 ['cLive','Fix problems in days, not quarters.','The Engine spots trouble in the work as it happens, like a team that doesn’t trust AI’s output, and lines up the fix that week.'],
 ['cKeep','Keep the know-how when people move on.','Skills and playbooks that work are shared across teams and stay with the company, not with one hire.']]};
IX.o={h:'You lead the change. The Engine equips you.',
 l:'Owning AI success means proving value, knowing where to push and backing the people doing the work. The Engine gives you the evidence and the next steps. The decisions stay yours.',f:[
 ['oMeet','Show leadership what AI is returning.','Progress by team, the return so far and what comes next, in a view you can share as is.'],
 ['oNeeds','Know what each team needs, without chasing.','See where every team is stuck and the right fix, whether that’s a nudge, a Champion session or your time.'],
 ['oChamp','Set every AI Champion up to succeed.','Each Champion gets a brief for their team and help for the hard moments, drawn from what has worked at other companies.'],
 ['oPlan','Decide where to invest next, with confidence.','The Engine drafts next month’s plan from what’s working. You choose what to back.']]};

const FCO_T=[['Finance','Nudge','#7C3AED'],['Sales','Tip','#16A34A'],['Marketing','Playbook','#0EA5E9'],['Customer Success','Tip','#16A34A'],['Legal','Nudge','#7C3AED'],['Procurement','Leader','#F59E0B']];
Object.assign(XC,{
 cEvery:()=>`<div class="fco-tm">${FCO_T.map(([t,k,c],i)=>`<div style="--i:${i}"><b>${t}</b>${XT(k,c)}</div>`).join('')}</div>`,
 cLead:()=>`<div class="fco-ld">${[['lead','Laura Hayes','Sales','On track','ok'],['shead','Leo Grant','Procurement','Needs help','st'],['ops','Marcus Bell','Operations','On track','ok']].map(([p,n,t,s,c],i)=>`<div class="r${i===1?' on':''}">${av(p)}<div><b>${n}</b><span>${t}</span></div><em class="${c}">${s}</em></div>`).join('')}</div>`,
 cLive:()=>`<div class="fco-sig">${XT('Trust gap','#F59E0B')}<b>Procurement re-checks AI’s quote checks</b></div><div class="x-tl">${[['Mon','Spotted'],['Tue','Leo briefed'],['Thu','Fixed']].map(([d,t])=>`<div class="on"><i></i><small>${d}</small><b>${t}</b></div>`).join('')}</div>`,
 cKeep:()=>`<div class="fco-sk"><span class="ic">${MK9}</span><div><b>Bank reconciliation</b><span>Skill · used 214 times</span></div></div><div class="fco-path"><small>Now used in</small>${['Finance','Operations','Procurement'].map(t=>`<span>${t}</span>`).join('')}</div>`,
 oMeet:()=>`<div class="fco-big"><small>Back each month</small><b>$38,300</b><svg class="fco-tr" viewBox="0 0 200 44" preserveAspectRatio="none"><path d="M0 38 C30 37 50 34 80 27 S140 12 200 6 V44 H0Z" fill="#6366F1" fill-opacity=".08" stroke="none"/><path d="M0 38 C30 37 50 34 80 27 S140 12 200 6" fill="none" stroke="#6366F1" stroke-width="2.5" vector-effect="non-scaling-stroke"/></svg><span>4 of 6 teams on track</span></div><div class="x-act">${XB('Share with leadership')}</div>`,
 oNeeds:()=>`<div class="fco-nd">${[['Finance','Nudge','#7C3AED'],['Marketing','Playbook','#0EA5E9'],['Procurement','Your time','#F59E0B'],['Legal','Tips','#16A34A']].map(([t,h,c])=>`<div class="r"><b>${t}</b>${XT(h,c)}</div>`).join('')}</div>`,
 oChamp:()=>`<div class="fco-ch"><div class="p">${av('rep')}<div><b>Jordan Lee · Sales</b><span>“The team has no time.”</span></div></div><div class="fco-br"><small>${MK9}Suggested</small><b>Agree one short trial with a clear stop point.</b>${XB('Send brief')}</div></div>`,
 oPlan:()=>`<div class="fco-pl">${[['Forecasting workflow in Sales',1],['Trust clinic for Procurement',1],['Pause Lunch &amp; Learn',0]].map(([t,on])=>`<div class="r"><i class="${on?'on':''}">${on?'✓':''}</i><b>${t}</b></div>`).join('')}</div><div class="x-act">${XB('Approve plan')}</div>`
});
Object.assign(XW,{cEvery:['This week','Every team, at once'],cLead:['Leaders','Each with their own view'],cLive:['Spotted in the work',''],cKeep:['Library',''],
 oMeet:['AI update · November',''],oNeeds:['What each team needs',''],oChamp:['Champion support',''],oPlan:['Plan for December','Drafted for you']});
Object.assign(XCH,{cEvery:[['g','Live in 6 teams']],cLead:[['g','Sales ▲ 9 pts']],cLive:[['g','Fixed in 3 days']],cKeep:[['g','Shared with 2 more teams']],
 oMeet:[['g','Board-ready']],oNeeds:[['','No chasing']],oChamp:[['g','A brief for every Champion']],oPlan:[['','You decide']]});
['cEvery','cLead','cLive','cKeep','oMeet','oNeeds','oChamp','oPlan'].forEach(k=>{
 const hd=()=>{const [t,s]=XW[k];return H9('',t,s)};
 V8['xa_'+k]=()=>`<div class="f9-k x-k fco-k">${hd()}${XC[k]()}</div>`;
 V8['xb_'+k]=()=>`<div class="fco-col"><div class="fco-cc">${hd()}${XC[k]()}${(XCH[k]||[]).slice(0,2).map(([c,x],i)=>`<span class="mg-chip ${c} fco-k${i+1}">${x}</span>`).join('')}</div></div>`;
 V8['xc_'+k]=()=>{const [t,s]=XW[k];return WIN(null,`<div class="mg-h"><b>${t}</b>${s?`<span>${s}</span>`:''}</div>${XC[k]()}`)};
 delete V8['xcw_'+k];});
const FCO_MINI={cEvery:()=>`<div class="fco-mini">${MK9}<div><b>Nudge sent · Finance</b><span>14 people shown a faster way</span></div></div>`,
 oMeet:()=>`<div class="fco-mini"><span class="stk">${['shead','lead','ops'].map(p=>av(p)).join('')}</span><div><b>Shared with leadership</b><span>Opened by 5 of 6 leaders</span></div></div>`};
['cEvery','oMeet'].forEach(k=>{const base=V8['xb_'+k];V8['xb_'+k]=()=>base().replace('<div class="fco-col">','<div class="fco-col fco-has">'+FCO_MINI[k]())});
const FCO_prev=SEC.FEAT;
SEC.FEAT=()=>{const h=FCO_prev();return (dir==='c'||dir==='o')?h.replace('mg4 f7-dk','mg4 fco f7-dk').replace('<section class="zs f7 mgs">','<section class="zs f7 mgs fco-s">'):h};

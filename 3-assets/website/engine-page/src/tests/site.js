// usage: node r39/site.js <base> <tag>
const {chromium}=require('playwright');const base=process.argv[2],tag=process.argv[3];
(async()=>{const b=await chromium.launch();const rows=[];
for(const slug of ['measure-ai','ai-adoption','chief-ai-officer','ai-program'])for(const v of ['b','c'])for(const w of [1440,390]){
 const ctx=await b.newContext({viewport:{width:w,height:900}});const p=await ctx.newPage();const errs=[],bad=[];
 p.on('pageerror',e=>errs.push(e.message.slice(0,90)));p.on('console',m=>{if(m.type()==='error')errs.push('console:'+m.text().slice(0,90))});
 p.on('response',r=>{if(r.status()>=400&&!/linkedin|facebook|doubleclick|google/.test(r.url()))bad.push(r.status()+' '+r.url().slice(0,80))});
 let sent=null;await p.route('https://api.hsforms.com/**',r=>{sent=r.request().url();r.fulfill({status:200,body:'{}',headers:{'access-control-allow-origin':'*'}})});
 const res=await p.goto(`${base}/${slug}?v=${v}`,{waitUntil:'load',timeout:45000}).catch(e=>null);
 const st=res?res.status():'ERR',robots=res?res.headers()['x-robots-tag']:'';await p.waitForTimeout(1200);
 const info=await p.evaluate(()=>({dc:document.body.classList.contains('dc'),title:document.title,meta:!!document.querySelector('meta[name=robots][content*=noindex]'),secs:document.querySelectorAll('section').length,h1:(document.querySelector('.hero h2,[role=heading][aria-level="1"]')||{}).textContent?.trim().slice(0,40),ph:!!window.posthog,hs:!!document.cookie})).catch(()=>({}));
 const ok={};
 for(const [k,txt] of [['trial','Register for a free trial'],['walk','Book a walkthrough'],['data','How we handle your data']]){
  const el=p.locator(`text=${txt}`).filter({visible:true}).first();if(!(await el.count())){ok[k]='none';continue}
  await el.click({force:true}).catch(()=>{});await p.waitForTimeout(400);
  ok[k]=await p.evaluate(()=>!!document.querySelector('#r39.on, #r39 .on, .r39.on'))?'open':'NO';await p.keyboard.press('Escape');await p.waitForTimeout(400);}
 // submit through the form (HubSpot is mocked, so no contact is created)
 await p.locator('text=Book a walkthrough').filter({visible:true}).first().click({force:true}).catch(()=>{});await p.waitForTimeout(400);
 for(const [n,val] of [['first','Sam'],['last','Lee'],['email','sam@acme.com'],['company','Acme'],['title','COO']])await p.fill(`#r39 [name=${n}]`,val).catch(()=>{});
 await p.selectOption('#r39 [name=size]','1000+').catch(()=>{});await p.click('#r39 .r39-sub').catch(()=>{});await p.waitForTimeout(1200);
 const thanks=await p.locator('.r39-ok h2').textContent().catch(()=>null);
 const hscroll=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
 if(w===1440||v==='b'){const h=await p.evaluate(()=>document.body.scrollHeight);for(let y=0;y<h;y+=500){await p.evaluate(y=>scrollTo(0,y),y);await p.waitForTimeout(80)}await p.keyboard.press('Escape');await p.waitForTimeout(1200);await p.evaluate(()=>scrollTo(0,0));await p.screenshot({path:`${require("path").join(__dirname,"shots")}/${tag}_${slug}_${v}_${w}.png`,fullPage:true});}
 const row={slug,v,w,st,robots,dc:info.dc,title:info.title,metaNoindex:info.meta,secs:info.secs,hero:info.h1,posthog:info.ph,...ok,form:sent?sent.split('/').slice(-1)[0].slice(0,8):'none',thanks:!!thanks,hscroll,errs:errs.slice(0,3),bad:bad.slice(0,3)};rows.push(row);console.log(JSON.stringify(row));
 await ctx.close();}
console.log(JSON.stringify(rows));await b.close();})();

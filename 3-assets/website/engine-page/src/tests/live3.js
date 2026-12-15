const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const out=[];
for(const s of ['measure-ai','ai-adoption','chief-ai-officer','ai-program'])for(const v of ['b','c'])for(const w of [1440,390]){
const ctx=await b.newContext({viewport:{width:w,height:900}});const pg=await ctx.newPage();
await pg.goto(`https://mindstone.com/${s}?v=${v}`,{waitUntil:'load',timeout:60000});await pg.waitForTimeout(1500);
const r=await pg.evaluate(()=>{const f=document.querySelector('#film');const sec=[...document.querySelectorAll('section')].map(x=>x.id||x.className.split(' ')[1]||'');const i=sec.indexOf('film');
const nav=document.querySelector('.field > .nav');const hdr=document.querySelector('header');const ftr=document.querySelector('footer');
return{film:!!f,h2:f&&f.querySelector('h2').textContent,src:f&&f.querySelector('source').getAttribute('src'),next:sec[i+1],pageNavHidden:!nav||getComputedStyle(nav).display==='none',header:!!hdr&&hdr.getBoundingClientRect().height>0,footer:!!ftr,faqH:document.querySelector('.fq h2')?.textContent,sw:document.documentElement.scrollWidth}});
await pg.click('.film-play');await pg.waitForTimeout(3500);r.t=await pg.evaluate(()=>document.querySelector('#film video').currentTime);
const tabs=await pg.$$('.fq-nav [role=tab]');await tabs[1].click();await pg.waitForTimeout(300);r.faq=await pg.evaluate(()=>[...document.querySelectorAll('.fq-g')].map(g=>g.hidden?0:1).join(''));
if(w===1440&&s==='measure-ai'){await pg.evaluate(()=>scrollTo(0,0));await pg.waitForTimeout(400);await pg.screenshot({path:`${require("path").join(__dirname,"shots")}/l3_${v}_top.png`});const ft=await pg.$('footer');if(ft)await ft.screenshot({path:`${require("path").join(__dirname,"shots")}/l3_${v}_foot.png`});const fl=await pg.$('#film');await fl.scrollIntoViewIfNeeded();await pg.waitForTimeout(300);}
console.log(s,v,w,JSON.stringify(r));await ctx.close()}await b.close()})();

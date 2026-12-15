const {chromium}=require('playwright');const fs=require('fs');(async()=>{const b=await chromium.launch();
const html=fs.readFileSync(process.argv[2]||require('path').join(__dirname,'../index.html'),'utf8');
const p=await b.newPage({viewport:{width:1200,height:900}});
p.on('console',m=>{if(['error','warning'].includes(m.type()))console.log('CONSOLE',m.type(),m.text().slice(0,200))});
p.on('pageerror',e=>console.log('PAGEERR',e.message));
await p.setContent(`<iframe id=f sandbox="allow-scripts" style="width:1200px;height:900px"></iframe>`);
await p.$eval('#f',(f,h)=>f.srcdoc=h,html);
await p.waitForTimeout(2500);
const fr=p.frames()[1];

await fr.click('#des button:has-text("C ·")');await fr.click('#dirs button:has-text("Owner")');for(const d of ["Measurement","Intervention","Chief AI"]){await fr.click(`#dirs button:has-text("${d}")`);await p.waitForTimeout(500)};await fr.click(".hsel button");await fr.evaluate(()=>scrollTo(0,99999));await p.waitForTimeout(1500);console.log("done");
await b.close()})();

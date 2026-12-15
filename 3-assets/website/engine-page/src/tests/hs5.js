const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
for(const [f,btn] of [['measure-ai-c','Book a walkthrough'],['ai-program-b','Register for a free trial']]){const p=await b.newPage({viewport:{width:1440,height:900}});
let sent=null;await p.route('https://api.hsforms.com/**',r=>{sent=JSON.parse(r.request().postData());r.fulfill({status:200,body:'{}',headers:{'access-control-allow-origin':'*'}})});
await p.goto('file://'+require('path').join(__dirname,'../../live/replit/')+'/'+f+'.html');await p.waitForTimeout(600);
await p.locator('text='+btn).filter({visible:true}).first().click({force:true});await p.waitForTimeout(300);
for(const [n,v] of [['first','Sam'],['last','Lee'],['email','sam@acme.com'],['company','Acme'],['title','COO']])await p.fill(`[name=${n}]`,v);
await p.selectOption('[name=size]','1000+');await p.click('.r39-sub');await p.waitForTimeout(600);
console.log(f,(sent.fields.find(x=>x.name==='form_source')||{}).value);await p.close()}await b.close()})();

const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();for(const W of [1440,390]){const p=await b.newPage({viewport:{width:W,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').join(__dirname,'../index.html'));await p.waitForTimeout(500);
for(const d of 'mico')for(const k of [0,1,2]){const r=await p.evaluate(([d,k])=>{dir=d;HEROPICK[d]=k;show();const pg=document.querySelector('.page');const over=[...pg.querySelectorAll('*')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.right>innerWidth+1&&!e.closest('.n5-ml,.xd-tl,.tabs2,.n5-field')}).length;return {h:pg.scrollHeight,over,sw:document.documentElement.scrollWidth}},[d,k]);console.log(W,d,k,JSON.stringify(r))}
console.log('errors',errs);await p.close()}await b.close()})();

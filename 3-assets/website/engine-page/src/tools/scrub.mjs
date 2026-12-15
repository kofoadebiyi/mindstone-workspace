// Make a production copy: drop internal notes and code comments, set title/meta/noindex.
import {readFileSync,writeFileSync} from 'fs';import {transformSync} from 'esbuild';
const [,,inp,out,title,desc]=process.argv;let s=readFileSync(inp,'utf8');
s=s.replace(/src:'[^']*(Kofo|Sales Reference|onfirm|cleared|llms\.txt)[^']*'/g,"src:''");
s=s.replace(/<small class="demo">Source: \$\{[a-z0-9]+\.src\}<\/small>/g,'');
s=s.replace(/<span class="demo">Locked hero options for this direction\.<\/span>/g,'');
s=s.replace(/<!--[\s\S]*?-->/g,m=>/^<!--\s*\[if/.test(m)?m:'');
s=s.replace(/<script>([\s\S]*?)<\/script>/g,(m,c)=>'<script>'+transformSync(c,{loader:'js',minifyWhitespace:true,legalComments:'none'}).code+'</script>');
s=s.replace(/<style>([\s\S]*?)<\/style>/g,(m,c)=>'<style>'+transformSync(c,{loader:'css',minifyWhitespace:true}).code+'</style>');
s=s.replace(/<title>[^<]*<\/title>/,`<title>${title}</title><meta name="description" content="${desc}"><meta name="robots" content="noindex, nofollow"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}">`);
writeFileSync(out,s);
for(const w of ['Kofo','Sales Reference','onfirm','TODO','/*'])console.log(w,(s.match(new RegExp(w.replace(/[/*]/g,'\\$&'),'g'))||[]).length);
console.log('bytes',s.length);

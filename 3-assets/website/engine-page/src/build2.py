import sys,os,glob
import subprocess,glob as _g,sys as _s
_bad=[f for f in sorted(_g.glob('parts/*.js')+_g.glob('pre/*.js')) if subprocess.run(['node','--check',f],capture_output=True).returncode]
if _bad: print('BUILD STOPPED, syntax error in:',_bad); _s.exit(1)

import os as _os;S=_os.path.dirname(_os.path.abspath(__file__))+'/'
_a=sys.argv[1:];PARTS=None;OUT=S+'../index.html'
if '--parts' in _a: PARTS=_a[_a.index('--parts')+1].split(',')
if '--out' in _a: OUT=_a[_a.index('--out')+1]
_pf=sorted(glob.glob(S+'parts/*.js')) if PARTS is None else [S+'parts/'+p+'.js' for p in PARTS if p]
_pf=[p for p in _pf if os.path.exists(p)]
PJS='\n'.join('/* part: '+os.path.basename(p)+' */\n'+open(p).read() for p in _pf)
PCSS='\n'.join(open(p[:-3]+'.css').read() for p in _pf if os.path.exists(p[:-3]+'.css'))
L=open(S+'old.html').read().split('\n')
g=lambda a,b:'\n'.join(L[a-1:b])
herocss=g(6,220)
chrome=g(221,226)+'\n'+L[233]+'\n'+L[248]+'\n'+L[370]
hj=g(386,782).replace('<p class="lede">${o.s}</p>','<p class="lede">${o.s.replace(/<br>/g,\' <br>\')}</p>')
assert "' <br>'" in hj and hj.strip().endswith('}')
lede='.hero .lede{max-width:1000px;text-wrap:balance}.hero .lede br{display:none}@media(max-width:760px){.hero .lede br{display:inline}.hero .lede{text-wrap:pretty}}'
out=f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Engine test: page draft</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&family=Newsreader:opsz,wght@6..72,500&display=swap" rel="stylesheet">
<style>
{herocss}
{chrome}
{open(S+'v2.css').read()+open(S+'v3.css').read()}
{PCSS}
{lede}
</style></head><body>
<div class="top">
 <h1>Engine test: page draft</h1>
 <p>The full page under the locked hero, told as one story through one demo company. Direction swaps the message for the test angle; Design swaps B (Mindstone brand) and C (navy and ivory). Product views use the fictional Tarrowline demo company.</p>
 <div class="dirs" id="dirs"><span>Direction</span></div>
 <div class="dirs" id="des" style="padding-bottom:20px"><span>Design</span><button data-v="b">B · Mindstone brand</button><button data-v="c">C · Navy &amp; ivory</button></div>
</div>
<div class="wrap" id="board"></div>
<script>
{hj}
</script>
<script>
{''.join(open(S+'pre/'+f).read() for f in sorted(os.listdir(S+'pre')))}{open(S+'v3.js').read().replace('/*PARTS*/',PJS)}
</script></body></html>'''

import base64,re as _re,json as _json
_L={}
for _f in ['qima','devolutions','epignosis','memrise','risk-ledger']:
    _svg=open(S+'../img/'+_f+'.svg').read()
    _svg=_re.sub(r'<metadata>.*?</metadata>','',_svg,flags=_re.S)
    _L[_f]='data:image/svg+xml;base64,'+base64.b64encode(_svg.encode()).decode()
    out=out.replace('src="img/'+_f+'.svg"','src="'+_L[_f]+'"')
out=out.replace('<script>','<script>window.LOGOSRC='+_json.dumps(_L)+';</script><script>',1)
open(OUT,'w').write(out)

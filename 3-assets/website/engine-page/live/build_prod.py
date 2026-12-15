# Production build: one direction, Kofo's section picks, one design, no review chrome.
# usage: python3 build_prod.py <dir m|i|c|o> <design b|c> [out]
import sys,json
S='/tmp/claude-0/s/021253971849/scratchpad/'
PICKS={ # Kofo, 14 Dec 2026. 0=A 1=B 2=C
 'm':{'hero':1,'feat':1,'proof':0,'how':1,'who':1,'faq':1},
 'i':{'hero':1,'feat':1,'proof':1,'how':2,'who':0,'faq':1},
 'c':{'hero':2,'feat':2,'proof':1,'how':1,'who':0,'faq':2},
 'o':{'hero':2,'feat':2,'proof':1,'how':1,'who':0,'faq':2},
}
LABEL={'m':'Measure AI page','i':'AI adoption page','c':'Chief AI Officer page','o':'AI owner page'}
D=sys.argv[1];DES=sys.argv[2];OUT=sys.argv[3] if len(sys.argv)>3 else S+f'prod/{D}_{DES}.html'
pk=PICKS[D]
src=open(S+'build2.py').read();v3=open(S+'v3.js').read()
v3=v3.replace("let dir='m',des='b',NOTES=false;",f"let dir='{D}',des='{DES}',NOTES=false;const PROD_PICK={json.dumps({k:v for k,v in pk.items() if k!='hero'})};",1)
v3=v3.replace("const HEROPICK={m:1,i:1,c:0,o:0};",f"const HEROPICK={{m:1,i:1,c:0,o:0,{D}:{pk['hero']}}};",1)
v3=v3.replace("const pk=s=>Math.min(HEROPICK[dir],2);","const pk=s=>(s in PROD_PICK?PROD_PICK[s]:Math.min(HEROPICK[dir],2));",1)
v3=v3.replace("if(h[0]&&'mico'.includes(h[0]))dir=h[0];if(h[1]==='c')des='c'",'',1)
assert v3.count('PROD_PICK')==3,v3.count('PROD_PICK')
open(S+'prod/v3_prod.js','w').write(v3)
pj=open(S+'prod/zzzz_prod.js').read().replace('Measure AI page',LABEL[D]).replace('VERSION_X','Version '+DES.upper())
open(S+'prod/_prod_part.js','w').write(pj)
src=src.replace("open(S+'v3.js').read()","open(S+'prod/v3_prod.js').read()")
src=src.replace("_pf=[p for p in _pf if os.path.exists(p)]","_pf=[p for p in _pf if os.path.exists(p)]+[S+'prod/_prod_part.js']")
import shutil;shutil.copy(S+'prod/zzzz_prod.css',S+'prod/_prod_part.css')
src=src.replace("OUT='/home/user/mindstone-workspace/3-assets/website/engine-page/index.html'","OUT=%r"%OUT)
sys.argv=[sys.argv[0]];exec(compile(src,'build2','exec'))
print('built',OUT)

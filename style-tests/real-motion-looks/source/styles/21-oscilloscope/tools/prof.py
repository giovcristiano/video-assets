import sys, pathlib
from playwright.sync_api import sync_playwright
d=pathlib.Path(__file__).resolve().parent.parent
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome',args=['--allow-file-access-from-files'])
    pg=b.new_page(viewport=dict(width=2560,height=1440))
    pg.goto((d/'index.html').as_uri()+'?render=1'); pg.wait_for_function('!!window.__draw',timeout=60000); pg.evaluate('window.__ready')
    r=pg.evaluate('''()=>{const S=window.SCOPE;const acc={};for(const k of ['drawPanel','renderBeam','glass','post','graticule','hand']){const f=S[k];S[k]=function(...a){const s=performance.now();const r=f.apply(this,a);acc[k]=(acc[k]||0)+performance.now()-s;return r;}}
      const ctx=document.getElementById('stage').getContext('2d');let n=0;for(let t=0;t<65;t+=1){window.__draw(t);ctx.getImageData(0,0,1,1);n++;} for(const k in acc) acc[k]/=n; return acc;}''')
    print(r); b.close()

import sys, pathlib
from playwright.sync_api import sync_playwright
d=pathlib.Path(__file__).resolve().parent.parent
res=sys.argv[1] if len(sys.argv)>1 else '1440'
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome',args=['--allow-file-access-from-files'])
    pg=b.new_page(viewport=dict(width=2560,height=1440))
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto((d/'index.html').as_uri()+'?render=1'+('&res=720' if res=='720' else ''))
    pg.wait_for_function('!!window.__draw',timeout=60000); pg.evaluate('window.__ready')
    r=pg.evaluate('''()=>{const o=[];for(let t=0;t<65.4;t+=0.5){const s=performance.now();window.__draw(t);document.getElementById('stage').getContext('2d').getImageData(0,0,1,1);o.push([t,performance.now()-s]);}return o;}''')
    r.sort(key=lambda x:-x[1]); print('slowest',[(round(a,1),round(b)) for a,b in r[:8]]); print('mean',sum(x[1] for x in r)/len(r))
    for e in errs[:10]: print('ERR',e)
    b.close()

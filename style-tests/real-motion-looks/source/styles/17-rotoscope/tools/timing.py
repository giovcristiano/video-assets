import sys, pathlib, time
from playwright.sync_api import sync_playwright
d=pathlib.Path(__file__).resolve().parent.parent
step=float(sys.argv[1]) if len(sys.argv)>1 else 0.5
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome',args=['--allow-file-access-from-files'])
    pg=b.new_page(viewport=dict(width=2560,height=1440))
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto((d/'index.html').as_uri()+'?render=1'); pg.wait_for_function('!!window.__draw',timeout=60000)
    res=pg.evaluate('''(step)=>{const o=[];for(let t=0;t<65.4;t+=step){const s=performance.now();window.__draw(t);document.getElementById('stage').getContext('2d').getImageData(0,0,1,1);o.push([t,performance.now()-s]);}return o;}''',step)
    res.sort(key=lambda r:-r[1]); print([(round(t,2),round(ms)) for t,ms in res[:12]]); print(errs[:3]); b.close()

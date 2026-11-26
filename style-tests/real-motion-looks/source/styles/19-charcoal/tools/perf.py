import sys, pathlib, time
from playwright.sync_api import sync_playwright
d = pathlib.Path(__file__).resolve().parent.parent
res = sys.argv[1] if len(sys.argv)>1 else '1440'
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome', args=['--allow-file-access-from-files'])
    W = 2560 if res=='1440' else 1280
    pg = b.new_page(viewport=dict(width=W, height=W*9//16))
    pg.on('pageerror', lambda e: print('ERR', e))
    pg.goto((d / 'index.html').as_uri() + '?render=1' + ('&res=720' if res=='720' else ''))
    pg.wait_for_function('!!window.__draw', polling=200, timeout=60000)
    r = pg.evaluate('''(()=>{const cv=document.getElementById('stage').getContext('2d');const out=[];for(let t0=0;t0<65.4*2;t0+=1.3){const t=t0%65.4;const a=performance.now();__draw(t);cv.getImageData(0,0,1,1);out.push([t.toFixed(1),Math.round(performance.now()-a)])}return out})()''')
    r.sort(key=lambda x:-x[1]); print(r[:8])
    b.close()

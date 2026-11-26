import sys, pathlib
from playwright.sync_api import sync_playwright
d=pathlib.Path(__file__).resolve().parent
q=sys.argv[1]; out=sys.argv[2]
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome',args=['--allow-file-access-from-files'])
    pg=b.new_page(viewport=dict(width=1920,height=1080))
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
    pg.goto((d/(sys.argv[3] if len(sys.argv)>3 else 'dev.html')).as_uri()+'?'+q)
    try: pg.wait_for_function('window.__done',timeout=30000)
    except Exception as e: print('timeout',errs)
    pg.screenshot(path=str(d.parent/'qa'/out),type='jpeg',quality=80)
    print(errs[:5]); b.close()

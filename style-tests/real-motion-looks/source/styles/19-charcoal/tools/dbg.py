import sys, pathlib, time
from playwright.sync_api import sync_playwright
d = pathlib.Path(__file__).resolve().parent.parent
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome', args=['--allow-file-access-from-files'])
    pg = b.new_page(viewport=dict(width=1280, height=720))
    pg.on('pageerror', lambda e: print('ERR', e))
    pg.on('console', lambda m: print('CON', m.type, m.text))
    pg.goto((d / 'index.html').as_uri() + '?render=1&res=720')
    t0=time.time()
    for i in range(60):
        if pg.evaluate('!!window.__draw'): break
        time.sleep(0.5)
    print('ready', time.time()-t0)
    for expr in sys.argv[1:]:
        print(expr, '->', pg.evaluate(expr))
    b.close()

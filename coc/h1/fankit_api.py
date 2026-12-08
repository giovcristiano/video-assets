"""Find how the fan kit's asset library lists its files (Frontify): log API calls with bodies.  python h1/fankit_api.py"""
import sys, json
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1600, 'height': 1200}); log = []
    def on(r):
        u = r.url
        if 'fankit.supercell.com' in u and ('/api/' in u or 'graphql' in u) and not any(x in u for x in ('font', 'tracking', 'csrf', 'stylesheet')):
            try: body = r.text()[:1500]
            except Exception as e: body = str(e)
            log.append((r.request.method, u, (r.request.post_data or '')[:1500], body))
    pg.on('response', on)
    pg.goto('https://fankit.supercell.com/clashofclans', wait_until='networkidle', timeout=60000); pg.wait_for_timeout(3000)
    for m, u, pd, body in log: print(m, u); print('   POST', pd); print('   RESP', body[:700]); print()
    print(pg.eval_on_selector_all('input', 'e => e.map(x => [x.type, x.placeholder, x.name])'))
    b.close()

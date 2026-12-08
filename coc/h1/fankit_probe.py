"""Dump what the Supercell fan kit (fankit.supercell.com, a Frontify site) links to: page links and image URLs.  python h1/fankit_probe.py [url]"""
import sys, json
from playwright.sync_api import sync_playwright
url = sys.argv[1] if len(sys.argv) > 1 else 'https://fankit.supercell.com/'
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1600, 'height': 1200}); reqs = []
    pg.on('response', lambda r: reqs.append(r.url) if any(x in r.url for x in ('.jpg', '.png', '.webp', 'frontify-enterprise-files', '/api/')) else None)
    pg.goto(url, wait_until='networkidle', timeout=60000); pg.wait_for_timeout(4000)
    for _ in range(8): pg.mouse.wheel(0, 2500); pg.wait_for_timeout(700)
    links = pg.eval_on_selector_all('a', 'els => els.map(e => [e.innerText.trim().slice(0,60), e.href])')
    imgs = pg.eval_on_selector_all('img', 'els => els.map(e => [e.alt, e.currentSrc || e.src, e.naturalWidth, e.naturalHeight])')
    print('TITLE', pg.title()); print('TEXT', pg.inner_text('body')[:3000])
    print('LINKS'); [print(' ', l) for l in links]
    print('IMGS'); [print(' ', i) for i in imgs]
    print('REQS'); [print(' ', r[:300]) for r in sorted(set(reqs))[:150]]
    pg.screenshot(path='/dev/shm/tg/coc/fankit.png'); b.close()

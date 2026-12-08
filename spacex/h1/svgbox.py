"""Measure where the drawing sits inside each icon file's view box, so a wide wordmark stored in a square file can be shown at its real size.  python3 h1/svgbox.py  -> rm/src/svgbox.json"""
import json, os, glob
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); out = {}
with sync_playwright() as p:
    br = p.chromium.launch(); pg = br.new_page()
    for f in sorted(glob.glob(f'{R}/rm/public/svg/si-*.svg')):
        svg = open(f).read(); pg.set_content(f'<html><body>{svg}</body></html>')
        b = pg.evaluate("() => { const s = document.querySelector('svg'); const vb = s.viewBox.baseVal; const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); [...s.children].forEach(c => g.appendChild(c)); s.appendChild(g); const q = g.getBBox(); return [q.x, q.y, q.width, q.height, vb.width || 24, vb.height || 24]; }")
        out[os.path.basename(f)[:-4]] = [round(v, 3) for v in b]
    br.close()
json.dump(out, open(f'{R}/rm/src/svgbox.json', 'w')); print({k: v for k, v in out.items() if v[2] / max(.01, v[3]) > 2.2})

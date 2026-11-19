"""Captures of entries on a first-party page that are reached by an anchor:  python3 h1/anchcap.py <url> <anchor>=<name> ...   (two views per entry: <name>.png and <name>_b.png one screen further down)"""
import sys, os, json, datetime
import numpy as np
from PIL import Image
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); url = sys.argv[1]
C = json.load(open(f'{ROOT}/h1/caps.json')); L = json.load(open(f'{ROOT}/h1/caps_log.json'))
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': int(os.environ.get('VW', 1600)), 'height': int(os.environ.get('VH', 900))}, device_scale_factor=float(os.environ.get('DSF', 1.5)))
    pg.goto(url, wait_until='domcontentloaded', timeout=45000); pg.wait_for_timeout(7000)
    for a in sys.argv[2:]:
        anc, name = a.split('=')
        ok = pg.evaluate("(id) => { const e = document.getElementById(id) || document.querySelector(`[name='${id}']`); if (!e) return false; e.scrollIntoView({block: 'start'}); window.scrollBy(0, -90); return true; }", anc)
        if not ok: print('no anchor', anc); continue
        pg.wait_for_timeout(3500); txt = pg.evaluate("(id) => { const e = document.getElementById(id); return (e.innerText || e.parentElement.innerText || '').slice(0, 700); }", anc)
        for suf in (('',) if os.environ.get('ONE') else ('', '_b')):
            tmp = f'/tmp/anch_{name}{suf}.png'; pg.screenshot(path=tmp); im = Image.open(tmp).convert('RGB'); a_ = np.array(im.convert('L'))
            if a_.std() >= 6:
                im.save(f'{ROOT}/rm/public/a/shots/{name}{suf}.png'); C[name + suf] = dict(hl={}, w=im.width, h=im.height)
                L[name + suf] = dict(url=f'{url}#{anc}', title=pg.title(), captured=datetime.datetime.now(datetime.UTC).strftime('%Y-%m-%d %H:%M UTC'), note='first-party page, viewport capture with pictures', via='headless Chromium')
            pg.mouse.wheel(0, 780); pg.wait_for_timeout(2500)
        print('==', name, '|', ' '.join(txt.split())[:600])
    b.close()
open(f'{ROOT}/h1/caps.json', 'w').write(json.dumps(C, indent=1)); open(f'{ROOT}/h1/caps_log.json', 'w').write(json.dumps(L, indent=1))

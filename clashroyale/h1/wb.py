"""Plain captures of archived pages (Wayback Machine): full page as rendered, the archive's own toolbar hidden.  python3 h1/wb.py
-> dl/wb/<name>.png. Cropping and highlight boxes are done afterwards (h1/caps.json)."""
import os, sys, json
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT = f'{ROOT}/dl/wb'; os.makedirs(OUT, exist_ok=True)
P = [('rbx2005', 'https://web.archive.org/web/20050624075917/http://www.roblox.com:80/', 1100),
     ('rbx2006', 'https://web.archive.org/web/20061004041800/http://roblox.com:80/', 1100),
     ('rbx2007', 'https://web.archive.org/web/20070305212221/http://www.roblox.com:80/', 1100),
     ('krev1996', 'https://web.archive.org/web/19961108215505/http://krev.com:80/', 900),
     ('krbg1998', 'https://web.archive.org/web/19981205110438/http://www.krev.com:80/company/corporate_background.html', 900),
     ('krteam1999', 'https://web.archive.org/web/19990218035654/http://krev.com:80/company/management_team.html', 900),
     ('ip1999', 'https://web.archive.org/web/19990125100248/http://www.interactivephysics.com:80/', 900),
     ('ipdst', 'https://web.archive.org/web/2024/https://www.design-simulation.com/IP/', 1200),
     ('blog200708', 'https://web.archive.org/web/20120108081644/http://blog.roblox.com:80/2007/08/', 1100),
     ('tribute', 'https://web.archive.org/web/20130215042704/http://blog.roblox.com:80/2013/02/in-memory-of-erik-cassel/', 1100),
     ('stub_roblox', 'https://web.archive.org/web/20040825154659/http://www.roblox.com:80/', 1100),
     ('about2007', 'https://web.archive.org/web/20070101184234/http://roblox.com:80/info/About.aspx', 1100)]
want = sys.argv[1:]
with sync_playwright() as p:
    b = p.chromium.launch(); log = {}
    for name, url, w in P:
        if want and name not in want: continue
        pg = b.new_page(viewport={'width': w, 'height': 900}, device_scale_factor=2)
        try:
            pg.goto(url, wait_until='load', timeout=90000); pg.wait_for_timeout(2500)
            pg.add_style_tag(content='#wm-ipp-base,#wm-ipp,#donato,#wm-ipp-print{display:none!important}')
            pg.screenshot(path=f'{OUT}/{name}.png', full_page=True); log[name] = dict(url=url, final=pg.url, title=pg.title()); print(name, 'ok', pg.title()[:60], flush=True)
        except Exception as e: print(name, 'FAILED', str(e)[:120], flush=True)
        pg.close()
    json.dump(log, open(f'{OUT}/log.json', 'w'), indent=1); b.close()

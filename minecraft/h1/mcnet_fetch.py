"""Runs on a GitHub Actions runner (open network): Mojang's own article pictures from minecraft.net (sitemap -> article pages -> og:image and
in-article images), kept only when 1600 px wide or more. Lands in out/mcnet with index.json (file, url, article, title, date)."""
import json, os, re, sys, time, html, urllib.request, io
from PIL import Image
OUT = 'out/mcnet'; os.makedirs(OUT, exist_ok=True)
UA = {'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36'}
def get(u, t=60):
    for k in range(3):
        try: return urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=t).read()
        except Exception as e: print('retry', k, u[:120], e, flush=True); time.sleep(4 * (k + 1))
    return b''
locs = []
for sm in ('https://www.minecraft.net/en-us/sitemap.xml', 'https://www.minecraft.net/sitemap.xml'):
    x = get(sm).decode('utf8', 'ignore'); subs = re.findall(r'<loc>([^<]+)</loc>', x); print(sm, len(subs), flush=True)
    for s in subs:
        if s.endswith('.xml'): locs += re.findall(r'<loc>([^<]+)</loc>', get(s).decode('utf8', 'ignore'))
        else: locs.append(s)
    if locs: break
arts = sorted({l for l in locs if '/en-us/article/' in l}); print('articles', len(arts), flush=True)
KEY = re.compile(r'update|snapshot|release|java-edition|bedrock|trailer|minecon|minecraft-live|caves|cliffs|nether|village|pillage|aquatic|wild|trails|tricky|garden|copper|biome|beta|alpha|pocket|console|xbox|playstation|anniversary|birthday|education|legends|dungeons|earth|vibrant|realms|marketplace|build|world|explore|mob|dragon|end-', re.I)
arts = [a for a in arts if KEY.search(a)]; print('kept articles', len(arts), flush=True)
idx = []; seen = set(); t0 = time.time()
for i, a in enumerate(arts):
    if len(idx) >= 420 or time.time() - t0 > 2700: break
    h = get(a, 30).decode('utf8', 'ignore')
    if not h: continue
    tt = html.unescape((re.search(r'<meta property="og:title" content="([^"]*)"', h) or re.search(r'<title>([^<]*)', h) or [None, ''])[1])
    dt = (re.search(r'"(?:datePublished|publishDate|published_time)"\s*:\s*"([0-9-]{10})', h) or re.search(r'article:published_time" content="([0-9-]{10})', h) or [None, ''])[1]
    us = re.findall(r'og:image" content="([^"]+)"', h) + re.findall(r'(?:src|data-src|srcset)="(/content/dam/[^" ,?]+\.(?:jpg|jpeg|png))', h) + re.findall(r'"(https://www\.minecraft\.net/content/dam/[^" ,?]+\.(?:jpg|jpeg|png))', h)
    n = 0
    for u in us:
        u = html.unescape(u); u = u if u.startswith('http') else 'https://www.minecraft.net' + u; u = u.split('?')[0]
        if u in seen or re.search(r'logo|icon|avatar|badge|thumb|_\d{2,3}x\d{2,3}|header-small|button', u, re.I): continue
        seen.add(u); b = get(u, 60)
        if len(b) < 60000: continue
        try: im = Image.open(io.BytesIO(b)); w, hh = im.size
        except Exception: continue
        if w < 1600 or hh < 800 or w / hh > 2.0: continue
        f = f'm{len(idx):03d}.jpg'; im.convert('RGB').save(f'{OUT}/{f}', quality=90)
        idx.append(dict(file=f, url=u, article=a, title=tt, date=dt, w=w, h=hh)); n += 1; print('ok', f, w, hh, dt, tt[:60], flush=True)
        if n >= 6: break
    time.sleep(.5)
json.dump(idx, open(f'{OUT}/index.json', 'w'), indent=1, ensure_ascii=False); print('total', len(idx))

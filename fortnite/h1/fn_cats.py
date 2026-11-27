"""Commons category crawl for the picture rework: every free-licence file 1400 px or wider under a few root categories.
  python3 h1/fn_cats.py "Category:Fortnite" "Category:Epic Games" ...  -> h1/commons_cats.tsv (width, height, licence, artist, category, title)"""
import sys, json, time, re, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from commons import api, clean, ROOT
seen_c, seen_f, rows = set(), set(), []
def members(cat, typ):
    out, cont = [], {}
    while True:
        r = api({'action': 'query', 'list': 'categorymembers', 'cmtitle': cat, 'cmtype': typ, 'cmlimit': 500, **cont}); out += [m['title'] for m in r['query']['categorymembers']]
        if 'continue' not in r: return out
        cont = r['continue']; time.sleep(1)
def crawl(cat, depth):
    if cat in seen_c or depth < 0: return
    seen_c.add(cat); files = [f for f in members(cat, 'file') if re.search(r'\.(jpe?g|png)$', f, re.I) and f not in seen_f]; time.sleep(1)
    for i in range(0, len(files), 40):
        r = api({'action': 'query', 'titles': '|'.join(files[i:i + 40]), 'prop': 'imageinfo', 'iiprop': 'size|extmetadata'}); time.sleep(1.5)
        for pg in r['query']['pages'].values():
            if 'imageinfo' not in pg: continue
            ii = pg['imageinfo'][0]; m = ii.get('extmetadata', {}); lic = clean(m.get('LicenseShortName', {}).get('value')); seen_f.add(pg['title'])
            if ii['width'] >= 1400 and re.search(r'(CC0|CC BY|Public domain|PD)', lic, re.I) and 'NC' not in lic and 'ND' not in lic: rows.append((ii['width'], ii['height'], lic, clean(m.get('Artist', {}).get('value'))[:40], cat[9:], pg['title']))
    print(cat, len(files), 'files,', len(rows), 'kept so far', flush=True)
    if depth > 0:
        for sub in members(cat, 'subcat'): time.sleep(1); crawl(sub, depth - 1)
for root in sys.argv[1:]:
    d = 2
    if '=' in root: root, d = root.split('='); d = int(d)
    try: crawl(root, d)
    except SystemExit as e: print('stopped at', root, e)
    open(f'{ROOT}/h1/commons_cats.tsv', 'w').write('\n'.join('\t'.join(map(str, r)) for r in rows) + '\n')

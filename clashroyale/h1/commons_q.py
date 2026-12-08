"""Many Commons searches, one API call each (generator=search + imageinfo), landscape free-licence photographs wide enough for full frame.   python3 h1/commons_q.py queries.txt > found.txt"""
import sys, re, time
sys.path.insert(0, __import__('os').path.dirname(__file__))
from commons import api, clean
for q in [l.strip() for l in open(sys.argv[1]) if l.strip()]:
    cat = q.startswith('cat:')
    try:
        p = {'action': 'query', 'prop': 'imageinfo', 'iiprop': 'size|extmetadata|mime'}
        p.update({'generator': 'categorymembers', 'gcmtitle': 'Category:' + q[4:], 'gcmtype': 'file', 'gcmlimit': 120} if cat else {'generator': 'search', 'gsrsearch': q, 'gsrnamespace': 6, 'gsrlimit': 40})
        r = api(p)
    except SystemExit as e: print('###', q, 'FAILED', e, flush=True); time.sleep(40); continue
    out = []
    for pg in sorted((r.get('query', {}).get('pages', {}) or {}).values(), key=lambda x: x.get('index', 0)):
        ii = (pg.get('imageinfo') or [{}])[0]; m = ii.get('extmetadata', {}); lic = clean(m.get('LicenseShortName', {}).get('value'))
        if ii.get('width', 0) >= 1500 and ii['width'] > ii['height'] * 1.1 and re.search(r'(CC0|CC BY|Public domain|PD)', lic, re.I) and 'NC' not in lic and 'ND' not in lic and re.search(r'\.jpe?g$', pg['title'], re.I):
            out.append(f"{ii['width']}x{ii['height']}|{lic}|{clean(m.get('Artist', {}).get('value'))[:24]}|{clean(m.get('DateTimeOriginal', {}).get('value'))[:10]}|{pg['title']}")
    print('###', q, len(out)); print('\n'.join(out[:int(sys.argv[2]) if len(sys.argv) > 2 else 12]), flush=True); time.sleep(7)

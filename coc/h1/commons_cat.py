"""List a Commons category's landscape photographs wide enough for full frame, with licence and author.   python3 h1/commons_cat.py "<Category name>" [n]"""
import sys, re
sys.path.insert(0, __import__('os').path.dirname(__file__))
from commons import api, clean
cat = sys.argv[1]; n = int(sys.argv[2]) if len(sys.argv) > 2 else 14
r = api({'action': 'query', 'generator': 'categorymembers', 'gcmtitle': 'Category:' + cat, 'gcmtype': 'file', 'gcmlimit': 200, 'prop': 'imageinfo', 'iiprop': 'size|extmetadata|mime'})
out = []
for pg in (r.get('query', {}).get('pages', {}) or {}).values():
    ii = (pg.get('imageinfo') or [{}])[0]; m = ii.get('extmetadata', {}); lic = clean(m.get('LicenseShortName', {}).get('value'))
    if ii.get('width', 0) >= 1900 and ii['width'] > ii['height'] * 1.15 and re.search(r'(CC0|CC BY|Public domain|PD)', lic, re.I) and 'NC' not in lic and 'ND' not in lic and re.search(r'\.jpe?g$', pg['title'], re.I):
        out.append(f"{ii['width']}x{ii['height']}|{lic}|{clean(m.get('Artist', {}).get('value'))[:28]}|{clean(m.get('DateTimeOriginal', {}).get('value'))[:10]}|{pg['title']}")
print('###', cat, len(out)); print('\n'.join(out[:n]))

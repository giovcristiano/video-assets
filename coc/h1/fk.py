"""Search the fan kit index, or fetch assets.   python h1/fk.py s '<regex>' [n] [exclude]   |   python h1/fk.py get key=Exact_Title[@width] ...   (jpg for opaque, png kept for sprites: key starting s_)"""
import json, re, sys, os, subprocess
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); A = json.load(open(f'{ROOT}/h1/fankit_raw.json'))
if sys.argv[1] == 's':
    p = sys.argv[2]; n = int(sys.argv[3]) if len(sys.argv) > 3 else 25; ex = sys.argv[4] if len(sys.argv) > 4 else None
    r = [x for x in A if re.search(p, x['title'], re.I) and not (ex and re.search(ex, x['title'], re.I))]
    print('==', p, len(r)); print('   ' + ' | '.join(f"{x['title'][:52]} {x['width']}x{x['height']} {x['ext']}" for x in r[:n]))
else:
    from PIL import Image
    Image.MAX_IMAGE_PIXELS = None
    pj = f'{ROOT}/h1/photos.json'; P = json.load(open(pj)) if os.path.exists(pj) else {}
    os.makedirs(f'{ROOT}/rm/public/a/photos', exist_ok=True); os.makedirs(f'{ROOT}/rm/public/a/sp', exist_ok=True)
    for spec in sys.argv[2:]:
        key, t = spec.split('=', 1); w = 2560
        if '@' in t: t, w = t.rsplit('@', 1); w = int(w)
        c = [x for x in A if x['title'].strip() == t.strip()]
        if not c: print('MISSING', t); continue
        x = c[0]; ww = min(w, x['width']); url = x['generic_url'].replace('{width}', str(ww)); tmp = f'/private/tmp/claude-501/-Users-giovanni-Desktop-FINALLY-TROPICGAMES-HANDOFF-FINAL/5bb588d1-b7a9-40f5-9f19-ebb76a4ea8d7/scratchpad/coc/tmp/dl_{key}.{x["ext"]}'
        subprocess.run(['curl', '-s', '-m', '180', '-A', 'Mozilla/5.0', '-o', tmp, url]); im = Image.open(tmp)
        if key.startswith('s_'): out = f'{ROOT}/rm/public/a/sp/{key}.png'; im.convert('RGBA').save(out)
        else: out = f'{ROOT}/rm/public/a/photos/{key}.jpg'; im.convert('RGB').save(out, quality=90)
        os.remove(tmp); P[key] = dict(title=x['title'], credit='Supercell', what='Clash of Clans', licence='Supercell fan kit, used under the Supercell Fan Content Policy', url='https://fankit.supercell.com/clashofclans', src='fankit', size=list(im.size))
        print(key, im.size, x['title'], flush=True)
    json.dump(P, open(pj, 'w'), indent=1)

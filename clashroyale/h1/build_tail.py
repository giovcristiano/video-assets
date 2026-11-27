def parts_js():
    have_ = sorted((f[4:-5] for f in os.listdir(f'{ROOT}/rm/src') if f.startswith('rs_p') and f.endswith('.json')), key=lambda s: (len(s), s)); t0 = 0.
    for n in have_:
        p = f'{ROOT}/rm/src/rs_p{n}.json'; d = json.load(open(p)); d['t0'] = round(t0, 3); json.dump(d, open(p, 'w'), indent=1); t0 += d['total']
    open(f'{ROOT}/rm/src/parts.js', 'w').write(''.join(f"import p{n} from './rs_p{n}.json';\n" for n in have_) + 'export const PARTS = {' + ', '.join(f"'{n}': p{n}" for n in have_) + '};\n')
    print('film total %.1f s = %d:%02d' % (t0, t0 // 60, t0 % 60))
def check_assets():
    """every picture a scene names must exist; full-frame photographs must be at least 1400 px wide"""
    from PIL import Image
    Image.MAX_IMAGE_PIXELS = None; bad = []
    def walk(o):
        if isinstance(o, dict):
            if o.get('k') == 'zphoto' or (o.get('k') in ('cr_phone', 'cr_arena') and (o.get('src') or o.get('arena'))) or o.get('k') == 'zwho':
                s = o.get('src') or o.get('arena') or o.get('photo'); f = f'{ROOT}/rm/public/a/photos/{s}.jpg'
                if not os.path.exists(f): bad.append(('missing photo', s))
                elif os.path.getsize(f) < 20000: bad.append(('broken photo', s))
                elif Image.open(f).size[0] < (1400 if o.get('k') == 'zphoto' else 380): bad.append(('narrow', s, Image.open(f).size))
            for kk in ('sp', 'card', 'badge', 'open'):
                if isinstance(o.get(kk), str) and not os.path.exists(f"{ROOT}/rm/public/a/sp/{o[kk]}.png"): bad.append(('missing sprite', o[kk]))
            if isinstance(o.get('k'), str) and o['k'].startswith('s_') and not os.path.exists(f"{ROOT}/rm/public/a/sp/{o['k']}.png"): bad.append(('missing sprite', o['k']))
            for v in o.values(): walk(v)
        elif isinstance(o, (list, tuple)):
            for v in o: walk(v)
    for n, sc in PARTS.items():
        for s in sc:
            walk(s['props']); b = s['props'].get('bg')
            for g in ([b] if isinstance(b, dict) else b or []):
                if not os.path.exists(f"{ROOT}/rm/public/a/photos/{g['src']}.jpg"): bad.append(('missing bg', g['src']))
            if s['comp'] == 'cr_chapter' and not os.path.exists(f"{ROOT}/rm/public/a/sp/{s['props'].get('sp', 's_a_royal')}.png"): bad.append(('missing chapter sprite', s['props'].get('sp')))
    print('asset check:', bad or 'ok')
if __name__ == '__main__':
    args = [int(a) for a in sys.argv[1:]] or sorted(PARTS)
    if len(PARTS) == 10 and len(args) == 10:
        used = [l for n in sorted(PARTS) for s in PARTS[n] for l in s['vo']]; allv = [l for _, l, _ in json.load(open(f'{ROOT}/tts/vo.json'))]
        assert used == allv, ('lines out of order or missing', [l for l in allv if l not in used], [l for l in used if used.count(l) > 1], next(((a, b) for a, b in zip(used, allv) if a != b), None))
    for a in args: build(PARTS[a], f'rs_p{a}', quiet=bool(os.environ.get('QUIET')))
    parts_js(); check_assets(); report(); footage.report()

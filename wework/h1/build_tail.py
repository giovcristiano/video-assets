PARTS = {1: P1, 2: P2, 3: P3, 4: P4, 5: P5, 6: P6, 7: P7, 8: P8, 9: P9, 10: P10}

def parts_js():
    have_ = sorted((f[4:-5] for f in os.listdir(f'{ROOT}/rm/src') if f.startswith('rs_p') and f.endswith('.json')), key=lambda s: (len(s), s)); t0 = 0.
    for n in have_:
        p = f'{ROOT}/rm/src/rs_p{n}.json'; d = json.load(open(p)); d['t0'] = round(t0, 3); json.dump(d, open(p, 'w'), indent=1); t0 += d['total']
    open(f'{ROOT}/rm/src/parts.js', 'w').write(''.join(f"import p{n} from './rs_p{n}.json';\n" for n in have_) + 'export const PARTS = {' + ', '.join(f"'{n}': p{n}" for n in have_) + '};\n')
    print(f'total {t0:.1f}s = {t0 / 60:.2f} min over {len(have_)} parts')

if __name__ == '__main__':
    shots_json()
    for a in sys.argv[1:]:
        n = int(a); build(PARTS[n], f'rs_p{n}', quiet=True)
        polish(PARTS[n], json.load(open(f'{ROOT}/rm/src/rs_p{n}.json'))); build(PARTS[n], f'rs_p{n}', quiet=True)
    parts_js()

"""How templated is the film?  python3 h1/audit.py   (reads the built timelines)
Counts scenes, one-off animations (kinds starting with z), scenes on the map, scenes with a real photograph or capture, date stamps, and the most repeated layouts."""
import json, collections, os
R = os.path.dirname(os.path.abspath(__file__)) + '/../rm/src'; n_sc = n_z = n_map = n_ph = n_cap = n_real = n_clock = n_m = 0; lay = collections.Counter(); photos = collections.Counter(); kit = 0
for n in range(1, 12):
    for s in json.load(open(f'{R}/sx_p{n}.json'))['scenes']:
        if s['comp'] != 't': continue
        p = s['props']; els = p.get('els', []); ks = [e['k'] for e in els]; n_sc += 1
        z = any(k[0] == 'z' for k in ks); ph = [e['src'] for e in els if e['k'] == 'photo'] + [g['src'] for g in ([p['bg']] if isinstance(p.get('bg'), dict) else p.get('bg') or []) if g.get('dir') != 'shots'] + [e['photo'] for e in els if e.get('photo')]
        cp = any(k == 'shot' for k in ks) or any(g.get('dir') == 'shots' for g in ([p['bg']] if isinstance(p.get('bg'), dict) else p.get('bg') or []))
        n_z += z; n_map += bool(p.get('map')); n_ph += bool(ph); n_cap += cp; n_real += bool(ph or cp); n_clock += ks.count('clock'); n_m += ks.count('m')
        for x in ph: photos[x] += 1
        if not z and not p.get('map') and not ph and not cp: kit += 1
        lay[' '.join(sorted(set(ks)))] += 1
print(f'scenes {n_sc} | one-off animations {n_z} | on the map {n_map} | with a photograph {n_ph} | with a capture {n_cap} | photograph or capture {n_real} | drawn from the kit only {kit}')
print(f'date stamps {n_clock} | small captions {n_m} | distinct photographs {len(photos)} | photographs used more than once: ' + (', '.join(f'{k} x{v}' for k, v in photos.items() if v > 1) or 'none'))
print('most repeated element sets: ' + '; '.join(f'{k} x{v}' for k, v in lay.most_common(6)))

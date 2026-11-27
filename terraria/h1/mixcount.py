"""count still pictures per kind in rs_p*.json: python mixcount.py <dir with rs_p*.json>"""
import json, re, sys, collections
GAME = re.compile(r'^(u1|t1|s_|tmod_|pp_|dst_|dc_|pal_|art$|n0|n1)')
def walk(dirp):
    C = collections.Counter(); real = []; vids = 0
    for n in range(1, 10):
        d = json.load(open(f'{dirp}/rs_p{n}.json'))
        for s in d['scenes']:
            p = s['props']; srcs = []
            if p.get('photo') and not p.get('vid'): srcs.append(p['photo'])
            bg = p.get('bg'); bgs = bg if isinstance(bg, list) else [bg] if bg else []
            for g in bgs:
                if g.get('vid'): vids += 1
                elif g.get('src') and g['src'] != 'art': srcs.append(g['src'])
            for e in p.get('els', []):
                if e.get('k') == 'zphoto': srcs.append(e['src'])
                if e.get('k') == 'zshot': C['capture'] += 1
                if e.get('k') == 'zvid': vids += 1
                if e.get('k') == 'zwho': C['person'] += 1
            for x in srcs:
                k = 'game still' if GAME.match(x) else 'real photo'; C[k] += 1
                if k == 'real photo': real.append((n, s['name'], x))
    return C, vids, real
C, v, real = walk(sys.argv[1]); print(dict(C), 'video placements', v); print(real if len(sys.argv) > 2 else '')

"""The polish pass (from the Rockstar build_rest.py, unchanged): second build with real cue times."""
from bk import auto_snd
def polish(scenes, built):
    """Second pass, with the real cue times of the first build (built = that build's JSON): every element's at/out becomes seconds and
    1. an element that arrives while another is still fading out makes the other leave 0.45 s earlier;
    2. a scene that would open on an empty stage (nothing for 0.9 s, no map, no photo behind, not a fade from black) brings its first
       element in at 0.25 s (a counter rolls longer so it still lands on its word);
    3. an empty stretch of more than 0.9 s in the middle keeps the previous element on screen until the next one comes;
    4. the last element stays to the end instead of leaving early.
    The sounds are worked out again from the new times."""
    for sc, b in zip(scenes, built['scenes']):
        if sc.get('comp') != 't' or b['name'] != sc['name']: continue
        P = sc['props']; els = P.get('els', []); c = b['cues']; dur = b['dur']
        def res(v, d):
            if v is None: return d
            if isinstance(v, (int, float)): return max(0., float(v))
            if isinstance(v, str): return c.get(v, d)
            return max(0., c.get(v[0], d) + float(v[1]))
        for e in els: e['_a'] = res(e.get('at'), 0.); e['_o'] = res(e.get('out'), None) if e.get('out') is not None else None
        con = sorted([e for e in els if e['k'] != 'zveil'], key=lambda e: e['_a'])
        for e in con:                                                                                        # 1
            if e['_o'] is None: continue
            for n in con:
                if n is not e and n['_a'] >= e['_a'] and e['_o'] - .05 <= n['_a'] < e['_o'] + .45 and n['_a'] - .45 > e['_a'] + .6: e['_o'] = n['_a'] - .45
        if con and not (P.get('map') or P.get('bg')) and b.get('enter') != 'fade' and con[0]['_a'] > .9:   # 2
            e = con[0]; old = e['_a']; e['_a'] = .25
            if e['k'] in ('cash', 'znum') and e.get('to') is not None: e['dur'] = round(min(4.0, e.get('dur', 2.2 if e['k'] == 'cash' else 1.2) + old - .25), 2)
        last = None; lend = 0.
        for e in con:                                                                                        # 3
            if last is not None and last['_o'] is not None and e['_a'] - lend > .9: last['_o'] = e['_a'] - .45; lend = last['_o'] + .35
            end = e['_o'] + .35 if e['_o'] is not None else dur
            if end >= lend: last, lend = e, end
        if last is not None and last['_o'] is not None and dur - lend > .9: last['_o'] = None              # 4
        for e in els:
            e['at'] = round(e.pop('_a'), 3); o = e.pop('_o')
            if o is None: e.pop('out', None)
            else: e['out'] = round(o, 3)
        sc['snd'] = auto_snd(els, P.get('map'))

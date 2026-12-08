"""Photo plan: gives the scenes named in PLAN real photographs as their picture. The first photo of a scene opens bright (b0) and dims (to b) just before the
first element comes on; where the first element is tied to a spoken word the scene gets up to 1.1 s more lead-in so the photo is seen clearly first.
Further photos cross in at even steps (or at the cue given as (src, cue)). Run between the first build and polish: apply(scenes, built_json, PLAN)."""
from bk import BG, PHOTOS
B0, DIM, DIM2, LEAD, MAXX = .86, .26, .25, 1.5, 1.1
DARK = {'tw_phone': .13, 'tw_cubicle': .2, 'tw_insulin': .16, 'tw_southpark': .2, 'tw_odeo': .16, 'tw_iss': .3, 'tw_cvs': .18, 'rb_airrace': .13, 'rb_calif': .15, 'rb_ski': .15, 'rb_earth': .17, 'rb_balloon2': .18, 'rb_stock': .18, 'rb_campus': .18, 'rb_coffee': .2, 'rb_chao': .2}
def _first(sc, bs):
    c = bs['cues']; d = bs['dur']; ts = []; rel = True
    for e in sc['props'].get('els', []):
        v = e.get('at', 0)
        if isinstance(v, (int, float)): ts.append(v if v >= 0 else d + v); rel = rel and False
        elif isinstance(v, list): ts.append(c.get(v[0], 0) + v[1])
        else: ts.append(c.get(v, 0))
    if not ts: return 0, False
    i = min(range(len(ts)), key=lambda k: ts[k]); v = sc['props']['els'][i].get('at', 0)
    return ts[i], not isinstance(v, (int, float))
def apply(scenes, built, PLAN):
    bs = {s['name']: s for s in built['scenes']}
    for sc in scenes:
        pl = PLAN.get(sc['name'])
        if not pl or sc.get('_pp'): continue
        sc['_pp'] = 1; b = bs[sc['name']]; fa, rel = _first(sc, b); extra = 0.0
        if rel and fa < LEAD: extra = round(min(MAXX, LEAD - fa), 2); sc['pre'] = (sc.get('pre') or 0) + extra
        fa2 = fa + (extra if rel else 0); dur = b['dur'] + extra; out = []; n = len(pl)
        for i, it in enumerate(pl):
            src, cue = (it, None) if isinstance(it, str) else it
            assert src in PHOTOS, src
            if i == 0:
                g = BG(src, b=DARK.get(src, DIM), zoom=[1.03, 1.1], fade=.5)
                if fa2 >= .9: g['b0'] = B0; g['dim'] = round(fa2 - .3, 2)
            else:
                at = cue if cue is not None else round(max(fa2 + 1.2, dur * i / n), 2)
                g = BG(src, b=min(DIM2, DARK.get(src, 1)), zoom=[1.08, 1.02] if i % 2 else [1.03, 1.09], at=at, fade=.8)
                out[-1]['out'] = round(at + .3, 2) if not isinstance(at, list) else [at[0], at[1] + .3]
            out.append(g)
        sc['props']['bg'] = out if len(out) > 1 else out[0]

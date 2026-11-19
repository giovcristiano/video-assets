"""Boards: scenes written as data (rm/src/nvt.jsx draws them). Helpers used by h1/build.py and the part files h1/p<N>.py."""
import os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tl import S, ROOT
_seed = 0
def _ref(v):
    if v is None: return 0.0
    if isinstance(v, (int, float)): return max(0., float(v))
    if isinstance(v, (list, tuple)): return (v[0], float(v[1]))
    return v
def _shift(v, d):
    if v is None: return max(0., d)
    if isinstance(v, (int, float)): return max(0., v + d)
    if isinstance(v, (list, tuple)): return (v[0], round(v[1] + d, 3))
    return (v, d)
def _end(v, d):
    if isinstance(v, (int, float)): return f'+{v + d}'
    if isinstance(v, (list, tuple)): return f'@{v[0]}+{round(v[1] + d, 3)}'
    return f'@{v}+{d}'
def _neg(v): return isinstance(v, (int, float)) and v < 0
def auto_snd(els, mp=None):
    """the sounds that go with what appears: paper for a capture, marker for a highlight, a counter for a number, small clicks for interface things"""
    o = []
    for e in els:
        if e.get('q'): continue
        k = e['k']; at = e.get('at')
        if k == 'shot':
            if not _neg(at): o.append(('paper', _shift(at, -.3)))
            o += [('mark', _ref(h['at'])) for h in e.get('hl', []) if not _neg(h['at'])]
        elif k == 'num' and at is not None and not _neg(at): d = e.get('dur', 1.3); o += [('roll', _ref(at), _end(at, d)), ('land', _shift(at, d))]
        elif k in ('avatar',) and not _neg(at): o.append(('pop', _ref(at)))
        elif k == 'cal': o += [('ui', _ref(m['at'] if isinstance(m, dict) else m)) for m in e.get('marks', {}).values() if not _neg(m['at'] if isinstance(m, dict) else m)]
        elif k == 'term': o += [('type', _ref(l['at']), l['typed'], max(4, int(len(l['text']) * .55))) for l in e['lines'] if l.get('typed')]
        elif k == 'ladder': o += [('tick', _ref(i['at'])) for i in e['items']]
        elif k == 'hud' and not _neg(at): o.append(('ui', _ref(at)))
        elif k == 'rows':
            if not _neg(at): o.append(('ui', _ref(at)))
            o += [('tick', _ref(r['at'])) for r in e['rows'] if r.get('at') is not None and not _neg(r['at'])]
        elif k == 'tickets': o += [('paper', _shift(i['at'], -.25)) for i in e['items']]
        elif k == 'wafer':
            if not _neg(at): o.append(('ticks', _ref(at), 8, round(e.get('dur', 1.6) / 8, 3)))
            if e.get('killAt') is not None: o.append(('power', _ref(e['killAt'])))
        elif k == 'org': o.append(('ticks', _shift(at, .5), 8, .2))
        elif k == 'flow': o += [('pop', _ref(n['at'])) for n in e['nodes'] if not _neg(n['at'])] + [('whoosh1', _ref(a['at'])) for a in e['arrows']]
        elif k == 'grid': o.append(('ticks', _ref(at), 8, .14) if e.get('mode') == 'one' else ('ui', _ref(at)))
        elif k == 'quote': o.append(('msg', _ref(at)))
        elif k == 'chart': o.append(('whoosh1', _ref(at)))
        elif k == 'bars': o += [('tick', _ref(i['at'])) for i in e['items']]
        elif k == 'poly': o.append(('whoosh1', _ref(at)))
        elif k == 'people':
            if not _neg(at): o.append(('ticks', _ref(at), 8, .1))
            if e.get('killAt') is not None: o.append(('power', _ref(e['killAt'])))
        elif k == 'timeline': o += [('tick', _ref(i['at'])) for i in e['items'] if not _neg(i['at'])]
    if mp:
        o += [('ui', _ref(p['at'])) for p in mp.get('pins', []) if p.get('label') and not _neg(p['at'])] + [('whoosh1', _ref(r['at'])) for r in mp.get('routes', []) if not _neg(r['at'])]
    return o
def B(name, vo, els=(), cues=None, map=None, src=None, cam=None, light=None, snd=(), **kw):
    global _seed; _seed += 1; props = {'els': list(els), 'seed': _seed}
    for k, v in (('map', map), ('src', src), ('cam', cam), ('light', light)):
        if v is not None: props[k] = v
    return S(name, vo, cues=cues, comp='t', props=props, snd=auto_snd(els, map) + list(snd), **kw)
def CH(n, title, q): return S(f'part{n}', hold=9.6, enter='fade', post=.4, comp='nv_chapter', props={'q': q, 'n': n, 'title': title})
def shots_json():
    from PIL import Image
    import numpy as np
    d = f'{ROOT}/rm/public/a/shots'; o = {}
    for f in sorted(os.listdir(d)):
        if f.endswith('.png'): im = Image.open(f'{d}/{f}'); o[f[:-4]] = list(im.size) + [int(np.array(im.convert('L')).mean() < 110)]
    json.dump(o, open(f'{ROOT}/rm/src/shots.json', 'w'))


US = 'United States of America'
# ---- short-hands for the common elements (x=None centres the element)
def _pos(e, x):
    if x is None: e['cx'] = True
    else: e['x'] = x
    return e
def t(text, y, at=.2, s=44, x=None, **kw): return _pos(dict(k='t', y=y, at=at, text=text, s=s, **kw), x)
def m(text, y, at=.2, s=30, x=None, **kw): return _pos(dict(k='m', y=y, at=at, text=text, s=s, **kw), x)
def num(to, at, y=330, s=360, unit='B', x=None, **kw): return _pos(dict(k='num', y=y, at=at, to=to, unit=unit, s=s, **kw), x)
def hl(box, at, d=None): return dict(b=list(box), at=at, **({'d': d} if d else {}))
def shot(src, at=None, y=90, w=1500, x=None, hl=(), **kw):
    e = dict(k='shot', src=src, y=y, w=w, x=(1920 - w) // 2 if x is None else x, hl=list(hl), **kw)
    if at is not None: e['at'] = at
    return e
def r(k, v, at=None, **kw): return dict(k=k, v=v, **({'at': at} if at is not None else {}), **kw)
def rows(title, rws, at=0, x=None, y=300, w=1300, s=50, **kw): return dict(k='rows', title=title, rows=list(rws), at=at, x=(1920 - w) // 2 if x is None else x, y=y, w=w, s=s, **kw)
def quote(text, who, at, where=None, x=260, y=330, w=1400, s=72, **kw): return dict(k='quote', text=text, who=who, at=at, x=x, y=y, w=w, s=s, **({'where': where} if where else {}), **kw)
def E(k, x=None, y=0, **kw): return _pos(dict(k=k, y=y, **kw), x)

"""Scenes as data for the Palantir film (rm/src/rst.jsx draws them). Helpers used by h1/build.py.
The editorial grammar (ed.jsx: zphoto, zshot, znum, zdate, zwho, zwords, zpair, zveil) plus the film's own devices (rsd.jsx: cash, stars, chase, rlogo, and the GTA map)."""
import os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tl import S, ROOT
_seed = 0
PHOTOS = json.load(open(f'{ROOT}/h1/photos.json')) if os.path.exists(f'{ROOT}/h1/photos.json') else {}
CAPS = json.load(open(f'{ROOT}/h1/caps.json')) if os.path.exists(f'{ROOT}/h1/caps.json') else {}
def have(src): return os.path.exists(f'{ROOT}/rm/public/a/photos/{src}.jpg')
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
def auto_snd(els, mp=None):
    """the soft sounds that go with what appears: paper for a capture or a photograph, the marker, a counter for money, clicks for the map"""
    o = []
    for e in els:
        for sf in e.get('sfx', ()): o.append((sf[0], _ref(sf[1])) + tuple(sf[2:]))
        k = e['k']; at = e.get('at')
        if k == 'zshot':
            o.append(('paper', _shift(at, -.3))); o += [('mark', _ref(h['at'])) for h in e.get('hl', [])]
        elif k == 'zphoto': o.append(('paper', _shift(at, -.2)))
        elif k == 'znum':
            d = e.get('dur', 1.2); o += [('roll', _ref(at), _end(at, d)), ('land', _shift(at, d))] if e.get('to') is not None else [('ui', _ref(at))]
        elif k == 'cash': d = e.get('dur', 2.2); o += [('roll', _ref(at), _end(at, d)), ('land', _shift(at, d))]
        elif k in ('zdate', 'zwho'): o.append(('ui', _ref(at)))
        elif k == 'zpair': o += [('pop', _ref(i['at'])) for i in e.get('items', []) if i.get('at') is not None]
        elif k == 'zwords' and e.get('type'): o.append(('type', _ref(e.get('typeAt', at)), e['type'] if e['type'] not in (None, True) else 2.2, 14))
        elif k == 'stars': o += [('tick', _ref(a)) for a in e.get('ats', [])]
        elif k == 'chase': o += [('whoosh1', _ref(at))] + ([('thud', _ref(e['hitAt']))] if e.get('hitAt') is not None else []) + ([('whoosh1', _ref(e['flipAt']))] if e.get('flipAt') is not None else [])
        elif k == 'rlogo': o.append(('swell', _shift(at, -.3)))
        elif k == 'mission': o += [('sub', _ref(at))] if e.get('fail') else [('shimmer', _shift(at, -.1)), ('land', _shift(at, .25))]
        elif k == 'busted': o.append(('stamp', _shift(at, .05)))
        elif k == 'phone': o += [('msg', _ref(at))] + ([('type', _ref(e['typeAt']), e.get('typeDur', 2.2), 16)] if e.get('typeAt') is not None else [])
        elif k == 'wheel': o += [('ui', _ref(at))] + [('tick', _ref(c)) for c, _ in e.get('sel', []) if not (isinstance(c, (int, float)) and c < 0)]
        elif k == 'stats': o += [('ui', _ref(at))] + [('tick', _ref(r['at'])) for r in e.get('rows', []) if r.get('at') is not None]
        elif k == 'zlist': o += [('tick', _ref(r['at'])) for r in e.get('items', []) if r.get('at') is not None]
        elif k == 'graph': o += [('ui', _ref(n['at'])) for n in e.get('nodes', []) if n.get('at') is not None] + [('tick', _ref(x['at'])) for x in e.get('edges', []) if x.get('at') is not None]
        elif k == 'obj': o += [('ui', _ref(at))] + [('tick', _ref(r['at'])) for r in e.get('rows', []) if r.get('at') is not None] + ([('pop', _ref(e['chip']['at']))] if e.get('chip', {}).get('at') is not None else [])
        elif k == 'aip': o += [('type', _ref(at), e.get('typeDur', 2.2), 14), ('msg', _ref(e['ansAt']))] if e.get('ansAt') is not None else [('type', _ref(at), e.get('typeDur', 2.2), 14)]
        elif k == 'spark': o += [('tick', _ref(p['at'])) for p in e.get('pts', []) if p.get('at') is not None]
        elif k == 'plogo': o.append(('swell', _shift(at, -.3)))
        elif k == 'seats': o += [('ui', _ref(p['at'])) for p in e.get('items', []) if p.get('at') is not None] + [('tick', _ref(p['gone'])) for p in e.get('items', []) if p.get('gone') is not None]
        elif k == 'ticker': o += [('ui', _ref(at))] + [('tick', _ref(p['at'])) for p in e.get('pts', [])[1:] if p.get('at') is not None]
        elif k == 'sheet': o += [('ui', _ref(at))] + [('pop', _ref(p['at'])) for p in e.get('parts', []) if p.get('at') is not None]
        elif k == 'wd': d = e.get('dur', 2.6); o += [('roll', _shift(at, .3), _end(at, .3 + d)), ('land', _shift(at, .3 + d))] + ([('stamp', _shift(e['pause'], .05))] if e.get('pause') is not None else [])
        elif k == 'post': o += [('msg', _ref(at))] + [('type', _ref(l['at']), min(1.5, len(l['text']) * .03), 14) for l in e.get('lines', []) if l.get('at') is not None] + ([('tick', _ref(e['del']))] if e.get('del') is not None else [])
        elif k == 'chat': o += [('msg', _ref(r['at'])) for r in e.get('rows', []) if r.get('at') is not None] + [('pop', _ref(r['ok'])) for r in e.get('rows', []) if r.get('ok') is not None]
        elif k == 'bars': o += [('ui', _ref(i['at'])) for i in e.get('items', []) if i.get('at') is not None]
        elif k == 'pipe': o += [('ui', _ref(n['at'])) for n in e.get('nodes', []) if n.get('at') is not None] + [('whoosh1', _ref(x['at'])) for x in e.get('links', []) if x.get('at') is not None]
        elif k == 'liq': o += [('ui', _ref(at))] + ([('stamp', _ref(e['hit']))] if e.get('hit') is not None else []) + ([('pop', _shift(e['pass'], 1.5))] if e.get('pass') is not None else [])
        elif k == 'cal': o += [('tick', _ref(d['at'])) for d in e.get('items', []) if d.get('at') is not None]
        elif k == 'mark': o.append(('swell', _shift(at, -.3)))
        elif k == 'floor': o += [('ui', _ref(at))] + ([('type', _ref(e['fit']), 1.0, 18)] if e.get('fit') is not None else []) + ([('roll', _ref(e['fill']), _end(e['fill'], 2.4)), ('land', _shift(e['fill'], 2.4))] if e.get('fill') is not None else [])
        elif k == 'lease': o += [('ui', _ref(at))] + ([('whoosh1', _ref(e['a']))] if e.get('a') is not None else []) + ([('pop', _ref(e['b']))] if e.get('b') is not None else [])
        elif k == 'votes': o += [('ui', _ref(e['a']))] if e.get('a') is not None else []; o += [('type', _ref(e['b']), 1.2, 20)] if e.get('b') is not None else []
        elif k == 'towers': o += [('whoosh1', _ref(i['at'])) for i in e.get('items', []) if i.get('at') is not None]
        elif k == 'doc': o += [('paper', _shift(at, -.2))] + [('type', _ref(l['at']), min(1.6, len(l['text']) * .022), 14) for l in e.get('lines', []) if l.get('at') is not None] + [('mark', _ref(l['hlAt'])) for l in e.get('lines', []) if l.get('hlAt') is not None]
        elif k == 'count': d = e.get('dur', 2.4); o += [('roll', _shift(at, .3), _end(at, .3 + d)), ('land', _shift(at, .3 + d))]
        elif k == 'alt': o += [('ui', _ref(at))] + ([('whoosh1', _ref(e['jump']))] if e.get('jump') is not None else []) + ([('land', _ref(e['land']))] if e.get('land') is not None else [])
        elif k == 'split': o += [('ui', _ref(at))] + [('pop', _ref(p['at'])) for p in e.get('parts', []) if p.get('at') is not None]
        elif k == 'cans': o += [('roll', _ref(e['a']['at']), _end(e['a']['at'], 1.2)), ('land', _shift(e['a']['at'], 1.2))] + ([('roll', _ref(e['b']['at']), _end(e['b']['at'], 1.8)), ('land', _shift(e['b']['at'], 1.8))] if e.get('b') else [])
        elif k == 'tag': o += [('paper', _ref(i['at'])) for i in e.get('items', []) if i.get('at') is not None]
        elif k == 'texts': o += [('ui', _ref(at))] + [('msg', _ref(r['at'])) for r in e.get('rows', []) if r.get('at') is not None]
        elif k == 'crowd': o += [('ui', _ref(at))] + ([('roll', _ref(e['cutAt']), _end(e['cutAt'], 1.8)), ('land', _shift(e['cutAt'], 1.8))] if e.get('cutAt') is not None else [])
        elif k == 'days': o += [('tick', _ref(d['at'])) for d in e.get('items', []) if d.get('at') is not None]
    if mp:
        o += [('ui', _ref(p['at'])) for p in mp.get('pins', []) if not p.get('quiet')] + [('whoosh1', _ref(r['at'])) for r in mp.get('routes', []) if not r.get('quiet')]   # quiet: already on screen from the scene before
    return o
def B(name, vo, els=(), cues=None, map=None, cam=None, flat=None, snd=(), bg=None, **kw):
    global _seed; _seed += 1; props = {'els': list(els), 'seed': _seed}
    for k, v in (('map', map), ('cam', cam), ('flat', flat), ('bg', bg)):
        if v is not None: props[k] = v
    return S(name, vo, cues=cues, comp='t', props=props, snd=auto_snd(els, map) + list(snd), **kw)
def CH(n, title, q, photo, pos='50% 50%', b=.55, what=''):
    cr = PHOTOS.get(photo, {}).get('credit', '')
    return S(f'part{n}', hold=8.6, enter='fade', post=.4, comp='rs_chapter', props={'n': n, 'title': title, 'q': q, 'photo': photo, 'pos': pos, 'b': b, 'cap': ' · '.join(x for x in (what, cr) if x)})
def shots_json():
    from PIL import Image
    import numpy as np
    d = f'{ROOT}/rm/public/a/shots'; o = {}
    for f in sorted(os.listdir(d)):
        if f.endswith('.png'): im = Image.open(f'{d}/{f}'); o[f[:-4]] = list(im.size) + [int(np.array(im.convert('L')).mean() < 110)]
    json.dump(o, open(f'{ROOT}/rm/src/shots.json', 'w'))
# ---- the editorial kinds
def ph(src, at=0, label=None, sub=None, what=None, **kw):
    """a real photograph filling the frame; what it shows and whose it is sit very small inside the picture"""
    P = PHOTOS.get(src, {}); cr = ' · '.join(x for x in ((what or P.get('what', '')), P.get('credit', '')) if x)
    return dict(k='zphoto', src=src, at=at, credit=cr, **({'label': label} if label else {}), **({'sub': sub} if sub else {}), **kw)
def zc(name, at=0, marks=(), w=1440, cap=None, **kw):
    """a real capture on a paper card; marks = [(highlight key, time), ...] sweep the marker over the measured words"""
    c = CAPS.get(name, {}); hls = []
    for key, when in marks:
        for i, b in enumerate((c.get('hl') or {}).get(key) or []): hls.append(dict(b=b, at=when if i == 0 else _shift(when, .28 * i)))
    return dict(k='zshot', src=name, at=at, w=w, hl=hls, **({'cap': cap} if cap else {}), **kw)
def Z(k, **kw): return dict(k=k, **kw)
def BG(src, **kw):
    P = PHOTOS.get(src, {}); return dict(src=src, cap=' · '.join(x for x in (kw.pop('what', P.get('what', '')), P.get('credit', '')) if x), **kw)
def plogo_path():
    return ''

"""Boards: scenes written as data (rm/src/sxt.jsx draws them). Helpers used by h1/build.py and the part files h1/p<N>.py."""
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
    """the sounds that go with what appears: paper for a capture, marker for a highlight, a counter for a number, small clicks and latches for the telemetry"""
    o = []
    for e in els:
        if e.get('q'): continue
        k = e['k']; at = e.get('at'); ok = at is not None and not _neg(at)
        items = lambda key: [i for i in e.get(key, []) if isinstance(i, dict) and i.get('at') is not None and not _neg(i['at'])]
        if k == 'shot':
            if not _neg(at): o.append(('paper', _shift(at, -.3)))
            o += [('mark', _ref(h['at'])) for h in e.get('hl', []) if not _neg(h['at'])]
        elif k == 'num' and ok: d = e.get('dur', 1.3); o += [('roll', _ref(at), _end(at, d)), ('land', _shift(at, d))]
        elif k == 'photo' and ok: o.append(('paper', _shift(at, -.25)))
        elif k in ('face', 'badge', 'logo') and ok: o.append(('pop', _ref(at)))
        elif k == 'flag' and ok: o.append(('stamp', _ref(at)))
        elif k == 'lineup': o += [('tick', _ref(i['at'])) for i in items('items')]
        elif k == 'profile':
            if e.get('go'): o.append(('whoosh1', _ref(e['go'][0])))
            o += [('ui', _ref(i['at'])) for i in items('ev')]
            if e.get('fail'): o.append(('thud', _ref(e['fail']['at'])))
        elif k == 'catch':
            if ok: o.append(('whoosh1', _ref(at)))
            if e.get('arms') is not None: o.append(('lock', _ref(e['arms'])))
        elif k == 'tries':
            for i in items('items'): o += [('whoosh1', _ref(i['at'])), ('thud' if not i.get('ok') else 'land', _shift(i['at'], i.get('d', 1.1)))]
        elif k == 'engines' and e.get('lit') is not None: o.append(('ticks', _ref(e['lit']), min(9, e.get('n', 9)), .06))
        elif k == 'blocks' and ok: o.append(('ticks', _shift(e.get('fillAt', at), .0 if e.get('fillAt') is not None else .4), 10, round(e.get('d', 1.4) / 10, 3)))
        elif k in ('swarm', 'tape', 'webcast', 'dial', 'sheet') and ok: o.append(('ui', _ref(at)))
        elif k == 'tank' and ok: o.append(('ui', _ref(at)))
        elif k == 'poll': o += [('ui' if i.get('c') not in ('red',) else 'thud', _ref(i['at'])) for i in items('items')]
        elif k == 'clock': o += [('tick', _ref(kk[0])) for kk in e.get('keys', []) if not _neg(kk[0])]
        elif k == 'bars': o += [('whoosh1', _ref(i['at'])) for i in items('items')]
        elif k == 'ladder' and ok: o += [('ticks', _shift(at, .2), e.get('n', 15), round(e.get('d', 2) / e.get('n', 15), 3))] + ([('lock', _ref(e['lockAt']))] if e.get('lockAt') is not None else [])
        elif k == 'votes' and ok: o.append(('whoosh1', _shift(at, .3)))
        elif k == 'log' and ok: o.append(('ticks', _shift(at, .2), 14, round(e.get('d', 3) / 14, 3)))
        elif k == 'comm': o += [('msg', _ref(i['at'])) for i in items('lines')]
        elif k == 'tag' and ok: o.append(('paper', _ref(at)))
        elif k == 'title' and ok: o.append(('swell', _shift(at, -.3)))
        elif k in SND_MORE: o += SND_MORE[k](e, at, ok, items)
    if mp:
        o += [('ui', _ref(p['at'])) for p in mp.get('pins', []) if p.get('label') and not _neg(p['at'])] + [('whoosh1', _ref(r['at'])) for r in mp.get('routes', []) if not _neg(r['at'])]
    return o
def _one(name, key='at'): return lambda e, at, ok, items: [(name, _ref(e[key]))] if e.get(key) is not None and not _neg(e[key]) else []
def _many(*fs): return lambda e, at, ok, items: [x for f in fs for x in f(e, at, ok, items)]
def _its(name, key='items', bad=None): return lambda e, at, ok, items: [((bad if bad and i.get('c') == 'red' else name), _ref(i['at'])) for i in items(key)]
SND_MORE = {   # kind -> function(e, at, ok, items) -> sounds
 'oasis': _many(_one('ui'), _one('shimmer', 'growAt')), 'call': lambda e, at, ok, items: ([('ring', _ref(at))] if ok else []) + [('tick', _ref(f[0])) for f in e.get('flips', []) if not _neg(f[0])],
 'slip': lambda e, at, ok, items: [('tick', _ref(k[0])) for k in e.get('keys', []) if not _neg(k[0])] + ([('land', _ref(e['final']))] if e.get('final') is not None else []),
 'staging': _many(_one('ui'), _one('lock', 'sepAt'), _one('thud', 'hitAt'), _one('whoosh1', 'okAt')), 'strikes': lambda e, at, ok, items: [(('land' if i.get('ok') else 'thud' if i.get('ok') is False else 'tick'), _ref(i['at'])) for i in items('items')],
 'gap': _many(_one('ui'), _one('whoosh1', 'moveAt')), 'crumple': _many(_one('ui'), _one('thud', 'hitAt')), 'orbit': _many(_one('ui'), _one('whoosh1', 'goAt')), 'deal': _one('ui'), 'ring': _one('whoosh1'),
 'cores': lambda e, at, ok, items: [('ticks', _shift(at, .1), 12, round(e.get('d', 1.6) / 12, 3))] if ok else [], 'exploded': _its('ui'), 'arm': _many(_one('ui'), _one('lock', 'dockAt')),
 'strut': _many(_one('ui'), _one('snip', 'snapAt'), _one('thud', 'hotAt')), 'posts': _its('msg'), 'roster': lambda e, at, ok, items: ([('ui', _ref(at))] if ok else []) + ([('steps', _ref(e['outAt']), e.get('n', 7), .16)] if e.get('outAt') is not None else []),
 'stack': lambda e, at, ok, items: [('ticks', _shift(e.get('fillAt', at), 0 if e.get('fillAt') is not None else .4), 14, round(e.get('d', 2.2) / 14, 3))] if ok else [], 'phone': _many(_one('ui'), _one('ping', 'onAt')),
 'refuel': _many(_one('ui'), _one('whoosh1', 'flowAt')), 'flights': _its('ui', bad='thud'), 'windows': _its('ui', 'rows'), 'org': _many(_its('pop'), _one('lock', 'joinAt')),
 'waterfall': lambda e, at, ok, items: [('whoosh1', _ref(i['at'])) for i in items('items')] + ([('land', _ref(e['total']['at']))] if e.get('total') and e['total'].get('at') is not None else []),
 'sat': _one('pop'), 'split': _its('whoosh1', 'parts'), 'loop': _its('ui'), 'classes': _many(_one('pop'), _one('pop', 'on')), 'dash': _one('ui'), 'stay': _many(_one('ui'), lambda e, at, ok, items: [('roll', _ref(e['goAt']), _end(e['goAt'], e.get('d', 3)))] if e.get('goAt') is not None else []),
}
def B(name, vo, els=(), cues=None, map=None, src=None, cam=None, light=None, limb=None, flat=None, snd=(), bg=None, **kw):
    global _seed; _seed += 1; props = {'els': list(els), 'seed': _seed}
    for k, v in (('map', map), ('src', src), ('cam', cam), ('light', light), ('limb', limb), ('flat', flat), ('bg', bg)):
        if v is not None: props[k] = v
    return S(name, vo, cues=cues, comp='t', props=props, snd=auto_snd(els, map) + list(snd), **kw)
NAMES = ['The Spreadsheet', 'The Island', 'One Number', 'The Customer', 'The Monopoly', 'The Landing', 'Crew', 'Starlink', 'Starship', 'The Merger', 'The Price']
ERAS = ['2001–02', '2003–08', '2008', '2006–12', '2013–15', '2015–18', '2014–25', '2015–26', '2016–26', '2025–26', '2026']
def CH(n, q): return S(f'part{n}', hold=9.2, enter='fade', post=.4, comp='sx_chapter', props={'q': q, 'n': n, 'title': NAMES[n - 1], 'names': NAMES, 'era': ERAS[n - 1]})
def shots_json():
    from PIL import Image
    import numpy as np
    d = f'{ROOT}/rm/public/a/shots'; o = {}
    for f in sorted(os.listdir(d)):
        if f.endswith('.png'): im = Image.open(f'{d}/{f}'); o[f[:-4]] = list(im.size) + [int(np.array(im.convert('L')).mean() < 110)]
    json.dump(o, open(f'{ROOT}/rm/src/shots.json', 'w'))

# ---- short-hands for the common elements (x=None centres the element)
def _pos(e, x):
    if x is None: e['cx'] = True
    else: e['x'] = x
    return e
def t(text, y, at=.2, s=44, x=None, **kw): return _pos(dict(k='t', y=y, at=at, text=text, s=s, **kw), x)
def m(text, y, at=.2, s=24, x=None, **kw): return _pos(dict(k='m', y=y, at=at, text=text, s=s, **kw), x)
def num(to, at, y=330, s=300, unit='B', x=None, **kw): return _pos(dict(k='num', y=y, at=at, to=to, unit=unit, s=s, **kw), x)
def E(k, x=None, y=0, **kw): return _pos(dict(k=k, y=y, **kw), x)

PHOTOS = json.load(open(f'{ROOT}/h1/photos.json')) if os.path.exists(f'{ROOT}/h1/photos.json') else {}
def have(src): return any(os.path.exists(f'{ROOT}/rm/public/a/photos/{src}.{e}') for e in ('jpg', 'png'))
def BG(src, what=None, **kw):
    """a real photograph behind the board (dimmed); `what` says what it shows, the credit comes from h1/photos.json"""
    P = PHOTOS.get(src, {}); cr = P.get('credit', '').upper(); return dict(src=src, ext=P.get('ext', 'jpg'), cap=' · '.join(x for x in ((what or '').upper(), cr) if x), **kw)
def BGS(name, what, **kw):
    """a capture of a page behind the board"""
    return dict(src=name, dir='shots', ext='png', cap=what.upper(), **kw)
def photo(src, at=None, x=None, y=120, w=900, h=600, **kw):
    """a real photograph; the credit comes from h1/photos.json (author and licence logged when it was fetched)"""
    P = PHOTOS.get(src, {}); e = dict(k='photo', src=src, y=y, w=w, h=h, x=(1920 - w) // 2 if x is None else x, credit=P.get('credit', ''), ext=P.get('ext', 'jpg'), **kw)
    if e['x'] + len(e['credit']) * 9.4 > 1880: e['credW'] = max(w, 1880 - e['x'])   # a credit that would run off the frame wraps instead
    if at is not None: e['at'] = at
    return e
def face(key, ini, at=None, x=None, y=0, **kw):
    """a person: the photo once rm/public/a/photos/p_<key>.jpg exists (supplied by Gio), initials until then"""
    e = dict(k='face', y=y, **({'photo': f'p_{key}'} if os.path.exists(f'{ROOT}/rm/public/a/photos/p_{key}.jpg') else {'ini': ini}), **kw)
    if at is not None: e['at'] = at
    return _pos(e, x)
def badge(key, ini, **kw): return dict(k='badge', **({'photo': f'p_{key}'} if os.path.exists(f'{ROOT}/rm/public/a/photos/p_{key}.jpg') else {'ini': ini}), **kw)

def bdg(key, ini, x=None, y=0, **kw): return _pos(dict(badge(key, ini, **kw), y=y), x)

CAPS = json.load(open(f'{ROOT}/h1/caps.json')) if os.path.exists(f'{ROOT}/h1/caps.json') else {}
def hc(name): return name in CAPS
def cap(name, at=None, marks=(), y=90, w=1500, x=None, **kw):
    """a real capture; marks = [(highlight key, time), ...] sweep the marker over the measured words"""
    c = CAPS[name]; hls = []
    for key, when in marks:
        for i, b in enumerate(c['hl'][key]): hls.append(dict(b=b, at=when if i == 0 else _shift(when, .28 * i)))
    e = dict(k='shot', src=name, y=y, w=w, x=(1920 - w) // 2 if x is None else x, hl=hls, **kw)
    if at is not None: e['at'] = at
    return e

import math
def MPT(lon, lat):
    """a place on the film's map (same projection as rm/mkmap.mjs: Mercator centred on the Pacific)"""
    l = ((lon - 180 + 180) % 360) - 180; sc = 1920 / (2 * math.pi)
    return [round(960 + math.radians(l) * sc, 1), round(640 - sc * math.log(math.tan(math.pi / 4 + math.radians(lat) / 2)), 1)]

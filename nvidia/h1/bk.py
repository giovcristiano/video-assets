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
        o += [(x[0], _ref(x[1])) + tuple(x[2:]) for x in e.get('sfx', ())]   # fourth pass: a scene's own animation names its own sounds
        if k == 'zshot':
            if not _neg(at): o.append(('paper', _shift(at if at is not None else 0, -.3)))
            o += [('mark', _ref(h['at'])) for h in e.get('hl', []) if not _neg(h['at'])]; continue
        if k == 'znum':
            a0 = at if at is not None else .3
            o += [('roll', _ref(a0), _end(a0, e.get('dur', 1.2))), ('land', _shift(a0, e.get('dur', 1.2)))] if e.get('to') is not None else [('ui', _ref(a0))]
            if e.get('segs'): o.append(('ticks', _ref(e['segs'].get('at', a0)), e['segs']['fill'], .22))
            continue
        if k == 'zdate': o.append(('ui', _ref(at if at is not None else .25))); continue
        if k == 'zwho': o.append(('pop', _ref(at if at is not None else .2))); continue
        if k == 'zpair': o += [('pop', _ref(i['at'])) for i in e.get('items', []) if i.get('at') is not None and not _neg(i['at'])]; continue
        if k in ('zline', 'zlist'):
            o += [('tick', _ref(i['at'])) for i in e.get('items', []) if i.get('at') is not None and not _neg(i['at'])]
            bad = [i['badAt'] for i in e.get('items', []) if i.get('badAt') is not None]
            if bad: o.append(('thud', _ref(bad[0])))
            continue
        if k == 'zwords':
            if e.get('type'): o.append(('type', _ref(at if at is not None else .25), e['type'] if e['type'] is not True else 2.2, 14))
            continue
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
        elif k == 'photo' and not _neg(at): o.append(('paper', _shift(at, -.25)))
        elif k == 'smi':
            if not _neg(at): o.append(('ui', _ref(at)))
            o += [('tick', _ref(r['at'])) for r in e['rows'] if r.get('at') is not None and not _neg(r['at'])] + [('power', _ref(r['off'])) for r in e['rows'] if r.get('off') is not None]
        elif k == 'net':
            o.append(('ui', _ref(at)))
            if e.get('hitAt') is not None: o.append(('land', _ref(e['hitAt'])))
        elif k == 'tiles': o += [('ticks', _ref(at), 8, .08)] + ([('tick', _ref(e['markAt']))] if e.get('markAt') is not None else [])
        elif k == 'limit': o += [('tick', _ref(c['at'])) for c in e['chips'] if not _neg(c['at'])] + [('thud', _shift(kk[0], -.35)) for kk in e['keys'][1:]] + [('ui', _ref(e['keys'][0][0]))]
        elif k == 'letter': o += [('paper', _ref(at))] + ([('paper', _ref(e['open']))] if e.get('open') is not None else [])
        elif k == 'booth': o += [('pop', _ref(x['at'])) for x in e.get('seats', [])] + ([('paper', _ref(e['noteAt']))] if e.get('note') else [])
        elif k in ('ring', 'hudnum') and not _neg(at): d = e.get('dur', 1.2); o += [('roll', _ref(at), _end(at, d)), ('land', _shift(at, d))]
        elif k == 'phone': o += [('ui', _ref(at))] + ([('pop', _ref(e['pick']))] if e.get('pick') is not None else [])
        elif k == 'mesh3d':
            for it in (e.get('items') or [e]):
                for kk in ('flat', 'smooth'):
                    if it.get(kk) is not None: o.append(('whoosh1', _ref(it[kk])))
        elif k == 'card3d': o += [('whoosh1', _ref(a)) for a in e.get('ats', []) if not _neg(a)][:3]
        elif k == 'chip3d': o += [('tick', _ref(a)) for a in e.get('ats', []) if not _neg(a)]
        elif k == 'racks3d': o.append(('ticks', _ref(at), 10, .22))
        elif k == 'timeline': o += [('tick', _ref(i['at'])) for i in e['items'] if not _neg(i['at'])]
        # third pass: the scene-specific devices in rm/src/nvy.jsx
        elif k in ('cards', 'rail', 'path', 'press', 'folders', 'chain', 'badges', 'shapes'): o += [('pop' if k in ('cards', 'badges', 'shapes') else 'tick', _ref(i['at'])) for i in e['items'] if not _neg(i['at'])]
        elif k in ('logo', 'bubble') and not _neg(at): o.append(('pop' if k == 'logo' else 'msg', _ref(at)))
        elif k == 'stamp' and not _neg(at): o.append(('thud', _ref(at)))
        elif k == 'swap': o += [('ui', _ref(at)), ('pop', _ref(e['join']['at'])), ('whoosh1', _ref(e['leave']['at'])), ('land', _shift(e['leave']['at'], .9))]
        elif k in ('tag', 'pages', 'pile') and not _neg(at): o.append(('paper', _ref(at)))
        elif k == 'parcel': o += [('paper', _ref(at))] + [('tick', _ref(r['at'])) for r in e['rows'] if not _neg(r['at'])]
        elif k == 'dies': o.append(('ticks', _ref(at), e['n'], e.get('step', .1)))
        elif k == 'versus': o += [('whoosh1', _ref(e[q]['at'])) for q in ('a', 'b')]
        elif k == 'split': o += [('ui', _ref(at)), ('whoosh1', _ref(e['cutAt']))]
        elif k == 'form': o += [('ui', _ref(at))] + [('tick', _ref(f['at'])) for f in e['fields'] if not _neg(f['at'])]
        elif k == 'mail': o += [('msg', _ref(at))] + [('tick', _ref(l['at'])) for l in e['lines'] if not _neg(l['at'])]
        elif k == 'checks': o += [('tick', _ref(i['at'])) for i in e['items'] if not _neg(i['at'])]
        elif k == 'rank': o += [('ui', _ref(at))] + [('whoosh1', _ref(a)) for a, _ in e['keys']]
        elif k == 'drain': o += [('ui', _ref(at)), ('power', _ref(e['drainAt']))]
    if mp:
        o += [('ui', _ref(p['at'])) for p in mp.get('pins', []) if p.get('label') and not _neg(p['at'])] + [('whoosh1', _ref(r['at'])) for r in mp.get('routes', []) if not _neg(r['at'])]
    return o
import re as _re
_SRC = _re.compile(r"(Source|Sources|Right|Left|Document|Spending|Figure|Figures|Estimate|Prices and cost|Reported by|Where the track)\b")
def _note(s):
    """Gio, 20 Nov: no source lines at the foot of the frame (sources live in the description). What survives is only a note the picture needs:
    that something is an illustration, a legend, or that a claim is disputed or unconfirmed."""
    if not s: return None
    keep = [x for x in _re.split(r"(?<=[a-z0-9)'\"]\.)\s+(?=[A-Z])", s.strip()) if not _SRC.match(x)]
    out = ' '.join(keep)
    if out == 'Not confirmed by Nvidia.': out = 'Reported, not confirmed by Nvidia.'
    return out or None
def B(name, vo, els=(), cues=None, map=None, src=None, cam=None, light=None, snd=(), flat=None, **kw):
    global _seed; _seed += 1; props = {'els': list(els), 'seed': _seed}
    src = _note(src)
    for k, v in (('map', map), ('src', src), ('cam', cam), ('light', light), ('flat', flat)):
        if v is not None: props[k] = v
    return S(name, vo, cues=cues, comp='t', props=props, snd=auto_snd(els, map) + list(snd), **kw)
def CH(n, title, q): return S(f'part{n}', hold=9.6, enter='fade', post=.4, comp='nv_chapter', props={'q': q, 'n': n, 'title': title, 'qFirst': True})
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

PHOTOS = json.load(open(f'{ROOT}/h1/photos.json')) if os.path.exists(f'{ROOT}/h1/photos.json') else {}
def photo(src, at=None, x=None, y=120, w=900, h=600, **kw):
    """a real photograph; the credit comes from h1/photos.json (author and licence logged at capture)"""
    e = dict(k='photo', src=src, y=y, w=w, h=h, x=(1920 - w) // 2 if x is None else x, credit='', **kw)   # fourth pass: photo credits live in the description, not under every picture
    if at is not None: e['at'] = at
    return e

def face(key, ini):
    """avatar source for a person whose photo comes from Gio: the photo once rm/public/a/photos/p_<key>.jpg exists, initials until then"""
    return {'photo': f'p_{key}'} if os.path.exists(f'{ROOT}/rm/public/a/photos/p_{key}.jpg') else {'ini': ini}

CAPS = json.load(open(f'{ROOT}/h1/caps.json')) if os.path.exists(f'{ROOT}/h1/caps.json') else {}
def cap(name, at=None, marks=(), y=90, w=1500, x=None, **kw):
    """a real capture from the second pass; marks = [(highlight key, time), ...] sweep the marker over the measured words"""
    c = CAPS[name]; hls = []
    for key, when in marks:
        for i, b in enumerate(c['hl'][key]): hls.append(dict(b=b, at=when if i == 0 else _shift(when, .28 * i)))
    e = dict(k='shot', src=name, y=y, w=w, x=(1920 - w) // 2 if x is None else x, hl=hls, **kw)
    if at is not None: e['at'] = at
    return e


# ---- the editorial grammar (fifth pass, 20 Nov night): one real thing per frame. See rm/src/ed.jsx.
def ph(src, at=0, label=None, sub=None, what=None, **kw):
    """a real photograph filling the frame; what it shows and whose it is sit very small inside the picture (credit from h1/photos.json)"""
    P = PHOTOS.get(src, {}); cr = ' · '.join(x for x in ((what or ''), P.get('credit', '')) if x)
    return dict(k='zphoto', src=src, ext=P.get('ext', 'jpg'), at=at, credit=cr, **({'label': label} if label else {}), **({'sub': sub} if sub else {}), **kw)
def zc(name, at=None, marks=(), w=1440, **kw):
    """a real capture on a paper card, centred; marks = [(highlight key, time), ...]"""
    e = cap(name, at, marks, w=w, **kw); e['k'] = 'zshot'; e.pop('x', None); e.pop('y', None); return e
def zs(name, at=0, w=1440, boxes=(), **kw):
    """a real capture on a paper card with highlight boxes measured in the image's own pixels: boxes = [((x, y, w, h), time), ...]"""
    return dict(k='zshot', src=name, at=at, w=w, hl=[dict(b=list(b), at=when) for b, when in boxes], **kw)
def Z(k, **kw): return dict(k=k, **kw)

"""Scenes as data for the Among Us film (kit carried over from the Rockstar film) (rm/src/rst.jsx draws them). Helpers used by h1/build.py.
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
def _score(e):
    sc = e.get('score'); o = []
    if not sc: return o
    for st in (sc.get('steps') or [dict(at=sc.get('runAt', sc.get('at', .4)), dur=sc.get('dur', 1.2))]):
        d = st.get('dur', 1.2); o += [('roll', _ref(st['at']), _end(st['at'], d)), ('land', _shift(st['at'], d))]
    return o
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
        elif k == 'ztask': o += [('ui', _ref(at))] + [('tick', _ref(f)) for f in e.get('fills', []) if f is not None and not (isinstance(f, (int, float)) and f <= 0)][:8] + [('whoosh1', _ref(v['at'])) for v in e.get('vals', [])]
        elif k == 'zeject': o.append(('type', _ref(e.get('typeAt', _shift(at, .35))), e.get('type', 1.4), 14))
        elif k == 'zwires': o += [('ui', _ref(at))] + [('whoosh1', _shift(i['at'], -.45)) for i in e.get('items', []) if i.get('at') is not None] + [('pop', _ref(i['at'])) for i in e.get('items', []) if i.get('at') is not None]
        elif k == 'zdata': o += [('roll', _ref(e.get('runAt', _shift(at, .4))), _end(e.get('runAt', _shift(at, .4)), e.get('dur', 1.4))), ('land', _shift(e.get('runAt', _shift(at, .4)), e.get('dur', 1.4)))] + ([('roll', _ref(e['at2']), _end(e['at2'], e.get('dur', 1.4))), ('land', _shift(e['at2'], e.get('dur', 1.4)))] if e.get('at2') is not None else [])
        elif k == 'zvote': o += [('ui', _ref(at))] + [('tick', _ref(r['at'])) for r in e.get('rows', []) if r.get('at') is not None] + ([('land', _ref(e['voteAt']))] if e.get('voteAt') is not None else [])
        elif k == 'zten': o += [('whoosh1', _ref(e.get('goAt', _shift(at, 1.2))))]
        elif k == 'zswipe': o += [('ui', _ref(at))] + [('whoosh1', _shift(m['at'], -.5)) for m in e.get('msgs', [])] + [('pop' if m.get('ok') else 'sub', _ref(m['at'])) for m in e.get('msgs', [])]
        elif k == 'zkeypad': o += ([] if e.get('typed') else [('type', _ref(e.get('typeAt', _shift(at, .4))), e.get('type', 1.2), 9)]) + ([('sub', _ref(e['cancelAt']))] if e.get('cancelAt') is not None else [])
        elif k == 'zfuel': o += [('roll', _ref(e.get('runAt', _shift(at, .5))), _end(e.get('runAt', _shift(at, .5)), e.get('dur', 1.6))), ('land', _shift(e.get('runAt', _shift(at, .5)), e.get('dur', 1.6)))]
        elif k == 'zalert': o += [('sub', _ref(at))] + ([('roll', _ref(e.get('numAt', _shift(at, .5))), _end(e.get('numAt', _shift(at, .5)), 1.1)), ('land', _shift(e.get('numAt', _shift(at, .5)), 1.1))] if e.get('to') is not None else [])
        elif k == 'zchat': o += [('msg', _ref(m['at'])) for m in e.get('msgs', []) if m.get('at') is not None]
        elif k == 'zlist': o += [('tick', _ref(r['at'])) for r in e.get('items', []) if r.get('at') is not None]
        elif k == 'ab_tower':
            o += [('pop', _shift(L['at'], .3)) for L in e.get('levels', []) if L.get('at') is not None] + [x for sh in e.get('shots', []) for x in (('whoosh1', _ref(sh['at'])), ('thud', _shift(sh['at'], sh.get('fly', .85))))] + _score(e)
        elif k == 'ab_bars': o += [x for b in e.get('bars', []) if b.get('at') is not None for x in (('ticks', _ref(b['at']), 5, .09), ('land', _shift(b['at'], .6)))] + [('thud', _ref(b['cut']['at'])) for b in e.get('bars', []) if b.get('cut')] + _score(e)
        elif k == 'ab_pile': a0 = e.get('at', .4); o += [('ticks', _shift(a0, .3), min(24, e.get('n', 10)), max(.06, e.get('per', .06)))] + ([('shimmer', _ref(e['gold']['at'])), ('land', _shift(e['gold']['at'], .3))] if e.get('gold') else []) + ([('thud', _ref(e['knockOut']['at']))] if e.get('knockOut') else []) + _score(e)
        elif k == 'ab_arc': o += [('whoosh1', _shift(e['pts'][0]['at'], -.8))] + [('pop', _ref(p['at'])) for p in e.get('pts', [])] + ([('thud', _ref(e['crash']['at']))] if e.get('crash') else []) + _score(e)
        elif k == 'ab_stars':
            sa = e.get('starAts') or [_shift(at, .7 + i * .35) for i in range(3)]
            o += [('ui', _ref(at))] + ([('sub', _shift(at, .3))] if e.get('fail') else [('tick', _ref(a)) for a in sa[:e.get('stars', 3)]])
            sc = e.get('score')
            if sc and sc.get('to') is not None: ra = sc.get('at', _shift(at, .6)); o += [('roll', _ref(ra), _end(ra, sc.get('dur', 1.4))), ('land', _shift(ra, sc.get('dur', 1.4)))]
            o += [('tick', _ref(r['at'])) for r in e.get('rows', []) if r.get('at') is not None]
        elif k == 'ab_map': o += [('ui', _ref(at))] + [('tick', _ref(i['at'])) for i in e.get('items', []) if i.get('at') is not None][:14]
        elif k == 'ab_chart': ca = e.get('climbAt', 1.2); o += [('ui', _ref(at)), ('whoosh1', _ref(ca)), ('land', _shift(ca, e.get('dur', 2.2)))] + [('tick', _ref(l['at'])) for l in e.get('lines', []) if l.get('at') is not None]
        elif k == 'ab_store': ta = e.get('typeAt', .3); o += [('type', _ref(ta), .8, 10)] + [('tick', _ref(r['at'])) for r in e.get('rows', []) if r.get('at') is not None] + [('sub', _ref(r['goneAt'])) for r in e.get('rows', []) if r.get('goneAt') is not None] + [('type', _ref(r['rename']['at']), .9, 12) for r in e.get('rows', []) if r.get('rename')] + [('tick', _ref(l['at'])) for l in e.get('lines', []) if l.get('at') is not None]
        elif k == 'ab_tag': o += [('whoosh1', _ref(at))] + [('coin' if i == 0 else 'stamp', _ref(p['at'])) for i, p in enumerate(e.get('prices', [])) if p.get('at') is not None]
        elif k == 'ab_sketch': o += [('paper', _shift(at, -.2)), ('type', _shift(at, .3), .8, 10)] + [('tick', _ref(n['at'])) for n in e.get('notes', []) if n.get('at') is not None]
    if mp:
        o += [('ui', _ref(p['at'])) for p in mp.get('pins', []) if not p.get('quiet')] + [('whoosh1', _ref(r['at'])) for r in mp.get('routes', []) if not r.get('quiet')]   # quiet: already on screen from the scene before
    return o
def B(name, vo, els=(), cues=None, map=None, cam=None, flat=None, snd=(), bg=None, **kw):
    global _seed; _seed += 1; props = {'els': list(els), 'seed': _seed}
    for k, v in (('map', map), ('cam', cam), ('flat', flat), ('bg', bg)):
        if v is not None: props[k] = v
    return S(name, vo, cues=cues, comp='t', props=props, snd=auto_snd(els, map) + list(snd), **kw)
def CH(n, title, q, hold=7.0, **kw):
    return S(f'part{n}', hold=hold, enter='fade', post=.4, comp='ab_chapter', props={'n': n, 'title': title, 'q': q, **kw})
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
RLOGO = None
def rlogo_path():
    import re
    global RLOGO
    if RLOGO is None: RLOGO = re.search(r' d="([^"]+)"', open(f'{ROOT}/rm/public/a/logos/rockstargames.svg').read()).group(1)
    return RLOGO

CLIPS = {d: len(os.listdir(f'{ROOT}/rm/public/a/clips/{d}')) for d in os.listdir(f'{ROOT}/rm/public/a/clips')} if os.path.isdir(f'{ROOT}/rm/public/a/clips') else {}
def clip(src, at=0, frm=0, **kw):
    """real gameplay footage (Innersloth's public-use B-roll, cut to frames in rm/public/a/clips/<src>) filling the frame"""
    return dict(k='zclip', src=src, at=at, n=CLIPS[src], **{'from': frm}, **kw)

import subprocess
_VD = {}
def vdur(src):
    if src not in _VD: _VD[src] = float(subprocess.check_output(['ffprobe', '-v', '0', '-show_entries', 'format=duration', '-of', 'csv=p=0', f'{ROOT}/rm/public/a/vid/{src}.mp4']).decode().strip())
    return _VD[src]
def vid(src, at=0, frm=0., **kw):
    """real footage from a converted press-kit video (rm/public/a/vid/<src>.mp4), starting frm seconds in"""
    return dict(k='zvid', src=src, at=at, frm=frm, len=round(vdur(src), 2), **kw)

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
        elif k == 'rb_online': ra = e.get('runAt', _shift(at, .4)); d = e.get('dur', 1.6); o += [('ui', _ref(at)), ('roll', _ref(ra), _end(ra, d)), ('land', _shift(ra, d))]
        elif k == 'rb_props': o += [('ui', _ref(at))] + [('tick', _ref(r['at'])) for r in e.get('rows', []) if r.get('at') is not None and r.get('to') is None] + [x for r in e.get('rows', []) if r.get('to') is not None for x in (('roll', _ref(r['at']), _end(r['at'], r.get('dur', 1.3))), ('land', _shift(r['at'], r.get('dur', 1.3))))]
        elif k == 'rb_board': o += [('ui', _ref(at))] + [x for r in e.get('rows', []) if r.get('at') is not None for x in (('roll', _ref(r['at']), _end(r['at'], r.get('dur', 1.2))), ('land', _shift(r['at'], r.get('dur', 1.2))))]
        elif k == 'rb_cash': ra = e.get('runAt', _shift(at, .4)); d = e.get('dur', 1.6); o += [('roll', _ref(ra), _end(ra, d)), ('land', _shift(ra, d))] + ([('ui', _ref(e['pressAt']))] if e.get('pressAt') is not None else [])
        elif k == 'rb_mail': ta = e.get('typeAt', _shift(at, .5)); o += [('paper', _shift(at, -.2)), ('type', _ref(ta), e.get('type', 1.6), 14)] + ([('pop', _ref(e['dotsAt']))] if e.get('dotsAt') is not None else [])
        elif k == 'rb_lab':
            o += [('ui', _ref(at))] + [('tick', _ref(e[q])) for q in ('circle', 'block', 'rope', 'spring', 'grav') if e.get(q) is not None]
            if e.get('crash') is not None: o += [('whoosh1', _ref(e['crash'])), ('thud', _shift(e['crash'], e.get('run', .75)))]
            if e.get('fall') is not None: o += [('whoosh1', _ref(e['fall'])), ('thud', _shift(e['fall'], .55))]
        elif k == 'rb_tiles': o += [('ui', _ref(at)), ('whoosh1', _ref(e.get('growAt', _shift(at, .6))))]
        elif k == 'rb_left': o += [('ui', _ref(at))] + ([('sub', _ref(e['leaveAt'])), ('sub', _shift(e['leaveAt'], .35))] if e.get('leaveAt') is not None else [])
        elif k == 'rb_bricks': o += [('type', _ref(e.get('typeAt', _shift(at, .2))), e.get('type', 2.6), 14)] + [('pop', _shift(b['at'], .32)) for b in e.get('items', [])]
        elif k == 'rb_url': o += [('ui', _ref(at))] + [x for it in e.get('items', []) for x in (('type', _ref(it['at']), it.get('type', .7), 12), ('pop', _shift(it['at'], it.get('type', .7) + .3)))]
        elif k == 'rb_days': o += [('ui', _ref(at))] + [('tick', _ref(w['at'])) for w in e.get('words', [])]
        elif k == 'rw_stack': ra = e.get('runAt', _shift(at, .4)); d = e.get('dur', 1.8); o += [('roll', _ref(ra), _end(ra, d)), ('land', _shift(ra, d))] + [('pop', _shift(ra, d * q)) for q in (.15, .3, .45, .6, .75, .9)]
        elif k == 'rw_obby': ga = e.get('goAt', _shift(at, .25)); o += [('whoosh1', _ref(ga)), ('land', _shift(ga, e.get('travel', 1.1)))]
        elif k == 'rw_words': o += ([('type', _ref(e.get('typeAt', _shift(at, .2))), e.get('type', 4), 14)] if e.get('text') else []) + [('pop', _shift(b['at'], .34)) for b in e.get('items', [])]
        elif k == 'rw_wall': fa = e.get('fillAt', _shift(at, .4)); o += [('ticks', _shift(fa, .34), 24, e.get('per', .085))] + [('tick', _ref(w['at'])) for w in e.get('words', [])]
        elif k == 'rw_hud':
            b = e.get('board') or {}; g = e.get('big')
            o += [x for r in b.get('rows', []) if r.get('at') is not None for x in ((('roll', _ref(r['at']), _end(r['at'], r.get('dur', 1.2))), ('land', _shift(r['at'], r.get('dur', 1.2)))) if r.get('to') is not None else (('tick', _ref(r['at'])),))]
            o += [('sub', _ref(r['outAt'])) for r in b.get('rows', []) if r.get('outAt') is not None] + [('msg', _ref(m['at'])) for m in e.get('chat', []) if m.get('at') is not None]
            if g: ra = g.get('runAt', _shift(g.get('at'), .3)); o += [('roll', _ref(ra), _end(ra, g.get('dur', 1.6))), ('land', _shift(ra, g.get('dur', 1.6)))]
        elif k == 'rb_page': na = e.get('numAt', _shift(at, 2)); o += [('ui', _ref(at)), ('type', _ref(e.get('titleAt', _shift(at, .3))), e.get('type', .9), 10), ('roll', _ref(na), _end(na, e.get('dur', 1.4))), ('land', _shift(na, e.get('dur', 1.4)))]
        elif k == 'rb_prompt': ra = e.get('runAt', _shift(at, .3)); o += [('pop', _ref(at))] + ([('roll', _ref(ra), _end(ra, e.get('dur', 1.1))), ('land', _shift(ra, e.get('dur', 1.1)))] if e.get('to') is not None else []) + [('ui', _ref(e.get('pressAt', _shift(at, 2.4)))), ('coin', _shift(e.get('pressAt', _shift(at, 2.4)), .25))]
        elif k == 'rb_ie': o += [('ui', _ref(at))] + [x for it in e.get('items', []) for x in (('type', _ref(it['at']), it.get('type', .7), 12), ('pop', _shift(it['at'], it.get('type', .7) + .3)))]
        elif k == 'rb_mail6': o += [('paper', _shift(at, -.2)), ('type', _ref(e.get('typeAt', _shift(at, .5))), e.get('type', 1.6), 14)]
        elif k == 'rw_bars': o += [x for it in e.get('items', []) if it.get('at') is not None for x in (('ticks', _ref(it['at']), 5, .09), ('land', _shift(it['at'], .6)))]
        elif k == 'rw_labels': o += [('pop', _shift(it['at'], .34)) for it in e.get('items', []) if it.get('at') is not None]
        elif k == 'rw_outage': da = e.get('downAt', _shift(at, 1)); ha = e.get('hoursAt', _shift(da, 1.4)); o += [('sub', _ref(da)), ('roll', _ref(ha), _end(ha, e.get('hoursDur', 2.2))), ('land', _shift(ha, e.get('hoursDur', 2.2)))] + ([('shimmer', _ref(e['upAt']))] if e.get('upAt') is not None else [])
        elif k == 'rb_disc': o += [('sub', _ref(s_.get('at', at))) for s_ in (e.get('steps') or [{'at': at}])]
        elif k == 'rb_coin': ra = e.get('runAt', _shift(at, .4)); o += [('coin', _ref(at))] + ([('roll', _ref(ra), _end(ra, e.get('dur', 1.5))), ('land', _shift(ra, e.get('dur', 1.5)))] if e.get('to') is not None else [])
        elif k == 'rb_card': o += [('paper', _shift(at, -.2))] + [('tick', _ref(r['at'])) for r in e.get('rows', []) if r.get('at') is not None]
        elif k == 'rb_age': o += [('ui', _ref(at)), ('ticks', _ref(e.get('groupsAt', _shift(at, 2.2))), 6, .16)] + ([('pop', _ref(e['chatAt']))] if e.get('chatAt') is not None else [])
        elif k == 'rb_oof': o += [('pop', _ref(e.get('hitAt', _shift(at, 1.2))))] + ([('sub', _ref(e['goneAt']))] if e.get('goneAt') is not None else []) + ([('shimmer', _ref(e['backAt']))] if e.get('backAt') is not None else [])
        elif k == 'rb_logo': o += [('swell', _shift(at, -.2))] + [('tick', _ref(w['at'])) for w in e.get('words', []) if w.get('at') is not None]
        elif k.startswith('fn_'):                      # the Fortnite devices: a click when it opens, a roll under a rolling number, a tick or pop for each thing that arrives
            o.append(('ui', _ref(at)))
            def _roll(x, base):
                if isinstance(x, dict) and x.get('to') is not None:
                    ra = x.get('runAt', _shift(x.get('at', base), .3)); d = x.get('dur', 1.4); return [('roll', _ref(ra), _end(ra, d)), ('land', _shift(ra, d))]
                return []
            o += _roll(e, at)
            for key in ('count', 'timer'): o += _roll(e.get(key), at)
            for key, snd_ in (('items', 'pop'), ('rows', 'tick'), ('tiers', 'pop'), ('slots', 'pop'), ('feed', 'msg'), ('bars', 'tick'), ('mats', 'tick'), ('pins', 'pop'), ('opts', 'pop'), ('phones', None)):
                for it in e.get(key) or []:
                    if snd_ and it.get('at') is not None: o.append((snd_, _ref(it['at'])))
                    for q in ('goneAt', 'outAt'):
                        if it.get(q) is not None: o.append(('sub', _ref(it[q])))
                    if it.get('backAt') is not None: o.append(('shimmer', _ref(it['backAt'])))
            for st_ in (e.get('bus') or {}).get('stops', []):
                if st_.get('at') is not None: o.append(('pop', _ref(st_['at'])))
            if (e.get('bus') or {}).get('at') is not None or e.get('bus'): o.append(('whoosh1', _ref((e.get('bus') or {}).get('at', at))))
            if e.get('storm'): o.append(('swell', _ref(e['storm'].get('at', _shift(at, .6)))))
            if k == 'fn_event' and e.get('mode', 'rocket') == 'rocket': ga = e.get('goAt', _shift(at, 2)); o += [('whoosh1', _ref(ga)), ('thud', _shift(ga, 1.6))]
            if k == 'fn_event' and e.get('mode') == 'hole': o.append(('sub', _ref(e.get('holeAt', _shift(at, .2)))))
            if k == 'fn_victory': o.append(('shimmer', _ref(at)))
            if k == 'fn_chest': oa = e.get('openAt', _shift(at, .8)); o += [('shimmer', _ref(oa)), ('coin', _shift(oa, .25))]
            if k == 'fn_tip': o.append(('type', _ref(e.get('typeAt', _shift(at, .4))), e.get('type', 3), 14))
            if k == 'fn_lobby' and e.get('pressAt') is not None: o.append(('ui', _ref(e['pressAt'])))
            if k == 'fn_lobby' and e.get('flipAt') is not None: o.append(('coin', _ref(e['flipAt'])))
            if k == 'fn_phone' and e.get('selAt') is not None: o.append(('ui', _ref(e['selAt'])))
    if mp:
        o += [('ui', _ref(p['at'])) for p in mp.get('pins', []) if not p.get('quiet')] + [('whoosh1', _ref(r['at'])) for r in mp.get('routes', []) if not r.get('quiet')]   # quiet: already on screen from the scene before
    return o
def B(name, vo, els=(), cues=None, map=None, cam=None, flat=None, snd=(), bg=None, **kw):
    global _seed; _seed += 1; props = {'els': list(els), 'seed': _seed}
    for k, v in (('map', map), ('cam', cam), ('flat', flat), ('bg', bg)):
        if v is not None: props[k] = v
    return S(name, vo, cues=cues, comp='t', props=props, snd=auto_snd(els, map) + list(snd), **kw)
def CH(n, title, q, hold=7.0, **kw):
    return S(f'part{n}', hold=hold, enter='fade', post=.4, comp='fn_chapter', props={'n': n, 'title': title, 'q': q, **kw})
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

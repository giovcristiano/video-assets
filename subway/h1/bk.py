"""Scenes as data for the Stardew Valley film (kit carried over from the Roblox and Terraria films) (rm/src/rst.jsx draws them). Helpers used by h1/build.py.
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
        elif k.startswith('fn_'):
            # the night guard's world: static between feeds, switch clicks for buttons, a clock tick per hour, the 6 AM chime, a roll and a landing for every count
            R = lambda v, d=0.: _ref(v) if d == 0 else _shift(v, d)
            if k in ('fn_cam', 'fn_grid', 'fn_cut'): o.append(('static', _shift(at, -.3)))
            if k == 'fn_cam': o += [('static', _shift(f['at'], -.12)) for f in e.get('flips', [])]
            if k == 'fn_grid': o += [('static', _ref(q['at'])) for q in e.get('cells', []) if q.get('at') is not None]
            if k == 'fn_hud':
                o.append(('boot', _ref(at)))
                for r in e.get('rows', []):
                    ra = r.get('at', _shift(at, .2))
                    o += [('roll', _ref(ra), _end(ra, r.get('dur', 1.4))), ('land', _shift(ra, r.get('dur', 1.4)))] if r.get('to') is not None else [('tick', _ref(ra))]
                b = e.get('big') or {}
                if b.get('to') is not None: ba = b.get('at', _shift(at, .3)); o += [('roll', _ref(ba), _end(ba, b.get('dur', 1.5))), ('land', _shift(ba, b.get('dur', 1.5)))]
                elif b: o.append(('ui', _ref(b.get('at', _shift(at, .3)))))
                if isinstance(e.get('clock'), dict): o.append(('clock', _ref(e['clock'].get('at', at))))
                if e.get('usage'): o.append(('hum', _ref(e['usage'].get('at', _shift(at, .3)))))
            if k == 'fn_clock':
                o += [('clock', _ref(s_['at'])) for s_ in e.get('steps', []) if s_.get('at') is not None]
                if e.get('sixAt') is not None: o.append(('chime', _ref(e['sixAt'])))
            if k == 'fn_phone': o.append(('ring', _ref(at))); o += [('type', _ref(l['at']), l.get('type', 2.4), 14) for l in e.get('lines', []) if l.get('at') is not None]
            if k in ('fn_check', 'fn_news', 'fn_card'): o.append(('paper', _shift(at, -.2)))
            if k == 'fn_check' and e.get('to') is not None: ra = e.get('amtAt', _shift(at, .4)); d = e.get('dur', 1.4); o += [('roll', _ref(ra), _end(ra, d)), ('land', _shift(ra, d))]
            if k == 'fn_news' and e.get('head'): ha = e.get('headAt', _shift(at, .3)); o.append(('type', _ref(ha), min(1.6, len(e['head']) * .035), 12))
            if k in ('fn_map', 'fn_nights'): o.append(('ui', _ref(at))); o += [('tick' if k == 'fn_nights' else 'switch', _ref(q['at'])) for q in e.get('items', e.get('rows', [])) if q.get('at') is not None]
            if k == 'fn_nights': o += [('shimmer', _ref(r['star'])) for r in e.get('rows', []) if r.get('star') is not None]
            if k == 'fn_tickets': o += [('roll', _shift(at, .3), _end(at, .3 + e.get('dur', 2.2))), ('land', _shift(at, .3 + e.get('dur', 2.2)))]
            if k == 'fn_marquee': o.append(('power', _ref(at))); o += [('switch', _ref(l['at'])) for l in e.get('lines', []) if l.get('at') is not None]
            if k == 'fn_site': o.append(('ui', _ref(at))); o += [('type', _ref(l['at']), l.get('type', 2.2), 14) for l in e.get('lines', []) if l.get('at') is not None and l.get('type') != 0]
            if k == 'fn_store':
                o.append(('ui', _ref(at)))
                if e.get('price'): o.append(('pop', _ref(e['price'].get('at', _shift(at, .6)))))
                v = e.get('vote') or {}
                if v.get('pickAt') is not None: o.append(('switch', _ref(v['pickAt'])))
                o += [('msg', _ref(q['at'])) for q in e.get('comments', []) if q.get('at') is not None]
            if k == 'fn_video': o.append(('ui', _ref(at))); v = e.get('views') or {}; va = v.get('at', _shift(at, .6)); o += [('roll', _ref(va), _end(va, v.get('dur', 2.4))), ('land', _shift(va, v.get('dur', 2.4)))] if v else []
            if k == 'fn_editor': o.append(('ui', _ref(at))); o += [('type', _ref(r['at']), r.get('type', .9), 8) for r in e.get('rows', []) if r.get('at') is not None]
            if k == 'fn_room' and e.get('text'): o.append(('type', _ref(e.get('textAt', _shift(at, .3))), len(e['text']) * .05, max(4, len(e['text']) // 2)))
            if k == 'fn_power': o += [('roll', _shift(at, .2), _end(at, .2 + e.get('dur', 2.5))), ('sub', _ref(e.get('outAt', _shift(at, e.get('dur', 2.5) + .3))))]
            if k == 'fn_doors': o += [('switch', _ref(q['at'])) for q in (e.get('left'), e.get('right')) if q and q.get('at') is not None]
            if k == 'fn_teaser': o.append(('ui', _ref(at))); o.append(('hum', _ref(e.get('hidAt', _shift(at, 1)))))
        elif k.startswith('sd_'):
            # the Stardew devices: a soft click when one appears, a roll and a landing for a count, a tick or a pop for each thing that arrives on a cue
            o.append(('ui', _ref(at)))
            g = e.get('gold') or {}
            if g.get('to') is not None: ra = g.get('at', _shift(at, .4)); d = g.get('dur', 1.4); o += [('roll', _ref(ra), _end(ra, d)), ('land', _shift(ra, d))]
            if k == 'sd_fish': ra = e.get('runAt', _shift(at, .5)); d = e.get('dur', 1.8); o += [('roll', _ref(ra), _end(ra, d)), ('land', _shift(ra, d))]
            if isinstance(e.get('fill'), dict): ra = e['fill'].get('at', _shift(at, .4)); o.append(('ticks', _ref(ra), min(10, e['fill']['n']), e['fill'].get('dur', 2) / max(1, min(10, e['fill']['n']))))
            if isinstance(e.get('total'), dict) and e['total'].get('at') is not None: o.append(('land', _ref(e['total']['at'])))
            for key, snd_ in (('items', 'pop'), ('rows', 'tick'), ('lines', 'msg'), ('marks', 'pop'), ('bars', 'pop'), ('seasons', 'shimmer')):
                o += [(snd_, _ref(i['at'])) for i in e.get(key, []) if isinstance(i, dict) and i.get('at') is not None and not (isinstance(i['at'], (int, float)) and i['at'] > 900)]
            if k == 'sd_talk' and e.get('text'): o.append(('type', _shift(at, .25), e.get('type', 2.4), 14))
            if e.get('done') is not None: o.append(('shimmer', _ref(e['done'])))
        elif k.startswith('ss_'):
            if at is None: at = 0.
            # the Subway Surfers devices: a click when one appears, a roll and a landing for every count, typing for flaps and stamps, ticks for rows
            o.append(('ui', _ref(at)))
            if k == 'ss_score' and e.get('to') is not None: ra = _shift(at, .35); d = e.get('dur', 1.6); o += [('roll', _ref(ra), _end(ra, d)), ('land', _shift(ra, d))]
            if k == 'ss_score' and e.get('to') is None: o.append(('land', _shift(at, .3)))
            if k == 'ss_board': o += [('type', _ref(r['at']), .6, 8) for r in e.get('rows', []) if r.get('at') is not None]
            if k == 'ss_line': o += [('whoosh1', _ref(q['at'])) for q in e.get('stops', [])[1:] if q.get('at') is not None] + [('tick', _ref(e['stops'][0]['at']))] if e.get('stops') and e['stops'][0].get('at') is not None else []
            if k == 'ss_tag': o.append(('type', _shift(at, .15), e.get('dur', 1.3), 6))
            if k in ('ss_store', 'ss_chart', 'ss_power', 'ss_ticket'): o += [('tick', _ref(r['at'])) for r in e.get('rows', []) if r.get('at') is not None]
            if k == 'ss_store' and e.get('badge'): o.append(('land', _ref(e.get('badgeAt', _shift(at, .9)))))
            if k == 'ss_store' and e.get('big'): o.append(('land', _ref(e.get('bigAt', _shift(at, 1.5)))))
            if k == 'ss_lanes': o += [('whoosh1', _ref(q['at'])) for q in e.get('swipes', []) if q.get('at') is not None] + [('whoosh1', _ref(q['at'])) for q in e.get('trains', []) if q.get('at') is not None]
            if k == 'ss_coins': o += [('roll', _shift(at, .1), _end(at, 1.0)), ('land', _ref(e.get('splitAt', _shift(at, 1.2))))]
            if k == 'ss_ticket' and e.get('stamp'): o.append(('stamp', _ref(e.get('stampAt', _shift(at, 1.4)))))
            if k == 'ss_toast': o += [('shimmer', _shift(at, .1)), ('land', _shift(at, .45))]
            if k == 'ss_post': o += [('paper', _shift(at, -.2))] + ([('stamp', _shift(at, .9))] if e.get('stamp') else [])
            if k == 'ss_split' and e.get('likes') is not None: o.append(('pop', _ref(e.get('likesAt', _shift(at, 1.2)))))
    if mp:
        o += [('ui', _ref(p['at'])) for p in mp.get('pins', []) if not p.get('quiet')] + [('whoosh1', _ref(r['at'])) for r in mp.get('routes', []) if not r.get('quiet')]   # quiet: already on screen from the scene before
    return o
def B(name, vo, els=(), cues=None, map=None, cam=None, flat=None, snd=(), bg=None, **kw):
    global _seed; _seed += 1; props = {'els': list(els), 'seed': _seed}
    for k, v in (('map', map), ('cam', cam), ('flat', flat), ('bg', bg)):
        if v is not None: props[k] = v
    return S(name, vo, cues=cues, comp='t', props=props, snd=auto_snd(els, map) + list(snd), **kw)
def CH(n, title, q, hold=7.0, **kw):
    return S(f'part{n}', hold=hold, enter='fade', post=.4, comp='ss_chapter', props={'n': n, 'title': title, 'q': q, **kw})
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
    cr = ''                      # no credit or source line on screen (credits go in the description, from h1/photos.json)
    return dict(k='zphoto', src=src, at=at, credit=cr, **({'label': label} if label else {}), **({'sub': sub} if sub else {}), **kw)
def zc(name, at=0, marks=(), w=1440, cap=None, **kw):
    """a real capture on a paper card; marks = [(highlight key, time), ...] sweep the marker over the measured words"""
    c = CAPS.get(name, {}); hls = []
    for key, when in marks:
        for i, b in enumerate((c.get('hl') or {}).get(key) or []): hls.append(dict(b=b, at=when if i == 0 else _shift(when, .28 * i)))
    return dict(k='zshot', src=name, at=at, w=w, hl=hls, **({'cap': cap} if cap else {}), **kw)
def Z(k, **kw): return dict(k=k, **kw)
def BG(src, **kw):
    kw.pop('what', None); return dict(src=src, cap='', **kw)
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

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
        for sf in e.get('sfx', ()): o.append((sf[0], _ref(sf[1])) + tuple(sf[2:]))      # an element may name its own sounds: [('pop', at), ('ticks', at, n, step)]
        k = e['k']; at = e.get('at'); ok = at is not None and not _neg(at)
        items = lambda key: [i for i in e.get(key, []) if isinstance(i, dict) and i.get('at') is not None and not _neg(i['at'])]
        if k == 'shot':
            if not _neg(at): o.append(('paper', _shift(at, -.3)))
            o += [('mark', _ref(h['at'])) for h in e.get('hl', []) if not _neg(h['at'])]
        elif k == 'num' and ok: d = e.get('dur', 1.3); o += [('roll', _ref(at), _end(at, d)), ('land', _shift(at, d))]
        elif k == 'photo' and ok: o.append(('paper', _shift(at, -.25)))
        elif k in ('face', 'badge', 'logo') and ok: o.append(('pop', _ref(at)))
        elif k == 'flag' and ok: o.append(('ui', _ref(at)))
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
def _zshot(e, at, ok, items): return ([('paper', _shift(at, -.3))] if not _neg(at) else []) + [('mark', _ref(h['at'])) for h in e.get('hl', []) if not _neg(h['at'])]
def _znum(e, at, ok, items):
    o = [('roll', _ref(at), _end(at, e.get('dur', 1.2))), ('land', _shift(at, e.get('dur', 1.2)))] if ok and e.get('to') is not None else [('ui', _ref(at))] if ok else []
    if e.get('segs'): o.append(('ticks', _shift(e['segs'].get('at', at), .5 if e['segs'].get('at') is None else 0), e['segs']['fill'], .22))
    return o
def _zline(e, at, ok, items):
    o = [('tick', _ref(i['at'])) for i in items('items')]; bad = [i['badAt'] for i in e.get('items', []) if i.get('badAt') is not None]
    return o + ([('thud', _ref(bad[0]))] if bad else [])
SND_MORE.update({'zpair': _its('pop'), 'zshot': _zshot, 'znum': _znum, 'zdate': _one('ui'), 'zwho': _one('pop'), 'zline': _zline, 'zlist': _its('tick'),
 'zwords': lambda e, at, ok, items: ([('type', _ref(at), e['type'] if e.get('type') not in (None, True) else 2.2, 14)] if e.get('type') and ok else [])})
import re as _re
# ---- fourth pass (20 Nov, night). Gio: "too AI-ish... copy/paste lazy templating", "get rid of all the sources that aren't pictures or quotes".
# The mission-control dressing goes: a small caption survives only if it tells the viewer something the narrator does not (a quote's source, a place,
# a unit, what a number is), and then it is written as ordinary text, not as letter-spaced capitals. Everything else is dropped here, in one place.
KEEP = [('14 NOVEMBER 2026', '14 November 2026'), ('EVERYTHING LAUNCHED TO ORBIT', 'Everything launched to orbit in 2025, by mass'), ('ACTIVE, STEERABLE SATELLITES', 'Active, steerable satellites in orbit'), ('NASDAQ · FIRST DAY', 'Nasdaq · first day of trading'), ('EIGHTEEN YEARS EARLIER', 'Eighteen years earlier'), ('TALL · STEEL', 'tall · steel'), ('STARSHIP · FLIGHT 15', 'Starship, flight 15'), ('STARBASE · PAD 2', 'Starbase, pad 2 · 3:20 p.m.'), ('HOURS AND MINUTES AFTER LIFTOFF', 'hours and minutes after liftoff'),
 ('ELON MUSK · TO CBS, 2014', 'Elon Musk, to CBS, 2014'), ('SHARE AWARD', "Elon Musk's share award, 13 January 2026"), ('LOGAN, UTAH', 'Summer 2001 · Logan, Utah'), ('MOSCOW · FEBRUARY 2002', 'Moscow, February 2002'),
 ('21 METRES', '21 metres · two stages · one small satellite'), ("MUSK'S TARGET FOR THE FIRST LAUNCH", "Musk's target for the first launch"), ('REAGAN TEST SITE', 'Reagan Test Site, US Army'),
 ('290 KM', '290 km up, short of orbit'), ('KOENIGSMANN, ON FLIGHT 2', 'Koenigsmann, on flight 2'), ('TO CBS, 60 MINUTES', 'to CBS, 60 Minutes'), ('MISSION CONTROL · 28 SEPTEMBER 2008', 'Mission control, 28 September 2008'),
 ('COMMERCIAL RESUPPLY SERVICES', 'up to · Commercial Resupply Services'), ('PLANETSPACE', 'part of the PlanetSpace team'), ('AS HE TOLD CBS', 'Musk, as he told CBS in 2014'),
 ('COMMERCIAL ORBITAL TRANSPORTATION', 'Commercial Orbital Transportation Services, 2006'), ('NINE MERLIN ENGINES', 'nine Merlin engines'), ('60 MINUTES · MARCH 2012', '60 Minutes, March 2012'),
 ("MUSK'S CLAIM", "Musk's claim: price per launch"), ('US COURT OF FEDERAL CLAIMS', 'US Court of Federal Claims'), ('FLIGHTS PER ROCKET', 'flights per rocket'), ('BRAND-NEW AIRLINER', 'one brand-new airliner, one flight'),
 ('NEW SHEPARD', 'New Shepard, November 2015'), ('FALCON 9 · DECEMBER 2015', 'Falcon 9, December 2015'), ('DRONE SHIP', 'drone ship, Atlantic Ocean'), ('27 ENGINES', '27 engines, 3 boosters'),
 ('COST TO ORBIT', "cost to orbit, by the company's own account"), ('KENNEDY SPACE CENTER', 'Kennedy Space Center, Florida'), ('FIXED-PRICE CONTRACT', 'a fixed-price contract'), ("SPACEX'S ACCOUNT", "SpaceX's account"),
 ('EACH DOT IS TEN', 'roughly, in orbit · each dot is ten'), ('STARLINK SUBSCRIBERS', 'Starlink subscribers'), ('SHE TOLD INVESTORS', 'what Starlink could become, she told investors'), ('SEPTEMBER 2022', 'September 2022'),
 ('ILLUSTRATIVE', 'Starlink coverage (illustrative)'), ('MUSK, SPEAKING IN', 'Musk, speaking in'), ('THE METHOD, IN THE PROSPECTUS', 'the method, in the prospectus'), ('STARSHIP TEST FLIGHTS', 'Starship test flights'),
 ('INJURIES PER 100 WORKERS', 'injuries per 100 workers, 2022'), ('NETWORK CAPACITY', 'network capacity put up in one launch'), ('OPERATING RESULT', 'the AI business · operating result, 2025'),
 ('REPORTED AGAIN', 'the same year, reported again'), ('WRITTEN OFF', 'written off, in 2023'), ('THE SAME PLAN, IN THE RISK FACTORS', 'the same plan, in the risk factors'), ('NET LOSS', 'the whole company · net loss'),
 ('THREE MONTHS TO 30 SEPTEMBER', 'three months to 30 September'), ('SUPER INTELLIGENCE', 'SI = "Super Intelligence", the renamed AI segment'), ('NET INCOME', 'net income, one quarter'),
 ('PARAPHRASED', "the funds' warning, paraphrased"), ('VALUED AT, ROUGHLY', 'what the company was valued at, roughly'), ('A SECOND LETTER', 'a second letter, 9 June 2026'), ('FORM S-1', 'Form S-1, executive compensation'),
 ('30 SEPTEMBER 2026', '30 September 2026'), ('ONE SENTENCE IN THE RISK FACTORS', 'one sentence in the risk factors'), ('SAME FLIGHT', 'the booster, same flight'), ('TYCOON MEDIA', 'TYCOON MEDIA')]
def _keep(txt):
    if txt in ('2014', '2025'): return txt
    for frag, new in KEEP:
        if frag in txt: return new
    return None
def _labels(els):
    out = []
    for e in els:
        if e.get('k') == 'm':
            new = _keep(str(e.get('text', '')))
            if new is None: continue
            e = dict(e, text=new)
        elif e.get('k') == 'clock' and e.get('label'):
            new = _keep(str(e['label'])); e = dict(e)
            if new is None: e.pop('label')
            else: e['label'] = new
        out.append(e)
    return out
_SRC = _re.compile(r"(Source|Sources|Document|Figure|Figures|Estimate|Arithmetic from|Reported by|Left|Right|Quote|Walter Isaacson|Q3 2026 results|NASA Johnson|NASA[.]$)")
def _note(s):
    """No source lines at the foot of the frame (sources are in the description). Only a note the picture needs survives: an illustration, a scale, a disputed or unconfirmed claim."""
    if not s: return None
    keep = [x for x in _re.split(r"(?<=[a-z0-9)'\"]\.)\s+(?=[A-Z])", s.strip()) if not _SRC.match(x)]
    return ' '.join(keep) or None
def B(name, vo, els=(), cues=None, map=None, src=None, cam=None, light=None, limb=None, flat=None, snd=(), bg=None, **kw):
    global _seed; _seed += 1; props = {'els': list(els), 'seed': _seed}
    els = _labels(els); src = _note(src); props['els'] = list(els)
    for k, v in (('map', map), ('src', src), ('cam', cam), ('light', light), ('limb', limb), ('flat', flat), ('bg', bg)):
        if v is not None: props[k] = v
    return S(name, vo, cues=cues, comp='t', props=props, snd=auto_snd(els, map) + list(snd), **kw)
NAMES = ['The Spreadsheet', 'The Island', 'One Number', 'The Customer', 'The Monopoly', 'The Landing', 'Crew', 'Starlink', 'Starship', 'The Merger', 'The Price']
ERAS = ['2001–02', '2003–08', '2008', '2006–12', '2013–15', '2015–18', '2014–25', '2015–26', '2016–26', '2025–26', '2026']
# fourth pass: every chapter card sits on its own real photograph (none of them used anywhere else in the film)
CHP = {1: ('mars_hubble', 'Mars, seen by the Hubble Space Telescope', '100% 50%', .9, 'contain'), 2: ('taongi', 'A Marshall Islands atoll from the Space Station (Taongi, 2022)', '50% 50%', .7),
 3: ('crescent_earth', 'A crescent Earth, photographed by the Artemis II crew, April 2026', '30% 50%', 1.0), 4: ('cargo_app23', 'A cargo Dragon approaches the Space Station, June 2023', '30% 50%', .85),
 5: ('slc37_air', 'Launch Complex 37, the Delta IV pad at Cape Canaveral, 2009', '60% 50%', .6), 6: ('ng20_landing', 'A Falcon 9 booster lands at Cape Canaveral, 30 January 2024', '50% 38%', .62),
 7: ('crew9_fire', 'A Falcon 9 and Crew Dragon on the pad, September 2024', '50% 50%', .9), 8: ('starlink_liftoff', "A Falcon 9 lifts off with Starlink satellites, behind NASA's Moon rocket on its pad, April 2022", '50% 30%', .6),
 9: ('percy_selfie', "Mars, photographed by NASA's Perseverance rover, April 2021", '50% 50%', .62), 10: ('limb_airglow', 'Airglow over the Earth, from the Space Station, September 2025', '50% 50%', .85),
 11: ('nyc_night', 'New York City at night, from the Space Station, December 2020', '50% 50%', .9)}
def CH(n, q):
    ph_, what, pos, b, *pf = CHP[n]; cr = PHOTOS.get(ph_, {}).get('credit', '')
    return S(f'part{n}', hold=9.2, enter='fade', post=.4, comp='sx_chapter', props={'q': q, 'n': n, 'title': NAMES[n - 1], 'photo': ph_, 'cap': f'{what} · {cr}', 'pos': pos, 'b': min(b, .8), **({'pfit': pf[0]} if pf else {})})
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
    P = PHOTOS.get(src, {}); cr = P.get('credit', ''); return dict(src=src, ext=P.get('ext', 'jpg'), cap=' · '.join(x for x in ((what or ''), cr) if x), **kw)
def BGS(name, what, **kw):
    """a capture of a page behind the board"""
    return dict(src=name, dir='shots', ext='png', cap=what, **kw)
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

# ---- the editorial grammar (fifth pass, 20 Nov night): one real thing per frame. See rm/src/ed.jsx.
def ph(src, at=0, label=None, sub=None, what=None, **kw):
    """a real photograph filling the frame; what it shows and whose it is sit very small inside the picture (credit from h1/photos.json)"""
    P = PHOTOS.get(src, {}); cr = ' · '.join(x for x in ((what or ''), P.get('credit', '')) if x)
    return dict(k='zphoto', src=src, ext=P.get('ext', 'jpg'), at=at, credit=cr, **({'label': label} if label else {}), **({'sub': sub} if sub else {}), **kw)
def page(name, at=0, what='', **kw):
    """a capture of a real page filling the frame (a company's own page with its own picture)"""
    return dict(k='zphoto', src=name, dir='shots', ext='png', at=at, credit=what, **kw)
def zc(name, at=None, marks=(), w=1440, **kw):
    """a real capture on a paper card, centred; marks = [(highlight key, time), ...]"""
    e = cap(name, at, marks, w=w, **kw); e['k'] = 'zshot'; e.pop('x', None); e.pop('y', None); return e
def Z(k, **kw): return dict(k=k, **kw)

import math
def MPT(lon, lat):
    """a place on the film's map (same projection as rm/mkmap.mjs: Mercator centred on the Pacific)"""
    l = ((lon - 180 + 180) % 360) - 180; sc = 1920 / (2 * math.pi)
    return [round(960 + math.radians(l) * sc, 1), round(640 - sc * math.log(math.tan(math.pi / 4 + math.radians(lat) / 2)), 1)]

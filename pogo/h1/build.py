"""The Entire Story of Pokémon GO: scene specs for every part.   H1_VOICE=vincent python3 h1/build.py [part ...]
Part 1 = cold open + chapter 1, parts 2 to 9 = chapters 2 to 9. Every duration and cue comes from Vincent's own take (tts/ev/vincent).
On screen: the publisher's own trailers (h1/clips.json, when downloaded), free-licence photographs (credits in h1/photos.json), and the film's own
Pokémon GO devices (rm/src/pg.jsx). No Pokémon, Poké Ball or trainer is drawn; nobody is named on screen without a photograph."""
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tl import S, build, ROOT, D as DUR
from bk import *
# ---- the photographs of each chapter's era, in the order they are used when a scene does not name its own
POOL = {1: ['gplex1', 'earthteam', 'gplexhq', 'gcar', 'sfbay', 'gplex2', 'sftel', 'hanke1'],
        2: ['sfbay', 'bethesda', 'delft', 'plaque', 'times1', 'shibuya1', 'sydney2', 'bern3'],
        3: ['shibuya2', 'gplex2', 'nhq1', 'nhq2', 'times1', 'shibuya1'],
        4: ['shibuya1', 'nhq1', 'bern1', 'yoko5', 'pokestop19', 'bern5', 'sfbay'],
        5: ['cp1', 'lon02', 'anch', 'berlin1', 'jpf2', 'mex1', 'lon08', 'hotdog', 'dallas2', 'moscow', 'shatin', 'lon14', 'pau', 'stock16', 'helsinki1', 'potala', 'jpf4', 'gavle', 'berlin2', 'lon20', 'dallas4', 'mex3', 'sapporo16'],
        6: ['ddorf2', 'bench', 'gron2', 'fest04', 'fest09', 'fest21', 'fest25', 'fest30', 'grant1', 'happening', 'lillo'],
        7: ['ober05', 'owasso2', 'osu1', 'mall18', 'cita1', 'porto2', 'yoko2', 'dort1', 'ober11', 'cita3', 'porto4', 'osu2', 'dort2', 'yoko4', 'spieler18', 'safari1', 'safari3'],
        8: ['phone', 'leipzig', 'bris1', 'goi3', 'hann', 'bris3', 'nanakita', 'goi2', 'tram', 'bris2'],
        9: ['goi1', 'culver2', 'nanakita', 'dort3', 'sfbay', 'tram', 'goi2', 'bris2', 'safari5']}
ERA = {'n': 1, 'i': {k: 0 for k in POOL}}
# ---- real moving footage (h1/clips.py, the publisher's own trailers): which sources each chapter draws on; a clip is not shown twice until its source has run out
CJ = json.load(open(f'{ROOT}/h1/clips.json')) if os.path.exists(f'{ROOT}/h1/clips.json') else {'clips': {}, 'pools': {}}
BADV = {'rv00', 'rv01', 'rv02', 'rv03', 'rv04', 'rv06', 'rv07', 'rv08', 'rv09', 'rv10', 'rv11', 'rv13', 'rv14', 'rv15', 'rv16', 'rv17', 'rv18', 'g2b00', 'gm05', 'gm08', 'gm09', 'ft02', 'go02'}     # trailer shots with their own lettering (cut at the frame edge, slogans, on-screen names)
CL, VP = CJ['clips'], {k: [c for c in v if c not in BADV and os.path.exists(f'{ROOT}/rm/public/a/vid/{c}.mp4')] for k, v in CJ['pools'].items()}
VERA = {1: ['field'], 2: ['ingress'], 3: ['maps'], 4: ['reveal', 'launch'], 5: ['launch', 'reveal'], 6: ['gen2', 'launch'], 7: ['raids', 'cday', 'trade', 'later'], 8: ['beyond', 'remote', 'later'], 9: ['later', 'ten']}
VI = {}; VUSE = []
def nclip(srcs=None):
    srcs = [s for s in (srcs or VERA[ERA['n']]) if VP.get(s)]
    if not srcs: return None
    for s_ in srcs:
        if VI.get(s_, 0) < len(VP[s_]): VI[s_] = VI.get(s_, 0) + 1; return VP[s_][VI[s_] - 1]
    for s_ in srcs: VI[s_] = 0
    return nclip(srcs)
def vseq(total, kind, srcs=None, t0=0., **lab):
    """clips laid end to end to cover `total` seconds of a scene: [zvid, ...] or None when there is no footage"""
    els = []; t = 0.
    if total < .1: return []
    while t < total - .05:
        c = nclip(srcs)
        if c is None: return None
        L = min(CL[c]['dur'] - .2, total - t)
        if total - t - L < 1.6 and total - t > L: L = (total - t) / 2 if (total - t) / 2 <= CL[c]['dur'] - .2 else L
        els.append(Z('zvid', src=c, at=round(t0 + t, 2), len=round(L, 2), **(lab if not els else {}))); VUSE.append((ERA['n'], kind, c, round(L, 2))); t += L
    return els
def fill(spec, bs):
    """second pass, with the scene's real length: a run of pictures marked for footage gives way to the publisher's own trailer clips of that era"""
    m = spec['_v']; d = bs['dur']; ERA['n'] = m['era']; pr = spec['props']
    v = vseq(d, m['kind'], m['vsrc'], **m['lab'])
    if v: pr['els'] = v
STAT = {}
def era(n): ERA['n'] = n; return []
def nxt():
    """the next photograph of the chapter's era, so no two scenes in a row sit on the same one"""
    e = ERA['n']; ok = [x for x in POOL[e] if have(x)] or [x for p in POOL.values() for x in p if have(x)][:1] or ['sfbay']; x = ok[ERA['i'][e] % len(ok)]; ERA['i'][e] += 1; return x
def count(kind, src): STAT.setdefault((ERA['n'], kind), []).append(src)
OWN = ('pg_map', 'pg_px', 'pg_ship', 'pg_world')          # these draw their whole frame; the others sit over a dimmed photograph
def D(sn, vo, k, cues=None, pre=.35, post=1.15, gaps=None, bg=None, more=(), b=.42, **dev):
    """one Pokémon GO device for the scene; an overlay device sits over a real photograph, dimmed so the type reads"""
    own = k in OWN
    if not own: bg = bg if (bg and have(bg)) else nxt(); count('behind', bg)
    if dev.get('src') and not have(dev['src']): dev['src'] = bg if not own else nxt()      # a phone shows a real photograph on its screen; never one that is not installed
    else: count('device', k)
    dev.setdefault('at', 0)
    return B(sn, vo, pre=pre, post=post, gaps=gaps, flat=True, cues=cues, bg=None if own else BG(bg, b=b, sat=.9, zoom=[1.0, 1.07]), els=[Z(k, **dev)] + list(more))
def P(sn, vo, pics=None, label=None, sub=None, cues=None, pre=.3, post=.95, gaps=None, n=None, per=3.2, li=0, foot=False, vsrc=None, **kw):
    """real photographs filling the frame, one after another; nothing on top unless a label is given (and then only on one of them).
    foot=True: the run gives way to the publisher's trailer clips of the era when they are there"""
    tot = pre + sum(DUR.get(l, 3.) for l in vo) + .3 * (len(vo) - 1) + post
    if pics is None: pics = [nxt() for _ in range(n or max(1, round(tot / per)))]
    pics = [p for p in pics if have(p)] or [nxt()]
    sg = tot / len(pics); els = []; li = min(li, len(pics) - 1)
    for i, p in enumerate(pics):
        lab = dict(label=label, **({'sub': sub} if sub else {})) if (label and i == li) else {}
        count('labelled' if lab else 'alone', p)
        els.append(ph(p, round(i * sg, 2), b=1.0, sat=1.0, vig=.22, fade=.3, len=sg + .4, zoom=([1.02, 1.09] if i % 2 == 0 else [1.09, 1.02]), **lab, **kw))
    sc = B(sn, vo, pre=pre, post=post, gaps=gaps, flat=True, cues=cues, els=els)
    if foot: sc['_v'] = dict(vsrc=vsrc, era=ERA['n'], kind='labelled' if label else 'alone', lab=(dict(label=label, **({'sub': sub} if sub else {})) if label else {}))
    return sc
QP = {'hanke1': (50, 28), 'hanke2': (57, 21), 'iwata1': (50, 30), 'masuda1': (50, 30), 'page1': (50, 25)}
def Q(sn, vo, lines, who, photo, role=None, cues=None, post=1.0, **kw):
    """a quote typed into the speech panel, the speaker's photograph in its round frame"""
    px, py = QP.get(photo, (50, 30))
    return D(sn, vo, 'pg_quote', cues=cues, post=post, lines=lines, name=who, role=role, **({'photo': photo, 'px': px, 'py': py} if have(photo) else {}), **kw)
CHS = ['Beneath the Surface', 'Portals', 'April Fools', 'Leaving Google', 'July', 'Gone', 'The Long Way Back', 'Stay Home', 'Ten Years']
YRS = ['2001 to 2012', '2012 to 2014', '2014 to 2015', '2015 to 2016', '2016', '2016 to 2017', '2017 to 2019', '2020 to 2024', '2024 to 2026']
def CP(n, q, photo):
    photo = photo if have(photo) else nxt(); count('behind', photo)
    return CH(n, CHS[n - 1], q, photo=photo, all=CHS, years=YRS)
RED = '#ff5a5f'; GOLD = '#ffc83d'; TEAL = '#22c9ad'; PURP = '#8a6cff'
# a few fixed places on the town map (map space 2400 x 1600, camera centred on 1200, 800)
ST = [(880, 700), (1420, 860), (1100, 1080), (1620, 640), (760, 1000), (1300, 560), (1760, 1040), (1000, 520)]
def stops(ats, c=None): return [dict(x=ST[i][0], y=ST[i][1], at=a, **({'c': c} if c else {})) for i, a in enumerate(ats)]

COLD = era(5) + [
 D('stampede', ['co01', 'co02', 'co02b'], 'pg_map', cues={'c': 'Central Park', 'r': 'sprinting'}, seed=5, night=True, label='Central Park, New York', sub='Near Fifth Avenue and 60th Street, 14 July 2016', labelAt=['c', -.2],
   crowd={'at': ['r', -.4], 'n': 170, 'dur': 3.2, 'x': 1250, 'y': 760, 'spread': 170}, pins=[{'x': 1250, 'y': 760, 'at': ['c', 0]}]),
 P('nothing', ['co03'], ['cp1', 'lon02']),
 D('three', ['co04'], 'pg_world', cues={'e': 'Eight days', 'f': 'free game', 't': 'three countries'}, title='6 July 2016', lit=[{'n': ['United States of America', 'Australia', 'New Zealand'], 'at': ['t', -.2]}],
   label='A free game, on phones', labelAt=['f', -.1]),
 D('hundred30', ['co05'], 'pg_odo', cues={'m': 'one hundred and thirty'}, to=130, suf='million', runAt=['m', -.6], dur=1.6, label='downloads in its first month', sub='No mobile game had done it before', bg='lon08'),
 D('doubled', ['co06'], 'pg_line', cues={'n': 'Nintendo', 't': 'twice', 's': 'seven trading'}, bg='nhq1', b=.35, title='Nintendo, value of the company', min=0, max=48,
   pts=[{'v': 20, 'txt': 'Before launch', 'd': '6 July 2016', 'at': ['n', -.1]}, {'v': 42.5, 'txt': 'More than doubled', 'd': '19 July 2016', 'at': ['t', -.3], 'big': True}]),
 P('stopped', ['co07'], ['ddorf2', 'bench']),
 D('ninebn', ['co08'], 'pg_odo', cues={'n': 'nine billion'}, pfx='$', to=9, suf='billion', runAt=['n', -.6], dur=1.4, label='Ten years later', bg='goi1'),
 P('title', ['co09'], ['lon14'], label='The Entire Story of Pokémon GO', pre=.4, post=.9),
 D('mapman', ['co10'], 'pg_map', cues={'w': 'whole world'}, seed=11, zoom=[1.25, .85], rot=[-14, 8], pins=stops([['w', 0], ['w', .2], ['w', .35], ['w', .5], ['w', .6]]), post=1.0),
]
P1 = era(1) + [
 CP(1, 'What else could a map be for?', 'sfbay'),
 P('hanke', ['p1_01'], ['hanke1'], label='John Hanke', sub='Keyhole, 2001', pos='50% 30%'),
 D('texas', ['p1_01b', 'p1_01c', 'p1_01d'], 'pg_world', cues={'w': 'West Texas', 'm': 'magazines', 'a': 'Austin', 'f': 'foreign service', 'b': 'Berkeley'}, title='From West Texas to Berkeley', zoom=[1.0, 1.25],
   lit=[{'n': ['United States of America'], 'at': ['w', -.2]}, {'n': ['Myanmar'], 'at': ['f', 0], 'c': GOLD}],
   pins=[{'p': 'wtexas', 'l': 'West Texas', 'at': ['w', 0], 'dy': -10}, {'p': 'austin', 'l': 'University, Austin', 'at': ['a', 0], 'dy': 34}, {'p': 'yangon', 'l': 'Foreign service, Myanmar', 'at': ['f', .3], 'dx': -420}, {'p': 'berkeley', 'l': 'Berkeley, MBA', 'at': ['b', 0], 'dy': -70}],
   arcs=[{'from': 'wtexas', 'to': 'austin', 'at': ['a', -.4]}, {'from': 'austin', 'to': 'yangon', 'at': ['f', -.2], 'c': GOLD}, {'from': 'yangon', 'to': 'berkeley', 'at': ['b', -.4]}]),
 D('meridian', ['p1_01e', 'p1_01f'], 'pg_map', cues={'a': 'Archetype', 'm': 'Meridian', 's': 'They sold'}, seed=24, night=True, zoom=[1.15, .9],
   crowd={'at': ['m', 0], 'n': 90, 'dur': 2.6, 'spread': 300}, label='Meridian 59', sub='Archetype Interactive', labelAt=['m', -.1]),
 D('keyhole', ['p1_02'], 'pg_world', cues={'s': 'satellite', 'f': 'fly down'}, title='Keyhole', zoom=[1, 1.35], lit=[{'n': ['United States of America'], 'at': ['f', -.2]}], pins=[{'p': 'mtv', 'at': ['f', 0], 'l': 'Any street'}]),
 D('browser', ['p1_02d', 'p1_02b'], 'pg_phone', cues={'e': 'earth browser', 'i': 'investors'}, mode='notif', src='earthteam', label='"An earth browser"', labelAt=['e', -.2],
   items=[{'app': 'KEYHOLE, INVESTORS', 't': 'Sony', 'at': ['i', .5]}, {'app': 'KEYHOLE, INVESTORS', 't': 'Nvidia', 'at': ['i', .9]}, {'app': 'KEYHOLE, INVESTORS', 't': 'In-Q-Tel', 'at': ['i', 1.3]}], bg='sfbay'),
 D('baghdad', ['p1_02c'], 'pg_world', cues={'i': 'invasion of Iraq', 'b': 'Baghdad'}, title='2003', zoom=[1.0, 1.45], lit=[{'n': ['Iraq'], 'at': ['i', 0], 'c': GOLD}], pins=[{'p': 'baghdad', 'l': 'Baghdad, from above', 'at': ['b', -.2]}],
   label='Keyhole\'s 3-D images, on the news', labelAt=['b', .3]),
 P('bought', ['p1_03'], ['gplex1'], label='2004: Google buys Keyhole'),
 D('price', ['p1_03b'], 'pg_odo', cues={'t': 'thirty-five'}, pfx='$', to=35, suf='million', runAt=['t', -.6], dur=1.2, label='the price for Keyhole', bg='gplex2'),
 P('earth', ['p1_04'], ['earthteam'], label='Google Earth'),
 D('division', ['p1_05'], 'pg_map', cues={'g': 'Google Maps', 'e': 'Google Earth', 's': 'Street View'}, seed=4, title='The map division, run by John Hanke',
   pins=[{'x': 880, 'y': 760, 'at': ['g', 0]}, {'x': 1250, 'y': 680, 'at': ['e', 0]}, {'x': 1550, 'y': 900, 'at': ['s', 0]}], walk={'pts': [[600, 1150], [880, 1150], [880, 760], [1250, 760], [1250, 680], [1550, 680], [1550, 900]], 'at': ['g', -.3], 'dur': 3.4}),
 D('twothousand', ['p1_05b'], 'pg_odo', cues={'t': 'two thousand'}, to=2000, runAt=['t', -.6], dur=1.3, label='people in his division', sub='By 2010', bg='gplexhq', steps=False),
 P('roads', ['p1_06'], ['gcar', 'gplexhq']),
 D('sofa', ['p1_07'], 'pg_map', cues={'w': 'What if', 'o': 'out into the world'}, seed=6, me={'x': 900, 'y': 1050, 'at': ['w', 0]}, walk={'pts': [[900, 1050], [900, 760], [1300, 760], [1300, 560]], 'at': ['o', -.4], 'dur': 2.4},
   pins=[{'x': 1300, 'y': 560, 'at': ['o', .6]}], label='2010', labelAt=['w', -.2]),
 Q('hungry', ['p1_07b'], [{'t': '"I saw an opportunity to use technology\nto help people get out into the real world."', 'at': .2, 'type': 2.6}], 'John Hanke', 'hanke1', role='Berkeley Haas, 2017'),
 P('son', ['p1_07c'], ['sfbay', 'gplex2'], label='His son was in eighth grade', sub='And getting deep into games', li=0),
 Q('community', ['p1_07d'], [{'t': '"To encourage people to actually\nmeet up in the real world."', 'at': 2.4, 'type': 2.2}], 'John Hanke', 'hanke2', role='2014'),
 P('page', ['p1_08'], ['page1'], label='Larry Page', sub='Co-founder of Google', pos='50% 25%'),
 D('labs', ['p1_09'], 'pg_map', cues={'o': 'October 2010', 'n': 'Niantic Labs'}, seed=19, pins=[{'x': 1200, 'y': 800, 'at': ['n', -.2], 'c': TEAL, 's': 1.3}], label='Niantic Labs', sub='A start-up inside Google, October 2010', labelAt=['n', -.1]),
 D('ship', ['p1_10', 'p1_11'], 'pg_ship', cues={'w': 'whaling', 'b': 'buried'}, buryAt=['b', -.4], year='1849', yearAt=['w', -.2], label='The Niantic', sub='A whaling ship, dragged ashore in San Francisco', labelAt=['w', .4]),
 Q('beneath', ['p1_12'], [{'t': '"There is a lot of cool stuff beneath\nthe surface of things."', 'at': .2, 'type': 2.0}], 'John Hanke', 'hanke1', role='Niantic'),
 D('field', ['p1_13', 'p1_13b'], 'pg_phone', cues={'w': 'Walk near', 'y': 'You did not'}, mode='notif', src='sftel', label='Field Trip, 2012', sub='Walk past something interesting, and the phone tells you', labelAt=['w', -.2],
   items=[{'app': 'FIELD TRIP', 't': 'A historic building', 's': 'Just around the corner', 'at': ['w', .6]}, {'app': 'FIELD TRIP', 't': 'A good restaurant', 's': '200 metres ahead', 'at': ['y', -.2]}], bg='sfbay'),
 P('nothit', ['p1_14', 'p1_14b', 'p1_15'], ['sftel', 'sfbay'], foot=True),
]
P2 = era(2) + [
 CP(2, 'What if the whole world were a game board?', 'times1'),
 D('ingress', ['p2_01', 'p2_02'], 'pg_map', cues={'n': 'November', 'i': 'Ingress'}, seed=7, nodes=[{'x': 900, 'y': 700, 'f': 'n', 'at': ['n', 0]}, {'x': 1450, 'y': 760, 'f': 'n', 'at': ['n', .4]}, {'x': 1150, 'y': 1100, 'f': 'n', 'at': ['n', .8]}],
   label='Ingress', sub='November 2012, Android, invitation only', labelAt=['i', -.1]),
 D('sides', ['p2_03'], 'pg_map', cues={'e': 'Enlightened', 'r': 'Resistance'}, seed=8, title='Two sides',
   nodes=[{'x': 800, 'y': 650, 'f': 'g', 'at': ['e', 0]}, {'x': 1000, 'y': 1000, 'f': 'g', 'at': ['e', .3]}, {'x': 1500, 'y': 650, 'f': 'b', 'at': ['r', 0]}, {'x': 1650, 'y': 1000, 'f': 'b', 'at': ['r', .3]}], links=[{'n': [0, 1], 'at': ['e', .6]}, {'n': [2, 3], 'at': ['r', .6]}],
   label='Enlightened and Resistance', labelAt=['r', .4]),
 P('portals', ['p2_04'], ['bethesda', 'delft', 'plaque'], label='Real landmarks became portals'),
 D('walkto', ['p2_05', 'p2_06'], 'pg_map', cues={'p': 'physically walk', 'l': 'Link three', 'y': 'became yours'}, seed=9,
   nodes=[{'x': 880, 'y': 700, 'f': 'g', 'at': ['p', .4]}, {'x': 1500, 'y': 760, 'f': 'g', 'at': ['l', -.1]}, {'x': 1150, 'y': 1120, 'f': 'g', 'at': ['l', .3]}],
   links=[{'n': [0, 1], 'at': ['l', .5]}, {'n': [1, 2], 'at': ['l', .9]}, {'n': [2, 0], 'at': ['l', 1.3]}], fields=[{'n': [0, 1, 2], 'at': ['y', -.2]}],
   walk={'pts': [[600, 1200], [600, 700], [880, 700]], 'at': ['p', -.6], 'dur': 1.4}),
 Q('warcraft', ['p2_07', 'p2_07b', 'p2_07c'], [{'t': 'Something like World of Warcraft,\nplayed out in the real world.', 'at': .4, 'type': 2.2}, {'t': '"I was thinking exactly about Meridian 59."', 'at': ['m', -1.6], 'type': 1.6},
   {'t': '"It gives people an excuse to meet other real people."', 'at': ['e', 0], 'type': 2.0}], 'John Hanke', 'hanke1', role='describing Ingress', cues={'m': 'Meridian', 'e': 'an excuse'}),
 D('team35', ['p2_08'], 'pg_odo', cues={'t': 'thirty-five'}, to=35, runAt=['t', -.6], dur=1.2, label='people at Niantic', bg='gplex2', steps=False),
 D('drew', ['p2_09', 'p2_09b'], 'pg_map', cues={'s': 'submitted', 'f': 'A fountain', 'p': 'a plaque', 'a': 'street art'}, seed=10, night=True, zoom=[1.1, .9],
   nodes=[{'x': x, 'y': y, 'f': 'n', 'at': ['s', .15 * i]} for i, (x, y) in enumerate([(820, 650), (1350, 600), (1650, 900), (1000, 1050), (1250, 900), (700, 900), (1550, 1150), (1150, 700)])],
   label='The players drew the map', labelAt=['s', -.2]),
 P('valuable', ['p2_10'], ['bern3'], label='That map would become Niantic\'s most valuable thing'),
 D('twelvem', ['p2_11', 'p2_12'], 'pg_odo', cues={'i': 'iPhone', 't': 'twelve million'}, to=12, suf='million', runAt=['t', -.7], dur=1.4, label='Ingress downloads', sub='By summer 2016', bg='shibuya1'),
 P('ran', ['p2_13'], ['shibuya2'], post=.9),
]
P3 = era(3) + [
 CP(3, 'Could a joke become a game?', 'shibuya2'),
 D('fools', ['p3_01', 'p3_02'], 'pg_px', cues={'t': 'thirty-first', 'v': 'a video', 'h': 'hiring'}, title='31 March 2014', foot='Wanted: a Pokémon Master', footAt=['h', -.1], marks=[{'x': 30, 'y': 25, 'at': ['v', 0]}]),
 P('desert', ['p3_02b'], None, foot=True, vsrc=['maps']),
 Q('rigorous', ['p3_03'], [{'t': '"The most rigorous test known to man."', 'at': .3, 'type': 1.8}], 'Google Maps executive', None, role='in the April Fools video'),
 D('hidden', ['p3_04', 'p3_05'], 'pg_px', cues={'o': 'Open Google Maps', 's': 'scroll', 'h': 'hiding', 't': 'tapped', 'c': 'Pokémon Center'}, title='1 April 2014', count={'at': ['t', 0], 'v': 3, 'of': '150', 'label': 'room in the Pokédex', 'dur': 1.4},
   marks=[{'x': 22, 'y': 18, 'at': ['h', 0]}, {'x': 48, 'y': 30, 'at': ['h', .4]}, {'x': 70, 'y': 22, 'at': ['t', .3]}, {'x': 36, 'y': 36, 'at': ['c', -.3], 'c': '#ff6a6a', 'l': 'Google HQ'}]),
 P('nomura', ['p3_06'], ['gplexhq'], label='Tatsuo Nomura', sub='Google Maps engineer'),
 P('oneday', ['p3_07'], ['gplex2'], foot=True, vsrc=['maps']),
 D('hardpart', ['p3_08', 'p3_09'], 'pg_map', cues={'m': 'a map of real places', 'p': 'people willing', 'w': 'What if'}, seed=12,
   nodes=[{'x': 900, 'y': 720, 'f': 'n', 'at': ['m', 0]}, {'x': 1450, 'y': 800, 'f': 'n', 'at': ['m', .3]}], crowd={'at': ['p', -.2], 'n': 50, 'dur': 2.4, 'x': 1180, 'y': 760, 'spread': 260},
   pins=[{'x': 1180, 'y': 760, 'at': ['w', 0], 'c': GOLD}]),
 P('pitch', ['p3_10'], ['shibuya1', 'times1'], label='The Pokémon Company, Tokyo', li=0),
 P('ishihara', ['p3_11'], ['shibuya2'], label='Tsunekazu Ishihara was already an Ingress player'),
 D('kyoto', ['p3_12'], 'pg_world', cues={'k': 'Kyoto', 'i': 'Iwata'}, zoom=[1, 1.4], arcs=[{'from': 'mtv', 'to': 'kyoto', 'at': ['k', -.6]}], pins=[{'p': 'mtv', 'l': 'Niantic'}, {'p': 'kyoto', 'l': 'Nintendo, Kyoto', 'at': ['k', .2]}]),
 P('iwata', ['p3_13'], ['iwata1'], label='Satoru Iwata', sub='President of Nintendo', pos='50% 30%'),
 P('died', ['p3_14'], ['iwata2', 'nhq1'], label='Satoru Iwata, 1959 to 2015', li=0, pos='50% 25%', post=1.1),
]
P4 = era(4) + [
 CP(4, 'Could thirty-odd people build a game the size of the world?', 'nhq1'),
 P('alphabet', ['p4_01', 'p4_02'], ['gplex1', 'gplexhq'], label='August 2015: Alphabet', sub='Niantic leaves Google', li=1),
 D('shrank', ['p4_03', 'p4_04'], 'pg_raid', cues={'e': 'eighty', 'f': 'fewer than forty', 'n': 'fifteen'}, n=40, fill=15, fillAt=['n', -.4], dur=1.4, timer='2015', label='The team: about 80 people, then fewer than 40', sub='Maybe fifteen engineers', labelAt=['f', -.2], bg='sfbay'),
 D('raise', ['p4_05', 'p4_06'], 'pg_odo', cues={'t': 'Twenty million', 'm': 'Ten million'}, pfx='$', to=20, suf='million', runAt=['t', -.7], dur=1.4, label='From The Pokémon Company, Google and Nintendo', sub='Ten million more if the game hit its targets', bg='nhq2'),
 P('announce', ['p4_07', 'p4_08'], None, label='Tokyo, 10 September 2015', foot=True, vsrc=['reveal']),
 Q('masuda', ['p4_09'], [{'t': '"The day has finally come when\nPokémon appear in the real world."', 'at': .2, 'type': 2.2}], 'Junichi Masuda', 'masuda1', role='Game Freak'),
 P('plus', ['p4_10'], ['goplus'], label='Pokémon GO Plus', sub='Shown in the reveal trailer'),
 P('racing', ['p4_11'], None, foot=True, vsrc=['launch']),
 D('stops', ['p4_12', 'p4_13'], 'pg_map', cues={'e': 'Every', 'g': 'gym', 'i': 'from Ingress', 'p': 'The places', 'b': 'became'}, seed=7,
   nodes=[{'x': 880, 'y': 700, 'f': 'g', 'at': ['i', -.3]}, {'x': 1420, 'y': 860, 'f': 'b', 'at': ['i', -.1]}, {'x': 1100, 'y': 1080, 'f': 'g', 'at': ['i', .1]}],
   pins=stops([['b', 0], ['b', .2], ['b', .4]]), gyms=[{'x': 1620, 'y': 640, 'at': ['g', 0], 'c': RED}], label='Ingress portals became PokéStops and gyms', labelAt=['b', .4]),
 D('field2016', ['p4_13b'], 'pg_world', cues={'f': 'five million', 't': 'testing'}, count={'pre': '$', 'to': 5, 'suf': 'M', 'label': 'raised, early 2016', 'at': ['f', -.6]}, lit=[{'n': ['Japan', 'Australia', 'New Zealand'], 'at': ['t', 0]}], label='Field tests', labelAt=['t', 0]),
 P('ready', ['p4_14'], None, foot=True, vsrc=['launch'], post=.9),
]
P5 = era(5) + [
 CP(5, 'What happens when everyone goes outside at once?', 'lon14'),
 D('launch', ['p5_01'], 'pg_world', cues={'s': 'sixth', 'u': 'United States', 'a': 'Australia', 'n': 'New Zealand'}, title='6 July 2016',
   lit=[{'n': ['United States of America'], 'at': ['u', 0]}, {'n': ['Australia'], 'at': ['a', 0]}, {'n': ['New Zealand'], 'at': ['n', 0]}]),
 D('number1', ['p5_02'], 'pg_phone', cues={'w': 'Within two days', 'n': 'number one'}, mode='notif', src='cp1', label='Two days after launch', labelAt=['w', -.2],
   items=[{'app': 'APP STORE, US', 't': 'No. 1 free app', 's': 'iPhone, 8 July 2016', 'at': ['n', -.2]}], bg='anch'),
 Q('nerve', ['p5_02b', 'p5_02c'], [{'t': '"We thought the game would be popular,\nbut it obviously struck a nerve."', 'at': .2, 'type': 2.4}], 'John Hanke', 'hanke1', role='July 2016'),
 D('servers', ['p5_03'], 'pg_world', cues={'s': 'servers', 'c': 'country by country'}, title='The rollout', count=None,
   lit=[{'n': ['United States of America', 'Australia', 'New Zealand'], 'at': 0}, {'n': ['Germany'], 'at': ['c', 0]}, {'n': ['United Kingdom'], 'at': ['c', .4]}, {'n': ['Canada'], 'at': ['c', .8]}, {'n': ['Japan'], 'at': ['c', 1.2], 'c': GOLD}]),
 D('paused', ['p5_03b', 'p5_03c'], 'pg_phone', cues={'p': 'paused', 'm': 'middle of July', 'w': 'Why limit'}, mode='notif', src='lon08', label='July 2016', labelAt=['p', -.3],
   items=[{'app': 'NIANTIC', 't': 'International rollout paused', 's': '"Until we\'re comfortable"', 'at': ['p', .2]}, {'app': 'REUTERS, 15 JULY 2016', 't': 'Goal: about 200 countries and regions', 's': '"Why limit it?"', 'at': ['m', .3]}], bg='lon02'),
 D('fortythree', ['p5_04', 'p5_05'], 'pg_odo', cues={'f': 'forty-three', 't': 'Twitter'}, to=43, suf='min', runAt=['f', -.7], dur=1.4, label='a day, on average', sub='US players, mid-July 2016. On Android, as busy as Twitter', bg='berlin1'),
 D('crowds', ['p5_06'], 'pg_world', cues={'s': 'Sydney Opera', 'c': 'Central Park'}, title='Crowds, late into the night', pins=[{'p': 'sydney', 'l': 'Sydney Opera House', 'at': ['s', -.1], 'dx': -330}, {'p': 'ny', 'l': 'Central Park', 'at': ['c', -.1]}], arcs=[{'from': 'sydney', 'to': 'ny', 'at': ['c', -.3], 'c': GOLD}]),
 P('ushmm', ['p5_07'], ['ushmm1'], label='United States Holocaust Memorial Museum', sub='Asked players not to play there'),
 D('riverton', ['p5_07b', 'p5_07c'], 'pg_phone', cues={'r': 'Riverton', 'w': 'Wind River', 'p': 'Police said'}, mode='notif', src='sign_warn', label='Riverton, Wyoming', sub='July 2016', labelAt=['r', -.2],
   items=[{'app': 'RIVERTON, WYOMING', 't': 'A body found in the Wind River', 's': 'By a player looking for a water Pokémon', 'at': ['w', -.2]}, {'app': 'POLICE', 't': 'The death appeared to be accidental', 'at': ['p', .2]}], bg='sign_warn'),
 D('ofallon', ['p5_07d'], 'pg_map', cues={'o': 'Fallon', 'l': 'lure', 'r': 'robbed'}, seed=31, night=True, title="O'Fallon, Missouri, July 2016",
   pins=[{'x': 1200, 'y': 800, 'at': ['o', 0], 'c': RED, 's': 1.3}], crowd={'at': ['l', -.2], 'n': 12, 'dur': 2.2, 'x': 1200, 'y': 800, 'spread': 300},
   label='Police: four suspects used the game to lure players', labelAt=['l', .2]),
 D('mines', ['p5_07e', 'p5_07f'], 'pg_world', cues={'b': 'Bosnia', 'm': 'minefields', 't': 'two point three'}, title='Bosnia, July 2016', zoom=[1.0, 1.3],
   lit=[{'n': ['Bosnia and Herz.'], 'at': ['b', 0], 'c': RED}], label='Players warned to stay out of minefields', labelAt=['m', -.2],
   count={'to': 2.3, 'dec': 1, 'suf': '%', 'label': 'of the country still thought to be mined', 'at': ['t', -.6]}),
 D('stock', ['p5_08', 'p5_09', 'p5_10', 'p5_10b', 'p5_11'], 'pg_line', cues={'s': 'stock market', 't': 'ten percent', 'q': 'a quarter', 'd': 'more than doubled'}, bg='nhq1', b=.32, title='Nintendo, value of the company', min=0, max=48,
   pts=[{'v': 20, 'txt': 'Launch', 'd': '6 July', 'at': ['s', 0], 'below': True}, {'v': 22, 'txt': '+10%', 'd': '8 July', 'at': ['t', -.2], 'below': True}, {'v': 30, 'txt': '+25%', 'd': '11 July', 'at': ['q', -.2]}, {'v': 42.5, 'txt': '$42.5 billion', 'd': '19 July', 'at': ['d', 0], 'big': True}],
   note='Shares rose about 10% on 8 July and about 25% on 11 July; about $7.5 billion added in two days'),
 P('japan', ['p5_12'], ['jpf2', 'jpf4', 'shira1'], label='Japan, 22 July 2016', li=0),
 D('hundredm', ['p5_13'], 'pg_odo', cues={'t': 'twenty days', 'h': 'hundred million'}, pfx='$', to=100, suf='million', runAt=['h', -.7], dur=1.4, label='in its first 20 days', sub='Faster than any mobile game before', bg='lon08'),
 D('month', ['p5_14'], 'pg_map', cues={'d': 'downloaded', 'm': 'two hundred and six'}, seed=13, tilt=50, title='The first month',
   towers=[{'x': 1000, 'y': 1250, 'v': 130, 'scale': 2.6, 'txt': '130M', 'label': 'downloads', 'at': ['d', 0]}, {'x': 1400, 'y': 1250, 'v': 206.5, 'scale': 2.6, 'txt': '$206.5M', 'label': 'revenue', 'at': ['m', -.2], 'hot': True}]),
 D('charts', ['p5_15', 'p5_15b'], 'pg_world', cues={'s': 'seventy', 'f': 'fifty-five'}, lit=[{'n': ['United States of America', 'Canada', 'Australia', 'New Zealand', 'United Kingdom', 'Germany', 'France', 'Italy', 'Spain', 'Brazil', 'Mexico', 'Japan', 'Russia', 'India', 'Argentina', 'Sweden', 'Norway', 'Poland', 'South Africa', 'Indonesia'], 'at': ['s', -.4]}],
   count={'to': 70, 'label': 'countries, top of the download charts', 'at': ['s', -.6]}, label='Top of the money charts in 55', labelAt=['f', -.2]),
 P('guinness', ['p5_16'], ['lon20', 'dallas4'], label='Five Guinness World Records', li=1, post=.9),
]
P6 = era(6) + [
 CP(6, 'Was it just a craze?', 'ddorf2'),
 D('statement', ['p6_01', 'p6_02', 'p6_02b', 'p6_03'], 'pg_phone', cues={'f': 'Friday', 'n': 'Nintendo did not', 'v': 'a third of the votes', 'l': 'limited'}, mode='notif', src='nhq2', label='Friday 22 July 2016', sub='After the markets closed', labelAt=['f', -.2],
   items=[{'app': 'NINTENDO', 't': 'Statement on Pokémon GO', 'at': ['f', .8]}, {'app': 'NINTENDO', 't': 'It did not make the game', 'at': ['n', 0]}, {'app': 'NINTENDO', 't': 'It owns a share', 's': 'About 1/3 of the votes at The Pokémon Company, 13% of Niantic', 'at': ['v', -.2]}, {'app': 'NINTENDO', 't': 'Impact on results: limited', 'at': ['l', -.2]}], bg='nhq1'),
 D('fell', ['p6_04'], 'pg_line', cues={'m': 'Monday', 'e': 'eighteen percent'}, bg='nhq2', b=.32, title='Nintendo shares, July 2016', min=0, max=48,
   pts=[{'v': 40, 'txt': 'Friday close', 'd': '22 July', 'at': ['m', -.3]}, {'v': 32.8, 'txt': '-18%', 'd': 'Monday 25 July', 'at': ['e', -.3], 'c': RED, 'big': True, 'below': True}], note='The daily limit on the Tokyo exchange'),
 D('peaked', ['p6_05', 'p6_06', 'p6_07'], 'pg_map', cues={'f': 'forty-five', 'w': 'Five weeks', 't': 'thirty million'}, seed=14, title='Players a day',
   crowd={'at': .3, 'n': 150, 'dur': 2.4, 'spread': 220, 'count': {'to': 45, 'to2': 30, 'suf': 'M', 'label': 'players a day', 'at': ['f', -.6]}, 'leave': {'at': ['t', -.6], 'frac': .33}}),
 D('footprints', ['p6_07b', 'p6_07c'], 'pg_phone', cues={'f': 'footprints for', 'b': 'broken', 'e': 'end of July', 'u': 'An update'}, mode='notif', src='cp1', label='Nearby', sub='One, two or three footprints for how far away', labelAt=['f', -.4],
   items=[{'app': 'NEARBY', 't': 'Three footprints', 's': 'Almost everything', 'at': ['b', .2]}, {'app': 'UPDATE, END OF JULY 2016', 't': 'Footprints removed', 'at': ['u', .2]}], bg='lon02'),
 D('trackers', ['p6_07d', 'p6_07g'], 'pg_map', cues={'t': 'trackers', 'm': 'on a map', 'w': 'Within days', 'p': 'PokeHound'}, seed=25, title='Outside trackers, July 2016',
   pins=[{'x': x, 'y': y, 'at': ['m', -.4 + .12 * i]} for i, (x, y) in enumerate([(820, 650), (1350, 600), (1650, 900), (1000, 1050), (1250, 900), (700, 900), (1550, 1150), (1150, 700), (1900, 700)])],
   label='"We tried our best."', sub='PokeHound, after it shut down', labelAt=['p', .4]),
 D('brazil', ['p6_07e', 'p6_07f'], 'pg_world', cues={'n': 'interfering', 'b': 'Yes, Brazil'}, title='Niantic, August 2016', lit=[{'n': ['Brazil'], 'at': ['b', 0], 'c': GOLD}],
   label='"Yes, Brazil, we want to bring the game to you."', labelAt=['b', .2]),
 P('nothing', ['p6_08'], ['bench', 'ddorf2']),
 P('purdue', ['p6_09'], ['purdue1', 'purdue2'], label='Purdue University', sub='Tippecanoe County, Indiana', li=0),
 D('crashes', ['p6_10'], 'pg_map', cues={'n': 'Near PokéStops', 't': 'two deaths'}, seed=15, title='Near PokéStops, after 6 July', pins=stops([['n', 0], ['n', .3], ['n', .6]], c=RED),
   walk={'pts': [[600, 1000], [880, 700], [1420, 860], [1800, 900]], 'at': ['n', -.4], 'dur': 3}, label='2 deaths in one county, in 148 days', labelAt=['t', -.2]),
 D('county', ['p6_10b'], 'pg_odo', cues={'t': 'twenty-five point five'}, pfx='$5.2M to $', to=25.5, dec=1, suf='M', runAt=['t', -.7], dur=1.2, label='cost of the extra crashes, in one county', sub='Tippecanoe County, Indiana, 148 days', bg='purdue1'),
 D('cost', ['p6_11'], 'pg_odo', cues={'s': 'seven point three'}, pfx='$2 bn to $', to=7.3, dec=1, suf='bn', runAt=['s', -.7], dur=1.2, label='estimated cost of the extra crashes, US-wide', sub='Purdue University study', bg='purdue2'),
 P('plus16', ['p6_11b'], ['goplus'], label='Pokémon GO Plus', sub='On sale September 2016'),
 P('gen2', ['p6_12'], None, label='Second generation: February 2017', sub='Seven months after launch', foot=True, vsrc=['gen2']),
 D('gofest', ['p6_13', 'p6_14'], 'pg_map', cues={'g': 'Grant Park', 't': 'twenty thousand', 'd': 'twenty-dollar'}, seed=16, label='Pokémon GO Fest, Grant Park, Chicago', sub='22 July 2017', labelAt=['g', -.2],
   crowd={'at': ['g', 0], 'n': 200, 'dur': 3, 'spread': 240, 'count': {'to': 20000, 'label': 'players, $20 tickets', 'at': ['t', -.6]}}),
 D('collapse', ['p6_15', 'p6_16'], 'pg_phone', cues={'c': 'collapsed', 'w': 'We can'}, mode='signal', src='fest09', bars={'at': ['c', -.3], 'from': 4, 'to': 0, 'dur': 1.6}, label='No signal', sub='"We can\'t play!"', labelAt=['w', -.2], bg='fest04'),
 D('refund', ['p6_17', 'p6_18'], 'pg_odo', cues={'r': 'refunded', 'o': 'one point five'}, pfx='$', to=1575000, runAt=['o', -.7], dur=1.6, label='settlement for players\' travel costs', sub='After refunds, and $100 in the game for everyone', bg='fest21'),
 D('court', ['p6_18b', 'p6_18c', 'p6_18f'], 'pg_map', cues={'p': 'Property owners', 's': 'settlement', 'f': 'forty metres', 'l': 'lawyers'}, seed=26, title='Property owners v. Niantic',
   pins=stops([['p', .4], ['p', .7]], c=RED), gyms=[{'x': 1100, 'y': 1080, 'at': ['p', 1.0], 'c': RED}],
   label='Stops near homes, removed within 5 days', sub='2019 settlement: within 40 metres of a single-family home, if the owner asked.\nLawyers sought up to $8 million in fees', labelAt=['f', -.4]),
 D('milwaukee', ['p6_18d'], 'pg_map', cues={'w': 'Wisconsin', 'p': 'permit', 'k': 'its parks'}, seed=30, title='Milwaukee County, Wisconsin',
   gyms=[{'x': 1000, 'y': 800, 'at': ['p', 0], 'c': RED}, {'x': 1450, 'y': 900, 'at': ['p', .3], 'c': RED}], pins=stops([['k', -.2], ['k', 0], ['k', .2]], c=RED), label='A permit to play in its parks', labelAt=['p', -.1]),
 D('legalfees', ['p6_18e'], 'pg_odo', cues={'j': 'federal judge', 'e': 'eighty-three'}, pfx='$', to=83000, runAt=['e', -.7], dur=1.4, label='of the developer\'s legal fees, paid by the county', sub='The rule was blocked on free speech grounds', bg='sign_nopoke'),
 Q('hijack', ['p6_18g'], [{'t': '"Profit-making businesses cannot\nsimply hijack our parks."', 'at': 1.4, 'type': 2.0}], 'Lawyer for Milwaukee County', None, role='2017'),
 P('faithful', ['p6_19'], ['fest25', 'fest30', 'fest10'], label='Twenty thousand, a year after the craze', li=2, post=.9),
]
P7 = era(7) + [
 CP(7, 'Can a game that the world gave up on come back?', 'ober05'),
 P('rebuild', ['p7_01'], None, foot=True),
 D('monthly', ['p7_01b'], 'pg_odo', cues={'s': 'sixty-five million'}, to=65, suf='million', runAt=['s', -.7], dur=1.3, label='players a month, April 2017', bg='ober08'),
 D('raids', ['p7_02', 'p7_03'], 'pg_raid', cues={'j': 'June 2017', 't': 'Up to twenty', 'f': 'For the first time'}, fill=20, fillAt=['t', -.3], dur=2.4, timer='3:00', label='Raids, June 2017', sub='A set place, at a set time', labelAt=['j', -.2], bg='owasso2'),
 D('cday', ['p7_04'], 'pg_world', cues={'j': 'January 2018', 'e': 'everywhere'}, title='Community Day, January 2018', lit=[{'n': ['United States of America', 'Canada', 'Mexico', 'Brazil', 'United Kingdom', 'Germany', 'France', 'Spain', 'Italy', 'Japan', 'Australia', 'India', 'Indonesia', 'South Africa', 'Russia', 'Argentina', 'Chile', 'Sweden', 'Norway', 'Poland', 'Turkey', 'Egypt', 'Philippines', 'New Zealand'], 'at': ['e', -.3]}],
   label='One afternoon, everywhere at once', labelAt=['e', .3]),
 D('lincoln', ['p7_04b', 'p7_04c'], 'pg_map', cues={'j': 'July 2018', 'w': 'walking path', 'h': 'half of', 't': 'Twenty-one', 'c': 'across the city'}, seed=27, label='GO Fest, Lincoln Park, Chicago', sub='July 2018', labelAt=['j', 0],
   walk={'pts': [[500, 1000], [800, 820], [1100, 900], [1400, 760], [1700, 820], [1950, 640]], 'at': ['w', -.3], 'dur': 3},
   crowd={'at': ['h', -.2], 'n': 180, 'dur': 2.6, 'spread': 300, 'count': {'to': 21000, 'label': 'players in the park', 'at': ['t', -.6]}}),
 D('sixkm', ['p7_04d'], 'pg_odo', cues={'s': 'six kilometres', 't': 'three hundred'}, to=6, suf=' km+', runAt=['s', -.7], dur=1.2, label='walked by each player in the park, on average', sub='And 350 Pokémon caught each. About 180,000 played across the city', bg='phone'),
 D('research', ['p7_05'], 'pg_map', cues={'t': 'Tasks', 's': 'a story', 'r': 'rare'}, seed=17, pins=stops([['t', 0], ['t', .4]]), walk={'pts': [[700, 1100], [880, 700], [1420, 860], [1620, 640]], 'at': ['s', -.4], 'dur': 2.6},
   gyms=[{'x': 1620, 'y': 640, 'at': ['r', -.2], 'c': GOLD}], label='Research', sub='Tasks and a story, leading to something rare', labelAt=['t', -.2]),
 D('trade', ['p7_06'], 'pg_map', cues={'f': 'Friends', 't': 'trading'}, seed=23, nodes=[{'x': 950, 'y': 820, 'f': 'b', 'at': ['f', -.2]}, {'x': 1450, 'y': 820, 'f': 'g', 'at': ['f', .1]}], links=[{'n': [0, 1], 'at': ['t', -.1], 'f': 'b'}],
   label='Friends and trading', sub='Summer 2018', labelAt=['f', -.2]),
 P('meltan', ['p7_06b'], None, label='Meltan, September 2018', sub='Linked to the new games on Nintendo Switch', foot=True, vsrc=['later']),
 P('active', ['p7_07'], ['porto4', 'dort1'], label='May 2018', sub='Most active players since summer 2016'),
 D('money', ['p7_08', 'p7_09', 'p7_10', 'p7_11'], 'pg_map', cues={'e': 'eight hundred and thirty-two', 'f': 'Five hundred', 's': 'eight hundred and sixteen', 'n': 'eight hundred and ninety-four'}, seed=9, tilt=50, title='Player spending, Sensor Tower',
   towers=[{'x': 800, 'y': 900, 'v': 83.2, 'txt': '$832M', 'label': '2016', 'at': ['e', -.2]}, {'x': 1050, 'y': 900, 'v': 58.9, 'txt': '$589M', 'label': '2017', 'at': ['f', -.2]}, {'x': 1300, 'y': 900, 'v': 81.6, 'txt': '$816M', 'label': '2018', 'at': ['s', -.2]}, {'x': 1550, 'y': 900, 'v': 89.4, 'txt': '$894M', 'label': '2019', 'at': ['n', -.2], 'hot': True}]),
 D('series_c', ['p7_11b'], 'pg_odo', cues={'t': 'two hundred and forty-five', 'f': 'four billion'}, pfx='$', to=245, suf='million', runAt=['t', -.7], dur=1.4, label='raised by Niantic, January 2019', sub='On top of $200 million in 2017. Worth almost $4 billion', bg='sfbay'),
 Q('ipo', ['p7_11f', 'p7_11j'], [{'t': '"Something that\'s out there as a\npossible future spot for us."', 'at': ['g', -.2], 'type': 2.2}], 'John Hanke', 'hanke2', role='January 2019, on going public', cues={'g': 'Going public'}),
 D('fest19', ['p7_11c', 'p7_11d'], 'pg_world', cues={'t': 'three cities', 'd': 'Dortmund', 'y': 'Yokohama', 'n': 'New Taipei', 'k': 'four and a half'}, title='GO Fest and summer events, 2019', zoom=[1.0, 1.08],
   pins=[{'p': 'chicago', 'l': 'Chicago', 'at': ['t', .2]}, {'p': 'dortmund', 'l': 'Dortmund 85,000+', 'at': ['d', 0], 'dy': 20}, {'p': 'yokohama', 'l': 'Yokohama 150,000+', 'at': ['y', 0], 'dx': -150, 'dy': -80}, {'p': 'taipei', 'l': 'New Taipei City', 'at': ['n', 0], 'dx': -310, 'dy': 44, 'c': RED}],
   count={'to': 327000, 'label': 'players in New Taipei City, one weekend', 'at': ['n', .6]}, label='4.5 million km walked', labelAt=['k', -.1]),
 D('safari', ['p7_11i'], 'pg_world', cues={'p': 'Porto Alegre', 's': 'Sentosa', 'm': 'Montreal', 't': 'thirty-nine', 'h': 'hundred and sixty-six'}, title='Safari Zones, 2019',
   lit=[{'n': ['Brazil'], 'at': ['p', 0]}, {'n': ['Canada'], 'at': ['m', 0]}],
   pins=[{'p': 'portoalegre', 'l': 'Porto Alegre', 'at': ['p', .2]}, {'p': 'sentosa', 'l': 'Sentosa, Singapore', 'at': ['s', 0], 'dx': -380}, {'p': 'montreal', 'l': 'Montreal', 'at': ['m', 0], 'dy': -70}],
   count={'to': 39000, 'suf': '+', 'label': 'players in Montreal', 'at': ['t', -.6]}, label='166,000 km walked in Montreal', labelAt=['h', -.2]),
 D('rocket', ['p7_11e'], 'pg_phone', cues={'v': 'villains', 's': 'subway'}, mode='notif', src='cp1', label='Team GO Rocket', sub='2019', labelAt=['v', 0],
   items=[{'app': 'NEW YORK SUBWAY', 't': 'Team GO Rocket ads', 'at': ['s', -.1]}, {'app': 'POKÉMON GO', 't': 'Team GO Rocket arrives', 's': 'In the game itself', 'at': ['s', 1.6]}], bg='cp1'),
 D('league', ['p7_11g', 'p7_11h'], 'pg_map', cues={'o': 'October 2019', 'b': 'Battle League', 'w': 'had to walk', 'e': 'best year'}, seed=28, me={'x': 900, 'y': 1000, 'at': ['b', 0]}, label='GO Battle League', sub='Announced October 2019', labelAt=['b', -.1],
   walk={'pts': [[900, 1000], [900, 760], [1300, 760], [1300, 560], [1700, 560]], 'at': ['w', -.4], 'dur': 3}),
 D('threebn', ['p7_12'], 'pg_odo', cues={'t': 'three billion'}, pfx='$', to=3, suf='billion', runAt=['t', -.7], dur=1.4, label='made by the end of 2019', sub='Sensor Tower', bg='yoko2'),
 P('home', ['p7_13'], ['dort2', 'ober13'], post=.9),
]
P8 = era(8) + [
 CP(8, 'How do you play a walking game indoors?', 'phone'),
 P('problem', ['p8_01'], ['phone']),
 D('eighty', ['p8_02', 'p8_03'], 'pg_map', cues={'d': 'doubled', 'w': 'from your window'}, seed=18, me={'x': 1150, 'y': 860}, pins=[{'x': 1350, 'y': 760, 'at': .4}, {'x': 950, 'y': 1000, 'at': .6}],
   radius=[{'from': 40, 'to': 40, 'at': .3, 'label': 'reach for stops and gyms'}, {'from': 40, 'to': 80, 'at': ['d', 0], 'dur': 1.2}], label='From your window', labelAt=['w', -.2]),
 D('remote', ['p8_04'], 'pg_raid', cues={'a': 'April 2020', 'j': 'join a raid'}, fill=20, remote=True, fillAt=['j', 0], dur=2.6, timer='3:00', label='Remote raids, April 2020', labelAt=['a', -.2], bg='bris1'),
 P('fest20', ['p8_05'], ['phone'], label='GO Fest 2020: online, $15'),
 D('fest20n', ['p8_05b', 'p8_05c'], 'pg_world', cues={'b': 'nearly a billion', 'f': 'fifty-eight', 'g': 'fifty-five'}, title='GO Fest 2020, one weekend, at home',
   lit=[{'n': ['United States of America', 'Canada', 'Mexico', 'Brazil', 'Argentina', 'Chile', 'United Kingdom', 'Germany', 'France', 'Spain', 'Italy', 'Poland', 'Sweden', 'Japan', 'South Korea', 'Taiwan', 'Philippines', 'Indonesia', 'India', 'Australia', 'New Zealand', 'South Africa'], 'at': .3}],
   label='Nearly 1 billion Pokémon caught', labelAt=['b', -.2], count={'to': 58, 'suf': 'M+', 'label': 'Team GO Rocket grunts defeated. 55M gifts sent', 'at': ['f', -.6]}),
 D('billion20', ['p8_06'], 'pg_odo', cues={'b': 'biggest year', 'm': 'more than a billion'}, pfx='$', to=1, suf='billion+', runAt=['m', -.7], dur=1.2, label='spent by players in 2020', sub='The biggest year in its history', bg='leipzig'),
 P('beyond', ['p8_06b'], None, label='GO Beyond, December 2020', sub='Level cap raised to 50', foot=True, vsrc=['beyond']),
 D('seasons', ['p8_06e'], 'pg_world', cues={'s': 'seasons', 'e': 'Every three months', 'n': 'north', 'o': 'south'}, title='Seasons, from 1 December 2020', label='Every three months, the wild Pokémon change', labelAt=['e', 0],
   lit=[{'n': ['United States of America', 'Canada', 'Mexico', 'United Kingdom', 'Germany', 'France', 'Spain', 'Italy', 'Poland', 'Sweden', 'Norway', 'Japan', 'Russia', 'India', 'Turkey', 'Egypt'], 'at': ['n', -.1]}, {'n': ['Brazil', 'Argentina', 'Chile', 'Peru', 'South Africa', 'Australia', 'New Zealand', 'Indonesia'], 'at': ['o', -.1], 'c': GOLD}]),
 P('pkhome', ['p8_06g'], ['phone', 'tram'], label='November 2020', sub='Pokémon GO connected to Pokémon HOME', li=0),
 Q('metaverse', ['p8_06c', 'p8_06d', 'p8_06f'], [{'t': 'The Metaverse is a Dystopian Nightmare.\nLet\'s Build a Better Reality.', 'at': ['t', 0], 'type': 2.6, 's': 44},
   {'t': '"Could it nudge us off the couch?"', 'at': ['c', -.1], 'type': 1.4, 's': 40}], 'John Hanke', 'hanke2', role='Niantic blog, August 2021', cues={'t': 'Its title', 'c': 'Could it nudge'}),
 D('back40', ['p8_07'], 'pg_map', cues={'a': 'August 2021', 'e': 'went back'}, seed=18, me={'x': 1150, 'y': 860}, pins=[{'x': 1350, 'y': 760, 'at': .2}, {'x': 950, 'y': 1000, 'at': .3}],
   radius=[{'from': 80, 'to': 80, 'at': .2, 'label': 'reach, US and New Zealand'}, {'from': 80, 'to': 40, 'at': ['e', 0], 'dur': 1.2}], label='August 2021', labelAt=['a', -.2]),
 P('furious', ['p8_08'], ['bris3', 'goi3']),
 D('petition', ['p8_09', 'p8_09b'], 'pg_phone', cues={'p': 'petition', 'o': 'open letter', 'h': 'Hear us', 'n': 'No Day'}, mode='notif', src='bris2', label='The backlash', labelAt=['p', -.2],
   items=[{'app': 'PETITION', 't': '130,000+ signatures', 'at': ['p', .4]}, {'app': 'OPEN LETTER', 't': 'Signed by top creators', 'at': ['o', -.2]}, {'app': 'TRENDING', 't': '#HearUsNiantic', 'at': ['h', -.1]}, {'app': '5 AUGUST 2021', 't': 'Pokémon No Day', 's': 'A one-day boycott', 'at': ['n', -.4]}], bg='bris3'),
 D('gavein', ['p8_10'], 'pg_map', cues={'g': 'gave in', 'e': 'eighty metres'}, seed=18, me={'x': 1150, 'y': 860}, pins=[{'x': 1350, 'y': 760, 'at': .2}, {'x': 950, 'y': 1000, 'at': .3}],
   radius=[{'from': 40, 'to': 40, 'at': .2, 'label': 'reach, everywhere'}, {'from': 40, 'to': 80, 'at': ['e', -.2], 'dur': 1.2}], label='Three weeks later', labelAt=['g', -.4]),
 P('notdrop', ['p8_10b'], ['goi2'], label='Spending did not drop', sub='Sensor Tower'),
 D('pass', ['p8_11'], 'pg_coins', cues={'a': 'April 2023', 'h': 'one hundred and ninety-five', 'f': 'five remote'}, to=195, **{'from': 100}, runAt=['h', -.6], strikeAt=['h', -.9], label='coins for a remote raid pass', sub='6 April 2023',
   limit={'n': 5, 'at': ['f', -.3], 'label': 'remote raids a day'}, bg='hann'),
 Q('health', ['p8_12'], [{'t': '"Necessary for the long-term\nhealth of the game."', 'at': .2, 'type': 1.8}], 'Niantic', None, role='April 2023'),
 P('protest', ['p8_13'], ['nanakita', 'goi1']),
 D('second', ['p8_14', 'p8_15'], 'pg_phone', cues={'h': 'Harry Potter', 'm': 'Marvel', 'b': 'Basketball'}, mode='notif', src='culver2', label='Looking for a second Pokémon GO', labelAt=['h', -.6],
   items=[{'app': 'NIANTIC', 't': 'Harry Potter: Wizards Unite', 'at': ['h', -.1]}, {'app': 'NIANTIC', 't': 'A Marvel game', 'at': ['m', -.1]}, {'app': 'NIANTIC', 't': 'NBA All-World', 's': 'Basketball', 'at': ['b', -.1]}], bg='gplex1'),
 D('wizards', ['p8_15c'], 'pg_odo', cues={'d': 'downloaded', 't': 'thirty-nine'}, pfx='$', to=39, suf='million', runAt=['t', -.7], dur=1.3, label='spent by players on Harry Potter: Wizards Unite', sub='About 20 million downloads. Sensor Tower', bg='culver2'),
 Q('mediocre', ['p8_15d'], [{'t': '"I don\'t think the audience will\ntolerate a mediocre game."', 'at': .2, 'type': 2.0}], 'John Hanke', 'hanke1', role='on Wizards Unite'),
 P('forever', ['p8_15e'], ['goi3', 'bris1'], label='"Not all games are meant to last forever."', sub='Niantic, November 2021'),
 Q('warner', ['p8_15g'], [{'t': '"It wasn\'t the easiest project to manage."', 'at': ['w', -.2], 'type': 1.8}], 'John Hanke', 'hanke2', role='on the joint project with Warner Bros.', cues={'w': 'it wasn'}),
 D('cuts22', ['p8_15f', 'p8_15b'], 'pg_phone', cues={'u': 'unplayable', 'n': 'ninety jobs', 'f': 'four projects'}, mode='notif', src='gplex1', label='2022', labelAt=['u', -.2],
   items=[{'app': 'HARRY POTTER: WIZARDS UNITE', 't': 'Unplayable from 31 January 2022', 'at': ['u', .2]}, {'app': 'NIANTIC, 2022', 't': 'About 90 jobs cut', 'at': ['n', -.1]}, {'app': 'NIANTIC, 2022', 't': 'Four projects cancelled', 'at': ['f', -.1]}], bg='sfbay'),
 D('layoffs', ['p8_16'], 'pg_odo', cues={'t': 'two hundred and thirty'}, to=230, runAt=['t', -.7], dur=1.2, label='jobs cut, June 2023', sub='About a quarter of the company. The Marvel game cancelled', bg='sfbay', steps=False),
 Q('expenses', ['p8_17'], [{'t': '"We have allowed our expenses\nto grow faster than revenue."', 'at': .2, 'type': 2.0}], 'John Hanke', 'hanke2', role='June 2023'),
 D('stillbn', ['p8_18'], 'pg_odo', cues={'b': 'more than a billion'}, pfx='$', to=1, suf='billion+', runAt=['b', -.7], dur=1.2, label='a year, still, from Pokémon GO', bg='goi2'),
 D('mhnow', ['p8_18c', 'p8_18f'], 'pg_world', cues={'s': 'September 2023', 'm': 'Monster Hunter Now', 't': 'ten million', 'h': 'Three million', 'j': 'Japan', 'f': 'fourteen percent', 's7': 'seventy percent'}, title='Monster Hunter Now, September 2023',
   count={'to': 10, 'suf': 'M+', 'label': 'downloads, in under two months', 'at': ['t', -.6]}, lit=[{'n': ['Japan'], 'at': ['j', 0], 'c': GOLD}], pins=[{'p': 'tokyo', 'l': 'Japan: about 14% of downloads', 'at': ['f', -.2], 'dx': -500, 'dy': -90}],
   label='3 million signed up before launch', sub='Japan: almost 70% of the first month\'s money', labelAt=['h', 0]),
 D('mhmoney', ['p8_18d'], 'pg_map', cues={'t': 'two hundred and seventy-six', 'p': 'Pikmin Bloom', 's': 'seventy-nine'}, seed=29, tilt=50, title='Player spending by early 2025',
   towers=[{'x': 1000, 'y': 900, 'v': 100, 'scale': 2.4, 'txt': '$276M', 'label': 'Monster Hunter Now', 'at': ['t', -.4], 'hot': True}, {'x': 1450, 'y': 900, 'v': 28.6, 'scale': 2.4, 'txt': '$79M', 'label': 'Pikmin Bloom', 'at': ['s', -.4]}]),
 D('mhfall', ['p8_18g'], 'pg_line', cues={'f': 'fell fast', 'o': 'October 2023', 'e': 'February 2025'}, bg='hann', b=.32, title='Monster Hunter Now, monthly player spending', min=0, max=50,
   pts=[{'v': 42.6, 'txt': '$42.6M', 'd': 'October 2023', 'at': ['o', -.4]}, {'v': 5.8, 'txt': '$5.8M', 'd': 'February 2025', 'at': ['e', -.4], 'c': RED, 'big': True}]),
 D('slipped', ['p8_18e', 'p8_18b'], 'pg_map', cues={'n': 'nothing came close', 'b': 'By 2024', 'f': 'five hundred and twenty'}, seed=20, tilt=50, title='Pokémon GO, a year',
   towers=[{'x': 1050, 'y': 900, 'v': 100, 'txt': '$1bn+', 'label': 'a year, by 2023', 'at': ['n', 0]}, {'x': 1400, 'y': 900, 'v': 52, 'txt': '$520M+', 'label': '2024, app stores', 'at': ['f', -.3], 'c': '#7fb8c9', 'hot': True}]),
 P('avatars', ['p8_19'], ['tram', 'goi2'], label='April 2024: every avatar redesigned', li=0, post=.9),
]
P9 = era(9) + [
 CP(9, 'What were the players really building?', 'goi1'),
 D('scans', ['p9_01', 'p9_02'], 'pg_phone', cues={'n': 'November 2024', 's': 'scan real places'}, mode='scan', src='bern1', label='Scanning real places', sub='Statues, murals, churches', labelAt=['s', -.2], bg='bern5'),
 D('lgm', ['p9_03', 'p9_04'], 'pg_map', cues={'l': 'Large Geospatial', 'm': 'Many players'}, seed=21, night=True, zoom=[1.2, .9],
   nodes=[{'x': x, 'y': y, 'f': 'b', 'at': ['l', -.6 + .12 * i]} for i, (x, y) in enumerate([(820, 650), (1350, 600), (1650, 900), (1000, 1050), (1250, 900), (700, 900), (1550, 1150), (1150, 700), (1900, 700), (500, 700)])],
   links=[{'n': [i, i + 1], 'at': ['l', .5 + .1 * i]} for i in range(9)], label='A Large Geospatial Model', sub='An AI that understands physical spaces', labelAt=['l', 0]),
 D('sale', ['p9_05', 'p9_06'], 'pg_world', cues={'t': 'twelfth', 's': 'Scopely', 'p': 'three and a half'}, title='12 March 2025', arcs=[{'from': 'sf', 'to': 'la', 'at': ['s', 0]}, {'from': 'riyadh', 'to': 'la', 'at': ['s', .6], 'c': GOLD}],
   pins=[{'p': 'sf', 'l': 'Niantic', 'at': .4, 'dy': -60}, {'p': 'la', 'l': 'Scopely', 'at': ['s', .2], 'dy': 20}, {'p': 'riyadh', 'l': 'Savvy Games Group', 'at': ['s', .8]}], count={'pre': '$', 'to': 3.5, 'suf': 'bn', 'label': 'the price', 'at': ['p', -.6]}),
 D('weekly', ['p9_07'], 'pg_odo', cues={'t': 'twenty million'}, to=20, suf='million+', runAt=['t', -.7], dur=1.3, label='players every week', bg='goi2'),
 P('spatial', ['p9_08'], ['hanke2'], label='John Hanke', sub='Niantic Spatial', pos='50% 18%'),
 D('spatialm', ['p9_08b'], 'pg_odo', cues={'t': 'two hundred and fifty'}, pfx='$', to=250, suf='million', runAt=['t', -.7], dur=1.3, label='to start Niantic Spatial', sub='$50 million of it from Scopely', bg='sfbay', steps=False),
 P('closed', ['p9_09', 'p9_09b'], ['culver1', 'culver2'], label='Scopely, 29 May 2025', sub='About 400 people moved across', li=0),
 D('drones', ['p9_10'], 'pg_phone', cues={'r': 'a report', 'd': 'denied'}, mode='notif', src='phone', label='2026', labelAt=['r', -.2],
   items=[{'app': 'REPORT', 't': 'Player data and military drones?', 'at': ['r', .3]}, {'app': 'NIANTIC SPATIAL', 't': 'Denied', 's': 'Player data not part of that deal', 'at': ['d', -.1]}], bg='sfbay'),
 P('ten', ['p9_11'], None, label='6 July 2026: ten years', foot=True, vsrc=['ten']),
 D('ninebn', ['p9_12'], 'pg_odo', cues={'n': 'nine point one'}, pfx='$', to=9.1, suf='billion', runAt=['n', -.7], dur=1.4, label='from phone app stores, ten years', sub='One estimate (AppMagic)', bg='dort3'),
 D('players', ['p9_13', 'p9_14'], 'pg_map', cues={'e': 'eight hundred million', 'o': 'one hundred billion'}, seed=22, zoom=[1.1, .8], rot=[-12, 10], title='According to Scopely',
   walk={'pts': [[500, 1200], [800, 900], [1100, 1000], [1400, 700], [1700, 800], [2000, 500]], 'at': ['o', -.8], 'dur': 3, 'km': {'to': 100, 'suf': ' bn km', 'label': 'walked by 800 million players'}}),
 D('july26', ['p9_15'], 'pg_odo', cues={'o': 'one hundred and forty-one'}, pfx='$', to=141, suf='million', runAt=['o', -.7], dur=1.4, label='spent in July 2026', sub='The most in four years', bg='nanakita'),
 D('fest26w', ['p9_15b'], 'pg_world', cues={'t': 'Tokyo', 'c': 'Chicago', 'k': 'Copenhagen', 'm': 'three million', 's': 'sold out'}, title='GO Fest 2026',
   pins=[{'p': 'tokyo', 'l': 'Tokyo', 'at': ['t', 0]}, {'p': 'chicago', 'l': 'Chicago', 'at': ['c', 0]}, {'p': 'copenhagen', 'l': 'Copenhagen', 'at': ['k', 0], 'dy': -70}],
   count={'to': 3, 'suf': 'M+', 'label': 'players took part', 'at': ['m', -.6]}, label='All three cities sold out', labelAt=['s', -.3]),
 D('copen', ['p9_15c'], 'pg_odo', cues={'s': 'seventy-eight'}, to=78, suf='million+', runAt=['s', -.7], dur=1.3, label='Pokémon caught across Copenhagen', sub='GO Fest 2026', bg='phone'),
 D('citysafari', ['p9_15d'], 'pg_world', cues={'c': 'In Chicago', 's': 'City Safaris', 'b': 'Boston'}, title='September 2026: City Safaris', label='The first Pokémon GO shop, Chicago', labelAt=['c', .4],
   pins=[{'p': 'chicago', 'at': ['c', 0], 'c': TEAL}] + [{'p': k, 'l': n, 'at': ['b', .35 * i], **o} for i, (k, n, o) in enumerate([('boston', 'Boston', {}), ('brisbane', 'Brisbane', {'dx': -220}), ('lisbon', 'Lisbon', {'dx': -150, 'dy': 20}), ('marseille', 'Marseille', {'dy': 20}), ('munich', 'Munich', {'dy': -60}), ('rio', 'Rio de Janeiro', {})])]),
 D('fest26', ['p9_16'], 'pg_odo', cues={'f': 'fifteen point one'}, pfx='$', to=15.1, dec=1, suf='million', runAt=['f', -.7], dur=1.3, label='spent on day one of GO Fest 2026', sub='The second-biggest day the game has had', bg='goi1'),
 P('scopely1bn', ['p9_16b'], ['safari5', 'goi3'], label='More than $1 billion in 2025', sub='According to Scopely', foot=True, vsrc=['ten']),
 D('fools2', ['p9_17'], 'pg_px', cues={'a': 'April Fools'}, title='31 March 2014', marks=[{'x': 40, 'y': 30, 'at': ['a', 0]}], post=.5),
 D('drew2', ['p9_18'], 'pg_map', cues={'w': 'by walking'}, seed=10, night=True, zoom=[1.0, .85],
   nodes=[{'x': x, 'y': y, 'f': 'n', 'at': .1 * i} for i, (x, y) in enumerate([(820, 650), (1350, 600), (1650, 900), (1000, 1050), (1250, 900), (700, 900), (1550, 1150), (1150, 700)])], walk={'pts': [[700, 1200], [820, 650], [1350, 600], [1650, 900]], 'at': ['w', -.6], 'dur': 1.6}),
 P('arc', ['p9_19'], ['lon14', 'bench', 'goi2'], li=0),
 Q('eyes', ['p9_19b'], [{'t': '"Pokémon Go opened people\'s eyes\nto what AR can do."', 'at': .2, 'type': 2.0}], 'John Hanke', 'hanke1', role='2017'),
 P('notthere', ['p9_20'], ['nanakita', 'cp1'], post=1.0),
 P('subscribe', ['p9_21'], ['lon02'], label='Subscribe to Tropic Games', sub='Which game should we tell next?', post=1.6),
]
PARTS = {1: COLD + P1, 2: P2, 3: P3, 4: P4, 5: P5, 6: P6, 7: P7, 8: P8, 9: P9}
if __name__ == '__main__':
    todo = [int(a) for a in sys.argv[1:]] or list(PARTS)
    for n in todo:
        first = build(PARTS[n], f'rs_p{n}', quiet=True)
        for spec, bs in zip(PARTS[n], first):
            if '_v' in spec: fill(spec, bs)
        for spec in PARTS[n]: spec.pop('_v', None)
        build(PARTS[n], f'rs_p{n}', quiet=True)
    have_ = [n for n in PARTS if os.path.exists(f'{ROOT}/rm/src/rs_p{n}.json')]
    open(f'{ROOT}/rm/src/parts.js', 'w').write(''.join(f"import p{n} from './rs_p{n}.json';\n" for n in have_) + 'export const PARTS = {' + ', '.join(f"'{n}': p{n}" for n in have_) + '};\n')
    for n in sorted(PARTS): print('part', n, {k: len(STAT.get((n, k), [])) for k in ('alone', 'labelled', 'behind', 'device')})

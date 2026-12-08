"""The Entire Story of Clash Royale: scene specs for the whole film.   H1_VOICE=vincent python3 h1/build.py [parts]
Part 0 is the cold open, parts 1 to 9 the chapters. Every duration and cue comes from Vincent's own take (tts/ev/vincent).
On screen: real pictures first, full frame with nothing on top (free-licence photographs from Wikimedia Commons; Supercell's fan-kit key art, loading screens and
illustrations), and between them the film's Clash Royale devices (rm/src/royale.jsx), built from the game's own art. No character is drawn."""
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tl import S, build, ROOT
import bk
from bk import ph, Z, CH
_PART = 0
COUNT = {}          # part -> [clean full-frame pictures, captioned full-frame pictures, pictures behind a device]
KEYS = set()
def L(lid, off=0.): return ('L_' + lid, off)
def E(lid, off=0.): return ('E_' + lid, off)
MISSING = set()
def P(src, at=0, out=None, **kw):
    if not os.path.exists(f'{ROOT}/rm/public/a/photos/{src}.jpg'): MISSING.add(src); src = 'ka_evergreen'
    kw.setdefault('fade', .01 if at == 0 else .35)      # the scene's first picture is simply there; a later one dissolves over what was on screen
    e = ph(src, at, **kw)
    if out is not None: e['out'] = out
    return e
def B(name, vo, els=(), cues=None, **kw):
    kw.setdefault('post', .85); kw.setdefault('flat', True)
    if kw.get('gaps') is None and len(vo) > 1: kw['gaps'] = [.6] * (len(vo) - 1)
    cnt = COUNT.setdefault(_PART, [0, 0, 0]); els = list(els); under = False
    for i, e in enumerate(els):
        if e.get('k') == 'zphoto':
            KEYS.add(e['src']); over = any(x.get('k') == 'cr_emote' and not x.get('bg') for x in els[i + 1:i + 2])
            cnt[2 if over else 1 if e.get('label') else 0] += 1
    return bk.B(name, vo, els=els, cues=cues, **kw)
def report():
    a = sum(v[0] for v in COUNT.values()); b = sum(v[1] for v in COUNT.values()); d = sum(v[2] for v in COUNT.values())
    print('real pictures, full frame: %d with nothing on top, %d with a caption, %d behind an emote bubble; %d in all, %d different' % (a, b, d, a + b + d, len(KEYS)))
    if MISSING: print('MISSING PHOTOS (placeholder used):', sorted(MISSING))
    print('per part:', {k: v for k, v in sorted(COUNT.items())})
KN = dict(k='s_c_knight', cost=3, rar='c'); AR_ = dict(k='s_c_archer', cost=3, rar='c'); GI = dict(k='s_c_giant', cost=5, rar='r'); MU = dict(k='s_c_musk', cost=4, rar='r'); PR = dict(k='s_c_prince', cost=5, rar='e'); HOG = dict(k='s_c_hog', cost=4, rar='r')
PK = dict(k='s_c_pekka', cost=7, rar='e'); MK = dict(k='s_c_mk', cost=7, rar='l'); PRI = dict(k='s_c_princess', cost=3, rar='l'); WIZ = dict(k='s_c_wizard', cost=5, rar='r'); GOB = dict(k='s_c_goblin', cost=2, rar='c'); BOM = dict(k='s_c_bomber', cost=2, rar='c')
MIN = dict(k='s_c_minions', cost=3, rar='c'); MP = dict(k='s_c_minipekka', cost=4, rar='r'); ICE = dict(k='s_c_icewiz', cost=3, rar='l'); EW = dict(k='s_c_ewiz', cost=4, rar='l')
HAND = [KN, AR_, GI, MU]
def ARENA(**kw):
    kw.setdefault('at', 0); kw.setdefault('hand', HAND); kw.setdefault('next', PR)
    return Z('cr_arena', **kw)

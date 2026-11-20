"""Scene specs for the SpaceX film.   H1_VOICE=vincent python3 h1/build.py 1 2 ...
Part 1 carries the cold open. Every duration and cue comes from the narrator's own take (tts/ev/vincent)."""
import sys, os, json, importlib
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tl import S, build, ROOT
from bk import *

COLD = [
 # the editorial grammar: one real thing per frame (a photograph, a real page, a date or a number in type, a map). No drawn objects.
 B('fall', ['co1'], pre=.8, post=.3, enter='fade', flat=True, cues={'nov': 'fourteenth', 'ship': 'steel ship', 'fifty': 'fifty metres', 'falls': 'falls out', 'pac': 'Pacific'},
   els=[Z('zdate', top='Saturday', text='November [[14]] 2026', at=.45, out=['ship', -.55]),
        page('sx_f15', ['ship', -.5], 'spacex.com, November 2026', zoom=[1.0, 1.06], pos='50% 0%', org='52% 36%', vig=.4),
        ph('pacific_sunset', ['falls', -.15], 'The Pacific Ocean', 'seen from orbit', what='An orbital sunset over the Pacific, from the Space Station', pos='50% 38%', zoom=[1.12, 1.02], labAt=['pac', -.5])],
   snd=[('swell', .0)]),
 B('mexico', ['co2'], post=.3, flat=True, cues={'mex': 'Mexico', 'sound': 'speed of sound', 'tower': 'the tower'},
   map={'keys': [[0, 1290, 505, 3.6], [5.4, 1385, 512, 7]], 'states': True, 'hl': {'Mexico': 'mex'},
        'pins': [{'p': 'starbase', 'at': ['tower', -.4], 'label': 'Starbase, Texas', 'sub': 'the tower it launched from', 'dy': -4}],
        'routes': [{'a': [1185, 548], 'b': 'starbase', 'at': .1, 'd': 5.2, 'lift': .07, 'head': True}]}, els=[]),
 B('catch', ['co3'], post=.25, flat=True, enter='fade', cues={'arms': 'two steel arms', 'close': 'close around', 'catch': 'catch it'}, stretch={'co3': [('and catch', .3)]},
   els=[ph('sxs_arms', 0, what="A Starship held in the launch tower's arms at Starbase", pos='50% 50%', org='52% 44%', zoom=[1.0, 1.22], vig=.45, fade=.5)]),
 B('first', ['co4'], post=.6, cues={'ever': 'ever come home'},
   els=[zc('space_f15', .1, marks=[('first', ['ever', -.3])], w=1380, cap='Space.com, 14 November 2026')]),
 B('mass', ['co5'], post=.4, cues={'built': 'built it', 'eighty': 'eighty percent', 'world': 'the world'},
   els=[Z('znum', cap='more than', to=80, unit='%', at=['eighty', -.75], dur=.9, sub='of everything the world launched to orbit in 2025, by mass', subAt=['world', -.3],
          bar={'frac': .8, 'at': ['eighty', -.6], 'd': 1.2, 'label': 'SpaceX', 'rest': 'everyone else'})]),
 B('sats', ['co6'], post=.4, cues={'three': 'three quarters', 'own': 'are its own'},
   els=[Z('znum', cap='about', text='3 {{in}} 4', s=250, at=['three', -.25], sub='active, steerable satellites in orbit are its own', subAt=['own', -1.4], segs={'n': 4, 'fill': 3, 'at': ['three', .1]})]),
 B('ipo', ['co7'], post=.5, cues={'june': 'June 2026', 'public': 'to the public', 'big': 'biggest'}, stretch={'co7': [('in the biggest', .35)]},
   els=[Z('zdate', top='Nasdaq', text='June [[12]] 2026', sub='its first day of trading', at=['june', -.2], subAt=['public', -.5], out=['big', -.75]),
        zc('bl_ipo', ['big', -.6], marks=[('amt', ['big', -.1]), ('big', ['big', .3])], w=1500, cap='Bloomberg, 11 June 2026')]),
 B('three', ['co8'], post=.45, cues={'eighteen': 'eighteen years', 'three': 'three rockets', 'lost': 'lost all three'}, stretch={'co8': [('And lost', .35)]},
   els=[Z('zdate', top='Eighteen years earlier', text='2008', s=230, at=.2, out=['three', -.8]),
        Z('zline', at=['three', -.6], w=1160, items=[dict(label='Flight 1', sub='March 2006', at=['three', -.45], badAt=['lost', .1], bad='lost'), dict(label='Flight 2', sub='March 2007', at=['three', -.1], badAt=['lost', .35], bad='lost'),
          dict(label='Flight 3', sub='August 2008', at=['three', .25], badAt=['lost', .6], bad='lost')], cap='Falcon 1')]),
 B('kaput', ['co9'], post=.7, cues={'fourth': 'fourth failure'},
   els=[zc('cbs_kaput', .1, marks=[('kaput', ['fourth', -.2])], w=1400, cap='CBS News, 60 Minutes, 2014')]),
 B('title', ['co10'], pre=.5, post=1.9, enter='fade', flat=True, cues={'sx': 'SpaceX'}, els=[t('The story of', 372, at=.2, s=40, c='sub'), E('title', y=456, w=1180, at=['sx', -.35])]),
 B('how', ['co11'], post=1.2, flat=True, cues={'last': 'one last rocket', 'road': 'the road', 'pay': 'biggest payday', 'million': 'a million people', 'mars': 'on Mars'}, stretch={'co11': [('and why', .5)]},
   els=[ph('f1_launch', 0, 'Falcon 1', 'the fourth attempt, September 2008', what='Falcon 1 lifts off from Omelek Island, Kwajalein Atoll', pos='50% 30%', org='72% 30%', zoom=[1.02, 1.14], out=['pay', -.75], labAt=['last', -.2]),
        zc('s1_mars', ['pay', -.6], marks=[('shares', ['pay', .2]), ('mars', ['million', -.3])], w=1620, crop=182, cap="SpaceX's own prospectus, May 2026")]),
 S('black', hold=.7, enter='fade', post=.2, comp='sx_black'),
]

QS = {1: 'How much should a rocket cost?', 2: 'How many failures can one company afford?', 3: 'What do you change after three failures?', 4: "Why would NASA hire a rocket that hasn't flown?", 5: 'How do you break into a market with one seller?',
      6: "What if you didn't throw the rocket away?", 7: 'Who do you trust with astronauts?', 8: 'How do you pay for Mars?', 9: 'What does the road to Mars cost?', 10: 'Why does a rocket company need a chatbot?', 11: 'Who controls the road to space?'}
PARTS = {}
for _n in range(1, 12):
    PARTS[_n] = (COLD if _n == 1 else []) + [CH(_n, QS[_n])] + (importlib.import_module(f'p{_n}').P if os.path.exists(f'{ROOT}/h1/p{_n}.py') else [])

import real; real.apply(PARTS)        # the real-material pass: photographs and first-party captures (h1/real.py)
import z4; z4.apply(PARTS)            # fourth pass: one-off animations in place of kit scenes, fewer date stamps (h1/z4.py)
import ed5; ed5.apply(PARTS)        # fifth pass: the approved look, scene by scene (h1/ed5.py, h1/e<N>.py)
# content fitted to the frame: h1/fit.py measures where each scene's elements sit (stills of a build made with H1_MEASURE=1: no backdrops, no foot notes)
# and writes h1/fit.json = {"part:scene": [scale, dx, dy, origin x, origin y]}; a normal build applies it.
_MEAS = bool(os.environ.get('H1_MEASURE')); _FIT = json.load(open(f'{ROOT}/h1/fit.json')) if os.path.exists(f'{ROOT}/h1/fit.json') and not _MEAS and not os.environ.get('H1_NOFIT') else {}
for _n, _scs in PARTS.items():
    for _sc in _scs:
        if _sc.get('comp') != 't': continue
        _p = _sc['props']
        if _MEAS: _p['_bg'] = _p.pop('bg', None); _p['_src'] = _p.pop('src', None)
        elif f"{_n}:{_sc['name']}" in _FIT and not any(_e['k'][0] == 'z' for _e in _p['els']): _p['fit'] = _FIT[f"{_n}:{_sc['name']}"]      # the one-off scenes are drawn against the whole frame

def parts_js():
    have = sorted((f[4:-5] for f in os.listdir(f'{ROOT}/rm/src') if f.startswith('sx_p') and f.endswith('.json')), key=lambda s: (len(s), s)); t0 = 0.
    for n in have:
        p = f'{ROOT}/rm/src/sx_p{n}.json'; d = json.load(open(p)); d['t0'] = round(t0, 3) if n.isdigit() else 0; json.dump(d, open(p, 'w'), indent=1)
        if n.isdigit(): t0 += d['total']
    open(f'{ROOT}/rm/src/parts.js', 'w').write(''.join(f"import p{n} from './sx_p{n}.json';\n" for n in have) + 'export const PARTS = {' + ', '.join(f"'{n}': p{n}" for n in have) + '};\n')

if __name__ == '__main__':
    shots_json()
    for a in sys.argv[1:]: build(PARTS[int(a)], f'sx_p{a}', quiet='-q' in os.environ.get('SXQ', ''))
    parts_js()

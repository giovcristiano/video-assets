"""Scene specs for the SpaceX film.   H1_VOICE=vincent python3 h1/build.py 1 2 ...
Part 1 carries the cold open. Every duration and cue comes from the narrator's own take (tts/ev/vincent)."""
import sys, os, json, importlib
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tl import S, build, ROOT
from bk import *

WEB = lambda head, **kw: E('webcast', x=80, y=800, name='STARSHIP · FLIGHT 15', note='illustration · speed, height and clock approximate', ev=[dict(u=0, label='Orbit'), dict(u=.3, label='Entry'), dict(u=.62, label='Supersonic'), dict(u=1, label='Catch')], head=head, **kw)
CAUGHT = lambda **kw: E('catch', h=900, vh=400, veh='ship', **kw)
COLD = [
 B('fall', ['co1'], pre=.8, post=.3, enter='fade', limb={'y': 900}, flat=True, cues={'nov': 'fourteenth', 'ship': 'steel ship', 'fifty': 'fifty metres', 'falls': 'falls out', 'pac': 'Pacific'},
   els=[m('14 NOVEMBER 2026', 120, at=['nov', -.1], x=150, s=30, c='text'), m('STARSHIP · FLIGHT 15', 170, at=['nov', .3], x=150, s=20),
        E('profile', x=170, y=250, w=1180, h=470, pts=[[.0, .9], [.25, .84], [.5, .68], [.72, .46], [.9, .24], [1.0, .1]], go=['falls', 10.8], veh='ship', vh=190, ground=False, flame=0, at=0,
          ev=[]),
        E('veh', x=1380, y=130, kind='ship', h=360, at=['ship', 0], c='ice'), t('50 m', 250, at=['fifty', 0], x=1570, s=84, w=700, f='c'), m('TALL · STEEL', 350, at=['fifty', .3], x=1574, s=20),
        WEB([['falls', 0], [9, .3]], speed=[['falls', 27000], [9, 24000]], alt=[['falls', 150], [9, 90]], amax=160, c0=79200, rate=280)],
   snd=[('swell', .0)]),
 B('mexico', ['co2'], post=.3, flat=True, cues={'mex': 'Mexico', 'sound': 'speed of sound', 'tower': 'the tower'},
   map={'keys': [[0, 1290, 505, 3.6], [5.4, 1385, 512, 7]], 'states': True, 'hl': {'Mexico': 'mex'},
        'pins': [{'p': 'starbase', 'at': ['tower', -.4], 'label': 'Starbase, Texas', 'sub': 'the tower it launched from', 'side': 'left', 'dy': -90}],
        'routes': [{'a': [1185, 548], 'b': 'starbase', 'at': .1, 'd': 5.2, 'lift': .07, 'head': True}]},
   els=[WEB([[0, .3], [5.4, .82]], speed=[[0, 24000], ['sound', 6000], [5.4, 1400]], alt=[[0, 90], [5.4, 12]], amax=160, c0=80040, rate=200), E('flag', x=150, y=120, text='FASTER THAN SOUND', c='amber', s=30, at=['sound', -.2])]),
 B('catch', ['co3'], post=.25, flat=True, cues={'arms': 'two steel arms', 'close': 'close around', 'catch': 'catch it'}, stretch={'co3': [('and catch', .3)]},
   els=[CAUGHT(x=560, y=70, at=0, arms=['close', .1], land=2.6, label='CAPTURED'),
        m('STARBASE · PAD 2 · 3:20 P.M.', 300, at=.4, x=1240, s=24), t('T+ 22:33', 350, at=.5, x=1236, s=150, w=700, f='c'), m('HOURS AND MINUTES AFTER LIFTOFF', 530, at=.7, x=1240, s=20)]),
 B('first', ['co4'], post=.6, flat=True, cues={'ever': 'ever come home'},
   els=[CAUGHT(x=160, y=70, at=-9, arms=-8, land=.1), cap('space_f15', .15, marks=[('first', ['ever', -.2])], y=370, x=780, w=1010, cap='Space.com live coverage, 14 November 2026')]),
 B('mass', ['co5'], post=.4, cues={'built': 'built it', 'eighty': 'eighty percent', 'world': 'the world'}, src='Source: SpaceX Form S-1, filed 20 May 2026. Share of all mass launched to orbit in 2025.',
   els=[m('EVERYTHING LAUNCHED TO ORBIT · 2025 · BY MASS', 150, at=.3, x=190, s=26), E('blocks', x=190, y=220, n=81, of=100, cols=20, size=64, gap=13, at=.3, fillAt=['eighty', -.9], d=1.6, labelA='SpaceX', labelB='everyone else on Earth'),
        t('more than [[80%]]', 740, at=['eighty', .2], x=190, s=130, w=700, f='c')]),
 B('sats', ['co6'], post=.4, cues={'three': 'three quarters', 'own': 'are its own'}, src='Source: SpaceX Form S-1 ("roughly 75% of active maneuverable satellites"), as of 31 March 2026.',
   els=[E('swarm', x=120, y=150, size=800, n=520, share=.75, at=0), m('ACTIVE, STEERABLE SATELLITES IN ORBIT', 330, at=.5, x=1010, s=24),
        t('about [[3 in 4]]', 390, at=['three', -.1], x=1005, s=150, w=700, f='c'), t('belong to one company', 590, at=['own', -.2], x=1010, s=52, c='sub')]),
 B('ipo', ['co7'], post=.5, cues={'june': 'June 2026', 'public': 'to the public', 'big': 'biggest'}, stretch={'co7': [('in the biggest', .35)]},
   els=[E('clock', x=200, y=150, s=150, label='NASDAQ · FIRST DAY OF TRADING', keys=[[['june', -.3], '12 JUNE 2026']], at=['june', -.3]),
        E('logo', x=200, y=430, name='spacex', h=120, at=['public', -.2]), t('SPCX', 440, at=['public', .1], x=820, s=100, w=700, f='x', ls=14),
        cap('bl_ipo', ['big', -.5], marks=[('amt', ['big', -.1]), ('big', ['big', .25])], y=680, w=1520, cap='Bloomberg, 11 June 2026')]),
 B('three', ['co8'], post=.45, cues={'eighteen': 'eighteen years', 'three': 'three rockets', 'lost': 'lost all three'}, stretch={'co8': [('And lost', .35)]},
   els=[E('clock', x=170, y=130, s=150, label='EIGHTEEN YEARS EARLIER', keys=[[0, '2026'], [['eighteen', 0], '2008']], at=0),
        E('tries', x=540, y=290, w=1240, h=540, items=[dict(label='Flight 1', sub='MARCH 2006', at=['three', -.5], d=1.0, hgt=.42), dict(label='Flight 2', sub='MARCH 2007', at=['three', .1], d=1.1, hgt=.8), dict(label='Flight 3', sub='AUGUST 2008', at=['three', .8], d=1.1, hgt=.66)]),
        E('flag', x=170, y=640, text='0 FOR 3', c='red', s=60, at=['lost', .3])]),
 B('kaput', ['co9'], post=.7, cues={'fourth': 'fourth failure'},
   els=[face('musk', 'EM', at=0, x=170, y=250, size=300, name='Elon Musk', role='founder'), cap('cbs_head', -1, marks=[('worst', .5)], y=210, x=620, w=980, cap='CBS News, 60 Minutes, March 2014'),
        t('“Having four strikes is really [[kaput]].”', 520, at=['fourth', -.25], x=624, s=62, w=700, f='d'), m('ELON MUSK · TO CBS, 2014', 620, at=['fourth', .1], x=626, s=22)]),
 B('title', ['co10'], pre=.5, post=1.9, enter='fade', flat=True, cues={'sx': 'SpaceX'}, els=[t('THE STORY OF', 370, at=.2, s=34, c='sub', up=True, ls=16), E('title', y=450, w=1250, at=['sx', -.35])]),
 B('how', ['co11'], post=1.2, cues={'last': 'one last rocket', 'road': 'the road', 'pay': 'biggest payday', 'million': 'a million people', 'mars': 'on Mars'}, stretch={'co11': [('and why', .5)]},
   src='Source: SpaceX Form S-1, filed with the US Securities and Exchange Commission on 20 May 2026.',
   els=[E('profile', x=420, y=230, w=1000, h=520, pts=[[.04, .0], [.1, .35], [.3, .72], [.62, .9], [1, .93]], go=['last', ['road', 1.2]], veh='falcon1', vh=120, at=0, out=['pay', -.5],
          ev=[dict(u=0, at=['last', 0], label='2008', sub='one rocket left', side='below'), dict(u=1, at=['road', .6], label='2026', sub='four fifths of everything to orbit', side='left', dy=-80)]),
        m("ELON MUSK'S SHARE AWARD · 13 JANUARY 2026", 250, at=['pay', -.2], x=210, s=24),
        cap('s1_mars', ['pay', -.4], marks=[('shares', ['pay', .2]), ('mars', ['million', -.3])], y=310, w=1500, crop=300, cap="SpaceX's own prospectus")]),
 S('black', hold=.7, enter='fade', post=.2, comp='sx_black'),
]

QS = {1: 'How much should a rocket cost?', 2: 'How many failures can one company afford?', 3: 'What do you change after three failures?', 4: "Why would NASA hire a rocket that hasn't flown?", 5: 'How do you break into a market with one seller?',
      6: "What if you didn't throw the rocket away?", 7: 'Who do you trust with astronauts?', 8: 'How do you pay for Mars?', 9: 'What does the road to Mars cost?', 10: 'Why does a rocket company need a chatbot?', 11: 'Who controls the road to space?'}
PARTS = {}
for _n in range(1, 12):
    PARTS[_n] = (COLD if _n == 1 else []) + [CH(_n, QS[_n])] + (importlib.import_module(f'p{_n}').P if os.path.exists(f'{ROOT}/h1/p{_n}.py') else [])

import real; real.apply(PARTS)        # the real-material pass: photographs and first-party captures (h1/real.py)
import z4; z4.apply(PARTS)            # fourth pass: one-off animations in place of kit scenes, fewer date stamps (h1/z4.py)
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

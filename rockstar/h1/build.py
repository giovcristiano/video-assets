"""The Rockstar Games film: scene specs. Sample = cold open + chapter 1 (first part).   H1_VOICE=vincent python3 h1/build.py 1
Every duration and cue comes from Vincent's own take (tts/ev/vincent: lines cut and word times from the forced alignment)."""
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tl import S, build, ROOT
from bk import *

def P(key):   # a portrait supplied by Gio, if it is in the project (rm/public/a/photos/p_<key>.jpg); otherwise None (the name stands alone)
    return f'p_{key}' if have(f'p_{key}') else None

COLD = [
 B('day', ['co01'], pre=.9, post=.5, enter='fade', flat=True, cues={'sold': 'sold', 'bn': 'billion'},
   bg=BG('vi_desk2', b=.32, zoom=[1.12, 1.0], what='Vice City, Grand Theft Auto VI'),
   els=[Z('cash', at=['sold', -.15], to=3790000000, dur=2.6, s=172, cap='Day one · 19 November 2026', capAt=.35, sub='worldwide retail sales, company estimate', subAt=['bn', .45])]),
 B('record', ['co02'], post=.45, cues={'pub': 'publisher', 'film': 'no film', 'game': 'no game', 'day': 'first day'},
   els=[zc('t2_record', .1, marks=[('amt', ['pub', .1]), ('rec', ['film', -.05])], w=1760, push=1.06, cap='Take-Two Interactive, 20 November 2026')]),
 B('units', ['co03'], post=.55, cues={'n': '32.5', 'before': 'before'},
   bg=BG('vi_poster', b=.26, zoom=[1.1, 1.0], what='Grand Theft Auto VI cover art'),
   els=[Z('znum', to=32.5, dec=1, unit='M', at=['n', -.1], dur=1.1, s=300, sub='copies sold before it came out', subAt=['before', -.15])]),
 B('stolen', ['co04'], pre=.45, post=.75, flat=True, enter='fade', cues={'st': 'stolen'},
   els=[ph('vi_media', 0, b=.6, zoom=[1.03, 1.15], org='60% 40%')]),
 B('hack', ['co05'], post=.35, cues={'sep': 'September', 'net': 'computer network'},
   els=[Z('zdate', top='Friday', text='16 September [[2022]]', at=['sep', -.25], s=140)]),
 B('room', ['co06'], post=.4, flat=True, cues={'m15': 'M15', 'ox': 'Oxfordshire', 'police': 'police'},
   map={'keys': [[0, 990, 600, .6], [['m15', -.4], 990, 600, .6], [['ox', .2], 1099, 847, 2.7]],
        'pins': [{'p': 'bicester', 'at': ['ox', -.1], 'label': 'Bicester, Oxfordshire', 'sub': 'a one-star Travelodge, room M15', 'subAt': ['police', -.6]}]}, els=[]),
 B('bail', ['co07'], post=.4, cues={'bail': 'bail', 'nv': 'Nvidia'},
   els=[zc('ij_bloomberg', .05, marks=[('nv', ['nv', -.05])], w=1420, cap='Bloomberg, via Insurance Journal, 25 August 2023')]),
 B('tools', ['co08'], post=.45, cues={'fire': 'Fire TV', 'phone': 'a phone', 'kb': 'keyboard', 'mouse': 'mouse'},
   els=[zc('eng_firestick', 0, marks=[('fire', ['fire', 0]), ('hotel', ['fire', .45])], w=1380, cap='Engadget, 25 August 2023', out=['phone', -.35]),
        ph('firestick', ['phone', -.25], label='Amazon Fire TV Stick', labAt=['phone', 0], zoom=[1.02, 1.1]) if have('firestick') else Z('zwords', text='a Fire TV Stick, a phone,\na keyboard and a mouse', at=['phone', -.2], s=72)]),
 B('leak', ['co09'], post=.45, cues={'two': 'Two days', 'ninety': 'ninety videos', 'net': 'internet'},
   els=[Z('zdate', top='Sunday', text='18 September 2022', at=.1, s=128, out=['ninety', -.85]),
        zc('ts_90', ['ninety', -.4], marks=[('n', ['ninety', .05])], w=1500, cap='TechSpot, 18 September 2022')]),
 B('statement', ['co10'], post=.9, cues={'said': 'said', 'no': 'no long-term', 'game': 'the game'},
   els=[zc('nme_delay', .05, marks=[('l', ['said', .1]), ('d', ['no', .05])], w=1500, cap='NME, 19 September 2022')]),
 B('title', ['co11'], pre=.6, post=1.7, enter='fade', flat=True, cues={'rs': 'Rockstar'},
   els=[Z('t', text='The story of', y=300, at=.25, s=40, c='#bdb6ae'), Z('rlogo', y=392, at=['rs', -.35], path=rlogo_path(), size=340)]),
 B('two', ['co12'], post=1.3, flat=True, cues={'bro': 'Two brothers', 'sc': 'a studio in Scotland', 'cars': 'stealing cars'},
   els=[Z('zpair', at=['bro', -.15], size=300, items=[dict(name='Sam Houser', role='co-founder, Rockstar Games', at=['bro', -.1], photo=P('sam')), dict(name='Dan Houser', role='co-founder, Rockstar Games', at=['bro', .25], photo=P('dan'))], out=['sc', -.45]),
        ph('dundee_va1', ['sc', -.35], what='Dundee', out=['cars', -.45], zoom=[1.02, 1.08]),
        ph('vi_desk1', ['cars', -.35], zoom=[1.03, 1.1])]),
 S('black', hold=.6, enter='fade', post=.2, comp='rs_black'),
]

CH1 = 'dundee_va3'
P1 = [
 CH(1, 'Dundee', 'How does a game about [[lemmings]] turn into a game about [[stealing cars]]?', CH1, pos='50% 50%', b=.6,
    what='The V&A Dundee and the Tay Road Bridge, 2019'),
 B('dundee', ['p1_01'], pre=.2, post=.4, flat=True, cues={'dd': 'Dundee', 'sc': 'Scotland'},
   map={'keys': [[0, 990, 560, .6], [.5, 990, 560, .6], [['sc', .2], 975, 340, 2.4]], 'pins': [{'p': 'dundee', 'at': ['dd', .05], 'label': 'Dundee'}]}, els=[]),
 # the map holds on Dundee until his name (no empty stage while the line starts), then a veil and the name card
 B('timex', ['p1_02'], post=.4, cues={'s80': '1980s', 'dj': 'David Jones', 'el': 'electronics', 'tx': 'Timex'},
   map={'keys': [[0, 975, 340, 2.4], [['dj', -.3], 880, 410, 3.0]], 'pins': [{'p': 'dundee', 'at': -3, 'label': 'Dundee', 'quiet': True}]},
   els=[Z('zveil', at=['dj', -.75], o=.95),
        Z('zwho', name='David Jones', role='electronics engineer, Timex factory, Dundee', at=['dj', -.45], nameAt=['dj', -.2], roleAt=['el', -.3], photo=P('jones'))]),
 B('redund', ['p1_03'], post=.4, cues={'vr': 'voluntary', 'money': 'took the money', 'k': '3,000'},
   els=[Z('cash', cur='£', to=3000, at=['money', -.1], dur=1.35, deltas=3, s=230, cap='voluntary redundancy, about', capAt=['vr', 0])]),
 B('amiga', ['p1_04'], post=.4, cues={'am': 'Amiga'},
   els=[ph('amiga1000', 0, label='Commodore Amiga 1000', labAt=['am', -.25], zoom=[1.02, 1.12])]),
 B('dma', ['p1_05'], post=.5, cues={'y': '1987', 'hobby': 'hobby', 'called': 'He called it'},
   els=[Z('zdate', text='1987', s=210, at=['y', -.3], sub='a hobby, while he was still a student', subAt=['hobby', -.25], out=['called', -.45]),
        Z('zwords', text='DMA Design', type=.8, at=['called', -.35], typeAt=['called', .35], s=120, wt=600)]),
 B('lemm', ['p1_06'], post=.35, cues={'feb': 'February', 'lem': 'Lemmings'},
   els=[Z('zwho', photo='lemmings_dundee', pw=480, ph=640, pos='50% 50%', name='Lemmings', role='DMA Design, February 1991', at=.05, nameAt=['lem', -.2], note='Lemmings sculpture, Dundee · Graham Hogg, CC BY-SA 2.0')]),
 B('day1', ['p1_07'], post=.45, cues={'n': '55,000'},
   els=[Z('znum', to=55000, at=['n', -.35], dur=1.1, s=300, sub='copies on its first day, on the Amiga', subAt=['n', 1.0])]),
 B('total', ['p1_08'], post=.5, cues={'y': '2006', 'est': 'estimated', 'n': '15 million'},
   els=[zc('gd_jones', 0, w=1640, cap='Game Developer, 21 December 2006', out=['n', -.55]),
        Z('znum', cap='around', to=15, unit='M', at=['n', -.3], dur=1.0, s=300, sub='copies on every machine, by 2006', subAt=['n', .9])]),
 B('race', ['p1_09'], post=.45, cues={'diff': 'very different', 'cops': 'cops and robbers', 'rc': 'Race'},
   els=[ph('gta1_busted', 0, zoom=[1.0, 1.07], b=.9, vig=.5),
        Z('zwords', top='the working title', text="Race 'n' Chase", type=.9, at=['rc', -.6], typeAt=['rc', -.1], s=124, wt=600, veil=.74)]),
 B('pitch', ['p1_10'], post=.4, cues={'chase': 'staged car chases', 'dd': 'Dundee'},
   els=[ph('dundee_bridge', 0, label='Dundee', sub='the Tay Road Bridge, 2026', labAt=['dd', -.3], zoom=[1.03, 1.12])]),
 B('cop', ['p1_11', 'p1_12', 'p1_13'], gaps=[.4, .5], post=.55, flat=True, cues={'pol': 'policeman', 'knock': 'knocks people down', 'pun': 'punished', 'turn': 'turned it around', 'crim': 'the criminal'},
   els=[Z('chase', at=.05, hitAt=['knock', .15], flipAt=['crim', -.75], full=True)]),
 B('gta', ['p1_14'], post=.65, cues={'gta': 'Grand Theft Auto'},
   els=[ph('gta1_chase', 0, zoom=[1.0, 1.06], b=.9, vig=.5),
        Z('zwords', text='Grand Theft Auto', type=.9, at=['gta', -.5], typeAt=['gta', -.05], s=136, wt=600, veil=.74)]),
 B('bmg', ['p1_15'], post=.4, flat=True, cues={'ldn': 'London', 'bmg': 'BMG'},
   map={'keys': [[0, 975, 345, 2.2], [['ldn', -.4], 1060, 600, .82]], 'pins': [{'p': 'dundee', 'at': 0, 'label': 'DMA Design', 'side': 'left'}, {'p': 'london', 'at': ['ldn', .25], 'label': 'BMG Interactive', 'sub': 'London', 'labAt': ['bmg', -.35]}],
        'routes': [{'a': 'london', 'b': 'dundee', 'at': ['ldn', -.2], 'd': 1.8, 'bend': -.12}]}, els=[]),
 # Sam Houser and the publicist on one beat: the map holds on London until his name, then the two of them side by side
 B('sam', ['p1_16', 'p1_17'], gaps=[.45], post=.35, flat=True, cues={'sam': 'Sam Houser', 'hired': 'hired', 'pub': 'publicists'},
   map={'keys': [[0, 1060, 600, .82], [['sam', -.6], 1169, 690, 1.45]],
        'pins': [{'p': 'dundee', 'at': -3, 'label': 'DMA Design', 'side': 'left', 'quiet': True}, {'p': 'london', 'at': -3, 'label': 'BMG Interactive', 'sub': 'London', 'labAt': -3, 'quiet': True}],
        'routes': [{'a': 'london', 'b': 'dundee', 'at': -3, 'd': .01, 'bend': -.12, 'quiet': True}]},
   els=[Z('zveil', at=['sam', -.8], o=.92),
        Z('zpair', at=['sam', -.45], size=300, items=[dict(name='Sam Houser', role='producer, BMG Interactive, London', at=['sam', -.45], photo=P('sam_young') or P('sam')),
                                                      dict(name='Max Clifford', role='publicist, hired by BMG for the launch', at=['hired', -.2], photo=P('clifford'))])]),
 B('angry', ['p1_18'], post=2.4, flat=True, cues={'job': 'His job', 'make': 'make people', 'angry': 'angry'},
   els=[Z('stars', at=0, ats=[['job', -.1], ['job', .3], ['make', 0], ['make', .35], ['angry', .05]])]),
 S('end', hold=1.0, enter='fade', comp='rs_black'),
]
PARTS = {1: COLD + P1}
from build_rest import PARTS_REST     # chapters 2 to 11 and the outro, one composition each
PARTS.update(PARTS_REST)

def parts_js():
    have_ = sorted((f[4:-5] for f in os.listdir(f'{ROOT}/rm/src') if f.startswith('rs_p') and f.endswith('.json')), key=lambda s: (len(s), s)); t0 = 0.
    for n in have_:
        p = f'{ROOT}/rm/src/rs_p{n}.json'; d = json.load(open(p)); d['t0'] = round(t0, 3); json.dump(d, open(p, 'w'), indent=1); t0 += d['total']
    open(f'{ROOT}/rm/src/parts.js', 'w').write(''.join(f"import p{n} from './rs_p{n}.json';\n" for n in have_) + 'export const PARTS = {' + ', '.join(f"'{n}': p{n}" for n in have_) + '};\n')

if __name__ == '__main__':
    shots_json()
    from build_rest import polish
    for a in sys.argv[1:]:
        build(PARTS[int(a)], f'rs_p{a}', quiet=True if int(a) > 1 else '-q' in os.environ.get('SXQ', ''))
        if int(a) > 1:       # chapters 2 on: a second pass with the real cue times (see build_rest.polish)
            polish(PARTS[int(a)], json.load(open(f'{ROOT}/rm/src/rs_p{a}.json'))); build(PARTS[int(a)], f'rs_p{a}', quiet='-q' in os.environ.get('SXQ', ''))
    parts_js()

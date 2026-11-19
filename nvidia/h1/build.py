"""Scene specs for the Nvidia film.   python3 h1/build.py s 1 2 ...   (s = the first-minute sample)
H1_VOICE=vincent switches every duration and cue to the narrator's own take."""
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tl import S, build, ROOT

COLD = [
 S('date', ['co1'], pre=1.0, post=.6, enter='fade', comp='nv_date', snd=[('ticks', ('L_co1', -.55), 12, .11), ('ui', ('L_co1', .8))]),
 S('statement', ['co2'], post=.6, comp='nv_statement', cues={'first': 'the first company', 'five': 'five trillion', 'stmt': 'puts out'},
   snd=[('roll', 'first', '@five+0.55'), ('land', ('five', .55)), ('paper', ('stmt', -.45))]),
 S('resigned', ['co3'], post=.5, comp='nv_resigned', cues={'booth': 'diner booth', 'years': 'thirty-three', 'res': 'has resigned'},
   snd=[('mark', .2), ('roll', ('years', -.1), '@years+0.9'), ('land', ('years', .9)), ('mark', 'res')]),
 S('effective', ['co4'], pre=.35, post=.6, comp='nv_effective', snd=[('paper', -.3), ('mark', ('L_co4', .05))]),
 S('nowhy', ['co5'], post=.75, comp='nv_nowhy', cues={'why': 'why'}, snd=[('paper', -.3), ('ui', ('why', -.1))]),
 S('open', ['co6'], post=.8, comp='nv_open', cues={'opens': 'opens', 'pct': 'thirteen percent'}, snd=[('ui', .2), ('thud', ('opens', .3)), ('roll', ('pct', -.05), '@pct+0.7'), ('land', ('pct', .7))]),
 S('strange', ['co7'], pre=.3, post=1.1, comp='nv_strange', snd=[('ticks', ('L_co7', .2), 5, .32), ('ui', ('L_co7', 1.8))]),
 S('quarter', ['co8'], post=1.2, comp='nv_quarter', cues={'rep': 'reports', 'big': 'biggest', 'num': '$115.8', 'three': 'in three months'},
   snd=[('paper', ('rep', -.65)), ('mark', ('rep', .1)), ('paper', ('rep', .25)), ('mark', ('big', -.05)), ('mark', ('num', -.15)), ('roll', 'num', '@num+1.7'), ('land', ('num', 1.7))]),
 S('title', ['co9'], pre=.9, post=2.2, enter='fade', comp='nv_title', cues={'nv': 'Nvidia'}, snd=[('swell', ('nv', -.4))]),
 S('thirty', ['co10'], post=1.0, comp='nv_thirty', cues={'thirty': 'thirty days', 'out': 'going out', 'became': 'and became', 'most': 'most valuable'}, stretch={'co10': [('and became', .5)]},
   snd=[('ui', ('thirty', -.15)), ('power', ('out', .5)), ('ticks', 'became', 5, .28), ('ui', 'most')]),
 S('black', hold=.8, enter='fade', post=.2, comp='nv_black'),
 S('part1', hold=9.6, enter='fade', post=.4, comp='nv_chapter', props={'q': 'Where do you start a chip company with no money?', 'n': 1, 'title': 'The Booth'}),
 S('who', ['p1_01'], pre=.15, post=.5, comp='nv_who', cues={'jh': 'Jensen Huang'}, snd=[('pop', ('jh', -.3))]),
 S('born', ['p1_02'], post=.5, enter='fade', comp='nv_journey', props={'step': 0}, cues={'taipei': 'Taipei', 'thai': 'the family moves'}, snd=[('ui', 'taipei'), ('whoosh1', ('thai', -.2)), ('ui', ('thai', .95))]),
 S('usa', ['p1_03'], post=.9, comp='nv_journey', props={'step': 1}, cues={'nine': 'nine', 'us': 'United States', 'uncle': 'uncle'}, snd=[('whoosh', ('nine', .3)), ('ui', ('uncle', -.15))]),
]

from bk import *

P1 = COLD + [
 B('ky', ['p1_04'], cues={'year': 'A year later', 'ky': 'Kentucky', 'oneida': 'Oneida'}, post=.5,
   map={'states': True, 'keys': [[0, 1232, 372, 4.8], [['ky', .7], 1385, 400, 4.2], [60, 1405, 406, 4.6]], 'hl': {US: -1},
        'pins': [{'p': 'tacoma', 'at': -1}, {'p': 'oneida', 'at': 'ky', 'label': 'Oneida Baptist Institute', 'sub': 'rural Kentucky · age 10', 'side': 'left'}], 'routes': [{'a': 'tacoma', 'b': 'oneida', 'at': ['year', .25], 'd': 1.5, 'lift': .08}]}),
 B('toilets', ['p1_05'], cues={'reform': 'reform academy', 'ten': 'ten years old', 'job': 'his job', 'every': 'Every day'}, post=.6, stretch={'p1_05': [('and his job', .35)]},
   els=[{'k': 'm', 'x': 170, 'y': 360, 'at': 'reform', 'text': 'ONEIDA BAPTIST INSTITUTE · A REFORM ACADEMY', 's': 28},
        {'k': 't', 'x': 160, 'y': 420, 'at': 'ten', 'text': 'Age [[10]]', 's': 210, 'wt': 850, 'st': 108},
        {'k': 't', 'x': 170, 'y': 710, 'at': 'job', 'text': 'His job: cleaning the toilets', 's': 50, 'c': 'sub'},
        {'k': 'cal', 'x': 1010, 'y': 300, 'w': 740, 'at': 'job', 'title': 'Every day', 'days': 28, 'first': 0, 'q': True, 'marks': {str(d): ['every', (d - 1) * .05] for d in range(1, 29)}}],
   snd=[('ticks', 'every', 14, .1)]),
 B('oregon', ['p1_06'], cues={'parents': 'His parents', 'oregon': 'Oregon'}, post=.5,
   map={'states': True, 'keys': [[0, 1405, 406, 4.6], [['oregon', .5], 1290, 385, 4.4], [60, 1275, 375, 4.9]], 'hl': {US: -1},
        'pins': [{'p': 'oneida', 'at': -1}, {'p': 'beaverton', 'at': 'oregon', 'label': 'Beaverton, Oregon', 'sub': 'the family settles here'}], 'routes': [{'a': 'tacoma', 'b': 'oneida', 'at': -3, 'lift': .08}, {'a': 'oneida', 'b': 'beaverton', 'at': ['parents', .5], 'd': 1.5, 'lift': .1}]}),
 B('dennys', ['p1_07'], cues={'fifteen': 'fifteen', 'dennys': "Denny's", 'dish': 'Dishwasher', 'bus': 'busboy', 'wait': 'waiter'}, post=.7, enter='fade',
   els=[{'k': 't', 'x': 210, 'y': 150, 'at': 'fifteen', 'text': "Age [[15]] · a job at Denny's", 's': 64, 'wt': 750},
        {'k': 'tickets', 'x': 210, 'y': 330, 'w': 1500, 'at': 'dennys', 'th': 330, 's': 44, 'items': [{'no': 'JOB 01', 't': 'DISHWASHER', 'at': 'dish'}, {'no': 'JOB 02', 't': 'BUSBOY', 'at': 'bus'}, {'no': 'JOB 03', 't': 'WAITER', 'at': 'wait'}]}]),
 B('school', ['p1_08'], cues={'skips': 'skips two', 'hs': 'sixteen', 'osu': 'electrical engineering'}, post=.5,
   els=[{'k': 'rows', 'x': 290, 'y': 360, 'w': 1340, 's': 54, 'at': 'skips', 'title': 'JENSEN HUANG · EDUCATION', 'rows': [{'k': 'High school', 'v': 'finished at [[16]]', 'at': 'hs'}, {'k': 'Oregon State University', 'v': 'electrical engineering', 'at': 'osu'}]}]),
 B('lori', ['p1_09'], cues={'lab': 'lab partner', 'lori': 'Lori', 'marry': 'marry'}, post=.6,
   els=[{'k': 'avatar', 'x': 560, 'y': 300, 'at': 0, 'ini': 'JH', 'name': 'Jensen', 'size': 230, 'q': True}, {'k': 'avatar', 'x': 1130, 'y': 300, 'at': 'lori', 'ini': 'L', 'name': 'Lori', 'size': 230},
        {'k': 'bar', 'x': 800, 'y': 410, 'w': 320, 'h': 6, 'at': 'lab', 'dur': .6}, {'k': 't', 'cx': True, 'y': 760, 'at': 'marry', 'text': 'Lab partners at Oregon State · married [[1985]]', 's': 46, 'c': 'sub'}]),
 B('resume', ['p1_10'], cues={'amd': 'A-M-D', 'lsi': 'L-S-I', 'stan': 'Stanford', 'night': 'at night'}, post=.6,
   els=[{'k': 'rows', 'x': 290, 'y': 300, 'w': 1340, 's': 54, 'at': 0, 'title': 'JENSEN HUANG · BEFORE NVIDIA', 'rows': [{'k': 'AMD', 'v': 'chip designer', 'at': 'amd'}, {'k': 'LSI Logic', 'v': 'director', 'at': 'lsi'}, {'k': 'Stanford', 'v': "master's degree, [[night classes]]", 'at': 'stan'}]}]),
 B('booth', ['p1_11'], cues={'late': 'late 1992', 'booth': 'booth', 'sun': 'Sun Microsystems', 'cm': 'Chris', 'cp': 'Curtis'}, post=.9, enter='fade',
   els=[{'k': 'm', 'cx': True, 'y': 130, 'at': 'late', 'text': "LATE 1992 · DENNY'S, BERRYESSA ROAD, EAST SAN JOSE", 's': 30},
        {'k': 'avatar', 'x': 240, 'w': 480, 'y': 300, 'at': 'booth', 'ini': 'JH', 'name': 'Jensen Huang', 'role': 'LSI Logic', 'size': 200},
        {'k': 'avatar', 'x': 720, 'w': 480, 'y': 300, 'at': 'cm', 'ini': 'CM', 'name': 'Chris Malachowsky', 'role': 'Sun Microsystems', 'size': 200},
        {'k': 'avatar', 'x': 1200, 'w': 480, 'y': 300, 'at': 'cp', 'ini': 'CP', 'name': 'Curtis Priem', 'role': 'Sun Microsystems', 'size': 200},
        {'k': 'bar', 'x': 330, 'y': 760, 'w': 1260, 'h': 10, 'at': 'booth', 'dur': .8, 'c': 'line'}, {'k': 'm', 'cx': True, 'y': 795, 'at': ['booth', .5], 'text': 'one booth · three founders', 's': 26}]),
 B('bet', ['p1_12'], cues={'bad': 'bad at', 'gfx': 'graphics'}, post=.5,
   els=[{'k': 'm', 'x': 330, 'y': 200, 'at': .2, 'text': 'AN ORDINARY CHIP · DRAWING ONE FRAME', 's': 28}, {'k': 'grid', 'x': 330, 'y': 270, 'cols': 36, 'rows': 15, 'cell': 35, 'mode': 'one', 'speed': 9, 'at': 'bad'},
        {'k': 't', 'x': 330, 'y': 830, 'at': 'gfx', 'text': 'One pixel at a time. Far too slow for [[3D]].', 's': 44, 'c': 'sub'}]),
 B('games', ['p1_13', 'p1_14'], gaps=[.45], cues={'games': ('p1_13', 'Video games'), 'hard': ('p1_14', 'brutally'), 'million': ('p1_14', 'by the million'), 'killer': ('p1_14', 'killer app')}, post=.8,
   els=[{'k': 'rows', 'x': 150, 'y': 340, 'w': 980, 's': 46, 'at': 0, 'title': 'THE BET · 1993', 'rows': [{'k': 'What forces chips to change', 'v': '[[video games]]', 'at': 'games'}, {'k': 'To compute', 'v': 'brutally hard', 'at': 'hard'}, {'k': 'To sell', 'v': 'by the million', 'at': 'million'}]},
        {'k': 'quote', 'x': 1210, 'y': 420, 'w': 600, 'at': 'killer', 'text': 'killer app', 'who': "the founders' words", 's': 84}]),
 B('seventy', ['p1_15'], cues={'only': 'only ones', 'seventy': 'seventy'}, post=.6,
   els=[{'k': 'wafer', 'x': 200, 'y': 190, 'size': 700, 'n': 70, 'at': 'only', 'dur': 2.2}, {'k': 'num', 'x': 1040, 'y': 330, 'at': ['seventy', -.5], 'dur': 1.0, 'to': 70, 'pre': '~', 'unit': '', 's': 300},
        {'k': 't', 'x': 1050, 'y': 660, 'at': ['seventy', .5], 'text': 'startups chasing 3D graphics', 's': 46, 'c': 'sub'}],
   src='Each square is one startup. Source: Nvidia company history.'),
 B('inc', ['p1_16'], cues={'apr': 'April 5th', 'signs': 'signs', 'thirty': 'thirty years old', 'ceo': 'CEO'}, post=.6,
   els=[{'k': 'cal', 'x': 170, 'y': 270, 'w': 760, 'at': 0, 'title': 'April 1993', 'days': 30, 'first': 3, 'marks': {'5': 'apr'}},
        {'k': 'rows', 'x': 1040, 'y': 400, 'w': 720, 's': 44, 'at': 'signs', 'title': 'NVIDIA · INCORPORATED', 'rows': [{'k': 'Age', 'v': '[[30]]', 'at': 'thirty'}, {'k': 'Role', 'v': 'CEO from day one', 'at': 'ceo'}]}]),
 B('forty', ['p1_17'], cues={'forty': 'forty thousand'}, post=.6,
   els=[{'k': 'm', 'cx': True, 'y': 270, 'at': .2, 'text': 'IN THE BANK', 's': 30}, {'k': 'num', 'cx': True, 'y': 330, 'at': ['forty', -.3], 'dur': 1.1, 'to': 40, 'unit': 'K', 's': 380}]),
 B('primal', ['p1_18'], cues={'primal': 'Primal Graphics', 'pr': 'Preem, Mal', 'mal': 'Malachowsky', 'no': 'no Huang'}, post=.5, stretch={'p1_18': [('and no Huang', .3)]},
   els=[{'k': 'm', 'cx': True, 'y': 250, 'at': .2, 'text': 'FIRST IDEA FOR A NAME', 's': 30}, {'k': 't', 'cx': True, 'y': 320, 'at': 'primal', 'text': '[[Pri]]·[[mal]] Graphics', 's': 170, 'wt': 850, 'st': 108},
        {'k': 'm', 'x': 420, 'y': 620, 'at': 'pr', 'text': 'PRI  =  Priem', 's': 40, 'c': 'sub'}, {'k': 'm', 'x': 420, 'y': 690, 'at': 'mal', 'text': 'MAL  =  Malachowsky', 's': 40, 'c': 'sub'}, {'k': 'm', 'x': 420, 'y': 760, 'at': 'no', 'text': 'Huang  =  ?', 's': 40, 'c': 'red'}]),
 B('invidia', ['p1_19'], cues={'settle': 'Nvidia', 'inv': 'invidia', 'envy': 'envy'}, post=.6,
   els=[{'k': 't', 'cx': True, 'y': 250, 'at': 'settle', 'text': 'Nvidia', 's': 260, 'wt': 900, 'st': 115}, {'k': 't', 'cx': True, 'y': 600, 'at': 'inv', 'text': 'from [[invidia]]', 's': 90, 'wt': 600, 'it': True}, {'k': 'm', 'cx': True, 'y': 740, 'at': 'envy', 'text': 'LATIN · ENVY', 's': 34}]),
 B('twenty', ['p1_20'], cues={'twenty': 'twenty million', 'seq': 'Sequoia'}, post=.6,
   els=[{'k': 'num', 'cx': True, 'y': 270, 'at': ['twenty', -.3], 'dur': 1.1, 'to': 20, 'unit': 'M', 's': 380}, {'k': 't', 'cx': True, 'y': 730, 'at': 'seq', 'text': 'raised from investors including [[Sequoia Capital]]', 's': 46, 'c': 'sub'}]),
 B('two', ['p1_21', 'p1_22'], gaps=[.6], cues={'those': ('p1_21', 'seventy'), 'two': ('p1_21', 'only two'), 'nobody': ('p1_22', 'nobody'), 'this': ('p1_22', 'this one')}, post=1.6,
   els=[{'k': 'wafer', 'x': 200, 'y': 190, 'size': 700, 'n': 70, 'at': -3, 'killAt': 'two', 'keep': [0, 1]}, {'k': 'num', 'x': 1040, 'y': 330, 'at': ['two', -.1], 'dur': 1.2, 'from': 70, 'to': 2, 'pre': '', 'unit': '', 's': 300},
        {'k': 't', 'x': 1050, 'y': 660, 'at': ['two', 1.0], 'text': 'will survive', 's': 46, 'c': 'sub'}, {'k': 't', 'x': 1050, 'y': 760, 'at': 'this', 'text': 'The green one is [[Nvidia]].', 's': 46}]),
]
PARTS = {'s': COLD, 1: P1}
import importlib
for _n in range(2, 12):
    if os.path.exists(f'{ROOT}/h1/p{_n}.py'): PARTS[_n] = importlib.import_module(f'p{_n}').P

def parts_js():
    have = sorted(f[4:-5] for f in os.listdir(f'{ROOT}/rm/src') if f.startswith('nv_p') and f.endswith('.json'))
    open(f'{ROOT}/rm/src/parts.js', 'w').write(''.join(f"import p{n} from './nv_p{n}.json';\n" for n in have) + 'export const PARTS = {' + ', '.join(f"'{n}': p{n}" for n in have) + '};\n')

if __name__ == '__main__':
    shots_json()
    for a in sys.argv[1:]: build(PARTS[a if a in PARTS else int(a)], f'nv_p{a}', quiet='-q' in os.environ.get('NVQ', ''))
    parts_js()

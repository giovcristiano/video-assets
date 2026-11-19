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
PARTS = {'s': COLD}

def parts_js():
    have = sorted(f[4:-5] for f in os.listdir(f'{ROOT}/rm/src') if f.startswith('nv_p') and f.endswith('.json'))
    open(f'{ROOT}/rm/src/parts.js', 'w').write(''.join(f"import p{n} from './nv_p{n}.json';\n" for n in have) + 'export const PARTS = {' + ', '.join(f"'{n}': p{n}" for n in have) + '};\n')

if __name__ == '__main__':
    for a in sys.argv[1:]: build(PARTS[a if a in PARTS else int(a)], f'nv_p{a}', quiet=False)
    parts_js()

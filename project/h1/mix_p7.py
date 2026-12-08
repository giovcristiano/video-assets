"""Part 7 mix (v7): The Standoff. Soft beds; page, highlighter, counter and interface sounds only."""
import os, sys
os.environ.setdefault('H1_TL', 'h1_p7'); sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mixlib import *
st = lambda n, cue=None, off=0.: SC[n]['start'] + (SC[n]['cues'][cue] if cue else 0) + off
STC, TB, DN, ED, AN, GH = 'km_stay_the_course', 'km_thunderbird', 'km_deep_noise', 'sb_electric_dreams', 'km_anxiety', 'sb_i_walk_with_ghosts'
q = SC['card7']['props'].get('q', 'What happens if you say no to the Pentagon?')
sil = card('card7', q, 'The Standoff', STC, 40)
tone(0, 9.3, -24, .4, .25)
# bed 1: steady, for the contract, the clearance and the first reports
a, b = st('road') + .4, st('fineprint') + .4
bed_auto(STC, a, b, 70 - a, level=-26, auto=[(a, -7), (a + 3, 0), (st('road', 'gov'), 1), (st('contract'), 0), (st('contract', 'm', 1.1), 2), (st('cleared'), 0), (st('maduro', 'used'), 1), (b - .6, 0), (b, -24)], fin=.9, fout=.5)
# bed 2: low tension for the fine print and the two positions
a2, b2 = st('fineprint') + .2, st('ultimatum') + .3
bed_auto(TB, a2, b2, 60 - a2, level=-26.5, auto=[(a2, -5), (a2 + 2, 0), (st('exceptions', 'surv'), 1), (st('reliable'), -1), (st('pentside', 'who'), 1), (b2 - .6, 0), (b2, -24)], fin=.9, fout=.5)
# bed 3: darker, for the week of the ultimatum; out before "Friday comes"
a3, b3 = st('ultimatum') + .1, st('friday') + .2
bed_auto(DN, a3, b3, 40 - a3, level=-26.5, auto=[(a3, -4), (a3 + 2, 0), (st('ultimatum', 'ult'), 2), (st('deadline'), 0), (st('deadline', 'time'), 2), (st('conscience'), -2), (st('conscience', 'cannot'), 1), (b3 - .4, 0), (b3, -30)], fin=.7, fout=.2)
tone(st('friday'), st('order') + 1, -22, .2, .8)
# bed 4: the theme from the cold open, for the same Friday
a4, b4 = st('order') + .05, st('strange') + .3
bed_auto(INB, a4, b4, 150 - a4, level=-25.5, auto=[(a4, -3), (a4 + 1.5, 0), (st('order', 'stop'), 2), (st('scr'), 0), (st('scr', 'scr'), 2), (st('oai'), -1), (b4 - .5, -1), (b4, -26)], fin=.4, fout=.4)
tone(st('strange'), st('appstore') + 1, -22, .2, .8)
# bed 5: lighter and quicker for the surprise
a5, b5 = st('strange', 'strange'), st('advert', 'best') + 2.4
bed_auto(ED, a5, b5, 60 - a5, level=-26.5, auto=[(a5, -10), (st('appstore'), -2), (st('appstore', 'one'), 2), (st('signups'), 0), (st('signups', 'quad', .8), 2), (st('advert'), 0), (b5 - 1.2, 0), (b5, -26)], fin=1.2, fout=.9)
# bed 6: low pulse for the Iran report
a6, b6 = st('iran') + .1, st('sues7') + .3
bed_auto(AN, a6, b6, 30 - a6, level=-27, auto=[(a6, -4), (a6 + 2, 0), (st('iran', 'still'), 1), (b6 - .5, 0), (b6, -24)], fin=.8, fout=.4)
# bed 7: slow and unresolved for the courts and the end of the contract; lifts a little into the last line
a7, b7 = st('sues7') + .2, st('end7') + .2
bed_auto(GH, a7, b7, 120 - a7, level=-26, auto=[(a7, -5), (a7 + 2, 0), (st('calif', 'blocks'), 1), (st('appeal'), 0), (st('appeal', 'two'), 1), (st('stopped'), -1), (st('bigger', 'bigger'), 2), (b7, -10)], fin=.9, fout=.5)
auto()
part_end(st('bigger', 'E_p7_25', .35), ECH, 245.3)
master(silences=[sil])

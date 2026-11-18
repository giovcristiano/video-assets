"""Part 7 mix: The Standoff."""
import os, sys
os.environ.setdefault('H1_TL', 'h1_p7'); sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mixlib import *
st = lambda n, cue=None, off=0.: SC[n]['start'] + (SC[n]['cues'][cue] if cue else 0) + off
STC, TB, DN, ED, AN, GH = 'km_stay_the_course', 'km_thunderbird', 'km_deep_noise', 'sb_electric_dreams', 'km_anxiety', 'sb_i_walk_with_ghosts'
sil = card('card7', 'What is Part 7 called?', 'The Standoff', STC, 40)
tone(0, 9.3, -22, .4, .25)
# bed 1: steady and confident: the contract, the clearance, Claude in the field
a, b = st('contract') + .4, st('fineprint') + .4
bed_auto(STC, a, b, 70 - a, level=-25.5, auto=[(a, -7), (a + 3, 0), (st('contract', 'm', 1.1), 3), (st('cleared'), 0), (st('maduro', 'used'), 2), (b - .6, 0), (b, -24)], fin=.9, fout=.4)
# bed 2: low tension for the fine print and the two positions
a2, b2 = st('fineprint') + .2, st('ultimatum') + .3
bed_auto(TB, a2, b2, 60 - a2, level=-26, auto=[(a2, -5), (a2 + 2, 0), (st('exceptions', 'surv'), 2), (st('reliable'), -1), (st('pentside', 'who'), 2), (b2 - .6, 0), (b2, -24)], fin=.9, fout=.4)
# bed 3: dark, for the ultimatum and the deadline; cut dead before "Friday comes"
a3, b3 = st('ultimatum') + .1, st('friday') + .15
bed_auto(DN, a3, b3, 40 - a3, level=-25.5, auto=[(a3, -4), (a3 + 2, 0), (st('ultimatum', 'ult'), 3), (st('deadline'), 0), (st('deadline', 'time'), 3), (st('conscience'), -1), (st('conscience', 'cannot'), 2), (b3 - .3, 1), (b3, -30)], fin=.7, fout=.1)
tone(st('friday'), st('order') + 1, -19, .1, .8)
# bed 4: the same theme as the cold open, for the same Friday
a4, b4 = st('order') + .05, st('strange') + .3
bed_auto(INB, a4, b4, 150 - a4, level=-25, auto=[(a4, -2), (a4 + 1.5, 1), (st('order', 'stop'), 3), (st('scr'), 1), (st('scr', 'scr'), 3), (st('oai'), 0), (b4 - .5, 0), (b4, -26)], fin=.3, fout=.3)
tone(st('strange'), st('appstore') + 1, -20, .2, .8)
# bed 5: fast and bright for the surprise: number one on the App Store
a5, b5 = st('strange', 'strange'), st('advert') + .3
bed_auto(ED, a5, b5, 60 - a5, level=-26, auto=[(a5, -10), (st('appstore'), -2), (st('appstore', 'one'), 3), (st('signups'), 0), (st('signups', 'quad', .8), 3), (b5 - .5, 0), (b5, -26)], fin=1.2, fout=.3)
tone(st('advert'), st('iran') + 1, -20, .2, .8)
# bed 6: dark pulse for the Iran report
a6, b6 = st('iran') + .1, st('sues7') + .3
bed_auto(AN, a6, b6, 30 - a6, level=-27, auto=[(a6, -4), (a6 + 2, 0), (st('iran', 'still'), 2), (b6 - .5, 0), (b6, -24)], fin=.8, fout=.3)
# bed 7: slow and unresolved for the courts and the end of the contract
a7, b7 = st('sues7') + .2, st('bigger', 'bigger') + .2
bed_auto(GH, a7, b7, 120 - a7, level=-25.5, auto=[(a7, -5), (a7 + 2, 0), (st('calif', 'blocks'), 2), (st('appeal'), 0), (st('appeal', 'two'), 2), (st('stopped'), -1), (b7 - .6, 1), (b7, -8)], fin=.9, fout=.6)
tone(b7, TOTAL - .1, -20, .3, 1.0)
auto()
part_end(st('bigger', 'E_p7_25', .35), ECH, 245.3)
master(silences=[sil])

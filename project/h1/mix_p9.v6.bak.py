"""Part 9 mix: The IPO, the ending and the outro."""
import os, sys
os.environ.setdefault('H1_TL', 'h1_p9'); sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mixlib import *
st = lambda n, cue=None, off=0.: SC[n]['start'] + (SC[n]['cues'][cue] if cue else 0) + off
CAT, AFF, TB, AOW, AUR = 'sb_catalyst', 'sb_affirmations', 'km_thunderbird', 'sb_age_of_wonder', 'sb_aurora'
sil = card('card9', 'What is Part 9 called?', 'The IPO', CAT, 120)
tone(0, 9.3, -22, .4, .25)
# bed 1: confident and moving: the filing, the revenue, the customers, the first profit
a, b = st('thisweek') + .4, st('nolast', 'last') - .2
bed_auto(CAT, a, b, 150 - a, level=-25.5, auto=[(a, -7), (a + 3, 0), (st('rev9', 'bn', 1.3), 3), (st('customers'), 0), (st('profit', 'profit', .8), 3), (b - .4, 1), (b, -30)], fin=.9, fout=.15)
tone(b, st('paper9') + 1, -20, .2, .8)
# bed 2: darker for the paper losses, then lifts for the plan and the ticker
a2, b2 = st('paper9') + .1, st('each') + .3
bed_auto(AFF, a2, b2, 60 - a2, level=-25.5, auto=[(a2, -4), (a2 + 2, 0), (st('paper9', 'bn', 1.2), 2), (st('paper9', 'pct'), -2), (st('plan'), 0), (st('plan', 'tn', 1.3), 4), (st('debut'), 1), (b2 - .6, 0), (b2, -24)], fin=.8, fout=.4)
# bed 3: warm, for the founders and their pledge; cools for control; out for the black "passenger" beat
a3, b3 = st('each') + .2, st('passenger') + .2
bed_auto(AUR, a3, b3, 200 - a3, level=-25.5, auto=[(a3, -5), (a3 + 2, 0), (st('each', 'bn', 1.1), 2), (st('pledge', 'pct', 1.0), 3), (st('control'), -1), (b3 - .5, -1), (b3, -28)], fin=.9, fout=.2)
tone(st('passenger'), st('fineprint9') + 1, -19, .2, .8)
# bed 4: low and tense for the risks; cut dead before "catastrophic"
a4, b4 = st('fineprint9') + .1, st('exist', 'cat') - .5
bed_auto(TB, a4, b4, 200 - a4, level=-26, auto=[(a4, -5), (a4 + 2, 0), (st('fineprint9', 'n', 1.1), 2), (st('risks'), 0), (st('exist'), 1), (b4 - .2, 1), (b4, -30)], fin=.8, fout=.15)
tone(b4, st('think') + 1, -18, .15, .9)
# bed 5: the ending: reflective, opens up for "the planet", holds through "we're about to find out"
a5, b5 = st('think') + .2, st('bet', 'find') + 2.2
bed_auto(AOW, a5, b5, 90 - a5, level=-25, auto=[(a5, -6), (a5 + 3, 0), (st('think', 'too'), 2), (st('fiveyears'), 0), (st('today', 'val'), 4), (st('bet'), 1), (st('bet', 'find') - .6, -2), (st('bet', 'find'), 4), (b5, -6)], fin=1.2, fout=1.6)
part_end(st('bet', 'E_p9_22', .5), AOW, 200, g=-10)
# outro: quiet bed under the sign-off
a6, b6 = st('outro') + .1, TOTAL - 1.0
bed_auto(CAT, a6, b6, 60 - a6, level=-27, auto=[(a6, -4), (a6 + 2, 0), (b6 - 2.5, 0), (b6, -30)], fin=.8, fout=2.5)
auto()
master(silences=[sil], fade_out=1.2)

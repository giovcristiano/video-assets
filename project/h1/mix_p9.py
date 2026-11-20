"""Part 9 mix (v7): The IPO, the ending and the outro. Soft beds; page, highlighter, counter and interface sounds only."""
import os, sys
os.environ.setdefault('H1_TL', 'h1_p9'); sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mixlib import *
st = lambda n, cue=None, off=0.: SC[n]['start'] + (SC[n]['cues'][cue] if cue else 0) + off
CAT, AFF, TB, AOW, AUR = 'sb_catalyst', 'sb_affirmations', 'km_thunderbird', 'sb_age_of_wonder', 'sb_aurora'
q = SC['card9']['props'].get('q', 'What is Anthropic worth?')
sil = card('card9', q, 'The IPO', CAT, 120)
tone(0, 9.3, -24, .4, .25)
# bed 1: steady and moving: the filing, the revenue, the customers, the first profit
a, b = st('ipo') + .4, st('nolast', 'last') + .2
bed_auto(CAT, a, b, 150 - a, level=-26, auto=[(a, -7), (a + 3, 0), (st('rev9', 'bn', 1.3), 2), (st('customers'), 0), (st('profit', 'profit', .8), 2), (b - .5, 0), (b, -30)], fin=.9, fout=.3)
tone(b, st('paper9') + 1, -22, .2, .8)
# bed 2: darker for the paper losses, then steadier for the plan
a2, b2 = st('paper9') + .1, st('each') + .3
bed_auto(AFF, a2, b2, 60 - a2, level=-26, auto=[(a2, -4), (a2 + 2, 0), (st('paper9', 'bn', 1.2), 1), (st('paper9', 'pct'), -2), (st('plan'), 0), (st('plan', 'at', .2), 1), (st('sale', 'bn', 1.0), 2), (st('sale', 'day'), 0), (b2 - .6, 0), (b2, -24)], fin=.8, fout=.5)
# bed 3: warm, for the founders and their pledge; cools for control; out for "passenger"
a3, b3 = st('each') + .2, st('passenger') + .3
bed_auto(AUR, a3, b3, 200 - a3, level=-26, auto=[(a3, -5), (a3 + 2, 0), (st('each', 'bn', 1.1), 1), (st('pledge', 'pct', 1.0), 2), (st('control'), -1), (b3 - .5, -1), (b3, -28)], fin=.9, fout=.3)
tone(st('passenger'), st('fineprint9') + 1, -22, .2, .8)
# bed 4: low and tense for the risks; out before "catastrophic"
a4, b4 = st('fineprint9') + .1, st('exist', 'cat') - .4
bed_auto(TB, a4, b4, 200 - a4, level=-26.5, auto=[(a4, -5), (a4 + 2, 0), (st('fineprint9', 'n', 1.1), 1), (st('risks'), 0), (st('exist'), 0), (b4 - .4, 0), (b4, -30)], fin=.8, fout=.3)
tone(b4, st('think') + 1, -22, .15, .9)
# bed 5: the ending: reflective, opens a little for "now", thins out under the last line and the thinking
a5, b5 = st('think') + .2, st('bet', 'nobody') + 2.6
bed_auto(AOW, a5, b5, 90 - a5, level=-25.5, auto=[(a5, -6), (a5 + 3, 0), (st('think', 'too'), 1), (st('fiveyears'), 0), (st('today', 'now', 1.4), 2), (st('bet'), 0), (st('bet', 'nobody') - .6, -3), (st('bet', 'nobody'), 1), (b5, -8)], fin=1.2, fout=1.6)
part_end(st('bet', 'E_p9_22', .5), AOW, 200, g=-11)
# outro: quiet bed under the sign-off
a6, b6 = st('outro') + .1, TOTAL - 1.0
bed_auto(CAT, a6, b6, 60 - a6, level=-27, auto=[(a6, -4), (a6 + 2, 0), (b6 - 2.5, 0), (b6, -30)], fin=.8, fout=2.5)
auto()
master(silences=[sil], fade_out=1.2)

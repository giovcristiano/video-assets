"""Part 4 mix (v7): The Breakthrough. Soft beds; page, highlighter, counter and interface sounds only."""
import os, sys
os.environ.setdefault('H1_TL', 'h1_p4'); sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mixlib import *
st = lambda n, cue=None, off=0.: SC[n]['start'] + (SC[n]['cues'][cue] if cue else 0) + off
CEL, GH, AUR, AN = 'sb_celestial', 'sb_i_walk_with_ghosts', 'sb_aurora', 'km_anxiety'
q = SC['card4']['props'].get('q', "Can anyone see inside an AI's mind?")
sil = card('card4', q, 'The Breakthrough', CEL, 150)
tone(0, 9.3, -24, .4, .25)
# bed 1: bright and rising for Claude 3 and the programmers; eases out for the dry "Remember that."
a, b = st('claude3') + .4, st('remember') + .6
bed_auto(CEL, a, b, 96 - a, level=-25.5, auto=[(a, -7), (a + 3, 0), (st('claude3', 'c3'), 1), (st('contender'), 0), (st('sonnet', 'prog'), 1), (b - .8, 0), (b, -20)], fin=.9, fout=.4)
tone(st('remember'), st('experiment') + 1, -22, .2, .8)
# bed 2: curious, for the experiment: the black box, the patterns, the bridge
a2, b2 = st('experiment') + .2, st('af1') + .7
bed_auto(GH, a2, b2, 30 - a2, level=-26, auto=[(a2, -5), (a2 + 3, 0), (st('ggb', 'up', 1.0) - .2, 0), (st('ggb', 'up', 1.0), 2), (st('obsessed') + 1, 0), (st('proof', 'change'), 1), (b2 - .6, 0), (b2, -24)], fin=1.0, fout=.5)
# bed 2b (35-minute cut): low pulse for the alignment-faking experiment
a2b, b2b = st('af1') + .5, st('essay') + .5
bed_auto(AN, a2b, b2b, 30 - a2b, level=-27, auto=[(a2b, -5), (a2b + 2, 0), (st('af2', 'eight', 1.0), 1), (st('af3'), 0), (st('af3', 'copy'), 1), (st('af4', 'careful'), -1), (b2b - .6, -1), (b2b, -24)], fin=.8, fout=.5)
# bed 3: the big vision; out before "one problem"
a3, b3 = st('essay') + .1, st('problem', 'prob') - .3
bed_auto(AUR, a3, b3, 150 - a3, level=-25.5, auto=[(a3, -5), (a3 + 2, 0), (st('geniuses', 'country'), 2), (st('squeeze'), 1), (st('problem'), 0), (b3 - .5, -2), (b3, -30)], fin=.8, fout=.35)
tone(b3 - .2, st('revenue') + 1, -22, .2, .8)
# bed 4: low for the money problem
a4, b4 = st('revenue') + .1, st('weapon') + .5
bed_auto(ECH, a4, b4, 100 - a4, level=-25.5, auto=[(a4, -4), (a4 + 2, 0), (st('burn', 'burn', .9), 2), (b4 - .5, 0), (b4, -24)], fin=.8, fout=.4)
tone(st('weapon'), TOTAL - .1, -22, .4, .6)
fx(2510, st('weapon') + .3, -25, align=0, trim=(2, 2 + SC['weapon']['dur'] - .6), fin=1.0, fout=.8)
auto()
part_end(st('weapon', 'E_p4_17', .35), ECH, 245.3)
master(silences=[sil])

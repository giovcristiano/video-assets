"""Part 1 mix (v7): cold open + Part 1. Soft: beds under the voice, page and highlighter sounds on real captures, a counter on numbers."""
import os, sys
os.environ.setdefault('H1_TL', 'h1_p1'); sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mixlib import *
st = lambda n, cue=None, off=0.: SC[n]['start'] + (SC[n]['cues'][cue] if cue else 0) + off
AUR, SP = 'sb_aurora', 'km_spacial_harvest'
tone(0, 4.5, -24, .3, 1.5)
# cold open: one bed from the post to the valuation, dipping for "the crazy part"
a, b = .3, st('title') + .3
bed_auto(ECH, a, b, 0, level=-25.5, auto=[(a, -6), (st('order'), -3), (st('order') + 2.5, 0), (st('risk', 'supply'), 1), (st('sf'), 0), (st('crazy'), -5), (st('valuation'), -2), (st('valuation', 'nine', 1.7), 3), (b - 1.0, 1), (b, -26)], fin=1.2, fout=.6)
# the title: the track's own swell lands on the name, then sits under the last line
hitT = st('title', 'anthropic'); a2, b2 = hitT - 1.4, st('black') + .6
bed_auto(ECH, a2, b2, 236.5 - hitT, level=-24.5, auto=[(a2, -8), (hitT, 1), (st('fear'), -2), (st('fear', 'then') - .6, -6), (st('fear', 'powerful'), 2), (b2 - .7, 0), (b2, -30)], fin=1.0, fout=.6)
# chapter card
q = SC['part1']['props'].get('q', 'Why did they walk out of OpenAI?')
sil = card('part1', q, 'The Walkout', INB, 28.9)
tone(st('part1'), st('part1') + 9.3, -24, .4, .25)
# Part 1, first lines: quiet intro, lifts when Dario arrives, thins out before "very, very wrong"
y0 = st('y2020'); a3, b3 = y0 + .35, st('convinced', 'very2') + .5
bed_auto(INB, a3, b3, 1.25 - y0, level=-25.5, auto=[(a3, -3), (st('dario'), 0), (st('gpt', 'bigger'), 1), (st('daniela'), 0), (st('convinced'), -1), (st('convinced', 'care'), -4), (b3 - .1, -8), (b3, -40)], fin=.9, fout=.25)
tone(b3 - .2, st('bio') + 1.5, -22, .3, 1.0)
bio, reason, founders, pbc, hook = st('bio'), st('reason'), st('founders'), st('built'), st('hook1')
# the man and the old OpenAI, through the walkout; stops for the dry "official reason"
bed_auto(INB, bio + .2, reason + .05, 46 - bio, level=-25.5, auto=[(bio, -6), (bio + 3, 0), (st('change19', 'bn', 1.2), 2), (st('race'), 0), (st('walkout', 'walk'), 2), (reason - .6, 0), (reason, -8)], fin=1.5, fout=.25)
tone(reason - .2, founders + .5, -21, .2, .5)
# the founding, the name, the logic
bed_auto(AUR, founders - .2, pbc + .4, 10 - founders, level=-25.5, auto=[(founders, -3), (st('name', 'anth'), 2), (st('contra'), 0), (st('logic', 'frontier'), 2), (pbc, 0)], fin=1.2, fout=.7)
# the structure and the first money; out before the hook line
bed_auto(SP, pbc - .2, hook + .7, 40 - pbc, level=-26, auto=[(pbc, 0), (st('overrule', 'over'), -3), (st('seriesA'), 0), (st('seriesA', 'm', 1.5), 3), (hook, 0), (hook + .7, -14)], fin=.7, fout=.5)
tone(hook, TOTAL - .05, -22, .4, .4)
fx(2510, hook + .5, -25, align=0, trim=(2, 2 + SC['hook1']['dur'] - .6), fin=1.0, fout=.8)
auto()
part_end(st('hook1', 'E_p1_23', .3), SP, 52)
master(silences=[sil])

"""Mix the Among Us sample (cold open + the opening of chapter 1):  H1_VOICE=vincent python3 h1/mix1.py
Music: ONE original bed generated for this film on Gio's ElevenLabs account (eleven_music_v2_5, instrumental), music/au_bed.mp3, so nothing can match in Content ID.
Sounds: the Mixkit effects the other films use, placed by the tags h1/build.py writes."""
import os, sys
os.environ['H1_TL'] = 'rs_p1'; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import mixlib
from mixlib import *
mixlib.MUS = '/home/claude/amongus/music/'
st = lambda s, cue=None, off=0.: SC[s]['start'] + (SC[s]['cues'][cue] if cue else 0) + off
en = lambda s: SC[s]['start'] + SC[s]['dur']
BED = 'au_bed'
for a in range(0, int(TOTAL), 60): tone(a, min(TOTAL, a + 62), -27, .5, .5)       # room tone, so nothing is ever digital silence
# ---- cold open: the bed from the first frame; it cuts dead before "We tried to quit"; back for the streamer; dead again before the title
a, b = .4, st('quit') - .1
bed_auto(BED, a, b, 14.0 - a, level=-24.5, auto=[(a, -8), (a + 1.8, 0), (st('launch'), 0), (b - .7, -1), (b, -30)], fin=1.2, fout=.12)
a, b = st('july') - .1, st('title') - .15
bed_auto(BED, a, b, 38.0 - a, level=-25.5, auto=[(a, -8), (a + 1.2, 0), (b - .6, -1), (b, -30)], fin=.8, fout=.12)
hit = st('title', 'story')
chord(BED, 44.0, hit - .3, g=-8, dec=5.5, d=7.5, bright=4200, shimmer=.35)
a, b = st('title') + 1.6, en('recipe')
bed_auto(BED, a, b, 44.0 - a, level=-26, auto=[(a, -12), (st('recipe'), -2), (b - .9, -2), (b, -30)], fin=1.2, fout=.6)
# ---- the chapter card: the role reveal. A held chord from the bed, a low note, a breath of silence before the narration
p = st('part1'); KIND['sub'](p + .5); KIND['shimmer'](p + .55); KIND['ui'](p + 2.4)
chord(BED, 60.0, p + .6, g=-9, dec=5.0, d=6.2, bright=4200, shimmer=.4, fade=5.0)
sil = [(en('part1') - .25, en('part1') + .1)]
# ---- chapter 1: one bed from Washington to "a way to play online"; a second pass of the same score from "built it himself" to the last line; dead before "complete"
a, b = st('wa') + .2, en('online') - .1
bed_auto(BED, a, b, 50.0 - a, level=-25.5, auto=[(a, -6), (a + 2.2, 0), (st('idea'), -1), (st('start'), 0), (b - 1.0, -1), (b, -30)], fin=1.0, fout=.7)
a, b = st('built') + .3, st('complete', 'stop') - .15
bed_auto(BED, a, b, 44.0 - a, level=-25.5, auto=[(a, -8), (a + 2.0, 0), (st('goodenough'), -3), (st('updates'), 0), (b - .8, -1), (b, -30)], fin=1.0, fout=.15)
chord(BED, 60.0, st('complete', 'stop') + .1, g=-10, dec=4.5, d=6.0, bright=4200, shimmer=.35, fade=4.5)
auto()
master(silences=sil, fade_out=.8)

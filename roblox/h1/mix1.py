"""Mix the Roblox sample (cold open + the opening of chapter 1):  H1_VOICE=vincent python3 h1/mix1.py
Music: one original bed generated for this film on Gio's ElevenLabs account (eleven_music_v2_5, instrumental), music/rb_bed.mp3 (filtered from music/raw/rb_bed_raw.mp3).
Sounds: the Mixkit effects the other films use, placed by the tags h1/build.py writes."""
import os, sys
os.environ['H1_TL'] = 'rs_p1'; os.environ.setdefault('MUSIC_TRIM', '-4.84')   # 26 Nov, Gio: music 40% quieter (x0.6 = -4.44 dB) on top of the kit's -0.4
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import mixlib
from mixlib import *
mixlib.MUS = mixlib.ROOT + '/music/'
st = lambda s, cue=None, off=0.: SC[s]['start'] + (SC[s]['cues'][cue] if cue else 0) + off
en = lambda s: SC[s]['start'] + SC[s]['dur']
BED = 'rb_bed'
for a in range(0, int(TOTAL), 60): tone(a, min(TOTAL, a + 62), -27, .5, .5)       # room tone, so nothing is ever digital silence
# cold open: the bed from the first frame; it cuts dead before the email is read; a held chord on the title; back under the two cars
a, b = .4, st('mail') - .1
bed_auto(BED, a, b, 2.0 - a, level=-24.5, auto=[(a, -8), (a + 1.8, 0), (st('duty'), -1), (b - .7, -2), (b, -30)], fin=1.2, fout=.12)
hit = st('title', 'story')
chord(BED, 70.0, hit - .3, g=-8, dec=5.5, d=7.5, bright=4200, shimmer=.35)
a, b = st('title') + 1.6, en('tease')
bed_auto(BED, a, b, 48.0 - a, level=-26, auto=[(a, -12), (st('tease'), -2), (b - .9, -2), (b, -30)], fin=1.2, fout=.6)
# the chapter card: a held chord from the bed, a breath of silence before the narration
p = st('part1'); KIND['ui'](p + .4); KIND['shimmer'](p + 1.5); KIND['ui'](p + 3.4)
chord(BED, 90.0, p + .6, g=-9, dec=5.0, d=6.2, bright=4200, shimmer=.4, fade=5.0)
sil = [(en('part1') - .25, en('part1') + .1)]
# chapter 1: one pass from Stanford to the crash; dead for the quote; a second pass from the sale to the last frame
a, b = st('stan') + .2, st('fun') - .1
bed_auto(BED, a, b, 52.0 - a, level=-25.5, auto=[(a, -6), (a + 2.2, 0), (st('draw'), -1), (st('millions'), 0), (b - 1.0, -1), (b, -30)], fin=1.0, fout=.5)
a, b = st('sale') + .2, TOTAL - .2
bed_auto(BED, a, b, 100.0 - a, level=-25.5, auto=[(a, -8), (a + 2.0, 0), (st('idea'), -2), (st('menlo'), 0), (b - 2.5, 0), (b, -24)], fin=1.0, fout=2.2)
auto()
master(silences=sil, fade_out=.8)

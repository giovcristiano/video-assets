"""Mix one part of the Angry Birds film:  H1_VOICE=vincent python3 h1/mixn.py <part>
Music: three original beds generated for this film on Gio's ElevenLabs account (eleven_music_v2_5, 60 s each): music/ab_bed, ab_rise, ab_tense (filtered copies of music/raw/*).
One bed per part, in crossfaded passes, about 20 dB under the voice (MUSIC_TRIM -4.84). Sounds: the tags h1/bk.py writes for each device."""
import os, sys
PN = int(sys.argv[1]); os.environ['H1_TL'] = f'rs_p{PN}'; os.environ.setdefault('MUSIC_TRIM', '-4.84')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import mixlib
from mixlib import *
mixlib.MUS = mixlib.ROOT + '/music/'
BEDS = {1: 'ab_bed', 2: 'ab_bed', 3: 'ab_rise', 4: 'ab_rise', 5: 'ab_bed', 6: 'ab_tense', 7: 'ab_rise', 8: 'ab_tense', 9: 'ab_bed'}
BED = BEDS[PN]; LEN = 60; scs = TL['scenes']; ci = next(i for i, s in enumerate(scs) if s['comp'] == 'ab_chapter'); ch = scs[ci]; first = scs[ci + 1]
for a in range(0, int(TOTAL), 60): tone(a, min(TOTAL, a + 62), -27, .5, .5)
def passes(a, end, k0=0):
    k = k0
    while a < end - 3:
        off = 2 + (7 * k) % 15; b = min(end, a + LEN - off - 6)
        bed_auto(BED, a, b, off - a, level=-25.5, auto=[(a, -8), (a + 2.0, 0), (b - 2.5, 0), (b, -24)], fin=1.2 if k == k0 else 2.5, fout=2.5)
        a = b - 2.5; k += 1
if ci > 0: passes(.4, ch['start'] - .1)                     # the cold open
p = ch['start']; KIND['ui'](p + .5); KIND['shimmer'](p + 1.2); KIND['ui'](p + 3.2)
chord(BED, 30.0, p + .6, g=-9, dec=5.0, d=6.2, bright=4200, shimmer=.4, fade=5.0)
sil = [(ch['start'] + ch['dur'] - .25, ch['start'] + ch['dur'] + .1)]
passes(first['start'] + .2, TOTAL - .2, 1)
auto()
master(silences=sil, fade_out=.8)

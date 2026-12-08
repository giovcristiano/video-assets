"""Mix one chapter of the Roblox film (parts 2 to 9):  H1_VOICE=vincent python3 h1/mixn.py <part>
Music: original beds generated for this film on Gio's ElevenLabs account (eleven_music_v2_5): music/rb_bed, rb_soft, rb_tense, rb_rise (filtered copies of music/raw/*).
One bed per chapter, in passes, about 20 dB under the voice (MUSIC_TRIM -4.84: Gio, 26 Nov 2026, "40% quieter"). Sounds: the tags h1/build_rest.py writes."""
import os, sys
PN = int(sys.argv[1]); os.environ['H1_TL'] = f'rs_p{PN}'; os.environ.setdefault('MUSIC_TRIM', '-4.84')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import mixlib
from mixlib import *
mixlib.MUS = mixlib.ROOT + '/music/'
BEDS = {2: ('rb_bed', 180), 3: ('rb_soft', 180), 4: ('rb_rise', 135), 5: ('rb_rise', 135), 6: ('rb_tense', 180), 7: ('rb_bed', 180), 8: ('rb_tense', 180), 9: ('rb_rise', 135)}
BED, LEN = BEDS[PN]; scs = TL['scenes']; ch = scs[0]; first = scs[1]
for a in range(0, int(TOTAL), 60): tone(a, min(TOTAL, a + 62), -27, .5, .5)
# the chapter card: a held chord taken from the bed, a breath of silence before the narration
p = ch['start']; KIND['ui'](p + .5); KIND['shimmer'](p + 1.2); KIND['ui'](p + 3.2)
chord(BED, 40.0, p + .6, g=-9, dec=5.0, d=6.2, bright=4200, shimmer=.4, fade=5.0)
sil = [(ch['start'] + ch['dur'] - .25, ch['start'] + ch['dur'] + .1)]
# the bed in passes: each pass starts a little into the track, crossfaded with the one before
a = first['start'] + .2; end = TOTAL - .2; off = {2: 8, 3: 4, 4: 2, 5: 40, 6: 6, 7: 60, 8: 30, 9: 4}[PN]; k = 0
while a < end - 3:
    b = min(end, a + LEN - off - 8)
    bed_auto(BED, a, b, off - a, level=-25.5, auto=[(a, -8), (a + 2.0, 0), (b - 2.5, 0), (b, -24)], fin=1.2 if k == 0 else 2.5, fout=2.5)
    a = b - 2.5; off = 12 + 9 * k; k += 1
auto()
master(silences=sil, fade_out=.8)

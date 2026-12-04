"""Mix one part of the Five Nights at Freddy's film:  H1_VOICE=vincent python3 h1/mixn.py <part>     (part 1 = cold open + chapter 1)
Music: five original beds generated for this film with the ElevenLabs music API (music_v1, instrumental, 120 s each): music/fn_tense, fn_box, fn_soft, fn_rise, fn_drone
(filtered copies of music/raw/*: high-pass 70 Hz, bass shelf -5 dB, treble shelf +2.5 dB). One bed per chapter, in passes that start at different points of the track,
about 20 dB under the voice (MUSIC_TRIM -4.84). Sounds: the tags h1/build.py writes."""
import os, sys
PN = int(sys.argv[1]); os.environ['H1_TL'] = f'rs_p{PN}'; os.environ.setdefault('MUSIC_TRIM', '-4.84')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import mixlib
from mixlib import *
mixlib.MUS = mixlib.ROOT + '/music/'
BEDS = {1: 'fn_soft', 2: 'fn_drone', 3: 'fn_tense', 4: 'fn_rise', 5: 'fn_box', 6: 'fn_tense', 7: 'fn_rise', 8: 'fn_soft', 9: 'fn_box'}; LENS = {k: 120 for k in ('fn_tense', 'fn_box', 'fn_soft', 'fn_rise', 'fn_drone')}
BED = BEDS[PN]; LEN = LENS[BED]; scs = TL['scenes']; ci = next(i for i, s in enumerate(scs) if s['comp'] == 'fn_chapter'); ch = scs[ci]; first = scs[ci + 1]
for a in range(0, int(TOTAL), 60): tone(a, min(TOTAL, a + 62), -27, .5, .5)       # room tone, so nothing is ever digital silence
def passes(bed, a, end, off0, level=-25.5, k0=0):
    off = off0; k = k0
    while a < end - 3:
        b = min(end, a + LENS[bed] - off - 3)
        bed_auto(bed, a, b, off - a, level=level, auto=[(a, -8), (a + 2.0, 0), (b - 2.5, 0), (b, -24)], fin=1.2 if k == k0 else 2.5, fout=2.5)
        a = b - 2.5; off = 3 + (7 * (k + 1)) % 16; k += 1
if ci > 0:                                                                          # the cold open: the soft bed from the first frame to the chapter card
    passes('fn_box', .4, ch['start'] - .2, 1.0, level=-25)
# the chapter card: a held chord taken from the bed, a breath of silence before the narration
p = ch['start']; KIND['static'](p); KIND['chime'](p + .5); KIND['static'](p + 2.45); KIND['ui'](p + 3.4)
chord(BED, 30.0, p + .6, g=-9, dec=5.0, d=6.2, bright=4200, shimmer=.4, fade=5.0)
sil = [(ch['start'] + ch['dur'] - .25, ch['start'] + ch['dur'] + .1)]
passes(BED, first['start'] + .2, TOTAL - .2, {1: 2, 2: 4, 3: 2, 4: 8, 5: 3, 6: 5, 7: 6, 8: 10, 9: 2}[PN])
auto()
master(silences=sil, fade_out=.8)

"""Mix one part of the Subway Surfers film:  H1_VOICE=vincent python3 h1/mixn.py <part>     (part 1 = cold open + chapter 1)
Music: five original beds generated for this film with the ElevenLabs music API (music_v1, instrumental, 120 s each): music/ss_run, ss_soft, ss_tense, ss_rise, ss_city
(filtered copies of music/raw/*: high-pass 70 Hz, bass shelf -5 dB, treble shelf +2.5 dB). One bed per chapter, in passes that start at different points of the track,
about 20 dB under the voice (MUSIC_TRIM -4.84). Sounds: the tags h1/build.py writes."""
import os, sys
PN = int(sys.argv[1]); os.environ['H1_TL'] = f'rs_p{PN}'; os.environ.setdefault('MUSIC_TRIM', '-4.84')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import mixlib
from mixlib import *
mixlib.MUS = mixlib.ROOT + '/music/'
BEDS = {1: 'ss_soft', 2: 'ss_run', 3: 'ss_tense', 4: 'ss_rise', 5: 'ss_run', 6: 'ss_tense', 7: 'ss_city', 8: 'ss_soft', 9: 'ss_city'}; LENS = {k: 120 for k in ('ss_run', 'ss_soft', 'ss_tense', 'ss_rise', 'ss_city')}
BED = BEDS[PN]; LEN = LENS[BED]; scs = TL['scenes']; ci = next(i for i, s in enumerate(scs) if s['comp'] == 'ss_chapter'); ch = scs[ci]; first = scs[ci + 1]
for a in range(0, int(TOTAL), 60): tone(a, min(TOTAL, a + 62), -27, .5, .5)       # room tone, so nothing is ever digital silence
def passes(bed, a, end, off0, level=-25.5, k0=0):
    off = off0; k = k0
    while a < end - 3:
        b = min(end, a + LENS[bed] - off - 3)
        bed_auto(bed, a, b, off - a, level=level, auto=[(a, -8), (a + 2.0, 0), (b - 2.5, 0), (b, -24)], fin=1.2 if k == k0 else 2.5, fout=2.5)
        a = b - 2.5; off = 3 + (7 * (k + 1)) % 16; k += 1
if ci > 0:                                                                          # the cold open: the soft bed from the first frame to the chapter card
    passes('ss_run', .4, ch['start'] - .2, 1.0, level=-25)
# the chapter card: a held chord taken from the bed, a breath of silence before the narration
p = ch['start']; KIND['whoosh1'](p + .1); KIND['land'](p + .75); KIND['type'](p + 2.6, 1.4, 12)
chord(BED, 30.0, p + .6, g=-13, dec=5.0, d=6.2, bright=4200, shimmer=.4, fade=5.0)
sil = []    # Rachel 4 Dec: no dead silent gaps between cuts; the music keeps going across the card
passes(BED, ch['start'] + .3, TOTAL - .2, {1: 2, 2: 4, 3: 2, 4: 8, 5: 3, 6: 5, 7: 6, 8: 10, 9: 2}[PN])
auto()
master(silences=sil, fade_out=.8 if PN == 9 else .3)

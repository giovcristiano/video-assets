"""Mix one part of the Pokémon GO film:  H1_VOICE=vincent python3 h1/mixn.py <part>     (part 1 = cold open + chapter 1)
Music: four original beds generated for this film on Gio's ElevenLabs account (eleven_music_v2_5, instrumental, 165 s each, via the ElevenLabs API, music_v1): music/pg_bed, pg_tense, pg_soft, pg_rise
(filtered copies of music/raw/*: high-pass 70 Hz, bass shelf -5 dB, treble shelf +2.5 dB). One bed per chapter, in passes that start at different points of the track,
about 20 dB under the voice (MUSIC_TRIM -4.84). Sounds: the tags h1/build.py writes."""
import os, sys
PN = int(sys.argv[1]); os.environ['H1_TL'] = f'rs_p{PN}'; os.environ.setdefault('MUSIC_TRIM', '-4.84')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import mixlib
from mixlib import *
mixlib.MUS = mixlib.ROOT + '/music/'
BEDS = {1: 'pg_bed', 2: 'pg_tense', 3: 'pg_soft', 4: 'pg_bed', 5: 'pg_rise', 6: 'pg_tense', 7: 'pg_rise', 8: 'pg_tense', 9: 'pg_soft'}; LENS = {'pg_bed': 165, 'pg_soft': 165, 'pg_tense': 165, 'pg_rise': 165}
BED = BEDS[PN]; LEN = LENS[BED]; scs = TL['scenes']; ci = next(i for i, s in enumerate(scs) if s['comp'] == 'sd_chapter'); ch = scs[ci]; first = scs[ci + 1]
for a in range(0, int(TOTAL), 60): tone(a, min(TOTAL, a + 62), -27, .05 if a == 0 else .5, .5)   # 4 Dec: no fade-in at a part's first frame, so the join is never dead silent       # room tone, so nothing is ever digital silence
def passes(bed, a, end, off0, level=-25.5, k0=0):
    off = off0; k = k0
    while a < end - 3:
        b = min(end, a + LENS[bed] - off - 3)
        bed_auto(bed, a, b, off - a, level=level, auto=[(a, -8), (a + 2.0, 0), (b - 2.5, 0), (b, -24)], fin=1.2 if k == k0 else 2.5, fout=2.5)
        a = b - 2.5; off = 3 + (7 * (k + 1)) % 16; k += 1
if ci > 0:                                                                          # the cold open: the soft bed from the first frame to the chapter card
    passes('pg_bed', .4, ch['start'] - .2, 1.0, level=-25)
# the chapter card: a held chord taken from the bed, a breath before the narration (4 Dec: chord +8 dB and held through the whole card so it is never near-silent; the leveller caps it)
p = ch['start']; KIND['ui'](p + .5); KIND['shimmer'](p + 1.2); KIND['ui'](p + 3.2)
chord(BED, 30.0, p + .6, g=-1, dec=8.0, d=7.6, bright=4200, shimmer=.4, fade=8.5)
sil = []   # 4 Dec, Rachel: no dead-silent beats; the bed now comes in under the chapter card and carries into the narration
passes(BED, ch['start'] + 2.6, TOTAL - .2, {1: 2, 2: 4, 3: 2, 4: 8, 5: 3, 6: 5, 7: 6, 8: 10, 9: 2}[PN])
auto()
master(silences=sil, fade_out=.8)

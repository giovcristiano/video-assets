"""Mix one part of the Fortnite film (1 = cold open + chapter 1, 2 to 9 = chapters 2 to 9):  H1_VOICE=vincent python3 h1/mixn.py <part>
Music: four original beds generated for this film on Gio's ElevenLabs account (eleven_music_v2_5, instrumental): music/fn_bright, fn_tense, fn_soft, fn_rise
(filtered copies of music/raw/*: high-pass 70 Hz, bass shelf -5 dB, treble shelf +2.5 dB). One bed per chapter, in passes, about 20 dB under the voice
(MUSIC_TRIM -4.84: Gio, 26 Nov 2026, "40% quieter"). Sounds: the tags h1/build.py writes."""
import os, sys
PN = int(sys.argv[1]); os.environ['H1_TL'] = f'rs_p{PN}'; os.environ.setdefault('MUSIC_TRIM', '-4.84'); os.environ.setdefault('H1_NOSTEMS', '1')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import mixlib
from mixlib import *
mixlib.MUS = mixlib.ROOT + '/music/'
BEDS = {1: ('fn_bright', 180), 2: ('fn_soft', 150), 3: ('fn_rise', 180), 4: ('fn_bright', 180), 5: ('fn_rise', 180), 6: ('fn_tense', 180), 7: ('fn_soft', 150), 8: ('fn_bright', 180), 9: ('fn_tense', 180)}
OFF0 = {1: 30, 2: 4, 3: 6, 4: 60, 5: 40, 6: 6, 7: 50, 8: 100, 9: 60}
BED, LEN = BEDS[PN]; scs = TL['scenes']
for a in range(0, int(TOTAL), 60): tone(a, min(TOTAL, a + 62), -27, .5, .5)       # room tone, so nothing is ever digital silence
def passes(a, end, off, k0=0):
    """the bed from a to end, in passes: each starts a little into the track, crossfaded with the one before"""
    k = k0
    while a < end - 3:
        b = min(end, a + LEN - off - 8)
        bed_auto(BED, a, b, off - a, level=-25.5, auto=[(a, -8), (a + 2.0, 0), (b - 2.5, 0), (b, -24)], fin=1.2 if k == k0 else 2.5, fout=2.5)
        a = b - 2.5; off = 12 + 9 * (k % 5); k += 1
sil = []; cards = [s for s in scs if s['comp'] == 'fn_chapter']
if PN == 1:                                                                         # the cold open: the tense bed from the first frame, a held chord on the title
    ch = cards[0]; t_title = SC['title']['start']
    b = t_title - .2; bed_auto('fn_tense', .4, b, 2.0 - .4, level=-24.5, auto=[(.4, -8), (2.2, 0), (b - .8, -2), (b, -30)], fin=1.2, fout=.2)
    chord('fn_bright', 70.0, t_title + .2, g=-8, dec=5.5, d=7.5, bright=4200, shimmer=.35)
    a, b = SC['tease']['start'], ch['start']; bed_auto('fn_tense', a, b, 60.0 - a, level=-26, auto=[(a, -12), (a + 1.2, -2), (b - .9, -2), (b, -30)], fin=1.0, fout=.6)
for ch in cards:                                                                     # the chapter card: a held chord taken from the bed, a breath of silence before the narration
    p = ch['start']; KIND['ui'](p + .5); KIND['whoosh1'](p + .4); KIND['shimmer'](p + 1.7); KIND['type'](p + 2.4, 1.6, 12)
    chord(BED, 40.0, p + .6, g=-9, dec=5.0, d=6.2, bright=4200, shimmer=.4, fade=5.0)
    sil.append((p + ch['dur'] - .25, p + ch['dur'] + .1))
    passes(p + ch['dur'] + .2, TOTAL - .2, OFF0[PN])
auto()
master(silences=sil, fade_out=.8)

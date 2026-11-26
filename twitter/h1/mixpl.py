"""Mix one part of the Twitter to X film:  H1_VOICE=vincent python3 h1/mixpl.py <n>
Music: twelve ORIGINAL beds made for this film on Gio's ElevenLabs account (eleven_music_v2_5, instrumental, 110 or 120 s each; music/tw_A..tw_L.mp3),
so nothing can match in Content ID. Every bed was measured before use: no hiss, and enough of it in the band a phone speaker plays (all seven are high-passed at 45 Hz; the raw files are in music/raw). Music runs under every line, from the first second to the last
(Gio, 22 Nov: "music everywhere ... even the first minute"); the only breaks are the short beat before each chapter's first line.
Sounds: the Mixkit effects the other films use."""
import os, sys
PART = int(sys.argv[1])
os.environ['H1_TL'] = f'rs_p{PART}'; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import mixlib
from mixlib import *
mixlib.MUS = '/home/claude/twitter/music/'
st = lambda s, cue=None, off=0.: SC[s]['start'] + (SC[s]['cues'][cue] if cue else 0) + off
en = lambda s: SC[s]['start'] + SC[s]['dur']
NAMES = [s['name'] for s in TL['scenes']]
_len = {}
def tlen(track):
    if track not in _len: _len[track] = librosa.get_duration(path=mixlib.MUS + track + '.mp3')
    return _len[track]
def run(track, a, b, pos, level=-25.5, fin=1.2, fout=.8):
    """a bed from film time a to b, starting `pos` seconds into the track; never past the track's end (fades out early instead)"""
    room = tlen(track) - pos - .3
    if b - a > room: b = a + room
    if b - a < 1.5: return
    au = [(a, -7), (a + min(2.4, (b - a) / 3), 0), (b - 1.2, -1), (b, -24)]
    bed_auto(track, a, b, pos - a, level=level, auto=au, fin=fin, fout=fout, duck_db=-9.5)   # ducked 9.5 dB under the voice: about 15 dB under it while he speaks, 10 in the gaps
    print(f'  bed {track} {pos:.1f}-{pos + b - a:.1f}s of the track, film {a:.1f}-{b:.1f}s', file=sys.stderr)
for a in range(0, int(TOTAL), 60): tone(a, min(TOTAL, a + 62), -27, .5, .5)       # room tone, so nothing is ever digital silence

def card_pl(name, track, off, g=-10):
    """the chapter card: the title typed, the question typed into the search field, a held chord from the chapter's own bed"""
    p = st(name); pr = SC[name]['props']; ti = pr['title']; q = pr['q'].replace('[[', '').replace(']]', ''); per = .075; done = .9 + len(ti) * per
    KIND['type'](p + .9, len(ti) * per, max(5, int(len(ti) * .8))); KIND['land'](p + done + .1)
    qa = done + .5; qd = min(2.2, len(q) * .045); KIND['ui'](p + qa); KIND['type'](p + qa + .3, qd, max(6, int(len(q) * .6)))
    chord(track, off, p + 1.2, g=g, dec=5.0, d=6.4, bright=4200, shimmer=.4, fade=4.8)
    return (p + SC[name]['dur'] - .25, p + SC[name]['dur'] + .1)

# (bed, first scene, last scene or None for the part's end, position in the track); a card's chord comes from the bed after it
BEDS = {1: ['tw_G', 'tw_B'], 2: ['tw_H'], 3: ['tw_B', 'tw_I'], 4: ['tw_C', 'tw_I', 'tw_C'], 5: ['tw_D'], 6: ['tw_L', 'tw_D'], 7: ['tw_E'], 8: ['tw_D', 'tw_H'],
        9: ['tw_J', 'tw_E', 'tw_J', 'tw_B'], 10: ['tw_E', 'tw_G', 'tw_C'], 11: ['tw_K', 'tw_L', 'tw_K'], 12: ['tw_F'], 13: ['tw_B']}
def _plan(part):
    if part == 14: return [('tw_F', 'r1', None, None)]
    body = [n for n in NAMES if n != 'end' and SC[n]['comp'] != 'rs_chapter' and not (part == 1 and n.startswith('co'))]
    beds = BEDS[part]; t0 = st(body[0]); span = en(body[-1]) - t0; out = []; k = 0
    for i, bd in enumerate(beds):                                   # equal shares of the chapter, cut at scene starts
        first = body[k]; lim = t0 + span * (i + 1) / len(beds); j = k
        while j + 1 < len(body) and en(body[j]) < lim - 3: j += 1
        if i == len(beds) - 1: j = len(body) - 1
        out.append((bd, first, None if i == len(beds) - 1 else body[j], 2.0 if bd not in [o[0] for o in out] else 28.0)); k = j + 1
    return ([('tw_A', 'co1', 'co4', 0.0)] if part == 1 else []) + out
PLAN = {PART: _plan(PART)}
sil = []
for name in NAMES:
    if SC[name]['comp'] == 'rs_chapter':
        nxt = NAMES[NAMES.index(name) + 1]; tr, off = next((b, p) for b, s0, s1, p in PLAN[PART] if s0 == nxt)
        sil.append(card_pl(name, tr, (off or 0) + 20.0))
segs = PLAN[PART]
for i, (tr, s0, s1, pos) in enumerate(segs):
    k = NAMES.index(s0); prev = NAMES[k - 1] if k else None
    a = st(s0) + (.35 if s0 in ('co1', 'r1') else -.6)                     # under the first line
    if prev and SC[prev]['comp'] == 'rs_chapter': a = st(prev) + 5.5         # after a card: in under the card's question, so the card never goes quiet
    b = en(s1) + .4 if s1 else TOTAL - .2
    joined = i + 1 < len(segs) and st(segs[i + 1][1]) - en(s1) < 1.0
    if joined: b = st(segs[i + 1][1]) + .6                                   # beds overlap 0.6 s at a change: no gap
    if pos is None: pos = max(0., tlen(tr) - (b - a) - .4)                   # end on the track's own ending (the finale)
    run(tr, a, b, pos, level=-25.5 if PART != 14 else -25.0, fin=1.0 if i else 1.4, fout=.6 if joined else 1.2)
auto()
last = TL['lines'][-1]; part_end(last['start'] + last['dur'] + .5, segs[-1][0], 30.0)
master(silences=sil, fade_out=1.2 if PART == 14 else .8)

"""Long-form original music: structured cosy tracks (intro / A / B / break / outro), all synthesised here."""
import numpy as np
import music as M
from audio3 import soft_tone, env

SR = M.SR
PROGS = [((0, 4, 7), (-3, 0, 4), (-7, -3, 0), (-5, -1, 2)), ((0, 3, 7), (-4, 0, 3), (-2, 2, 5), (-5, -2, 2)), ((0, 4, 7), (5, 9, 12), (-3, 0, 4), (2, 5, 9)),
         ((0, 4, 7), (-1, 2, 7), (-3, 0, 4), (-7, -3, 0)), ((0, 4, 7), (-5, -1, 2), (-3, 0, 4), (-7, -3, 0)), ((0, 4, 7), (-3, 0, 4), (2, 5, 9), (-5, -1, 2)),
         ((-3, 0, 4), (-7, -3, 0), (0, 4, 7), (-5, -1, 2)), ((0, 4, 7), (4, 7, 11), (-3, 0, 4), (5, 9, 12))]
KEYS = [60, 62, 57, 65, 55, 58, 63, 53, 60, 67, 56, 61, 59, 64, 54, 66, 57, 62]
BPMS = [72, 68, 76, 70, 66, 74, 64, 78, 70, 72, 68, 66, 74, 70, 64, 76, 68, 72]
LEADS = ['tri', 'sine', 'bell']
SECS = ['intro', 'A', 'A2', 'B', 'break', 'A', 'B', 'outro']
# Gio, 25 Nov 2026: the buzzy pulse chords and the triangle bass were what hurt in headphones (layer-by-layer test);
# he picked sample 17: chords as a soft triangle pad (low-passed 1.2 kHz, slow swell, half the echo) 8 dB under the old
# chords, bass a round sine with a touch of 2nd/3rd harmonic, 40-700 Hz, nothing under C2, dry and centred, 7 dB under
# the old bass. False = the old sound exactly. The pool cache follows this switch (hourly.POOL), so the two never mix.
SOFT_CB = True


def song(i, bars=64):
    key, bpm, prog, lead = KEYS[i % len(KEYS)], BPMS[i % len(BPMS)], PROGS[(i * 3) % len(PROGS)], LEADS[i % 3]
    r = np.random.default_rng(100 + i); beat = 60 / bpm; bar = 4 * beat; e8 = beat / 2
    n = int((bars * bar + 5) * SR); out = np.zeros(n); dr = np.zeros(n); pad, old_c, bs, old_b = (np.zeros(n) for _ in range(4)); scale = [0, 2, 4, 7, 9, 12, 14, 16]
    motif = lambda: [int(r.integers(0, len(scale))) if r.random() < .66 else None for _ in range(16)]
    mA, mB = motif(), motif(); updown = i % 2 == 0; soft_drums = i % 3 == 1
    for b in range(bars):
        sec = SECS[min(len(SECS) - 1, b * len(SECS) // bars)]; t = b * bar; ch = prog[b % len(prog)]; root = key + ch[0]
        for iv in ch:
            lv = .032 if sec == 'break' else .045; f = M.mtof(key - 12 + iv)
            nn = int(bar * .98 * SR); M.add(old_c if SOFT_CB else out, lv * soft_tone(f, bar * .98, 'pulse') * M.env(nn, .2, .4), t)
            if SOFT_CB: nn2 = int(bar * 1.05 * SR); M.add(pad, lv * soft_tone(f, bar * 1.05, 'tri') * M.env(nn2, .6, .9), t)
        if sec not in ('intro', 'break') or (sec == 'intro' and b >= 2):
            for k in (0, 2):
                nn = int(beat * 1.8 * SR); M.add(old_b if SOFT_CB else out, .16 * soft_tone(M.mtof(root - 12), beat * 1.8, 'tri') * env(nn, .01, .6), t + k * beat)
                if SOFT_CB:
                    m = root - 12
                    while m < 36: m += 12
                    f = M.mtof(m); tt = np.arange(nn) / SR
                    M.add(bs, .16 * (np.sin(2 * np.pi * f * tt) + .25 * np.sin(4 * np.pi * f * tt) + .08 * np.sin(6 * np.pi * f * tt)) * env(nn, .025, .6, .15), t + k * beat)
        if not (sec == 'outro' and b >= bars - 2):
            order = [0, 1, 2, 0, 1, 2, 1, 0] if updown else [0, 1, 2, 1, 0, 1, 2, 1]
            for k in range(8):
                iv = ch[order[k]] + (12 if k >= 4 else 0); nn = int(e8 * 1.5 * SR)
                M.add(out, .035 * soft_tone(M.mtof(key + iv), e8 * 1.5, 'bell') * env(nn, .004, .25), t + k * e8)
        if sec in ('A', 'A2', 'B'):
            m = mB if sec == 'B' else mA
            for k in range(8):
                idx = m[(b % 2) * 8 + k]
                if idx is None or (b % 4 == 3 and k > 5): continue
                note = key + 12 + scale[(idx + (1 if (sec == 'A2' and b % 4 == 2) else 0)) % len(scale)]; nn = int(e8 * 1.7 * SR)
                M.add(out, .075 * soft_tone(M.mtof(note), e8 * 1.7, lead) * env(nn, .01, .4), t + k * e8)
            for k in range(4):
                if k in (0, 2): M.add(dr, M.kick(.33), t + k * beat)
                if k in (1, 3): M.add(dr, M.snare(.06 if soft_drums else .12), t + k * beat)
                M.add(dr, M.hat(.05), t + k * beat + beat / 2)
        elif sec == 'break':
            nn = int(beat * 3 * SR); M.add(out, .06 * soft_tone(M.mtof(key + 12 + ch[2 if b % 2 else 1]), beat * 3, 'bell') * env(nn, .01, .9), t + beat * (b % 2))
    out = M.lp(out, 3600); mix = M.reverb(out, 2.2, .3) + np.stack([M.lp(dr, 4000)] * 2, 1) * .55
    if SOFT_CB:
        rms = lambda x: np.sqrt((x ** 2).mean()) + 1e-12
        old_c, old_b = M.lp(old_c, 3600), M.lp(old_b, 3600); pad = M.lp(M.lp(pad, 1200), 1200); bs = M.lp(M.hp(bs, 40), 700)
        pad *= rms(old_c) / rms(pad) * 10 ** (-8 / 20); bs *= rms(old_b) / rms(bs) * 10 ** (-7 / 20)
        mix = mix + M.reverb(pad, 2.2, .15) + np.stack([bs] * 2, 1)
    return M.master(mix, 2.5, 4.0, rms_db=-15.7).astype(np.float32)   # no vinyl crackle or hiss: clean reads better on headphones; same loudness as the first mixes

"""Chords and bass back in, made gentle for headphones (Gio, 25 Nov 2026: "soft chords and bass were THE problem ...
how can you insert them quieter so they go well on headphones").
What changes vs music_long.song:
  chords: the narrow buzzy pulse (harmonics up to 6 kHz) becomes a soft triangle pad, low-passed at 1.2 kHz,
          slow swell in and out, half the echo, quieter.
  bass:   the triangle becomes a round sine with a touch of 2nd/3rd harmonic (so it still shows on phone speakers),
          nothing below 40 Hz, notes under C2 folded up an octave, dry and dead centre, quieter.
Everything else (bells, melody, drums, echo, fire) is exactly as in sample 16."""
import sys, numpy as np
import music as M, music_long as ML, amb2, hourly as H, layers as L
from audio3 import soft_tone, env
SR = M.SR


def parts(i, bars=64):
    key, bpm, prog, lead = ML.KEYS[i % len(ML.KEYS)], ML.BPMS[i % len(ML.BPMS)], ML.PROGS[(i * 3) % len(ML.PROGS)], ML.LEADS[i % 3]
    beat = 60 / bpm; bar = 4 * beat
    n = int((bars * bar + 5) * SR); pad = np.zeros(n); old_c = np.zeros(n); bs = np.zeros(n); old_b = np.zeros(n)
    for b in range(bars):
        sec = ML.SECS[min(len(ML.SECS) - 1, b * len(ML.SECS) // bars)]; t = b * bar; ch = prog[b % len(prog)]; root = key + ch[0]
        lv = .032 if sec == 'break' else .045
        for iv in ch:
            f = M.mtof(key - 12 + iv); nn = int(bar * .98 * SR)
            M.add(old_c, lv * soft_tone(f, bar * .98, 'pulse') * M.env(nn, .2, .4), t)
            nn2 = int(bar * 1.05 * SR); M.add(pad, lv * soft_tone(f, bar * 1.05, 'tri') * M.env(nn2, .6, .9), t)
        if sec not in ('intro', 'break') or (sec == 'intro' and b >= 2):
            for k in (0, 2):
                nn = int(beat * 1.8 * SR)
                M.add(old_b, .16 * soft_tone(M.mtof(root - 12), beat * 1.8, 'tri') * env(nn, .01, .6), t + k * beat)
                m = root - 12
                while m < 36: m += 12
                f = M.mtof(m); tt = np.arange(nn) / SR
                x = np.sin(2 * np.pi * f * tt) + .25 * np.sin(4 * np.pi * f * tt) + .08 * np.sin(6 * np.pi * f * tt)
                M.add(bs, .16 * x * env(nn, .025, .6, .15), t + k * beat)
    old_c, old_b = M.lp(old_c, 3600), M.lp(old_b, 3600)
    pad = M.lp(M.lp(pad, 1200), 1200); bs = M.lp(M.hp(bs, 40), 700)
    rest = L.chip(i, ['bells', 'lead', 'kick', 'snare', 'hat'], True)
    return rest, pad, old_c, bs, old_b


def rms(x): return np.sqrt((x ** 2).mean())


if __name__ == '__main__':
    i = 20; A, B = 24.0, 114.0; a, b = int(A * SR), int(B * SR); n = b - a
    rest, pad, old_c, bs, old_b = parts(i)
    x = amb2.fire(int(100 * SR), seed=16, level=.015, roar=.85, crackle=.55, pops=.12); amb2.FAR_DARK = False
    bed = amb2.far(x)[int(5 * SR):int(5 * SR) + n] * H.FIRE_GAIN
    def band(y, lo, hi): return rms(M.lp(M.hp(y, lo), hi))
    print('old chords 2-6 kHz buzz vs new pad (dB):', round(20 * np.log10(band(pad, 2000, 6000) / rms(pad) / (band(old_c, 2000, 6000) / rms(old_c))), 1))
    for k, (name, dc, db) in enumerate([('chords-and-bass-back-soft', -8, -7), ('chords-and-bass-back-a-bit-fuller', -5, -4)]):
        c = pad * (rms(old_c) / rms(pad)) * 10 ** (dc / 20); bb = bs * (rms(old_b) / rms(bs)) * 10 ** (db / 20)
        song = rest + M.reverb(c, 2.2, .15) + np.stack([bb] * 2, 1)
        g = 10 ** (-15.7 / 20) / rms(song) * .62
        L.save(17 + k, name, song[a:b] * g + bed)
        np.save(f'/tmp/softcb_{17 + k}.npy', (song[a:b] * g + bed).astype(np.float32))

"""Cozy pixel-game style music, fully original (procedural composition, all synthesised here)."""
import sys, wave
import numpy as np
import music as M
from audio2 import clink, plop, fire, bp

SR = M.SR
DUR = 46.0
rng = np.random.default_rng(21)


def soft_tone(f, dur, kind='tri'):
    """Oscillators as sums of sines (band-limited). The old naive pulse and triangle aliased, and the pulse carried a DC offset."""
    n = int(dur * SR); t = np.arange(n) / SR; top = min(6000.0, SR * .45)
    if kind == 'tri':
        s = np.zeros(n); k = 1
        while k * f < top: s += np.cos(2 * np.pi * k * f * t) / (k * k); k += 2
        s *= 8 / np.pi ** 2
    elif kind == 'bell':
        s = np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * 2.76 * f * t) * np.exp(-t / 0.3)
    elif kind == 'pulse':
        s = np.zeros(n); k = 1; d = 0.18
        while k * f < top: s += np.sin(np.pi * k * d) / k * np.cos(2 * np.pi * k * f * t); k += 1
        s *= 4 / np.pi * 0.6
    else:
        s = np.sin(2 * np.pi * f * t)
    return s


def env(n, a, d, r=0.08):
    return M.env(n, a, r, d=d)


def cozy(dur, key=60, bpm=74, prog=((0, 4, 7), (-3, 0, 4), (-7, -3, 0), (-5, -1, 2)), seed=1, lead='tri'):
    r = np.random.default_rng(seed)
    n = int(dur * SR)
    out = np.zeros(n); dr = np.zeros(n)
    beat = 60 / bpm; bar = 4 * beat; e8 = beat / 2
    scale = [0, 2, 4, 7, 9, 12, 14, 16]
    # a 2-bar motif, re-used with variations => sounds composed, not random
    motif = [r.integers(0, len(scale)) if r.random() < 0.7 else None for _ in range(16)]
    t = 0.0; i = 0
    while t < dur:
        ch = prog[i % len(prog)]
        root = key + ch[0]
        # warm chord pad (soft pulses)
        for k, iv in enumerate(ch):
            f = M.mtof(key - 12 + iv)
            nn = int(bar * 0.98 * SR)
            M.add(out, 0.045 * soft_tone(f, bar * 0.98, 'pulse') * M.env(nn, 0.2, 0.4), t)
        # bass
        for b in (0, 2):
            nn = int(beat * 1.8 * SR)
            M.add(out, 0.16 * soft_tone(M.mtof(root - 24 + 12), beat * 1.8, 'tri') * env(nn, 0.01, 0.6), t + b * beat)
        # arpeggio bells
        for k in range(8):
            iv = ch[k % 3] + (12 if k >= 4 else 0)
            nn = int(e8 * 1.5 * SR)
            M.add(out, 0.035 * soft_tone(M.mtof(key + iv), e8 * 1.5, 'bell') * env(nn, 0.004, 0.25), t + k * e8)
        # lead motif (2 bars), variation every 4 bars
        for k in range(8):
            idx = motif[(i % 2) * 8 + k]
            if idx is None or (i % 4 == 3 and k > 5):
                continue
            note = key + 12 + scale[(idx + (1 if i % 4 == 2 else 0)) % len(scale)]
            nn = int(e8 * 1.7 * SR)
            M.add(out, 0.075 * soft_tone(M.mtof(note), e8 * 1.7, lead) * env(nn, 0.01, 0.4), t + k * e8)
        # brushed groove
        for b in range(4):
            if b in (0, 2):
                M.add(dr, M.kick(0.35), t + b * beat)
            if b in (1, 3):
                M.add(dr, M.snare(0.12), t + b * beat)
            M.add(dr, M.hat(0.05), t + b * beat + beat / 2)
        t += bar; i += 1
    out = M.lp(out, 3600)
    mix = M.reverb(out, 2.2, 0.3) + np.stack([M.lp(dr, 4000)] * 2, 1) * 0.6
    mix += np.stack([M.crackle(n, density=4, gain=0.025)] * 2, 1)
    return M.master(mix, 2.0, level=0.65)


def rain(n, g=0.025):
    return M.lp(M.hp(rng.standard_normal(n), 1200), 7000) * g


def sizzle(n, g=0.012):
    s = M.hp(rng.standard_normal(n), 3000) * (0.6 + 0.4 * np.abs(np.sin(np.arange(n) / SR * 3)))
    return s * g


def birds(n):
    out = np.zeros(n)
    for at in rng.uniform(1, DUR - 1, 14):
        m = int(0.12 * SR); tt = np.arange(m) / SR
        f = 3200 + 900 * np.sin(2 * np.pi * 18 * tt)
        s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / 0.04) * 0.05
        k = int(at * SR)
        out[k:k + m] += s[: n - k]
    return out


SCENES = {
    'zoom':  dict(key=60, bpm=72, prog=((0, 4, 7), (-3, 0, 4), (-7, -3, 0), (-5, -1, 2)), seed=3, lead='tri'),
    'ramen': dict(key=62, bpm=68, prog=((0, 3, 7), (-4, 0, 3), (-2, 2, 5), (-5, -2, 2)), seed=5, lead='sine'),
    'pizza': dict(key=57, bpm=78, prog=((0, 4, 7), (5, 9, 12), (-3, 0, 4), (2, 5, 9)), seed=8, lead='tri'),
    'cafe':  dict(key=65, bpm=82, prog=((0, 4, 7), (-1, 2, 7), (-3, 0, 4), (-7, -3, 0)), seed=11, lead='sine'),
    'cabin': dict(key=55, bpm=64, prog=((0, 4, 7), (-5, -1, 2), (-3, 0, 4), (-7, -3, 0)), seed=13, lead='tri'),
}


def build(scene, path):
    n = int(DUR * SR)
    mus = cozy(DUR, **SCENES[scene])
    sfx = np.zeros(n)
    if scene == 'zoom':
        sfx += sizzle(n) + rain(n, 0.01)
    elif scene == 'ramen':
        sfx += rain(n, 0.035)
    elif scene == 'pizza':
        sfx += rain(n, 0.02)
    elif scene == 'cafe':
        sfx += birds(n) + clink(n, 10.6, 0.12)
    elif scene == 'cabin':
        sfx += fire(n, 0.05) + M.lp(rng.standard_normal(n), 250) * 0.02
        for k in range(3):
            sfx += plop(n, 10.7 + k * 0.3, 0.15)
    st = mus + np.stack([sfx, sfx * 0.95], 1)
    st = st / np.max(np.abs(st)) * 0.75
    with wave.open(path, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((st * 32767).astype(np.int16).tobytes())


if __name__ == '__main__':
    build(sys.argv[1], sys.argv[2])

"""Music + hand-synthesised ASMR SFX for v2 style tests."""
import sys, wave
import numpy as np
from scipy.signal import butter, sosfilt
import music as M

SR = M.SR
DUR = 46.0
POUR = 10.4  # when step 3 types and the reward event starts
rng = np.random.default_rng(11)


def bp(x, lo, hi):
    return sosfilt(butter(2, [lo, hi], 'band', fs=SR, output='sos'), x)


def pour_sfx(n, t0, t1, bright=(500, 2600), gain=0.35):
    out = np.zeros(n)
    a, b = int(t0 * SR), int(t1 * SR)
    L = b - a
    noise = bp(rng.standard_normal(L), *bright)
    t = np.arange(L) / SR
    am = 0.6 + 0.4 * np.abs(np.sin(2 * np.pi * 7.3 * t + np.sin(2 * np.pi * 1.7 * t) * 2))
    env = np.minimum(1, t / 0.15) * np.minimum(1, (L / SR - t) / 0.25)
    gur = np.zeros(L)
    for s in rng.uniform(0, L / SR, int(L / SR * 18)):
        k = int(s * SR); m = int(0.05 * SR)
        if k + m < L:
            tt = np.arange(m) / SR
            f = rng.uniform(180, 420)
            gur[k:k + m] += np.sin(2 * np.pi * f * tt * (1 + tt * 6)) * np.exp(-tt / 0.015) * 0.5
    out[a:b] = gain * (noise * am * env * 3 + gur * env)
    return out


def fizz_sfx(n, t0, peak=900, steady=110, gain=0.12):
    out = np.zeros(n)
    t = t0
    while t < DUR:
        dt = t - t0
        rate = steady + (peak - steady) * np.exp(-dt / 2.5)
        t += rng.exponential(1 / rate)
        k = int(t * SR)
        if k + 40 >= n:
            break
        out[k] += rng.uniform(0.3, 1.0) * rng.choice([-1, 1])
    out = sosfilt(butter(2, 2500, 'high', fs=SR, output='sos'), out)
    out = sosfilt(butter(2, 11000, 'low', fs=SR, output='sos'), out)
    return gain * out / (np.max(np.abs(out)) + 1e-9) * 3


def clink(n, at, gain=0.25):
    out = np.zeros(n)
    m = int(0.6 * SR); tt = np.arange(m) / SR
    s = sum(a * np.sin(2 * np.pi * f * tt) * np.exp(-tt / d) for f, a, d in [(2830, 1, .18), (4170, .6, .12), (6020, .35, .08), (1490, .3, .25)])
    k = int(at * SR)
    out[k:k + m] += gain * s[: n - k]
    return out


def plop(n, at, gain=0.3):
    out = np.zeros(n)
    m = int(0.25 * SR); tt = np.arange(m) / SR
    f = 260 * np.exp(-tt / 0.04) + 110
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / 0.05)
    s += 0.3 * bp(rng.standard_normal(m), 800, 3000) * np.exp(-tt / 0.02)
    k = int(at * SR)
    out[k:k + m] += gain * s[: n - k]
    return out


def fire(n, gain=0.05):
    return M.crackle(n, density=14, gain=gain) + 0.02 * M.lp(rng.standard_normal(n), 300)


def build(scene, path):
    n = int(DUR * SR)
    sfx = np.zeros(n)
    if scene == 'cola':
        mus = M.lofi(DUR)
        sfx += pour_sfx(n, POUR, POUR + 3.8)
        sfx += clink(n, POUR + 0.15) + clink(n, POUR + 1.6, .15) + clink(n, POUR + 4.6, .1)
        sfx += fizz_sfx(n, POUR + 0.6)
    elif scene == 'coffee':
        mus = M.piano_ambient(DUR)
        sfx += pour_sfx(n, POUR, POUR + 2.6, bright=(700, 3500), gain=0.22)
        sfx += clink(n, 3.0, .12) + clink(n, POUR + 1.2, .18) + clink(n, POUR + 6.0, .1)
    elif scene == 'cocoa':
        mus = M.piano_ambient(DUR)
        sfx += fire(n)
        for i in range(5):
            sfx += plop(n, POUR + 0.55 + i * 0.28, 0.22)
    elif scene == 'diner':
        mus = M.chip(DUR)
        rain = M.lp(M.hp(rng.standard_normal(n), 1500), 6000) * 0.02
        sfx += rain
    elif scene == 'gaming':
        mus = M.synth_arp(DUR)
        sfx += M.lp(M.hp(rng.standard_normal(n), 2000), 7000) * 0.008
    st = mus + np.stack([sfx, sfx * 0.95], 1)
    st = st / np.max(np.abs(st)) * 0.75
    pcm = (st * 32767).astype(np.int16)
    with wave.open(path, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes(pcm.tobytes())


if __name__ == '__main__':
    build(sys.argv[1], sys.argv[2])

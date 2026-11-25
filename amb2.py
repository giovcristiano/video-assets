"""Ambience beds built from individual events (drops, taps, crackles) instead of filtered hiss. All stereo float32, loopable."""
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve

SR = 44100


def _f(kind, x, f, order=2): return sosfilt(butter(order, f, btype=kind, fs=SR, output='sos'), x)


def lp(x, f, o=2): return _f('low', x, f, o)


def hp(x, f, o=2): return _f('high', x, f, o)


def bp(x, lo, hi, o=2): return _f('band', x, [lo, hi], o)


def nrm(x): return x / (np.sqrt((x ** 2).mean()) + 1e-12)


def slow(n, hz, rng, depth=1.0):
    """A slow wandering control signal with unit-ish range, made at a low rate and interpolated."""
    m = int(n / SR * hz * 8) + 16; c = rng.standard_normal(m); k = np.ones(8) / 8; c = np.convolve(np.convolve(c, k, 'same'), k, 'same'); c = c / (np.abs(c).max() + 1e-9)
    return np.interp(np.linspace(0, m - 1, n), np.arange(m), c) * depth


def sparse(n, rate, rng, sigma=.8, inten=None):
    """Impulse train: `rate` events a second, log-normal sizes. `inten` (0..1 per sample) thins it so events come in clusters."""
    k = rng.poisson(rate * n / SR); idx = rng.integers(0, n, k)
    if inten is not None: idx = idx[rng.random(k) < inten[idx]]
    x = np.zeros(n); np.add.at(x, idx, np.minimum(rng.lognormal(0, sigma, len(idx)), np.exp(1.6 * sigma)) * rng.choice([-1.0, 1.0], len(idx))); return x


def kern(f, ms, rng, bw=.7):
    """One event's sound: a band-limited noise burst that dies away in about `ms` milliseconds."""
    m = int(SR * ms * 7 / 1000) + 32; t = np.arange(m) / SR; k = rng.standard_normal(m) * np.exp(-t / (ms / 1000)); k = bp(np.concatenate([k, np.zeros(m)]), f * (1 - bw / 2), min(SR * .45, f * (1 + bw / 2)))
    return k / np.sqrt((k ** 2).sum())


def events(n, rng, specs, inten=None):
    out = np.zeros(n)
    for f, ms, rate, sigma, w in specs: out += w * fftconvolve(sparse(n, rate, rng, sigma, inten), kern(f, ms, rng), 'same')
    return out


def drips(n, rng, rate=1.4, lo=500, hi=1500, g=1.0):
    """Single water drips: a short rising sine blip, placed a little left or right (never hard in one ear)."""
    out = np.zeros((n, 2)); k = rng.poisson(rate * n / SR)
    for _ in range(k):
        f0 = rng.uniform(lo, hi); d = rng.uniform(.018, .045); m = int(d * 6 * SR); t = np.arange(m) / SR; ph = 2 * np.pi * (f0 * t + f0 * .6 * np.minimum(t, .03) ** 2 / .06)
        s = np.sin(ph) * np.exp(-t / d) * np.minimum(1, t / .0015) * min(1.6, rng.lognormal(-.3, .4)) * g; i = rng.integers(0, n - m - 1); p = rng.uniform(.32, .68); out[i:i + m, 0] += s * (1 - p); out[i:i + m, 1] += s * p
    return out


# HEADPHONES. The first beds were built as two unrelated channels: every drop sat in one ear only and the low rumble was
# different in each ear, which feels like pressure on one side. Now each bed is a handful of streams, each placed at a
# position between the ears (both ears hear every drop, one a little louder), and everything below ~150 Hz is identical
# in both ears. Wider for open street rain, narrower for rain heard through a window.
PANS = {'window': (-.35, -.17, 0, .17, .35), 'awning': (-.45, -.22, 0, .22, .45), 'street': (-.6, -.3, 0, .3, .6), 'fire': (-.4, -.2, 0, .2, .4)}


def _place(out, x, th):
    ph = (th + 1) * np.pi / 4; out[:, 0] += np.cos(ph) * x; out[:, 1] += np.sin(ph) * x


def _centre_lows(out, fc=150):
    """Make everything under fc the same in both ears."""
    lo = lp(out, fc, 2) if out.ndim == 1 else np.stack([lp(out[:, 0], fc, 2), lp(out[:, 1], fc, 2)], 1); m = lo.mean(1, keepdims=True); return out - lo + m


def rain(n, seed=1, kind='street', level=.02):
    """kind: 'street' (open air, puddles), 'awning' (drops thudding on canvas), 'window' (heard from indoors through glass)."""
    rng = np.random.default_rng(seed); out = np.zeros((n, 2)); gust = 1 + slow(n, .12, rng, .28); pans = PANS[kind]; q = 1.0 / len(pans); r0 = None
    for th in pans:   # q thins each stream so one ear hears about as many drops a second as before (denser would drift back to hiss)
        w = rng.standard_normal(n); wash = nrm(bp(w, 700, 6500, 1) + .6 * bp(w, 1800, 4200, 2))
        far = nrm(events(n, rng, [(1500, 2.6, 150 * q, .6, 1.0), (2600, 1.6, 240 * q, .6, .8), (4200, 1.0, 300 * q, .6, .4)]))        # fine patter
        near = nrm(events(n, rng, [(650, 6, 14 * q, .5, 1.0), (1000, 4.5, 22 * q, .5, .9), (1600, 3, 26 * q, .5, .7)]))              # separate nearer drops
        if kind == 'window':
            tap = nrm(events(n, rng, [(2300, 2.5, 7 * q, .5, 1.0), (3100, 1.8, 9 * q, .5, .8)]))                                      # ticks on the glass
            x = lp(.1 * wash + .8 * far + .55 * near, 2600, 2) * 1.5 + .4 * tap
        elif kind == 'awning':
            thud = nrm(events(n, rng, [(330, 9, 22 * q, .5, 1.0), (520, 7, 28 * q, .5, .8)]))                                         # drops on canvas
            x = .1 * wash + .8 * far + .5 * near + .7 * thud
        else:
            x = .1 * wash + .9 * far + .65 * near
        if r0 is None: r0 = np.sqrt((x ** 2).mean())
        _place(out, x, th)
    out *= r0 / np.sqrt((out ** 2).mean()); rum = nrm(bp(rng.standard_normal(n), 45, 150, 2)) * {'window': .45, 'awning': .3}.get(kind, .3)   # one rumble, the same in both ears
    out = _centre_lows((out + rum[:, None]) * gust[:, None]); out = out / np.sqrt((out ** 2).mean()) * level
    if kind != 'window': out += drips(n, rng, 1.6, 600, 1700, level * 1.7)
    else: out += drips(n, rng, .5, 500, 1100, level * 1.2)
    thr = level * 11; return (thr * np.tanh(out / thr)).astype(np.float32)


def fire(n, seed=2, level=.02, roar=.5, crackle=1.0, pops=.22):
    """Wood fire: clustered crackles of many sizes, a few bigger pops, and a low fluttering roar. Almost no hiss."""
    rng = np.random.default_rng(seed); out = np.zeros((n, 2)); breath = 1 + slow(n, .1, rng, .3); pans = PANS['fire']; q = 1.0 / len(pans)
    for th in pans:
        inten = np.clip(np.exp(1.5 * slow(n, .5, rng)) / np.e ** 1.5 * 1.6, 0, 1)                                           # crackles arrive in bursts
        cr = events(n, rng, [(1400, 1.6, 26 * crackle * q, .75, 1.0), (2500, 1.0, 34 * crackle * q, .75, .9), (4200, .6, 26 * crackle * q, .8, .7), (850, 3.2, 9 * crackle * q, .7, 1.0)], inten)
        k1, k2 = kern(2800, 2.2, rng), kern(360, 20, rng, 1.0); kk = 3.2 * k2; kk[:len(k1)] += 2.6 * k1; big = fftconvolve(sparse(n, pops * q, rng, .4), kk, 'same')   # a pop: snap plus a woody thump
        _place(out, cr + big, th)
    out /= np.sqrt((out ** 2).mean())
    b = np.cumsum(rng.standard_normal(n)); b = bp(b - lp(b, 20, 1), 45, 330, 2); flut = 1 + .55 * nrm(lp(rng.standard_normal(n), 8, 2)) * .5 + .3 * slow(n, 1.2, rng)
    ro = nrm(b * np.clip(flut, .2, 2.2)); hiss = nrm(hp(rng.standard_normal(n), 5200, 2)) * (1 + slow(n, .8, rng, .5))                 # one roar, the same in both ears
    out = _centre_lows((out + (ro * roar + hiss * .035)[:, None]) * breath[:, None]); out = out / np.sqrt((out ** 2).mean()) * level; thr = level * 16; return (thr * np.tanh(out / thr)).astype(np.float32)


def loopable(x, xf=3.0):
    """Crossfade the tail into the head so the bed repeats without a seam."""
    k = int(xf * SR); r = np.linspace(0, 1, k, dtype=np.float32)[:, None]; y = x[:-k].copy(); y[:k] = x[:k] * np.sqrt(r) + x[-k:] * np.sqrt(1 - r); return y


def stats(name, x):
    m = x.mean(axis=1); rms = np.sqrt((m ** 2).mean()); ku = ((m - m.mean()) ** 4).mean() / m.var() ** 2 - 3; sp = np.abs(np.fft.rfft(m[:SR * 8] * np.hanning(SR * 8))) ** 2; fr = np.fft.rfftfreq(SR * 8, 1 / SR)
    bands = [(20, 200), (200, 800), (800, 2500), (2500, 6000), (6000, 16000)]; e = np.array([sp[(fr >= a) & (fr < b)].sum() for a, b in bands]); e = 10 * np.log10(e / e.sum())
    print(f'{name:16s} rms {20 * np.log10(rms):6.1f} dB  peak {np.abs(x).max():.3f}  crest {20 * np.log10(np.abs(m).max() / rms):5.1f} dB  kurtosis {ku:6.1f}  bands', ' '.join(f'{v:5.1f}' for v in e))


if __name__ == '__main__':
    import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
    n = SR * 12; beds = {'rain street': rain(n, 1, 'street'), 'rain awning': rain(n, 2, 'awning'), 'rain window': rain(n, 3, 'window'), 'fireplace': fire(n, 4, roar=.45), 'oven fire': fire(n, 5, roar=.85, crackle=.8, pops=.3), 'old static': None}
    import audio3 as A3; old = A3.rain(n, .026); beds['old static'] = np.stack([old, old], 1).astype(np.float32)
    fig, ax = plt.subplots(len(beds), 1, figsize=(13, 13))
    for a, (nm, x) in zip(ax, beds.items()):
        stats(nm, x); a.specgram(x[:SR * 6].mean(axis=1), NFFT=512, Fs=SR, noverlap=384, cmap='magma', vmin=-150, vmax=-70); a.set_ylim(0, 9000); a.set_title(nm, fontsize=9); a.set_xticks([])
    plt.tight_layout(); plt.savefig('/tmp/spec.png', dpi=70)


FAR_DARK = False   # False = the bed room every video used before 25 Nov 2026 (bright, wide, very wet)


def far(bed, lpf=3600, wet=.55, t60=.8, seed=5):
    """Push a bed away from the listener so it stops reading as clicks inside the music: duller, with a short diffuse room
    whose tail differs between the ears above 250 Hz (wide), lows kept identical. Same RMS out as in."""
    x = np.stack([lp(bed[:, 0], lpf, 2), lp(bed[:, 1], lpf, 2)], 1).astype(np.float64); n = int(t60 * SR); t = np.arange(n) / SR; k = int(.006 * SR); out = (1 - wet) * x
    if FAR_DARK:   # 25 Nov 2026: the old room below gave every crackle and drop a 0.8 s hiss tail up to 4 kHz, different in each ear and 55% wet.
        # Gio: "the pizza one still clearly has the echo from before". Now: dark tail (highs die 5x faster), one shared tail for both ears
        # plus a small differing part above 300 Hz, and less of it.
        def tail(sd):
            nz = np.random.default_rng(sd).standard_normal(n)
            ir = lp(nz, 1400, 4) * np.exp(-6.9 * t / t60) + .35 * hp(lp(nz, 3200, 4), 1400) * np.exp(-6.9 * t / (t60 * .2)); ir[:k] *= np.linspace(0, 1, k)
            return ir / np.sqrt((ir ** 2).sum())
        m = x.mean(1); c = fftconvolve(m, tail(seed))[:len(x)]; d = hp(fftconvolve(m, tail(seed + 7))[:len(x)], 300, 4)
        w = .35 * wet; out[:, 0] += w * (c + .25 * d); out[:, 1] += w * (c - .25 * d)
        out = _centre_lows(out); return (out * np.sqrt((bed.astype(np.float64) ** 2).mean() / (out ** 2).mean())).astype(np.float32)
    for ch in range(2):
        r = np.random.default_rng(seed + ch); ir = r.standard_normal(n) * np.exp(-6.9 * t / t60); ir[:k] *= np.linspace(0, 1, k); ir = bp(ir, 250, 4000); ir /= np.sqrt((ir ** 2).sum())
        out[:, ch] += wet * fftconvolve(.5 * x.mean(1) + .5 * x[:, ch], ir)[:len(x)]
    out = _centre_lows(out); return (out * np.sqrt((bed.astype(np.float64) ** 2).mean() / (out ** 2).mean())).astype(np.float32)


def shower(n, seed=1, level=.02):
    """Rain variant B: a steady soft shower. One smooth wash, dull and wide, breathing slowly, with only a rare drip. No taps."""
    rng = np.random.default_rng(seed); mid = lp(bp(rng.standard_normal(n), 300, 5000, 1), 2200, 1); out = np.zeros((n, 2))
    for ch, sg in ((0, 1), (1, -1)): out[:, ch] = nrm(mid) + sg * .55 * nrm(lp(bp(rng.standard_normal(n), 400, 5000, 1), 2400, 1))
    out = _centre_lows(out * (1 + slow(n, .1, rng, .22))[:, None]); out = out / np.sqrt((out ** 2).mean()) * level; return (out + drips(n, rng, .25, 450, 900, level * .9)).astype(np.float32)


def dripping(n, seed=1, level=.02):
    """Rain variant C: after the rain. Slow separate drips from a gutter in a small room, over a barely-there far patter. No wash."""
    rng = np.random.default_rng(seed); d = drips(n, rng, 1.1, 380, 1000, 1.0); pat = np.zeros((n, 2))
    for th in (-.3, 0, .3): _place(pat, lp(nrm(events(n, rng, [(1500, 2.6, 30, .6, 1.0), (2600, 1.6, 40, .6, .6)])), 2400, 2), th)
    out = d / np.sqrt((d ** 2).mean()) + .5 * pat / np.sqrt((pat ** 2).mean()); out = out / np.sqrt((out ** 2).mean()) * level; return far(out, 3200, .5, 1.1, seed + 3)

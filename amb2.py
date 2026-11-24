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
    """Single water drips: a short rising sine blip, panned somewhere."""
    out = np.zeros((n, 2)); k = rng.poisson(rate * n / SR)
    for _ in range(k):
        f0 = rng.uniform(lo, hi); d = rng.uniform(.018, .045); m = int(d * 6 * SR); t = np.arange(m) / SR; ph = 2 * np.pi * (f0 * t + f0 * .6 * np.minimum(t, .03) ** 2 / .06)
        s = np.sin(ph) * np.exp(-t / d) * np.minimum(1, t / .0015) * min(1.6, rng.lognormal(-.3, .4)) * g; i = rng.integers(0, n - m - 1); p = rng.uniform(.15, .85); out[i:i + m, 0] += s * (1 - p); out[i:i + m, 1] += s * p
    return out


def rain(n, seed=1, kind='street', level=.02):
    """kind: 'street' (open air, puddles), 'awning' (drops thudding on canvas), 'window' (heard from indoors through glass)."""
    rng = np.random.default_rng(seed); out = np.zeros((n, 2)); gust = 1 + slow(n, .12, rng, .28)
    for ch in range(2):
        w = rng.standard_normal(n); wash = nrm(bp(w, 700, 6500, 1) + .6 * bp(w, 1800, 4200, 2))
        far = nrm(events(n, rng, [(1500, 2.6, 150, .6, 1.0), (2600, 1.6, 240, .6, .8), (4200, 1.0, 300, .6, .4)]))        # dense fine patter
        near = nrm(events(n, rng, [(650, 6, 14, .5, 1.0), (1000, 4.5, 22, .5, .9), (1600, 3, 26, .5, .7)]))              # separate nearer drops
        rum = nrm(lp(rng.standard_normal(n), 150, 2))
        if kind == 'window':
            tap = nrm(events(n, rng, [(2300, 2.5, 7, .5, 1.0), (3100, 1.8, 9, .5, .8)]))                                  # ticks on the glass
            x = lp(.1 * wash + .8 * far + .55 * near, 2600, 2) * 1.5 + .4 * tap + .45 * rum
        elif kind == 'awning':
            thud = nrm(events(n, rng, [(330, 9, 22, .5, 1.0), (520, 7, 28, .5, .8)]))                                     # drops on canvas
            x = .1 * wash + .8 * far + .5 * near + .7 * thud + .3 * rum
        else:
            x = .1 * wash + .9 * far + .65 * near + .3 * rum
        out[:, ch] = x * gust
    out = out * .85 + out[:, ::-1] * .15; out = out / np.sqrt((out ** 2).mean()) * level
    if kind != 'window': out += drips(n, rng, 1.6, 600, 1700, level * 1.7)
    else: out += drips(n, rng, .5, 500, 1100, level * 1.2)
    thr = level * 11; return (thr * np.tanh(out / thr)).astype(np.float32)


def fire(n, seed=2, level=.02, roar=.5, crackle=1.0, pops=.22):
    """Wood fire: clustered crackles of many sizes, a few bigger pops, and a low fluttering roar. Almost no hiss."""
    rng = np.random.default_rng(seed); out = np.zeros((n, 2)); breath = 1 + slow(n, .1, rng, .3)
    for ch in range(2):
        inten = np.clip(np.exp(1.5 * slow(n, .5, rng)) / np.e ** 1.5 * 1.6, 0, 1)                                           # crackles arrive in bursts
        cr = events(n, rng, [(1400, 1.6, 26 * crackle, .75, 1.0), (2500, 1.0, 34 * crackle, .75, .9), (4200, .6, 26 * crackle, .8, .7), (850, 3.2, 9 * crackle, .7, 1.0)], inten)
        k1, k2 = kern(2800, 2.2, rng), kern(360, 20, rng, 1.0); kk = 3.2 * k2; kk[:len(k1)] += 2.6 * k1; big = fftconvolve(sparse(n, pops, rng, .4), kk, 'same')       # a pop: snap plus a woody thump
        b = np.cumsum(rng.standard_normal(n)); b = bp(b - lp(b, 20, 1), 45, 330, 2); flut = 1 + .55 * nrm(lp(rng.standard_normal(n), 8, 2)) * .5 + .3 * slow(n, 1.2, rng)
        ro = nrm(b * np.clip(flut, .2, 2.2)); hiss = nrm(hp(rng.standard_normal(n), 5200, 2)) * (1 + slow(n, .8, rng, .5))
        out[:, ch] = (nrm(cr + big) * 1.0 + ro * roar + hiss * .035) * breath
    out = out * .8 + out[:, ::-1] * .2; out = out / np.sqrt((out ** 2).mean()) * level; thr = level * 16; return (thr * np.tanh(out / thr)).astype(np.float32)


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

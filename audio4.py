"""Original ambient pad + mix with the placeholder narration. Everything synthesised here."""
import numpy as np, soundfile as sf, json
from scipy.signal import lfilter, butter, sosfilt, resample_poly

SR = 48000
DUR = 189.0
N = int(SR * DUR)
t = np.arange(N) / SR
rng = np.random.default_rng(7)


def midi(n):
    return 440.0 * 2 ** ((n - 69) / 12)


def env(t0, t1, a=4.0, r=5.0):
    e = np.clip((t - t0) / a, 0, 1) * np.clip((t1 - t) / r, 0, 1)
    return np.sin(e * np.pi / 2) ** 2


def voice(freq, e, pan):
    y = np.zeros(N)
    for det in (-3.5, 0.0, 3.2):
        f = freq * 2 ** (det / 1200)
        ph = rng.uniform(0, 2 * np.pi)
        y += np.sin(2 * np.pi * f * t + ph)
        y += 0.16 * np.sin(2 * np.pi * 2 * f * t + ph * 1.7)
        y += 0.05 * np.sin(2 * np.pi * 3 * f * t + ph * 0.6)
    lfo = 0.78 + 0.22 * np.sin(2 * np.pi * rng.uniform(0.04, 0.09) * t + rng.uniform(0, 6.28))
    y *= e * lfo / 3.0
    return np.stack([y * np.cos(pan * np.pi / 2), y * np.sin(pan * np.pi / 2)], 1)


# three slow chords, long overlaps
VOIC = [[38, 45, 54, 57, 61, 64], [35, 47, 54, 57, 62, 66], [31, 43, 50, 59, 62, 66, 69], [33, 45, 52, 57, 61, 64], [38, 45, 50, 57, 61, 64, 69]]
chords = []
t0_ = 0.0
i_ = 0
while t0_ < DUR:
    chords.append((t0_, min(DUR + 1, t0_ + 17.0), VOIC[i_ % len(VOIC)]))
    t0_ += 13.0; i_ += 1
pad = np.zeros((N, 2))
for t0, t1, notes in chords:
    e = env(t0, t1, 5.0, 6.0)
    for i, n in enumerate(notes):
        g = 1.0 if n < 50 else 0.55 if n < 60 else 0.33
        pad += g * voice(midi(n), e, 0.5 + 0.34 * np.sin(i * 2.1))

# gentle low-pass so nothing is bright
sos = butter(2, 1500, "low", fs=SR, output="sos")
pad = sosfilt(sos, pad, axis=0)


def comb(x, d, g):
    """y[n] = x[n] + g*y[n-d], done a block of d samples at a time."""
    y = x.copy()
    for s in range(d, len(y), d):
        e = min(s + d, len(y))
        y[s:e] += g * y[s - d: s - d + (e - s)]
    return y


def allpass(x, d, g):
    """y[n] = -g*x[n] + x[n-d] + g*y[n-d]"""
    y = -g * x
    y[d:] += x[:-d]
    for s in range(d, len(y), d):
        e = min(s + d, len(y))
        y[s:e] += g * y[s - d: s - d + (e - s)]
    return y


def reverb(x):
    out = np.zeros_like(x)
    for ch in range(2):
        acc = np.zeros(N)
        for d, g in ((1687, .805), (1601, .827), (2053, .783), (2251, .764), (2617, .75), (2903, .73)):
            d = int(d * SR / 29761 * 2.6) + ch * 37
            acc += comb(x[:, ch], d, g)
        for d, g in ((347, .7), (113, .7), (37, .7)):
            d = int(d * SR / 29761 * 2.2) + ch * 11
            acc = allpass(acc, d, g)
        out[:, ch] = acc
    return out / 6


wet = reverb(pad)
wet = sosfilt(butter(2, 1100, "low", fs=SR, output="sos"), wet, axis=0)
pad = 0.55 * pad + 0.9 * wet
pad *= (np.clip(t / 2.5, 0, 1) * np.clip((DUR - t) / 4.0, 0, 1))[:, None]
pad /= np.abs(pad).max()

# narration
vo, sr = sf.read("/home/claude/sleep/audio/vo4.wav")
vo = resample_poly(vo, SR, sr)
v = np.zeros(N); v[: len(vo)] = vo[:N]
# a touch of room on the voice so it sits in the pad
vw = reverb(np.stack([v, v], 1))
vo2 = np.stack([v, v], 1) + 0.10 * sosfilt(butter(2, 2500, "low", fs=SR, output="sos"), vw, axis=0)
vo2 /= np.abs(vo2).max()


def rms(x):
    return np.sqrt(np.mean(x ** 2))


act = np.abs(v) > 0.02
vr = rms(vo2[act])
pad *= vr * 10 ** (-16 / 20) / rms(pad[int(6 * SR): int(180 * SR)])
mix = 0.8 * vo2 + pad
mix /= max(1.0, np.abs(mix).max() / 0.95)
sf.write("/home/claude/sleep/audio/mix4.wav", mix.astype(np.float32), SR)
sf.write("/home/claude/sleep/audio/pad4.wav", pad.astype(np.float32), SR)
print("voice rms", 20 * np.log10(vr), "pad rms", 20 * np.log10(rms(pad[int(6 * SR): int(180 * SR)])), "peak", np.abs(mix).max())

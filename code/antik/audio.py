"""The Antikythera Mechanism score (fifth palette): steel-tongue-drum phrases in G Mixolydian over a reedy harmonium
drone (G2/D3, slow bellows swell), soft clockwork ticks (escapement, 120 per minute) under the opening and each chapter card. Sub hits on title and cards. Ducked ~27 LU under voice, -14 LUFS."""
import json, numpy as np, scipy.io.wavfile as w, scipy.signal as ss
import pyloudnorm as pyln
SR = 48000
TL = json.load(open("timeline.json")); DUR = TL["dur"]; N = int(DUR * SR); t = np.arange(N) / SR
rng = np.random.default_rng(53)
def hz(m): return 440.0 * 2 ** ((m - 69) / 12)
def reverb(x, wet=0.42, secs=3.8):
    n = int(secs * SR); tt = np.arange(n) / SR
    ir = np.random.default_rng(17).normal(size=n) * np.exp(-tt / (secs / 6.9))
    b, a = ss.butter(1, 5200 / (SR / 2)); ir = ss.lfilter(b, a, ir); ir[: int(0.015 * SR)] = 0; ir /= np.sqrt(np.sum(ir ** 2))
    y = ss.fftconvolve(x, ir)[: len(x)]; y *= np.sqrt(np.mean(x ** 2) / (np.mean(y ** 2) + 1e-12))
    return x * (1 - wet) + y * wet
# harmonium drone: reedy pulse waves on G2/D3/G3, low-passed, slow bellows swell
dr = np.zeros(N)
for m, g in ((43, 1.0), (50, 0.7), (55, 0.45), (59, 0.2)):
    for det in (-0.04, 0.05):
        ph = rng.random(); dr += g * (2 * (((t * hz(m + det) + ph) % 1.0) < 0.38) - 0.76)
b, a = ss.butter(2, 900 / (SR / 2)); dr = ss.lfilter(b, a, dr) * (0.72 + 0.28 * np.sin(2 * np.pi * t / 9.5)) * (1 + 0.04 * np.sin(2 * np.pi * 5.5 * t))
# steel tongue drum phrases, G Mixolydian
SC = [67, 69, 71, 72, 74, 76, 77, 79]
def tongue(f, dur=3.5):
    tt = np.arange(int(dur * SR)) / SR
    x = np.sin(2 * np.pi * f * tt) * np.exp(-tt / 1.1) + 0.35 * np.sin(2 * np.pi * 2 * f * tt) * np.exp(-tt / 0.35) + 0.12 * np.sin(2 * np.pi * 3.01 * f * tt) * np.exp(-tt / 0.15)
    return x * (1 - np.exp(-tt / 0.002))
bl = np.zeros(N); tn = 2.0; cache = {}
while tn < DUR - 4:
    for k in range(int(rng.integers(3, 7))):
        m = SC[int(rng.integers(0, len(SC)))]
        if m not in cache: cache[m] = tongue(hz(m))
        x = cache[m]; i0 = int(tn * SR); i1 = min(N, i0 + len(x)); bl[i0:i1] += x[: i1 - i0] * (0.45 + 0.4 * rng.random())
        tn += float(rng.choice([0.375, 0.75, 0.75, 1.125]))
    tn += float(rng.choice([4.0, 6.0, 9.0]))
# escapement ticks
S = {s["sid"]: s for s in TL["shots"]}
cards = [c for c in ("a01", "b01", "c01", "d01", "e01", "f01", "g01", "k01") if c in S]
win = [(0.5, 45.0)] + [(S[c]["s0"], S[c]["s0"] + 7) for c in cards]
tk = np.zeros(N); click = np.random.default_rng(3).normal(size=int(0.012 * SR)) * np.exp(-np.arange(int(0.012 * SR)) / (0.002 * SR))
b, a = ss.butter(2, [1800 / (SR / 2), 6000 / (SR / 2)], "band"); click = ss.lfilter(b, a, click)
for st, en in win:
    tb = st; k = 0
    while tb < min(en, DUR - 1):
        i0 = int(tb * SR); tk[i0:i0 + len(click)] += click * (1.0 if k % 2 == 0 else 0.6); tb += 0.5; k += 1
def rms(x): return np.sqrt(np.mean(x ** 2) + 1e-12)
music = dr / rms(dr) * 0.06 + bl / rms(bl) * 0.035 + tk / rms(tk) * 0.012
music = reverb(music)
b, a = ss.butter(2, 40 / (SR / 2), "high"); music = ss.lfilter(b, a, music)
imp = np.zeros(N)
for h in [S["h09"]["v0"] - 0.1] + [S[c]["s0"] + 1.0 for c in cards]:
    i0 = int(h * SR); tt = np.arange(int(3 * SR)) / SR; f = 54 * np.exp(-tt / 0.5) + 31
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / 1.0); i1 = min(N, i0 + len(x)); imp[i0:i1] += x[: i1 - i0]
imp = reverb(imp, 0.25)
sr, v = w.read("vo/voice.wav"); v = v.astype(np.float64) / 32768
if sr != SR: v = ss.resample_poly(v, SR, sr)
v = np.pad(v, (0, max(0, N - len(v))))[:N]
env = ss.lfilter([1 - 0.9995], [1, -0.9995], np.abs(v)); music *= 1 - 0.55 * np.clip(env / (np.percentile(env, 90) + 1e-9), 0, 1)
meter = pyln.Meter(SR); lv = meter.integrated_loudness(v)
music *= 10 ** (((lv - 27) - meter.integrated_loudness(music)) / 20)
imp *= 10 ** (((lv - 20) - meter.integrated_loudness(imp + 1e-9 * rng.normal(size=N))) / 20) * 0.5
mix = v + music + imp; fo = int(3.0 * SR); mix[-fo:] *= np.linspace(1, 0, fo)
mix *= 10 ** ((-14 - meter.integrated_loudness(mix)) / 20)
if np.max(np.abs(mix)) > 0.89: mix = np.tanh(mix / 0.89) * 0.89
print("voice", round(lv, 1), "music rel", round(meter.integrated_loudness(music) - lv, 1), "mix", round(meter.integrated_loudness(mix), 1))
w.write("mix.wav", SR, (np.clip(mix, -1, 1) * 32767).astype(np.int16))

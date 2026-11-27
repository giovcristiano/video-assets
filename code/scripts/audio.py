"""The Writing No One Can Read score (seventh palette): soft FM electric-piano chords in F Lydian (slow, open voicings),
a faint paper-rustle texture, and a low warm synth-bass pulse (80 bpm) under the opening and each date card.
Sub hits on title and cards. Ducked ~27 LU under voice, -14 LUFS."""
import json, numpy as np, scipy.io.wavfile as w, scipy.signal as ss
import pyloudnorm as pyln
SR = 48000
TL = json.load(open("timeline.json")); DUR = TL["dur"]; N = int(DUR * SR); t = np.arange(N) / SR
rng = np.random.default_rng(89)
def hz(m): return 440.0 * 2 ** ((m - 69) / 12)
def reverb(x, wet=0.4, secs=3.4):
    n = int(secs * SR); tt = np.arange(n) / SR
    ir = np.random.default_rng(29).normal(size=n) * np.exp(-tt / (secs / 6.9))
    b, a = ss.butter(1, 4500 / (SR / 2)); ir = ss.lfilter(b, a, ir); ir[: int(0.012 * SR)] = 0; ir /= np.sqrt(np.sum(ir ** 2))
    y = ss.fftconvolve(x, ir)[: len(x)]; y *= np.sqrt(np.mean(x ** 2) / (np.mean(y ** 2) + 1e-12))
    return x * (1 - wet) + y * wet
def ep(f, dur=5.0):
    tt = np.arange(int(dur * SR)) / SR; mi = 1.6 * np.exp(-tt / 0.6)
    return np.sin(2 * np.pi * f * tt + mi * np.sin(2 * np.pi * f * tt)) * np.exp(-tt / 1.6) * (1 - np.exp(-tt / 0.004))
CH = [(53, 60, 64, 67, 71), (55, 62, 67, 71, 74), (50, 57, 62, 65, 69), (52, 59, 64, 67, 71)]
pn = np.zeros(N); tn = 1.5; k = 0; cache = {}
while tn < DUR - 5:
    for j, m in enumerate(CH[k % 4]):
        if rng.random() < 0.2: continue
        if m not in cache: cache[m] = ep(hz(m))
        x = cache[m]; i0 = int((tn + 0.09 * j) * SR); i1 = min(N, i0 + len(x)); pn[i0:i1] += x[: i1 - i0] * (0.5 + 0.3 * rng.random())
    k += 1; tn += float(rng.choice([4.5, 6.0, 7.5]))
rs = rng.normal(size=N); b, a = ss.butter(2, [2500 / (SR / 2), 9000 / (SR / 2)], "band"); rs = ss.lfilter(b, a, rs)
rs *= np.clip(np.convolve(rng.random(N // 4800 + 1) ** 6, np.ones(3) / 3, "same"), 0, 1).repeat(4800)[:N]
S = {s["sid"]: s for s in TL["shots"]}
cards = [c for c in ("a01", "b01", "c01", "d01", "e01", "f01", "g01", "k01") if c in S]
win = [(0.5, 35.0)] + [(S[c]["s0"] - 0.5, S[c]["s0"] + 6) for c in cards]
bs = np.zeros(N); beat = 60 / 80
for st, en in win:
    tb = max(0, st); kk = 0
    while tb < min(en, DUR - 1):
        m = 29 if (kk // 4) % 2 == 0 else 31; tt = np.arange(int(0.6 * SR)) / SR
        x = np.tanh(1.5 * np.sin(2 * np.pi * hz(m) * tt)) * np.exp(-tt / 0.25) * (1 - np.exp(-tt / 0.01))
        i0 = int(tb * SR); i1 = min(N, i0 + len(x)); bs[i0:i1] += x[: i1 - i0]; tb += beat; kk += 1
b, a = ss.butter(2, 300 / (SR / 2)); bs = ss.lfilter(b, a, bs)
def rms(x): return np.sqrt(np.mean(x ** 2) + 1e-12)
music = pn / rms(pn) * 0.06 + rs / rms(rs) * 0.006 + bs / rms(bs) * 0.022
music = reverb(music)
b, a = ss.butter(2, 40 / (SR / 2), "high"); music = ss.lfilter(b, a, music)
imp = np.zeros(N)
for h in [S["h06"]["v0"] - 0.1] + [S[c]["s0"] + 0.6 for c in cards]:
    i0 = int(h * SR); tt = np.arange(int(3 * SR)) / SR; f = 52 * np.exp(-tt / 0.5) + 31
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

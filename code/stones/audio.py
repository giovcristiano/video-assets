"""Stone Monuments score (sixth palette): wordless low choir pad (formant-filtered 'ah' voices) in C Aeolian, breathy
wooden flute phrases (sine + filtered breath), deep tom/timpani swells under the opening and every number card.
Sub hits on title and cards. Ducked ~27 LU under voice, -14 LUFS."""
import json, numpy as np, scipy.io.wavfile as w, scipy.signal as ss
import pyloudnorm as pyln
SR = 48000
TL = json.load(open("timeline.json")); DUR = TL["dur"]; N = int(DUR * SR); t = np.arange(N) / SR
rng = np.random.default_rng(71)
def hz(m): return 440.0 * 2 ** ((m - 69) / 12)
def reverb(x, wet=0.45, secs=4.5):
    n = int(secs * SR); tt = np.arange(n) / SR
    ir = np.random.default_rng(23).normal(size=n) * np.exp(-tt / (secs / 6.9))
    b, a = ss.butter(1, 3800 / (SR / 2)); ir = ss.lfilter(b, a, ir); ir[: int(0.02 * SR)] = 0; ir /= np.sqrt(np.sum(ir ** 2))
    y = ss.fftconvolve(x, ir)[: len(x)]; y *= np.sqrt(np.mean(x ** 2) / (np.mean(y ** 2) + 1e-12))
    return x * (1 - wet) + y * wet
# choir: chords change every ~12 s (Cm, Ab, Eb, Bb), pulse-wave voices through 'ah' formants
CH = [(48, 55, 60, 63), (44, 51, 56, 60), (51, 55, 58, 63), (46, 53, 58, 62)]
seg = 12.0; src = np.zeros(N)
for k in range(int(DUR / seg) + 1):
    i0 = int(k * seg * SR); i1 = min(N, int((k + 1) * seg * SR) + int(2 * SR))
    if i0 >= N: break
    tt = np.arange(i1 - i0) / SR; env = np.minimum(1, tt / 2.0) * np.minimum(1, (tt[-1] - tt) / 2.0 + 1e-3)
    for m in CH[k % 4]:
        for det in (-0.08, 0.0, 0.09):
            f = hz(m + det) * (1 + 0.004 * np.sin(2 * np.pi * 5.1 * tt + rng.random() * 6))
            src[i0:i1] += env * (2 * ((np.cumsum(f) / SR) % 1.0 < 0.3) - 0.6)
ch = np.zeros(N)
for fc, bw, g in ((700, 110, 1.0), (1150, 140, 0.55), (2600, 220, 0.18)):
    b, a = ss.butter(2, [(fc - bw) / (SR / 2), (fc + bw) / (SR / 2)], "band"); ch += g * ss.lfilter(b, a, src)
b, a = ss.butter(2, 260 / (SR / 2), "low"); ch += 0.5 * ss.lfilter(b, a, src)
# flute phrases
SC = [72, 74, 75, 77, 79, 80, 82, 84]
fl = np.zeros(N); tn = 6.0
while tn < DUR - 6:
    for j in range(int(rng.integers(3, 6))):
        m = SC[int(rng.integers(0, len(SC)))]; d = float(rng.choice([0.8, 1.2, 1.6, 2.4]))
        tt = np.arange(int(d * SR)) / SR; env = np.minimum(1, tt / 0.12) * np.exp(-np.maximum(0, tt - d * 0.6) / 0.25)
        f = hz(m) * (1 + 0.006 * np.sin(2 * np.pi * 4.8 * tt) * np.minimum(1, tt / 0.5))
        x = np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.15 * np.sin(4 * np.pi * np.cumsum(f) / SR)
        br = rng.normal(size=len(tt)); b, a = ss.butter(2, [hz(m) * 0.8 / (SR / 2), min(0.99, hz(m) * 3 / (SR / 2))], "band"); x += 0.25 * ss.lfilter(b, a, br)
        i0 = int(tn * SR); i1 = min(N, i0 + len(x)); fl[i0:i1] += (x * env)[: i1 - i0]; tn += d
    tn += float(rng.choice([7.0, 10.0, 14.0]))
# toms: opening + number cards
S = {s["sid"]: s for s in TL["shots"]}
cards = [c for c in ("a01", "b01", "c01", "d01", "e01", "f01", "g01", "k01", "m01", "n01") if c in S]
win = [(0.5, 30.0)] + [(S[c]["s0"] - 1.0, S[c]["s0"] + 5) for c in cards]
dr = np.zeros(N); beat = 60 / 66
for st, en in win:
    tb = max(0, st); k = 0
    while tb < min(en, DUR - 1):
        tt = np.arange(int(1.2 * SR)) / SR; f = 70 * np.exp(-tt / 0.08) + 52
        x = (1.0 if k % 4 == 0 else 0.5) * np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / 0.35)
        i0 = int(tb * SR); i1 = min(N, i0 + len(x)); dr[i0:i1] += x[: i1 - i0]; tb += beat * (2 if k % 4 == 3 else 1); k += 1
def rms(x): return np.sqrt(np.mean(x ** 2) + 1e-12)
music = ch / rms(ch) * 0.06 + fl / rms(fl) * 0.03 + dr / rms(dr) * 0.025
music = reverb(music)
b, a = ss.butter(2, 38 / (SR / 2), "high"); music = ss.lfilter(b, a, music)
imp = np.zeros(N)
for h in [S["h06"]["v0"] - 0.1] + [S[c]["s0"] + 0.4 for c in cards]:
    i0 = int(h * SR); tt = np.arange(int(3 * SR)) / SR; f = 50 * np.exp(-tt / 0.5) + 30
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

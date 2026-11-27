"""Tunguska score (eighth palette): low brass-like swells in D minor (saw stacks through a low-pass that opens with each\nswell), a distant sub rumble, and a faint high metallic shimmer. Sub hits on title and chapter cards. Ducked ~27 LU under voice, -14 LUFS."""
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
# low brass swells: saw stacks with envelope-following low-pass (horn-like), D minor, 10 s chords
CH = [(38, 45, 50, 53), (34, 41, 46, 50), (36, 43, 48, 52), (33, 40, 45, 49)]
br = np.zeros(N); seg = 10.0
for k in range(int(DUR / seg) + 1):
    i0 = int(k * seg * SR); L = int((seg + 3) * SR); i1 = min(N, i0 + L)
    if i0 >= N: break
    tt = np.arange(i1 - i0) / SR; env = np.minimum(1, tt / 3.0) * np.clip((seg + 3 - tt) / 3.0, 0, 1)
    x = np.zeros_like(tt)
    for m in CH[k % 4]:
        for det in (-0.07, 0.06):
            x += 2 * ((tt * hz(m + det) + rng.random()) % 1.0) - 1
    y = np.zeros_like(x); c = 0.0
    for j0 in range(0, len(x), 4800):  # cutoff follows the swell
        fc = 180 + 900 * env[j0] ** 2; bb, aa = ss.butter(1, fc / (SR / 2)); y[j0:j0 + 4800] = ss.lfilter(bb, aa, x[j0:j0 + 4800])
    br[i0:i1] += y * env
# distant rumble
ru = rng.normal(size=N); bb, aa = ss.butter(2, 70 / (SR / 2)); ru = ss.lfilter(bb, aa, ru) * (0.6 + 0.4 * np.sin(2 * np.pi * t / 23))
# metallic shimmer: high band noise with slow random swells
sh = rng.normal(size=N); bb, aa = ss.butter(2, [5000 / (SR / 2), 9000 / (SR / 2)], "band"); sh = ss.lfilter(bb, aa, sh)
sw = np.interp(t, np.arange(0, DUR + 8, 8.0), rng.random(int(DUR / 8) + 2) ** 3); sh *= sw
S = {s["sid"]: s for s in TL["shots"]}
cards = [c for c in ("a01", "b01", "c01", "d01", "e01", "f01", "g01") if c in S]
def rms(x): return np.sqrt(np.mean(x ** 2) + 1e-12)
music = br / rms(br) * 0.06 + ru / rms(ru) * 0.03 + sh / rms(sh) * 0.006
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

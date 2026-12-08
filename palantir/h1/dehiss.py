#!/usr/bin/env python3
"""Take the broadband hiss out of the first downloads (22 Nov, after Gio heard "static, especially at the start").
The narration chunks k01/k02 (VINCENT_k01_k02.wav, the sample) and the beds rs_cold / rs_ch1 (the sample's music WAV)
carry a flat hiss floor from about 2.5 kHz to 20 kHz, 20+ dB above everything downloaded later (k03-k19, rs_A-rs_J).
How: the hiss spectrum is measured from the files themselves (10th percentile of power per frequency over the non-silent
frames, above 6 kHz where the voice / music rarely is; held flat below), and a Wiener gain with a decision-directed
SNR estimate takes it down by up to 22 dB, while anything well above it (the voice, its "s" sounds, the music) passes.
(A first try with noisereduce's spectral gate also dulled the "s" sounds by about 4 dB: not used.)
Lengths and sample positions do not change, so no cue, line or scene moves.

  python3 h1/dehiss.py lines k01 k02          line WAVs of those chunks, in place; originals kept in tts/ev/vincent/lines_raw/
  python3 h1/dehiss.py music rs_cold rs_ch1    music/<name>.mp3 rewritten (320k); originals kept in music/raw/
Always works from the kept originals, so running it twice gives the same result."""
import sys, os, json, shutil, subprocess
import numpy as np, soundfile as sf, librosa
from scipy.signal import stft, istft

R = '/home/claude/palantir'
NFFT, HOP = 2048, 512

def profile(x, sr):
    """noise power per STFT bin: low percentile over active frames above 6 kHz, flat below"""
    f, t, Z = stft(x, sr, nperseg=NFFT, noverlap=NFFT - HOP); P = np.abs(Z) ** 2
    act = 10 * np.log10(P.sum(0) + 1e-20) > -90 + 10 * np.log10(NFFT)       # skip digital silence
    N = np.percentile(P[:, act], 20, axis=1) / -np.log(.8) * 1.4   # 20th percentile of an exponential power is 0.223 x its mean; 1.4 = a little over-subtraction
    hi = f >= 6000; ref = np.median(N[(f >= 6000) & (f < 8000)])
    N = np.where(hi, N, ref)
    return f, N

def noise_clip(N, sr, seconds=12, seed=7):
    rng = np.random.default_rng(seed); frames = int(seconds * sr / HOP)
    ph = np.exp(2j * np.pi * rng.random((len(N), frames)))
    _, y = istft(np.sqrt(N)[:, None] * ph * np.sqrt(NFFT / 2) * 0.82, sr, nperseg=NFFT, noverlap=NFFT - HOP)   # 0.82: Hann-window power
    return y.astype(np.float32)

NOISE = None
def clean(y, sr, clip=None, gmin_db=-22., alpha=.98):
    """Wiener gain with a decision-directed a-priori SNR (Ephraim-Malah style): bins far above the hiss (the voice, its
    's' sounds, the music) keep gain ~1; bins at the hiss level go down to gmin; the recursive estimate avoids warble"""
    f, t, X = stft(y, sr, nperseg=NFFT, noverlap=NFFT - HOP); P = np.abs(X) ** 2
    N = NOISE[:, None] * (NFFT * .375)                     # periodogram scale of the profile (Hann window)
    gam = P / N; G = np.ones_like(P); gmin = 10 ** (gmin_db / 20); prev = np.zeros(P.shape[0])
    for k in range(P.shape[1]):
        xi = alpha * prev + (1 - alpha) * np.maximum(gam[:, k] - 1, 0)
        g = np.maximum(xi / (1 + xi), gmin); G[:, k] = g; prev = g ** 2 * gam[:, k]
    _, out = istft(G * X, sr, nperseg=NFFT, noverlap=NFFT - HOP)
    out = out[:len(y)]
    return np.pad(out, (0, len(y) - len(out))).astype(np.float32)

def hf_floor(x, sr):
    f, t, Z = stft(x, sr, nperseg=1024, noverlap=512); P = np.abs(Z) ** 2
    tot = 10 * np.log10(P.sum(0) * 2 / 1024 + 1e-20); act = tot > tot.max() - 60; b = (f >= 4000) & (f <= 16000)
    return float(np.percentile(10 * np.log10(P[b][:, act].sum(0) * 2 / 1024 + 1e-20), 10))

mode, names = sys.argv[1], sys.argv[2:]
if mode == 'lines':
    ch = json.load(open(f'{R}/tts/ev/vincent/chunks.json')); ch = ch if isinstance(ch, list) else ch.get('chunks', [])
    ids = [l for c in ch if c.get('id', c.get('name')) in names for l in c.get('lines', c.get('ids', []))]
    L, RAW = f'{R}/tts/ev/vincent/lines', f'{R}/tts/ev/vincent/lines_raw'; os.makedirs(RAW, exist_ok=True)
    for i in ids:
        if not os.path.exists(f'{RAW}/{i}.wav'): shutil.copy2(f'{L}/{i}.wav', f'{RAW}/{i}.wav')
    data = {i: sf.read(f'{RAW}/{i}.wav', always_2d=True) for i in ids}
    sr = data[ids[0]][1]; allx = np.concatenate([d[0].mean(1) for d in data.values()])
    f, N = profile(allx, sr); NOISE = N / (NFFT * .375); clip = None
    before, after = [], []
    for i in ids:
        x, r = data[i]; info = sf.info(f'{RAW}/{i}.wav'); assert r == sr
        y = np.stack([clean(x[:, c].astype(np.float32), sr, clip) for c in range(x.shape[1])], 1)[:len(x)]
        sf.write(f'{L}/{i}.wav', y, sr, subtype=info.subtype)
        before.append(hf_floor(x.mean(1), sr)); after.append(hf_floor(y.mean(1), sr))
    print(f'{len(ids)} lines of {names}: hiss floor (4-16 kHz, quietest 10%) {np.median(before):.1f} -> {np.median(after):.1f} dB')
elif mode == 'music':
    M, RAW = f'{R}/music', f'{R}/music/raw'; os.makedirs(RAW, exist_ok=True)
    for n in names:
        if not os.path.exists(f'{RAW}/{n}.mp3'): shutil.copy2(f'{M}/{n}.mp3', f'{RAW}/{n}.mp3')
        y, sr = librosa.load(f'{RAW}/{n}.mp3', sr=48000, mono=False)
        y = y if y.ndim == 2 else y[None]
        f, N = profile(y.mean(0), sr); NOISE = N / (NFFT * .375); clip = None
        out = np.stack([clean(y[c].astype(np.float32), sr, clip) for c in range(y.shape[0])], 0)[:, :y.shape[1]]
        tmp = f'{M}/_{n}.wav'; sf.write(tmp, out.T, sr, subtype='PCM_24')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', tmp, '-c:a', 'libmp3lame', '-b:a', '320k', f'{M}/{n}.mp3'], check=True); os.remove(tmp)
        print(f'{n}: hiss floor (4-16 kHz, quietest 10%) {hf_floor(y.mean(0), sr):.1f} -> {hf_floor(out.mean(0), sr):.1f} dB')

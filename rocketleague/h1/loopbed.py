"""Make a 3 minute bed from a 45 s ElevenLabs Music take: filtered (high-pass 70 Hz, bass shelf -5 dB, treble shelf +2.5 dB), then looped on a whole
number of bars (tempo measured from the take) with 1 s equal-power crossfades.   python3 h1/loopbed.py <name> [bpm]"""
import sys, subprocess, numpy as np, soundfile as sf, os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); n = sys.argv[1]; tmp = f'/tmp/rl_{n}.wav'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{R}/music/raw/{n}_raw.mp3', '-af', 'highpass=f=70,bass=g=-5:f=110,treble=g=2.5:f=6000', '-ar', '48000', '-ac', '2', tmp], check=True)
y, sr = sf.read(tmp); m = y.mean(1)
if len(sys.argv) > 2: bpm = float(sys.argv[2])
else:
    import librosa
    bpm = float(np.atleast_1d(librosa.beat.beat_track(y=librosa.resample(m, orig_sr=sr, target_sr=22050), sr=22050)[0])[0])
bar = 4 * 60 / bpm; start = 2.0; nb = int((len(y) / sr - start - 4.0) / bar); P = nb * bar; X = 1.0
# refine the period by correlating the envelope around the seam
a = int(start * sr); seg = y[a:a + int((P + X) * sr)]; L = int(P * sr); xf = int(X * sr); out = np.zeros((int(200 * sr), 2)); pos = 0; k = 0
fi = np.sin(np.linspace(0, np.pi / 2, xf))[:, None]; fo = np.cos(np.linspace(0, np.pi / 2, xf))[:, None]
while pos + len(seg) < len(out):
    s = seg.copy(); s[-xf:] *= fo
    if k: s[:xf] *= fi
    out[pos:pos + len(s)] += s; pos += L; k += 1
out = out[:pos]; sf.write(tmp, out, sr); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', tmp, '-b:a', '192k', f'{R}/music/{n}.mp3'], check=True)
print(n, 'bpm', round(bpm, 1), 'bars', nb, 'period', round(P, 2), 'length', round(pos / sr, 1))

import sys, numpy as np, librosa, matplotlib
matplotlib.use('Agg'); import matplotlib.pyplot as plt
v, t0, t1 = sys.argv[1], float(sys.argv[2]), float(sys.argv[3])
wav = f'{v}/audio22.wav' if v in ('coke','uber') else f'{v}/audio.wav'
import os
if not os.path.exists(wav): wav = f'{v}/audio.wav'
y, sr = librosa.load(wav, sr=22050, mono=True, offset=t0, duration=t1-t0)
S = librosa.feature.melspectrogram(y=y, sr=sr, n_fft=2048, hop_length=256, n_mels=160, fmin=30, fmax=9000)
D = librosa.power_to_db(S, ref=np.max)
cuts = [float(x) for x in open(f'{v}/cuts.txt')] if os.path.exists(f'{v}/cuts.txt') else []
fig, ax = plt.subplots(2, 1, figsize=(19, 7.2), gridspec_kw={'height_ratios': [4, 1]}, sharex=True)
librosa.display.specshow(D, sr=sr, hop_length=256, x_axis='time', y_axis='mel', fmin=30, fmax=9000, ax=ax[0], cmap='magma', vmin=-70, vmax=0)
for c in cuts:
    if t0 <= c <= t1: ax[0].axvline(c - t0, color='cyan', lw=.8, alpha=.9)
rms = librosa.feature.rms(y=y, frame_length=2048, hop_length=256)[0]; tt = np.arange(len(rms)) * 256 / sr
ax[1].plot(tt, 20*np.log10(rms+1e-6), color='k', lw=.8); ax[1].set_ylim(-60, 0); ax[1].grid(alpha=.3)
ax[0].set_xticks(np.arange(0, t1-t0+.01, 1)); ax[0].set_xticklabels([f'{int(t0+i)}' for i in np.arange(0, t1-t0+.01, 1)], fontsize=7)
ax[0].set_title(f'{v} {t0}-{t1}s  (cyan = picture cut)'); ax[0].set_xlabel('')
plt.tight_layout(); plt.savefig(f'spec/{v}_{int(t0)}_{int(t1)}.jpg', dpi=100); print('ok')

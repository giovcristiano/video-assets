"""Loudness shape of a music track, to place beds and swells without hearing them:  python3 h1/swell.py <track> [...]
Prints the level every 10 s and the five biggest rises (where a swell arrives)."""
import sys, numpy as np, librosa
M = '/home/claude/video-assets/assets/music/'
for n in sys.argv[1:]:
    y, sr = librosa.load(M + n + '.mp3', sr=22050, mono=True); w = sr; r = np.array([np.sqrt(np.mean(y[i:i + w] ** 2) + 1e-12) for i in range(0, len(y) - w, w)]); d = 20 * np.log10(r)
    s = np.convolve(d, np.ones(3) / 3, 'same'); rise = s[4:] - s[:-4]; top = np.argsort(rise)[::-1]; picks = []
    for i in top:
        if all(abs(i - j) > 12 for j in picks): picks.append(int(i))
        if len(picks) == 5: break
    print(n, f'{len(y) / sr:.0f}s', '| every 10 s:', ' '.join(f'{d[i:i + 10].mean():.0f}' for i in range(0, len(d), 10)))
    print('   biggest rises (s -> dB before/after):', ', '.join(f'{i + 2}s {s[i]:.0f}->{s[i + 4]:.0f}' for i in picks))

"""Line and word timing for a new narrator without a transcript: the old narrator's line files (whose word times are known) are warped onto the new
take (dynamic time warping on speech features), line boundaries are then snapped to the new take's real pauses."""
import numpy as np, librosa, warnings
warnings.filterwarnings('ignore')
SR = 16000
def feat(y, hop):
    m = librosa.feature.mfcc(y=y.astype(np.float32), sr=SR, n_mfcc=20, hop_length=int(hop * SR), n_fft=512, n_mels=40, fmin=60, fmax=7000)[1:]
    m = (m - m.mean(1, keepdims=True)) / (m.std(1, keepdims=True) + 1e-6); d = librosa.feature.delta(m, width=5); return np.vstack([m, d])
def warp(ref, tgt, hop=.02):
    """returns a function mapping a time in `ref` to the matching time in `tgt` (both 16 kHz mono)"""
    X, Y = feat(ref, hop), feat(tgt, hop); D, wp = librosa.sequence.dtw(X=X, Y=Y, metric='cosine', step_sizes_sigma=np.array([[1, 1], [1, 2], [2, 1], [1, 3], [3, 1]]), global_constraints=False); wp = wp[::-1]
    r, t = wp[:, 0] * hop, wp[:, 1] * hop; cost = float(D[-1, -1] / len(wp))
    def f(x, side='first'):
        i = np.searchsorted(r, x, 'left' if side == 'first' else 'right'); i = min(max(i, 0), len(t) - 1); return float(t[i])
    return f, cost
def silences(a, sr, thr_db=-34, min_len=.15):
    w = int(.02 * sr); e = np.sqrt(np.array([np.mean(a[i:i + w] ** 2) for i in range(0, len(a) - w, w // 2)]) + 1e-12); ref = np.percentile(e, 95); m = e < ref * 10 ** (thr_db / 20); out = []; i = 0
    while i < len(m):
        if m[i]:
            j = i
            while j < len(m) and m[j]: j += 1
            if (j - i) * (w / 2) / sr >= min_len: out.append([i * (w / 2) / sr, j * (w / 2) / sr])
            i = j
        else: i += 1
    return out

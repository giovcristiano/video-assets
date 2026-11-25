"""Compare how films are mixed, measured from the finished file: overall loudness, how loud the bed is in the narrator's
pauses against the speech around them, and how much of the bed a phone speaker can play."""
import sys, subprocess, numpy as np
sys.path.insert(0, '/home/claude/eco/engine')
import nt_remix as R
from scipy import signal
SR = 48000

def load(p, t0=0, dur=None):
    cmd = ['ffmpeg', '-v', 'error', '-ss', str(t0)] + (['-t', str(dur)] if dur else []) + ['-i', p, '-map', '0:a:0', '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-']
    r = subprocess.run(cmd, capture_output=True, check=True)
    return np.frombuffer(r.stdout, np.float32).reshape(-1, 2)

def kw_energy(x, pre=()):
    filt = list(pre) + R.KW
    e = np.zeros(len(x))
    for c in range(2):
        y = x[:, c].astype(np.float64)
        for b, a in filt:
            y = signal.lfilter(b, a, y)
        e += y * y
    return e

def report(name, p):
    x = load(p)
    I = R.lufs(x)
    hop = SR // 20                                  # 50 ms
    e = kw_energy(x); n = len(e) // hop
    st = e[:n * hop].reshape(n, hop).mean(1)
    m = -0.691 + 10 * np.log10(np.convolve(st, np.ones(8) / 8, 'same') + 1e-12)     # 400 ms momentary
    f = -0.691 + 10 * np.log10(np.convolve(st, np.ones(3) / 3, 'same') + 1e-12)     # 150 ms fast
    speech = np.percentile(m, 75)
    # pauses: at least 0.4 s where the fast level stays 12 dB under the speech level
    low = f < speech - 12
    gaps, i = [], 0
    while i < n:
        if low[i]:
            j = i
            while j < n and low[j]: j += 1
            if j - i >= 8: gaps.append((i + 2, j - 2))
            i = j
        else: i += 1
    g_ix = np.concatenate([np.arange(a, b) for a, b in gaps]) if gaps else np.array([], int)
    gap_lvl = -0.691 + 10 * np.log10(st[g_ix].mean()) if len(g_ix) else float('nan')
    gap_med = np.median(-0.691 + 10 * np.log10(st[g_ix] + 1e-12)) if len(g_ix) else float('nan')
    # short pauses only (0.4 to 1.5 s): the bed as it sits between sentences
    sg = [g for g in gaps if (g[1] - g[0]) <= 26]
    s_ix = np.concatenate([np.arange(a, b) for a, b in sg]) if sg else np.array([], int)
    short_lvl = -0.691 + 10 * np.log10(st[s_ix].mean()) if len(s_ix) else float('nan')
    # phone share: energy of the pause audio above 300 Hz, over all of it
    hp = R.biquad('hp', 300, q=0.7)
    ix = np.repeat(g_ix, hop) if len(g_ix) else np.array([], int)
    ix = ix[ix < len(x)] if len(ix) else ix
    seg = x[np.sort(np.unique((g_ix[:, None] * hop + np.arange(0, hop, 8)).ravel()))] if len(g_ix) else x[:0]
    ph = (np.mean(signal.lfilter(*hp, seg.mean(1)) ** 2) / (np.mean(seg.mean(1) ** 2) + 1e-15)) if len(seg) else float('nan')
    silent = (m < -60).mean()
    print(f'{name}: {len(x)/SR/60:.1f} min | integrated {I:.1f} LUFS | speech (75th pct, 400 ms) {speech:.1f} | pauses {len(gaps)} '
          f'({len(g_ix)*0.05/(len(x)/SR)*100:.1f}% of time): bed {gap_lvl:.1f} LUFS (median {gap_med:.1f}) = {gap_lvl-speech:+.1f} vs speech; '
          f'short pauses {short_lvl - speech:+.1f} | bed energy above 300 Hz {ph*100:.0f}% | near-silent {silent*100:.1f}%')

for name, p in zip(sys.argv[1::2], sys.argv[2::2]):
    report(name, p)

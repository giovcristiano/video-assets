"""What the bed sounds like where the narrator pauses: share of its energy by band, and its level above 300 Hz (what a
laptop or phone speaker plays) against the speech around it. Per film, and per 2-minute stretch."""
import sys, numpy as np
sys.path.insert(0, '/home/claude/refcheck'); sys.path.insert(0, '/home/claude/eco/engine')
from measure import load, kw_energy, SR
import nt_remix as R
from scipy import signal

def pauses(x):
    hop = SR // 20
    e = kw_energy(x); n = len(e) // hop
    st = e[:n * hop].reshape(n, hop).mean(1)
    m = -0.691 + 10 * np.log10(np.convolve(st, np.ones(8) / 8, 'same') + 1e-12)
    f = -0.691 + 10 * np.log10(np.convolve(st, np.ones(3) / 3, 'same') + 1e-12)
    speech = np.percentile(m, 75)
    low = f < speech - 12
    gaps, i = [], 0
    while i < n:
        if low[i]:
            j = i
            while j < n and low[j]: j += 1
            if j - i >= 8: gaps.append(((i + 2) * hop, (j - 2) * hop))
            i = j
        else: i += 1
    return gaps, speech

def run(name, p):
    x = load(p)
    gaps, speech = pauses(x)
    mono = x.mean(1).astype(np.float64)
    hp = R.biquad('hp', 300, q=0.7)
    hpx = signal.lfilter(*hp, mono)
    # speech level above 300 Hz (whole film, K-weighted after the high-pass) vs pause level above 300 Hz
    bands = np.zeros(4); edges = [0, 150, 300, 2000, 24000]
    for a, b in gaps:
        seg = mono[a:b]
        F = np.abs(np.fft.rfft(seg * np.hanning(len(seg)))) ** 2
        fr = np.fft.rfftfreq(len(seg), 1 / SR)
        bands += [F[(fr >= edges[k]) & (fr < edges[k + 1])].sum() for k in range(4)]
    bands /= bands.sum()
    gi = np.zeros(len(mono), bool)
    for a, b in gaps: gi[a:b] = True
    L_sp_hp = R.lufs(hpx, ~gi)
    L_gap_hp = R.lufs(hpx, gi)
    print(f'{name}: bed in pauses by band  <150 Hz {bands[0]*100:.0f}%  150-300 {bands[1]*100:.0f}%  300-2k {bands[2]*100:.0f}%  >2k {bands[3]*100:.0f}% | '
          f'above 300 Hz the pause bed is {L_gap_hp - L_sp_hp:+.1f} LU against the speech')
    # per 2-minute stretch: pause level above 300 Hz vs speech above 300 Hz
    row = []
    for t0 in range(0, len(mono), 120 * SR):
        sl = slice(t0, min(t0 + 120 * SR, len(mono)))
        g = gi[sl]
        if g.sum() < SR * 3: row.append('  .  '); continue
        row.append(f'{R.lufs(hpx[sl], g) - R.lufs(hpx[sl], ~g):+5.1f}')
    print('   per 2 min (above 300 Hz, pause bed vs speech):', ' '.join(row))

for name, p in zip(sys.argv[1::2], sys.argv[2::2]):
    run(name, p)

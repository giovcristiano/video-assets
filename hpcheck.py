"""Headphone check (Claude can't hear, so measure what makes a mix unpleasant in headphones).
  python3 hpcheck.py file.wav|mp4 [start] [seconds]
Reads:  corr  = how alike the two ears are, per band (1 = identical, 0 = unrelated, negative = out of phase).
               Bass below 150 Hz must be ~1.0: unrelated bass in the two ears feels like pressure on one side.
        ILD   = level difference between ears in 50 ms steps. Music should stay within about 1.5 dB; jumps mean notes hop from ear to ear.
        grit  = energy that is not on any note's harmonic series is not measured here; use band-limited oscillators and no tanh on the mix instead."""
import sys, subprocess
import numpy as np
from scipy.signal import butter, sosfiltfilt
SR = 44100


def load(path, start=0, dur=60):
    if path.endswith('.npy'): x = np.load(path)[int(start * SR):int((start + dur) * SR)]
    else: x = np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-ss', str(start), '-t', str(dur), '-i', path, '-vn', '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).reshape(-1, 2)
    return x.astype(np.float64)


def report(x, name=''):
    db = lambda v: 10 * np.log10(v + 1e-20); L, R = x[:, 0], x[:, 1]; out = []
    for lo, hi in ((30, 150), (150, 800), (800, 3000), (3000, 12000)):
        sos = butter(4, [lo, hi], 'band', fs=SR, output='sos'); l, r = sosfiltfilt(sos, L), sosfiltfilt(sos, R); c = (l * r).mean() / np.sqrt((l ** 2).mean() * (r ** 2).mean() + 1e-20)
        m, s = (l + r) / 2, (l - r) / 2; out.append(f'{lo}-{hi}Hz corr {c:+.2f} side/mid {db((s ** 2).mean()) - db((m ** 2).mean()):+.0f}dB')
    k = int(.05 * SR); nfr = len(x) // k; fl = (x[:nfr * k, 0].reshape(nfr, k) ** 2).mean(1); fr = (x[:nfr * k, 1].reshape(nfr, k) ** 2).mean(1); ok = (fl + fr) > 0.05 * (fl + fr).mean(); ild = (db(fl) - db(fr))[ok]
    rms = np.sqrt((x ** 2).mean())
    print(f'{name:28s} rms {20 * np.log10(rms):5.1f} dB  peak {np.abs(x).max():.2f}  DC {x.mean():+.4f}\n   ' + '\n   '.join(out) + f'\n   ILD between ears: std {ild.std():.2f} dB, 95% within {np.percentile(np.abs(ild), 95):.2f} dB, worst {np.abs(ild).max():.1f} dB')


if __name__ == '__main__':
    p = sys.argv[1]; report(load(p, float(sys.argv[2]) if len(sys.argv) > 2 else 0, float(sys.argv[3]) if len(sys.argv) > 3 else 60), p.split('/')[-1][:28])

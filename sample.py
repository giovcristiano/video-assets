"""Short audio samples of a video's real mix (music + rain or fire + the chef typing + the chime), for Gio to judge on headphones
BEFORE any full rebuild.   python3 sample.py burger pizza dinner   -> samples/earnd-sound-<key>.mp3 (75 s each)"""
import sys, os, subprocess
import numpy as np
import hourly as HH, hour, amb2, music as M, music_long as ML, earnd_music as EM
from simple import SR, v7

SEC = 75


def clip(key):
    N = SEC * SR; mm = np.zeros((N, 2), np.float32)
    if key == 'dinner':
        import courses3h as C3
        d = C3.Dinner(); dlg = d.dlg[0]; ts = d.tim[0][0]; song = EM.PALETTES['felt'](0); bed = amb2.rain(N, 21, 'window', .016)
    else:
        h = HH.Hour(key); dlg = h.dlg[0]; ts = h.TS; x = h.x; mus = x.get('music'); song = EM.PALETTES[mus[0]](mus[1]) if mus else ML.song((x.get('vid', 0) * 5) % HH.NSONGS) * .62; bed = h.ambience(N)
    e = min(N, len(song)); mm[:e] += np.asarray(song[:e], np.float32)
    lines, times, t_in, t_out = dlg; a, b = int((t_in - .5) * SR), int((t_out + .5) * SR); env = np.full(b - a, .6, np.float32); r = int(.5 * SR); env[:r] = np.linspace(1, .6, r); env[-r:] = np.linspace(.6, 1, r); mm[a:b] *= env[:, None]
    mm += bed * HH.AMB_GAIN
    t0 = times[0][0] - .5; loc = [[q - t0 for q in tt] for tt in times]; hour.add(mm, t0, v7.typing_bus(int((times[-1][-1] - t0 + 3) * SR), lines, loc).astype(np.float32)); hour.add(mm, ts, v7.start_chime(int(2 * SR), 0.0))
    fi = int(1.5 * SR); mm[:fi] *= np.linspace(0, 1, fi, dtype=np.float32)[:, None]; fo = int(3 * SR); mm[-fo:] *= np.linspace(1, 0, fo, dtype=np.float32)[:, None]
    os.makedirs('samples', exist_ok=True); wav = f'samples/{key}.wav'; hour.write_wav(wav, mm); out = f'samples/earnd-sound-{key}.mp3'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', wav, '-c:a', 'libmp3lame', '-b:a', '256k', out], check=True); return wav, out


if __name__ == '__main__':
    import hpcheck
    for k in sys.argv[1:]:
        wav, out = clip(k); print(out, flush=True); hpcheck.report(hpcheck.load(wav, 20, 50), 'NEW ' + k)

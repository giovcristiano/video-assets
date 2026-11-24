"""Which part sounds bad? Short separate files so Gio can tell on headphones: music alone, fire alone, rain alone, and one new mix."""
import os, subprocess
import numpy as np
import hourly as HH, hour, amb2, music as M, music_long as ML, earnd_music as EM, hpcheck
SR = M.SR; SEC = 35; N = SEC * SR; os.makedirs('samples', exist_ok=True)


def save(name, x, gain=1.0):
    x = np.asarray(x, np.float32) * gain; f = int(.8 * SR); x[:f] *= np.linspace(0, 1, f, dtype=np.float32)[:, None]; x[-2 * f:] *= np.linspace(1, 0, 2 * f, dtype=np.float32)[:, None]
    hour.write_wav('samples/tmp.wav', x); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', 'samples/tmp.wav', '-c:a', 'libmp3lame', '-b:a', '256k', f'samples/{name}.mp3'], check=True); hpcheck.report(x.astype(np.float64), name)


chip = (ML.song(20) * .62)[30 * SR:30 * SR + N]; piano = EM.PALETTES['felt'](0)[20 * SR:20 * SR + N]
fire = amb2.fire(N, 16, .015, .85, .8, .3); rain = amb2.rain(N, 11, 'window', .016)
save('1-music-only-pizza-tune', chip); save('2-music-only-piano', piano)
save('3-fire-only-turned-up', fire * .6, 4.0); save('4-rain-only-turned-up', rain * .6, 4.0)
save('5-new-mix-fire-pushed-back', chip + amb2.far(amb2.fire(N, 16, .015, .85, .55, .12)) * .42)

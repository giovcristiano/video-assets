"""Cut every clip the scenes ask for (h1/cuts.json, written by build.py) from the sources in src/ into rm/public/v/<clip>.mp4:
constant 30 fps h264, yuv420p, a keyframe every 15 frames, no sound.   python h1/cut.py [jobs=24]
Full-frame clips are fitted to 1920x1080 (cropped to 16:9 when the source is not); framed clips keep their own size (never upscaled past the frame they sit in)."""
import os, sys, json, subprocess, concurrent.futures as cf
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, R + '/h1')
from footage import SRC
C = json.load(open(f'{R}/h1/cuts.json')); out = f'{R}/rm/public/v'; os.makedirs(out, exist_ok=True)
def one(kv):
    cid, c = kv; f = f'{out}/{cid}.mp4'; S = SRC[c['src']]; L = c['len']
    if os.path.exists(f):
        try:
            if float(subprocess.check_output(['ffprobe', '-v', '0', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).decode()) >= L - .05: return cid, 'kept'
        except Exception: pass
    crop = S.get('crop'); vf = (f'crop={crop},' if crop else '') + ('scale=1920:1080:force_original_aspect_ratio=increase:flags=lanczos,crop=1920:1080' if not S.get('frame') else f"scale={S.get('w', 1280)}:{S.get('h', 720)}:force_original_aspect_ratio=increase:flags=lanczos,crop={S.get('w', 1280)}:{S.get('h', 720)}") + ',fps=30,format=yuv420p'
    r = subprocess.run(['ffmpeg', '-v', 'error', '-y', '-threads', '8', '-ss', str(c['ss']), '-i', f"{R}/src/{S['file']}", '-t', str(L), '-an', '-vf', vf, '-c:v', 'libx264', '-preset', 'fast', '-crf', '16', '-g', '15', '-keyint_min', '15', '-sc_threshold', '0', '-movflags', '+faststart', f + '.tmp.mp4'], capture_output=True, text=True)
    if r.returncode: return cid, 'FAILED ' + r.stderr[-200:]
    os.replace(f + '.tmp.mp4', f); d = float(subprocess.check_output(['ffprobe', '-v', '0', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).decode())
    return cid, 'cut' + ('' if d >= L - .1 else f' SHORT {d:.2f} of {L}')
with cf.ThreadPoolExecutor(int(sys.argv[1]) if len(sys.argv) > 1 else 24) as ex:
    res = list(ex.map(one, C.items()))
bad = [r for r in res if r[1] not in ('kept', 'cut')]; print(len(res), 'clips,', sum(r[1] == 'cut' for r in res), 'cut,', len(bad), 'problems'); [print(*b) for b in bad]
for f in os.listdir(out):
    if f.endswith('.mp4') and f[:-4] not in C: os.remove(f'{out}/{f}')

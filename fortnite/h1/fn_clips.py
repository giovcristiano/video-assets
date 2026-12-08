"""Cut the footage clips on the box:  python h1/fn_clips.py   (sources in src/<key>.mp4, list in h1/clips_src.py)
Every clip becomes rm/public/a/vid/<clip>.mp4: 1920x1080 (or its own size inside a frame), constant 30 fps, h264 yuv420p, a keyframe every 15 frames, no sound.
Writes h1/clips.json: clip -> dur, source, url, licence, label, sub, mode."""
import json, os, subprocess, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, f'{R}/h1')
from clips_src import CL, SRC
os.makedirs(f'{R}/rm/public/a/vid', exist_ok=True); out = {}
for key, (src, ss, dur, label, sub, *rest) in CL.items():
    o = dict(rest[0]) if rest else {}; f = f'{R}/rm/public/a/vid/{key}.mp4'; s_ = f'{R}/src/{src}.mp4'
    if not os.path.exists(s_) or not os.path.exists(s_[:-4] + '.ok'): print('no source yet', key, src); continue
    mode = o.get('mode', 'full'); vf = 'fps=30,' + (o.get('crop') + ',' if o.get('crop') else '') + (('scale=1920:-2,pad=1920:1080:0:(oh-ih)/2:black' if o.get('pad') else 'scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080') if mode == 'full' else 'scale=1280:-2')
    if not os.path.exists(f) or o.get('redo'):
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(ss), '-i', s_, '-t', str(dur), '-vf', vf + ',format=yuv420p', '-an', '-c:v', 'libx264', '-preset', 'fast', '-crf', '18', '-g', '15', '-keyint_min', '15', '-sc_threshold', '0', '-movflags', '+faststart', f + '.tmp.mp4']); os.path.exists(f + '.tmp.mp4') and os.path.getsize(f + '.tmp.mp4') > 20000 and os.replace(f + '.tmp.mp4', f)
    if not os.path.exists(f): print('failed', key); continue
    d = float(subprocess.check_output(['ffprobe', '-v', '0', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).decode().strip())
    out[key] = dict(dur=round(d, 2), source=SRC[src][1], url='https://www.youtube.com/watch?v=' + SRC[src][0], licence=SRC[src][2], label=label, sub=sub, mode=mode, **({'pos': o['pos']} if o.get('pos') else {}))
json.dump(out, open(f'{R}/h1/clips.json', 'w'), indent=1); print(len(out), 'clips', round(sum(c['dur'] for c in out.values())), 's')

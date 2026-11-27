"""Footage for the film: cut each clip of h1/clips.json out of its downloaded source and make it seek-exact for the renderer.
  python h1/clips.py            -> rm/public/a/vid/<key>.mp4 (constant 30 fps h264, yuv420p, keyframe every 15 frames, no sound), sizes written back to h1/clips.json
  python h1/clips.py sheet      -> /dev/shm/tg/flappy/src_<n>.jpg: six frames of every downloaded source, for looking at before any clip is chosen
Sources are fetched on the Mac (h1/yt_get.sh, YouTube refuses the box) into /dev/shm/tg/flappy/ytsrc/<source>.mp4."""
import json, os, sys, subprocess
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); SRC = f'{ROOT}/ytsrc'; OUT = f'{ROOT}/rm/public/a/vid'; os.makedirs(OUT, exist_ok=True)
def probe(f): return [float(x) for x in subprocess.check_output(['ffprobe', '-v', '0', '-select_streams', 'v:0', '-show_entries', 'stream=width,height:format=duration', '-of', 'csv=p=0:s=,', f]).decode().replace('\n', ',').strip(',').split(',')[:3]]
if sys.argv[1:] == ['sheet']:
    fs = sorted(f for f in os.listdir(SRC) if f.endswith(('.mp4', '.webm', '.mkv')))
    for n in range(0, len(fs), 6):
        ins = []; flt = []
        for i, f in enumerate(fs[n:n + 6]):
            w, h, d = probe(f'{SRC}/{f}'); ins += ['-i', f'{SRC}/{f}']; flt.append(f"[{i}:v]fps=6/{max(d, 1):.2f},scale=320:320:force_original_aspect_ratio=decrease,pad=320:320:(ow-iw)/2:(oh-ih)/2,drawtext=text='{f[:-4]} {int(w)}x{int(h)}':fontcolor=white:fontsize=18:x=6:y=6:box=1:boxcolor=black@0.6,tile=6x1[r{i}]")
        k = len(fs[n:n + 6]); subprocess.run(['ffmpeg', '-v', 'error', '-y'] + ins + ['-filter_complex', ';'.join(flt) + ';' + ''.join(f'[r{i}]' for i in range(k)) + f'vstack=inputs={k}' if k > 1 else flt[0].replace('[r0]', ''), '-frames:v', '1', '-q:v', '4', f'/dev/shm/tg/flappy/src_{n // 6}.jpg']); print('sheet', n // 6, fs[n:n + 6], flush=True)
    sys.exit()
pj = f'{ROOT}/h1/clips.json'; C = json.load(open(pj))
for key, c in C['clips'].items():
    if len(sys.argv) > 1 and key not in sys.argv[1:]: continue
    src = next((f'{SRC}/{c["source"]}.{x}' for x in ('mp4', 'webm', 'mkv') if os.path.exists(f'{SRC}/{c["source"]}.{x}')), None); dst = f'{OUT}/{key}.mp4'
    if not src: print('NO SOURCE', key); continue
    vf = 'fps=30' + (f",crop={c['crop']}" if c.get('crop') else '') + (f",{c['vf']}" if c.get('vf') else '') + ",scale='min(1920,iw)':-2:flags=lanczos,scale=trunc(iw/2)*2:trunc(ih/2)*2"
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(c['ss']), '-t', str(c['t']), '-i', src, '-vf', vf, '-an', '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', '-g', '15', '-keyint_min', '15', '-sc_threshold', '0', '-movflags', '+faststart', dst], check=True)
    w, h, d = probe(dst); c['size'] = [int(w), int(h)]; c['dur'] = round(d, 2); print(key, c['size'], c['dur'], flush=True)
json.dump(C, open(pj, 'w'), indent=1, ensure_ascii=False)

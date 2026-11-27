"""Cut the film's footage clips from the fetched source videos (the list is h1/footage.py) and conform them for Remotion: 1920x1080, constant 30 fps, h264, no sound.
  python h1/clips.py [clip ids]      sources: $CR_TMP/src/<source id>.mp4      out: rm/public/a/vid/<clip>.mp4 and h1/clipbox.json
footage.CLIPS: {clip: {src, ss, d, mode: full | phone | frame, crop: [w, h, x, y] in source pixels, h: height of the sharp picture (phone, frame), cx: its centre}}
full  = fills the frame (only for wide sources of 720 lines or more).
phone = vertical footage, sharp, inside a phone body over a blurred, darkened copy of itself. frame = the same for small or odd-shaped footage, with a plain frame. Nothing is stretched."""
import json, os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); SRC = os.environ.get('CR_TMP', '/dev/shm/tg/royale') + '/src'; OUT = f'{R}/rm/public/a/vid'; os.makedirs(OUT, exist_ok=True)
sys.path.insert(0, f'{R}/h1'); import footage; C = footage.CLIPS; BOX = {}
def size(f): w, h = subprocess.check_output(['ffprobe', '-v', '0', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', f]).decode().strip().split(',')[:2]; return int(w), int(h)
def one(k):
    c = C[k]; f = [x for x in (f'{SRC}/{c["src"]}.mp4', f'{SRC}/{c["src"]}.mov') if os.path.exists(x)]
    if not f: return k, 'NO SOURCE'
    f = f[0]; w, h = size(f); cr = c.get('crop'); pre = f'crop={cr[0]}:{cr[1]}:{cr[2]}:{cr[3]},' if cr else ''; cw, ch = (cr[0], cr[1]) if cr else (w, h); mode = c.get('mode', 'full')
    if mode == 'full': vf = f'[0:v]{pre}fps=30,scale=1920:1080:force_original_aspect_ratio=increase:flags=lanczos,crop=1920:1080,setsar=1[o]'
    else:
        H = c.get('h', 940 if mode == 'phone' else min(900, ch)); W = round(H * cw / ch / 2) * 2; x = round(c.get('cx', 960) - W / 2); y = round((1080 - H) / 2); BOX[k] = {'box': [x, y, W, H], 'phone': mode == 'phone'}
        vf = (f'[0:v]{pre}fps=30,split[a][b];[a]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,boxblur=28:4,eq=brightness=-.16:saturation=.9[bg];'
              f'[b]scale={W}:{H}:flags=lanczos[fg];[bg][fg]overlay={x}:{y},setsar=1[o]')
    o = f'{OUT}/{k}.mp4'
    r = subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(c['ss']), '-t', str(c['d']), '-i', f, '-filter_complex', vf, '-map', '[o]', '-an', '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-g', '15', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', o], capture_output=True, text=True)
    return k, (r.stderr.strip()[-200:] or 'ok')
ks = sys.argv[1:] or list(C)
with ThreadPoolExecutor(16) as ex:
    for k, m in ex.map(one, ks):
        if m != 'ok': print(k, m)
old = json.load(open(f'{R}/h1/clipbox.json')) if os.path.exists(f'{R}/h1/clipbox.json') and sys.argv[1:] else {}
old.update(BOX); json.dump(old, open(f'{R}/h1/clipbox.json', 'w'))
print(len(ks), 'clips,', round(sum(C[k]['d'] for k in ks), 1), 's')

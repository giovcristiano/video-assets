"""Cut the film's footage clips from the fetched source videos.   python h1/clips.py [key ...]
h1/clips.json: {key: {id, ss, len}} plus h1/clip_sources.json: {id: {title, channel, url, date, licence}}.
Each clip: muted, constant 30 fps h264, yuv420p, a keyframe every 15 frames, at most 1920x1080 and never enlarged.  Sources: $COC_RAW/<id>.mp4 (default /dev/shm/tg/coc/raw)."""
import json, os, sys, subprocess
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); RAW = os.environ.get('COC_RAW', '/dev/shm/tg/coc/raw'); OUT = f'{ROOT}/rm/public/a/vid'; os.makedirs(OUT, exist_ok=True)
C = json.load(open(f'{ROOT}/h1/clips.json')); keys = sys.argv[1:] or list(C); procs = []
for k in keys:
    c = C[k]; o = f'{OUT}/{k}.mp4'; mark = f"{c['id']}|{c['ss']}|{c['len']}|{c.get('crop', '')}"
    if os.path.exists(o) and os.path.exists(o + '.txt') and open(o + '.txt').read() == mark: continue
    crop = c.get('crop')
    if crop == 'auto':               # black bars baked into the source: measure them, cut them off
        r = subprocess.run(['ffmpeg', '-ss', str(c['ss'] + 1), '-i', f"{RAW}/{c['id']}.mp4", '-t', '3', '-vf', 'cropdetect=24:2:0', '-f', 'null', '-'], capture_output=True, text=True).stderr
        m = [l.split('crop=')[1].split()[0] for l in r.split('\n') if 'crop=' in l]; crop = 'crop=' + m[-1] if m else None
    vf = (crop + ',' if crop else '') + "fps=30,scale='min(1920,iw)':-2:flags=lanczos,format=yuv420p"
    procs.append((k, o, mark, subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-ss', str(c['ss']), '-i', f"{RAW}/{c['id']}.mp4", '-t', str(c['len']), '-an', '-vf', vf, '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-g', '15', '-keyint_min', '15', '-sc_threshold', '0', '-movflags', '+faststart', o])))
    if len(procs) % 16 == 0: [p[3].wait() for p in procs]
bad = []
for k, o, mark, p in procs:
    if p.wait() == 0 and os.path.getsize(o) > 5000: open(o + '.txt', 'w').write(mark)
    else: bad.append(k)
info = {}
for k in C:
    o = f'{OUT}/{k}.mp4'
    if not os.path.exists(o): bad.append(k); continue
    r = subprocess.run(['ffprobe', '-v', 'error', '-count_packets', '-select_streams', 'v', '-show_entries', 'stream=width,height,r_frame_rate,nb_read_packets', '-of', 'csv=p=0', o], capture_output=True, text=True).stdout.strip().split(',')
    if len(r) < 4 or not r[3].isdigit() or int(r[3]) < 30: bad.append(k); continue
    info[k] = dict(w=int(r[0]), h=int(r[1]), fps=r[2], frames=int(r[3]))
json.dump(info, open(f'{ROOT}/h1/clip_info.json', 'w'), indent=0); print('clips', len(info), 'made', len(procs), 'bad', sorted(set(bad)))

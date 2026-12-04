"""Re-cut exactly the vetted clips of h1/clips.json from the downloaded trailers (same source, start and length), for a second machine.
python3 h1/clips_recut.py     (POGO_YT = folder of the trailers)"""
import os, json, subprocess, sys
sys.argv = sys.argv[:1]
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); DL = os.environ.get('POGO_YT', '/root/pogo/pogo_yt'); OUT = f'{ROOT}/rm/public/a/vid'; os.makedirs(OUT, exist_ok=True)
J = json.load(open(f'{ROOT}/h1/clips.json'))
for k, c in J['clips'].items():
    out = f'{OUT}/{k}.mp4'
    if os.path.exists(out): continue
    src = f"{DL}/{c['url'].split('v=')[1]}.mp4"
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(c['start']), '-t', str(c['dur']), '-i', src, '-an', '-vf', 'scale=1920:1080:flags=lanczos,fps=30,format=yuv420p', '-c:v', 'libx264', '-crf', '19', '-preset', 'fast', '-g', '15', '-movflags', '+faststart', out + '.tmp.mp4'], check=True); os.replace(out + '.tmp.mp4', out)
print('clips', len(J['clips']), 'in', OUT)

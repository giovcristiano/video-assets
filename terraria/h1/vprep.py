"""Footage prep on the box: transcode fetched trailers to constant 30 fps h264 (keyframe every 15 frames, no sound), measure them, make sheets.
python h1/vprep.py   ->  rm/public/a/vid/<id>.mp4, h1/vidmeta.json, h1/luma.json, vs/<id>.jpg (one tile every 2 s, labelled by row = 20 s)"""
import json, os, subprocess, glob, concurrent.futures as cf
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
YT = {'w7uOhFTrrq0': 'y_launch', 'i5ObeTJ7jow': 'y_teaser', 'U1HpkvoMXnw': 'y_ow', 'RCXk_ZCgxJI': 'y_owt', 'Hpq5i80Fqr4': 'y_lol1', 'cWBYtNyjLJk': 'y_lol2', 'n4HozHe2N88': 'y_con', 'x36mO4qjBDc': 'y_cont', 'HhJ3cDzCoac': 'y_vita',
      'U5RzzMKgV9Q': 'y_wiiu', 'ntLW9b25egk': 'y_eshop', 'ZB6ROhWYkMg': 'y_stadia', 'K1N_V5c06uU': 'y_sw14', '9DwRYw2g9Sc': 'y_switch', '5ybulMdPLKY': 'y_dst', 'A_kmohIc-b4': 'y_dc', 'dFcVrcCUcF0': 'y_mob'}
def tr(a):
    yid, k = a; src = f'{R}/src/yt_{yid}.mp4'; out = f'{R}/rm/public/a/vid/{k}.mp4'
    if not os.path.exists(src) or os.path.exists(out): return k
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-an', '-vf', 'fps=30', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '17', '-g', '15', '-keyint_min', '15', '-sc_threshold', '0', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out + '.tmp.mp4']); os.rename(out + '.tmp.mp4', out); return k
with cf.ThreadPoolExecutor(8) as ex: list(ex.map(tr, YT.items()))
M = {}
os.makedirs(f'{R}/vs', exist_ok=True)
for f in sorted(glob.glob(f'{R}/rm/public/a/vid/*.mp4')):
    k = os.path.basename(f)[:-4]; p = subprocess.run(['ffprobe', '-v', '0', '-select_streams', 'v', '-show_entries', 'stream=width,height:format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout.split()
    w, h = map(int, p[0].split(',')[:2]); M[k] = [w, h, round(float(p[1]), 2)]
    if not os.path.exists(f'{R}/vs/{k}.jpg'): subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f, '-vf', 'fps=1/2,scale=192:108,tile=10x30', '-frames:v', '1', '-q:v', '6', f'{R}/vs/{k}.jpg'])
json.dump(M, open(f'{R}/h1/vidmeta.json', 'w'), indent=1); print(M)
try:
    from PIL import Image, ImageStat
    L = {os.path.basename(f)[:-4]: round(ImageStat.Stat(Image.open(f).convert('L').resize((96, 54))).mean[0], 1) for f in glob.glob(f'{R}/rm/public/a/photos/*.jpg')}
    json.dump(L, open(f'{R}/h1/luma.json', 'w'), indent=0)
except Exception as e: print('luma', e)

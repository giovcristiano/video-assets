"""Look at the cut clips: one row per clip, 8 frames from first to last, the clip's name and size on it.   python h1/clipsheet.py <out_prefix> [key ...]  -> <out_prefix>_0.jpg, _1.jpg ..."""
import json, os, sys, subprocess
from PIL import Image, ImageDraw
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); D = f'{ROOT}/rm/public/a/vid'; info = json.load(open(f'{ROOT}/h1/clip_info.json')); out = sys.argv[1]; keys = sys.argv[2:] or sorted(info)
keys = [k for k in keys if k in info]; N = 8; W = 240; rows = []
def row(k):
    n = info[k]['frames']; idx = [round(i * (n - 1) / (N - 1)) for i in range(N)]; sel = '+'.join(f'eq(n\\,{i})' for i in idx); tmp = f'/dev/shm/tg/coc/tmp/cs_{k}.jpg'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{D}/{k}.mp4', '-vf', f"select='{sel}',scale={W}:134:force_original_aspect_ratio=decrease:force_divisible_by=2,pad={W}:136:(ow-iw)/2:(oh-ih)/2,tile={N}x1", '-vsync', '0', '-frames:v', '1', '-q:v', '4', tmp], stderr=subprocess.DEVNULL)
    return tmp
from concurrent.futures import ThreadPoolExecutor
with ThreadPoolExecutor(16) as ex: tmps = list(ex.map(row, keys))
per = 14
for p in range(0, len(keys), per):
    S = Image.new('RGB', (N * W, per * 136)); d = ImageDraw.Draw(S)
    for j, (k, t) in enumerate(zip(keys[p:p + per], tmps[p:p + per])):
        if os.path.exists(t): S.paste(Image.open(t), (0, j * 136))
        d.rectangle((0, j * 136, 330, j * 136 + 13), fill=(0, 0, 0)); d.text((3, j * 136 + 1), f"{k}  {info[k]['w']}x{info[k]['h']}  {info[k]['frames'] / 30:.1f}s", fill=(255, 255, 0))
    S.save(f'{out}_{p // per}.jpg', quality=72)
print('sheets', (len(keys) + per - 1) // per)

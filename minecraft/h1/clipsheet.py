"""Contact sheet of the cut clips (one frame from the middle of each), for checking:  python3 h1/clipsheet.py <out.jpg>"""
import json, os, sys, subprocess
from PIL import Image, ImageDraw
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); C = json.load(open(f'{ROOT}/h1/clips.json'))['clips']; W, H, cols = 256, 144, 10
ks = sorted(C); sh = Image.new('RGB', (W * cols, (H + 12) * ((len(ks) + cols - 1) // cols)), 'black'); d = ImageDraw.Draw(sh)
for i, k in enumerate(ks):
    t = f'/tmp/cs_{k}.jpg'; subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(C[k]['dur'] / 2), '-i', f'{ROOT}/rm/public/a/vid/{k}.mp4', '-frames:v', '1', '-vf', f'scale={W}:{H}', t])
    if os.path.exists(t): sh.paste(Image.open(t), ((i % cols) * W, (i // cols) * (H + 12))); os.remove(t)
    d.text(((i % cols) * W + 2, (i // cols) * (H + 12) + H), k, fill='white')
sh.save(sys.argv[1], quality=80); print(len(ks), 'clips')

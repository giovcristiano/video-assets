"""Turn the official logo files Gio sent into clean, transparent, 4x-size logos (no redrawing: the shapes are his
files' pixels, upscaled as masks with the edges re-sharpened, so they stay crisp at 4K)."""
import numpy as np, cv2
from PIL import Image
ATT = '/mnt/user-data/attachments/1085c603-a156-5917-ab70-5d90b6535478/'
OUT = '/home/claude/thumbs3d/work/logos/'
import os; os.makedirs(OUT, exist_ok=True)

def crisp(mask, k=4, gain=2.6):
    """mask 0..1 float -> upscaled k times, edges re-sharpened"""
    h, w = mask.shape
    up = cv2.resize(mask, (w * k, h * k), interpolation=cv2.INTER_CUBIC)
    up = cv2.GaussianBlur(up, (0, 0), k * 0.35)
    up = np.clip((up - 0.5) * gain + 0.5, 0, 1)
    return up

def rgba(mask, color):
    h, w = mask.shape; c = np.zeros((h, w, 4), np.uint8)
    c[..., 0], c[..., 1], c[..., 2] = color; c[..., 3] = (mask * 255).astype(np.uint8); return c

def save(arr, name):
    im = Image.fromarray(arr); bb = im.split()[3].point(lambda v: 255 if v > 8 else 0).getbbox(); im.crop(bb).save(OUT + name); print(name, im.crop(bb).size)

# --- Nvidia: green eye + black wordmark on white
nv = cv2.cvtColor(cv2.imread(ATT + '6139830c-image.jpg'), cv2.COLOR_BGR2RGB).astype(np.float32) / 255
r, g, b = nv[..., 0], nv[..., 1], nv[..., 2]
green = np.clip((g - r) * 2.2, 0, 1) * (g > 0.35)                 # the eye: strongly green pixels
dark = np.clip((0.72 - (r + g + b) / 3) / 0.62, 0, 1) * (green < 0.2)   # the wordmark: dark pixels
eye = crisp(green); word = crisp(dark)
H, W = eye.shape
save(rgba(eye, (118, 185, 0)), 'nv_eye.png')
save(rgba(word, (255, 255, 255)), 'nv_word_white.png')
lock = rgba(np.maximum(eye, word), (255, 255, 255)); lock[..., :3][eye > 0.02] = (118, 185, 0)
save(lock, 'nv_lockup_dark.png')     # green eye + white wordmark, for dark backgrounds

# --- SpaceX: white wordmark on black
sx = cv2.cvtColor(cv2.imread(ATT + '064d51d8-image.jpg'), cv2.COLOR_BGR2GRAY).astype(np.float32) / 255
m = np.clip((sx - 0.18) / 0.6, 0, 1)
save(rgba(crisp(m, 5, 2.8), (255, 255, 255)), 'sx_word_white.png')

# --- Claude: cream starburst on a clay rounded square
cl = np.asarray(Image.open(ATT + '04fa8f8c-image.webp').convert('RGBA')).astype(np.float32) / 255
cr, cg, cb, ca = cl[..., 0], cl[..., 1], cl[..., 2], cl[..., 3]
star = np.clip(((cr + cg + cb) / 3 - 0.62) / 0.25, 0, 1) * (ca > 0.5)
square = ca
clay = tuple(int(v) for v in (np.median(cl[..., :3][(ca > 0.9) & (star < 0.1)], axis=0) * 255))
print('clay colour', clay, '#%02x%02x%02x' % clay)
cream = tuple(int(v) for v in (np.median(cl[..., :3][star > 0.95], axis=0) * 255)); print('cream', cream, '#%02x%02x%02x' % cream)
save(rgba(crisp(star, 4, 2.4), cream), 'claude_star_cream.png')
icon = np.zeros((512 * 4, 512 * 4, 4), np.uint8)
sq = crisp(square, 4, 2.4); st = crisp(star, 4, 2.4)
icon[..., 0] = (clay[0] * (1 - st) + cream[0] * st); icon[..., 1] = (clay[1] * (1 - st) + cream[1] * st); icon[..., 2] = (clay[2] * (1 - st) + cream[2] * st)
icon[..., 3] = (sq * 255).astype(np.uint8)
save(icon, 'claude_icon.png')

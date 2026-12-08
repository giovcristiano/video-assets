"""The 'Magnates' photo treatment for a real portrait cut-out: upscale, detail and local contrast (an HDR / clarity
look), richer colour, crisp sharpening. Tonal and detail adjustments only: features, expression and eye colour are
never changed.   python3 hdr.py in.png out.png [scale] [strength]"""
import sys, numpy as np, cv2
from PIL import Image

def hdr(src, dst, scale=1.6, strength=1.0, warm=1.0):
    im = Image.open(src).convert('RGBA')
    if scale != 1: im = im.resize((round(im.width * scale), round(im.height * scale)), Image.LANCZOS)
    a = np.asarray(im)[..., 3]
    bgr = cv2.cvtColor(np.asarray(im)[..., :3], cv2.COLOR_RGB2BGR)
    # 1. edge-preserving detail boost (the painted-HDR look)
    det = cv2.detailEnhance(bgr, sigma_s=8, sigma_r=0.12)
    x = cv2.addWeighted(bgr, 1 - 0.75 * strength, det, 0.75 * strength, 0)
    # 2. local contrast on lightness
    lab = cv2.cvtColor(x, cv2.COLOR_BGR2LAB); L, A, B = cv2.split(lab)
    L = cv2.createCLAHE(clipLimit=1.6 + 1.2 * strength, tileGridSize=(8, 8)).apply(L)
    # warm the skin a touch, cool nothing
    A = cv2.add(A, int(2 * warm)); B = cv2.add(B, int(5 * warm))
    x = cv2.cvtColor(cv2.merge([L, A, B]), cv2.COLOR_LAB2BGR)
    # 3. vibrance
    hsv = cv2.cvtColor(x, cv2.COLOR_BGR2HSV).astype(np.float32)
    s = hsv[..., 1]; hsv[..., 1] = np.clip(s + (255 - s) * 0.18 * strength + s * 0.12 * strength, 0, 255)
    x = cv2.cvtColor(hsv.astype(np.uint8), cv2.COLOR_HSV2BGR)
    # 4. contrast curve + crisp sharpening
    xf = x.astype(np.float32) / 255.0
    xf = np.clip((xf - 0.5) * (1 + 0.18 * strength) + 0.5 + 0.01, 0, 1)
    blur = cv2.GaussianBlur(xf, (0, 0), 1.4)
    xf = np.clip(xf + (xf - blur) * 0.9 * strength, 0, 1)
    out = cv2.cvtColor((xf * 255).astype(np.uint8), cv2.COLOR_BGR2RGB)
    Image.fromarray(np.dstack([out, a])).save(dst)
    return dst

if __name__ == '__main__':
    hdr(sys.argv[1], sys.argv[2], float(sys.argv[3]) if len(sys.argv) > 3 else 1.6, float(sys.argv[4]) if len(sys.argv) > 4 else 1.0)

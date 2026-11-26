"""Sleep Sci-Fi thumbnails: a painted pixel still (kept crisp, x2 nearest) + big pixel title.
python3 thumbs.py <still name in ai/> "<LINE 1>" "<LINE 2>" <out.jpg> [small line]"""
import sys
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont

FONT = "/home/claude/sleep/fonts/press-start-2p-latin-400-normal.ttf"
LOGO = "/home/claude/sleep/brand/logos2/Sleep Sci-Fi logo 28.png"
INK, CREAM, BLUE = (14, 8, 32), (255, 233, 196), (191, 230, 255)


def mascot(scale=3):
    """The planet from logo 28 (its 40x40 pixel grid, background removed), as RGBA."""
    logo = np.asarray(Image.open(LOGO).convert("RGB"))
    g = logo[12::25, 12::25][:40, :40]
    keep = np.ones(g.shape[:2], bool)
    for h in ("#1a0f33", "#24154a", "#311b61", "#ffffff", "#bfe6ff", "#ffe9a8"):
        c = np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)])
        keep &= ~np.all(np.abs(g.astype(int) - c) <= 6, -1)
    rgba = np.dstack([g, keep.astype(np.uint8) * 255])
    return Image.fromarray(rgba).resize((40 * scale, 40 * scale), Image.NEAREST)


def outlined(d, xy, text, font, fill, w=8, shadow=8):
    x, y = xy
    d.text((x + shadow, y + shadow), text, font=font, fill=INK)
    for dx in range(-w, w + 1, 2):
        for dy in range(-w, w + 1, 2):
            if dx * dx + dy * dy <= w * w:
                d.text((x + dx, y + dy), text, font=font, fill=INK)
    d.text((x, y), text, font=font, fill=fill)


def make(still, l1, l2, out, small=None, size=72):
    im = cv2.imread(f"/home/claude/sleep/px/ai/{still}.png")[..., ::-1]
    im = cv2.resize(cv2.resize(im, (640, 360), interpolation=cv2.INTER_AREA), (1280, 720), interpolation=cv2.INTER_NEAREST)
    im = np.clip(im.astype(np.float32) * 1.12 + 6, 0, 255).astype(np.uint8)
    # soften the left side so the words sit on calm dark sky
    x = np.linspace(0, 1, 1280)[None, :, None]
    im = (im * (0.62 + 0.38 * np.clip((x - 0.05) / 0.5, 0, 1))).astype(np.uint8)
    pil = Image.fromarray(im).convert("RGBA")
    d = ImageDraw.Draw(pil)
    f = ImageFont.truetype(FONT, size)
    outlined(d, (60, 250), l1, f, CREAM)
    outlined(d, (60, 250 + size + 28), l2, f, CREAM)
    if small:
        outlined(d, (64, 250 + 2 * size + 70), small, ImageFont.truetype(FONT, 28), BLUE, 5, 5)
    m = mascot(3)
    pil.alpha_composite(m, (48, 40))
    outlined(d, (180, 92), "SLEEP SCI-FI", ImageFont.truetype(FONT, 24), BLUE, 4, 4)
    pil.convert("RGB").save(out, quality=92)


if __name__ == "__main__":
    make(sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4], sys.argv[5] if len(sys.argv) > 5 else None)

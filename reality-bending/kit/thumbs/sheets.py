# sheets.py : one small check sheet per video (10 tiles at 384x216, the size they are seen on a phone)
from PIL import Image, ImageDraw
for v in ('bend', 'mw', 'hl', 'sim', 'time'):
    sh = Image.new('RGB', (5 * 384, 2 * 236), (20, 20, 20)); d = ImageDraw.Draw(sh)
    for k in range(10):
        im = Image.open(f'/home/claude/thumbs/ap_{v}_{k + 1}.png').convert('RGB').resize((384, 216), Image.LANCZOS); x, y = (k % 5) * 384, (k // 5) * 236; sh.paste(im, (x, y)); d.text((x + 6, y + 220), str(k + 1), fill=(255, 220, 120))
    sh.save(f'/home/claude/thumbs/sheet_{v}.jpg', quality=90)
print('sheets ok')

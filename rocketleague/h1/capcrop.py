"""crop the viewport screenshots taken by h1/cap.js to the measured region (2x) -> rm/public/a/shots/<name>.png"""
import json, sys
from PIL import Image
SC = '/home/claude/amongus/h1/vp'
log = json.load(open('/home/claude/amongus/h1/caps.json'))
for n in (sys.argv[1:] or log):
    b = log[n]['box']; im = Image.open(f'{SC}/vp_{n}.png').convert('RGB'); W, H = im.size
    box = (max(0, int(b['x'] * 2)), max(0, int(b['y'] * 2)), min(W, int((b['x'] + b['w']) * 2)), min(H, int((b['y'] + b['h']) * 2)))
    im.crop(box).save(f'/home/claude/amongus/rm/public/a/shots/{n}.png'); print(n, box, im.crop(box).size)

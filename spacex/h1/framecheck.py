"""Frames from a rendered part, one late frame per scene (up to 16), in one image:  python3 h1/framecheck.py <n> ...  -> rm/out/fc_<n>.jpg
Also prints the part's length against its timeline."""
import sys, json, os, subprocess
from PIL import Image, ImageDraw
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
for n in sys.argv[1:]:
    TL = json.load(open(f'{R}/rm/src/sx_p{n}.json')); F = f'{R}/rm/out/sxf/Part{n}.mp4'; sc = [s for s in TL['scenes'] if s['name'] != 'black']
    if len(sc) > 16: st = len(sc) / 16; sc = [sc[int(i * st)] for i in range(16)]
    S = Image.new('RGB', (1920, 270 * -(-len(sc) // 4)), (30, 30, 30)); d = ImageDraw.Draw(S)
    for i, s in enumerate(sc):
        t = s['start'] + max(.3, min(s['dur'] - .3, s['dur'] * .9)); o = f'{R}/rm/out/_fc.jpg'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{t:.2f}', '-i', F, '-frames:v', '1', '-vf', 'scale=480:-1', o], check=True); S.paste(Image.open(o), ((i % 4) * 480, (i // 4) * 270)); d.text(((i % 4) * 480 + 5, (i // 4) * 270 + 3), s['name'], fill=(255, 255, 0))
    S.save(f'{R}/rm/out/fc_{n}.jpg', quality=85); dur = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', F])); tl = TL['scenes'][-1]['start'] + TL['scenes'][-1]['dur']
    nb = subprocess.check_output(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=nb_frames', '-of', 'csv=p=0', F]).decode().strip()
    print(f'Part{n}: file {dur:.2f} s, {nb} frames, timeline {tl:.2f} s, diff {dur - tl:+.2f} s -> rm/out/fc_{n}.jpg')

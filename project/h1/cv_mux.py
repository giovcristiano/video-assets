"""Voice audition, step 3: put each narrator's mix on its retimed picture, with a small label saying which voice it is, then join all of them.
python3 h1/cv_mux.py [voices…]   ->  rm/out/cv/Voice_NN_<name>.mp4 and rm/out/cv/All_voices_first_minute.mp4"""
import json, os, subprocess, sys, re
from PIL import Image, ImageDraw, ImageFont
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); O = f'{ROOT}/rm/out/cv'
T = json.load(open(f'{ROOT}/tts/ev/takes.json')); V = T['voices']; ORDER = T['order']
F = '/usr/share/fonts/opentype/inter/Inter-'
def label(vid, n):
    """a small pill in the top-left corner: VOICE 3 / 10 · name · what it is"""
    a, b = f'VOICE {n} / 10', V[vid]['label']; fa, fb = ImageFont.truetype(F + 'SemiBold.otf', 19), ImageFont.truetype(F + 'Medium.otf', 21)
    im = Image.new('RGBA', (1280, 720), (0, 0, 0, 0)); d = ImageDraw.Draw(im); wa, wb = d.textlength(a, font=fa), d.textlength(b, font=fb); x, y, h, pad, gap = 24, 22, 40, 16, 14
    d.rounded_rectangle([x, y, x + pad + wa + gap + 1 + gap + wb + pad, y + h], radius=20, fill=(12, 12, 11, 205), outline=(255, 255, 255, 34))
    d.text((x + pad, y + h / 2), a, font=fa, fill=(217, 119, 87, 255), anchor='lm'); lx = x + pad + wa + gap; d.line([lx, y + 11, lx, y + h - 11], fill=(255, 255, 255, 70), width=1)
    d.text((lx + 1 + gap, y + h / 2), b, font=fb, fill=(244, 242, 234, 255), anchor='lm'); p = f'{O}/label_{vid}.png'; im.save(p); return p
def run(*a): subprocess.run(['ffmpeg', '-v', 'error', '-y', *a], check=True)
outs = []
for vid in (sys.argv[1:] or ORDER):
    n = V[vid]['n']; pic = V[vid].get('same_as', vid); chunks = sorted(f for f in os.listdir(f'{O}/{pic}') if re.fullmatch(r'c\d+\.mp4', f)); lst = f'{O}/{vid}.txt'
    open(lst, 'w').write(''.join(f"file '{O}/{pic}/{c}'\n" for c in chunks)); wav = f'{ROOT}/h1/out/cv/{vid}.wav'
    r = subprocess.run(['ffmpeg', '-hide_banner', '-i', wav, '-af', 'loudnorm=I=-16:TP=-1:LRA=20:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
    I = float(json.loads(r[r.rindex('{'):r.rindex('}') + 1])['input_i']); G = round(-15.5 - I, 2)
    name = re.sub(r'[^A-Za-z0-9]+', '_', V[vid]['name']).strip('_'); out = f'{O}/Voice_{n.zfill(3 if n[-1].isalpha() else 2)}_{name}.mp4'
    run('-f', 'concat', '-safe', '0', '-i', lst, '-i', label(vid, n), '-i', wav, '-filter_complex', '[0:v][1:v]overlay=0:0,format=yuv420p[v]', '-map', '[v]', '-map', '2:a',
        '-af', f'volume={G}dB,alimiter=limit=0.89:attack=3:release=60:level=disabled', '-c:v', 'libx264', '-crf', '21', '-preset', 'medium', '-r', '30', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000',
        '-shortest', '-movflags', '+faststart', out + '.tmp.mp4'); os.replace(out + '.tmp.mp4', out); outs.append(out)
    d = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', out], capture_output=True, text=True).stdout.strip()
    print(f'{os.path.basename(out)}: mix {I} LUFS, gain {G} dB, {float(d):.1f} s, {os.path.getsize(out) / 1e6:.1f} MB')
if not sys.argv[1:]:
    lst = f'{O}/all.txt'; open(lst, 'w').write(''.join(f"file '{o}'\n" for o in outs)); out = f'{O}/All_voices_first_minute.mp4'
    run('-f', 'concat', '-safe', '0', '-i', lst, '-c', 'copy', '-movflags', '+faststart', out + '.tmp.mp4'); os.replace(out + '.tmp.mp4', out); print('joined', round(os.path.getsize(out) / 1e6, 1), 'MB')

"""earnd three-course dinner, full length: 3 x (50 min work + 10 min break), one table, the plate changes each hour."""
import sys, os, math, subprocess, time
import numpy as np
from PIL import Image, ImageDraw
import hourly as HH            # importing this swaps the effects for their seamless-loop versions
import simple as S
from simple import W, H, NW, NH, NEAR, INK, ACC, SR, clamp, ease_out, ease_io, fade, text_sprite, blit, v3, v7, hour
import courses as C
import amb2, course_long as CL

P = HH.P; FX = HH.FX_FPS; WORK, BRK = 50 * 60, 10 * 60
if os.environ.get('EARND_TEST'): WORK, BRK = 40, 48
KINDS = ['starter', 'main', 'dessert']
up = lambda x: P * math.ceil(x / P)


class Dinner:
    def __init__(s):
        s.base = [S.load(c['img']) for c in C.COURSES]; s.fxgl = [C.scene_fx(c['steam']) for c in C.COURSES]; s.bust = S.BUST; s.dlg = []; s.tim = []; s.cuts = []; s.chimes = []; s.bells = []; s.segs = []; seed = [10]

        def say(lines, t_in, hold=2.2):
            seed[0] += 1; times = v7.schedule(lines, t0=t_in + 1.0, seed=seed[0], cps=14.5, gap=.75); out = times[-1][-1] + hold; s.dlg.append((lines, times, t_in, out)); return out
        intro = [['Three hours, friend. Three courses.', 'Finish the first hour, and the soup is yours.', "Starter's ready in 50 minutes."], ['One down, friend. Two to go.', "The main's ready in 50 minutes."], ['Last one, friend. Finish strong.', "Dessert's ready in 50 minutes."]]
        done = [["Starter's up. You earnd it.", 'Take ten. The main is next.'], ["Main's up. Enjoy it.", 'Take ten. Dessert is last.'], ["Time's up, friend. You earnd all three.", 'Enjoy it. Stay as long as you like.', "Like and subscribe. I'll save you a seat."]]
        labels = ['STARTER IN', 'MAIN IN', 'DESSERT IN']; t_in = 3.4; seg0 = 0.0
        for k in range(3):
            o = say(intro[k], t_in); ts = float(math.ceil(o + .5)); e = ts + WORK; b = e + BRK; s.tim.append((ts, e, labels[k], True)); s.tim.append((e, b, 'BREAK' if k < 2 else 'ENJOY', False)); s.chimes.append(ts); s.bells.append(e)
            a0 = up(ts + 1.5); s.segs.append((f'p{k}a', 'py', seg0, a0, k)); s.segs.append((f'b{k}a', 'loop', a0, math.floor(e - 2), k))
            o = say(done[k], e + .6, hold=2.2 if k < 2 else 4.5); a1 = up(o + 1); s.segs.append((f'p{k}b', 'py', math.floor(e - 2), a1, k))
            if k < 2: s.segs.append((f'b{k}b', 'loop', a1, math.floor(b - 1), k)); s.cuts.append(b); seg0 = math.floor(b - 1); t_in = b + 1.5
            else: s.DUR = float(math.ceil(b)); s.FO = s.DUR - 3.0; s.segs.append((f'b{k}b', 'loop', a1, s.DUR - 4, k)); s.segs.append(('pend', 'py', s.DUR - 4, s.DUR, k))

    # -------------------------------------------------------------- picture
    def native1(s, k, t):
        im = s.base[k].copy(); fx, gl = s.fxgl[k]
        for g in gl: g.put(im, t)
        lay = Image.new('RGBA', (NW, NH), (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
        for f in fx: f.draw(d, t)
        im.alpha_composite(lay); return im

    def native(s, t):
        k = sum(1 for c in s.cuts if t >= c); im = s.native1(k, t)
        if k and t < s.cuts[k - 1] + 1.3: im = Image.blend(s.native1(k - 1, t), im, ease_io((t - s.cuts[k - 1]) / 1.3))
        return im

    def overlay(s, fr, t):
        for lines, times, t_in, t_out in s.dlg:
            if not (t_in - .1 <= t <= t_out + .7): continue
            a = fade(t, t_in, .4) * (1 - ease_io((t - t_out) / .5))
            if a <= 0: continue
            sl = (1 - ease_out((t - t_in) / .6)) + ease_io((t - t_out) / .5); bob = 6 if int(t * 1.3) % 2 else 0; blit(fr, s.bust, (56, H - s.bust.height + int(sl * (s.bust.height + 20)) + bob), 1.0)
            wd = max(text_sprite(l, 'vt', 56, INK).width for l in lines); bw, bh = wd + 120, 96 + 68 * len(lines)
            lay = Image.new('RGBA', (bw, bh + 60), (0, 0, 0, 0)); tb = text_sprite('CHEF', 'vt', 44, ACC, tracking=4); tp = v3.panel(tb.width + 56, 74); tp.alpha_composite(tb, (28, 10)); lay.alpha_composite(tp, (28, 0)); lay.alpha_composite(v3.panel(bw, bh), (0, 58)); d = ImageDraw.Draw(lay); last = -1
            for i, (line, ts) in enumerate(zip(lines, times)):
                k = v7.ntyped(ts, t)
                if k: last = i; lay.alpha_composite(text_sprite(line[:k], 'vt', 56, INK), (56, 100 + i * 68))
            if last >= 0:
                k = v7.ntyped(times[last], t)
                if k < len(lines[last]) or int(t * 3) % 2 == 0: w2 = text_sprite(lines[last][:k], 'vt', 56, INK).width; d.rectangle([60 + w2, 112 + last * 68, 78 + w2, 152 + last * 68], fill=INK + (220,))
            blit(fr, lay, (44, 36 + (1 - ease_out((t - t_in) / .5)) * 16), a)

    def frame(s, t):
        tf = math.floor(t * FX + 1e-6) / FX; im = s.native(tf)
        if t < 3.7: im = v3.blur_intro(im, t)
        fr = im.resize((W, H), NEAR).convert('RGBA'); s.overlay(fr, t)
        if t < 3.7: v7.title(fr, t)
        if t > s.FO: fr = Image.blend(fr, Image.new('RGBA', (W, H), (0, 0, 0, 255)), clamp((t - s.FO) / 2.6))
        return fr

    # -------------------------------------------------------------- ffmpeg pieces
    def timer_vf(s, a, b):
        com = "fontfile=fonts/VT323.ttf:bordercolor=0x1E120E:shadowcolor=0x1E120E"; T = f'(t+{a:.3f})'; parts = []
        for ts, te, label, fadein in s.tim:
            if te + 1 < a or ts > b: continue
            last = te >= s.DUR - 1; R = f'max(0\\,ceil({te:.3f}-{T}))'; al = f"max(0\\,min(1\\,({T}-{ts:.3f})/0.6))" if fadein else '1'
            if last: al = f"max(0\\,min(1\\,({s.DUR - .4:.3f}-{T})/2.6))"
            en = f"gte({T}\\,{ts:.3f})*lt({T}\\,{te + (0 if not last else 9):.3f})"
            parts.append(f"drawtext={com}:text='{label}':fontsize=34:fontcolor=0xFFD682:borderw=2:shadowx=4:shadowy=4:x=w-58-tw:y=46:alpha='{al}':enable='{en}'")
            parts.append(f"drawtext={com}:text='%{{eif\\:floor({R}/60)\\:d\\:2}}\\:%{{eif\\:mod({R}\\,60)\\:d\\:2}}':fontsize=88:fontcolor=white:borderw=3:shadowx=6:shadowy=6:x=w-56-tw:y=80:alpha='{al}':enable='{en}'")
        return ','.join(parts) if parts else 'null'

    ENC = ['-c:v', 'libx264', '-preset', 'veryfast', '-crf', os.environ.get('EARND_CRF', '27'), '-pix_fmt', 'yuv420p', '-g', '600', '-bf', '2', '-an', '-f', 'mpegts']

    def render_py(s, nm, a, b):
        n = int(round((b - a) * 30)); p = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', '30', '-i', '-', '-vf', s.timer_vf(a, b), '-r', '30'] + s.ENC + [f'work/d_{nm}.ts'], stdin=subprocess.PIPE)
        for i in range(n): p.stdin.write(s.frame(a + i / 30).convert('RGB').tobytes())
        p.stdin.close(); p.wait()

    def render_loop(s, k):
        n = int(P * FX); p = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FX), '-i', '-', '-c:v', 'libx264', '-preset', 'ultrafast', '-qp', '0', '-pix_fmt', 'yuv420p', '-g', '15', f'work/d_loop{k}.mp4'], stdin=subprocess.PIPE)
        for i in range(n): p.stdin.write(s.native1(k, i / FX).resize((W, H), NEAR).convert('RGB').tobytes())
        p.stdin.close(); p.wait()

    def render_body(s, nm, a, b, k):
        n = int(P * FX); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'work/d_loop{k}.mp4', '-vf', f'loop=loop=-1:size={n}:start=0,setpts=N/{FX}/TB,{s.timer_vf(a, b)},fps=30', '-t', f'{b - a:.3f}'] + s.ENC + [f'work/d_{nm}.ts'], check=True)

    # -------------------------------------------------------------- audio
    def audio(s):
        N = int(s.DUR * SR); path = 'work/dinner.f32'; mm = np.memmap(path, dtype=np.float32, mode='w+', shape=(N, 2)); edges = [0] + [int(c * SR) for c in s.cuts] + [N]
        for k, kind in enumerate(KINDS): info = CL.fill(mm, kind, edges[k] + (int(1.0 * SR) if k else 0), edges[k + 1] - int(1.0 * SR)); print(kind, len(info), 'songs', flush=True)
        for lines, times, t_in, t_out in s.dlg:
            a, e = int((t_in - .5) * SR), min(N, int((t_out + .5) * SR)); env = np.full(e - a, .6, np.float32); r = int(.5 * SR); env[:r] = np.linspace(1, .6, r); env[-r:] = np.linspace(.6, 1, r); mm[a:e] *= env[:, None]
        bed = amb2.loopable(amb2.far(amb2.rain(int(183 * SR), 21, 'window', .016), 3000, .5, .9), 3.0) * HH.RAIN_GAIN; bl = len(bed)
        for c in range(0, N, bl): e = min(N, c + bl); mm[c:e] += bed[:e - c]
        for lines, times, t_in, t_out in s.dlg:
            t0 = times[0][0] - .5; loc = [[x - t0 for x in ts] for ts in times]; hour.add(mm, t0, v7.typing_bus(int((times[-1][-1] - t0 + 3) * SR), lines, loc).astype(np.float32))
        for t in s.chimes: hour.add(mm, t, v7.start_chime(int(2 * SR), 0.0))
        for t in s.bells: hour.add(mm, t, hour.bell(.4))
        fi = int(1.5 * SR); mm[:fi] *= np.linspace(0, 1, fi, dtype=np.float32)[:, None]; fo = int(4 * SR); mm[N - fo:N] *= np.linspace(1, 0, fo, dtype=np.float32)[:, None]
        hour.write_wav('work/dinner.wav', mm); del mm; os.remove(path)

    def mux(s, out):
        open('work/d_list.txt', 'w').write(''.join(f"file 'd_{nm}.ts'\n" for nm, *_ in s.segs))
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', 'work/d_list.txt', '-i', 'work/dinner.wav', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', out], check=True)


if __name__ == '__main__':
    os.makedirs('work', exist_ok=True); d = Dinner(); cmd = sys.argv[1]; t0 = time.time(); out = 'out_full/earnd-three-course-dinner.mp4' if not os.environ.get('EARND_TEST') else 'out_full/test-dinner.mp4'
    if cmd == 'info':
        print('DUR', d.DUR, 'cuts', d.cuts); [print(' ', x) for x in d.segs]; [print('  timer', x) for x in d.tim]
    elif cmd == 'loops': [d.render_loop(k) for k in range(3)]
    elif cmd == 'py': [d.render_py(nm, a, b) for nm, kind, a, b, k in d.segs if kind == 'py']
    elif cmd == 'body':
        for nm, kind, a, b, k in d.segs:
            if kind == 'loop' and (len(sys.argv) < 3 or nm in sys.argv[2:]): d.render_body(nm, a, b, k); print('body', nm, round(time.time() - t0), 's', flush=True)
    elif cmd == 'audio': d.audio()
    elif cmd == 'mux': d.mux(out); print(out)
    elif cmd == 'remux':   # new sound on an existing picture: remux <source mp4> <output mp4>
        d.audio(); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', sys.argv[2], '-i', 'work/dinner.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', sys.argv[3]], check=True); os.remove('work/dinner.wav'); print(sys.argv[3])
    print(cmd, round(time.time() - t0, 1), 's', flush=True)

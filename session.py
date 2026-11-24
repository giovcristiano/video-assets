"""earnd long sessions: N hours of (50 min work + 10 min break) on ONE painting, the chef at the start of every hour and at every break.
Used for the 3, 5 and 7 hour videos (train, campfire, library). Settings per video live in scenes2.SESSIONS and scenes3.SESSIONS (2, 3 and 4 hours).
  python3 session.py info <key>            timeline, segments, timers
  python3 session.py test <key> <seconds>  encode a slice of a body, to measure the bitrate before the full render
  python3 session.py loop|py|body|audio|mux <key>    the build steps, in that order (make_session.sh runs them all)
Audio is written hour by hour straight into a raw PCM file (work/<key>.pcm; a WAV breaks past 4 GB), so a 7 hour mix never needs more than one hour of samples in memory."""
import sys, os, math, subprocess, time, wave
import numpy as np
from PIL import Image, ImageDraw
import hourly as HH            # importing this swaps the effects for their seamless-loop versions and registers scenes 7-11
import simple as S
from simple import W, H, NW, NH, NEAR, INK, ACC, SR, clamp, ease_out, ease_io, fade, text_sprite, blit, v3, v7, hour
import scenes2 as S2
import amb2, music as M, earnd_music as EM

P = HH.P; FX = HH.FX_FPS; WORK, BRK = 50 * 60, 10 * 60
if os.environ.get('EARND_TEST'): WORK, BRK = 40, 48
up = lambda x: P * math.ceil(x / P)


class Session:
    def __init__(s, key):
        s.key = key; s.x = x = S2.SESSIONS[key]; c = S.SCENES[key]; s.name = c['title']; s.n = n = x['hours']; s.base = S.load(key); s.fx = c['fx'](); s.gl = c['glows'](); s.bust = S.BUST
        s.dlg = []; s.tim = []; s.chimes = []; s.bells = []; s.segs = []; s.starts = []; seed = [20]
        assert len(x['start']) == n and len(x['done']) == n and len(x['music']) == n

        def say(lines, t_in, hold=2.2):
            seed[0] += 1; times = v7.schedule(lines, t0=t_in + 1.0, seed=seed[0], cps=14.5, gap=.75); out = times[-1][-1] + hold; s.dlg.append((lines, times, t_in, out)); return out
        t_in = 3.4; seg0 = 0.0
        for k in range(n):
            s.starts.append(t_in - 1.5 if k else 0.0)
            o = say(x['start'][k], t_in); ts = float(math.ceil(o + .5)); e = ts + WORK; b = e + BRK; last = k == n - 1
            s.tim.append((ts, e, x['work_label'].format(k=k + 1, n=n), True)); s.tim.append((e, b, x['last_label'] if last else x['break_label'], False)); s.chimes.append(ts); s.bells.append(e)
            a0 = up(ts + 1.5); s.segs.append((f'p{k}a', 'py', seg0, a0)); s.segs.append((f'b{k}a', 'loop', a0, math.floor(e - 2)))
            o = say(x['done'][k], e + .6, hold=4.5 if last else 2.2); a1 = up(o + 1); s.segs.append((f'p{k}b', 'py', math.floor(e - 2), a1))
            if not last: s.segs.append((f'b{k}b', 'loop', a1, math.floor(b - 1))); seg0 = math.floor(b - 1); t_in = b + 1.5
            else: s.DUR = float(math.ceil(b)); s.FO = s.DUR - 3.0; s.segs.append((f'b{k}b', 'loop', a1, s.DUR - 4)); s.segs.append(('pend', 'py', s.DUR - 4, s.DUR))
        s.starts.append(s.DUR)
        for nm, kind, a, b in s.segs: assert b > a, (nm, a, b)

    # -------------------------------------------------------------- picture (same look as the one-hour videos)
    def native(s, t):
        im = s.base.copy()
        for g in s.gl: g.put(im, t)
        lay = Image.new('RGBA', (NW, NH), (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
        for f in s.fx: f.draw(d, t)
        im.alpha_composite(lay); return im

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
    ABR = os.environ.get('EARND_ABR', '160k')

    def seg(s, nm): return f'work/{s.key}_{nm}.ts'

    def render_py(s, nm, a, b):
        n = int(round((b - a) * 30)); p = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', '30', '-i', '-', '-vf', s.timer_vf(a, b), '-r', '30'] + s.ENC + [s.seg(nm)], stdin=subprocess.PIPE)
        for i in range(n): p.stdin.write(s.frame(a + i / 30).convert('RGB').tobytes())
        p.stdin.close(); p.wait()

    def render_loop(s):
        n = int(P * FX); p = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FX), '-i', '-', '-c:v', 'libx264', '-preset', 'ultrafast', '-qp', '0', '-pix_fmt', 'yuv420p', '-g', '15', f'work/{s.key}_loop.mp4'], stdin=subprocess.PIPE)
        for i in range(n): p.stdin.write(s.native(i / FX).resize((W, H), NEAR).convert('RGB').tobytes())
        p.stdin.close(); p.wait()

    def render_body(s, nm, a, b, out=None):
        n = int(P * FX); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'work/{s.key}_loop.mp4', '-vf', f'loop=loop=-1:size={n}:start=0,setpts=N/{FX}/TB,{s.timer_vf(a, b)},fps=30', '-t', f'{b - a:.3f}'] + s.ENC + [out or s.seg(nm)], check=True)

    # -------------------------------------------------------------- audio, one hour at a time
    def bed(s):
        if not s.x['amb']: return None
        out = np.zeros((int(183 * SR), 2), np.float32)
        for kind, kw in s.x['amb']:
            y = getattr(amb2, kind)(len(out), **kw)
            if kind == 'fire': y = amb2.far(y) * HH.FIRE_GAIN
            if kind == 'rain': y = amb2.far(y, 3000, .5, .9) * HH.RAIN_GAIN
            out += y
        return amb2.loopable(out, 3.0)

    def audio(s, first=0):
        """Raw 16-bit stereo PCM in work/<key>.pcm, not WAV: a WAV can't pass 4 GB (6.76 hours at 44.1 kHz), and the 7 hour library broke on it.
        Every hour is built on its own, so first=k keeps the hours before k already in the file and rebuilds from hour k (0-based)."""
        N = int(s.DUR * SR); bed = s.bed(); bl = len(bed) if bed is not None else 1; info = []; path = f'work/{s.key}.pcm'
        if first:
            keep = int(s.starts[first] * SR) * 4; assert os.path.getsize(path) >= keep, (os.path.getsize(path), keep)
            w = open(path, 'r+b'); w.truncate(keep); w.seek(keep)
        else: w = open(path, 'wb')
        for k in range(first, s.n):
            A, B = int(s.starts[k] * SR), int(s.starts[k + 1] * SR) if k + 1 < s.n else N; buf = np.zeros((B - A, 2), np.float32); pal, base = s.x['music'][k]
            got = EM.fill(buf, pal, int(1.0 * SR) if k else 0, len(buf) - int(1.0 * SR), base=base); info.append((pal, base, len(got))); print('hour', k + 1, pal, base, len(got), 'songs', flush=True)
            for lines, times, t_in, t_out in s.dlg:   # duck the music under the chef
                a, e = int((t_in - .5) * SR) - A, int((t_out + .5) * SR) - A
                if e <= 0 or a >= len(buf): continue
                env = np.full(e - a, .6, np.float32); r = int(.5 * SR); env[:r] = np.linspace(1, .6, r); env[-r:] = np.linspace(.6, 1, r); a0, e0 = max(0, a), min(len(buf), e); buf[a0:e0] *= env[a0 - a:e0 - a, None]
            if bed is not None:
                idx = (np.arange(A, B) % bl); buf += bed[idx]
            for lines, times, t_in, t_out in s.dlg:
                t0 = times[0][0] - .5
                if not (s.starts[k] <= t0 < (s.starts[k + 1] if k + 1 < s.n else s.DUR)): continue
                loc = [[q - t0 for q in tt] for tt in times]; hour.add(buf, t0 - s.starts[k], v7.typing_bus(int((times[-1][-1] - t0 + 3) * SR), lines, loc).astype(np.float32))
            for t in s.chimes:
                if A <= t * SR < B - 2 * SR: hour.add(buf, t - s.starts[k], v7.start_chime(int(2 * SR), 0.0))
            for t in s.bells:
                if A <= t * SR < B - 3 * SR: hour.add(buf, t - s.starts[k], hour.bell(.4))
            if k == 0: fi = int(1.5 * SR); buf[:fi] *= np.linspace(0, 1, fi, dtype=np.float32)[:, None]
            if k == s.n - 1: fo = int(4 * SR); buf[-fo:] *= np.linspace(1, 0, fo, dtype=np.float32)[:, None]
            for i in range(0, len(buf), SR * 30): w.write((M.soft_limit(buf[i:i + SR * 30].astype(np.float64) * .97, .8) * 32767).astype('<i2').tobytes())
            del buf
        w.close(); return info

    def mux(s):
        out = f'out_full/earnd-{s.name}.mp4' if not os.environ.get('EARND_TEST') else f'out_full/test-{s.key}.mp4'
        open(f'work/{s.key}_list.txt', 'w').write(''.join(f"file '{s.key}_{nm}.ts'\n" for nm, *_ in s.segs))
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', f'work/{s.key}_list.txt', '-f', 's16le', '-ar', str(SR), '-ac', '2', '-i', f'work/{s.key}.pcm', '-c:v', 'copy', '-c:a', 'aac', '-b:a', s.ABR, '-shortest', '-movflags', '+faststart', out], check=True); return out


if __name__ == '__main__':
    os.makedirs('work', exist_ok=True); os.makedirs('out_full', exist_ok=True); cmd, key = sys.argv[1], sys.argv[2]; s = Session(key); t0 = time.time()
    if cmd == 'info':
        print(s.name, 'hours', s.n, 'DUR', s.DUR, 'starts', s.starts); [print(' ', x) for x in s.segs]; [print('  timer', x) for x in s.tim]
    elif cmd == 'check':
        a, b = np.asarray(s.native(0.0)).astype(int), np.asarray(s.native(P)).astype(int); print('loop diff', np.abs(a - b).max())
    elif cmd == 'loop': s.render_loop()
    elif cmd == 'py': [s.render_py(nm, a, b) for nm, kind, a, b in s.segs if kind == 'py' and (len(sys.argv) < 4 or nm in sys.argv[3:])]
    elif cmd == 'body':
        for nm, kind, a, b in s.segs:
            if kind == 'loop' and (len(sys.argv) < 4 or nm in sys.argv[3:]) and not os.path.exists(s.seg(nm) + '.done'):
                s.render_body(nm, a, b); open(s.seg(nm) + '.done', 'w').write('ok'); print('body', nm, f'{b - a:.0f}s of video in', round(time.time() - t0), 's', flush=True)
    elif cmd == 'test':
        nm, kind, a, b = next(x for x in s.segs if x[1] == 'loop'); s.render_body(nm, a, a + float(sys.argv[3]), out=f'work/{key}_test.ts'); sz = os.path.getsize(f'work/{key}_test.ts')
        print(f'test {sys.argv[3]}s: {sz / 1e6:.1f} MB = {sz * 8 / float(sys.argv[3]) / 1000:.0f} kbps video; full length estimate {sz / float(sys.argv[3]) * s.DUR / 1e9:.2f} GB video')
    elif cmd == 'audio': print(s.audio(int(sys.argv[3]) - 1 if len(sys.argv) > 3 else 0))   # audio <key> [first hour to rebuild, 1-based]
    elif cmd == 'mux': print(s.mux())
    elif cmd == 'remux':   # new sound on the finished picture: remux <key> (rewrites out_full/earnd-<title>.mp4 in place)
        out = f'out_full/earnd-{s.name}.mp4'; tmp = out + '.tmp.mp4'; print(s.audio())
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', out, '-f', 's16le', '-ar', str(SR), '-ac', '2', '-i', f'work/{s.key}.pcm', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', s.ABR, '-shortest', '-movflags', '+faststart', tmp], check=True)
        os.replace(tmp, out); os.remove(f'work/{s.key}.pcm'); print(out)
    print(cmd, key, round(time.time() - t0, 1), 's', flush=True)

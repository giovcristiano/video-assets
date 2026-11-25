"""earnd one-hour videos: seamless effect loop + ffmpeg-drawn timer for the body, Python-rendered chef moments."""
import sys, os, math, random, subprocess, time
import numpy as np
from PIL import Image, ImageDraw
import simple as S
from simple import W, H, NW, NH, NEAR, INK, ACC, SR, clamp, ease_out, ease_io, fade, text_sprite, blit, v3, v4, v7, hour, A3, M
import music_long as ML
import amb2
import earnd_music as EM

P = 24.0; TAU = 2 * math.pi; FX_FPS = 15; MIN = float(os.environ.get('EARND_MIN', '60'))
# Rain and fire sit UNDER the music. Gio, 24 Nov 2026: "make the rain slightly quieter, more emphasis on the music, that should be the main focus. still keep it just quieter."
# 0.6 = 4.4 dB below the first approved mix. Applies to every ambience bed, in every video.
AMB_GAIN = float(os.environ.get('EARND_AMB', '0.6'))
# Fire is pushed into the background (amb2.far: duller, wider, a short room) and sits lower still. Gio approved this on the pizza sample, 24 Nov 2026.
FIRE_GAIN = 0.42
# Rain gets the same treatment ("rain A, soft and distant": amb2.far(x, 3000, .5, .9)). Gio approved it on the burger sample, 24 Nov 2026.
RAIN_GAIN = 0.42
om = lambda w: TAU * max(1, round(w * P / TAU)) / P   # nearest angular frequency that loops in P seconds


# ------------------------------------------------------------------ periodic versions of the effects (same constructors)
class Rain(S.Rain):
    def __init__(s, rect, n=60, seed=1, col=(150, 178, 226, 150)):
        super().__init__(rect, n, seed, col); h = rect[3] - rect[1]; s.d = [(x, off, max(1, round(sp * P / h)) * h / P) for x, off, sp in s.d]


class Snow(S.Snow):
    def __init__(s, rect, n=46, seed=2):
        super().__init__(rect, n, seed); h = rect[3] - rect[1]; r = random.Random(seed + 9); s.f = [(x, off, max(1, round(sp * P / h)) * h / P, ph, sz, r.choice([2, 3, 4])) for x, off, sp, ph, sz in s.f]

    def draw(s, d, t):
        x0, y0, x1, y1 = s.rect; h = y1 - y0
        for x, off, sp, ph, sz, m in s.f:
            X, Y = int(x + math.sin(TAU * m * t / P + ph) * 4), int(y0 + (off + sp * t) % h)
            if x0 <= X < x1 - sz: d.rectangle([X, Y, X + sz - 1, Y + sz - 1], fill=(244, 248, 255, 230))


class Puffs(S.Puffs):
    def draw(s, d, t):
        t = t % P   # exact seam: at t = P the float sum t*speed can land a hair either side of a whole number
        x, y, height, n, spread, speed, size, a, col = s.p; speed = max(1, round(speed * P)) / P
        for i in range(n):
            ph = (t * speed + i / n) % 1; yy = y - ph * height; xx = x + math.sin(ph * 5 + i * 1.7 + TAU * t / P) * spread * (.3 + ph); r = 2 + size * ph; al = int(a * (1 - ph) * min(1, ph * 6))
            if al > 3: d.ellipse([xx - r, yy - r * .8, xx + r, yy + r * .8], fill=col + (al,))


class Fire(S.Fire):
    def draw(s, d, t):
        for x, ph, sp, k in s.t:
            h = int(s.hmax * k * (.35 + .4 * (math.sin(t * om(sp) + ph) * .5 + .5) + .25 * (math.sin(t * om(sp * 2.7) + ph * 3) * .5 + .5)))
            for dy in range(h):
                q = dy / h; w = 3 if q < .3 else (2 if q < .6 else (1 if q < .85 else 0)); c = (255, 226, 130) if q < .3 else ((255, 170, 60) if q < .65 else (236, 100, 40)); xx = int(x + math.sin(t * om(5) + dy * .3 + ph) * 2.2 * q)
                d.rectangle([xx - w, s.y - dy, xx + w, s.y - dy], fill=c + (int(150 * (1 - q * .7)),))


class Embers(S.Embers):
    def __init__(s, rect, n=16, seed=5):
        super().__init__(rect, n, seed); h = rect[3] - rect[1]; s.e = [(x, off, max(1, round(sp * P / h)) * h / P, ph) for x, off, sp, ph in s.e]

    def draw(s, d, t):
        x0, y0, x1, y1 = s.rect; h = y1 - y0
        for x, off, sp, ph in s.e:
            q = ((off + sp * t) % h) / h; d.point((x + math.sin(t * om(1.3) + ph) * 6, y1 - q * h), fill=(255, 190 - int(70 * q), 70, int(255 * (1 - q))))


class Glow(S.Glow):
    def put(s, im, t):
        f = .45 + .55 * (.5 + .25 * math.sin(t * om(s.sp) + s.ph) + .25 * math.sin(t * om(s.sp * 2.3) + s.ph * 2)); im.alpha_composite(Image.blend(s.zero, s.im, round(f * 8) / 8), s.xy)


class Flame(S.Flame):
    def draw(s, d, t):
        o = int(round(math.sin(t * om(9)) * .8 + math.sin(t * om(23)) * .5)); h = 9 + int(math.sin(t * om(11)) * 1.5); x, y = s.x, s.y
        d.polygon([(x - 3, y), (x + 3, y), (x + 1 + o, y - h), (x + o, y - h - 2)], fill=(255, 176, 60, 255)); d.polygon([(x - 1, y), (x + 1, y), (x + o, y - h + 3)], fill=(255, 244, 190, 255))


for _c in (Rain, Snow, Puffs, Fire, Embers, Glow, Flame): setattr(S, _c.__name__, _c)

EXTRA = {
    'burger': dict(reward='burger', intro=["Sit down, friend. You've got work to do.", 'Finish it, and this burger is yours.', 'Ready in 60 minutes.'], amb=[('rain', dict(kind='window', level=.016, seed=11))], vid=0),
    'cart': dict(reward='burger', intro=['Evening, friend. Got work to do?', "Get it done. I'll fire up the grill.", "Your burger's ready in 60 minutes."], amb=[('rain', dict(kind='awning', level=.016, seed=12)), ('fire', dict(level=.006, roar=.3, crackle=.48, pops=.04, seed=13))], vid=1),
    'cocoa': dict(reward='hot chocolate', intro=['Cold out there. Stay a while.', 'Do your work. This cocoa will be waiting.', 'Ready in 60 minutes.'], amb=[('fire', dict(level=.012, roar=.45, crackle=.69, pops=.09, seed=14))], vid=2),
    'ramen': dict(reward='bowl', intro=['Long day? Sit. Do your work.', 'Finish it, and this bowl is yours.', 'Ready in 60 minutes.'], amb=[('rain', dict(kind='street', level=.016, seed=15))], vid=3),
    'pizza': dict(reward='pizza', intro=["It's nearly done, friend. Are you?", "Finish your work, and it's all yours.", 'Out of the oven in 60 minutes.'], amb=[('fire', dict(level=.015, roar=.85, crackle=.55, pops=.12, seed=16))], vid=4),
}
NSONGS = 24
POOL = 'audio_h/soft_pool_' if ML.SOFT_CB else 'audio_h/pool_'   # the cache of the first five videos' songs follows the chords/bass switch
import scenes2   # scenes 7-11: adds their pictures and effects to simple.SCENES
EXTRA.update(scenes2.EXTRA)
import scenes3   # scenes 12-16: same idea; their long sessions join scenes2.SESSIONS so session.py finds them
EXTRA.update(scenes3.EXTRA); scenes2.SESSIONS.update(scenes3.SESSIONS)


class Hour:
    def __init__(s, key):
        s.key = key; c = S.SCENES[key]; x = EXTRA[key]; s.x = x; s.name = c['title']; s.base = S.load(key); s.fx = c['fx'](); s.gl = c['glows'](); s.bust = S.BUST
        L1 = x['intro']; t1 = v7.schedule(L1, t0=4.4, seed=3, cps=14.5, gap=.75); o1 = t1[-1][-1] + 2.4; s.TS = float(math.ceil(o1 + .6)); s.TH = s.TS + MIN * 30; s.TE = s.TS + MIN * 60
        L2 = ['Halfway there, friend. Keep going.', "30 minutes, and it's yours."]; t2 = v7.schedule(L2, t0=s.TH + .8, seed=4, cps=14.5, gap=.75); o2 = t2[-1][-1] + 2.8
        L3 = ["Time's up, friend. You earnd it.", x.get('end2', f"Go on. This {x['reward']} is yours."), "Like and subscribe. I'll save you a seat."]; t3 = v7.schedule(L3, t0=s.TE + 2.4, seed=5, cps=14.5, gap=.8); o3 = t3[-1][-1] + 5.0
        s.dlg = [(L1, t1, 3.4, o1), (L2, t2, s.TH - .4, o2), (L3, t3, s.TE + 1.4, o3)]; s.DUR = float(math.ceil(o3 + 2.0)); s.FO = s.DUR - 2.6
        s.B0 = P * math.ceil((s.TS + 1.5) / P); s.C0 = float(math.floor(s.TH - 1.5)); s.C1 = P * math.ceil((o2 + 1.0) / P); s.E0 = float(math.floor(s.TE - 2.0))
        s.segs = [('intro', 'py', 0.0, s.B0), ('body1', 'loop', s.B0, s.C0), ('half', 'py', s.C0, s.C1), ('body2', 'loop', s.C1, s.E0), ('end', 'py', s.E0, s.DUR)]

    def native(s, t):
        im = s.base.copy()
        for g in s.gl: g.put(im, t)
        lay = Image.new('RGBA', (NW, NH), (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
        for f in s.fx: f.draw(d, t)
        im.alpha_composite(lay); return im

    def overlay(s, fr, t):
        for lines, times, t_in, t_out in s.dlg:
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
        tf = math.floor(t * FX_FPS + 1e-6) / FX_FPS; im = s.native(tf)
        if t < 3.7: im = v3.blur_intro(im, t)
        fr = im.resize((W, H), NEAR).convert('RGBA'); s.overlay(fr, t)
        if t < 3.7: v7.title(fr, t)
        if t > s.FO: fr = Image.blend(fr, Image.new('RGBA', (W, H), (0, 0, 0, 255)), clamp((t - s.FO) / 2.3))
        return fr

    # -------------------------------------------------------------- ffmpeg pieces
    def timer_vf(s, T0):
        T = f'(t+{T0:.3f})'; R = f'max(0\\,ceil({s.TE:.3f}-{T}))'; al = f"if(lt({T}\\,{s.TS + .8:.3f})\\,max(0\\,({T}-{s.TS:.3f})/0.8)\\,if(gt({T}\\,{s.FO:.3f})\\,max(0\\,1-({T}-{s.FO:.3f})/2.3)\\,1))"
        com = "fontfile=fonts/VT323.ttf:bordercolor=0x1E120E:shadowcolor=0x1E120E"
        lab = lambda txt, en: f"drawtext={com}:text='{txt}':fontsize=34:fontcolor=0xFFD682:borderw=2:shadowx=4:shadowy=4:x=w-58-tw:y=46:alpha='{al}':enable='{en}'"
        dig = f"drawtext={com}:text='%{{eif\\:floor({R}/60)\\:d\\:2}}\\:%{{eif\\:mod({R}\\,60)\\:d\\:2}}':fontsize=88:fontcolor=white:borderw=3:shadowx=6:shadowy=6:x=w-56-tw:y=80:alpha='{al}':enable='gte({T}\\,{s.TS:.3f})'"
        return ','.join([lab('READY IN', f'between({T}\\,{s.TS:.3f}\\,{s.TE:.3f})'), lab('ALL YOURS', f'gt({T}\\,{s.TE:.3f})'), dig])

    ENC = ['-c:v', 'libx264', '-preset', 'veryfast', '-crf', os.environ.get('EARND_CRF', '26'), '-pix_fmt', 'yuv420p', '-g', '600', '-bf', '2', '-an', '-f', 'mpegts']

    def seg_path(s, nm): return f'work/{s.key}_{nm}.ts'

    def render_py(s, nm, a, b):
        n = int(round((b - a) * 30)); cmd = ['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', '30', '-i', '-', '-vf', s.timer_vf(a), '-r', '30'] + s.ENC + [s.seg_path(nm)]
        p = subprocess.Popen(cmd, stdin=subprocess.PIPE)
        for i in range(n): p.stdin.write(s.frame(a + i / 30).convert('RGB').tobytes())
        p.stdin.close(); p.wait()

    def render_loop(s):
        n = int(P * FX_FPS); cmd = ['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FX_FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'ultrafast', '-qp', '0', '-pix_fmt', 'yuv420p', '-g', '15', f'work/{s.key}_loop.mp4']
        p = subprocess.Popen(cmd, stdin=subprocess.PIPE)
        for i in range(n): p.stdin.write(s.native(i / FX_FPS).resize((W, H), NEAR).convert('RGB').tobytes())
        p.stdin.close(); p.wait()

    def render_body(s, nm, a, b, limit=None):
        dur = (b - a) if limit is None else limit; n = int(P * FX_FPS)
        cmd = ['ffmpeg', '-y', '-loglevel', 'error', '-i', f'work/{s.key}_loop.mp4', '-vf', f'loop=loop=-1:size={n}:start=0,setpts=N/{FX_FPS}/TB,{s.timer_vf(a)},fps=30', '-t', f'{dur:.3f}'] + s.ENC + [s.seg_path(nm) if limit is None else f'work/{s.key}_test.ts']
        subprocess.run(cmd, check=True)

    # -------------------------------------------------------------- audio
    def ambience(s, n):
        out = np.zeros((n, 2), np.float32)
        for kind, kw in s.x['amb']:
            x = getattr(amb2, kind)(n, **kw)
            if kind == 'fire': x = amb2.far(x) * (FIRE_GAIN / AMB_GAIN)
            if kind == 'rain': x = amb2.far(x, 3000, .5, .9) * (RAIN_GAIN / AMB_GAIN)
            out += x
        return out

    def audio(s):
        N = int(s.DUR * SR) + SR; path = f'work/{s.key}.f32'; mm = np.memmap(path, dtype=np.float32, mode='w+', shape=(N, 2)); pos = 0; j = 0; v = s.x.get('vid', 0)
        mus = s.x.get('music')
        if os.environ.get('EARND_MUSIC'): p, b = os.environ['EARND_MUSIC'].split(':'); mus = (p, int(b))   # audition a palette: EARND_MUSIC=guitar:0
        # (palette, base): every video after the first five has its own, see earnd_music.LEDGER
        if mus: print('music', mus, len(EM.fill(mm, mus[0], 0, N - SR, base=mus[1])), 'songs', flush=True)
        while not mus and pos < N - 6 * SR:   # the first five videos: the shared 24-song pool (kept so they can be rebuilt as approved)
            trk = np.load(f'{POOL}{(v * 5 + j * 7) % NSONGS}.npy', mmap_mode='r'); e = min(N, pos + len(trk)); mm[pos:e] += np.asarray(trk[:e - pos], np.float32) * .62; pos += len(trk) - int(3.5 * SR); j += 1
        for lines, times, t_in, t_out in s.dlg:   # duck under the chef, then typing sounds
            a, e = int((t_in - .5) * SR), min(N, int((t_out + .5) * SR)); env = np.full(e - a, .6, np.float32); r = int(.5 * SR); env[:r] = np.linspace(1, .6, r); env[-r:] = np.linspace(.6, 1, r); mm[a:e] *= env[:, None]
        bed = amb2.loopable(s.ambience(int(183 * SR)), 3.0) * AMB_GAIN; bl = len(bed)
        for c in range(0, N, bl): e = min(N, c + bl); mm[c:e] += bed[:e - c]
        for lines, times, t_in, t_out in s.dlg:
            t0 = times[0][0] - .5; loc = [[x - t0 for x in ts] for ts in times]; hour.add(mm, t0, v7.typing_bus(int((times[-1][-1] - t0 + 3) * SR), lines, loc).astype(np.float32))
        hour.add(mm, s.TS, v7.start_chime(int(2 * SR), 0.0)); hour.add(mm, s.TH - .3, v7.start_chime(int(2 * SR), 0.0), .8); hour.add(mm, s.TE, hour.bell(.4))
        fi = int(1.5 * SR); mm[:fi] *= np.linspace(0, 1, fi, dtype=np.float32)[:, None]; fo = int(4 * SR); e = int(s.DUR * SR); mm[e - fo:e] *= np.linspace(1, 0, fo, dtype=np.float32)[:, None]; mm[e:] = 0
        hour.write_wav(f'work/{s.key}.wav', mm[:e]); del mm; os.remove(path)

    def remux(s, src, tag='v2'):
        out = f'out_full/earnd-{s.name}-{tag}.mp4'
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', src, '-i', f'work/{s.key}.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', out], check=True); os.remove(f'work/{s.key}.wav'); return out

    def mux(s):
        open(f'work/{s.key}_list.txt', 'w').write(''.join(f"file '{s.key}_{nm}.ts'\n" for nm, *_ in s.segs)); out = f'out_full/earnd-{s.name}.mp4' if MIN == 60 else f'out_full/test-{s.key}.mp4'
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', f'work/{s.key}_list.txt', '-i', f'work/{s.key}.wav', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', out], check=True); return out


def songs(which=None):
    for i in (which or range(NSONGS)):
        f = f'{POOL}{i}.npy'
        if not os.path.exists(f): np.save(f, ML.song(i).astype(np.float32)); print('song', i, flush=True)


if __name__ == '__main__':
    os.makedirs('work', exist_ok=True); os.makedirs('out_full', exist_ok=True); cmd = sys.argv[1]
    if cmd == 'songs': songs([int(v) for v in sys.argv[2:]] or None); sys.exit()   # songs [numbers]: run two halves side by side on 2 cores
    h = Hour(sys.argv[2]); t0 = time.time()
    if cmd == 'info': print(h.name, 'TS', h.TS, 'TH', h.TH, 'TE', h.TE, 'DUR', h.DUR); [print(' ', x) for x in h.segs]
    elif cmd == 'check':
        a, b = np.asarray(h.native(0.0)).astype(int), np.asarray(h.native(P)).astype(int); c = np.asarray(h.native(P / 2)).astype(int); print('loop diff', np.abs(a - b).max(), 'mid diff', np.abs(a - c).max())
    elif cmd == 'loop': h.render_loop()
    elif cmd == 'py':
        for nm, kind, a, b in h.segs:
            if kind == 'py' and (len(sys.argv) < 4 or nm in sys.argv[3:]): h.render_py(nm, a, b)
    elif cmd == 'body':
        for nm, kind, a, b in h.segs:
            if kind == 'loop' and (len(sys.argv) < 4 or nm in sys.argv[3:]): h.render_body(nm, a, b)
    elif cmd == 'test': h.render_body('body1', h.B0, h.C0, limit=float(sys.argv[3]))
    elif cmd == 'audio': h.audio()
    elif cmd == 'mux': print(h.mux())
    elif cmd == 'remux':   # new sound on an existing picture: remux <key> [source mp4] [tag]
        src = sys.argv[3] if len(sys.argv) > 3 else f'out_full/earnd-{h.name}.mp4'; h.audio(); print(h.remux(src, sys.argv[4] if len(sys.argv) > 4 else 'v2'))
    elif cmd == 'ambtest':
        bed = amb2.loopable(h.ambience(int(33 * SR)), 3.0); amb2.stats(h.key, bed); print('seam ok', bed.shape)
    print(cmd, sys.argv[2], round(time.time() - t0, 1), 's', flush=True)

"""earnd three-course preview: one table, three courses, breaks between, fast-forwarded to about 100 seconds."""
import sys, math
import numpy as np
from PIL import Image, ImageDraw
import simple as S
from simple import W, H, NW, NH, NEAR, INK, ACC, SR, clamp, ease_out, ease_io, fade, text_sprite, blit, v3, v4, v7, hour
import amb2, course_music as CM

WIN = [(0, 0, 222, 192), (250, 0, 320, 168)]


def scene_fx(steam):
    fx = [S.Rain(WIN[0], 60, 1), S.Rain(WIN[1], 20, 2), S.Flame(285, 234)] + [S.Puffs(*p) for p in steam]
    gl = [S.Glow(432, 62, 120, 60, peak=56, speed=5), S.Glow(285, 236, 54, 44, peak=52, speed=9, seed=2), S.Glow(420, 272, 160, 50, peak=26, speed=4, seed=3), S.Glow(607, 135, 18, 14, peak=50, speed=8, seed=4)]
    return fx, gl


COURSES = [dict(img='c1', name='STARTER', steam=[(425, 196, 86, 7, 10)], music=CM.starter),
           dict(img='c2', name='MAIN', steam=[(420, 214, 72, 7, 10), (490, 208, 44, 5, 7, .16, 7, 44)], music=CM.main),
           dict(img='c3', name='DESSERT', steam=[(517, 200, 74, 7, 8)], music=CM.dessert)]
WORK, BRK = 50 * 60, 10 * 60


class Preview:
    def __init__(s):
        s.base = [S.load(c['img']) for c in COURSES]; s.fxgl = [scene_fx(c['steam']) for c in COURSES]; s.bust = S.BUST; s.dlg = []; s.tim = []; s.cuts = []; s.chimes = []; s.bells = []; seed = [10]

        def say(lines, t_in, hold=2.2):
            seed[0] += 1; times = v7.schedule(lines, t0=t_in + 1.0, seed=seed[0], cps=14.5, gap=.75); out = times[-1][-1] + hold; s.dlg.append((lines, times, t_in, out)); return out

        def work(ts, label):
            s.tim.append((ts, ts + 10, label, WORK, [(0, 0), (4, 4), (8, WORK - 2), (10, WORK)])); s.chimes.append(ts); s.bells.append(ts + 10); return ts + 10

        def brk(ts, until):
            d = max(8.5, until - ts + .8); s.tim.append((ts, ts + d, 'BREAK', BRK, [(0, 0), (3, 3), (d - 2, BRK - 2), (d, BRK)])); return ts + d
        o = say(['Three hours, friend. Three courses.', 'Finish the first hour, and the soup is yours.', "Starter's ready in 50 minutes."], 3.4); e = work(math.ceil(o + .5), 'STARTER IN')
        o = say(["Starter's up. You earnd it.", 'Take ten. The main is next.'], e + .6); b = brk(e, o); s.cuts.append(b)
        o = say(['One down, friend. Two to go.', "The main's ready in 50 minutes."], b + 1.5); e = work(math.ceil(o + .5), 'MAIN IN')
        o = say(["Main's up. Enjoy it.", 'Take ten. Dessert is last.'], e + .6); b = brk(e, o); s.cuts.append(b)
        o = say(['Last one, friend. Finish strong.', "Dessert's ready in 50 minutes."], b + 1.5); e = work(math.ceil(o + .5), 'DESSERT IN'); s.TE = e
        o = say(["Time's up, friend. You earnd all three.", "Like and subscribe. I'll save you a seat."], e + .6, hold=4.5); s.dur = float(math.ceil(o + 2.6)); s.FO = s.dur - 2.4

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

    def timer(s, t):
        for a, b, label, total, kn in s.tim:
            if a <= t < b + (.6 if label != 'BREAK' else .2):
                x = [p[0] for p in kn]; y = [p[1] for p in kn]; ss = float(np.interp(t - a, x, y)); sp = (float(np.interp(t - a + .05, x, y)) - ss) / .05; return label, max(0, total - ss), fade(t, a, .5), sp > 1.5
        if t >= s.TE: return 'ALL YOURS', 0, 1.0, False
        return None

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
        tm = s.timer(t)
        if tm:
            label, rem, a, ff = tm; blit(fr, v7.tsprite(label, 34, (255, 214, 130), 'shadow'), (W - 56, 40), a, 'rt'); blit(fr, v7.tsprite(v4.fmt(rem), 88, (255, 255, 255), 'shadow'), (W - 52, 76), a, 'rt')
            if ff: blit(fr, v7.tsprite('>> FAST-FORWARD (PREVIEW ONLY)', 36, (255, 255, 255), 'shadow'), (W - 56, H - 70), .85, 'rt')

    def frame(s, t):
        im = s.native(t)
        if t < 3.7: im = v3.blur_intro(im, t)
        fr = im.resize((W, H), NEAR).convert('RGBA'); s.overlay(fr, t)
        if t < 3.7: v7.title(fr, t)
        if t > s.FO: fr = Image.blend(fr, Image.new('RGBA', (W, H), (0, 0, 0, 255)), clamp((t - s.FO) / 2.2))
        return fr

    def audio(s, path):
        n = int(s.dur * SR); mm = np.zeros((n, 2), np.float32); edges = [0.0] + s.cuts + [s.dur]; xf = 2.0
        for k, c in enumerate(COURSES):
            a, b = max(0.0, edges[k] - xf / 2), min(s.dur, edges[k + 1] + xf / 2); m = c['music'](b - a + .1)[:int((b - a) * SR)].copy(); r = int(xf * SR); ramp = np.linspace(0, 1, r, dtype=np.float32)[:, None]
            if k: m[:r] *= ramp
            if k < 2: m[-r:] *= ramp[::-1]
            i = int(a * SR); e = min(n, i + len(m)); mm[i:e] += m[:e - i] * 1.0
        for lines, times, t_in, t_out in s.dlg:
            a, e = int((t_in - .5) * SR), min(n, int((t_out + .5) * SR)); env = np.full(e - a, .6, np.float32); r = int(.5 * SR); env[:r] = np.linspace(1, .6, r); env[-r:] = np.linspace(.6, 1, r); mm[a:e] *= env[:, None]
        bed = amb2.rain(n, 21, 'window', .016); mm += bed
        for lines, times, t_in, t_out in s.dlg:
            t0 = times[0][0] - .5; loc = [[x - t0 for x in ts] for ts in times]; hour.add(mm, t0, v7.typing_bus(int((times[-1][-1] - t0 + 3) * SR), lines, loc).astype(np.float32))
        for t in s.chimes: hour.add(mm, t, v7.start_chime(int(2 * SR), 0.0))
        for t in s.bells: hour.add(mm, t, hour.bell(.4))
        fi = int(1.5 * SR); mm[:fi] *= np.linspace(0, 1, fi, dtype=np.float32)[:, None]; fo = int(3 * SR); mm[-fo:] *= np.linspace(1, 0, fo, dtype=np.float32)[:, None]; hour.write_wav(path, mm)


if __name__ == '__main__':
    p = Preview(); print('dur', p.dur, 'cuts', p.cuts, 'timers', [(round(a, 1), round(b, 1), l) for a, b, l, *_ in p.tim])
    if len(sys.argv) > 1:
        ts = [p.tim[0][0] - 1.5, p.tim[0][0] + 6, p.tim[1][0] + 2.5, p.cuts[0] + .6, p.tim[2][0] + 2, p.tim[4][0] + 2, p.TE + 4, p.dur - 3]; ims = []
        for t in ts: ims.append(p.frame(t).convert('RGB').resize((640, 360)))
        sh = Image.new('RGB', (2560, 720)); [sh.paste(im, ((j % 4) * 640, (j // 4) * 360)) for j, im in enumerate(ims)]; sh.save('/tmp/cchk.png')
    else:
        p.audio('audio_h/courses.wav'); hour.pipe(lambda i: p.frame(i / 30), int(p.dur * 30), 'out_s/earnd-three-courses-preview.mp4', 30, 'audio_h/courses.wav')

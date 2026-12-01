"""The finale: a character eats the reward inside the video's own scene (Gio, 1 Dec 2026: "INTEGRATE IT INTO THE VIDEO ...
the GIF is an example of the style"). 8 painted frames of the same scene with a character eating, made from the scene's still
and his GIF as style reference (ai/eat/<key>_<set><n>.jpg, frame 1 made first, frames 2-8 drawn from frame 1 so the
character stays the same). Loaded like every still (640x360, BOX) so the pixels match the video; the window rain keeps falling
over the window's own blue pixels. Plays after the chef's last line: a 0.8 s crossfade from the scene into frame 1, then hard
cuts frame to frame like the GIF, the last frame held, then the fade to black.
  python3 eatframes.py <key> <set>  -> samples/eat2/<key>-<set>.mp4 (the real ending of that video)"""
import sys, os, subprocess, numpy as np
from PIL import Image, ImageDraw
from simple import W, H, NW, NH, NEAR
import simple as S

HOLDS = [1.4, .6, .6, .6, .6, .6, .9, 2.6]   # seconds on each frame: a beat to see it, the bites, the heart, then the OK sign held
XF, FADE = .8, 1.6


class EatFrames:
    def __init__(s, key, st, t0):
        s.t0 = t0; s.frames = [Image.open(f'ai/eat/{key}_{st}{i}.jpg').convert('RGB').resize((NW, NH), Image.BOX).convert('RGBA') for i in range(1, 9)]
        s.ends = np.cumsum(HOLDS); s.dur = XF + s.ends[-1]
        c = S.SCENES[key]; s.fx = [f for f in c['fx']() if type(f).__name__ == 'Rain']
        s.masks = []
        for f in s.frames:   # rain only over the window: blue-ish pixels in the left part of the frame
            a = np.array(f).astype(int); m = (a[..., 2] > a[..., 0] + 12) & (a[..., 2] > 40); m[:, NW // 2:] = False; m[NH * 3 // 4:] = False
            s.masks.append(Image.fromarray((m * 255).astype(np.uint8)))

    def index(s, t):
        u = t - s.t0
        if u < 0: return 0
        return int(min(len(HOLDS) - 1, np.searchsorted(s.ends, u, side='right')))

    def native(s, t):
        i = s.index(t); im = s.frames[i].copy()
        if s.fx:
            lay = Image.new('RGBA', (NW, NH), (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
            for f in s.fx: f.draw(d, t)
            r, g, b, al = lay.split(); al = Image.fromarray((np.array(al).astype(int) * (np.array(s.masks[i]) > 0)).astype(np.uint8)); lay.putalpha(al)
            im.alpha_composite(lay)
        return im


if __name__ == '__main__':
    import hourly as Hh
    key, st = sys.argv[1], sys.argv[2]
    h = Hh.Hour(key); L3, t3, tin, tout = h.dlg[-1]
    e = EatFrames(key, st, tout + .6 + XF)   # the chef's box and bust are gone by tout + .6
    h.DUR = e.t0 + e.ends[-1]; h.FO = h.DUR - FADE
    base = h.frame

    def frame(t):
        if t < e.t0 - XF: return base(t)
        fr = e.native(t).resize((W, H), NEAR).convert('RGB')
        if t < e.t0: fr = Image.blend(base(t).convert('RGB'), fr, (t - (e.t0 - XF)) / XF)
        if t > h.FO: fr = Image.blend(fr, Image.new('RGB', (W, H), (0, 0, 0)), min(1, (t - h.FO) / FADE))
        return fr
    h.frame = frame
    a = h.TE - 5.0; os.makedirs('samples/eat2', exist_ok=True)
    wav = f'work/{key}_eat_{round(h.DUR, 2)}.wav'
    if not os.path.exists(wav): h.audio(); os.replace(f'work/{key}.wav', wav)
    h.render_py('eatsample', a, h.DUR)
    out = f'samples/eat2/{key}-{st}.mp4'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', h.seg_path('eatsample'), '-ss', f'{a:.3f}', '-i', wav,
                    '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', out], check=True)
    print(out, 'eating from', round(e.t0 - XF - a, 2), 's in the sample')

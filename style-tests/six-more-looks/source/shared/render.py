#!/usr/bin/env python3
"""Render one style to a finished 2560x1440 mp4 on the render box.
  python render.py STYLE_DIR OUT.mp4 [lanes=16]
Each lane = one headless Chrome page rendering a contiguous frame range piped into its own ffmpeg (CRF 16).
Lanes are joined by stream copy, then muxed with mix.py's audio (narration + bed + the style's sfx cues).
"""
import sys, os, json, subprocess, pathlib, time
from concurrent.futures import ProcessPoolExecutor

CHROME = '/usr/local/bin/google-chrome'
HERE = pathlib.Path(__file__).resolve().parent
FPS = 30; DUR = 65.4; NF = int(round(DUR * FPS))
RES = int(os.environ.get('RES', '1440')); RW = RES * 16 // 9

def lane(args):
    sd, lo, hi, out = args
    from playwright.sync_api import sync_playwright
    ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'image2pipe', '-framerate', str(FPS), '-c:v', 'mjpeg', '-i', '-',
                           '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-maxrate', ('30M' if RES > 720 else '8M'), '-bufsize', ('60M' if RES > 720 else '16M'), '-pix_fmt', 'yuv420p', '-r', str(FPS), out], stdin=subprocess.PIPE)
    errs = []
    def open_page(p):
        b = p.chromium.launch(executable_path=CHROME, args=['--no-sandbox', '--allow-file-access-from-files', '--disable-gpu-vsync'])
        pg = b.new_page(viewport=dict(width=RW, height=RES)); pg.set_default_timeout(90000)
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.goto(pathlib.Path(sd, 'index.html').resolve().as_uri() + '?render=1' + ('&res=720' if RES == 720 else ''))
        pg.wait_for_function('!!window.__draw', polling=200, timeout=180000)
        return b, pg
    with sync_playwright() as p:
        b, pg = open_page(p); f = lo; tries = 0
        while f < hi:
            try:
                pg.wait_for_function(f'(window.__draw({f / FPS}), true)', timeout=60000)
                jpg = pg.screenshot(type='jpeg', quality=95, clip=dict(x=0, y=0, width=RW, height=RES), timeout=90000)
            except Exception as e:
                tries += 1; errs.append(f'frame {f}: {str(e)[:120]} (restart {tries})')
                if tries > 8: raise
                try: b.close()
                except Exception: pass
                b, pg = open_page(p); continue
            ff.stdin.write(jpg); f += 1
            if f % 100 == 0: print(f'{os.path.basename(out)} {f-lo}/{hi-lo}', flush=True)
        b.close()
    ff.stdin.close(); ff.wait()
    return out, errs[:5]

def main():
    sd = pathlib.Path(sys.argv[1]).resolve(); out = pathlib.Path(sys.argv[2]).resolve()
    lanes = int(sys.argv[3]) if len(sys.argv) > 3 else 16
    tmp = out.parent / (out.stem + '_parts'); tmp.mkdir(parents=True, exist_ok=True)
    step = (NF + lanes - 1) // lanes
    jobs = [(str(sd), i * step, min(NF, (i + 1) * step), str(tmp / f'p{i:03d}.mp4')) for i in range(lanes) if i * step < NF]
    t0 = time.time()
    with ProcessPoolExecutor(len(jobs)) as ex:
        for o, e in ex.map(lane, jobs):
            if e: print('page errors in', o, e)
    lst = tmp / 'list.txt'; lst.write_text(''.join(f"file '{j[3]}'\n" for j in jobs))
    vid = tmp / 'video.mp4'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', str(lst), '-c', 'copy', str(vid)], check=True)
    # audio
    sfx = json.loads(subprocess.run([sys.executable, str(HERE / 'cues.py'), str(sd)], capture_output=True, text=True, check=True).stdout or '[]')
    wav = tmp / 'audio.wav'
    subprocess.run([sys.executable, str(HERE / 'mix.py'), str(wav), json.dumps(sfx)], check=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(vid), '-i', str(wav), '-map', '0:v', '-map', '1:a', '-c:v', 'copy',
                    '-c:a', 'aac', '-b:a', '256k', '-shortest', '-movflags', '+faststart', str(out)], check=True)
    print(f'{out.name}: {NF} frames, {len(sfx)} sfx, {time.time() - t0:.0f}s')

if __name__ == '__main__':
    main()

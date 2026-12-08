#!/usr/bin/env python3
"""Deterministic page renderer that streams frames straight into ffmpeg (no frame files on disk).
usage:
  render2.py PAGE.html sheet OUT.jpg t1 t2 ...      contact sheet (3 columns, 640x360 tiles)
  render2.py PAGE.html seg A B OUT.mp4              frames A..B-1 into one video segment
  render2.py PAGE.html full OUT.mp4 MIX.wav [P]     all frames in 20 s chunks, P at a time, resumable, then mux with MIX
The page must expose window.ready (promise), window.render(t) and window.DUR.
"""
import sys, os, subprocess, json, time
FPS = 30; W, H = 1920, 1080; CHUNK = 600
SCALE = os.environ.get('NW_SCALE', '1')  # 1.3333333 renders a true 2560x1440
CH = os.environ.get('NW_CHROME', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome')
X264 = ['-c:v', 'libx264', '-preset', 'medium', '-crf', os.environ.get('NW_CRF', '21'), '-pix_fmt', 'yuv420p', '-r', str(FPS)]

def open_page(p, page):
    b = p.chromium.launch(executable_path=CH, headless=True, args=[f'--force-device-scale-factor={SCALE}', '--hide-scrollbars', '--disable-lcd-text', '--allow-file-access-from-files', '--force-color-profile=srgb', '--no-sandbox'])
    pg = b.new_page(viewport={'width': W, 'height': H}, device_scale_factor=float(SCALE))
    pg.on('console', lambda m: print('[console]', m.text, flush=True) if m.type in ('error', 'warning') else None)
    pg.on('pageerror', lambda e: print('[pageerror]', e, flush=True))
    pg.goto('file://' + os.path.abspath(page).replace(' ', '%20'))
    pg.evaluate('window.ready'); return b, pg

def seg(page, a, b, out):
    from playwright.sync_api import sync_playwright
    tmp = out + '.part.mp4'
    with sync_playwright() as p:
        br, pg = open_page(p, page)
        ff = subprocess.Popen(['ffmpeg', '-y', '-nostdin', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', str(FPS), '-c:v', 'mjpeg', '-i', '-'] + X264 + [tmp], stdin=subprocess.PIPE)
        for i in range(a, b):
            pg.evaluate(f'window.render({i / FPS})')
            ff.stdin.write(pg.screenshot(type='jpeg', quality=92))
        ff.stdin.close(); rc = ff.wait(); br.close()
    assert rc == 0, rc
    os.replace(tmp, out)

def nframes(f):
    r = subprocess.run(['ffprobe', '-v', 'error', '-count_packets', '-select_streams', 'v:0', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', f], capture_output=True, text=True)
    try: return int(r.stdout.strip())
    except: return -1

def full(page, out, mix, P):
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        br, pg = open_page(p, page); D = pg.evaluate('window.DUR'); br.close()
    N = int(round(D * FPS)); sd = os.path.join(os.path.dirname(os.path.abspath(out)), 'seg'); os.makedirs(sd, exist_ok=True)
    jobs = [(a, min(N, a + CHUNK), f'{sd}/s{a // CHUNK:04d}.mp4') for a in range(0, N, CHUNK)]
    todo = [j for j in jobs if not (os.path.exists(j[2]) and nframes(j[2]) == j[1] - j[0])]
    print(f'{N} frames, {len(jobs)} chunks, {len(todo)} to render, {P} at a time', flush=True)
    t0 = time.time(); run = []
    for attempt in range(3):
        q = list(todo); run = []; failed = []
        while q or run:
            while q and len(run) < P:
                a, b, f = q.pop(0); run.append(((a, b, f), subprocess.Popen([sys.executable, __file__, page, 'seg', str(a), str(b), f])))
            time.sleep(0.5)
            for r in run[:]:
                if r[1].poll() is not None:
                    run.remove(r)
                    if r[1].returncode != 0 or nframes(r[0][2]) != r[0][1] - r[0][0]: failed.append(r[0])
            done = len(jobs) - len(q) - len(run) - len(failed)
        todo = failed
        if not todo: break
        print('retrying', len(todo), flush=True)
    assert not todo, todo
    print(f'rendered in {time.time() - t0:.0f}s', flush=True)
    lst = f'{sd}/list.txt'; open(lst, 'w').write(''.join(f"file '{os.path.basename(f)}'\n" for _, _, f in jobs))
    subprocess.check_call(['ffmpeg', '-y', '-nostdin', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', lst, '-i', mix, '-map', '0:v', '-map', '1:a', '-c:v', 'copy'] + (['-c:a', 'copy'] if mix.endswith('.m4a') else ['-c:a', 'aac', '-b:a', '192k']) + [ '-shortest', '-movflags', '+faststart', out])
    print('done', out, nframes(out), 'frames', flush=True)

def sheet(page, out, times):
    from playwright.sync_api import sync_playwright
    from PIL import Image
    import io
    with sync_playwright() as p:
        br, pg = open_page(p, page); ims = []
        for t in times:
            pg.evaluate(f'window.render({t})'); ims.append(Image.open(io.BytesIO(pg.screenshot(type='jpeg', quality=80, scale='css'))).resize((640, 360)))
        br.close()
    cols = 3; rows = -(-len(ims) // cols); s = Image.new('RGB', (cols * 640, rows * 360))
    for i, im in enumerate(ims): s.paste(im, ((i % cols) * 640, (i // cols) * 360))
    s.save(out, quality=78); print('sheet', len(ims), out)

if __name__ == '__main__':
    page, mode = sys.argv[1], sys.argv[2]
    if mode == 'seg': seg(page, int(sys.argv[3]), int(sys.argv[4]), sys.argv[5])
    elif mode == 'sheet': sheet(page, sys.argv[3], [float(x) for x in sys.argv[4:]])
    elif mode == 'full': full(page, sys.argv[3], sys.argv[4], int(sys.argv[5]) if len(sys.argv) > 5 else 8)

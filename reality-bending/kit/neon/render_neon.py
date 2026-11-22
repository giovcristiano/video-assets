# render_neon.py CHUNK_IDS... : renders 60 s chunks of the NEON video 4 to LR_DIR (robust: per-frame timeout + browser restarts)
import sys, os, json, base64, asyncio, subprocess, time
from playwright.async_api import async_playwright
L = json.load(open(os.environ.get('LR_LAYOUT', '/home/claude/sim/layout_sim.json'))); TOTAL = int(round(min(L['total'], float(os.environ.get('LR_END', '1e9'))) * 30)); CH = 1800
PAGE = os.environ.get('LR_PAGE', 'sim_neon.html')
SC = float(os.environ.get('LR_SCALE', '1')); Q = float(os.environ.get('LR_Q', '.92')); CRF = os.environ.get('LR_CRF', '19'); PRESET = os.environ.get('LR_PRESET', 'veryfast'); DIR = os.environ.get('LR_DIR', '/home/claude/neon/chunks')
MASTER = SC > 1.01
os.makedirs(DIR, exist_ok=True)
def ff(out):
    return subprocess.Popen(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-f', 'image2pipe', '-vcodec', 'mjpeg', '-framerate', '30', '-i', '-',
        *(['-vf', 'scale=in_range=pc:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709:flags=accurate_rnd+full_chroma_int'] if MASTER else []),
        '-c:v', 'libx264', '-preset', PRESET, '-crf', CRF, *(['-profile:v', 'high', '-bf', '2', '-g', '15', '-flags', '+cgop', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv'] if MASTER else ['-g', '60']),
        '-pix_fmt', 'yuv420p', '-r', '30', out], stdin=subprocess.PIPE)
async def launch(p):
    b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--disable-gpu-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader'])
    pg = await b.new_page(viewport={'width': 1920, 'height': 1080})
    await pg.goto('file:///home/claude/build/neon/' + PAGE); await pg.evaluate(f'initNeon({SC}, "neon")'); return b, pg
async def render_chunk(p, k):
    f0, f1 = k * CH, min(TOTAL, (k + 1) * CH); final = f'{DIR}/chunk_{k:03d}.mp4'; tmp = final.replace('.mp4', '.tmp.mp4')
    if os.path.exists(final): return
    proc = ff(tmp); b, pg = await launch(p); f = f0; restarts = 0; t0 = time.time()
    while f < f1:
        try:
            d = await asyncio.wait_for(pg.evaluate(f'frameNeon({f}, {Q})'), timeout=60)
            proc.stdin.write(base64.b64decode(d.split(',', 1)[1])); f += 1
            if (f - f0) % 600 == 0: 
                try: await b.close()
                except Exception: pass
                b, pg = await launch(p)
        except Exception as e:
            restarts += 1; print(f'chunk {k} frame {f}: {type(e).__name__}, restart {restarts}', flush=True)
            if restarts > 8: raise
            try: await b.close()
            except Exception: pass
            b, pg = await launch(p)
    try: await b.close()
    except Exception: pass
    proc.stdin.close(); rc = proc.wait()
    if rc == 0: os.rename(tmp, final); print(f'chunk {k} done: {f1-f0} frames in {time.time()-t0:.0f}s ({(f1-f0)/(time.time()-t0):.1f} fps)', flush=True)
    else: print(f'chunk {k} ffmpeg failed rc={rc}', flush=True)
async def main():
    async with async_playwright() as p:
        for k in map(int, sys.argv[1:]): await render_chunk(p, k)
if __name__ == '__main__': asyncio.run(main())

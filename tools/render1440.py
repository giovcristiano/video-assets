#!/usr/bin/env python3
"""Film a time-driven page at 2560x1440 (the same 1920x1080 layout at device scale 4/3, so text and real-page captures are drawn sharp, not upscaled).
  render1440.py <root> <page> scene <name> <t0> <t1>   -> <root>/scenes1440/<name>.mp4
  render1440.py <root> <page> stills t...              -> <root>/frames1440/<page>_<t>.jpg
  render1440.py <root> <page> dur                      -> prints the page length
<root>/scripts/pgopen.py (if present) is used to open the page (http server, time zone); otherwise file://."""
import os, subprocess, sys, importlib.util
from playwright.sync_api import sync_playwright
ROOT, PAGE, MODE = sys.argv[1], sys.argv[2], sys.argv[3]; FPS = 30
ARGS = ["--hide-scrollbars", "--disable-lcd-text", "--font-render-hinting=none", "--force-color-profile=srgb", "--no-sandbox"]
HTTP = os.path.exists(f"{ROOT}/scripts/pgopen.py")
def open_page(p):
    if HTTP:
        spec = importlib.util.spec_from_file_location("pgopen", f"{ROOT}/scripts/pgopen.py"); m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m); m.ensure()
        b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=ARGS + ["--no-proxy-server"])
        ctx = b.new_context(viewport={"width": 1920, "height": 1080}, device_scale_factor=4 / 3, timezone_id="Australia/Melbourne", locale="en-AU")
        pg = ctx.new_page(); pg.goto(f"http://127.0.0.1:8777/scripts/{PAGE}.html")
    else:
        b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=ARGS)
        ctx = b.new_context(viewport={"width": 1920, "height": 1080}, device_scale_factor=4 / 3)
        pg = ctx.new_page(); pg.goto(f"file://{ROOT}/scripts/{PAGE}.html")
    pg.evaluate("window.ready"); pg.evaluate("setTime(0)"); return b, pg
with sync_playwright() as p:
    if MODE == "dur":
        b, pg = open_page(p); print(pg.evaluate("typeof DUR!=='undefined'?DUR:(typeof END!=='undefined'?END:SC[SC.length-1][2])")); b.close()
    elif MODE == "stills":
        os.makedirs(f"{ROOT}/frames1440", exist_ok=True); b, pg = open_page(p)
        for t in map(float, sys.argv[4:]):
            pg.evaluate(f"setTime({t})"); pg.screenshot(path=f"{ROOT}/frames1440/{PAGE}_{t:06.2f}.jpg", type="jpeg", quality=93)
        b.close()
    else:
        name, t0, t1 = sys.argv[4], float(sys.argv[5]), float(sys.argv[6]); os.makedirs(f"{ROOT}/scenes1440", exist_ok=True)
        tmp, out = f"{ROOT}/scenes1440/{name}.part.mp4", f"{ROOT}/scenes1440/{name}.mp4"; f0, f1 = round(t0 * FPS), round(t1 * FPS)
        ff = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "image2pipe", "-framerate", str(FPS), "-c:v", "mjpeg", "-i", "-",
             "-vf", "scale=2560:1440:in_color_matrix=bt601:out_color_matrix=bt709:in_range=full:out_range=tv,format=yuv420p",
             "-c:v", "libx264", "-crf", "17", "-preset", "veryfast", "-pix_fmt", "yuv420p", "-r", str(FPS),
             "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-movflags", "+faststart", tmp], stdin=subprocess.PIPE)
        b, pg = open_page(p)
        # warm-up: draw the first frame once and wait, so pictures are decoded and painted before the first frame that counts
        pg.evaluate(f"setTime({f0 / FPS})"); pg.wait_for_timeout(700); pg.screenshot(type="jpeg", quality=50); pg.wait_for_timeout(200)
        for f in range(f0, f1):
            pg.evaluate(f"setTime({f / FPS})"); ff.stdin.write(pg.screenshot(type="jpeg", quality=93))
        b.close(); ff.stdin.close()
        if ff.wait() != 0: sys.exit(f"ffmpeg failed for {name}")
        os.replace(tmp, out); print(name, f1 - f0, "frames")

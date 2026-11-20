#!/usr/bin/env python3
"""Film index.html with headless Chrome.

  render.py <page> stills 4.6 7.9 ...        -> frames/<page>_<t>.jpg
  render.py <page> scene <name> <t0> <t1>    -> scenes/<name>.mp4  (30 fps, one encoded file per scene)
"""
import os, subprocess, sys
from playwright.sync_api import sync_playwright

ROOT = "/home/claude/gptvid"
FPS = 30
PAGE = "index"
ARGS = ["--force-device-scale-factor=1", "--hide-scrollbars", "--disable-lcd-text",
        "--font-render-hinting=none", "--force-color-profile=srgb", "--no-sandbox"]


def open_page(p):
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=ARGS)
    pg = b.new_page(viewport={"width": 1920, "height": 1080})
    pg.goto(f"file://{ROOT}/scripts/{PAGE}.html")
    pg.evaluate("window.ready")
    pg.evaluate("setTime(0)")
    return b, pg


def stills(times):
    os.makedirs(f"{ROOT}/frames", exist_ok=True)
    with sync_playwright() as p:
        b, pg = open_page(p)
        for t in times:
            pg.evaluate(f"setTime({t})")
            pg.screenshot(path=f"{ROOT}/frames/{PAGE}_{t:06.2f}.jpg", type="jpeg", quality=92)
        b.close()


def scene(name, t0, t1):
    os.makedirs(f"{ROOT}/scenes", exist_ok=True)
    tmp, out = f"{ROOT}/scenes/{name}.part.mp4", f"{ROOT}/scenes/{name}.mp4"
    f0, f1 = round(t0 * FPS), round(t1 * FPS)
    ff = subprocess.Popen(
        ["ffmpeg", "-y", "-v", "error", "-f", "image2pipe", "-framerate", str(FPS), "-c:v", "mjpeg", "-i", "-",
         "-vf", "scale=in_color_matrix=bt601:out_color_matrix=bt709:in_range=full:out_range=tv,format=yuv420p",
         "-c:v", "libx264", "-crf", "17", "-preset", "veryfast", "-pix_fmt", "yuv420p", "-r", str(FPS),
         "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-movflags", "+faststart", tmp],
        stdin=subprocess.PIPE)
    with sync_playwright() as p:
        b, pg = open_page(p)
        # warm-up: draw the first frame once and wait, so pictures are decoded and painted before the first frame that counts
        pg.evaluate(f"setTime({f0 / FPS})"); pg.wait_for_timeout(600); pg.screenshot(type="jpeg", quality=50); pg.wait_for_timeout(150)
        for f in range(f0, f1):
            pg.evaluate(f"setTime({f / FPS})")
            ff.stdin.write(pg.screenshot(type="jpeg", quality=92))
        b.close()
    ff.stdin.close()
    if ff.wait() != 0:
        sys.exit(f"ffmpeg failed for {name}")
    os.replace(tmp, out)
    print(name, f1 - f0, "frames")


if __name__ == "__main__":
    PAGE = sys.argv.pop(1)
    if sys.argv[1] == "stills":
        stills([float(x) for x in sys.argv[2:]])
    else:
        scene(sys.argv[2], float(sys.argv[3]), float(sys.argv[4]))

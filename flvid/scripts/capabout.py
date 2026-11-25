import json, os, sys
from playwright.sync_api import sync_playwright
P = os.environ.get("HTTPS_PROXY")
src = open("/home/claude/flvid/scripts/cap.py").read(); FIND = src.split('FIND = """', 1)[1].split('"""', 1)[0]
SHOTS = json.loads(sys.argv[1])   # {name: [scrollTop, {key: regex}]}
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox", "--hide-scrollbars", f"--proxy-server={P}"])
    pg = b.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=2).new_page()
    pg.goto("https://flow.google.com/about", wait_until="domcontentloaded", timeout=60000)
    try: pg.wait_for_load_state("networkidle", timeout=20000)
    except Exception: pass
    try: pg.get_by_role("button", name="OK, got it").first.click(timeout=4000)
    except Exception: print("no cookie button")
    pg.wait_for_timeout(1000); cur = 0
    for name, (y, keys) in SHOTS.items():
        while cur < y: cur = min(y, cur + 300); pg.evaluate(f"document.querySelector('main.aisandbox-content, main').scrollTo(0,{cur})"); pg.wait_for_timeout(120)
        while cur > y: cur = max(y, cur - 300); pg.evaluate(f"document.querySelector('main.aisandbox-content, main').scrollTo(0,{cur})"); pg.wait_for_timeout(120)
        pg.mouse.move(*json.loads(os.environ.get("MOUSE","[720,40]"))); pg.wait_for_timeout(2600); boxes = {}
        for k, rx in keys.items():
            r = pg.evaluate(FIND, [rx, 0, 900]); boxes[k] = None if not r else [[round(c[0], 1), round(c[1], 1), round(c[2], 1), round(c[3], 1)] for c in r]
        pg.screenshot(path=f"real/{name}.jpg", type="jpeg", quality=93)
        json.dump({"w": 1440, "h": 900, "y0": 0, "url": "https://flow.google.com/about", "boxes": boxes}, open(f"real/{name}.json", "w")); print(name, boxes)
    b.close()

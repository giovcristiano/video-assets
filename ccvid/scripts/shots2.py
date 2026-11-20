#!/usr/bin/env python3
"""Capture regions of real public pages at 2x, with the on-page positions of things the video points at."""
import json, os
from playwright.sync_api import sync_playwright
PROXY = os.environ.get("HTTPS_PROXY") or os.environ.get("https_proxy")
HIDE = """() => { for (const el of document.querySelectorAll('textarea,input')) { if ((el.placeholder||'').startsWith('Ask a question')) {
  let p = el; while (p && p !== document.body) { const s = getComputedStyle(p); if (s.position === 'fixed' || s.position === 'sticky') { p.style.display='none'; break; } p = p.parentElement; } } } }"""
JOBS = [
  dict(name="pricing", url="https://claude.com/pricing", clip=(0, 440, 1440, 1500), find={
      "free": "h3:has-text('Free'), h2:has-text('Free')", "pro": "text=/^Pro$/", "max": "text=/^Max$/", "ultra": "text=/^Ultra$/",
      "p17": "text=/^\\$17$/", "p100": "text=/^\\$100$/", "p200": "text=/^\\$200$/", "monthly": "text=/\\$20 if\\s+billed monthly/",
      "cc": "text=/^Claude Code$/", "freeusage": "text=/^Try Claude$/"}),
  dict(name="setup", url="https://code.claude.com/docs/en/setup", hide=True, anchor="text=System requirements", clip_h=760, find={
      "h": "h2:has-text('System requirements')", "mac": "text=macOS 13.0+", "win": "text=/Windows 10 1809\\+/", "ubu": "text=Ubuntu 20.04+", "ram": "text=/4 GB\\+ RAM/"}),
  dict(name="quick", url="https://code.claude.com/docs/en/quickstart", hide=True, anchor="h2:has-text('Step 1: Install Claude Code')", clip_h=1900, find={
      "h": "h2:has-text('Step 1: Install Claude Code')", "sh": "text=curl -fsSL https://claude.ai/install.sh | bash", "ps": "text=irm https://claude.ai/install.ps1 | iex",
      "maclbl": "text=macOS, Linux, WSL:", "pslbl": "text=Windows PowerShell:", "noprog": "text=/The install command shows no progress/", "auto": "text=/Native installations automatically update/",
      "ver": "text=/^claude --version$/"}),
  dict(name="home", url="https://code.claude.com/", clip=(0, 0, 1440, 900), find={
      "h1": "h1", "terminal": "text=/^Terminal$/", "web": "text=/^Web$/", "ios": "text=/^iOS$/", "android": "text=/^Android$/", "vscode": "text=/^VS Code$/",
      "jetbrains": "text=/^JetBrains$/", "slack": "text=/^Slack$/", "github": "text=/^GitHub$/", "other": "text=Other ways to use Claude Code:", "dl": "text=/^Download for/"}),
]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox", "--hide-scrollbars", f"--proxy-server={PROXY}"])
    ctx = b.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=2, color_scheme="light")
    import sys
    for j in JOBS:
        if len(sys.argv)>1 and j['name'] not in sys.argv[1:]: continue
        pg = ctx.new_page()
        pg.goto(j["url"], wait_until="domcontentloaded", timeout=60000)
        try: pg.wait_for_load_state("networkidle", timeout=20000)
        except Exception: pass
        pg.wait_for_timeout(1200)
        if j.get("hide"): pg.evaluate(HIDE)
        sy = lambda: pg.evaluate("window.scrollY")
        def box(sel):
            try:
                loc = pg.locator(sel).first
                bb = loc.bounding_box(timeout=3000)
                return None if not bb else [round(bb["x"], 1), round(bb["y"] + sy(), 1), round(bb["width"], 1), round(bb["height"], 1)]
            except Exception:
                return None
        if "clip" in j:
            x, y, w, h = j["clip"]
        else:
            a = box(j["anchor"]); x, y, w, h = 0, max(0, a[1] - 90), 1440, j["clip_h"]
        boxes = {}
        for k, sel in j["find"].items():
            bb = box(sel)
            boxes[k] = None if not bb else [bb[0] - x, round(bb[1] - y, 1), bb[2], bb[3]]
        # all matches for things that repeat across plan columns
        if j["name"] == "pricing":
            allcc = []
            for loc in pg.locator("text=/^Claude Code$/").all():
                bb = loc.bounding_box()
                if bb: allcc.append([round(bb["x"] - x, 1), round(bb["y"] + sy() - y, 1), round(bb["width"], 1), round(bb["height"], 1)])
            boxes["cc_all"] = allcc
            cards = pg.evaluate("""() => [...document.querySelectorAll('*')].filter(e => { const r = e.getBoundingClientRect(); const t = (e.innerText||''); return r.width > 380 && r.width < 480 && r.height > 900 && /^(Free|Pro|Max|Ultra)\\n/.test(t.trim()); }).map(e => { const r = e.getBoundingClientRect(); return [r.x, r.y + scrollY, r.width, r.height, e.innerText.trim().split('\\n')[0]] })""")
            boxes["cards"] = [[c[0] - x, round(c[1] - y, 1), c[2], c[3], c[4]] for c in cards]
        pg.screenshot(path=f"real/{j['name']}.jpg", type="jpeg", quality=93, full_page=True, clip={"x": x, "y": y, "width": w, "height": h})
        json.dump({"w": w, "h": h, "url": j["url"], "boxes": boxes}, open(f"real/{j['name']}.json", "w"))
        print(j["name"], (x, y, w, h), {k: v for k, v in boxes.items() if k not in ("cards", "cc_all")}, "cards", len(boxes.get("cards", [])), "cc", boxes.get("cc_all"))
        pg.close()
    b.close()

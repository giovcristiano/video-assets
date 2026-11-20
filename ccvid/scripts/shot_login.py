#!/usr/bin/env python3
"""Open the sign-in link the real CLI printed and screenshot the public page it lands on (no credentials are entered)."""
import os, re, sys, json
from playwright.sync_api import sync_playwright
txt = open("/home/claude/ccvid/real/login_screen3.txt").read()
i = txt.rfind("https://claude.com/cai/oauth/authorize")
chunk = txt[i:i + 1200]
url = re.match(r"(?:\S+\n?)+", chunk).group(0).replace("\n", "")
url = re.split(r"[\s│╭╰]", url)[0]
print("link length", len(url), "host+path:", url.split("?")[0], "| params:", sorted(p.split("=")[0] for p in url.split("?")[1].split("&")))
PROXY = os.environ.get("HTTPS_PROXY") or os.environ.get("https_proxy")
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox", "--hide-scrollbars", f"--proxy-server={PROXY}"])
    ctx = b.new_context(viewport={"width": 1440, "height": 810}, device_scale_factor=2, color_scheme="light")
    for name, u in (("login_oauth", url), ("login_plain", "https://claude.ai/login")):
        pg = ctx.new_page()
        try:
            r = pg.goto(u, wait_until="domcontentloaded", timeout=60000)
            try: pg.wait_for_load_state("networkidle", timeout=20000)
            except Exception: pass
            pg.wait_for_timeout(2500)
            print(name, "status", r.status if r else None, "| landed on:", pg.url.split("?")[0], "| title:", pg.title()[:70])
            pg.screenshot(path=f"real/{name}.jpg", type="jpeg", quality=93)
            body = pg.evaluate("document.body.innerText.slice(0,400)").replace("\n", " | ")
            print("   text:", body[:300])
        except Exception as e:
            print(name, "failed:", str(e)[:200])
        pg.close()
    b.close()

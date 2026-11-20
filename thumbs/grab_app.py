#!/usr/bin/env python3
"""Capture the real app from the first-app video (appvid/app/tally.html), large, for thumbnails: phone, desktop, empty phone."""
import json, importlib.util
from datetime import datetime, timezone, timedelta
from playwright.sync_api import sync_playwright
spec = importlib.util.spec_from_file_location("pgopen", "/home/claude/appvid/scripts/pgopen.py"); m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m); m.ensure()
dk = lambda n: (datetime(2026, 11, 20, tzinfo=timezone.utc) - timedelta(days=n)).strftime("%Y-%m-%d")
dh = lambda name, days: {"id": name, "name": name, "done": {dk(n): True for n in days}}
DEMO = [dh("Walk 20 minutes", range(1, 13)), dh("Read 10 pages", range(0, 6)), dh("No phone before 9am", [0, 1, 2, 4, 5]), dh("Stretch", range(0, 31)), dh("Write one page", range(1, 4))]
CLOCK = int(datetime(2026, 11, 19, 21, 0, tzinfo=timezone.utc).timestamp() * 1000)   # 8:00 am, Friday 20 November 2026, Melbourne
SHOTS = [("app_phone", 390, 760, 5, DEMO), ("app_desk", 1000, 600, 3, DEMO), ("app_empty", 390, 760, 5, []), ("app_desk_empty", 1000, 600, 3, [])]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--hide-scrollbars", "--no-sandbox", "--no-proxy-server", "--force-color-profile=srgb"])
    for name, w, h, dpr, data in SHOTS:
        ctx = b.new_context(viewport={"width": w, "height": h}, device_scale_factor=dpr, timezone_id="Australia/Melbourne", locale="en-AU"); pg = ctx.new_page()
        url = f"http://127.0.0.1:8777/app/tally.html?store=thumb&film=1&clock={CLOCK}"; pg.goto(url); pg.evaluate("d => localStorage.setItem('tally.thumb', JSON.stringify(d))", data); pg.goto(url); pg.wait_for_timeout(900)
        pg.screenshot(path=f"/home/claude/thumbs/img/{name}.png"); print(name, w * dpr, h * dpr); ctx.close()
    b.close()

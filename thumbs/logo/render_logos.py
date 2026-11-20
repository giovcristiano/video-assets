#!/usr/bin/env python3
"""Render the companies' own logo files (saved by logoprobe.py) to large transparent PNGs. No redrawing: only size and, for dark backgrounds, the ink colour change."""
import re, numpy as np
from PIL import Image
from playwright.sync_api import sync_playwright
D = "/home/claude/thumbs/logo/"
def page(svg, w, h, css=""): return f"<html><body style='margin:0;background:transparent'><div style='width:{w}px;height:{h}px;{css}'>{svg}</div></body></html>"
def trim(path, pad=0):
    im = Image.open(path).convert("RGBA"); a = np.array(im)[:, :, 3]; ys, xs = np.where(a > 8); im = im.crop((max(xs.min() - pad, 0), max(ys.min() - pad, 0), xs.max() + 1 + pad, ys.max() + 1 + pad)); im.save(path); return im.size
claude = open(D + "claude_0.svg").read(); claude = re.sub(r'class="[^"]*"', 'style="width:100%;height:100%;display:block"', claude, 1)
spark = re.sub(r'viewBox="[^"]*"', 'viewBox="0 0 126 125"', claude)
anth = open(D + "anthropic_3.svg").read()
oai = open(D + "oaic_logo.svg").read(); oai = oai[oai.index("<svg"):]; oai = re.sub(r'width="788" height="93"', 'style="width:100%;height:100%;display:block"', oai, 1)
jobs = [("claude_dark", page(claude, 2865, 625, "color:#F3F0E6"), 2865, 625), ("claude_light", page(claude, 2865, 625, "color:#141413"), 2865, 625), ("claude_spark", page(spark, 1512, 1500), 1512, 1500),
        ("anthropic_black", page(anth, 2860, 320), 2860, 320), ("anthropic_white", page(anth, 2860, 320, "filter:invert(1) brightness(1.08)"), 2860, 320),
        ("openai_full_black", page(oai, 3940, 465, "color:#000"), 3940, 465)]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"]); 
    for name, html, w, h in jobs:
        pg = b.new_page(viewport={"width": w, "height": h}); pg.set_content(html); pg.wait_for_timeout(500); pg.screenshot(path=D + name + ".png", omit_background=True); pg.close()
    b.close()
for name, *_ in jobs: print(name, trim(D + name + ".png", 4))
# OpenAI: keep only the first word (the wordmark) = everything left of the first wide gap
im = Image.open(D + "openai_full_black.png"); a = np.array(im)[:, :, 3]; cols = (a > 8).any(axis=0); gap = 0; cut = None
for x in range(len(cols)):
    gap = 0 if cols[x] else gap + 1
    if gap > 60 and cols[:x].any(): cut = x - gap; break
w = im.crop((0, 0, cut + 5, im.height)); w.save(D + "openai_black.png"); arr = np.array(w); arr[:, :, :3] = 255; Image.fromarray(arr).save(D + "openai_white.png"); print("openai wordmark", w.size, "cut", cut)

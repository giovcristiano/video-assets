#!/usr/bin/env python3
"""logoprobe.py name=url ... : open each page once, list logo-like <svg>/<img> near the top, save their markup/URL to logo/<name>_<i>.(svg|txt) for hi-res rendering."""
import os, sys, json
from playwright.sync_api import sync_playwright
PROXY = os.environ.get("HTTPS_PROXY") or os.environ.get("https_proxy")
JS = """() => { const out=[]; for (const el of document.querySelectorAll('svg, img')) { const r=el.getBoundingClientRect(); if (r.width<14||r.height<10||r.top>130||r.top<-5||r.width>520) continue;
  const cs=getComputedStyle(el); out.push({tag:el.tagName.toLowerCase(), x:Math.round(r.left), y:Math.round(r.top), w:Math.round(r.width), h:Math.round(r.height), src:el.currentSrc||el.getAttribute('src')||'', alt:el.getAttribute('alt')||el.getAttribute('aria-label')||'', color:cs.color, fill:cs.fill, html: el.tagName.toLowerCase()==='svg' ? el.outerHTML : ''}); } return out; }"""
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox", "--hide-scrollbars", f"--proxy-server={PROXY}"])
    for a in sys.argv[1:]:
        name, url = a.split("=", 1); ctx = b.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=2)
        try:
            pg = ctx.new_page(); r = pg.goto(url, wait_until="domcontentloaded", timeout=45000); pg.wait_for_timeout(3500); st = r.status if r else None
            items = pg.evaluate(JS); print(f"== {name} {url} status {st} title {pg.title()[:60]!r} items {len(items)}")
            for i, it in enumerate(items[:14]):
                if it["html"]: open(f"logo/{name}_{i}.svg", "w").write(it["html"])
                print(f"   {i} {it['tag']} at {it['x']},{it['y']} {it['w']}x{it['h']} alt={it['alt'][:30]!r} color={it['color']} src={it['src'][:110]!r} svglen={len(it['html'])}")
            pg.screenshot(path=f"logo/{name}_page.jpg", type="jpeg", quality=70, clip={"x": 0, "y": 0, "width": 1440, "height": 200})
        except Exception as e: print(f"== {name} FAILED {str(e)[:160]}")
        ctx.close()
    b.close()

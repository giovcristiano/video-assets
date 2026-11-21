"""Tycoon Media channel art: shared fonts, page template, renderer.  Used by pfp.py (profile pictures) and banner.py (banners)."""
import math, os
from pathlib import Path
B = Path('/home/claude/brand'); NM = B / 'node_modules'; PH = Path('/home/claude/spacex/rm/public/a/photos')
def _f(p): return f"url('file://{NM}/{p}') format('woff2')"
FONTS = ''.join(f"@font-face{{font-family:{n};src:{_f(p)};{x}}}" for n, p, x in [
    ('Arch', '@fontsource-variable/archivo/files/archivo-latin-standard-normal.woff2', 'font-weight:100 900;font-stretch:62% 125%'),
    ('News', '@fontsource-variable/newsreader/files/newsreader-latin-standard-normal.woff2', 'font-weight:200 800'),
    ('NewsI', '@fontsource-variable/newsreader/files/newsreader-latin-standard-italic.woff2', 'font-weight:200 800'),
    ('Bodoni', '@fontsource-variable/bodoni-moda/files/bodoni-moda-latin-standard-normal.woff2', 'font-weight:400 900'),
    ('Play', '@fontsource/playfair-display/files/playfair-display-latin-800-normal.woff2', 'font-weight:800'),
    ('Corm', '@fontsource/cormorant-garamond/files/cormorant-garamond-latin-700-italic.woff2', 'font-weight:700;font-style:italic'),
    ('CormR', '@fontsource/cormorant-garamond/files/cormorant-garamond-latin-600-normal.woff2', 'font-weight:600'),
    ('CormI', '@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-italic.woff2', 'font-weight:500;font-style:italic'),
    ('Anton', '@fontsource/anton/files/anton-latin-400-normal.woff2', ''),
    ('Lime', '@fontsource/limelight/files/limelight-latin-400-normal.woff2', ''),
    ('Poiret', '@fontsource/poiret-one/files/poiret-one-latin-400-normal.woff2', ''),
    ('Plex', '@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2', 'font-weight:500'),
    ('Schib', '@fontsource/schibsted-grotesk/files/schibsted-grotesk-latin-800-normal.woff2', 'font-weight:800'),
    ('SchibR', '@fontsource/schibsted-grotesk/files/schibsted-grotesk-latin-500-normal.woff2', 'font-weight:500'),
])
# text with data-cx/data-cy is centred on its INK (canvas measureText), not its em box
JS = """
async function go(){ await document.fonts.ready;
  for (const t of document.querySelectorAll('[data-cx]')) { const cs = getComputedStyle(t); const font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    await document.fonts.load(font, t.textContent); const c = document.createElement('canvas').getContext('2d'); c.font = font; if (t.dataset.st) c.fontStretch = t.dataset.st; c.letterSpacing = cs.letterSpacing === 'normal' ? '0px' : cs.letterSpacing;
    const m = c.measureText(t.textContent); const cx = +t.dataset.cx, cy = +t.dataset.cy;
    const x = cx - (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2, y = cy + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2;
    if (t.tagName === 'text') { t.setAttribute('x', x); t.setAttribute('y', y); } else { t.style.left = x + 'px'; t.style.top = (y - m.fontBoundingBoxAscent) + 'px'; } }
  document.body.dataset.ready = '1'; }
go();
"""
GRAIN = '<filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="table" tableValues="0 {a}"/></feComponentTransfer></filter>'
def page(w, h, svg, bg='#000', css=''):
    return (f"<!doctype html><html><head><meta charset=utf-8><style>{FONTS} html,body{{margin:0;width:{w}px;height:{h}px;overflow:hidden;background:{bg}}} svg{{display:block}} {css}</style></head>"
            f"<body><svg xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' width='{w}' height='{h}' viewBox='0 0 {w} {h}'>{svg}</svg><script>{JS}</script></body></html>")
def render(jobs, w, h):
    """jobs: [(html, out_png)]"""
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(viewport={'width': w, 'height': h}, device_scale_factor=1)
        for html, out in jobs:
            f = Path(out).with_suffix('.html'); f.write_text(html); pg.goto('file://' + str(f)); pg.wait_for_function("document.body.dataset.ready === '1'", timeout=60000); pg.wait_for_timeout(150)
            pg.screenshot(path=str(out), omit_background=False)
        b.close()
def rosette(cx, cy, R, A, k, n, sw, col, op=1.0, steps=2400):
    """guilloche band: n phase-shifted sine rings r = R + A sin(k th + 2 pi j / n)"""
    o = []
    for j in range(n):
        ph = 2 * math.pi * j / n; pts = []
        for s in range(steps + 1):
            th = 2 * math.pi * s / steps; r = R + A * math.sin(k * th + ph); pts.append(f'{cx + r * math.cos(th):.1f},{cy + r * math.sin(th):.1f}')
        o.append(f'<path d="M{" L".join(pts)}Z" fill="none" stroke="{col}" stroke-width="{sw}" opacity="{op}"/>')
    return ''.join(o)
def waveband(x0, x1, y, A, per, n, sw, col, op=1.0, step=4):
    """guilloche strip: n phase-shifted sine lines between x0 and x1"""
    o = []
    for j in range(n):
        ph = 2 * math.pi * j / n; pts = [f'{x:.1f},{y + A * math.sin(2 * math.pi * x / per + ph) * (0.55 + 0.45 * math.cos(2 * math.pi * x / (per * 7.3))):.1f}' for x in range(int(x0), int(x1) + 1, step)]
        o.append(f'<path d="M{" L".join(pts)}" fill="none" stroke="{col}" stroke-width="{sw}" opacity="{op}"/>')
    return ''.join(o)
LIGHT = '<radialGradient id="lt" cx="50%" cy="36%" r="72%"><stop offset="0" stop-color="#26262a"/><stop offset=".55" stop-color="#141416"/><stop offset="1" stop-color="#0a0a0b"/></radialGradient>'
YEL = '#FFE04A'; INK = '#141414'; OFF = '#F4F3EF'

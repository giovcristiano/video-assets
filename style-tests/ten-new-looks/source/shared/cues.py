#!/usr/bin/env python3
"""Print a style's STYLE.sfx cue list as JSON (loads the page in headless Chrome)."""
import sys, json, pathlib
from playwright.sync_api import sync_playwright
sd = pathlib.Path(sys.argv[1]).resolve()
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/local/bin/google-chrome', args=['--no-sandbox', '--allow-file-access-from-files'])
    pg = b.new_page(); pg.goto((sd / 'index.html').as_uri() + '?render=1')
    pg.wait_for_function('!!window.__draw', polling=200, timeout=120000)
    print(json.dumps(pg.evaluate('window.STYLE.sfx||[]'))); b.close()

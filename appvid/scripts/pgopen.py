"""Shared page opener: pages are served over http://127.0.0.1 so the real app can run live inside them (same origin), clock in Melbourne time."""
import socket, subprocess, time
ROOT = "/home/claude/appvid"; PORT = 8777
ARGS = ["--force-device-scale-factor=1", "--hide-scrollbars", "--disable-lcd-text", "--font-render-hinting=none", "--force-color-profile=srgb", "--no-sandbox", "--no-proxy-server"]
def ensure():
    s = socket.socket()
    try:
        s.settimeout(.3); s.connect(("127.0.0.1", PORT)); s.close(); return
    except OSError:
        s.close()
    subprocess.Popen(["python3", "-m", "http.server", str(PORT), "--bind", "127.0.0.1", "--directory", ROOT], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, start_new_session=True)
    for _ in range(40):
        time.sleep(.1)
        try:
            c = socket.create_connection(("127.0.0.1", PORT), .3); c.close(); return
        except OSError:
            pass
    raise SystemExit("local server did not start")
def open_page(p, page, errs=None):
    ensure()
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=ARGS)
    pg = b.new_page(viewport={"width": 1920, "height": 1080}, timezone_id="Australia/Melbourne", locale="en-AU")
    if errs is not None: pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(f"http://127.0.0.1:{PORT}/scripts/{page}.html")
    return b, pg

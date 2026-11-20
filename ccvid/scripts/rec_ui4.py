#!/usr/bin/env python3
"""Real Claude Code interface with the child process cut off from the network (its proxy variables point at a closed local port),
so the placeholder key cannot be sent anywhere. Local interface only; no prompt is submitted."""
import sys, os
sys.path.insert(0, "/home/claude/ccvid/scripts")
from rec import Rec
H = "/home/gio"; P = H + "/my-first-app"; os.makedirs(P, exist_ok=True)
DEAD = "http://127.0.0.1:9"
ENV = {"HOME": H, "PATH": "/opt/node22/bin:/usr/local/bin:/usr/bin:/bin", "TERM": "xterm-256color", "COLORTERM": "truecolor",
       "LANG": "C.UTF-8", "LC_ALL": "C.UTF-8", "PS1": r"\w $ ", "SHELL": "/bin/bash", "USER": "gio",
       "ANTHROPIC_API_KEY": "placeholder-not-a-real-key", "DISABLE_AUTOUPDATER": "1", "DISABLE_TELEMETRY": "1", "CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC": "1",
       "HTTPS_PROXY": DEAD, "HTTP_PROXY": DEAD, "https_proxy": DEAD, "http_proxy": DEAD, "ALL_PROXY": DEAD}
if __name__ == "__main__":
    r = Rec(["/bin/bash", "--norc", "--noprofile", "-i"], ENV, P, cols=96, rows=30)
    def tail(n=1500): return " ".join(r.text()[-n:].split())
    def step(name, keys=None, idle=2.0, show=420):
        if keys is not None: r.mark("key_" + name); r.key(keys)
        r.wait_idle(idle, 25); r.mark(name); print(f"--- {name}:", tail()[-show:])
    r.wait_idle(0.6, 10); r.mark("start"); r.pump(0.5)
    r.type("claude", cps=10); r.pump(0.4); r.key(b"\r"); r.mark("run")
    step("trust")
    step("main", b"\x1b[B\r", idle=5.0, show=1000)
    step("later", None, idle=6.0, show=500)
    r.save("ui_off")
    r.key(b"\x03"); r.pump(0.4); r.key(b"\x03"); r.pump(0.8)

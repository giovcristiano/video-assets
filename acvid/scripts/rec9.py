#!/usr/bin/env python3
"""Real Claude Code interface (local UI only), child process cut off from the network: its proxy variables point at a closed
local port and the key is a placeholder, so nothing can be sent anywhere. No prompt is submitted to a model."""
import sys, os, json
sys.path.insert(0, "/home/claude/acvid/scripts")
from rec import Rec
H = "/home/gio"; P = H + "/my-first-app"
DEAD = "http://127.0.0.1:9"
ENV = {"HOME": H, "PATH": "/opt/node22/bin:/usr/local/bin:/usr/bin:/bin", "TERM": "xterm-256color", "COLORTERM": "truecolor",
       "LANG": "C.UTF-8", "LC_ALL": "C.UTF-8", "PS1": r"\w $ ", "SHELL": "/bin/bash", "USER": "gio",
       "ANTHROPIC_API_KEY": "placeholder-not-a-real-key", "DISABLE_AUTOUPDATER": "1", "DISABLE_TELEMETRY": "1", "CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC": "1",
       "HTTPS_PROXY": DEAD, "HTTP_PROXY": DEAD, "https_proxy": DEAD, "http_proxy": DEAD, "ALL_PROXY": DEAD}
ESC = b"\x1b"; DOWN = b"\x1b[B"; UP = b"\x1b[A"; RIGHT = b"\x1b[C"; LEFT = b"\x1b[D"; TAB = b"\t"; ENTER = b"\r"

def session(cols=96, rows=30):
    r = Rec(["/bin/bash", "--norc", "--noprofile", "-i"], ENV, P, cols=cols, rows=rows)
    r.wait_idle(0.6, 10); r.mark("start"); r.pump(0.5)
    return r

def tail(r, n=2500): return " ".join(r.text()[-n:].split())

def step(r, name, keys=None, idle=1.5, show=600, typed=None, cps=12):
    if typed is not None:
        r.mark("type_" + name); r.type(typed, cps=cps); r.mark("typed_" + name); r.wait_idle(0.5, 5)
    if keys is not None:
        r.mark("key_" + name); r.key(keys)
    r.wait_idle(idle, 25); r.mark(name); print(f"--- {name}:", tail(r)[-show:], flush=True)

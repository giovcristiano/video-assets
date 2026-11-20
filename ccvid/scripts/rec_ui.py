#!/usr/bin/env python3
"""Look at Claude Code's real main screen without an account: offline, with a placeholder key that is never sent anywhere.
Only local interface is recorded (welcome screen, command menu, mode switch). No prompt is submitted."""
import sys
sys.path.insert(0, "/home/claude/ccvid/scripts")
from rec import Rec
H = "/home/claude/ccvid/demo/home4"
env = {"HOME": H, "PATH": "/opt/node22/bin:/usr/local/bin:/usr/bin:/bin", "TERM": "xterm-256color", "COLORTERM": "truecolor",
       "LANG": "C.UTF-8", "LC_ALL": "C.UTF-8", "PS1": r"\w $ ", "SHELL": "/bin/bash", "USER": "gio",
       "ANTHROPIC_API_KEY": "placeholder-not-a-real-key", "DISABLE_AUTOUPDATER": "1", "DISABLE_TELEMETRY": "1"}
r = Rec(["/bin/bash", "--norc", "--noprofile", "-i"], env, H + "/recipes-app", cols=96, rows=30)
r.wait_idle(0.6, 10); r.mark("start"); r.pump(0.5)
r.type("claude", cps=10); r.pump(0.4); r.key(b"\r"); r.mark("run")
shots = []
def snap(name):
    r.wait_idle(2.5, 30); r.mark(name)
    t = r.text()
    shots.append((name, t[-1500:]))
for i in range(6):
    snap(f"s{i}")
    last = shots[-1][1][-700:]
    print(f"--- screen {i}:", " ".join(last.split())[-420:])
    if "Tips for getting started" in last or "for shortcuts" in last or "/help" in last and "Try" in last:
        break
    r.key(b"\r")        # accept the default option on each first-run dialog
r.save("ui_probe")
r.key(b"\x03"); r.pump(0.4); r.key(b"\x03"); r.pump(0.8)

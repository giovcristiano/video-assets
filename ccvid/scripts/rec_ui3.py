#!/usr/bin/env python3
"""Second launch in the same sandbox home (first-run choices already saved): trust the sample folder I created, reach the real main screen,
and look at local interface only: the prompt box, the / menu, shift+tab modes, the ? shortcuts. No prompt is submitted."""
import sys, re, os
sys.path.insert(0, "/home/claude/ccvid/scripts")
from rec import Rec
H = "/home/claude/ccvid/demo/home5"
P = H + "/my-first-app"
os.makedirs(P, exist_ok=True)
env = {"HOME": H, "PATH": "/opt/node22/bin:/usr/local/bin:/usr/bin:/bin", "TERM": "xterm-256color", "COLORTERM": "truecolor",
       "LANG": "C.UTF-8", "LC_ALL": "C.UTF-8", "PS1": r"\w $ ", "SHELL": "/bin/bash", "USER": "gio",
       "ANTHROPIC_API_KEY": "placeholder-not-a-real-key", "DISABLE_AUTOUPDATER": "1", "DISABLE_TELEMETRY": "1", "CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC": "1"}
r = Rec(["/bin/bash", "--norc", "--noprofile", "-i"], env, P, cols=96, rows=30)
r.wait_idle(0.6, 10); r.mark("start"); r.pump(0.5)
r.type("claude", cps=10); r.pump(0.4); r.key(b"\r"); r.mark("run")
def tail(n=1400):
    return " ".join(r.text()[-n:].split())
def step(name, keys=None, idle=2.0, show=420):
    if keys is not None:
        r.mark("key_" + name); r.key(keys)
    r.wait_idle(idle, 25); r.mark(name)
    print(f"--- {name}:", tail()[-show:])
step("trust")
step("main", b"\x1b[B\r", idle=3.5, show=900)      # Down, Enter = "Yes, I trust this folder"
step("slash", b"/", show=1100)
step("slash_gone", b"\x7f")
step("mode1", b"\x1b[Z", show=260)
step("mode2", b"\x1b[Z", show=260)
step("mode3", b"\x1b[Z", show=260)
step("mode4", b"\x1b[Z", show=260)
step("help", b"?", show=900)
step("help_gone", b"\x7f", show=200)
r.save("ui_main")
open("/home/claude/ccvid/real/ui_main.txt", "w").write(r.text())
r.key(b"\x03"); r.pump(0.4); r.key(b"\x03"); r.pump(0.8)

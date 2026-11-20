#!/usr/bin/env python3
"""Reach Claude Code's real main screen offline: placeholder key (never sent anywhere, no network variables), accept it locally.
Only local interface is looked at. No prompt is submitted."""
import sys, re
sys.path.insert(0, "/home/claude/ccvid/scripts")
from rec import Rec
H = "/home/claude/ccvid/demo/home5"
env = {"HOME": H, "PATH": "/opt/node22/bin:/usr/local/bin:/usr/bin:/bin", "TERM": "xterm-256color", "COLORTERM": "truecolor",
       "LANG": "C.UTF-8", "LC_ALL": "C.UTF-8", "PS1": r"\w $ ", "SHELL": "/bin/bash", "USER": "gio",
       "ANTHROPIC_API_KEY": "placeholder-not-a-real-key", "DISABLE_AUTOUPDATER": "1", "DISABLE_TELEMETRY": "1", "CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC": "1"}
r = Rec(["/bin/bash", "--norc", "--noprofile", "-i"], env, H + "/recipes-app", cols=96, rows=30)
r.wait_idle(0.6, 10); r.mark("start"); r.pump(0.5)
r.type("claude", cps=10); r.pump(0.4); r.key(b"\r"); r.mark("run")
def tail(n=900):
    return " ".join(r.text()[-n:].split())
seen = 0
for i in range(9):
    r.wait_idle(2.5, 30); r.mark(f"s{i}")
    t = tail()
    print(f"--- screen {i}:", t[-380:])
    new = r.text()[seen:]; seen = len(r.text())
    if "Do you want to use this API key" in new or "DoyouwanttousethisAPIkey" in new.replace(" ", ""):
        r.key(b"\x1b[A"); r.pump(0.6); r.key(b"\r"); print("   -> chose Yes"); continue
    if "login method" in new or "Selectloginmethod" in new.replace(" ", ""):
        print("   -> still asks to log in; stopping"); break
    if "shortcuts" in new or "Try \"" in new or "Tipsforgettingstarted" in new.replace(" ", "") or "/help" in new:
        print("   -> main screen reached"); break
    r.key(b"\r")
r.save("ui_probe2")
open("/home/claude/ccvid/real/ui_probe2.txt", "w").write(r.text()[-6000:])
r.key(b"\x03"); r.pump(0.4); r.key(b"\x03"); r.pump(0.8)

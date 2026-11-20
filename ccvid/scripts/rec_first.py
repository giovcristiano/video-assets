#!/usr/bin/env python3
"""Real session, no installer and no network settings: version check, new folder, first launch of the already-installed CLI."""
import sys
sys.path.insert(0, "/home/claude/ccvid/scripts")
from rec import Rec
H = "/home/claude/ccvid/demo/home2"
env = {"HOME": H, "PATH": "/opt/node22/bin:/usr/local/bin:/usr/bin:/bin", "TERM": "xterm-256color", "COLORTERM": "truecolor",
       "LANG": "C.UTF-8", "LC_ALL": "C.UTF-8", "PS1": r"\w $ ", "SHELL": "/bin/bash", "USER": "gio"}
r = Rec(["/bin/bash", "--norc", "--noprofile", "-i"], env, H, cols=96, rows=26)
r.wait_idle(0.6, 10); r.mark("start"); r.pump(0.8)
r.mark("type_version"); r.type("claude --version", cps=13); r.mark("typed_version"); r.pump(0.4); r.key(b"\r"); r.wait_idle(1.0, 30); r.mark("version_done")
r.pump(1.0)
r.mark("type_mkdir"); r.type("mkdir my-first-app && cd my-first-app", cps=15); r.mark("typed_mkdir"); r.pump(0.4); r.key(b"\r"); r.wait_idle(0.8, 10); r.mark("mkdir_done")
r.pump(0.8)
r.mark("type_claude"); r.type("claude", cps=10); r.mark("typed_claude"); r.pump(0.5); r.key(b"\r"); r.mark("run_claude")
r.wait_idle(3.0, 45); r.mark("screen1"); r.pump(2.0)
open("/home/claude/ccvid/real/first_screen1.txt", "w").write(r.text()[-5000:])
r.save("first_a")
r.key(b"\r"); r.mark("key_enter1"); r.wait_idle(3.0, 30); r.mark("screen2"); r.pump(2.0)
open("/home/claude/ccvid/real/first_screen2.txt", "w").write(r.text()[-5000:])
r.save("first")
r.key(b"\x03"); r.pump(0.5); r.key(b"\x03"); r.pump(1.0)

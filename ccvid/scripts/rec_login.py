#!/usr/bin/env python3
"""Same real first-launch session as before, plus choosing the first login option, to record what the sign-in step shows."""
import sys
sys.path.insert(0, "/home/claude/ccvid/scripts")
from rec import Rec
H = "/home/claude/ccvid/demo/home3"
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
r.key(b"\r"); r.mark("key_enter1"); r.wait_idle(3.0, 30); r.mark("screen2"); r.pump(2.0)
n0 = len(r.buf)
r.key(b"\r"); r.mark("key_enter2"); r.wait_idle(6.0, 40); r.mark("screen3"); r.pump(2.0)
open("/home/claude/ccvid/real/login_screen3.txt", "w").write(r.text()[-3000:])
r.save("first2")
import re, base64
print("events after choosing option 1:")
for t, d in r.events:
    if t >= r.marks["key_enter2"]:
        b = base64.b64decode(d)
        txt = re.sub(rb"\x1b\[[0-9;?]*[ -/]*[@-~]|\x1b\][^\x07]*\x07|\x1b[=>78]", b"", b).decode("utf-8", "replace").replace("\n", "\\n").replace("\r", "")
        print("%7.3f %5d  %s" % (t, len(b), re.sub(r"(code_challenge|state|client_id)=[^&\s]+", r"\1=…", txt)[:150]))
r.key(b"\x03"); r.pump(0.5); r.key(b"\x03"); r.pump(1.0)

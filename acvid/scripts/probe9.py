import sys; sys.path.insert(0, "/home/claude/acvid/scripts")
from rec9 import *
r = session()
step(r, "launch", typed="claude", keys=ENTER, idle=6.0, show=1500)
for cmd in ["/model", "/effort", "/skills", "/hooks", "/permissions", "/mcp", "/context"]:
    step(r, cmd.strip('/'), typed=cmd, keys=ENTER, idle=3.0, show=1800)
    r.key(ESC); r.wait_idle(1.0, 5)
r.save("probe9")
r.key(b"\x03"); r.pump(0.4); r.key(b"\x03"); r.pump(0.8)

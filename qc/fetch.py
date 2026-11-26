"""Download finished generations from a saved status JSON, named by <dir>/sessions.txt and <dir>/tts_sessions.txt.
   python3 fetch.py <status.json> <video dir> <out dir>"""
import json, sys, subprocess, os
status, vdir, out = sys.argv[1], sys.argv[2], sys.argv[3]
names = {}
for f, kind in (("sessions.txt", "png"), ("tts_sessions.txt", "mp3")):
    p = os.path.join(vdir, f)
    if os.path.exists(p):
        for line in open(p):
            q = line.split()
            if len(q) >= 2:
                names[q[1]] = (q[0], kind)
os.makedirs(out, exist_ok=True)
for g in json.load(open(status))["generations"]:
    u = g.get("content_url")
    if g["status"] != "completed" or not u:
        print("not ready", g["id"], g["status"]); continue
    sid = u.split("/content_generation/")[1].split("/")[0]
    if sid not in names:
        print("unknown session", sid); continue
    n, kind = names[sid]
    dst = os.path.join(out, f"{n}.{kind}")
    if not os.path.exists(dst):
        subprocess.run(["curl", "-sS", "-o", dst, u], check=True)
    print("ok", n)

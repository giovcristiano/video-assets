#!/usr/bin/env python3
"""lfs_verify.py <worktree> <branch> <file> [file...] : prove each pushed LFS file is really on GitHub. Moves the local stored copy aside, downloads the file back from GitHub, and compares its SHA-256 with the working file."""
import hashlib, os, shutil, subprocess, sys
wt, branch, files = sys.argv[1], sys.argv[2], sys.argv[3:]
common = subprocess.check_output(["git", "-C", wt, "rev-parse", "--git-common-dir"], text=True).strip(); common = common if os.path.isabs(common) else os.path.join(wt, common)
hold = "/home/claude/audit/lfs_hold"; os.makedirs(hold, exist_ok=True); ok = True
def sha(p):
    h = hashlib.sha256()
    with open(p, "rb") as f:
        for b in iter(lambda: f.read(1 << 22), b""): h.update(b)
    return h.hexdigest()
for f in files:
    oid = sha(os.path.join(wt, f)); obj = os.path.join(common, "lfs", "objects", oid[:2], oid[2:4], oid); held = os.path.join(hold, oid)
    if not os.path.exists(obj): print("NOT STORED LOCALLY", f); ok = False; continue
    shutil.move(obj, held)
    r = subprocess.run(["git", "-C", wt, "lfs", "fetch", "origin", branch, "-I", f], capture_output=True, text=True)
    good = os.path.exists(obj) and sha(obj) == oid
    if good: os.remove(held)
    else: shutil.move(held, obj); ok = False
    print(("DOWNLOADED BACK, HASH MATCHES " if good else "FAILED ") + f, oid[:16], os.path.getsize(os.path.join(wt, f)), (r.stderr or "")[-160:] if not good else "")
sys.exit(0 if ok else 1)

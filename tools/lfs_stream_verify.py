#!/usr/bin/env python3
"""lfs_stream_verify.py <repo_url> <oid> <size> [max_bytes] : ask GitHub's LFS batch API for the object and hash it while streaming (no disk). Prints MATCH/MISMATCH."""
import hashlib, json, subprocess, sys, urllib.request, os, ssl
url, oid, size = sys.argv[1], sys.argv[2], int(sys.argv[3]); cap = int(sys.argv[4]) if len(sys.argv) > 4 else None
body = json.dumps({"operation": "download", "transfers": ["basic"], "objects": [{"oid": oid, "size": size}]}).encode()
cred = subprocess.run(["git", "credential", "fill"], input=f"protocol=https\nhost=github.com\n\n", capture_output=True, text=True).stdout
kv = dict(l.split("=", 1) for l in cred.splitlines() if "=" in l)
H = {"Accept": "application/vnd.git-lfs+json", "Content-Type": "application/vnd.git-lfs+json"}
if kv.get("password"):
    import base64; H["Authorization"] = "Basic " + base64.b64encode(f"{kv.get('username','x')}:{kv['password']}".encode()).decode()
ctx = ssl.create_default_context(cafile=os.path.expanduser("~/.ccr/ca-bundle.crt")) if os.path.exists(os.path.expanduser("~/.ccr/ca-bundle.crt")) else None
req = urllib.request.Request(url.rstrip("/") + ".git/info/lfs/objects/batch", data=body, headers=H, method="POST")
r = json.load(urllib.request.urlopen(req, context=ctx, timeout=60)); o = r["objects"][0]
if "error" in o: print("ERROR", o["error"]); sys.exit(1)
d = o["actions"]["download"]; rq = urllib.request.Request(d["href"], headers=d.get("header", {}))
h = hashlib.sha256(); n = 0
with urllib.request.urlopen(rq, context=ctx, timeout=120) as f:
    while True:
        b = f.read(1 << 20)
        if not b: break
        h.update(b); n += len(b)
        if cap and n >= cap: print("PARTIAL OK", n, "bytes readable"); sys.exit(0)
print(("MATCH" if h.hexdigest() == oid and n == size else "MISMATCH"), n, h.hexdigest()[:16])
sys.exit(0 if h.hexdigest() == oid else 1)

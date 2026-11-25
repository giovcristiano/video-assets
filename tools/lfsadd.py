#!/usr/bin/env python3
"""lfsadd.py <src file> <worktree> <name in worktree> : move a big file straight into the LFS object store (no copy) and write its pointer.
Prints oid and size. The source file is MOVED."""
import hashlib, os, sys
src, wt, name = sys.argv[1:4]
h = hashlib.sha256(); n = 0
with open(src, 'rb') as f:
    for b in iter(lambda: f.read(8 << 20), b''): h.update(b); n += len(b)
oid = h.hexdigest(); store = f"/home/claude/video-assets/.git/lfs/objects/{oid[:2]}/{oid[2:4]}"; os.makedirs(store, exist_ok=True)
dst = f"{store}/{oid}"
if not os.path.exists(dst): os.rename(src, dst)
dest = os.path.join(wt, name); os.makedirs(os.path.dirname(dest), exist_ok=True)
open(dest, 'w').write(f"version https://git-lfs.github.com/spec/v1\noid sha256:{oid}\nsize {n}\n")
print(oid, n)

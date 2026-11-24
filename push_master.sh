#!/bin/bash
# Push one finished video to the earnd-masters branch and confirm GitHub stores it.   ./push_master.sh <file in out_full>
set -e; f=$(basename "$1"); cd /home/claude/earnd-git/masters
mv -f "/home/claude/earn/out_full/$f" "./$f" && ln -f "./$f" "/home/claude/earn/out_full/$f"
python3 /home/claude/earn/masters_readme.py | grep -F "$f"
git add README.md "$f"; git commit -q -m "earnd masters: $f

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01AvzhmtgYdjZLm8u8BHHkn1"
git -c push.negotiate=true push origin earnd-masters 2>&1 | tr '\r' '\n' | grep -v "^$" | tail -2
python3 - "$f" <<'P'
import json, subprocess, sys, re
t = open('.git/lfs/objects/../../../' + sys.argv[1], 'rb').read(200) if False else None
oid = subprocess.run(['git', 'lfs', 'ls-files', '-l'], capture_output=True, text=True).stdout
line = [l for l in oid.splitlines() if l.endswith(sys.argv[1])][0]; o = line.split()[0]
import os; sz = os.path.getsize(sys.argv[1])
body = json.dumps({"operation": "download", "transfers": ["basic"], "objects": [{"oid": o, "size": sz}]})
r = subprocess.run(['curl', '-s', '-m', '60', '-X', 'POST', '-H', 'Accept: application/vnd.git-lfs+json', '-H', 'Content-Type: application/vnd.git-lfs+json', '-d', body, 'https://github.com/giovcristiano/video-assets.git/info/lfs/objects/batch'], capture_output=True, text=True)
ob = json.loads(r.stdout)['objects'][0]; print(sys.argv[1], 'STORED' if 'download' in ob.get('actions', {}) else ob.get('error'))
P
rm -rf .git/lfs/objects/*   # the pushed copy is on GitHub; keep disk free (the working file stays for the README hash)

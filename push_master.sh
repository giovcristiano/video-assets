#!/bin/bash
# Push one finished video to the earnd-masters branch of giovcristiano/video-assets and confirm GitHub stores it.
#   ./push_master.sh <file name in out_full/>
# Works from any copy of the kit: makes a light checkout of earnd-masters next to the kit the first time (LFS pointers only, a few hundred KB).
# The repo must be attached to the chat with push access first. GitHub refuses LFS files over 2 GB.
set -e; HERE=$(cd "$(dirname "$0")"; pwd); f=$(basename "$1"); MASTERS=${MASTERS:-$HERE/../earnd-masters-checkout}
if [ ! -d "$MASTERS/.git" ]; then
  mkdir -p "$MASTERS"; cd "$MASTERS"; git init -q -b earnd-masters; git remote add origin https://github.com/giovcristiano/video-assets
  git lfs install --local >/dev/null; GIT_LFS_SKIP_SMUDGE=1 git fetch -q --depth 1 origin earnd-masters; GIT_LFS_SKIP_SMUDGE=1 git checkout -q -B earnd-masters FETCH_HEAD
fi
cd "$MASTERS"; git config user.name >/dev/null || git config user.name "Claude"; git config user.email >/dev/null || git config user.email "noreply@anthropic.com"
[ "$(stat -c %s "$HERE/out_full/$f")" -lt 2000000000 ] || { echo "$f is over 2 GB: GitHub LFS will refuse it. Re-encode with a higher EARND_CRF."; exit 1; }
if [ -e "./$f" ] && [ "$HERE/out_full/$f" -ef "./$f" ]; then :; else mv -f "$HERE/out_full/$f" "./$f" && ln -f "./$f" "$HERE/out_full/$f"; fi   # already the same file (re-push of a rebuilt file): nothing to move
python3 "$HERE/masters_readme.py" | grep -F "$f"
git add README.md "$f"; git commit -q -m "earnd masters: $f

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01AvzhmtgYdjZLm8u8BHHkn1"
git -c push.negotiate=true push origin earnd-masters 2>&1 | tr '\r' '\n' | grep -v "^$" | tail -2
python3 - "$f" <<'P'
import json, subprocess, sys, os
line = [l for l in subprocess.run(['git', 'lfs', 'ls-files', '-l'], capture_output=True, text=True).stdout.splitlines() if l.endswith(sys.argv[1])][0]
body = json.dumps({"operation": "download", "transfers": ["basic"], "objects": [{"oid": line.split()[0], "size": os.path.getsize(sys.argv[1])}]})
r = subprocess.run(['curl', '-s', '-m', '60', '-X', 'POST', '-H', 'Accept: application/vnd.git-lfs+json', '-H', 'Content-Type: application/vnd.git-lfs+json', '-d', body, 'https://github.com/giovcristiano/video-assets.git/info/lfs/objects/batch'], capture_output=True, text=True)
ob = json.loads(r.stdout)['objects'][0]; print(sys.argv[1], 'STORED' if 'download' in ob.get('actions', {}) else ob.get('error'))
P
rm -rf .git/lfs/objects/*   # the pushed copy is on GitHub; keep the disk free

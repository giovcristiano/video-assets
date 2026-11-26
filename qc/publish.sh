#!/bin/bash
# Mac side: copy a finished master from the render box, push it to GitHub (LFS) with a README row, verify, delete the local copy.
#   bash qc/publish.sh <dir> <file.mp4> "<README row>" "<sha line label>"
set -e
D=$1; F=$2; ROW=$3
W=/Users/giovanni/SleepSciFiWork/masters
if [ ! -d $W/.git ]; then rm -rf $W; mkdir -p $W; cd $W; git init -q; git remote add origin https://github.com/giovcristiano/video-assets.git
  GIT_LFS_SKIP_SMUDGE=1 git fetch -q --depth 1 origin sleep-scifi-masters; GIT_LFS_SKIP_SMUDGE=1 git checkout -q -b sleep-scifi-masters FETCH_HEAD; git lfs install --local >/dev/null; fi
cd $W; GIT_LFS_SKIP_SMUDGE=1 git pull -q --ff-only origin sleep-scifi-masters
scp -q sleepbox:/home/claude/sleep/$D/$F $W/$F
R=$(ssh sleepbox "sha256sum /home/claude/sleep/$D/$F" | cut -d' ' -f1); L=$(shasum -a 256 $F | cut -d' ' -f1)
[ "$R" = "$L" ] || { echo "CHECKSUM MISMATCH"; exit 1; }
SZ=$(stat -f %z $F)
ROW="$ROW" SHA=$L SZ=$SZ F=$F python3 - <<'PY'
import os
s=open("README.md").read(); a="\nTitles, description, tags"; i=s.index(a)
s=s[:i].rstrip("\n")+"\n"+os.environ["ROW"]+"\n"+s[i:]
s=s.rstrip("\n")+f"\n- `{os.environ['F']}`: `{os.environ['SHA']}` ({int(os.environ['SZ']):,} bytes)\n"
open("README.md","w").write(s)
PY
git add README.md $F
git lfs ls-files | grep -q "$F" || { echo "NOT IN LFS"; exit 1; }
git -c user.name=giovcristiano -c user.email=giovcristiano@users.noreply.github.com commit -q -m "Sleep Sci-Fi master: $F"
git push -q origin sleep-scifi-masters
U=$(gh api "repos/giovcristiano/video-assets/contents/$F?ref=sleep-scifi-masters" --jq .download_url)
G=$(curl -sL "$U" | shasum -a 256 | cut -d' ' -f1)
[ "$G" = "$L" ] && echo "VERIFIED ON GITHUB $F $L $SZ" || { echo "GITHUB MISMATCH"; exit 1; }
rm -f $W/$F; git lfs prune >/dev/null 2>&1 || true; rm -rf .git/lfs/objects/*

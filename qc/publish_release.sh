#!/bin/bash
# Mac side (added 27 Nov 2026, when the repo's Git LFS budget ran out): copy a finished master from the render box,
# attach it to its own GitHub Release on giovcristiano/video-assets (release assets do not use LFS, up to 2 GB a file),
# add a README row on the sleep-scifi-masters branch, verify the uploaded asset by sha256, delete the local copy.
#   bash qc/publish_release.sh <dir> <file.mp4> <tag> "<release title>" "<README row>"
set -e
D=$1; F=$2; TAG=$3; TITLE=$4; ROW=$5
REPO=giovcristiano/video-assets
W=/Users/giovanni/SleepSciFiWork/masters
cd $W; GIT_LFS_SKIP_SMUDGE=1 git pull -q --ff-only origin sleep-scifi-masters
[ -f $W/$F ] || scp -q sleepbox:/home/claude/sleep/$D/$F $W/$F
R=$(ssh sleepbox "sha256sum /home/claude/sleep/$D/$F" | cut -d' ' -f1); L=$(shasum -a 256 $F | cut -d' ' -f1)
[ "$R" = "$L" ] || { echo "CHECKSUM MISMATCH"; exit 1; }
SZ=$(stat -f %z $F)
gh release view $TAG --repo $REPO >/dev/null 2>&1 || gh release create $TAG --repo $REPO --target sleep-scifi-masters \
  --title "$TITLE" --notes "Sleep Sci-Fi master. sha256 $L ($SZ bytes). Upload kit: sleep-scifi-kit branch, upload_kit/." >/dev/null
gh release upload $TAG $F --repo $REPO --clobber
AID=$(gh api repos/$REPO/releases/tags/$TAG --jq ".assets[] | select(.name==\"$F\") | .id")
G=$(curl -sL -H "Authorization: Bearer $(gh auth token)" -H "Accept: application/octet-stream" https://api.github.com/repos/$REPO/releases/assets/$AID | shasum -a 256 | cut -d' ' -f1)
[ "$G" = "$L" ] || { echo "GITHUB MISMATCH $G"; exit 1; }
ROW="$ROW" SHA=$L SZ=$SZ F=$F python3 - <<'PY'
import os
s=open("README.md").read(); a="\nTitles, description, tags"; i=s.index(a)
s=s[:i].rstrip("\n")+"\n"+os.environ["ROW"]+"\n"+s[i:]
s=s.rstrip("\n")+f"\n- `{os.environ['F']}` (GitHub Release asset): `{os.environ['SHA']}` ({int(os.environ['SZ']):,} bytes)\n"
open("README.md","w").write(s)
PY
git add README.md
git -c user.name=giovcristiano -c user.email=giovcristiano@users.noreply.github.com commit -q -m "Sleep Sci-Fi master (release asset): $F"
git push -q origin sleep-scifi-masters
echo "VERIFIED ON GITHUB RELEASE $TAG $F $L $SZ"
rm -f $W/$F

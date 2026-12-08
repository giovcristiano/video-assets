#!/bin/bash
# Run on the Mac (YouTube asks the rented box to "confirm you're not a bot", which is not worked around): fetch the videos in h1/yt_list.txt as
# 1080p video-only files (about 280 MB in all) and copy them to the box.   bash h1/yt_mac.sh <scratch dir> "<ssh command for the box>" <user@host>
# e.g.  bash h1/yt_mac.sh "$S/stardew/yt" "ssh -i ~/.ssh/vast_ed25519 -o IdentitiesOnly=yes -p 43008" root@1.2.3.4
D=${1:?scratch dir}; R=${2:?ssh command}; H=${3:?user@host}; L="$(cd "$(dirname "$0")" && pwd)/yt_list.txt"; mkdir -p "$D/pylib" "$D/v"
python3 -m pip install -q --target "$D/pylib" yt-dlp
grep -v '^#' "$L" | while IFS='|' read -r id key per; do id=$(echo $id); [ -z "$id" ] && continue
  [ -f "$D/v/y_$id.mp4" ] || PYTHONPATH="$D/pylib" python3 -m yt_dlp --no-warnings -q -f "399/bv*[height<=1080][vcodec^=avc1]/bv*[height<=1080]" -o "$D/v/y_%(id)s.%(ext)s" -- "$id"; done
ls -la "$D/v"; rsync -a -e "$R" "$D/v/" "$H:/dev/shm/tg/stardew/dl/yt/" && echo UPLOADED

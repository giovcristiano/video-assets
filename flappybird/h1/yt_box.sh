#!/usr/bin/env bash
# Fetch every source in h1/yt_list.txt (key id start end) on the box into ytsrc/<key>.mp4: up to 1080p, picture only.
# Whole videos up to 7 minutes (plain download, fast); longer ones only the listed section, padded (offset written to ytsrc/<key>.off).
cd "$(dirname "$0")/.."; . /workspace/tg/venv/bin/activate; mkdir -p ytsrc
one() { k=$1; id=$2; a=$3; b=$4; [ -s ytsrc/$k.mp4 ] && return; d=$(yt-dlp --config-locations yt.conf --no-warnings --skip-download --print "%(duration)s" "https://www.youtube.com/watch?v=$id" 2>/dev/null)
  if [ "${d:-0}" -le 420 ]; then echo 0 > ytsrc/$k.off; yt-dlp --config-locations yt.conf -q --no-warnings -S "res:1080,fps:30,vcodec:h264" -f "bv*" -o "ytsrc/$k.%(ext)s" --remux-video mp4 "https://www.youtube.com/watch?v=$id" 2>&1 | tail -1
  else A=$(( a > 20 ? a - 20 : 0 )); echo $A > ytsrc/$k.off; yt-dlp --config-locations yt.conf -q --no-warnings -S "res:1080,fps:30,vcodec:h264" -f "bv*" --download-sections "*$A-$((b + 60))" -o "ytsrc/$k.%(ext)s" --remux-video mp4 "https://www.youtube.com/watch?v=$id" 2>&1 | tail -1; fi
  echo "$k dur=$d off=$(cat ytsrc/$k.off) bytes=$(stat -c %s ytsrc/$k.mp4 2>/dev/null)"; }
export -f one
awk '{print $1, $2, $3, $4}' h1/yt_list.txt | xargs -P 4 -L 1 bash -c 'one "$@"' _
yt-dlp --config-locations yt.conf --skip-download --print "%(id)s | %(license)s | %(channel)s | %(width)sx%(height)s | %(title).70s" $(awk '{print "https://www.youtube.com/watch?v="$2}' h1/yt_list.txt) 2>/dev/null > ytsrc/meta.txt; echo YTDONE

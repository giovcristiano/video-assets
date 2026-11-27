#!/bin/sh
# Fetch the footage sources on the render box itself (yt-dlp works there on the 27 Nov machine).  sh h1/footage_box.sh
cd "$(dirname "$0")"; . ${VENV:-/workspace/tg/venv}/bin/activate; DST=${DST:-/dev/shm/tg/royale/src}; mkdir -p $DST
F='bv*[height<=1080][vcodec^=avc1][protocol=https]/bv*[height<=1080][vcodec^=avc1]/bv*[height<=1080]'
grep -v '^#' footage_sources.txt | while read id a b; do
  [ -z "$id" ] && continue; n=$id; sec=""; [ -n "$a" ] && { n=${id}_$a; sec="--download-sections *$a-$b"; }
  [ -s $DST/$n.mp4 ] && continue
  yt-dlp -q --no-warnings -f "$F" $sec --remux-video mp4 -o "$DST/$n.tmp.%(ext)s" -- "$id" < /dev/null && mv "$(ls $DST/$n.tmp.* | head -1)" $DST/$n.mp4 && echo "ok $n" || echo "FAIL $n"
done
for id in 160290 163127; do grep "^$id " fankit_videos.txt | while read i ext name url; do [ -s $DST/fk_$i.$ext ] || curl -sL -m 300 -o $DST/fk_$i.$ext "$url"; echo "fk_$i $(stat -c %s $DST/fk_$i.$ext)"; done; done

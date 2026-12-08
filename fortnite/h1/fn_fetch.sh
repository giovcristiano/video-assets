#!/usr/bin/env bash
# fetch every footage source used in h1/clips_src.py onto the machine (src/<key>.mp4 + src/<key>.ok):  bash h1/fn_fetch.sh
cd "$(dirname "$0")/.."; . /workspace/tg/venv/bin/activate; mkdir -p src
USED=$(python3 -c "import sys;sys.path.insert(0,'h1');from clips_src import CL;print(' '.join(sorted({v[0] for v in CL.values()})))")
for k in $USED; do b=${k%_hd}; line=$(grep "^$b|" h1/fn_sources.txt); id=$(echo "$line" | cut -d'|' -f2); sec=$(echo "$line" | cut -d'|' -f4)
  [ -f src/$k.ok ] && continue; rm -f src/$k.mp4 src/$k.part*
  # a section (*a-b) is fetched whole and cut here (section downloads crawl), so clip starts stay seconds into the section
  ( yt-dlp -q --no-warnings --no-playlist -f "bv*[height<=1080][ext=mp4]/bv*[height<=1080]" -o "src/$k.full.%(ext)s" --remux-video mp4 -- "$id" && { if [ -n "$sec" ]; then a=${sec#\*}; b=${a#*-}; a=${a%-*}; ffmpeg -v error -y -ss $a -i src/$k.full.mp4 -t $((b-a)) -an -c:v libx264 -preset fast -crf 16 -pix_fmt yuv420p src/$k.mp4 && rm src/$k.full.mp4; else mv src/$k.full.mp4 src/$k.mp4; fi; } && [ -s src/$k.mp4 ] && touch src/$k.ok && echo "ok $k $(ffprobe -v error -select_streams v -show_entries stream=width,height -of csv=p=0 src/$k.mp4)" || echo "FAIL $k" ) &
  while [ $(jobs -rp | wc -l) -ge 4 ]; do sleep 1; done
done; wait; echo FETCHDONE

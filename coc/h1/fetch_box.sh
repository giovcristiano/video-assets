#!/bin/bash
# on the box: fetch Supercell's official videos (picture only, up to 1080p) into raw/, then cut the named sections.  lines in fetch.txt: <id> <name> <start-end or ->
. /workspace/tg/venv/bin/activate; cd /workspace/tg/coc; mkdir -p raw full
cut -d' ' -f1 fetch.txt | sort -u | xargs -P 6 -I{} sh -c 'test -s full/{}.mp4 || yt-dlp -q --no-warnings -f "bv*[height=1080][vcodec^=av01]/bv*[height=1080][vcodec^=vp9]/bv*[height=1080]/bv*[height<=1080]" --remux-video mp4 -o "full/{}.%(ext)s" -- "{}" || echo FAIL {}'
while read id name r; do
  test -s raw/$name.mp4 && continue; test -s full/$id.mp4 || { echo MISSING $id; continue; }
  if [ "$r" = "-" ]; then ln -sf ../full/$id.mp4 raw/$name.mp4; else ffmpeg -nostdin -v error -y -ss ${r%-*} -to ${r#*-} -i full/$id.mp4 -c copy raw/$name.mp4 || echo CUTFAIL $name; fi
done < fetch.txt; ls raw | wc -l; echo FETCHDONE

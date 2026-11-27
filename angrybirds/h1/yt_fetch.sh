#!/bin/sh
# fetch.sh list.txt   lines: key|youtube id[|section e.g. *20-320]   picture only, <=1080p h264, passed to the box, local copy deleted at once
cd "$(dirname "$0")"; SSH="ssh -i $HOME/.ssh/vast_ed25519 -o IdentitiesOnly=yes -o LogLevel=ERROR -p 16517 root@146.85.133.143"
while IFS='|' read -r key id sec; do [ -z "$key" ] && continue
  $SSH "test -s /workspace/tg/ab/src/$key.mp4" < /dev/null && { echo "have $key"; continue; }
  if [ -n "$sec" ]; then X="--download-sections $sec"; else X=""; fi
  python3 -m yt_dlp -q --no-warnings -f "bv*[height<=1080][vcodec^=avc1]/bv*[height<=1080]" --remux-video mp4 $X -o "dl/$key.%(ext)s" --print-to-file "$key|%(id)s|%(upload_date)s|%(channel)s|%(license)s|%(duration)s|%(width)sx%(height)s|%(title)s" meta.txt -- "$id" < /dev/null || { echo "FAIL $key $id"; continue; }
  f=$(ls dl/$key.* | head -1); scp -q -i $HOME/.ssh/vast_ed25519 -o IdentitiesOnly=yes -o LogLevel=ERROR -P 16517 "$f" root@146.85.133.143:/workspace/tg/ab/src/$key.mp4 < /dev/null && echo "ok $key $(du -h "$f" | cut -f1)"; rm -f dl/$key.*
done < "$1"; echo FETCHDONE

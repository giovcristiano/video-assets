#!/bin/sh
# Fetch the film's footage sources (h1/footage_sources.txt) and pass them to the render box. Run on the Mac: YouTube refuses the box with a bot check.
#   BOX="root@host -p port" sh h1/footage_get.sh        needs yt-dlp and ffmpeg on the Mac, and the box's ssh key in ~/.ssh/vast_ed25519
# Each file is streamed to $DST on the box (default /dev/shm/tg/royale/src) and the Mac copy is deleted at once. Fan kit videos (h1/fankit_videos.txt) are fetched on the box itself with curl.
cd "$(dirname "$0")"; DST=${DST:-/dev/shm/tg/royale/src}; SSH="ssh -i $HOME/.ssh/vast_ed25519 -o IdentitiesOnly=yes -o LogLevel=ERROR $BOX"; T=$(mktemp -d); $SSH "mkdir -p $DST"
F='bv*[height<=1080][vcodec^=avc1][protocol=https]/bv*[height<=1080][vcodec^=avc1]/bv*[height<=1080]'
grep -v '^#' footage_sources.txt | while read id a b; do
  [ -z "$id" ] && continue; n=$id; sec=""; [ -n "$a" ] && { n=${id}_$a; sec="--download-sections *$a-$b"; }
  $SSH "test -s $DST/$n.mp4" < /dev/null && continue
  yt-dlp -q --no-warnings -f "$F" $sec --remux-video mp4 -o "$T/v.%(ext)s" -- "$id" < /dev/null || { echo "FAIL $n (run again: some fail when YouTube throttles)"; continue; }
  f=$(ls $T/v.* | head -1); cat "$f" | $SSH "cat > $DST/$n.part && mv $DST/$n.part $DST/$n.mp4" && echo "ok $n"; rm -f $T/v.*
done

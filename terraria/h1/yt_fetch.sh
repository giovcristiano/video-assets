#!/bin/sh
# official trailers from YouTube: fetched on the Mac (picture only), passed to the box, local copy deleted at once
cd "$(dirname "$0")"; SSH="ssh -i $HOME/.ssh/vast_ed25519 -o IdentitiesOnly=yes -o LogLevel=ERROR -p 43008 root@37.191.108.170"
$SSH 'mkdir -p /dev/shm/tg/terraria/src'
for id in w7uOhFTrrq0 i5ObeTJ7jow U1HpkvoMXnw RCXk_ZCgxJI Hpq5i80Fqr4 cWBYtNyjLJk n4HozHe2N88 x36mO4qjBDc HhJ3cDzCoac U5RzzMKgV9Q ntLW9b25egk ZB6ROhWYkMg K1N_V5c06uU 9DwRYw2g9Sc 5ybulMdPLKY A_kmohIc-b4 dFcVrcCUcF0; do
  $SSH "test -s /dev/shm/tg/terraria/src/yt_$id.mp4" && continue
  python3 -m yt_dlp -q --no-warnings -f "bv*[height<=1080][vcodec^=avc1]/bv*[height<=1080]" --remux-video mp4 -o "dl/$id.%(ext)s" --print-to-file "%(id)s|%(upload_date)s|%(channel)s|%(license)s|%(duration)s|%(width)sx%(height)s|%(title)s" meta.txt -- "$id" || { echo "FAIL $id"; continue; }
  f=$(ls dl/$id.* | head -1); scp -q -i ~/.ssh/vast_ed25519 -o IdentitiesOnly=yes -o LogLevel=ERROR -P 43008 "$f" root@37.191.108.170:/dev/shm/tg/terraria/src/yt_$id.mp4 && echo "ok $id $(du -h "$f" | cut -f1)"; rm -f dl/$id.*
done; echo FETCHDONE

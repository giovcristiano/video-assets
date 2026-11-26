#!/bin/bash
# reads lines "film name session generation signature" and saves music/<film>/<name>.mp3 (skips finished files)
B="https://elevenlabsusercontent.com/database/workspace/920c8f9003c14430805fe37db21d90ee/content_generation"
cd "$(dirname "$0")"
while read k n s g sig; do mkdir -p $k; f=$k/$n.mp3; [ -s "$f" ] || curl -s -o "$f" "$B/$s/$g/content.mp3?Expires=1795719600&KeyName=assets-cdn-key-1&Signature=$sig"; printf "%s/%s %.0fs  " $k $n $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$f"); done; echo

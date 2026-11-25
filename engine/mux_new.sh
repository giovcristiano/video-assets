#!/bin/bash
# mux_new.sh <dir> <master name> <mix wav> <name in va-eco>: new sound on the unchanged picture, check the picture md5, swap in, link into the masters repo
set -e
cd "$1"; M="$2"; W="$3"; V="$4"
rm -f "new_$M"
ffmpeg -v error -y -i "$M" -i "$W" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -movflags +faststart "new_$M"
a=$(ffmpeg -v error -i "$M" -map 0:v -c copy -f md5 -); b=$(ffmpeg -v error -i "new_$M" -map 0:v -c copy -f md5 -)
echo "$M old $a new $b"
[ "$a" = "$b" ] || { echo "PICTURE CHANGED, stopping"; exit 1; }
mv -f "new_$M" "$M"; rm -f "$W"
ln -f "$M" "/home/claude/va-eco/$V"
ffprobe -v error -show_entries stream=codec_type,duration -of csv=p=0 "$M" | tr '\n' ' '; echo; echo DONE

#!/bin/bash
# The chat's file tool takes at most 400 MiB per file. Split a bigger video into parts that join back byte for byte.
#   ./split_for_chat.sh out_full/earnd-three-course-dinner.mp4      -> out_full/parts/<name>.part1 ... and a JOIN.txt with the one-line command
f=$1; d=$(dirname "$f")/parts; n=$(basename "$f"); mkdir -p "$d"; rm -f "$d/$n".part*
split -b 380m -d -a 1 --numeric-suffixes=1 "$f" "$d/$n.part"
parts=$(cd "$d" && ls "$n".part* | tr '\n' ' ')
printf 'Put the parts in one folder, open Terminal there and run:\n\ncat %s> %s\n\nThen check: the joined file should be %s bytes.\n' "$parts" "$n" "$(stat -c %s "$f")" > "$d/JOIN.txt"
ls -la "$d"; cat "$d/JOIN.txt"

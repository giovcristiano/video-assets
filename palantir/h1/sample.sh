#!/usr/bin/env bash
# The Rockstar sample (cold open + the opening of chapter 1) as one playable file: render, join, mix in, loudness, checks.
cd /home/claude/rockstar || exit 1; date
mkdir -p rm/out/smp
[ -n "$SKIP_RENDER" ] || (cd rm && H1_VOICE=vincent node render_full.mjs RSP1 1 out/smp/p1 600 > out/smp/p1.log 2>&1) || { echo "RENDER FAILED"; tail -5 rm/out/smp/p1.log | cut -c1-300; exit 1; }
pkill -f chrome-headless-shell 2>/dev/null; sleep 1
cd rm/out/smp && rm -f l.txt && for f in p1/c*.mp4; do echo "file '$f'" >> l.txt; done
ffmpeg -v error -y -f concat -safe 0 -i l.txt -c copy v.mp4 || exit 1
W=../../../h1/out/rs_p1.wav; T=$(python3 -c "import json;print(json.load(open('../../src/rs_p1.json'))['total'])")
I=$(ffmpeg -hide_banner -i $W -af loudnorm=I=-16:TP=-1:LRA=20:print_format=json -f null - 2>&1 | python3 -c "import sys,json;t=sys.stdin.read();print(json.loads(t[t.rindex('{'):t.rindex('}')+1])['input_i'])")
G=$(python3 -c "print(round(-15.5-($I),2))"); FO=$(python3 -c "print(round($T-0.7,2))")
ffmpeg -v error -y -i v.mp4 -i $W -map 0:v -map 1:a -t $T -c:v copy -af "volume=${G}dB,alimiter=limit=0.89:attack=3:release=60:level=disabled,afade=t=out:st=${FO}:d=0.7" -c:a aac -b:a 192k -movflags +faststart /home/claude/rockstar/${OUT:-Rockstar_first_3min_v1.mp4} || exit 1
F=/home/claude/rockstar/${OUT:-Rockstar_first_3min_v1.mp4}
echo "sample: $(ffprobe -v error -show_entries format=duration -of csv=p=0 $F)s, $(du -h $F | cut -f1), gain $G dB, frames $(ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 $F), decode errors $(ffmpeg -v error -i $F -f null - 2>&1 | wc -l)"
ffmpeg -hide_banner -i $F -af loudnorm=I=-16:TP=-1:LRA=20:print_format=json -f null - 2>&1 | grep -E '"input_i"|"input_tp"'; date

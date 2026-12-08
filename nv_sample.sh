#!/usr/bin/env bash
# The first two minutes of the Nvidia film in the editorial grammar (cold open, chapter card, start of chapter 1), as one playable file.
cd /home/claude/nvidia || exit 1; date
rm -rf rm/out/smp/p1; mkdir -p rm/out/smp
(cd rm && MAXCH=7 H1_VOICE=vincent node render_full.mjs NVP1 1 out/smp/p1 600 > out/smp/p1.log 2>&1) || { echo "SAMPLE RENDER FAILED"; tail -5 rm/out/smp/p1.log | cut -c1-300; exit 1; }
pkill -f chrome-headless-shell 2>/dev/null; sleep 1
cd rm/out/smp && rm -f l.txt && for f in p1/c00.mp4 p1/c01.mp4 p1/c02.mp4 p1/c03.mp4 p1/c04.mp4 p1/c05.mp4 p1/c06.mp4; do echo "file '$f'" >> l.txt; done
ffmpeg -v error -y -f concat -safe 0 -i l.txt -c copy v.mp4 || exit 1
W=../../../h1/out/nv_p1.wav
I=$(ffmpeg -hide_banner -i $W -af loudnorm=I=-16:TP=-1:LRA=20:print_format=json -f null - 2>&1 | python3 -c "import sys,json;t=sys.stdin.read();print(json.loads(t[t.rindex('{'):t.rindex('}')+1])['input_i'])")
G=$(python3 -c "print(round(-15.5-($I),2))")
ffmpeg -v error -y -i v.mp4 -i $W -map 0:v -map 1:a -t 124.4 -c:v copy -af "volume=${G}dB,alimiter=limit=0.89:attack=3:release=60:level=disabled,afade=t=out:st=123.7:d=0.7" -c:a aac -b:a 192k -movflags +faststart /home/claude/nvidia/Nvidia_first_2min_v5.mp4 || exit 1
echo "sample: $(ffprobe -v error -show_entries format=duration -of csv=p=0 /home/claude/nvidia/Nvidia_first_2min_v5.mp4)s, $(du -h /home/claude/nvidia/Nvidia_first_2min_v5.mp4 | cut -f1), gain $G dB, decode errors $(ffmpeg -v error -i /home/claude/nvidia/Nvidia_first_2min_v5.mp4 -f null - 2>&1 | wc -l)"; date

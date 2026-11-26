#!/usr/bin/env bash
# Join the nine rendered parts and their mixes into the finished film: one video stream (copied), one audio (fixed gain to about -15.5 LUFS + limiter).
cd /home/claude/amongus || exit 1
OUT=${OUT:-The_Entire_Story_of_Among_Us_1080p.mp4}; W=rm/out/full; rm -f $W/l.txt $W/a.txt
for n in 1 2 3 4 5 6 7 8 9; do [ -f $W/p$n/DONE ] || { echo "part $n not rendered"; exit 1; }; for f in $W/p$n/c*.mp4; do echo "file '$(pwd)/$f'" >> $W/l.txt; done; echo "file '$(pwd)/h1/out/rs_p$n.wav'" >> $W/a.txt; done
ffmpeg -v error -y -f concat -safe 0 -i $W/l.txt -c copy $W/v.mp4 || exit 1
python3 - <<'PY'
import json, soundfile as sf, numpy as np
out=[]; 
for n in range(1,10):
    tl=json.load(open(f'rm/src/rs_p{n}.json')); y,sr=sf.read(f'h1/out/rs_p{n}.wav'); N=int(round(tl['total']*30))*sr//30   # exactly as long as the part's frames
    y=y[:N] if len(y)>=N else np.concatenate([y,np.zeros((N-len(y),2))]); out.append(y)
sf.write('rm/out/full/a.wav',np.concatenate(out),sr,subtype='PCM_16'); print('audio',round(sum(len(o) for o in out)/sr,2),'s')
PY
I=$(ffmpeg -hide_banner -i $W/a.wav -af loudnorm=I=-16:TP=-1:LRA=20:print_format=json -f null - 2>&1 | python3 -c "import sys,json;t=sys.stdin.read();print(json.loads(t[t.rindex('{'):t.rindex('}')+1])['input_i'])")
G=$(python3 -c "print(round(-15.5-($I),2))")
ffmpeg -v error -y -i $W/v.mp4 -i $W/a.wav -map 0:v -map 1:a -c:v copy -af "volume=${G}dB,alimiter=limit=0.89:attack=3:release=60:level=disabled" -c:a aac -b:a 192k -shortest -movflags +faststart $OUT || exit 1
echo "film: $(ffprobe -v error -show_entries format=duration -of csv=p=0 $OUT)s, $(du -h $OUT | cut -f1), gain $G dB, frames $(ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 $OUT), decode errors $(ffmpeg -v error -i $OUT -f null - 2>&1 | wc -l)"
ffmpeg -hide_banner -i $OUT -af loudnorm=I=-16:TP=-1:LRA=20:print_format=json -f null - 2>&1 | grep -E '"input_i"|"input_tp"'

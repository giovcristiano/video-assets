#!/usr/bin/env bash
# Replace the picture of some parts of a finished master without touching its sound (scene timings must be unchanged):
#   bash /home/claude/tools/swap_parts.sh /home/claude/<film> <Master.mp4> 1 9
# Renders the given parts, cuts the master's video stream back into its ten parts at the part boundaries (stream copy: every part starts
# on a keyframe because the parts were encoded separately), swaps the new ones in, joins with -c copy and puts the master's own audio back
# (stream copy), with the picture starting where it did before. Writes <Master>.new.mp4; the caller checks it and moves it into place.
set -e; R=$1; M=$R/$2; shift 2; cd $R; W=$R/rm/out/swap; mkdir -p $W $R/rm/out/rsf; rm -f $W/seg_*.mp4 $W/video.mp4 $W/all.txt   # a new_<n>.mp4 left by an interrupted run is reused
while pgrep -f "node render_full.mjs" > /dev/null; do sleep 5; done
for n in "$@"; do
  [ -f $W/new_$n.mp4 ] && { echo "part $n: already rendered, reusing"; continue; }
  rm -rf rm/out/rsf/p$n; (cd rm && H1_VOICE=vincent node render_full.mjs RSP$n 1 out/rsf/p$n 600 > out/rsf/p$n.log 2>&1) || { echo "RENDER FAILED part $n"; tail -5 rm/out/rsf/p$n.log | cut -c1-300; exit 1; }
  pkill -f chrome-headless-shell 2>/dev/null || true; sleep 2
  (cd rm/out/rsf && rm -f p$n.txt && for f in p$n/c*.mp4; do echo "file '$f'" >> p$n.txt; done && ffmpeg -v error -y -f concat -safe 0 -i p$n.txt -c copy $W/new_$n.tmp.mp4 && mv $W/new_$n.tmp.mp4 $W/new_$n.mp4 && rm -rf p$n p$n.txt)
  echo "part $n rendered $(date +%H:%M)"
done
FR=$(python3 -c "
import json; a=0; o=[]
for n in range(1,10): a+=round(json.load(open('rm/src/rs_p%d.json'%n))['total']*30); o.append(str(a))
print(','.join(o))")
VS=$(ffprobe -v error -select_streams v:0 -show_entries stream=start_time -of csv=p=0 $M | tr -d ,)
ffmpeg -v error -y -i $M -map 0:v -c copy -f segment -segment_frames $FR -reset_timestamps 1 $W/seg_%02d.mp4
rm -f $W/all.txt
for n in $(seq 1 10); do
  F=$(python3 -c "import json;print(round(json.load(open('rm/src/rs_p$n.json'))['total']*30))"); S=$W/seg_$(printf %02d $((n-1))).mp4; [ -f $W/new_$n.mp4 ] && S=$W/new_$n.mp4
  G=$(ffprobe -v error -select_streams v:0 -count_packets -show_entries stream=nb_read_packets -of csv=p=0 $S | tr -dc 0-9)
  [ "$G" = "$F" ] || { echo "part $n: $G frames, timeline $F: STOP"; exit 1; }
  echo "file '$S'" >> $W/all.txt
done
ffmpeg -v error -y -f concat -safe 0 -i $W/all.txt -c copy $W/video.mp4
ffmpeg -v error -y -itsoffset $VS -i $W/video.mp4 -i $M -map 0:v -map 1:a -c copy -movflags +faststart $M.new.mp4
echo "new master: $(ffprobe -v error -select_streams v:0 -count_packets -show_entries stream=nb_read_packets,start_time -of csv=p=0 $M.new.mp4) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $M.new.mp4)s; decode errors $(ffmpeg -v error -i $M.new.mp4 -f null - 2>&1 | wc -l)"
rm -rf $W
# the cut-out parts come back with collapsed timestamps: repair them from the old master (tools/fix_ts.py), then check
python3 /home/claude/tools/fix_ts.py $R $(basename $M) "$@" && rm -f $M.new.mp4
F=$M.fixed.mp4; echo "fixed master: $(ffprobe -v error -select_streams v:0 -count_packets -show_entries stream=nb_read_packets,start_time -of csv=p=0 $F) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $F)s; decode errors $(ffmpeg -v error -i $F -f null - 2>&1 | wc -l)"

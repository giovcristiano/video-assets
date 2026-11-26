#!/usr/bin/env bash
# The Roblox sample (cold open + the opening of chapter 1) as one playable file: render, join, mix in, loudness, checks.   bash h1/sample.sh
R=$(cd "$(dirname "$0")/.." && pwd); cd "$R" || exit 1; date
. /opt/nvm/nvm.sh 2>/dev/null; OUTF=$R/${OUT:-Roblox_first_3min_v1.mp4}
mkdir -p rm/out/smp
if [ -z "$SKIP_RENDER" ]; then
  rm -rf rm/out/smp/p1; mkdir -p rm/out/smp/p1; cd rm; node render_par.mjs bundle > out/smp/bundle.log 2>&1 || { echo "BUNDLE FAILED"; tail -5 out/smp/bundle.log; exit 1; }
  NCH=$(python3 -c "import json,math;print(math.ceil(json.load(open('src/rs_p1.json'))['total']*30/600))")
  # PAR chunk processes at a time (the box is shared with other renders: keep PAR and CONC small when it is busy); a chunk that fails is tried again
  for pass in 1 2 3; do for i in $(seq 0 $((NCH-1))); do f=out/smp/p1/c$(printf %02d $i).mp4; [ -f $f ] && continue
      CONC=${CONC:-8} node render_par.mjs chunk RSP1 out/smp/p1 $i 600 > out/smp/p1_$i.log 2>&1 &
      while [ $(jobs -rp | wc -l) -ge ${PAR:-10} ]; do sleep 1; done; done; wait; done
  cat out/smp/p1_*.log | grep -c "^chunk"; cat out/smp/p1_*.log | grep "^chunk"; ls out/smp/p1/c*.mp4 | wc -l; [ $(ls out/smp/p1/c*.mp4 | wc -l) = $NCH ] || { echo "RENDER FAILED"; tail -3 out/smp/p1_*.log | cut -c1-300; exit 1; }
  cd ..
fi
cd rm/out/smp && rm -f l.txt && for f in p1/c*.mp4; do echo "file '$f'" >> l.txt; done
ffmpeg -v error -y -f concat -safe 0 -i l.txt -c copy v.mp4 || exit 1
W=$R/h1/out/rs_p1.wav; T=$(python3 -c "import json;print(json.load(open('$R/rm/src/rs_p1.json'))['total'])")
I=$(ffmpeg -hide_banner -i $W -af loudnorm=I=-16:TP=-1:LRA=20:print_format=json -f null - 2>&1 | python3 -c "import sys,json;t=sys.stdin.read();print(json.loads(t[t.rindex('{'):t.rindex('}')+1])['input_i'])")
G=$(python3 -c "print(round(-15.5-($I),2))"); FO=$(python3 -c "print(round($T-0.7,2))")
ffmpeg -v error -y -i v.mp4 -i $W -map 0:v -map 1:a -t $T -c:v copy -af "volume=${G}dB,alimiter=limit=0.89:attack=3:release=60:level=disabled,afade=t=out:st=${FO}:d=0.7" -c:a aac -b:a 192k -movflags +faststart $OUTF || exit 1
echo "sample: $(ffprobe -v error -show_entries format=duration -of csv=p=0 $OUTF)s, $(du -h $OUTF | cut -f1), gain $G dB, frames $(ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 $OUTF), decode errors $(ffmpeg -v error -i $OUTF -f null - 2>&1 | wc -l)"
ffmpeg -hide_banner -i $OUTF -af loudnorm=I=-16:TP=-1:LRA=20:print_format=json -f null - 2>&1 | grep -E '"input_i"|"input_tp"'; date

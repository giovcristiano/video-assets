#!/usr/bin/env bash
# The kit's h1/fast_render.sh with ONE change to the picture: scale 4/3, so 2560x1440 instead of 1920x1080.
# Same compositions and timelines (rm/src), same mixes, same h1/mux.sh and h1/final.sh. Nothing in rm/src or h1 is edited.
#   fast_render_1440.sh <twitter|redbull> <OutName>      JOBS=<parts at once> CONC=<browser tabs per part> to tune
FILM=$1; NAME=$2; cd /home/claude/$FILM || exit 1; R=$(pwd); N=$(nproc); JOBS=${JOBS:-$(( N >= 48 ? 6 : N >= 24 ? 4 : N >= 12 ? 3 : N >= 6 ? 2 : 1 ))}; CONC=${CONC:-$(( N / JOBS > 1 ? N / JOBS : 1 ))}
SCALE=1.3333333333333333
echo "$FILM 1440p: $N cores, $JOBS parts at once, $CONC tabs per part"; mkdir -p rm/out/rsf /dev/shm/tycoon/bundles
one() { n=$1; cd "$R"
  F=$(python3 -c "import json;print(round(json.load(open('rm/src/rs_p$n.json'))['total']*30))")
  [ -f rm/out/rsf/Part$n.mp4 ] && { echo "part $n: already done"; return 0; }
  (cd rm && DRI_PRIME=$(( n % 8 )) H1_VOICE=vincent CONC=$CONC BUNDLE_DIR=/dev/shm/tycoon/bundles/$FILM-$n node render_full.mjs RSP$n $SCALE out/rsf/p$n 600 > out/rsf/p$n.log 2>&1) || { echo "RENDER FAILED part $n: see rm/out/rsf/p$n.log"; return 1; }
  bash h1/mux.sh $n > rm/out/rsf/mux$n.log 2>&1 || { echo "MUX FAILED part $n"; return 1; }
  G=$(ffprobe -v error -select_streams v:0 -count_packets -show_entries stream=nb_read_packets -of csv=p=0 rm/out/rsf/Part$n.mp4 | tr -dc '0-9'); E=$(ffmpeg -v error -i rm/out/rsf/Part$n.mp4 -f null - 2>&1 | wc -l)
  WH=$(ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0 rm/out/rsf/Part$n.mp4 | head -1)
  if [ "$E" = "0" ] && [ "$WH" = "2560,1440" ] && [ $((G - F)) -ge -2 ] && [ $((G - F)) -le 2 ]; then echo "part $n OK: frames $G (timeline $F) $WH $(date +%H:%M)"; rm -rf rm/out/rsf/p$n rm/out/rsf/p${n}_video.mp4 rm/out/rsf/p$n.txt; else echo "CHECK part $n: frames $G vs $F, size $WH, decode errors $E"; return 1; fi; }
export -f one; export R CONC FILM SCALE
ORDER=$(python3 -c "
import json;print(' '.join(str(n) for n in sorted(range(1,15), key=lambda n:-json.load(open('rm/src/rs_p%d.json'%n))['total'])))")
echo $ORDER | tr ' ' '\n' | xargs -P $JOBS -I{} bash -c 'one {}'
for n in $(seq 1 14); do [ -f rm/out/rsf/Part$n.mp4 ] || { echo "part $n is missing: run this script again"; exit 1; }; done
bash h1/final.sh /root/tycoon/out/${NAME}_full_1440p.mp4 && echo "FILM READY: $(ls -la /root/tycoon/out/${NAME}_full_1440p.mp4)"

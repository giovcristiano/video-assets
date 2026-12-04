#!/usr/bin/env bash
# The Minecraft film at 1440p on a rented GPU machine (Vulkan, one card per part, as in tools/render1440/fast_render_1440.sh).
#   bash h1/box_render.sh <OutName>        JOBS=<parts at once> CONC=<tabs per part> NGPU=<cards>
# Needs: node on PATH (npm ci done in rm/), h1/out/rs_p<n>.wav mixes, rm/src/rs_p<n>.json timelines, rm/public assets.
NAME=${1:-The_Entire_Story_of_Minecraft}; cd "$(dirname "$0")/.." || exit 1; R=$(pwd); N=$(nproc)
JOBS=${JOBS:-3}; CONC=${CONC:-$(( N / JOBS / 2 > 1 ? N / JOBS / 2 : 1 ))}; NGPU=${NGPU:-2}; SCALE=1.3333333333333333
echo "minecraft 1440p: $N cores, $JOBS parts at once, $CONC tabs per part, $NGPU cards"; mkdir -p rm/out/rsf out /dev/shm/mc_bundles
for n in $(seq 1 9); do [ -f h1/out/rs_p$n.wav ] || ffmpeg -v error -y -i h1/out/rs_p$n.flac -c:a pcm_s16le h1/out/rs_p$n.wav; done      # the mixes travel as FLAC
one() { n=$1; cd "$R"
  F=$(python3 -c "import json;print(round(json.load(open('rm/src/rs_p$n.json'))['total']*30))")
  [ -f rm/out/rsf/Part$n.mp4 ] && { echo "part $n: already done"; return 0; }
  (cd rm && DRI_PRIME=$(( n % NGPU )) GL=${GL:-vulkan} CONC=$CONC BUNDLE_DIR=/dev/shm/mc_bundles/p$n node render_full.mjs RSP$n $SCALE out/rsf/p$n 600 > out/rsf/p$n.log 2>&1) || { echo "RENDER FAILED part $n: see rm/out/rsf/p$n.log"; return 1; }
  bash h1/mux.sh $n > rm/out/rsf/mux$n.log 2>&1 || { echo "MUX FAILED part $n"; return 1; }
  G=$(ffprobe -v error -select_streams v:0 -count_packets -show_entries stream=nb_read_packets -of csv=p=0 rm/out/rsf/Part$n.mp4 | tr -dc '0-9'); E=$(ffmpeg -v error -i rm/out/rsf/Part$n.mp4 -f null - 2>&1 | wc -l)
  WH=$(ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0 rm/out/rsf/Part$n.mp4 | head -1)
  if [ "$E" = "0" ] && [ "$WH" = "2560,1440" ] && [ $((G - F)) -ge -2 ] && [ $((G - F)) -le 2 ]; then echo "part $n OK: frames $G (timeline $F) $WH $(date +%H:%M)"; else echo "CHECK part $n: frames $G vs $F, size $WH, decode errors $E"; return 1; fi; }
export -f one; export R CONC SCALE NGPU GL
ORDER=$(python3 -c "
import json;print(' '.join(str(n) for n in sorted(range(1,10), key=lambda n:-json.load(open('rm/src/rs_p%d.json'%n))['total'])))")
echo $ORDER | tr ' ' '\n' | xargs -P $JOBS -I{} bash -c 'one {}'
for n in $(seq 1 9); do [ -f rm/out/rsf/Part$n.mp4 ] || { echo "part $n is missing: run this script again"; exit 1; }; done
rm -f out/l.txt; for n in $(seq 1 9); do echo "file '$R/rm/out/rsf/Part$n.mp4'" >> out/l.txt; done
ffmpeg -v error -y -f concat -safe 0 -i out/l.txt -c copy -movflags +faststart out/${NAME}_1440p.mp4 && echo "FILM READY: $(ls -la out/${NAME}_1440p.mp4) $(ffprobe -v error -show_entries format=duration -of csv=p=0 out/${NAME}_1440p.mp4)s"

#!/usr/bin/env bash
# Render one film's 14 parts in parallel on a many-core machine, mux each with its ready-made mix (h1/out/rs_p<n>.wav),
# check every part, then join them.   bash h1/fast_render.sh        JOBS=<parts at once> CONC=<browser tabs per part> to tune.
# The sound is already mixed, so this needs only node, ffmpeg and python3 (no librosa). Finished parts are skipped on a re-run.
cd "$(dirname "$0")/.."; R=$(pwd); N=$(nproc); JOBS=${JOBS:-$(( N >= 48 ? 6 : N >= 24 ? 4 : N >= 12 ? 3 : N >= 6 ? 2 : 1 ))}; CONC=${CONC:-$(( N / JOBS > 1 ? N / JOBS : 1 ))}
echo "$(basename $R): $N cores, $JOBS parts at once, $CONC tabs per part"; mkdir -p rm/out/rsf
one() { n=$1; cd "$R"
  F=$(python3 -c "import json;print(round(json.load(open('rm/src/rs_p$n.json'))['total']*30))")
  [ -f rm/out/rsf/Part$n.mp4 ] && { echo "part $n: already done"; return 0; }
  (cd rm && H1_VOICE=vincent CONC=$CONC BUNDLE_DIR=/tmp/rs-bundle-$(basename $R)-$n node render_full.mjs RSP$n 1 out/rsf/p$n 600 > out/rsf/p$n.log 2>&1) || { echo "RENDER FAILED part $n: see rm/out/rsf/p$n.log"; return 1; }
  bash h1/mux.sh $n > rm/out/rsf/mux$n.log 2>&1 || { echo "MUX FAILED part $n"; return 1; }
  G=$(ffprobe -v error -select_streams v:0 -count_packets -show_entries stream=nb_read_packets -of csv=p=0 rm/out/rsf/Part$n.mp4 | tr -dc '0-9'); E=$(ffmpeg -v error -i rm/out/rsf/Part$n.mp4 -f null - 2>&1 | wc -l)
  if [ "$E" = "0" ] && [ $((G - F)) -ge -2 ] && [ $((G - F)) -le 2 ]; then echo "part $n OK: frames $G (timeline $F) $(date +%H:%M)"; rm -rf rm/out/rsf/p$n rm/out/rsf/p${n}_video.mp4 rm/out/rsf/p$n.txt; else echo "CHECK part $n: frames $G vs $F, decode errors $E"; return 1; fi; }
export -f one; export R CONC
# longest parts first, so the short ones fill the gaps
ORDER=$(python3 -c "
import json;print(' '.join(str(n) for n in sorted(range(1,15), key=lambda n:-json.load(open('rm/src/rs_p%d.json'%n))['total'])))")
echo $ORDER | tr ' ' '\n' | xargs -P $JOBS -I{} bash -c 'one {}'
for n in $(seq 1 14); do [ -f rm/out/rsf/Part$n.mp4 ] || { echo "part $n is missing: run this script again"; exit 1; }; done
bash h1/final.sh && echo "FILM READY: $(ls -la $R/*_full_1080p.mp4)"

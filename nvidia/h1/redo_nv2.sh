#!/usr/bin/env bash
# 20 Nov evening, second Nvidia touch-up: only the chunks listed in /home/claude/nv_chunks.txt (one line per part: "<part> <chunk> <chunk> ..."),
# then mux each part, check it, and join the eleven parts into a new master next to the old one.
clean() { pkill -f chrome-headless-shell 2>/dev/null; sleep 2; echo "   mem after: $(free -m | awk 'NR==2{print $3" MB used, "$7" MB available"}'), browsers left: $(pgrep -fc chrome-headless-shell)"; }
chk() { G=$(ffprobe -v error -select_streams v:0 -count_packets -show_entries stream=nb_read_packets -of csv=p=0 "$1" | tr -dc '0-9'); E=$(ffmpeg -v error -i "$1" -f null - 2>&1 | wc -l)
  echo "   $1: frames $G (expected $2), decode errors $E"; [ "$E" = "0" ] && [ "$G" = "$2" ]; }
cd /home/claude/nvidia || exit 1; date
ren() { n=$1; shift; F=$(python3 -c "import json;print(round(json.load(open('rm/src/nv_p$n.json'))['total']*30))")
  for c in "$@"; do rm -f rm/out/nvf/p$n/c$c.mp4; done
  (cd rm && H1_VOICE=vincent node render_full.mjs NVP$n 1 out/nvf/p$n 600 >> out/nvf/p$n.log 2>&1) || { echo "NVIDIA RENDER FAILED part $n"; tail -5 rm/out/nvf/p$n.log | cut -c1-200; clean; return 1; }
  clean
  bash h1/mux.sh $n nvf || { echo "NVIDIA MUX FAILED part $n"; return 1; }
  chk rm/out/nvf/Part$n.mp4 $F || { echo "NVIDIA CHECK part $n"; return 1; }; }
T=0
LIST=${1:-/home/claude/nv_chunks.txt}
# the list is read on its own file descriptor: ffmpeg and node read standard input and would swallow the rest of it
while read -r n cs <&3; do [ -z "$n" ] && continue; echo "== part $n: chunks $cs  ($(date +%H:%M))"; ren $n $cs < /dev/null || exit 1; done 3< $LIST
rm -rf /tmp/remotion-webpack-bundle-* 2>/dev/null
[ "$2" = "join" ] || { echo "NVIDIA parts of $LIST done"; date; exit 0; }
bash h1/final.sh /home/claude/nvidia/Nvidia_full_1080p.new.mp4 || { echo "NVIDIA JOIN FAILED"; exit 1; }
for n in 1 2 3 4 5 6 7 8 9 10 11; do T=$((T + $(ffprobe -v error -select_streams v:0 -count_packets -show_entries stream=nb_read_packets -of csv=p=0 rm/out/nvf/Part$n.mp4 | tr -dc '0-9'))); done
chk /home/claude/nvidia/Nvidia_full_1080p.new.mp4 $T || { echo "NVIDIA CHECK master"; exit 1; }
echo "NVIDIA master done"; date; df -h /home/claude | tail -1

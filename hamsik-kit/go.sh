#!/bin/bash
# Hamšík 720p draft on the Mac, step by step. Usage: bash go.sh STEP   (steps: clips photos voice align sheets render check)
cd "$(dirname "$0")"; export PATH="$PWD/.venv/bin:$PATH"; PY=.venv/bin/python
case "$1" in
  clips)  bash fetch.sh && $PY mkfoot.py ;;
  photos) $PY photos.py ;;
  voice)  $PY txg.py part1 part2 part3 part4 part5 && $PY txclean.py 1 2 3 4 5 && $PY join.py ;;
  align)  $PY align.py script.py vo/words.json 2>&1 | grep -E "WARN|total|matched"; $PY t0calc.py && $PY align.py script.py vo/words.json 2>&1 | grep -E "WARN|total|matched" ;;
  sheets) RES=1280x720 PROCS=8 $PY -P engine.py sheet sheets/chk 6 && ls sheets ;;
  render) rm -rf seg log mix.wav; PY=$PY RES=1280x720 bash run.sh how-good-was-marek-hamsik-720 40 8 ;;
  check)  N=how-good-was-marek-hamsik-720.mp4; $PY holdlv.py $N; ffmpeg -nostats -i $N -map 0:a -af ebur128=peak=true -f null - 2>&1 | grep -A12 Summary | grep -E "I:|Peak:" ;;
  *) echo "usage: bash go.sh clips|photos|voice|align|sheets|render|check" ;;
esac

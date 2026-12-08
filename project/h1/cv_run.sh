#!/usr/bin/env bash
# voice audition, everything after the audio arrives:  bash h1/cv_run.sh <ALL_VOICES….mp3>
# cuts the takes into lines, mixes each voice with the cold open's music and sounds, labels and joins.  Pictures must be rendered first (rm/render_cv.sh).
set -e; cd "$(dirname "$0")/.."
python3 h1/cv_slice.py "$1"
for v in $(python3 -c "import json;print(' '.join(json.load(open('tts/ev/takes.json'))['order']))"); do (cd h1 && H1_TL=cv_$v python3 mix_cv.py | tail -1); done
python3 h1/cv_mux.py

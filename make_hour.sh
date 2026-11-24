#!/bin/bash
# One-hour video, start to finish:   ./make_hour.sh <key>      (about 20 minutes on 2 cores)
# Quick 90-second test of the whole structure first:   EARND_MIN=1 ./make_hour.sh <key>   -> out_full/test-<key>.mp4
cd "$(dirname "$0")"; k=$1; set -eo pipefail
echo "START $k $(date +%H:%M:%S)"
python3 hourly.py check $k | tail -2      # loop diff must be 0: the 24 s effect loop closes exactly
python3 hourly.py loop $k | tail -1
python3 hourly.py audio $k | tail -2
python3 hourly.py py $k | tail -1
python3 hourly.py body $k | tail -1
python3 hourly.py mux $k | tail -2
rm -f work/${k}_intro.ts work/${k}_half.ts work/${k}_end.ts work/${k}_body1.ts work/${k}_body2.ts work/${k}.wav
echo "DONE $k $(date +%H:%M:%S)"

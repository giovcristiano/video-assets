#!/bin/bash
# The three-hour, three-course video:   ./make_dinner.sh        (about 50 minutes on 2 cores, output about 1 GB)
# Quick test (40 s work, 48 s breaks):   EARND_TEST=1 ./make_dinner.sh   -> out_full/test-dinner.mp4
cd "$(dirname "$0")"; set -e; mkdir -p out_full work
echo "START $(date +%H:%M:%S)"
python3 courses3h.py loops | tail -1
python3 courses3h.py audio | tail -4
python3 courses3h.py py | tail -1
python3 courses3h.py body
python3 courses3h.py mux | tail -2
echo "ALLDONE $(date +%H:%M:%S)"

#!/bin/bash
# A long session (3, 5 or 7 hours) start to finish:   ./make_session.sh <key>     (settings in scenes2.SESSIONS)
# Bitrate first:  python3 session.py loop <key> && python3 session.py test <key> 120   (keep the file under 2 GB for GitHub: raise EARND_CRF / lower EARND_ABR)
cd "$(dirname "$0")"; k=$1; set -eo pipefail   # pipefail: a failing step must stop the run (the library audio failed behind "| tail -1" and the run carried on)
echo "START $k $(date +%H:%M:%S)"
python3 session.py check $k | tail -1
python3 session.py loop $k | tail -1
python3 session.py audio $k | tail -1
python3 session.py py $k | tail -1
python3 session.py body $k
python3 session.py mux $k | tail -1
rm -f work/${k}_*.ts work/${k}_*.ts.done work/${k}.pcm
echo "DONE $k $(date +%H:%M:%S)"

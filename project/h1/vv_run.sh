#!/usr/bin/env bash
# Re-voice the whole film with Vincent once the three joined files are here:  bash h1/vv_run.sh <1_of_3.mp3> <2_of_3.mp3> <3_of_3.mp3>
# cut into lines + cue times -> timelines for all parts -> mixes.  Rendering is separate (rm/render_hd.sh).
set -e; cd "$(dirname "$0")/.."; V=vincent
python3 h1/vv_build.py $V "$1=k01,k02,k03,k04,k05,k06" "$2=k07,k08,k09,k10,k11,k12" "$3=k13,k14,k15,k16,k17,k18,k19"
H1_VOICE=$V python3 h1/build.py 1 2 3 4 5 6 7 8 9 10 | grep -E "^h1_p"
for n in 1 2 3 4 5 6 7 8 9 10; do H1_VOICE=$V python3 h1/mix_p$n.py 2>&1 | grep -E "voice|wrote|rror" | tr '\n' ' '; echo; done
python3 h1/gapcheck.py 1 2 3 4 5 6 7 8 9 | tail -30

#!/bin/bash
# run_master.sh PAGE LAYOUT DIR TOTALCHUNKS -> two workers (even/odd), resumable
PAGE=$1; LAYOUT=$2; DIR=$3; N=$4; mkdir -p $DIR /home/claude/neon/logs
EV=""; OD=""; for ((k=0;k<N;k++)); do if ((k%2==0)); then EV="$EV $k"; else OD="$OD $k"; fi; done
export LR_PAGE=$PAGE LR_LAYOUT=$LAYOUT LR_DIR=$DIR LR_SCALE=1.3333 LR_Q=1.0 LR_CRF=10 LR_PRESET=medium
tag=$(basename $DIR)
python3 /home/claude/neon/render_neon.py $EV >> /home/claude/neon/logs/${tag}_0.log 2>&1 &
python3 /home/claude/neon/render_neon.py $OD >> /home/claude/neon/logs/${tag}_1.log 2>&1 &
wait

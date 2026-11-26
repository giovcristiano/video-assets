#!/bin/bash
# push2.sh page Name : moves a finished render into the masters repo (two-minute-styles/), pushes, drops the local master copy
p=$1; n=$2; O=/home/claude/five/out2; M=/home/claude/va-rb-masters; D=$M/two-minute-styles; mkdir -p $D
[ -f $O/${p}_MASTER_1440p.mp4 ] && [ -f $O/${p}_1080p.mp4 ] || { echo "missing $p"; exit 1; }
mv $O/${p}_MASTER_1440p.mp4 $D/${n}_MASTER_1440p.mp4; cp $O/${p}_1080p.mp4 $D/${n}_1080p.mp4; mv $O/${p}_1080p.mp4 $O/${n}_1080p.mp4
cd $M && git add two-minute-styles && git commit -q -m "Two-minute styles round: $n (1440p master, 1080p copy)

Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01UKDDPpFMeuKfSVwYM22W4H" && git push -q origin reality-bending-masters 2>&1 | tail -2
if [ "$(git ls-remote origin refs/heads/reality-bending-masters | cut -f1)" = "$(git rev-parse HEAD)" ]; then git update-index --skip-worktree two-minute-styles/${n}_MASTER_1440p.mp4 && rm two-minute-styles/${n}_MASTER_1440p.mp4; echo "pushed $n"; else echo "PUSH NOT CONFIRMED $n"; fi

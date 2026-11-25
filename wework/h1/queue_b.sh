#!/usr/bin/env bash
# parts 6-10 after parts 1-5 (one render at a time; a separate job so neither runs into the 2-hour limit)
cd /home/claude/wework
while pgrep -f "render_parts.sh 1 2 3 4 5" > /dev/null; do sleep 10; done
bash h1/render_parts.sh 6 7 8 9 10

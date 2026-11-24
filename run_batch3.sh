#!/bin/bash
# Videos 12-16, shortest first. Log: /tmp/batch3.log
cd "$(dirname "$0")"
for k in cider xmas; do ./make_hour.sh $k || echo "FAILED $k"; done
for k in rooftop pancakes teahouse; do ./make_session.sh $k || echo "FAILED $k"; done
echo "ALL DONE $(date +%H:%M:%S)"

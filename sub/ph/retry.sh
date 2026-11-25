#!/bin/bash
# loop dl.py over the whole list a few times (thumbnails appear a while after warming)
for r in 1 2 3 4 5 6; do
  python3 dl.py list.tsv > dlall_$r.log 2>&1
  tail -1 dlall_$r.log | grep -q '^$' && break
  sleep 60
done

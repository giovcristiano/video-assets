#!/usr/bin/env bash
# slow, sequential Commons downloads (the API rate-limits this machine): one file every 20 s
cd /home/claude/palantir
while IFS='|' read -r key title w; do
  [ -z "$key" ] && continue
  [ -f "dl_photos/$key.jpg" ] && { echo "have $key"; continue; }
  python3 h1/commons.py get "$key" "$title" "${w:-2560}" || echo "FAILED $key"
  sleep 150
done < "$1"
echo BATCHDONE

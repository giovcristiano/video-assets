#!/usr/bin/env bash
# slow Commons searches (rate-limited machine): one query every 75 s, results appended to h1/commons_found.txt
cd /home/claude/palantir
while IFS= read -r q; do
  [ -z "$q" ] && continue
  echo "### $q" >> h1/commons_found.txt
  python3 h1/commons.py search "$q" 8 >> h1/commons_found.txt 2>&1 || echo "FAILED $q" >> h1/commons_found.txt
  sleep 75
done < "$1"
echo SEARCHDONE >> h1/commons_found.txt

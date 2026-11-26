#!/usr/bin/env bash
# sequential, slow Commons work (the API rate-limits): bash h1/jobs.sh h1/jobs1.txt
cd "$(dirname "$0")/.."
while IFS='|' read -r cmd a b; do [ -z "$cmd" ] && continue
  if [ "$cmd" = get ]; then [ -f "dl_photos/$a.jpg" ] || python3 h1/commons.py get "$a" "$b" 2560 >> h1/commons_get.log 2>&1 || echo "FAILED $a" >> h1/commons_get.log
  else echo "### $a" >> h1/commons_found.txt; python3 h1/commons.py search "$a" 10 >> h1/commons_found.txt 2>&1 || echo "FAILED $a" >> h1/commons_found.txt; fi
  sleep ${GAP:-7}
done < "$1"
echo JOBSDONE >> h1/commons_found.txt

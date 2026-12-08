#!/usr/bin/env bash
cd "$(dirname "$0")/.."; : > h1/commons_found.txt
while IFS= read -r q; do [ -z "$q" ] && continue; echo "### $q" >> h1/commons_found.txt; python3 h1/commons.py search "$q" 10 >> h1/commons_found.txt 2>&1 || echo "FAILED $q" >> h1/commons_found.txt; sleep 2; done < h1/q.txt
echo SEARCHDONE >> h1/commons_found.txt

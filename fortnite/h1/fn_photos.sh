#!/usr/bin/env bash
# Commons downloads for the Fortnite film, run on the box (slow on purpose: the API rate-limits):  bash h1/fn_photos.sh [list]
cd "$(dirname "$0")/.."; . /workspace/tg/venv/bin/activate 2>/dev/null; mkdir -p rm/public/a/photos dl_photos
while IFS='|' read -r key title w; do [ -z "$key" ] && continue; [ -f "rm/public/a/photos/$key.jpg" ] && continue
  for try in 1 2 3; do python3 h1/commons.py get "$key" "$title" "${w:-2560}" && { python3 h1/install_photos.py "$key"; break; } || sleep 20; done; sleep 7
done < "${1:-h1/fn_photos.txt}"
echo PHOTOSDONE

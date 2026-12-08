#!/usr/bin/env bash
# Fetch every Commons photograph in h1/commons_list.txt (48 titles per API call, one call a minute: Wikimedia throttles this client name), then install them.
#   bash h1/commons_all.sh        Run it again if some are still missing: it skips what it already has.
cd "$(dirname "$0")/.."; N=$(grep -c '|' h1/commons_list.txt)
for i in 1 2 3 4 5 6 7 8 9 10 11 12; do
  have=$(for k in $(cut -d'|' -f1 h1/commons_list.txt); do [ -s dl_photos/$k.jpg ] && echo $k; done | wc -l)
  echo "pass $i: $have of $N"; [ "$have" -ge "$N" ] && break
  python h1/commons_many.py h1/commons_list.txt 2>&1 | tail -n 70; sleep 60
done
python h1/install_photos.py $(ls dl_photos | sed 's/\.jpg$//') | tail -n 2
for k in $(cut -d'|' -f1 h1/commons_list.txt); do [ -s rm/public/a/photos/$k.jpg ] || echo "STILL MISSING $k"; done

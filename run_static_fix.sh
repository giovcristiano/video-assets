#!/bin/bash
# Clean echo (music.DARK_ROOM) on every finished video: new sound, picture copied untouched, pushed to GitHub as a new version.
# Order = the posting plan. Log: /tmp/static_fix.log
cd "$(dirname "$0")"; set -o pipefail
hr() {   # one-hour video: key, current file, new tag, new file
  python3 hourly.py remux $1 out_full/$2 $3 | tail -1 && chk $4 && ./push_master.sh $4 | tail -1 && rm -f out_full/$2 || echo "FAILED $1"; }
se() {   # long session: key, current file, new file (session.py remux works in place on out_full/earnd-<title>.mp4)
  base=out_full/earnd-$(python3 -c "import hourly, simple as S; print(S.SCENES['$1']['title'])").mp4
  [ "out_full/$2" != "$base" ] && ln -f out_full/$2 $base
  python3 session.py remux $1 | tail -1 && mv $base out_full/$3 && chk $3 && ./push_master.sh $3 | tail -1 && { [ "out_full/$2" != "$base" ] && rm -f out_full/$2; true; } || echo "FAILED $1"; }
chk() {   # loudness of 4 minutes in the middle + headphone balance at three points, into the log
  f=out_full/$1; d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $f | cut -d. -f1)
  echo "CHECK $1 $(ffmpeg -nostats -ss $((d/2)) -t 240 -i $f -af ebur128=peak=true -f null - 2>&1 | grep -E 'I:|Peak:' | tail -2 | tr -s ' ' | tr '\n' ' ')"
  for s in $((d/6)) $((d/2)) $((d*5/6)); do echo "  $s $(python3 hpcheck.py $f $s 60 2>/dev/null | grep -E '30-150|ILD' | tr -s ' ' | tr '\n' ' ')"; done; }
echo "START $(date +%H:%M:%S)"
hr burger earnd-1-burger-by-the-window-v4.mp4 v5 earnd-1-burger-by-the-window-v5.mp4
hr ramen earnd-4-ramen-in-the-alley-v4.mp4 v5 earnd-4-ramen-in-the-alley-v5.mp4
hr cocoa earnd-3-hot-chocolate-in-the-cabin-v4.mp4 v5 earnd-3-hot-chocolate-in-the-cabin-v5.mp4
python3 courses3h.py remux out_full/earnd-three-course-dinner-v3.mp4 out_full/earnd-three-course-dinner-v4.mp4 | tail -1 && chk earnd-three-course-dinner-v4.mp4 && ./push_master.sh earnd-three-course-dinner-v4.mp4 | tail -1 && rm -f out_full/earnd-three-course-dinner-v3.mp4 || echo "FAILED dinner"
hr pizza earnd-5-pizza-from-the-oven-v4.mp4 v5 earnd-5-pizza-from-the-oven-v5.mp4
hr cart earnd-2-the-chef-at-his-cart-v4.mp4 v5 earnd-2-the-chef-at-his-cart-v5.mp4
hr pie earnd-7-apple-pie-on-the-windowsill.mp4 v2 earnd-7-apple-pie-on-the-windowsill-v2.mp4
se train earnd-9-the-night-train-3-hours.mp4 earnd-9-the-night-train-3-hours-v2.mp4
hr xmas earnd-13-christmas-eve-by-the-tree.mp4 v2 earnd-13-christmas-eve-by-the-tree-v2.mp4
se campfire earnd-10-campfire-under-the-stars-5-hours-v2.mp4 earnd-10-campfire-under-the-stars-5-hours-v3.mp4
se library earnd-11-the-library-at-night-7-hours.mp4 earnd-11-the-library-at-night-7-hours-v2.mp4
hr harbour earnd-8-fish-and-chips-on-the-pier.mp4 v2 earnd-8-fish-and-chips-on-the-pier-v2.mp4
hr cider earnd-12-cinnamon-donuts-at-the-cider-farm.mp4 v2 earnd-12-cinnamon-donuts-at-the-cider-farm-v2.mp4
echo "ALL DONE $(date +%H:%M:%S)"

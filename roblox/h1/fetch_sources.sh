#!/bin/bash
# fetch.sh : every source h1/footage.py uses, picture only, 1080p max, no AV1 -> src/<id>[_a_b].mp4
cd /workspace/tg/roblox/src; . /workspace/tg/venv/bin/activate
for nm in DZo6u0c7DWk ER5c9YOyCoA sme76WoJ_-U eAvXhNlO-rA FlwaW69OQC4 7S9xh69I7Go 1EhPECwVvUo 1Gum-zgUpFY wrt2Cs5LbbI mq0CXVCxhl8 dYnwWWomNIM tyRxtNBaK0Y LTnMKjXEnMY PkNcd9uVF0Y_98_128 PkNcd9uVF0Y_336_356 QWg8LbV6dpM_40_80 fklDq4AUClA_46_80 TfkmnWqTJWA LHdA7Yc-8Rg _EPelwsaF9E_45_150 UvVEzQAEwY8 bzXzGMbdQfY VL6rYNmfrjM A9AnJm5h0jU ULyUh4UG_6I G6JFUa5tcrM mvQmmTMXoFw fs2PV8JDiS4 cmiq6-qqX3U 85PNb99CT68 tVeEucGN8MU oy3LFc_yFs4 S-fKAVMkEk8 nKiWWH7eCtY 8GST_Nz5irA 97dyt7MXWpo jt8r9V_1mZM kmSZ0wlBJcI ZqFgDAwthUM_300_325; do
  [ -s $nm.mp4 ] && continue
  id=${nm:0:11}; s=""; rest=${nm:12}; [ -n "$rest" ] && s="--download-sections *${rest/_/-}"
  yt-dlp -q --no-warnings -S "res:1080,+br" -f "bv*[vcodec!^=av01]" $s --remux-video mp4 -o "$nm.%(ext)s" --print-to-file "$nm|%(upload_date)s|%(channel)s|%(license)s|%(duration)s|%(width)sx%(height)s|%(vcodec)s|%(title)s" ../meta_dl.txt -- "$id" < /dev/null && echo "ok $nm" || echo "FAIL $nm"
done; echo FETCHDONE

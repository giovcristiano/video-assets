#!/bin/sh
# short sections of the recordings listed in list.txt (key id start end), stream copy only (no re-encode on the Mac)
cd "$(dirname "$0")"; export SSL_CERT_FILE=$(./venv/bin/python -c "import certifi;print(certifi.where())")
while read k id a b; do [ -s dl/$k.mp4 ] && continue; ./venv/bin/yt-dlp -q --no-warnings -S "res:1080,fps:30,vcodec:h264" -f "bv*" --download-sections "*$a-$b" -o "dl/$k.%(ext)s" --remux-video mp4 "https://www.youtube.com/watch?v=$id" 2>&1 | tail -1; echo "$k $(ls -la dl/$k.mp4 2>/dev/null | awk '{print $5}')"; done < list.txt
./venv/bin/yt-dlp --skip-download --print "%(id)s | %(license)s | %(channel)s | %(title).60s | %(upload_date)s" $(awk '{print "https://www.youtube.com/watch?v="$2}' list.txt) 2>/dev/null > meta.txt; echo ALLDONE

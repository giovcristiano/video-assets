#!/usr/bin/env bash
# checks on the finished film + the 720p preview + contact sheets (a frame every 5 s).   bash h1/check.sh
R=$(cd "$(dirname "$0")/.." && pwd); cd "$R"; F=The_Entire_Story_of_Angry_Birds_1080p.mp4; O=rm/out/chk; mkdir -p $O; rm -f $O/cs_*.jpg
echo "duration $(ffprobe -v error -show_entries format=duration -of csv=p=0 $F) frames $(ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets,width,height,r_frame_rate -of csv=p=0 $F)"
(ffmpeg -v error -i $F -f null - 2>&1 | wc -l | sed 's/^/decode errors /') &
(ffmpeg -hide_banner -i $F -af loudnorm=I=-16:TP=-1:LRA=20:print_format=json -vn -f null - 2>&1 | grep -E '"input_i"|"input_tp"') &
(ffmpeg -hide_banner -i $F -vf blackdetect=d=0.3:pix_th=0.06 -an -f null - 2>&1 | grep blackdetect | sed 's/.*black_start/black_start/' ) &
(ffmpeg -v error -y -i $F -vf "fps=1/5,scale=512:288,tile=6x6" -q:v 5 $O/cs_%02d.jpg) &
(ffmpeg -v error -y -i $F -vf scale=1280:720 -c:v libx264 -preset medium -b:v 150k -maxrate 220k -bufsize 600k -c:a aac -b:a 40k -ac 1 -ar 48000 -movflags +faststart Angry_Birds_full_preview.mp4; ls -la Angry_Birds_full_preview.mp4 | awk '{print "preview bytes", $5}') &
wait; ls $O; sha256sum $F Angry_Birds_full_preview.mp4

#!/usr/bin/env bash
# Checks on the finished film and the things made from it: counts, decode, loudness, black, contact sheets (a frame every 5 s), the 720p preview, checksums.
R=$(cd "$(dirname "$0")/.." && pwd); cd "$R/rm/out" || exit 1; . /workspace/tg/venv/bin/activate
F=The_Entire_Story_of_Rocket_League_1080p.mp4; P=Rocket_League_full_preview.mp4
echo "duration $(ffprobe -v error -show_entries format=duration -of csv=p=0 $F) frames $(ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 $F) $(ffprobe -v error -select_streams v -show_entries stream=width,height,r_frame_rate,codec_name -of csv=p=0 $F) size $(du -h $F | cut -f1)"
echo "decode errors: $(ffmpeg -v error -i $F -f null - 2>&1 | wc -l)"
ffmpeg -hide_banner -i $F -af loudnorm=I=-16:TP=-1:LRA=20:print_format=json -f null - 2>&1 | grep -E '"input_i"|"input_tp"|"input_lra"'
echo "black (>=0.3 s, 98% of pixels under 10%):"; ffmpeg -hide_banner -i $F -vf blackdetect=d=0.3:pic_th=0.98:pix_th=0.10 -an -f null - 2>&1 | grep blackdetect | sed 's/.*black_start/black_start/'
echo "silence (>=1.5 s under -50 dB):"; ffmpeg -hide_banner -i $F -af silencedetect=n=-50dB:d=1.5 -vn -f null - 2>&1 | grep silence_ | sed 's/.*silence_/silence_/' | head -20
rm -rf cs; mkdir -p cs; ffmpeg -v error -y -i $F -vf "fps=1/5,scale=480:270,drawtext=text='%{pts\:hms}':x=6:y=4:fontsize=18:fontcolor=yellow:box=1:boxcolor=black@0.5,tile=4x4" -q:v 4 cs/cs_%02d.jpg; ls cs | wc -l
[ -f $P ] || ffmpeg -v error -y -i $F -vf scale=1280:720 -c:v libx264 -preset medium -b:v 150k -maxrate 190k -bufsize 600k -c:a aac -ac 1 -ar 48000 -b:a 32k -movflags +faststart $P
echo "preview $(du -h $P | cut -f1) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $P)"; sha256sum $F $P

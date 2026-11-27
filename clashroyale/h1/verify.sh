#!/usr/bin/env bash
# Checks on the finished film: frames, duration, decode errors, loudness, black, and contact sheets (a frame every 5 s, 30 per sheet).   bash h1/verify.sh <film.mp4> <outdir>
F=$1; O=${2:-/dev/shm/tg/royale/verify}; mkdir -p $O; rm -f $O/cs_*.jpg
echo "duration $(ffprobe -v error -show_entries format=duration -of csv=p=0 $F) frames $(ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 $F) size $(du -h $F | cut -f1)"
ffprobe -v error -select_streams v -show_entries stream=width,height,r_frame_rate,codec_name -of csv=p=0 $F
echo "decode errors: $(ffmpeg -v error -i $F -f null - 2>&1 | wc -l)"
ffmpeg -hide_banner -i $F -af loudnorm=I=-16:TP=-1:LRA=20:print_format=json -f null - 2>&1 | grep -E '"input_i"|"input_tp"|"input_lra"'
echo "black:"; ffmpeg -hide_banner -i $F -vf blackdetect=d=0.4:pix_th=0.06 -an -f null - 2>&1 | grep blackdetect | sed 's/.*black_start/black_start/' | head -20
ffmpeg -v error -y -i $F -vf "fps=1/5:start_time=2.5,scale=512:288,tile=5x6" -q:v 4 $O/cs_%02d.jpg; ls $O | wc -l
sha256sum $F

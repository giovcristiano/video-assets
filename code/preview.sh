#!/bin/bash
# preview.sh in.mp4 out.mp4 : fits under ~28 MiB
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$1")
VB=$(python3 -c "print(int(28*8*1024*1024/$D/1000 - 56))")
if [ $VB -gt 700 ]; then S=1280:720; elif [ $VB -gt 300 ]; then S=960:540; else S=640:360; fi
ffmpeg -v error -y -i "$1" -vf scale=$S -c:v libx264 -preset slow -b:v ${VB}k -maxrate $((VB*2))k -bufsize $((VB*4))k -pass 1 -passlogfile /dev/shm/pl_$$ -an -f null /dev/null && \
ffmpeg -v error -y -i "$1" -vf scale=$S -c:v libx264 -preset slow -b:v ${VB}k -maxrate $((VB*2))k -bufsize $((VB*4))k -pass 2 -passlogfile /dev/shm/pl_$$ -c:a aac -b:a 48k -ac 1 -movflags +faststart "$2"
ls -la "$2"; echo $S $VB

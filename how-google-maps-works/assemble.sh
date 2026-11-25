set -e
cd /home/claude/gm
LEADS=(0.4 3.2 3.2 3.2 3.2 3.2 3.2 0.5)
rm -f out/list.txt
for i in 0 1 2 3 4 5 6 7; do
  d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 out/ch$i.mp4)
  ms=$(python3 -c "print(int(${LEADS[$i]}*1000))")
  ffmpeg -y -loglevel error -i audio/c$i.mp3 -af "adelay=${ms}:all=1,apad" -t $d -ar 48000 -ac 2 -c:a pcm_s16le out/a$i.wav
  echo "file 'ch$i.mp4'" >> out/list.txt
done
ffmpeg -y -loglevel error -f concat -safe 0 -i out/list.txt -c copy out/video_1080.mp4
ffmpeg -y -loglevel error -i out/a0.wav -i out/a1.wav -i out/a2.wav -i out/a3.wav -i out/a4.wav -i out/a5.wav -i out/a6.wav -i out/a7.wav -filter_complex "concat=n=8:v=0:a=1,loudnorm=I=-15.5:TP=-1.0:LRA=11" -ar 48000 -c:a pcm_s16le out/audio_full.wav
ffmpeg -y -loglevel error -i out/video_1080.mp4 -i out/audio_full.wav -vf "scale=2560:1440:flags=lanczos" -c:v libx264 -preset medium -crf 17 -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -movflags +faststart -shortest out/How_Google_Maps_Works_1440p.mp4
ffprobe -v error -show_entries format=duration,size -of csv=p=0 out/How_Google_Maps_Works_1440p.mp4

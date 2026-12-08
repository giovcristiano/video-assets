# checks on the finished master + preview + 5 s contact sheets
cd /workspace/tg/roblox; F=The_Entire_Story_of_Roblox_v2_1080p.mp4; P=Roblox_v2_preview.mp4
echo "size $(stat -c %s $F)"; ffprobe -v error -show_entries format=duration:stream=codec_name,width,height,r_frame_rate,nb_frames -of compact $F
echo "frames $(ffprobe -v error -count_frames -select_streams v -show_entries stream=nb_read_frames -of csv=p=0 $F)"
echo "decode errors: $(ffmpeg -v error -i $F -f null - 2>&1 | wc -l)"
ffmpeg -nostats -i $F -map 0:a -af ebur128=peak=true -f null - 2>&1 | grep -A12 "Summary" | grep -E "I:|Peak:"
echo "audio identical to v1 track: $(ffmpeg -v error -i $F -map 0:a -c copy -f md5 - ) vs $(ffmpeg -v error -i keep/v1_audio.m4a -map 0:a -c copy -f md5 -)"
echo "black:"; ffmpeg -nostats -i $F -vf blackdetect=d=0.25:pix_th=0.06 -an -f null - 2>&1 | grep black_start
sha256sum $F
ffmpeg -v error -y -i $F -vf scale=1280:720 -c:v libx264 -preset slow -b:v 130k -maxrate 200k -bufsize 400k -c:a aac -b:a 48k -movflags +faststart $P
echo "preview $(stat -c %s $P) $(sha256sum $P | cut -c1-64)"
mkdir -p cs5; rm -f cs5/*.jpg; d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $F)
ffmpeg -v error -y -i $F -vf "fps=1/5,scale=320:-2,drawtext=text='%{eif\:n*5\:d}':fontcolor=yellow:fontsize=18:borderw=2:x=4:y=4,tile=6x8" -q:v 5 cs5/s_%02d.jpg
ls cs5 | wc -l; echo CHECKDONE

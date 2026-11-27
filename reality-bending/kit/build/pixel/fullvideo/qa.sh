# qa.sh V : black frames, frozen video, loudness, a 24-frame sheet
V=$1; f=/root/transurfer/out${V^^}/full_1080p.mp4; D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $f)
echo "black: $(ffmpeg -nostdin -i $f -vf "blackdetect=d=1.5:pix_th=0.06" -an -f null - 2>&1 | grep -c black_start)"
echo "frozen(>12s): $(ffmpeg -nostdin -i $f -vf "freezedetect=n=0.0005:d=12" -an -f null - 2>&1 | grep -c freeze_start)"
ffmpeg -nostdin -i $f -vn -af ebur128=peak=true -f null - 2>&1 | grep -A12 Summary | grep -E "I:|Peak:" | tr -s ' '
rm -rf /tmp/qa$V; mkdir -p /tmp/qa$V; for k in $(seq 0 23); do t=$(python3 -c "print(round(($k+.5)*$D/24,1))"); ffmpeg -nostdin -v error -ss $t -i $f -frames:v 1 -vf scale=480:270 /tmp/qa$V/s_$(printf %02d $k).jpg; done
ffmpeg -nostdin -v error -y -i /tmp/qa$V/s_%02d.jpg -vf tile=4x6 -frames:v 1 -q:v 4 /root/transurfer/out${V^^}/sheet.jpg; rm -rf /tmp/qa$V; echo sheet ok

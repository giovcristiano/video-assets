#!/bin/bash
# finalize2.sh CHUNKDIR AUDIO OUTBASE  (disk-lean)
# One pass: concat chunks + mux audio -> OUTBASE_MASTER_1440p.mp4, verify, make OUTBASE_1080p.mp4,
# print sha256, and if > 2 GB split into ~1.9 GB .partNofM pieces and drop the joined file (parts rejoin with cat).
# Chunks are deleted (by the names in files.txt) once the joined master's duration checks out; KEEP_CHUNKS=1 keeps them.
set -e
D=$1; A=$2; O=$3
ls $D/chunk_*.mp4 | grep -v tmp | sort > $D/files.txt
sed "s#^#file '#; s#\$#'#" $D/files.txt > $D/list.txt
DUR=$(python3 - "$D/files.txt" <<'EOF'
import sys, subprocess
t = 0.0
for f in open(sys.argv[1]).read().split():
    t += float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).decode())
print(f'{t:.3f}')
EOF
)
echo "video duration $DUR s from $(wc -l < $D/files.txt) chunks"
FO=$(python3 -c "print(max(0, $DUR - 1.5))")
ffmpeg -nostdin -hide_banner -loglevel error -y -f concat -safe 0 -i $D/list.txt -i $A -map 0:v -map 1:a -c:v copy -c:a aac -b:a 384k -ar 48000 -af "afade=t=out:st=$FO:d=1.5" -t $DUR -movflags +faststart -color_primaries bt709 -color_trc bt709 -colorspace bt709 ${O}_MASTER_1440p.mp4
MD=$(ffprobe -v error -show_entries format=duration -of csv=p=0 ${O}_MASTER_1440p.mp4)
python3 -c "import sys; d=abs($MD-$DUR); print('master duration', $MD, 'diff', round(d,3)); sys.exit(1 if d > .2 else 0)"
ffprobe -v error -select_streams v:0 -show_entries stream=width,height,codec_name,pix_fmt,r_frame_rate -of csv=p=0 ${O}_MASTER_1440p.mp4
# master verified: its chunks are no longer needed (Gio approved deleting render chunks once the master is joined)
if [ "${KEEP_CHUNKS:-0}" != "1" ]; then xargs -a $D/files.txt rm -f; echo "chunks removed"; fi
ffmpeg -nostdin -hide_banner -loglevel error -y -i ${O}_MASTER_1440p.mp4 -vf scale=1920:1080:flags=lanczos -c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart ${O}_1080p.mp4
ls -la ${O}_MASTER_1440p.mp4 ${O}_1080p.mp4
sha256sum ${O}_MASTER_1440p.mp4 | tee ${O}_MASTER_1440p.sha256
SZ=$(stat -c %s ${O}_MASTER_1440p.mp4)
if [ $SZ -gt 2000000000 ]; then
  N=$(( (SZ + 1900000000 - 1) / 1900000000 )); PS=$(( (SZ + N - 1) / N ))
  split -b $PS -d -a 1 ${O}_MASTER_1440p.mp4 ${O}_MASTER_1440p.mp4.part
  for f in ${O}_MASTER_1440p.mp4.part?; do i=${f##*part}; mv $f ${O}_MASTER_1440p.mp4.part$((i+1))of$N; done
  cat ${O}_MASTER_1440p.mp4.part*of$N | sha256sum
  rm -f ${O}_MASTER_1440p.mp4
  ls -la ${O}_MASTER_1440p.mp4.part*
fi

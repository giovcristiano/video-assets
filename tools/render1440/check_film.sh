#!/usr/bin/env bash
# independent check of a joined film:  check_film.sh <file> <frames expected> <report>
F=$1; N=$2; R=$3; { echo "file: $F  $(stat -c %s $F) bytes"
echo "container: $(ffprobe -v error -show_entries format=duration,start_time,bit_rate -of default=nw=1 $F | tr '\n' ' ')"
echo "video: $(ffprobe -v error -select_streams v:0 -count_packets -show_entries stream=codec_name,profile,width,height,pix_fmt,r_frame_rate,start_time,duration,nb_read_packets -of default=nw=1 $F | tr '\n' ' ')"
echo "audio: $(ffprobe -v error -select_streams a:0 -show_entries stream=codec_name,sample_rate,channels,bit_rate,start_time,duration -of default=nw=1 $F | tr '\n' ' ')"
t0=$(date +%s); ffmpeg -v error -nostdin -i $F -map 0:v -f null - -map 0:a -c:a pcm_s16le -f s16le /dev/shm/tycoon/chk_audio.raw 2> $R.decode.err; echo "full decode exit $? in $(( $(date +%s)-t0 )) s; decode error lines: $(wc -l < $R.decode.err)"
B=$(stat -c %s /dev/shm/tycoon/chk_audio.raw); rm -f /dev/shm/tycoon/chk_audio.raw
python3 -c "
b=$B; s=b/4; n=$N; v=n/30; print('decoded audio: %d samples = %.6f s'%(s,s/48000)); print('video: %d frames = %.6f s (+0.021 s start = %.6f s end)'%(n,v,v+0.021)); print('audio end minus video end: %.1f ms'%((s/48000-(v+0.021))*1000))"
echo "black stretches longer than 2.5 s: $(ffmpeg -nostdin -hide_banner -i $F -vf "scale=320:180,blackdetect=d=2.5:pix_th=0.06" -an -f null - 2>&1 | grep -c black_start)"
echo "sha256: $(sha256sum $F | cut -c1-64)"; echo CHECK_DONE; } > $R 2>&1

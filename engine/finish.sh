#!/bin/bash
# render + mix + captions + join + checks for one film, large files in /dev/shm. usage: finish.sh <key> <Name-for-file> <CaptionName>
K=$1; NAME=$2; CAP=$3
export SEGROOT=/dev/shm/nomicstube DEST=/dev/shm/nomicstube/out PY=/root/nomicstube/venv/bin/python JOBS=${JOBS:-24}
mkdir -p $DEST $SEGROOT/$K; cd /root/nomicstube/eco/engine
L=/root/nomicstube/finish_$K.log; echo "$(date +%H:%M:%S) start $K" > $L
(OMP_NUM_THREADS=4 $PY film_remix.py $K > ../$K/out/mix.log 2>&1; $PY film_srt.py $K $CAP >> ../$K/out/mix.log 2>&1; echo "$(date +%H:%M:%S) mix done" >> $L) &
bash film_render.sh $K >> $L 2>&1
wait
N=$(wc -l < $SEGROOT/$K/seg/plan.txt); echo "pieces $(ls $SEGROOT/$K/seg | grep -c '^p[0-9]*\.mp4$') of $N" >> $L
cat $SEGROOT/$K/seg/*.err 2>/dev/null | grep -v Fontconfig | tail -3 >> $L
grep -E "LUFS" ../$K/out/mix.log | tail -1 | cut -c1-140 >> $L
bash film_join.sh $K $NAME 2>&1 | grep -E "packets|duration|size|missing" >> $L
cd $DEST && sha256sum $NAME >> $L
echo "black $(ffmpeg -v error -i $NAME -vf 'blackdetect=d=0.4:pix_th=0.06' -an -f null - 2>&1 | grep -c black_start)" >> $L
ffmpeg -i $NAME -af ebur128 -vn -f null - 2>&1 | grep "I:" | tail -1 >> $L
ffmpeg -v error -y -i $NAME -vf "fps=1/27,scale=384:-1,tile=8x6" -frames:v 1 -q:v 4 sheet_$K.jpg
cp /root/nomicstube/eco/$K/out/NomicsTube_${CAP}_EN.srt $DEST/ 2>/dev/null
rm -f $DEST/${K}_video.mp4
echo "$(date +%H:%M:%S) DONE $K" >> $L

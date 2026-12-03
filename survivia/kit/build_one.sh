#!/bin/bash
# build_one.sh <animal> : needs /root/surv/<animal>/{spec.json,mix.wav,cues.json}
mkdir -p /root/surv/final; A=$1; D=/root/surv/$A; . /root/cvenv/bin/activate
cd $D && ([ -f mix.wav ] || ffmpeg -v error -y -i mix.m4a -ar 48000 mix.wav) && python3 /root/kit/resolve.py $D && NVENC=1 python3 /root/kit/build.py $D/plan.json /root/surv/final/${A}.mp4 && echo BUILD_OK $A

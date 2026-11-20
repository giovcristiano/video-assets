#!/usr/bin/env python3
"""vscan.py <video> <out.npz> : low-res (160x90 gray) scan of every frame. Saves consecutive-frame differences and per-frame mean brightness;
also 2-frame-apart differences, so one-frame flashes (A B A) and jumps can be found afterwards."""
import subprocess,sys,numpy as np
v,out=sys.argv[1],sys.argv[2]; W,H=160,90
p=subprocess.Popen(['ffmpeg','-v','error','-i',v,'-vf',f'scale={W}:{H}:flags=area,format=gray','-f','rawvideo','-'],stdout=subprocess.PIPE)
d1=[];d2=[];mean=[];prev=None;prev2=None;thumbs=[]
while True:
    b=p.stdout.read(W*H)
    if len(b)<W*H: break
    f=np.frombuffer(b,dtype=np.uint8).astype(np.int16)
    mean.append(f.mean())
    d1.append(np.abs(f-prev).mean() if prev is not None else 0.0)
    d2.append(np.abs(f-prev2).mean() if prev2 is not None else 0.0)
    prev2=prev; prev=f
np.savez(out,d1=np.array(d1),d2=np.array(d2),mean=np.array(mean)); print(v,len(d1),'frames')

#!/usr/bin/env python3
"""bardiff.py <new.mp4> <old.mp4> <out.npz> : compare two versions of a video frame by frame (320x180 gray).
Saves heat = how many frames each pixel differed in (shows WHERE the two versions differ), and per-frame share of differing pixels in the top 78% of the picture
(should stay ~0 when the only change is something removed from the bottom strip)."""
import subprocess, sys, numpy as np
A, B, out = sys.argv[1], sys.argv[2], sys.argv[3]; W, H = 320, 180
def rd(v): return subprocess.Popen(['ffmpeg', '-v', 'error', '-i', v, '-vf', f'scale={W}:{H}:flags=area,format=gray', '-f', 'rawvideo', '-'], stdout=subprocess.PIPE)
pa, pb = rd(A), rd(B); heat = np.zeros((H, W), np.int32); top = []; allf = []; cut = int(H * .78)
while True:
    a = pa.stdout.read(W * H); b = pb.stdout.read(W * H)
    if len(a) < W * H or len(b) < W * H: break
    d = np.abs(np.frombuffer(a, np.uint8).astype(np.int16) - np.frombuffer(b, np.uint8).astype(np.int16)).reshape(H, W) > 22
    heat += d; top.append(d[:cut].mean()); allf.append(d.mean())
np.savez(out, heat=heat, top=np.array(top), all=np.array(allf)); print(len(top), 'frames compared')

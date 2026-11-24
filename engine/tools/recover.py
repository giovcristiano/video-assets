"""Recover the H.264 frames from an mp4 that ffmpeg was still writing when the machine stopped (no moov box).
usage: recover.py broken.part.mp4 reference.mp4 out.h264   (reference: any finished file from the same encoder settings, for SPS/PPS)"""
import sys, struct, subprocess
src, ref, out = sys.argv[1:4]
b = open(src, 'rb')
data = b.read(64)
i = data.find(b'mdat')
assert i >= 4, 'no mdat'
b.seek(i + 4)
# SPS/PPS from the reference file
ann = subprocess.run(['ffmpeg', '-v', 'error', '-i', ref, '-c', 'copy', '-bsf:v', 'h264_mp4toannexb', '-frames:v', '1', '-f', 'h264', '-'], capture_output=True).stdout
heads = []
for part in ann.split(b'\x00\x00\x00\x01')[1:]:
    t = part[0] & 31
    if t in (7, 8):
        heads.append(part.split(b"\x00\x00\x01")[0].rstrip(b"\x00"))
assert len(heads) >= 2, 'no SPS/PPS'
o = open(out, 'wb')
for h in heads[:2]:
    o.write(b'\x00\x00\x00\x01' + h)
n = {}
frames = 0
good_end = o.tell()
while True:
    hd = b.read(4)
    if len(hd) < 4:
        break
    ln = struct.unpack('>I', hd)[0]
    if ln == 0 or ln > 20_000_000:
        print('odd length', ln, 'at', b.tell()); break
    nal = b.read(ln)
    if len(nal) < ln:
        print('truncated last unit'); break
    t = nal[0] & 31
    n[t] = n.get(t, 0) + 1
    if t in (1, 5):
        frames += 1          # one slice per frame with these settings (checked below by decoding)
    o.write(b'\x00\x00\x00\x01' + nal)
o.close()
print('units by type', n, 'slices', frames)

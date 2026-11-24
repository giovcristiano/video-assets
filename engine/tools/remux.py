"""Give a recovered raw H.264 stream its real presentation order and write an mp4 without re-encoding.
The decoder knows the display order; ffprobe reports, for every displayed frame, where its packet sits in the file."""
import sys, subprocess, av
from fractions import Fraction
raw, out = sys.argv[1:3]
pos = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'frame=pkt_pos', '-of', 'csv=p=0', raw], capture_output=True, text=True).stdout.split()
pos = [int(p.strip(',')) for p in pos if p.strip(',')]
disp = {p: i for i, p in enumerate(pos)}            # packet position -> display index
print('frames decoded', len(pos), 'unique', len(disp))
inp = av.open(raw, format='h264', options={'framerate': '30'})
ist = inp.streams.video[0]
o = av.open(out, 'w', format='mp4', options={'movflags': '+faststart'})
ost = o.add_stream_from_template(ist) if hasattr(o, 'add_stream_from_template') else o.add_stream(template=ist)
ost.time_base = Fraction(1, 30)
k = 0
worst = 0
for pkt in inp.demux(ist):
    if pkt.size == 0:
        continue
    d = disp.get(pkt.pos)
    if d is None:
        print('no display index for packet', k, pkt.pos); sys.exit(1)
    worst = max(worst, k - d)
    raw_bytes = bytes(pkt)
    key = b'\x00\x00\x01\x65' in raw_bytes[:64] or b'\x00\x00\x01\x25' in raw_bytes[:64] or b'\x00\x00\x01\x45' in raw_bytes[:64]
    # an IDR slice begins the packet (after SPS/PPS/SEI in the first one): look further in for that case
    if not key and k == 0:
        key = True
    if k == 0:
        # keep the parameter sets only in the file header, as x264's own mp4 files do. With them also inside the first
        # frame, ffmpeg's concat does not repeat them before later keyframes, and seeking in a joined film breaks.
        import re
        cuts = [m.start() for m in re.finditer(b'\x00\x00\x00\x01', raw_bytes)] + [len(raw_bytes)]
        raw_bytes = b''.join(raw_bytes[x:y] for x, y in zip(cuts, cuts[1:]) if (raw_bytes[x + 4] & 31) not in (7, 8))
        pkt = av.Packet(raw_bytes)
    pkt.stream = ost
    pkt.is_keyframe = key
    nkey = locals().get('nkey', 0) + (1 if key else 0)
    pkt.time_base = Fraction(1, 30)
    pkt.pts = d
    pkt.dts = k - 2                 # decode time: file order, two frames early, as x264 writes it (dts <= pts with 3 B-frames, pyramid off)
    pkt.duration = 1
    o.mux(pkt)
    k += 1
o.close(); inp.close()
print('packets', k, 'keyframes', nkey, 'largest (decode index - display index)', worst)

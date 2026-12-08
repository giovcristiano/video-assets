# one-off repair: fix_ts.py wrote the new part's pts-dts offsets in the wrong time base when the two files' time bases differ.
import av, json, sys
from fractions import Fraction
R, M, parts = sys.argv[1], sys.argv[2], [int(x) for x in sys.argv[3:]]
tot = [round(json.load(open(f'{R}/rm/src/rs_p{n}.json'))['total']*30) for n in range(1, 11)]
rng = []; a = 0
for n, t in enumerate(tot, 1):
    if n in parts: rng.append((a, a+t))
    a += t
src = av.open(f'{R}/{M}.fixed.mp4'); out = av.open(f'{R}/{M}.fixed2.mp4', 'w', options={'movflags': 'faststart'})
v, au = src.streams.video[0], src.streams.audio[0]
sv = out.add_stream_from_template(v); sa = out.add_stream_from_template(au)
vp = [p for p in src.demux(v) if p.dts is not None]; src.seek(0); ap = [p for p in src.demux(au) if p.dts is not None]
k = Fraction(90000, 15360); fr = int(1/(30*v.time_base)); ev = []
for i, p in enumerate(vp):
    if any(lo <= i < hi for lo, hi in rng):
        off = round(Fraction(p.pts - p.dts) / k / fr) * fr; p.pts = p.dts + off
    p.stream = sv; ev.append((float(p.dts * v.time_base), 0, p))
for p in ap: p.stream = sa; ev.append((float(p.dts * au.time_base), 1, p))
ev.sort(key=lambda e: (e[0], e[1]))
for _, _, p in ev: out.mux(p)
out.close(); print('frame', fr, 'ranges', rng, len(vp), len(ap))

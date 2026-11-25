"""Repair the video timestamps of a master made by swap_parts.sh (first version): the swapped file has every packet in the right order but
the unchanged parts' timestamps collapsed. Same packet count as the old master, so: dts = the old master's dts grid; pts - dts = the old
master's for unchanged parts, the new file's own for the re-rendered parts. Audio: the old master's packets, untouched.
  python3 fix_ts.py <film dir> <Master.mp4> <part numbers re-rendered...>   -> <Master>.fixed.mp4"""
import av, json, sys
R, M, new = sys.argv[1], sys.argv[2], set(int(x) for x in sys.argv[3:])
fr = [round(json.load(open(f'{R}/rm/src/rs_p{n}.json'))['total'] * 30) for n in range(1, 11)]
part_of = []; [part_of.extend([n + 1] * f) for n, f in enumerate(fr)]
old = av.open(f'{R}/{M}'); nw = av.open(f'{R}/{M}.new.mp4'); out = av.open(f'{R}/{M}.fixed.mp4', 'w', options={'movflags': 'faststart'})
ov, oa, nv = old.streams.video[0], old.streams.audio[0], nw.streams.video[0]
sv = out.add_stream_from_template(nv); sa = out.add_stream_from_template(oa)
ots = [(p.pts, p.dts) for p in old.demux(ov) if p.dts is not None]; assert len(ots) == len(part_of), (len(ots), len(part_of))
old.seek(0)
vp = [p for p in nw.demux(nv) if p.dts is not None]; assert len(vp) == len(ots)
ap = [p for p in old.demux(oa) if p.dts is not None]
ev = []
for i, p in enumerate(vp):
    off = int((p.pts - p.dts) * nv.time_base / ov.time_base) if part_of[i] in new else (ots[i][0] - ots[i][1])   # the two files can have different time bases
    p.dts = ots[i][1]; p.pts = ots[i][1] + off; p.time_base = ov.time_base; p.stream = sv; ev.append((float(p.dts * ov.time_base), 0, p))
for p in ap: p.stream = sa; ev.append((float(p.dts * oa.time_base), 1, p))
ev.sort(key=lambda e: (e[0], e[1]))
for _, _, p in ev: out.mux(p)
out.close(); print('written', len(vp), 'video and', len(ap), 'audio packets')

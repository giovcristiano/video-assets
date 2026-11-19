import sys, json
sys.path.insert(0, '/home/claude/mw'); import alignlib_mw as A
order = ["e0","e1","e2","e3","e4","e5","e6","e11","e7","e8","e12","e9","e10"]
starts = [0.0, 90.08, 223.92, 330.4, 447.28, 582.56, 696.32, 783.04, 961.52, 1106.64, 1242.72, 1416.0, 1523.28]; total = 1654.16
BY = {c['id']: c for c in A.chs}; CH = [BY[k] for k in order]
durs = [starts[i + 1] - starts[i] for i in range(len(starts) - 1)] + [total - starts[-1]]
A.run('/home/claude/mw/vo/mw16.wav', durs, CH, '/home/claude/mw/align_mw.json')

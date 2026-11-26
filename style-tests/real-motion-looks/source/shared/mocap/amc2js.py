#!/usr/bin/env python3
"""Convert CMU ASF/AMC motion capture to compact JS clips for the style harness.
  python3 amc2js.py RAW_DIR OUT_DIR
For every RAW_DIR/<sub>_<trial>.amc (with RAW_DIR/<sub>.asf) writes OUT_DIR/<sub>_<trial>.js:
  window.MOCAP=window.MOCAP||{}; window.MOCAP['79_93']={fps:30,n:N,joints:[names],height:H,frames:[[x,y,z,...],...]}
Units: centimetres, y up, the subject's standing height H ~ 170. Forward kinematics as in the CMU/AMC spec
(C = Euler(axis) with static xyz, local = C * Euler(dof) * C^-1).
"""
import sys, os, re, json, math
import numpy as np

def euler(rx, ry, rz):
    cx, sx, cy, sy, cz, sz = math.cos(rx), math.sin(rx), math.cos(ry), math.sin(ry), math.cos(rz), math.sin(rz)
    Rx = np.array([[1, 0, 0], [0, cx, -sx], [0, sx, cx]])
    Ry = np.array([[cy, 0, sy], [0, 1, 0], [-sy, 0, cy]])
    Rz = np.array([[cz, -sz, 0], [sz, cz, 0], [0, 0, 1]])
    return Rz @ Ry @ Rx

def parse_asf(path):
    txt = open(path, encoding='latin-1').read().replace('\r', '')
    lengthunit = float(re.search(r':units.*?length\s+([\d.]+)', txt, re.S).group(1))
    bones = {'root': dict(name='root', dir=np.zeros(3), length=0.0, axis=np.zeros(3), dof=['tx', 'ty', 'tz', 'rx', 'ry', 'rz'])}
    for blk in re.findall(r'begin(.*?)end', txt.split(':bonedata')[1].split(':hierarchy')[0], re.S):
        d = {}
        for line in blk.strip().split('\n'):
            p = line.split()
            if not p: continue
            if p[0] == 'name': d['name'] = p[1]
            elif p[0] == 'direction': d['dir'] = np.array(list(map(float, p[1:4])))
            elif p[0] == 'length': d['length'] = float(p[1])
            elif p[0] == 'axis': d['axis'] = np.radians(np.array(list(map(float, p[1:4]))))
            elif p[0] == 'dof': d['dof'] = p[1:]
        d.setdefault('dof', [])
        bones[d['name']] = d
    children = {}
    hier = txt.split(':hierarchy')[1]
    for line in re.search(r'begin(.*?)end', hier, re.S).group(1).strip().split('\n'):
        p = line.split()
        if p: children[p[0]] = p[1:]
    for b in bones.values():
        b['C'] = euler(*b['axis']); b['Ci'] = np.linalg.inv(b['C'])
    order, stack = [], ['root']
    parent = {'root': None}
    while stack:
        n = stack.pop(0); order.append(n)
        for c in children.get(n, []): parent[c] = n; stack.append(c)
    return bones, parent, order, lengthunit

def parse_amc(path):
    frames, cur = [], None
    for line in open(path, encoding='latin-1'):
        line = line.strip()
        if not line or line[0] in '#:': continue
        if line.isdigit():
            cur = {}; frames.append(cur); continue
        p = line.split(); cur[p[0]] = list(map(float, p[1:]))
    return frames

def fk(bones, parent, order, fr):
    R, P = {}, {}
    for n in order:
        b = bones[n]; vals = dict(zip(b['dof'], fr.get(n, [])))
        rot = euler(*np.radians([vals.get('rx', 0), vals.get('ry', 0), vals.get('rz', 0)]))
        if n == 'root':
            R[n] = b['C'] @ rot @ b['Ci']
            P[n] = np.array([vals.get('tx', 0), vals.get('ty', 0), vals.get('tz', 0)])
        else:
            pr = parent[n]
            R[n] = R[pr] @ b['C'] @ rot @ b['Ci']
            P[n] = P[pr] + b['length'] * (R[n] @ b['dir'])
    return P

def one(args):
    raw, out, f = args
    if True:
        clip = f[:-4]; sub = clip.split('_')[0]
        asf = os.path.join(raw, sub + '.asf')
        if not os.path.exists(asf): print('no asf for', clip); return
        bones, parent, order, lu = parse_asf(asf)
        frames = parse_amc(os.path.join(raw, f))
        src_fps = int(sys.argv[3]) if len(sys.argv) > 3 else None
        names = [n for n in order]
        pts = np.array([[P[n] for n in names] for P in (fk(bones, parent, order, fr) for fr in frames)])  # (F, J, 3)
        convert((clip, pts, names), out)

def main():
    from multiprocessing import Pool
    raw, out = sys.argv[1], sys.argv[2]; os.makedirs(out, exist_ok=True)
    fs = [f for f in sorted(os.listdir(raw)) if f.endswith('.amc')]
    with Pool(32) as pool: pool.map(one, [(raw, out, f) for f in fs])
    print('clips:', len(fs))

FPS_SRC = {}
def convert(c, out):
    clip, pts, names = c
    src = FPS_SRC.get(clip, 120)
    step = src / 30.0
    idx = np.arange(0, len(pts) - 1, step)
    i0 = np.floor(idx).astype(int); f = (idx - i0)[:, None, None]
    res = pts[i0] * (1 - f) + pts[np.minimum(i0 + 1, len(pts) - 1)] * f
    # inches-ish -> cm, scaled so standing head-to-foot height ~ 170 cm
    head = names.index('head'); feet = [names.index('ltoes'), names.index('rtoes')]
    h = np.median(res[:, head, 1] - res[:, feet, 1].min(axis=1))
    s = 170.0 / max(h, 1e-6); res = res * s
    floor = np.percentile(res[:, feet, 1].min(axis=1), 2); res[:, :, 1] -= floor
    data = dict(fps=30, n=len(res), joints=names, frames=np.round(res.reshape(len(res), -1), 1).tolist())
    with open(os.path.join(out, clip + '.js'), 'w') as fh:
        fh.write("window.MOCAP=window.MOCAP||{};window.MOCAP['%s']=%s;\n" % (clip, json.dumps(data, separators=(',', ':'))))
    print(clip, len(res), 'frames', f'{len(res)/30:.1f}s')

if __name__ == '__main__':
    idx = sys.argv[1] + '/../index.tsv'
    if os.path.exists(idx):
        for line in open(idx):
            p = line.rstrip('\n').split('\t')
            if len(p) >= 2 and p[1].isdigit(): FPS_SRC[p[0]] = int(p[1])
    main()

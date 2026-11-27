"""checks for the Costco scene list: counts that finish late, captions that overlap, cue totals; and for the extension
(chapters j to q): scene lengths, photo lengths, missing photos, gaps between animation starts. usage: cst_check.py"""
import sys
sys.argv = ['cst.py', 'none']
sys.path.insert(0, '/tmp/nteco/engine')
import house as Hs
CAPS = []
_pc = Hs.photo_cap


def photo_cap(name, t0, t1, *a, **k):
    caps = a[5] if len(a) > 5 else k.get('caps')
    CAPS.append((name, t0, t1, caps))
    return _pc(name, t0, t1, *a, **k)


Hs.photo_cap = photo_cap
import cst  # noqa: E402

SC = sorted(Hs.SC, key=lambda s: s[0])
ends = [(s, SC[i + 1][0] if i + 1 < len(SC) else Hs.DUR, fn.__name__) for i, (s, fn, xf) in enumerate(SC)]


def scene_at(t):
    for s, e, n in ends:
        if s <= t < e:
            return s, e, n
    return None


bad = 0
for (kind, t, x) in cst.SFX:
    sc = scene_at(t)
    if sc is None:
        print('cue outside film', kind, t); bad += 1; continue
    s, e, n = sc
    if kind == 'roll' and x > e - 0.3:
        print('LATE roll %.2f-%.2f in %s ending %.2f' % (t, x, n, e)); bad += 1
    if kind in ('land', 'lift', 'soft', 'marker') and t > e - 0.3:
        print('LATE %s %.2f in %s ending %.2f' % (kind, t, n, e)); bad += 1
    if n.startswith('PH'):
        print('cue on a photo', kind, t, n); bad += 1
for (name, t0, t1, caps) in CAPS:
    caps = sorted(caps or [], key=lambda c: c[0])
    for a, b in zip(caps, caps[1:]):
        if b[0] < a[1]:
            print('CAPTION OVERLAP', name, '%.2f<%.2f' % (b[0], a[1])); bad += 1
    sc = [e for (s, e, n) in ends if n.endswith(name)]
    for cpt in caps:
        if cpt[1] <= cpt[0] + 0.8:
            print('SHORT caption', name, cpt[2] + cpt[3]); bad += 1
        if sc and cpt[1] > sc[0] + 0.05:
            print('caption past scene end', name, cpt[3], '%.2f>%.2f' % (cpt[1], sc[0])); bad += 1
# ---- the extension, chapters j to q ----
X0, X1 = Hs.C('j01', -0.7), Hs.C('v01', -0.3)
xs = [(s, e, n) for (s, e, n) in ends if X0 <= s < X1]
anim = [(s, n) for (s, e, n) in xs if not n.startswith('PH') and n not in ('quote', 'title', 'final')]
for (s, e, n) in xs:
    if n.startswith('PH:?'):
        print('MISSING photo', n, '%.2f' % s); bad += 1
    if e - s > 20.5:
        print('LONG scene', n, '%.2f %.1f s' % (s, e - s)); bad += 1
    if n.startswith('PH') and not (2.9 <= e - s <= 9.6):
        print('photo length', n, '%.2f %.1f s' % (s, e - s))
prev = [s for (s, e, n) in ends if s < X0 and not n.startswith('PH') and n not in ('quote', 'title', 'final')][-1]
nxt = [s for (s, e, n) in ends if s >= X1 and not n.startswith('PH') and n not in ('quote', 'title', 'final')][0]
st = [prev] + [s for s, n in anim] + [nxt]
gx = [b - a for a, b in zip(st, st[1:])]
for a, b in zip(st, st[1:]):
    if b - a > 40.5:
        print('GAP between animation starts %.1f (%.1f > %.1f)' % (b - a, a, b)); bad += 1
tp = sum(e - s for (s, e, n) in xs if n.startswith('PH'))
print('extension: %d scenes, %d animation starts (%d distinct), longest gap %.1f s, %.0f of %.0f s on photographs' %
      (len(xs), len(anim), len(set(n for s, n in anim)), max(gx), tp, X1 - X0))
print('title cues', sum(1 for c in cst.SFX if c[0] == 'title'), 'cues', len(cst.SFX), 'problems', bad)

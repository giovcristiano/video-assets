"""Sound cues for the gas station film, read off the scene list itself: the builders are wrapped before gas.py is imported,
so every count, card row, marker and drawing step reports its time. Writes nothing to the picture.
usage: import gas_events; gas_events.EV -> list of (kind, t, extra)"""
import sys
sys.path.insert(0, '/home/claude/eco/engine')
import house as Hs
import gas_draw as D

EV = []


def ev(kind, t, x=None):
    if t is not None:
        EV.append((kind, float(t), x))


def count(t0, t1, moving=True):
    if moving and t1 - t0 >= 0.3:
        ev('roll', t0, t1)
    else:
        ev('land', t1)


def wrap(mod, name, fn):
    orig = getattr(mod, name)

    def w(*a, **k):
        fn(*a, **k)
        return orig(*a, **k)
    setattr(mod, name, w)


def _num(t_in, phases, lines, size=300, foot=None):
    for (t0, t1, v0, v1, fmt) in phases:
        count(t0, t1, v0 != v1)


def _pair(t0, left, right, *a, **k):
    for p in (left, right):
        count(p[0], p[1], p[1] - p[0] >= 0.5)


def _ledger(title, rows, t0, total=None, mark=None, **k):
    ev('paper', t0 - 0.1)
    for i, r in enumerate(rows):
        ev('lift', r[2], 67 + (i % 3) * 2)
    if total:
        ev('lift', total[2], 72)
    if mark:
        ev('marker', mark[1])


def _words(rows, *a, **k):
    for i, r in enumerate(rows):
        ev('soft', r[1], 62 + i * 2 + (5 if len(r) > 2 and r[2] else 0))


wrap(Hs, 'numscene', _num)
wrap(Hs, 'pair_scene', _pair)
wrap(Hs, 'ledger_scene', _ledger)
wrap(Hs, 'words_scene', _words)
wrap(Hs, 'date_scene', lambda s, t_in, *a, **k: ev('land', t_in + 0.12))
wrap(Hs, 'name_scene', lambda name, sub, t_name, *a, **k: ev('soft', t_name, 64))
wrap(Hs, 'quote_scene', lambda lines, kl, key, who, role, t_q, t_mark, t_attr, *a, **k: ev('marker', t_mark))
wrap(Hs, 'title_scene', lambda name, lines, t0, *a, **k: ev('title', t0 + 0.25))
for _n in ('numscene', 'pair_scene', 'ledger_scene', 'words_scene', 'date_scene', 'name_scene', 'quote_scene', 'title_scene'):
    setattr(D, _n, getattr(Hs, _n))       # gas.py takes these names from gas_draw's star import
def _sign(t0, t_price, *a, **k):
    ev('roll', t_price, t_price + 0.7)
    sl = k.get('sliver')
    if sl:
        ev('marker', sl[0] + 0.3)


def _pump(t0, segs, *a, **k):
    for i, sg in enumerate(segs):
        if sg[3] > t0 + 0.2:
            ev('lift', sg[3], 62 + 3 * i)
    sp = k.get('split')
    if sp and sp[1] > t0 + 0.2:
        ev('soft', sp[1], 66)
    for i, (tp, txt) in enumerate(k.get('parts') or ()):
        if tp > t0 + 0.2:
            ev('soft', tp, 64 + 2 * i)
    for j, tp in (k.get('pulse') or ()):
        if tp > t0 + 0.2:
            ev('lift', tp, 60 + 3 * j)
    w = k.get('whole')
    if w and w[0] > t0 + 0.2:
        ev('marker', w[0])
    lf = k.get('left')
    if lf and lf[0] > t0 + 0.2:
        ev('land', lf[0] + 0.2)


def _share(t0, rows, *a, **k):
    for (lab, pct, ti, te) in rows:
        count(ti, te)


def _grid(t0, total, steps, *a, **k):
    for i, (ts, kind, n) in enumerate(steps):
        if ts > t0 + 0.2 or i == 0:
            ev('run' if kind in ('lit', 'close') else 'marker', ts, 12)


def _bars(t0, rows, *a, **k):
    for i, r in enumerate(rows):
        ev('lift', r[3], 64 + 3 * i)


def _headline(outlet, date, lines, kl, key, t_in, t_mark, *a, **k):
    ev('paper', t_in)
    ev('marker', t_mark)


wrap(D, 'sign_scene', _sign)
wrap(D, 'pump_scene', _pump)
wrap(D, 'share_scene', _share)
wrap(D, 'grid_scene', _grid)
wrap(D, 'bars_scene', _bars)
wrap(D, 'headline_scene', _headline)

import gas          # noqa: E402  builds the scene list with the wrapped builders
EV.sort(key=lambda e: e[1])
EV = [e for i, e in enumerate(EV) if e not in EV[:i]]     # a scene added twice (cut away and back) reports its cues twice
if __name__ == '__main__':
    from collections import Counter
    print(len(EV), Counter(k for k, _, _ in EV))

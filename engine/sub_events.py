"""Sound cues for the Subway film, read off the scene list itself: the builders are wrapped before sub.py is imported,
so every count, card row, marker and drawing step reports its time. Writes nothing to the picture.
usage: import sub_events; sub_events.EV -> list of (kind, t, extra)"""
import sys
sys.path.insert(0, '/home/claude/eco/engine')
import house as Hs
import sub_draw as D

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
    setattr(D, _n, getattr(Hs, _n))       # sub.py takes these names from sub_draw's star import
def _footlong(t0, segs, *a, **k):
    ev('soft', t0 + 0.3, 62)
    for i, sg in enumerate(segs):
        if sg[3] > t0 + 0.2:
            ev('lift', sg[3], 64 + 3 * (i % 4))
    g = k.get('gap')
    if g:
        ev('marker', g[0])
    tot = k.get('total')
    if tot:
        ev('land', tot[0])


def _hour(t0, t_bar, ts_subs, *a, **k):
    ev('run', t_bar, 8)
    for i, ts in enumerate(ts_subs):
        ev('lift', ts, 62 + 2 * (i % 5))


def _grid(t0, total, steps, *a, **k):
    for i, (ts, kind, n) in enumerate(steps):
        if ts > t0 + 0.2 or i == 0:
            ev('run' if kind in ('lit', 'close') else 'marker', ts, 12)


def _territory(t0, t_split, t_shops, t_near, *a, **k):
    if t_split > t0 + 0.2:
        ev('marker', t_split)
    for i, ts in enumerate(t_shops):
        if ts > t0 + 0.2:
            ev('lift', ts, 62 + 2 * (i % 5))
    if t_near > t0 + 0.2:
        ev('soft', t_near, 70)


def _coop(t0, t_o, t_c, t_s, t_reb=None, *a, **k):
    for i, ts in enumerate((t_o, t_c, t_s)):
        if ts > t0 + 0.2:
            ev('lift', ts, 64 + 3 * i)
    if t_reb is not None:
        ev('marker', t_reb)


def _sugar(t0, t_flour, t_limit, t_sub, *a, **k):
    ev('run', t_flour, 10)
    ev('lift', t_limit, 66)
    ev('marker', t_sub)


def _remodel(t0, t_paint, bars=None, *a, **k):
    if t_paint > t0 + 0.2:
        ev('run', t_paint, 10)
    if bars:
        for i in range(len(bars[1])):
            ev('lift', bars[0] + i, 66 + 3 * i)
    pr_ = k.get('price')
    if pr_:
        ev('land', pr_[0])


def _bars(t0, rows, *a, **k):
    for i, r in enumerate(rows):
        ev('lift', r[3], 64 + 3 * i)


def _headline(outlet, date, lines, kl, key, t_in, t_mark, *a, **k):
    ev('paper', t_in)
    ev('marker', t_mark)


wrap(D, 'footlong_scene', _footlong)
wrap(D, 'hour_scene', _hour)
wrap(D, 'grid_scene', _grid)
wrap(D, 'territory_scene', _territory)
wrap(D, 'coop_scene', _coop)
wrap(D, 'sugar_scene', _sugar)
wrap(D, 'remodel_scene', _remodel)
wrap(D, 'bars_scene', _bars)
wrap(D, 'headline_scene', _headline)

import sub          # noqa: E402  builds the scene list with the wrapped builders
EV.sort(key=lambda e: e[1])
if __name__ == '__main__':
    from collections import Counter
    print(len(EV), Counter(k for k, _, _ in EV))

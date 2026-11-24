"""Sound cues for the 7-Eleven film, read off the scene list itself: the builders are wrapped before sev.py is imported,
so every count, card row, marker and drawing step reports its time. Writes nothing to the picture.
usage: import sev_events; sev_events.EV -> list of (kind, t, extra)"""
import sys
sys.path.insert(0, '/home/claude/eco/engine')
import house as Hs
import sev_draw as D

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
    setattr(D, _n, getattr(Hs, _n))       # sev.py takes these names from cfa_draw's star import
wrap(D, 'lot_parts', lambda t0, tl, tb, tk, *a, **k: [ev('lift', t, n) for t, n in ((tl, 67), (tb, 71), (tk, 74)) if t])
wrap(D, 'near_scene', lambda t0, t_new, *a, **k: ev('lift', t_new, 72))


def _hours(t0, caps=(), num=None, dark=None, staff=None, foot=None, cap_y=1000):
    ev('run', t0 + 0.2, 12)
    if num:
        count(num[0], num[1], num[2] != num[3])
    if dark:
        ev('lift', dark[0], 60)
    for i, t in enumerate(staff or ()):
        ev('lift', t, 67 + 4 * i)


def _cup(t0, title, parts, total=None, foot=None, caps=()):
    ev('soft', t0 + 0.3, 62)
    for i, p in enumerate(parts):
        ev('lift', p[3], 64 + 3 * (i % 4))
    if total:
        ev('land', total[-1] if isinstance(total[-1], (int, float)) else t0)


def _steps(t0, steps, caps=(), foot=None):
    for i, st in enumerate(steps):
        ev('lift', st[1], 60 + 2 * i)


wrap(D, 'hours_scene', _hours)
wrap(D, 'cup_scene', _cup)
wrap(D, 'steps_scene', _steps)

import sev          # noqa: E402  builds the scene list with the wrapped builders
EV.sort(key=lambda e: e[1])
if __name__ == '__main__':
    from collections import Counter
    print(len(EV), Counter(k for k, _, _ in EV))

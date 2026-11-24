"""Sound cues for the Chick-fil-A film, read off the scene list itself: the builders are wrapped before cfa.py is imported,
so every count, card row, marker and drawing step reports its time. Writes nothing to the picture.
usage: import cfa_events; cfa_events.EV -> list of (kind, t, extra)"""
import sys
sys.path.insert(0, '/home/claude/eco/engine')
import house as Hs
import cfa_draw as D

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
    setattr(D, _n, getattr(Hs, _n))       # cfa.py takes these names from cfa_draw's star import
wrap(D, 'dots_scene', lambda t0, steps, *a, **k: [ev('lift', ts, 76 if kind == 'one' else 71) for ts, kind in steps])
wrap(D, 'lot_parts', lambda t0, tl, tb, tk, *a, **k: [ev('lift', t, n) for t, n in ((tl, 67), (tb, 71), (tk, 74)) if t])


def _two(t0, left, right, caps, lhead=None, rhead=None, rows_l=(), rows_r=(), **k):
    for d in (left, right):
        for key, n in (('land', 67), ('bld', 71), ('kit', 74)):
            if d.get(key):
                ev('lift', d[key], n)
    for r in list(rows_l) + list(rows_r):
        ev('soft', r[1], 69 if len(r) > 2 and r[2] else 64)


wrap(D, 'two_lots', _two)
wrap(D, 'near_scene', lambda t0, t_new, *a, **k: ev('lift', t_new, 72))
wrap(D, 'split_scene', lambda T: [ev('roll', T['bar'], T['bar'] + 1.0)] + [ev('lift', T[k], n) for k, n in
                                  (('costs', 62), ('n183', 67), ('fee', 64), ('rest', 69), ('halves', 72), ('cfa_half', 67), ('op_half', 71), ('t_ho', 64), ('t_op', 72))]
     + [ev('land', T['seven'] + 0.2)])
wrap(D, 'term_scene', lambda T: [ev('lift', T['dec'], 72), ev('run', T['renew'], 19), ev('lift', T['mcd'], 64)])
wrap(D, 'week_scene', lambda t0, t_sun, *a, **k: [ev('run', t0, 7), ev('lift', t_sun, 60)])
wrap(D, 'chains_scene', lambda T: [ev('lift', T['t0'] + d, n) for d, n in ((0.2, 64), (0.5, 66), (0.8, 69))] + [ev('lift', T[k], n) for k, n in
                                   (('n_mcd', 64), ('n_sbux', 66), ('n_cfa', 72), ('pop', 62))])
wrap(D, 'range_scene', lambda T: [ev('run', T['t0'], 5)] + [ev('lift', T[k], n) for k, n in (('top', 76), ('low', 60), ('third_hi', 72), ('third_lo', 64), ('half', 69))])
wrap(D, 'three_scene', lambda names: [ev('lift', t, 64 + 3 * i) for i, (n, l, t) in enumerate(names)])
wrap(D, 'capture_scene', lambda T: [ev('lift', T['spent'], 64), ev('lift', T['booked'], 69), ev('land', T['c43'] + 0.1), ev('lift', T['mcd'], 62)])
wrap(D, 'growth_scene', lambda T: [ev('lift', T['avg'], 72), ev('lift', T['y24'], 66), ev('lift', T['y25'], 64)])
wrap(D, 'twenty_scene', lambda T: [ev('roll', T['sales'], T['sales'] + 1.2), ev('lift', T['cfa'], 64), ev('lift', T['op'], 72), ev('land', T['risk'] + 0.3)])

import cfa          # noqa: E402  builds the scene list with the wrapped builders
EV.sort(key=lambda e: e[1])
if __name__ == '__main__':
    from collections import Counter
    print(len(EV), Counter(k for k, _, _ in EV))

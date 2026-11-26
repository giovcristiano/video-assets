"""Sound cues for the gas station film, read off the scene list itself: the builders are wrapped before gas.py is imported,
so every count, card row, marker and drawing step reports its time. Writes nothing to the picture.
usage: import gas_events; gas_events.EV -> list of (kind, t, extra)"""
import sys
sys.path.insert(0, '/home/claude/eco/engine')
import house as Hs
import gas_draw2 as D
import sub_draw as SD
import gas_draw3 as D3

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
def _phases(phases):
    for p in phases or ():
        count(p[0], p[1], p[1] - p[0] >= 0.3)


def _sign(t0, t_price, *a, **k):
    ev('roll', t_price, t_price + 0.7)
    sl = k.get('sliver')
    if sl:
        ev('marker', sl[0] + 0.3)


def _meter(t0, rows, *a, **k):
    for r in rows:
        if r[2] - r[1] >= 0.3 and r[1] > t0:
            ev('roll', r[1], r[2])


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
    mg = k.get('margin')
    if mg:
        ev('land', mg[0] + 0.2)


def _stations(t0, total, t_lit, *a, **k):
    if t_lit > t0:
        ev('run', t_lit, 12)
    mk = k.get('mark')
    if mk:
        ev('run', mk[0], 10)


def _tanker(t0, t_fill, *a, **k):
    ev('run', t_fill, 8)
    ev('land', t_fill + 1.3)


def _station(t0, *a, **k):
    b = k.get('brand')
    if b:
        ev('soft', b[0], 64)
    o = k.get('owner')
    if o:
        ev('marker', o[0])
    for i, cl in enumerate(k.get('callouts') or ()):
        ev('lift', cl[0], 62 + 3 * i)
    for z in (k.get('zones') or ()):
        ev('roll', z[0], z[1])
    st = k.get('steps')
    if st:
        ev('run', st[0], 12)
    f = k.get('figure')
    if f:
        ev('roll', f[0], f[1])
    for i, tg in enumerate(k.get('tags') or ()):
        ev('lift', tg[0], 62 + 3 * i)


def _reader(t0, phases, t_card, *a, **k):
    ev('soft', t_card + 0.6, 70)
    for p in phases:
        ev('roll', p[0], p[1])


def _shelf(t0, items, *a, **k):
    for i, it in enumerate(items):
        ev('lift', it[0], 64 + 3 * i)


def _cups(t0, cups, *a, **k):
    for cp in cups:
        ev('roll', cp[2], cp[3])


def _headline(outlet, date, lines, kl, key, t_in, t_mark, *a, **k):
    ev('paper', t_in)
    ev('marker', t_mark)


def _sign2(t0, phases, words, *a, **k):
    _phases(phases)


def _rack(t0, steps, *a, **k):
    for ts, n in steps:
        ev('run', ts, 10)
    if k.get('fig'):
        _phases(k['fig'][0])


def _margin(t0, items, *a, **k):
    for it in items:
        count(it[3], it[4])


def _till(t0, rows, *a, **k):
    for r in rows:
        count(r[1], r[2])


def _crew(t0, phases, *a, **k):
    for ta, tb, pct in phases:
        ev('run', ta, 10)


def _oldpump(t0, t_a, t_b, *a, **k):
    count(t_a, t_b)


def _stations2(t0, total, steps, *a, **k):
    for ts, kind, n in steps:
        if ts > t0:
            ev('run', ts, 12)
    _phases([p for p in (k.get('counter') or ()) if p[0] > t0 and p[2] != p[3]])


def _brand(t0, t_panel, *a, **k):
    ev('soft', t_panel + 0.5, 64)
    for i, it in enumerate(list(k.get('give') or ()) + list(k.get('get') or ())):
        ev('lift', it[0], 62 + 2 * i)
    if k.get('years'):
        ev('marker', k['years'][0])
    if k.get('back'):
        ev('soft', k['back'][0], 60)


def _twosigns(t0, left, right, *a, **k):
    for keys in (left, right):
        for (tk, target, dur) in keys[1:]:
            if tk > t0:
                ev('land', tk + min(dur, 0.6))


def _tanks(t0, t_tanks, *a, **k):
    if t_tanks > t0:
        ev('soft', t_tanks, 60)
    if k.get('lift') is not None:
        ev('lift', k['lift'], 64)
    if k.get('fig'):
        _phases(k['fig'][0])


def _bigbox(t0, t_small, t_big, *a, **k):
    ev('lift', t_small, 62)
    ev('run', t_big, 10)


def _pumps(t0, t_pumps, *a, **k):
    ev('run', t_pumps, 14)
    if k.get('sq'):
        ev('land', k['sq'][0] + 0.4)


def _pizza(t0, t_pie, t_slice, *a, **k):
    ev('soft', t_pie, 62)
    ev('marker', t_slice)


def _charger(t0, phases, words, *a, **k):
    _phases(phases)
    if k.get('timer'):
        ev('roll', k['timer'][0], min(k['timer'][1], k['timer'][0] + 2.0))


for _n, _f in (('sign_scene', _sign), ('meter_scene', _meter), ('pump_scene', _pump), ('stations_scene', _stations), ('tanker_scene', _tanker),
               ('station_scene', _station), ('reader_scene', _reader), ('shelf_scene', _shelf), ('cups_scene', _cups)):
    wrap(D, _n, _f)
for _n, _f in (('sign2_scene', _sign2), ('rack_scene', _rack), ('margin_scene', _margin), ('till_scene', _till), ('crew_scene', _crew),
               ('oldpump_scene', _oldpump), ('stations2_scene', _stations2), ('brand_scene', _brand), ('twosigns_scene', _twosigns),
               ('tanks_scene', _tanks), ('bigbox_scene', _bigbox), ('pumps_scene', _pumps), ('pizza_scene', _pizza), ('charger_scene', _charger)):
    wrap(D3, _n, _f)
wrap(SD, 'headline_scene', _headline)

import gas          # noqa: E402  builds the scene list with the wrapped builders
EV.sort(key=lambda e: e[1])
EV = [e for i, e in enumerate(EV) if e not in EV[:i]]     # a scene added twice (cut away and back) reports its cues twice
if __name__ == '__main__':
    from collections import Counter
    print(len(EV), Counter(k for k, _, _ in EV))

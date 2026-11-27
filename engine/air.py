"""The Economics of Owning an Airline (NomicsTube, film 9): scene list on the house library, chapters a to f.
Chapters g to v are in air_b.py. Every figure sits on something from an airline (air_draw.py, air_draw2.py): the boarding
pass, the departures board, the fuelling meter, the aircraft and its lease meter, the seat map, seat rows from the side,
the bag on the belt, the miles card, the scale, tail fins, parked aircraft, the cabin. No bare number cards, no source
credits under figures.
usage: air.py list | stills <t,t,...> <tag> [cols] | mid [a b] | render <a> <b> <out.mp4> | photos"""
import sys, json
sys.path.insert(0, '/tmp/nteco/engine')
import house as Hs
from house import *
Hs.setup('/tmp/nteco/air/vo/marks.json', accent='#3B9BE8', accent_text='#7CC0FF', on_accent='#08131F', photo_prefix='al_')
from air_draw import *
from air_draw2 import *

DUR = Hs.DUR
TITLE = 'The economics of owning an airline'
AL = json.load(open('/tmp/nteco/air/vo/align.json'))
usd = lambda v: f'${int(round(v)):,}'
fB1 = lambda v: f'${v:.1f}B'
fB0 = lambda v: f'${v:.0f}B'
fI = lambda v: f'{int(round(v)):,}'
pct0 = lambda v: f'{v:.0f}%'
PHOTOS = []
SFX = []
ANIM = []          # (start, name) of every animation scene as added, for the report


def Wd(k, needle, d=0.0):
    """estimated time a phrase starts inside line k (by its place in the sentence)"""
    for i, s in enumerate(AL[k]['sent']):
        j = s['text'].find(needle)
        if j >= 0:
            t0, t1 = Hs.MK[k]['sent'][i], Hs.MK[k]['send'][i]
            return t0 + (t1 - t0) * j / max(1, len(s['text'])) + d
    raise KeyError((k, needle))


def P_(name, k0, k1, place=None, z=(1.03, 1.09), f0=(0.5, 0.5), f1=None, d0=-0.3, d1=-0.25, xf=0.35, shade=0.55, caps=None):
    """a photograph from just before line k0 to just before line k1 (or between two times)"""
    assert name not in PHOTOS, ('photo used twice', name)
    PHOTOS.append(name)
    t0 = (C(k0, d0) if isinstance(k0, str) else k0)
    t1 = (C(k1, d1) if isinstance(k1, str) else k1)
    assert t1 - t0 > 1.9, ('photo too short', name, t0, t1)
    if name.startswith('?'):
        add(t0, slot(name, caps), xf)
        return
    if caps:
        add(t0, photo_cap(name, t0, t1, z[0], z[1], f0, f1, place, caps, max(shade, 0.7)), xf)
    else:
        add(t0, PH(name, t0, t1, z[0], z[1], f0, f1, place, shade), xf)


def slot(name, caps):
    def fn(c, t):
        stage(c, t)
        text(c, name, W / 2, 540, F5, 40, CREAM, 'c', 0.4)
        for cp in (caps or ()):
            cap(c, t, *cp)
    fn.__name__ = 'SLOT:' + name
    return fn


def A_(k, fn, d=-0.25, xf=0.3):
    t = C(k, d) if isinstance(k, str) else k
    add(t, fn, xf)
    ANIM.append((t, fn.__name__))
    if fn.__name__ != 'quote':
        SFX.append(('soft', t + 0.25, 60))
    return fn


def roll(a, b):
    SFX.append(('roll', a, b))


def land(t):
    SFX.append(('land', t, None))


def lift(t, n=64):
    SFX.append(('lift', t, n))


def soft(t, n=66):
    SFX.append(('soft', t, n))


# ================= a: cold open =================
T387 = Wd('a01', '387', -0.2)
T9 = Wd('a02', 'about nine', -0.2)
P_('a04', 0.0, T387 - 0.9, 'Boston', (1.08, 1.02), (0.5, 0.5), xf=0)
A_(T387 - 0.9, ticket_scene(T387 - 0.85, (T387, T387 + 0.9, 387, usd), keep=(T9, 9 / 387, 'about $9', 'what the airline keeps')))
roll(T387, T387 + 0.9); land(T9 + 0.3)
T250, T25 = Wd('a03', 'more than 250', 0.0), Wd('a04', 'two and a half', -0.1)
A_('a03', dep_scene(C('a03', -0.2), [((C('a03', 0.3), 'TOOK IN, MORE THAN'), None, (T250, [(T250, T250 + 1.0, 0, 250, fB0)], 'acc')),
                                      ((C('a04', 0.0), 'KEPT, OF EACH DOLLAR'), None, (T25, '2.5¢', 'acc'))],
                    sub=(C('a03', 0.3), 'America’s passenger airlines, last year'), sizes=(48, 48, 96)))
soft(C('a03', 0.3), 62); roll(T250, T250 + 1.0); soft(C('a04', 0.0), 64); land(T25)

P_('g09', 'a05', 'a06', None, caps=[(C('a05', 0.4), C('a06', -0.3), 'bankrupt, ', 'more than 200 times', ' since 1978')])
P_('a06', 'a06', 'a07', 'Kitty Hawk, 17 December 1903', (1.03, 1.1))
TF = Wd('a08', 'found', -0.2)
P_('k02', 'a07', TF, None)
P_('f01', TF, E_('a09', 0.4), None, (1.02, 1.07), xf=0.25, caps=[(TF + 0.1, C('a09', -0.2), 'something that pays better than ', 'flying', '')])
PHOTOS.append('b09')
add(E_('a09', 0.4), title_scene('b09', [['The', 'economics', 'of'], ['owning', 'an', 'airline']], E_('a09', 0.4), C('b01', -0.3), 1.02, 1.07, (0.5, 0.5), (0.5, 0.46), 0.8), 0.5)
SFX.append(('title', E_('a09', 0.4) + 0.25, None))

# ================= b: where the fare goes =================
P_('k06', 'b01', 'b02', None)
T252, T241 = Wd('b02', '252.6', -0.2), Wd('b03', '241.2', -0.2)
A_('b02', dep_scene(C('b02', -0.2), [((C('b02', 0.3), 'TOOK IN'), None, (T252, [(T252, T252 + 1.0, 0, 252.6, fB1)], 'acc')),
                                      ((C('b03', 0.0), 'SPENT'), None, (T241, [(T241, T241 + 0.9, 0, 241.2, fB1)]))],
                    sub=(C('b02', 0.3), 'America’s passenger airlines, 2025'), sizes=(52, 52, 96)))
soft(C('b02', 0.3), 62); roll(T252, T252 + 1.0); soft(C('b03', 0.0), 64); roll(T241, T241 + 0.9)
P_('e06', 'b03a', 'b04', 'Chicago O’Hare', (1.03, 1.1), caps=[(C('b03a', 0.1), S_('b03a', 1, -0.3), '', 'three quarters', ' of the money came from fares'), (S_('b03a', 1, 0.0), C('b04', -0.3), 'the rest: fees, cargo, and ', 'something we’ll come to', '')])
P_('a02', 'b04', Wd('b05', 'mechanics', -0.15), 'Boston', (1.03, 1.1), caps=[(S_('b04', 1, -0.1), C('b05', -0.2), 'the biggest bill isn’t fuel: ', 'it’s people', '')])
P_('b07', Wd('b05', 'mechanics', -0.15), S_('b05', 1, -0.25), 'Orlando', xf=0.25)
T38, T17 = Wd('b05', '38 cents', -0.2), Wd('b06', '17', -0.2)
SEGS = [(38, 'people', '38¢', T38, 'acc'), (17, 'fuel', 'almost 17¢', T17, 'dim'), (45, '', '', C('b05', -30), 'none')]
HEAD_D = 'each dollar America’s passenger airlines spent in 2025'
A_(S_('b05', 1, -0.25), passcut_scene(S_('b05', 1, -0.2), SEGS, head=(HEAD_D, S_('b05', 1, 0.1)), lines=[(S_('b05', 1, 0.1), '$91 billion went on people')]))
land(S_('b05', 1, 0.1)); lift(T38, 64); lift(T17, 67)
P_('b05', 'b07', S_('b07', 1, -0.2), 'Zurich', caps=[(C('b07', 0.5), S_('b07', 1, -0.3), 'about ', '19 billion gallons', ' burned in a year')])
T233, T44 = Wd('b07', '2 dollars', -0.1), Wd('b07a', '44', -0.2)
A_(S_('b07', 1, -0.2), fuel_scene(S_('b07', 1, -0.15), [('gallons burned, 2025', 0, 0.1, 19, 19, lambda v: f'{v:.0f}B'),
                                                       ('a gallon', T233, T233 + 0.9, 0, 2.33, lambda v: f'${v:.2f}'),
                                                       ('the fuel bill', T44, T44 + 0.9, 0, 44, fB0, True)],
                                  flow=(S_('b07', 1, 0.0), C('b08', -0.6)), lines=[(S_('b07a', 1, 0.0), 'our arithmetic')]))
roll(T233, T233 + 0.9); roll(T44, T44 + 0.9); soft(S_('b07a', 1, 0.0), 62)
P_('b06', 'b08', 'b09', None, caps=[(C('b08', 0.2), C('b09', -0.3), 'they don’t set that price: ', 'an oil market does', '')])
T6B = Wd('b09', 'profit', -0.4)
P_('b08', 'b09', 'b11', None, (1.03, 1.11), caps=[(C('b09', 0.2), T6B - 0.1, 'the planes, the airports, the maintenance, ', 'the tax', ''), (T6B + 0.1, C('b10', -0.2), 'the industry’s profit: ', '$6 billion', ''), (C('b10', 0.0), C('b11', -0.3), 'a margin of ', '2.4%', '')])
T387b, T9b = Wd('b11', '387', -0.2), Wd('b11', 'About 9', -0.2)
A_('b11', ticket_scene(C('b11', -0.2), (T387b, T387b + 0.8, 387, usd), keep=(T9b, 9 / 387, 'about $9', 'kept (our arithmetic)')))
roll(T387b, T387b + 0.8); land(T9b + 0.3)
P_('k07', 'b12', 'b12a', 'Atlanta', caps=[(C('b12', 0.3), S_('b12', 1, -0.3), 'the airlines’ own trade group counts it ', 'the same way', ''), (S_('b12', 1, 0.0), C('b12a', -0.3), 'worldwide: ', 'about $9', ' a passenger, 2025')])
P_('f09', 'b12a', 'b12b', 'San Francisco', caps=[(S_('b12a', 1, -0.1), C('b12b', -0.3), 'the forecast for 2026: ', '$4.50', ' a passenger')])
P_('g05', 'b12b', 'c01', None, (1.3, 1.36), (0.25, 0.9), caps=[(C('b12b', 0.1), C('c01', -0.6), 'less than ', 'a sandwich', ' at the airport')], d1=-0.5)

# ================= c: the plane =================
P_('c01', 'c01', 'c02', None, d0=-0.5)
T121 = Wd('c02', '121.6', -0.2)
A_('c02', plane_scene(C('c02', -0.2), fig=([(T121, T121 + 1.0, 0, 121.6, lambda v: f'${v:.1f}M')], [(T121 + 0.3, 'on the last price list Boeing published')]), head=('a Boeing 737 MAX 8', C('c02', 0.2))))
roll(T121, T121 + 1.0)
P_('c02', 'c03', 'c04', 'Renton', caps=[(S_('c03', 1, 0.0), C('c04', -0.3), 'nobody pays ', 'a little', '')])
P_('c03', 'c04', 'c05', None)
P_('c05', 'c05', 'c06', 'Pinal Airpark', caps=[(C('c05', 0.2), C('c06', -0.3), 'about ', '53%', ' of the world’s airliners are leased')])
T400, T13 = Wd('c06', '400,000', -0.2), Wd('c06a', '13,000', -0.2)
A_('c06', plane_scene(C('c06', -0.2), meter=[('rent, a month', T400, T400 + 0.9, 0, 400000, usd, True), ('that’s, a day', T13, T13 + 0.8, 0, 13000, usd)],
                      head=('a new 737, leased', C('c06', 0.1))))
roll(T400, T400 + 0.9); roll(T13, T13 + 0.8)
P_('i08', 'c07', 'c08', 'Marana', caps=[(C('c07', 0.3), C('c08', -0.3), 'due whether the plane is full, empty, ', 'or parked', '')])
TSEATS = Wd('c08a', 'with as many seats', -0.2)
P_('k03', 'c08', TSEATS, None, caps=[(C('c08a', 0.1), TSEATS - 0.1, 'as many ', 'hours', ' as they can')])
P_('d01', TSEATS, 'd01', None, xf=0.25, caps=[(TSEATS + 0.1, C('d01', -0.6), 'with as many ', 'seats', ' as they can fit')], d1=-0.5)

# ================= d: the seat =================
P_('d04', 'd01', 'd03', None, (1.03, 1.1), d0=-0.5, caps=[(C('d02', 0.3), C('d03', -0.3), 'a seat on a flight that has left can ', 'never be sold again', '')])
T82 = Wd('d03', '82', -0.2)
A_('d03', seatmap_scene(C('d03', -0.2), (C('d03', 0.5), T82 + 0.6), figs=[(960, [(T82, T82 + 0.9, 0, 82, pct0)], 'of the seats on America’s airlines were filled')]))
roll(T82, T82 + 0.9)
T143, T32 = Wd('d04', '143', -0.2), Wd('d04', '32', -0.2)
T175 = Wd('d04', '175', -0.2)
P_('d03', 'd04', T143 - 0.8, None, caps=[(C('d04', 0.2), T143 - 0.9, 'a Southwest 737: ', '175 seats', '')])
TLAST = Wd('d05', 'the last three', -0.3)
A_(T143 - 0.8, seatmap_scene(T143 - 0.75, (C('d03', 0.5), T82 + 0.6),
                             figs=[(420, [(T143 - 0.6, T143 - 0.5, 175, 175, fI)], 'seats on a|Southwest 737-800'), (960, [(T143, T143 + 0.9, 0, 143, fI)], 'people on board|at 82% full'),
                                   (1500, [(T32, T32 + 0.7, 0, 32, fI)], 'empty seats|(our arithmetic)')],
                             profit=(TLAST, 'the profit: the last three or four passengers'), lines=[(C('d05', 0.2), 'at a margin of two and a half percent')]))
roll(T143, T143 + 0.9); roll(T32, T32 + 0.7); land(TLAST + 0.2)
P_('d06', 'd06', 'd07', None, caps=[(C('d06', 0.2), C('d07', -0.3), 'which is why the seats got ', 'closer together', '')])
T31, T28 = S_('d07', 1, 0.2), Wd('d08', '28', -0.5)
A_('d07', pitch_scene(C('d07', -0.2), [(0, 35, 0), (T31, 31, 1.0), (T28, 28, 0.9)],
                      [(C('d07', 0.2), 'between rows in economy: how it used to be'), (T31, 'between rows in economy: now'), (T28, 'on Spirit')],
                      newrow=(C('d09', 0.3), 'room for another row')))
roll(T31, T31 + 1.0); roll(T28, T28 + 0.9); lift(C('d09', 0.3), 69)
T6S = Wd('d09a', 'six seats', -0.2)
A_('d09a', seatmap_scene(C('d09a', -0.2), (C('d09a', -30), C('d09a', -29)), extra=(T6S, 'six more seats: five more fares'), head=('a plane that flies 82% full', C('d09a', 0.1))))
lift(T6S, 64); lift(Wd('d09a', 'five more', -0.1), 69)
P_('b02', S_('d09a', 1, -0.2), 'e01', 'Seattle-Tacoma', caps=[(S_('d09a', 1, 0.0), C('e01', -0.6), 'on every flight, ', 'every day', '')], d1=-0.5)

# ================= e: the fees =================
P_('e02', 'e01', 'e02', 'Washington National', d0=-0.5)
T15 = Wd('e03', '15 dollars', -0.1)
P_('a05', 'e02', S_('e02', 2, -0.2), 'Philadelphia', caps=[(C('e02', 0.1), S_('e02', 1, -0.2), '', '21 May 2008', ''), (S_('e02', 1, 0.0), S_('e02', 2, -0.3), 'fuel is ', 'at a record', '')])
A_(S_('e02', 2, -0.2), bag_scene(S_('e02', 2, -0.15), [dict(cx=960, t=S_('e02', 2, -0.1), top='FIRST CHECKED BAG', phases=[(T15, T15 + 0.6, 0, 15, usd)],
                                                           bottom=[(S_('e02', 2, 0.4), 'American Airlines|21 May 2008')])],
                                 rivals=[(S_('e02', 2, -0.6), 300, 230, 300), (S_('e02', 2, -0.4), 1620, 250, 330)]))
lift(S_('e02', 2, 0.4), 62); roll(T15, T15 + 0.6)
T74 = Wd('e05', '7.4', -0.2)
P_('e01', 'e04', T74 - 0.8, 'Portland', caps=[(C('e04', 0.0), C('e05', -0.3), 'its rivals ', 'followed', '')])
TPR = Wd('e06', 'profit', -0.5)
A_(T74 - 0.8, bag_scene(T74 - 0.75, [dict(cx=560, t=T74 - 0.7, top='BAG FEES, 2025', phases=[(T74, T74 + 0.9, 0, 7.4, fB1)], bottom=[(T74 + 0.3, 'collected by|America’s airlines')], out=Wd('e07', 'away', -0.2)),
                                     dict(cx=1420, t=C('e06', -0.2), top='PROFIT, 2025', phases=[(TPR, TPR + 0.8, 0, 6.0, fB1)], bottom=[(TPR + 0.2, 'the whole industry')], fade=Wd('e07', 'gone', -0.3))],
                        roll=(Wd('e07', 'away', -0.2), Wd('e07', 'away', 1.2))))
roll(T74, T74 + 0.9); roll(TPR, TPR + 0.8); land(Wd('e07', 'gone', -0.3))
P_('d02', 'e05a', 'e05b', None, (1.03, 1.1), caps=[(C('e05a', 0.1), S_('e05a', 1, -0.2), 'and the bag is ', 'only the start', ''), (S_('e05a', 1, 0.0), S_('e05a', 2, -0.2), 'a seat ', 'by the window', '')])
P_('i06', 'e05b', 'e08', None, caps=[(C('e05b', 0.2), C('e08', -0.3), 'about a quarter of what the airlines earn is ', 'no longer the fare', '')])
P_('e04', 'e08', S_('e08', 1, -0.2), 'Dallas Love Field', caps=[(C('e08', 0.2), S_('e08', 1, -0.3), 'for 17 years, one big airline ', 'refused', '')])
P_('e03', S_('e08', 1, -0.2), 'e09', 'Boston', xf=0.25, caps=[(S_('e08', 2, 0.0), C('e09', -0.3), 'two bags, ', 'free', ', for everyone')])
P_('j03', 'e09', S_('e09', 1, -0.2), 'Baltimore-Washington', caps=[(C('e09', 0.1), S_('e09', 1, -0.3), 'March 2025: ', 'it gave in', '')])
T35 = Wd('e09', '35 dollars', -0.1)
A_(S_('e09', 1, -0.2), bag_scene(S_('e09', 1, -0.15), [dict(cx=960, t=S_('e09', 1, -0.1), top='FIRST CHECKED BAG', phases=[(S_('e09', 1, 0.0), S_('e09', 1, 0.1), 0, 0, usd), (T35, T35 + 0.7, 0, 35, usd)],
                                                           bottom=[(S_('e09', 1, 0.0), 'Southwest|for 17 years'), (T35, 'Southwest|since 28 May 2025')])],
                                 rivals=[(S_('e09', 1, -0.6), 300, 230, 300), (S_('e09', 1, -0.4), 1620, 250, 330)]))
roll(T35, T35 + 0.7)
P_('c04', 'e10', 'f01', None, caps=[(C('e10', 0.1), C('f01', -0.6), 'the last holdout couldn’t afford to ', 'hold out', '')], d1=-0.5)

# ================= f: the card =================
P_('e05', 'f01', 'f02', None, d0=-0.5)
TSW = Wd('f04', 'swiped', -0.2)
A_('f02', card_scene(C('f02', -0.2), [(S_('f03', 0, 0.1), 'an airline'), (Wd('f03', 'a bank', -0.15), 'a bank'), (Wd('f03', 'to you', -0.1), 'you')],
                     miles1=Wd('f03', 'sells', -0.1), money=Wd('f03', 'a bank', 0.4), miles2=S_('f03', 1, 0.2), swipe=TSW, t_card=C('f02', -0.1),
                     lines=[(C('f04', 0.1), 'the airline is paid when the card is swiped')]))
land(C('f02', 0.0)); lift(S_('f03', 0, 0.1), 62); lift(Wd('f03', 'a bank', -0.15), 64); soft(Wd('f03', 'a bank', 0.4), 66); lift(Wd('f03', 'to you', -0.1), 67); land(TSW)
T82b, T10 = Wd('f05', '8.2', -0.2), Wd('f06', '10 billion', -0.2)
P_('f03', S_('f04', 1, -0.2), T82b - 0.7, 'Boston', caps=[(S_('f04', 1, 0.0), C('f05', -0.3), 'not when anyone ', 'flies', '')])
A_(T82b - 0.7, card_scene(T82b - 0.65, [(0, 'Delta'), (0, 'American Express'), (0, 'the cardholder')], miles1=0, money=T82b - 0.4, miles2=0, t_card=0,
                          fig=([(T82b, T82b + 0.9, 0, 8.2, fB1), (T10, T10 + 0.7, 8.2, 10, lambda v: f'${v:.0f}B' if v > 9.99 else f'${v:.1f}B')],
                               [(T82b + 0.2, 'paid to Delta by American Express, 2025'), (T10, 'Delta’s target, a year')])))
roll(T82b, T82b + 0.9); roll(T10, T10 + 0.7)
P_('k04', 'f06a', 'f07', 'Atlanta', caps=[(C('f06a', 0.2), S_('f06a', 1, -0.2), '', '13¢', ' of every dollar Delta takes in'), (S_('f06a', 1, 0.0), C('f07', -0.3), 'for flying ', 'nobody', '')])
P_('f06', 'f07', S_('f07', 1, -0.2), 'Washington Dulles', caps=[(C('f07', 0.2), S_('f07', 1, -0.3), '2020: United borrows against its ', 'frequent flyer program', '')])
T22, T10u = Wd('f07', '22 billion', -0.5), Wd('f08', '10 billion', -0.4)
A_(S_('f07', 1, -0.2), balance_scene(S_('f07', 1, -0.15), ([(T22, T22 + 0.9, 0, 21.9, fB1)], T22, 'United’s frequent flyer program|as it was valued for the loan'),
                                     ('about $10B', T10u, 'the whole airline|on the stock market'), C('f09', -0.2), head=('United, June 2020', S_('f07', 1, 0.1)),
                                     lines=[(C('f09', 0.1), 'the miles were worth more than the planes')]))
roll(T22, T22 + 0.9); land(T10u); soft(C('f09', 0.0), 62)
P_('a03', 'f09a', 'f09b', None, (1.03, 1.1), caps=[(C('f09a', 0.1), S_('f09a', 1, 0.2), 'American did ', 'the same sum', ''), (S_('f09a', 1, 0.8), C('f09b', -0.3), 'its program: valued between ', '$19.5 and $31.5 billion', '')])
P_('f07', 'f09b', C('f11', -0.3), 'Philadelphia', (1.16, 1.24), (0.3, 0.45), caps=[(C('f09b', 0.2), C('f10', -0.3), 'the whole airline, on the stock market: ', 'less than $10 billion', ''),
                                                               (C('f10', 0.0), C('f11', -0.4), 'one analyst worked out what’s left ', 'without the loyalty money', '')])
ROWS_M = []
for k, nm, a_, b_, n1, n2 in (('f11', 'DELTA', '10.5%', '−2.5%', 'ten and a half', 'minus two'), ('f12', 'UNITED', '8.9%', '−1.9%', 'almost 9', 'almost minus 2'), ('f13', 'AMERICAN', '4.8%', '−8.3%', 'under 5', 'minus 8')):
    ROWS_M.append(((C(k, 0.0), nm), (Wd(k, n1, -0.2), a_), (Wd(k, n2, -0.2), b_, 'acc')))
    soft(C(k, 0.0), 62); land(Wd(k, n1, -0.2)); land(Wd(k, n2, -0.2))
A_(C('f11', -0.3), dep_scene(C('f11', -0.25), ROWS_M, cols=('AIRLINE', 'OPERATING MARGIN', 'WITHOUT THE LOYALTY MONEY'), midx=0.40, sub=(C('f11', 0.0), 'one analyst’s estimate, 2024')))
TL = Wd('f14', 'lose money', -0.2)
P_('a01', 'f14', 'g01', 'Seattle-Tacoma', (1.03, 1.1), caps=[(C('f14', 0.0), TL - 0.1, 'on his numbers, ', 'the three biggest airlines', ' in America…'), (TL + 0.1, C('g01', -0.6), '…lose money ', 'on flying', '')], d1=-0.5)

import air_b          # noqa: E402  chapters g to v
import air_x          # noqa: E402  extension chapters l to s (between k and v)

DOUBTS = [
    'The boarding pass cut into coupons (b05/b06) shows labor 38¢ and fuel "almost 17¢" as shares of each dollar SPENT (the release gives labor as 37.8% of expenses; fuel 16.7% is our arithmetic); the heading says "spent", and the rest of the pass is left blank rather than labelled.',
    'United MileagePlus is shown as $21.9B (the narration says "almost 22 billion"); the research marks that figure S (snippet only), and the airline value "about $10B" is also S.',
    'The margin board shows the exact sourced figures 8.9% / −1.9% and 4.8% / −8.3% where the voice says "almost 9 / almost minus 2" and "under 5 / minus 8". Its small heading reads "one analyst’s estimate, 2024" (no name).',
    'Seat map: 175 seats drawn as 30 rows (3 + 28×6 + 4), a simplification of the real 737-800 layout; which 32 seats are empty is arbitrary. The pitch drawing uses a 140-inch stretch of floor so that four rows at 35 inches become five at 28 (our illustration).',
    'Fleet rows: 92 small aircraft at 10 million passengers each for "almost 923 million"; 37 stay lit for 368 million.',
    'Cabin drawing for Delta: the cabin length stands for $63B revenue; main cabin drawn as 37% ($23.4B of $63.4B), the front as 60% (Delta’s "diversified revenue"), about 3% left unmarked between them.',
    'Spirit board: NOV 2024 and 2 MAY 2026 are sourced dates; "AUG 2025" for the second filing comes from research item 28 (the narration says only "the next summer").',
    'The quotation h02 is typeset from "…if a farsighted capitalist" (it follows "Indeed," in the letter), lower-case with an ellipsis, and keeps its own full stop.',
    'Photos that fit only loosely: h03 (Kiewit Plaza, Omaha: the file does not say it is Berkshire Hathaway’s office) under "Warren Buffett watched all of it"; a02 (a United 737 at the gate) under "it’s people" (no crew photographs in the set); j02/k01 (Delta A321s) under the pilots’ raise (no cockpit photograph); b04 (a United 777 being serviced) under "fuel at a price you don’t control"; i04/i06/i07 empty halls are Costa Rica, Gatwick and Bremen (no place label shown); b05 fuel truck is Zurich with a Swiss tail (labelled Zurich); f02/f01 card terminals are Japanese; g06 Braniff at Rio 1980 under "the airlines started to fail"; i07 is cropped to hide a Turkish Airlines sign; g05 cropped to hide a fast-food sign.',
    'a04 (opening) and v04 are the same shoot: only a04 is used. The final scene uses h04 (Delta 757 at dusk); the title sits on b09.',
    'Several photographs run under 3 s (shortest about 2.1 s) where a sentence is short: b07, c03, v01, k07 at the end, d06.',
    'Sound cues come to about 14 a minute including a soft cue at the start of every animation.',
]


def report(path):
    Hs.SC.sort(key=lambda s_: s_[0])
    out = ['The Economics of Owning an Airline: scene report', '']
    kinds = {}
    tot = {'photo': 0.0, 'animation': 0.0, 'quote': 0.0, 'title': 0.0}
    starts = []
    for i, (s_, fn, xf) in enumerate(Hs.SC):
        e = Hs.SC[i + 1][0] if i + 1 < len(Hs.SC) else DUR
        n = getattr(fn, '__name__', '?')
        kind = 'photo' if n.startswith(('PH', 'SLOT')) else ('quote' if n == 'quote' else ('title' if n in ('title', 'final') else 'animation'))
        tot[kind] += e - s_
        if kind == 'animation':
            starts.append((s_, n))
        out.append('%7.2f  %-9s  %s' % (s_, kind, n))
    out += ['', 'Gaps between animation starts (seconds):']
    prev = 0.0
    worst = (0, 0, '')
    for (s_, n) in starts:
        out.append('  %7.2f  +%5.1f  %s' % (s_, s_ - prev, n))
        if s_ - prev > worst[0]:
            worst = (s_ - prev, s_, n)
        prev = s_
    out.append('  (end %7.2f  +%5.1f)' % (DUR, DUR - prev))
    out += ['', 'Longest gap between animation starts: %.1f s (before %.2f, %s)' % worst,
            'Animation scenes (starts, counting returns to a running drawing): %d' % len(starts),
            'Distinct drawings: %d (%s)' % (len(set(n.split('_')[0] for _, n in starts)), ', '.join(sorted(set(n.split('_')[0] for _, n in starts)))),
            'Photographs used: %d' % len(PHOTOS),
            'Running time: photographs %.0f s, animations %.0f s, quotations %.0f s, title and final %.0f s (of %.0f s)' % (tot['photo'], tot['animation'], tot['quote'], tot['title'], DUR),
            'Sound cues: %d (%.1f a minute)' % (len(SFX), len(SFX) / (DUR / 60)), '', 'Doubts:'] + ['- ' + d for d in DOUBTS]
    open(path, 'w').write('\n'.join(out) + '\n')
    print('\n'.join(out[-(len(DOUBTS) + 9):]))


if __name__ == '__main__':
    if len(sys.argv) > 1 and sys.argv[1] == 'photos':
        print(len(PHOTOS), ' '.join(PHOTOS))
    elif len(sys.argv) > 1 and sys.argv[1] == 'report':
        report('/tmp/nteco/air/scene_report.txt')
    elif len(sys.argv) > 1 and sys.argv[1] == 'anims':
        ANIM.sort()
        for i, (t, n) in enumerate(ANIM):
            print('%7.2f  +%5.1f  %s' % (t, t - ANIM[i - 1][0] if i else t, n))
    else:
        Hs.cli('air')

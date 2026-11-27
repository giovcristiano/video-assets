"""The Economics of Owning a Casino (NomicsTube, film 8, key `cas`): the scene list on the house library.
Chapters a to e here; f to v in cas_b.py. Every figure sits on something from a casino (cas_draw.py, cas_draw2.py):
no squares, no bare number cards, no source credits under figures.
usage: cas.py list | stills <t,t,...> <tag> [cols] | mid [a b] | render <a> <b> <out.mp4> | photos | report"""
import sys, json, os
sys.path.insert(0, '/tmp/nteco/engine')
import house as Hs
from house import *
Hs.setup('/tmp/nteco/cas/vo/marks.json', accent='#D63C3C', accent_text='#FF7A6B', on_accent='#FFF4E6', photo_prefix='cs_')
from cas_draw import *
from cas_draw2 import *
from nt_kit import icons_scene

DUR = Hs.DUR
TITLE = 'The economics of owning a casino'
AL = json.load(open('/tmp/nteco/cas/vo/align.json'))
usd = lambda v: f'${int(round(v)):,}'
fB1 = lambda v: f'${v:.1f}B'
fB2 = lambda v: f'${v:.2f}B'
fM = lambda v: f'${v:.0f}M'
fI = lambda v: f'{int(round(v)):,}'
pct0 = lambda v: f'{v:.0f}%'
pct1 = lambda v: f'{v:.1f}%'
pct2 = lambda v: f'{v:.2f}%'
PHOTOS = []
SFX = []
KIND = {}            # scene function name -> 'photo' | 'animation' | 'quote' | 'title'  (for the report)
ANIM = []            # (t, name) every start of a new animation


def Wd(k, needle, d=0.0):
    """estimated time a phrase starts inside line k (by its place in the sentence)"""
    for i, s in enumerate(AL[k]['sent']):
        j = s['text'].find(needle)
        if j >= 0:
            t0, t1 = Hs.MK[k]['sent'][i], Hs.MK[k]['send'][i]
            return t0 + (t1 - t0) * j / max(1, len(s['text'])) + d
    raise KeyError((k, needle))


def _missing(name, t0, t1, caps):
    def fn(c, t):
        stage(c, t)
        text(c, 'PHOTO ' + name, W / 2, 540, F6, 60, CREAM, 'c', 0.5)
        for cp in caps or ():
            cap(c, t, *cp)
    fn.__name__ = 'PH:' + name
    return fn

# slot in the scene list -> (photograph, place label from cas/ph/notes.tsv or None, focus or None)
LV = ', Las Vegas'
MAP = {
 'a01': ('a02', 'Las Vegas Strip', None), 'a04': ('b02', None, (0.35, 0.5)), 'a05': ('a01', 'Las Vegas Strip', (0.5, 0.6)), 'a06': ('b13', 'Bellagio' + LV, (0.5, 0.45)),
 'a10': ('a03', 'Las Vegas Strip', (0.45, 0.45)), 'title': ('v03', None, None),
 'b01': ('b01', None, None), 'b02': ('j13', None, (0.5, 0.6)), 'b04': ('b05', 'Del Lago Resort and Casino', (0.5, 0.45)), 'b05': ('b10', None, None),
 'b05a': ('b12', None, (0.6, 0.5)), 'b06': ('b03', None, (0.6, 0.5)), 'b09': ('k01', 'Silver Legacy, Reno', None), 'b11': ('j12', None, None), 'b11b': ('f11', 'Cosmopolitan' + LV, (0.5, 0.4)),
 'c01': ('c02', 'The Venetian' + LV, (0.4, 0.5)), 'c02': ('c01', 'Monte Carlo hotel' + LV, None), 'c03a': ('b09', None, None), 'c05': ('c08', None, (0.4, 0.4)),
 'c06a': ('k02', 'Atlantis Casino Resort Spa, Reno', None), 'c07': ('c12', None, None), 'c08': ('c10', 'Tropicana' + LV, (0.5, 0.45)), 'c11': ('c03', None, None),
 'd01': ('d11', 'Wynn' + LV, (0.5, 0.4)), 'd05a': ('f13', 'Las Vegas Strip', None), 'd05b': ('d06', 'Bellagio' + LV, None), 'd08': ('f02', 'MGM Grand' + LV, (0.45, 0.4)),
 'd11': ('d08', 'Bellagio' + LV, None), 'd11b': ('f14', 'Bellagio' + LV, None),
 'e01': ('e06', 'Hard Rock Hotel' + LV, None), 'e03': ('d07', None, None), 'e05a': ('d12', 'ARIA' + LV, None), 'e06': ('d01', 'Waldorf Astoria' + LV, (0.45, 0.5)),
 'f01': ('v07', 'Las Vegas Strip', None), 'f02a': ('f01', 'MGM Grand' + LV, (0.5, 0.4)), 'f02b': ('f04', 'Caesars Palace' + LV, None), 'f02c': ('f12', 'The Venetian' + LV, None),
 'f02d': ('f09', 'Bellagio' + LV, None), 'f05': ('f08', 'Bellagio' + LV, (0.5, 0.4)), 'f06': ('f05', 'The Venetian' + LV, (0.5, 0.4)), 'f08': ('f03', 'Caesars Palace' + LV, (0.45, 0.4)),
 'f09b': ('f10', 'Cosmopolitan' + LV, (0.4, 0.45)), 'f11': ('f15', 'Caesars Palace' + LV, (0.5, 0.45)),
 'g01': ('g09', 'Resorts World Las Vegas', (0.5, 0.4)), 'g02': ('g02', 'Resorts World Las Vegas', (0.55, 0.45)), 'g03': ('g06', 'Fontainebleau Las Vegas', (0.45, 0.5)),
 'g05': ('g07', 'Fontainebleau Las Vegas', None), 'g08': ('v05', 'Las Vegas', None),
 'h01': ('h01', 'Nevada State Capitol, Carson City', None), 'h05': ('g08', 'Fontainebleau Las Vegas', None), 'h07': ('d09', 'The D' + LV, None), 'h08': ('g05', 'Fontainebleau Las Vegas', (0.6, 0.5)),
 'h08b': ('g04', 'Fontainebleau Las Vegas', (0.45, 0.45)),
 'i01': ('i01', None, (0.6, 0.45)), 'i05': ('i02', 'Fremont Street Experience' + LV, None), 'i07': ('v01', None, (0.55, 0.45)), 'i07b': ('i08', 'Las Vegas', None),
 'i07a': ('i06', 'Las Vegas Convention Center', (0.5, 0.35)), 'i08': ('j03', 'MGM Grand' + LV, None), 'i08b': ('b11', None, None),
 'j01': ('j14', 'Atlantic City Boardwalk', (0.5, 0.45)), 'j03a': ('j01', 'Wynn' + LV, None), 'j05': ('j07', 'Foxwoods, Mashantucket', None), 'j05b': ('j08', 'Mohegan Sun, Uncasville', None),
 'j08': ('v04', 'Fountains of Bellagio' + LV, None), 'j12': ('e03', 'ARIA' + LV, None),
 'k01': ('v06', 'Las Vegas', (0.5, 0.65)), 'k04': ('c05', 'Wynn' + LV, None), 'k05a': ('k07', None, None), 'k06': ('f06', 'The Venetian' + LV, None), 'k06b': ('f07', 'Bellagio' + LV, None),
 'v01': ('v02', None, None), 'v03': ('c07', 'OYO Casino' + LV, (0.35, 0.5)), 'v04': ('d05', 'ARIA' + LV, None), 'v05': ('d04', 'The Venetian' + LV, None), 'v06': ('a05', 'Las Vegas', None),
 'final': ('v08', None, None),
}

BRIGHT = ('f03', 'f04', 'f05', 'f12', 'f02', 'h01', 'v01', 'i06', 'i08', 'j14', 'j07', 'j08', 'v04', 'g09', 'g07', 'g02', 'f15', 'd05', 'a05', 'k07', 'f06', 'd09')


def P_(name, k0, k1, place=None, z=(1.03, 1.09), f0=(0.5, 0.5), f1=None, d0=-0.3, d1=-0.25, xf=0.35, shade=0.55, caps=None):
    """a photograph from just before line k0 to just before line k1 (or between two times)"""
    name, mp, mf = MAP[name]
    if name in BRIGHT:
        shade = 0.97
    place = mp
    if mf and f0 == (0.5, 0.5):
        f0 = mf
    assert name not in PHOTOS, ('photo used twice', name)
    PHOTOS.append(name)
    t0 = (C(k0, d0) if isinstance(k0, str) else k0)
    t1 = (C(k1, d1) if isinstance(k1, str) else k1)
    for cp in caps or ():
        SFX.append(('soft', cp[0], 67))
    if not os.path.exists(f'/tmp/nteco/photos/cs_{name}.jpg'):
        add(t0, _missing(name, t0, t1, caps), xf)
    elif caps:
        add(t0, photo_cap(name, t0, t1, z[0], z[1], f0, f1, place, caps, max(shade, 0.78)), xf)
    else:
        add(t0, PH(name, t0, t1, z[0], z[1], f0, f1, place, shade), xf)


def A_(k, fn, d=-0.3, xf=0.3, new=True, kind='animation'):
    """an animation from just before line k (or at a time). new=False: the same drawing coming back after a photograph"""
    t = C(k, d) if isinstance(k, str) else k
    add(t, fn, xf)
    KIND[fn.__name__] = kind
    if new and kind == 'animation':
        ANIM.append((t, fn.__name__))
    return fn


def roll(t0, t1):
    SFX.append(('roll', t0, t1))


def land(*ts):
    for t in ts:
        SFX.append(('land', t, None))


def lift(*ts, n0=62):
    for i, t in enumerate(ts):
        SFX.append(('lift', t, min(74, n0 + 2 * i)))


def soft(t, n=67):
    SFX.append(('soft', t, n))


# ================= a: cold open =================
T_SLOT = Wd('a01', 'took in', -0.6)
T21, T154 = Wd('a01', '21 billion', -0.2), Wd('a02', '154', -0.2)
P_('a01', 0.0, T_SLOT, None, (1.08, 1.02), (0.5, 0.5), xf=0)
A_(T_SLOT, slot_scene(T_SLOT + 0.05, [('taken in', T21, T21 + 1.0, 0, 21.08, fB2), ('left, when every bill was paid', T154, T154 + 0.9, 0, 154, fM, True)],
                      head=('the 51 biggest casinos on the Las Vegas Strip, year to June 2025', T_SLOT + 0.3),
                      caps=[(C('a03', 0.1), C('a04', -0.4), 'less than ', 'one cent', ' of every dollar')]))
roll(T21, T21 + 1.0); roll(T154, T154 + 0.9); soft(C('a03', 0.1), 69)
P_('a04', 'a04', 'a05', None, (1.03, 1.09), (0.5, 0.5), caps=[(C('a04', 0.0), C('a05', -0.35), 'the house ', 'always wins', '')])
P_('a05', 'a05', 'a07', None, (1.03, 1.09), (0.5, 0.5), xf=0.25, caps=[(C('a05', 0.0), C('a06', -0.3), 'so where did ', 'the money go?', '')])
TQ = Wd('a07', 'a quarter', -0.25)
A_('a07', chip_scene(C('a07', -0.2), [(TQ, 0.261)], words=[(TQ + 0.1, 'about a quarter|came from gambling')],
                     head=('every dollar the Strip’s casinos took in', C('a07', 0.0))))
land(TQ + 0.1); soft(TQ + 0.6, 64)
TDO = Wd('a09', "don't own", -0.2)
A_('a09', tower_scene(C('a09', -0.2), tags=[(C('a09', 0.4), 'podium', 'the casino:|the famous name'), (TDO, 'slab', 'the building:|somebody else’s')], sold=TDO + 0.5, cx=640))
lift(C('a09', 0.4), TDO, n0=64); land(TDO + 0.5)

HAVE = lambda n: os.path.exists(f'/tmp/nteco/photos/cs_{n}.jpg')
TITLE_PH = MAP['title'][0]
PHOTOS.append(TITLE_PH)
A_(E_('a10', 0.5), title_scene(TITLE_PH, [['The', 'economics', 'of'], ['owning', 'a', 'casino']], E_('a10', 0.5), C('b01', -0.3),
                               1.02, 1.07, (0.5, 0.5), (0.5, 0.46), 0.8) if HAVE(TITLE_PH) else _missing('title', 0, 0, None), xf=0.5, kind='title')
SFX.append(('title', E_('a10', 0.5) + 0.25, None))

# ================= b: the edge =================
P_('b01', 'b01', 'b02', None, (1.04, 1.1), (0.5, 0.5))
P_('b02', 'b02', 'b02a', None, (1.03, 1.09), (0.5, 0.5), caps=[(Wd('b02', 'the house wins', -0.2), C('b02a', -0.35), 'the house wins a little, ', 'every time', '')])
T38, T526 = Wd('b02a', '38 pockets', -0.3), Wd('b03', '5.26', -0.5)
TZ = Wd('b03', 'two zeros', -0.3)
WHEEL = A_('b02a', wheel_scene(C('b02a', -0.2), 2, t_count=T38, t_zero=TZ,
                               fig=([(T38, T38 + 1.5, 0, 38, fI), (T526, T526 + 0.9, 0, 5.26, pct2)],
                                    [(T38 + 0.2, 'pockets on an American wheel'), (S_('b02a', 2, 0.2), 'pick the right one:|you’re paid 35 to 1'),
                                     (C('b03', -0.2), '36 numbers, and two zeros'), (T526, 'of every bet|goes to the house')]),
                               legend=(TZ + 0.2, '0 and 00: the house’s pockets'), head=('roulette', C('b02a', 0.0))), d=-0.25)
roll(T38, T38 + 1.5); soft(S_('b02a', 2, 0.2), 66)
T37 = Wd('b02b', '37', -0.2)
A_('b02b', payout_scene(C('b02b', -0.2), T37, S_('b02b', 1, 0.1), head=('one winning number at roulette', C('b02b', 0.0))), d=-0.25)
lift(T37, n0=66); land(S_('b02b', 1, 0.5))
A_('b03', WHEEL, d=-0.25, new=False)
land(TZ); roll(T526, T526 + 0.9)
P_('b04', 'b04', 'b05', None, (1.03, 1.09), (0.5, 0.5), caps=[(C('b04', 0.2), C('b05', -0.35), 'blackjack, played perfectly: about ', '0.5%', '')])
P_('b05', 'b05', 'b05a', None, (1.03, 1.09), (0.5, 0.5), xf=0.25, caps=[(C('b05', 0.2), C('b05a', -0.35), 'the pass line at craps: ', '1.41%', '')])
P_('b05a', 'b05a', 'b06', None, (1.03, 1.09), (0.5, 0.5), xf=0.25, caps=[(C('b05a', 0.2), C('b06', -0.35), 'the banker bet at baccarat: ', '1.06%', '')])
P_('b06', 'b06', 'b08', None, (1.03, 1.1), (0.5, 0.5), caps=[(C('b07', 0.0), C('b08', -0.35), 'but nobody ', 'bets once', '')])
BEATS = [C('b08', 0.35) + i * 0.44 for i in range(12)]
A_('b08', grind_scene(C('b08', -0.2), BEATS, head=('the same chip, bet again and again (an illustration)', C('b08', 0.0))))
lift(*BEATS[::2], n0=62)
P_('b09', 'b09', S_('b09', 1, -0.2), None, (1.03, 1.08), (0.5, 0.5))
T19, T13, T14 = Wd('b09', '19 percent', -0.2), Wd('b10', '13', -0.3), Wd('b10a', '14 percent', -0.3)
A_(S_('b09', 1, -0.2), spread_scene(S_('b09', 1, -0.15), [('roulette', 19.0, T19, T19 + 1.0, pct0), ('blackjack', 12.86, T13, T13 + 0.9, pct2),
                                                          ('every table game', 14.41, T14, T14 + 0.9, pct2)],
                                    head=('what Nevada’s tables kept of the money players put down, 2025', S_('b09', 1, 0.1)),
                                    legend='each chip: 4% of the money put down',
                                    caps=[(S_('b10a', 1, 0.0), C('b11', -0.4), '', '$5.08 billion', ' kept, across every table in Nevada')]))
roll(T19, T19 + 1.0); roll(T13, T13 + 0.9); roll(T14, T14 + 0.9); land(S_('b10a', 1, 0.0))
P_('b11', 'b11', S_('b11', 1, -0.2), None, (1.03, 1.08), (0.5, 0.5), caps=[(C('b11', 0.1), S_('b11', 1, -0.3), 'the edge: the price of ', 'one bet', '')])
P_('b11b', S_('b11', 1, -0.2), 'c01', None, (1.03, 1.1), (0.5, 0.5), xf=0.25, caps=[(S_('b11', 1, 0.0), C('c01', -0.45), 'the hold: the price of ', 'an evening', '')])

# ================= c: the machines =================
P_('c01', 'c01', 'c02', None, (1.03, 1.09), (0.5, 0.5))
P_('c02', 'c02', 'c03', None, (1.03, 1.1), (0.5, 0.5), caps=[(Wd('c02', '35,000', -0.2), C('c03', -0.35), 'about ', '35,000', ' slot machines on the Strip')])
T495, T387 = Wd('c03', '4.95', -0.2), Wd('c03a', '3.87', -0.5)
A_('c03', slot_scene(C('c03', -0.2), [('the slot machines won', T495, T495 + 1.0, 0, 4.95, fB2, True), ('every table game won', T387, T387 + 0.9, 0, 3.87, fB2)],
                     head=('the Las Vegas Strip, 2025', C('c03', 0.0))), d=-0.25)
roll(T495, T495 + 1.0); roll(T387, T387 + 0.9)
P_('c03a', S_('c03a', 1, -0.2), 'c04', None, (1.03, 1.1), (0.5, 0.5), caps=[(S_('c03a', 1, 0.2), C('c04', -0.4), '', '$1.41 billion', ' of that came from one game: baccarat')])
T385 = Wd('c04', '385', -0.1)
REELS = A_('c04', reels_scene(C('c04', -0.2), '385', C('c04', 0.2), T385 - 0.75, '$385',
                              sub=[(T385 + 0.4, 'won by each machine, every day'), (S_('c04', 1, 0.0), 'the Strip, 2025 (our arithmetic)')],
                              extra=(C('c06', 0.4), 'its own price back|in under two months'), head=('one slot machine on the Strip', C('c04', 0.1))))
roll(C('c04', 0.2), T385); land(T385 + 0.1); soft(S_('c04', 1, 0.0), 64)
P_('c05', 'c05', 'c06', None, (1.03, 1.09), (0.5, 0.5), caps=[(C('c05', 0.5), C('c06', -0.4), 'a new machine: ', '$14,000 to $18,000', ', by one estimate')])
A_('c06', REELS, new=False)
land(C('c06', 0.4))
P_('c06a', 'c06a', S_('c06a', 1, -0.2), None, (1.03, 1.08), (0.5, 0.5), caps=[(C('c06a', 0.1), S_('c06a', 1, -0.3), 'across the whole state, ', 'the same story', '')])
T126, T107, T2X = Wd('c06a', '126,000', -0.1), S_('c06a', 2, 0.0), S_('c06a', 3, 0.5)
A_(S_('c06a', 1, -0.2), slot_scene(S_('c06a', 1, -0.15), [('slot machines', T126, T126 + 1.0, 0, 126040, fI), ('they won', T107, T107 + 0.9, 0, 10.71, fB2, True),
                                                          ('the tables won', T2X, T2X + 0.8, 0, 5.08, fB2)], head=('all of Nevada, 2025', S_('c06a', 1, 0.0))))
roll(T126, T126 + 1.0); roll(T107, T107 + 0.9); roll(T2X, T2X + 0.8)
P_('c07', 'c07', 'c08', None, (1.03, 1.09), (0.5, 0.5))
P_('c08', 'c08', 'c09', None, (1.03, 1.09), (0.5, 0.5), caps=[(C('c08', 0.1), C('c09', -0.4), 'the cheaper the machine, ', 'the more it keeps', '')])
T75, T11, T64, T91 = Wd('c09', 'seven and a half', -0.2), Wd('c10', '11', -0.4), Wd('c10a', '6.4', -0.3), Wd('c10a', '9.1', -0.5)
A_('c09', pairslots_scene(C('c09', -0.2), [(T75, 7.48, 0.9), (T64, 6.4, 0.8, pct1)], [(T11, 10.79, 0.9), (T91, 9.1, 0.8, pct1)], ('$1', '1¢'),
                          ('dollar machines', 'penny machines'),
                          heads=[(C('c09', 0.0), 'what the machine kept of the money played: the Strip, 2025'),
                                 (C('c10a', 0.2), 'what the machine kept of the money played: all of Nevada, 2025')], scale=13.0))
roll(T75, T75 + 0.9); roll(T11, T11 + 0.9); soft(C('c10a', 0.2), 64); roll(T64, T64 + 0.8); roll(T91, T91 + 0.8)
P_('c11', 'c11', 'd01', None, (1.03, 1.1), (0.5, 0.5), caps=[(C('c11', 0.0), C('d01', -0.5), 'the smallest bets pay ', 'the highest price', '')])

# ================= d: only a quarter =================
P_('d01', 'd01', 'd02', None, (1.03, 1.09), (0.5, 0.5))
T26, T335 = Wd('d02', '26 percent', -0.2), Wd('d03', '33', -0.2)
SEG_D = [(26.1, 'gaming', '26%', T26, 'acc'), (33.5, 'rooms', '33.5%', T335, 'you'), (18.9, 'food', '18.9%', S_('d04', 0, 0.2), 'dim'),
         (7.5, 'drinks', '7.5%', S_('d04', 1, 0.2), 'dim'), (13.9, 'everything else', '13.9%', S_('d04', 2, 0.4), 'dim')]
A_('d02', roll_scene(C('d02', -0.2), SEG_D, head=('where the Strip’s casinos made their money, year to June 2025', C('d02', 0.0)),
                     pulse=(1, C('d05', 0.2)), lines=[(C('d05', 0.2), 'the rooms now earn more than the casino floor')]))
land(T26, T335); lift(S_('d04', 0, 0.2), S_('d04', 1, 0.2), S_('d04', 2, 0.4), n0=64); soft(C('d05', 0.2), 71)
P_('d05a', 'd05a', S_('d05a', 1, -0.2), None, (1.03, 1.09), (0.5, 0.5), caps=[(Wd('d05a', '413', -0.3), S_('d05a', 1, -0.3), 'each of the 51, on average: ', '$413 million', '')])
P_('d05b', S_('d05a', 1, -0.2), 'd06', None, (1.03, 1.1), (0.5, 0.5), xf=0.25,
   caps=[(S_('d05a', 1, 0.0), C('d05b', -0.3), 'more than ', '$1 million a day', ''), (C('d05b', 0.0), C('d06', -0.4), 'three quarters of it: ', 'nothing to do with a bet', '')])
T98 = Wd('d06', '1998', -0.1)
A_('d06', tower_scene(C('d06', -0.2), head=('gambling’s share of the Strip’s revenue', C('d06', 0.0)), half=True,
                      share=[(T98, 0.5025, 1.0), (C('d07', 0.1), 0.4808, 0.8)],
                      fig=([(T98, T98 + 1.0, 0, 50.25, pct2), (C('d07', 0.1), C('d07', 0.9), 50.25, 48.08, pct2)],
                           [(T98 + 0.2, 'in 1998: just over half'), (C('d07', 0.1), 'in 1999: below half'), (S_('d07', 1, 0.0), 'in 1999: below half|and it never came back')])))
roll(T98, T98 + 1.0); roll(C('d07', 0.1), C('d07', 0.9)); soft(S_('d07', 1, 0.0), 62)
P_('d08', 'd08', 'd09', None, (1.03, 1.09), (0.5, 0.5), caps=[(C('d08', 0.0), C('d09', -0.4), 'MGM, in its own ', 'annual report', '')])
A_('d09', quote_scene(['Over half of the net revenue', 'from our Las Vegas Strip Resorts', 'is typically derived from', 'non-gaming operations'], 3, 'non-gaming operations',
                      'MGM Resorts International', 'annual report (Form 10-K) for 2025', C('d09', 0.0), Wd('d09', 'non-gaming', 0.0), E_('d09', -1.0), size=78), kind='quote')
SFX.append(('paper', C('d09', 0.0), None)); SFX.append(('marker', Wd('d09', 'non-gaming', 0.0), None))
T250, T89 = Wd('d10', '250', -0.2), Wd('d10', '89', -0.2)
A_('d10', tower_scene(C('d10', -0.2), head=('hotel rooms on the Strip, year to June 2025', C('d10', 0.0)),
                      key=(T250, T250 + 0.8, 250, usd, 'the average room, one night'), wins=(T89, 0.89, 'of the rooms were full')))
roll(T250, T250 + 0.8); roll(T89, T89 + 1.2)
P_('d11', 'd11', E_('d11', 0.1), None, (1.03, 1.09), (0.5, 0.5), d1=0, caps=[(C('d11', 0.1), E_('d11', 0.0), 'a hotel, with ', 'a casino in the lobby', '')])
P_('d11b', E_('d11', 0.1), 'e01', None, (1.03, 1.08), (0.5, 0.5), xf=0.3)

# ================= e: comps =================
P_('e01', 'e01', 'e02', None, (1.03, 1.09), (0.5, 0.5), caps=[(C('e01', 0.3), C('e02', -0.4), 'a lot of it is ', 'handed straight back', '')])
ITEMS = [(S_('e02', 0, 0.15), 'the room'), (S_('e02', 1, 0.15), 'dinner'), (S_('e02', 2, 0.15), 'drinks at the table')]
A_('e02', comp_scene(C('e02', -0.2), ITEMS, cx=960))
lift(*[i[0] for i in ITEMS], n0=64)
P_('e03', 'e03', 'e04', None, (1.03, 1.09), (0.5, 0.5), caps=[(C('e03', 0.0), C('e04', -0.4), 'casinos call them ', 'comps', '')])
T39, T17 = Wd('e04', '39 percent', -0.3), Wd('e05', '1.7', -0.1)
A_('e04', comp_scene(C('e04', -0.2), [(C('e04', -30), i[1]) for i in ITEMS], total=(T39, T39 + 0.9, 38.89, pct2, 'comps on the Strip,|as a share of gaming revenue'),
                     key=(T17, T17 + 0.9, 1.7, fB1, 'of it: free rooms'), cx=600), new=False)
roll(T39, T39 + 0.9); roll(T17, T17 + 0.9)
P_('e05a', 'e05a', S_('e05a', 1, -0.2), None, (1.03, 1.08), (0.5, 0.5), caps=[(C('e05a', 0.1), S_('e05a', 1, -0.3), 'why the two famous numbers ', 'disagree', '')])
T3RD = Wd('e05a', 'about a third', -0.3)
A_(S_('e05a', 1, -0.2), comps_roll_scene(S_('e05a', 1, -0.15), 35, 26, T3RD, S_('e05a', 2, 0.2),
                                         ('with the comps counted: about a third', 'with the comps taken out: about a quarter', 'handed back as comps'),
                                         head=('the casino floor’s share of the Strip’s revenue', S_('e05a', 1, 0.1))))
land(T3RD); lift(S_('e05a', 2, 0.2), n0=70); soft(S_('e05a', 2, 0.7), 62)
P_('e06', 'e06', 'f01', None, (1.03, 1.1), (0.5, 0.5), caps=[(C('e06', 0.0), S_('e06', 1, -0.15), 'the house ', 'wins the money', ''), (S_('e06', 1, 0.1), E_('e06', 0.6), 'then spends a large part of it ', 'bringing you back', '')])

import cas_b          # noqa: E402  chapters f to v
import cas_x          # noqa: E402  chapters l to r (the extension, between k and the verdict)


def report():
    SC = sorted(Hs.SC, key=lambda s: s[0])
    out = []
    an = sorted(ANIM)
    for i, (s, fn, xf) in enumerate(SC):
        nm = getattr(fn, '__name__', '?')
        kind = 'photo' if nm.startswith('PH') else KIND.get(nm, 'final' if nm == 'final' else 'animation')
        back = '' if kind != 'animation' or any(abs(a[0] - s) < 0.01 for a in an) else ' (returns)'
        out.append('%7.2f  %-9s %s%s' % (s, kind, nm, back))
    out.append('')
    out.append('gaps between the starts of new animations (seconds):')
    ts = [a[0] for a in an]
    gaps = [(ts[i + 1] - ts[i], ts[i], ts[i + 1]) for i in range(len(ts) - 1)]
    out.append(' '.join('%.0f' % g[0] for g in gaps))
    g = max(gaps)
    out.append('longest: %.1f s (from %.1f to %.1f); first animation at %.1f; last at %.1f of %.1f' % (g[0], g[1], g[2], ts[0], ts[-1], DUR))
    out.append('animations (new starts): %d; distinct drawings: %d; quotations: %d' % (len(an), len(set(a[1] for a in an)), sum(1 for (s, fn, xf) in SC if getattr(fn, '__name__', '') == 'quote')))
    ph = sum((SC[i + 1][0] if i + 1 < len(SC) else DUR) - s for i, (s, fn, xf) in enumerate(SC) if getattr(fn, '__name__', '').startswith('PH') or getattr(fn, '__name__', '') in ('title', 'final'))
    out.append('photographs used: %d; time on photographs (with title and ending): %.0f s of %.0f (%.0f%%)' % (len(PHOTOS), ph, DUR, 100 * ph / DUR))
    out.append('sound cues: %d (%.1f a minute)' % (len(SFX), len(SFX) / DUR * 60))
    return '\n'.join(out)


if __name__ == '__main__':
    if len(sys.argv) > 1 and sys.argv[1] == 'photos':
        print(len(PHOTOS), ' '.join(PHOTOS))
    elif len(sys.argv) > 1 and sys.argv[1] == 'report':
        print(report())
    else:
        Hs.cli('cas')

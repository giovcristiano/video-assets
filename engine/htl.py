"""The Economics of Owning a Hampton Inn (NomicsTube, film 4): scene list on the house library.
usage: htl.py list | stills <t,t,...> <tag> [cols] | mid [a b] | render <a> <b> <out.mp4> | photos"""
import sys, json
sys.path.insert(0, '/home/claude/eco/engine')
import house as Hs
from house import *
Hs.setup('/home/claude/eco/htl/vo/marks.json', accent='#2E6FD8', accent_text='#7FB0FF', on_accent='#F4EFE6', photo_prefix='h_')
from htl_draw import *

DUR = Hs.DUR
TITLE = 'The economics of owning a Hampton Inn'
AL = json.load(open('/home/claude/eco/htl/vo/align.json'))
usd = lambda v: f'${int(round(v)):,}'
usd1k = lambda v: f'${int(round(v / 1000) * 1000):,}'
usd2 = lambda v: f'${v:.2f}'
fM1 = lambda v: f'${v:.1f}M'
fM2 = lambda v: f'${v:.2f}M'
fB1 = lambda v: f'${v:.1f}B'
fB2 = lambda v: f'${v:.2f}B'
fB0 = lambda v: f'${v:.0f}B'
pct0 = lambda v: f'{v:.0f}%'
pct1 = lambda v: f'{v:.1f}%'
fI = lambda v: f'{int(round(v)):,}'
cents = lambda v: f'{v:.0f}¢'
const = lambda s: (lambda v: s)
FDD = 'Hampton franchise disclosure document, 2026'
HP = 'Hilton investor presentation, February 2026'
PHOTOS = set()


def Wd(k, needle, d=0.0):
    """estimated time a phrase starts inside line k (by its place in the sentence)"""
    for i, s in enumerate(AL[k]['sent']):
        j = s['text'].find(needle)
        if j >= 0:
            t0, t1 = Hs.MK[k]['sent'][i], Hs.MK[k]['send'][i]
            return t0 + (t1 - t0) * j / max(1, len(s['text'])) + d
    raise KeyError((k, needle))


def with_caps(fn, caps, y=1036):
    def g(c, t):
        fn(c, t)
        for cp in caps:
            cap(c, t, *cp, y=y)
    g.__name__ = getattr(fn, '__name__', '?') + '+caps'
    return g


def P_(name, k0, k1, place=None, z=(1.03, 1.09), f0=(0.5, 0.5), f1=None, d0=-0.3, d1=-0.25, xf=0.35, shade=0.55, caps=None):
    """a photograph from just before line k0 to just before line k1"""
    PHOTOS.add(name)
    t0 = (C(k0, d0) if isinstance(k0, str) else k0)
    t1 = (C(k1, d1) if isinstance(k1, str) else k1)
    if caps:
        add(t0, photo_cap(name, t0, t1, z[0], z[1], f0, f1, place, caps, max(shade, 0.7)), xf)
    else:
        add(t0, PH(name, t0, t1, z[0], z[1], f0, f1, place, shade), xf)


def NW(k, needle, v, fmt, line, size=300, foot=None, v0=0, dur=0.9, d=0.0, pre=None, more=()):
    """one counting figure that lands on a phrase of line k. pre: (t, text) a line shown before the figure"""
    t = Wd(k, needle, d)
    lines = ([pre] if pre else []) + [(t + 0.25, line)] + list(more)
    add(max(C(k, -0.25), t - 1.0) if not pre else C(k, -0.25), numscene(t - 0.1, [(t, t + dur, v0, v, fmt)], lines, size, foot), 0.3)


# ================= a: cold open =================
P_('woodlands', 0.0, 'a02', None, (1.06, 1.0), (0.5, 0.3), xf=0,
   caps=[(Wd('a01', 'a room in its class'), C('a02', -0.3), 'a room in its class: about ', '$137', ' a night')])
P_('mtlaurel7', 'a02', S_('a02', 1, -0.2), None, (1.04, 1.08))
P_('brooklynroom', S_('a02', 1, -0.2), S_('a02', 2, -0.2), None, (1.03, 1.07), xf=0.25)
P_('miamibreak', S_('a02', 2, -0.2), 'a03', None, (1.04, 1.09), xf=0.25)
P_('mtlaurel2', 'a03', 'a04', None, (1.02, 1.10), (0.6, 0.5), caps=[(S_('a03', 1, -0.1), C('a04', -0.3), 'Hampton by ', 'Hilton', '')])
P_('gulfshores', 'a04', 'a05', None, (1.03, 1.08), caps=[(C('a04', 0.5), C('a05', -0.3), 'Hilton doesn’t own ', 'the building', '')])
add(C('a05', -0.25), squares_scene(C('a05', -0.1), [(Wd('a05', '46', 0.2), 'owned')], head=('Hilton’s system at the end of 2025: 9,158 hotels', C('a05', 0.3)),
                                   caps=[(Wd('a05', '46'), C('a06', -0.3), 'owned or leased by Hilton: ', '46', '')],
                                   foot=(C('a05', 1.6), 'each square: 46 hotels · Hilton annual report (10-K), 2025')), 0.3)
P_('lakecity', 'a06', 'a07', 'Lake City', caps=[(C('a06', 0.2), S_('a06', 1, -0.2), 'the building belongs to ', 'someone else', ''),
                                                (S_('a06', 1), C('a07', -0.3), 'very often: ', 'a family', ' you’ve never heard of')])
add(C('a07', -0.25), words_scene([('Hilton owns:', C('a07', 0.05), True), ('the name', Wd('a07', 'name')), ('the booking system', S_('a07', 1)), ('the loyalty points', S_('a07', 2))], 96), 0.3)
P_('downey', 'a08', 'a09', None, (1.03, 1.09), caps=[(Wd('a08', 'every night'), S_('a08', 1, -0.2), 'paid on ', 'every night', ' you sleep there'),
                                                      (S_('a08', 1), S_('a08', 2, -0.2), 'before the owner pays ', 'the cleaners', ''),
                                                      (S_('a08', 2), C('a09', -0.3), 'before the owner pays ', 'the bank', '')])
P_('hillsboro', 'a09', E_('a10', 0.5), None, (1.03, 1.08))
PHOTOS.add('blueridge2')
add(E_('a10', 0.5), title_scene('blueridge2', [['The', 'economics', 'of'], ['owning', 'a', 'Hampton', 'Inn']], E_('a10', 0.5), C('b01', -0.3),
                                1.02, 1.07, (0.5, 0.45), (0.5, 0.42), 0.8), 0.5)

# ================= b: the price of the door =================
P_('greatfalls', 'b01', 'b02', 'Great Falls, Montana')
add(C('b02', -0.25), numscene(Wd('b02', '3,200', -0.1), [(Wd('b02', '3,200'), Wd('b02', '3,200', 0.9), 0, 3200, lambda v: f'{int(round(v)):,}+')],
                              [(C('b02', 0.2), 'one of Hilton’s biggest brands'), (Wd('b02', '3,200', 0.3), 'Hampton hotels, in 46 countries')], foot=(Wd('b02', '3,200', 1.2), 'Hilton')), 0.3)
NW('b03', '100,000', 100000, usd, 'to sign: the initial franchise fee', foot=(C('b03', 2.4), FDD))
P_('clewiston', 'b04', 'b05', 'Clewiston, Florida', (1.02, 1.08))
add(C('b05', -0.25), pair_scene(C('b05', -0.2), (Wd('b05', '15.2'), Wd('b05', '15.2', 0.8), 15.2, fM1, None), (Wd('b05', '26'), Wd('b05', '26', 0.8), 26.0, fM1, None),
                                190, line=(C('b05', 0.3), 'the estimated total to open a Hampton'), foot=(C('b05', 1.6), FDD)), 0.3)
P_('ng1', 'b06', 'b07', None, (1.03, 1.09), caps=[(C('b06', 0.3), C('b07', -0.3), 'a hotel of about ', '90 to 113 rooms', '')])
add(C('b07', -0.25), words_scene([('The land.', S_('b07', 0)), ('The concrete.', S_('b07', 1)), ('The beds.', S_('b07', 2)), ('The waffle irons.', S_('b07', 3)),
                                  ('All of it.', S_('b07', 4), True)], 84, gap=102), 0.3)
add(C('b08', -0.25), pair_scene(C('b08', -0.2), (C('b08', 0.4), C('b08', 1.3), 100, pct0, 'you pay'), (S_('b08', 1, 0.2), S_('b08', 1, 0.9), 0, pct0, 'Hilton pays'),
                                190, dash=False, line=(C('b08', 0.3), 'of what it costs to build')), 0.3)
NW('b09', '22 years', 22, fI, 'years: the length of the franchise', foot=(S_('b09', 1, 1.0), FDD))
P_('owensboro', 'b10', 'b11', 'Owensboro, Kentucky', caps=[(Wd('b10', 'Hilton takes'), C('b11', -0.3), 'for 22 years: a cut of ', 'every room you sell', '')])
P_('tallahassee', 'b11', 'c01', 'Tallahassee, Florida')

# ================= c: one night =================
add(C('c01', -0.25), rooms_scene(C('c01', -0.1), [(C('c01', 0.3), 70), (C('c03', 0.6), 52)],
                                 caps=[(S_('c01', 1, -0.1), C('c02', -0.3), 'a hotel sells ', 'a night', ''),
                                       (C('c02', 0.2), C('c03', -0.3), 'the most ', 'perishable', ' product there is'),
                                       (C('c03', 0.3), C('c03b', -0.3), 'an empty room tonight: ', 'never sold', '')]), 0.3)
add(C('c03b', -0.25), ledger_scene('What a night costs the hotel, sold or not', [('The loan', '', S_('c03b', 1, 0.1)), ('The person at the desk', '', S_('c03b', 2, 0.1)),
                                                                              ('The lights in the corridor', '', S_('c03b', 3, 0.2))], C('c03b', -0.15), cw=1300), 0.3)
P_('mtlaurel8', 'c03c', 'c04', None, caps=[(C('c03c', 0.3), C('c04', -0.3), 'an extra guest, even at a lower price: ', 'usually worth taking', '')])
add(C('c04', -0.25), rooms_scene(C('c04', -0.1), [(S_('c05', 1, 0.3), 66)], seed=11,
                                 caps=[(C('c04', 0.3), C('c05', -0.3), 'it comes down to ', '3 numbers', ''),
                                       (C('c05', 0.1), C('c06', -0.3), '1   occupancy: ', 'how many are full', ''),
                                       (C('c06', 0.1), C('c07', -0.3), '2   the rate: ', 'what each full room pays', '')]), 0.3)
add(C('c07', -0.25), words_scene([('Occupancy × rate', S_('c07', 0, 0.5)), ('= RevPAR', S_('c07', 2, 0.9), True)], 120,
                                 sub=(S_('c07', 1, 0.1), '3   revenue per available room')), 0.3)
add(C('c08', -0.25), rooms_scene(C('c08', -0.1), [(Wd('c08', '62.3'), 62)], seed=5, num=(Wd('c08', '62.3', -0.1), Wd('c08', '62.3', 0.8), 0, 62.3, pct1, 'of American hotel rooms filled, 2025'),
                                 foot=(C('c08', 2.2), 'CoStar')), 0.3)
NW('c09', '160', 160.54, usd2, 'the average room rate, US, 2025', foot=(C('c09', 2.2), 'CoStar'))
NW('c10', 'about 100', 100, usd, 'a night: every room, full or empty', foot=(C('c10', 2.6), 'CoStar · revenue per available room, 2025: $100.02'), d=0.3)
add(C('c11', -0.25), date_scene('2025', C('c11', 0.3), 'the first year since 2020 that it went down', C('c11', 1.6)), 0.3)
P_('hillsboro_side', 'c12', 'c13', 'Hillsboro, Oregon', caps=[(Wd('c12', 'upper'), S_('c12', 1, -0.2), 'Hampton’s class: ', 'upper midscale', ''),
                                                              (S_('c12', 1), S_('c12', 2, -0.2), 'clean, simple, ', 'breakfast included', ''),
                                                              (S_('c12', 2), C('c13', -0.3), 'no restaurant, ', 'no ballroom', '')])
add(C('c13', -0.25), pair_scene(C('c13', -0.2), (Wd('c13', '66'), Wd('c13', '66', 0.8), 66.0, pct1, 'full'), (Wd('c13', '137'), Wd('c13', '137', 0.8), 137, usd, 'a night'),
                                190, dash=False, line=(C('c13', 0.3), 'upper midscale hotels, US, April 2024 to March 2025'), foot=(C('c13', 2.4), 'Colliers · average rate $136.62')), 0.3)
NW('c13b', '90', 90, usd, 'a night: what each room earns, full or empty', foot=(Wd('c13b', '90', 1.2), 'Colliers · revenue per available room: $90.45'))
NW('c14', '137', 137, usd, 'one night: let’s follow it', pre=(C('c14', 0.2), 'one of those nights'))

# ================= d: the fees =================
add(C('d01', -0.25), key_scene(C('d01', -0.1), ('One room dollar: where it goes', C('d01', 0.3)),
                               [(0.06, 'Royalty, for the name', '6¢', S_('d02', 0, 0.2), 'acc'), (0.04, 'Program fee: marketing, systems', '4¢', C('d03', 0.2), 'acc')],
                               foot=(C('d02', 1.0), FDD),
                               caps=[(C('d01', 0.2), C('d02', -0.3), 'the first slice goes to ', 'Hilton', ''), (C('d04', 0.1), C('d05', -0.3), 'then: ', 'the loyalty program', '')]), 0.3)
NW('d05', '4.9', 4.9, pct1, 'of what a Hilton Honors member spends', foot=(Wd('d05', '4.9', 1.2), FDD), pre=(C('d05', 0.2), 'when a Hilton Honors member stays'))
P_('mtlaurel1', 'd06b', 'd07', None, caps=[(C('d06b', 0.4), S_('d06b', 1, -0.2), 'join at the front desk: ', 'no fee', ' on that stay'),
                                          (S_('d06b', 1), C('d07', -0.3), 'which might be why ', 'they always ask', '')])
NW('d07', 'two out of', 0, const('2 in 3'), 'room nights in Hilton’s system: filled by its members, Hilton says', size=260, foot=(Wd('d07', 'two', 1.2), HP))
add(C('d08', -0.25), key_scene(C('d08', -0.1), ('One room dollar: where it goes', C('d08', -0.4)),
                               [(0.06, 'Royalty', '6¢', C('d08', -0.4), 'acc'), (0.04, 'Program fee', '4¢', C('d08', -0.4), 'acc'),
                                (0.03, 'Loyalty fee, a typical night', 'about 3¢', Wd('d08', 'roughly'), 'acc')],
                               total=('To Hilton', 'about 13¢', Wd('d09', '13')), foot=(S_('d08', 1, 0.0), 'our estimate: 4.9% on about 2 of every 3 nights'),
                               caps=[(C('d10', 0.1), C('d11', -0.3), 'before a single person ', 'makes a bed', '')]), 0.3)
add(C('d11', -0.25), ledger_scene('The smaller fees', [('Computer system, a month', '$400 to $600', S_('d12', 0, 0.6)), ('Connected rooms, a month', '$417 to $779', S_('d12', 1, 0.6)),
                                                      ('Each guarantee claim', '$200', Wd('d13', '200')), ('If the guest is Gold, or Diamond', '$250, or $300', S_('d13b', 0, 0.3))],
                                  C('d11', -0.15), cw=1400, foot=(C('d12', 0.5), FDD)), 0.3)
P_('ng4', 'd14', 'd15', None, caps=[(C('d14', 0.4), C('d15', -0.3), 'late on a required renovation: ', '$10,000', ' every 6 months')])
NW('d15', '300', 300, usd, 'per room, per year, at most', foot=(S_('d15', 1, 1.2), FDD + ' · or 0.5% of room revenue'), pre=(C('d15', 0.2), 'guest scores too low?'))
P_('nola3', 'd16', 'q01', 'St. Charles Avenue, New Orleans', caps=[(S_('d16', 1, 0.1), S_('d16', 2, -0.2), 'all printed in ', 'the disclosure document', ''),
                                                                    (S_('d16', 2), C('q01', -0.3), 'very few guests ', 'know it exists', '')])

# ================= q: three parties =================
add(C('q01', -0.25), roles_scene(C('q01', -0.1), [(C('q02', 0.0), 'sign', 'The brand', 'the name, the website, the points'),
                                                  (C('q03', 0.0), 'building', 'The owner', 'the land, the building, the loan'),
                                                  (C('q04', 0.0), 'door', 'The manager', 'hires the staff, runs the place')],
                                 caps=[(S_('q01', 1, 0.1), C('q02', -0.3), '', '3 different people', ' in one building'),
                                       (S_('q02', 3), C('q03', -0.3), 'Hilton ', 'never touches a bed', ''),
                                       (C('q05', 0.1), S_('q05', 1, -0.2), 'sometimes ', 'the same family', ''),
                                       (S_('q05', 1), C('q06', -0.3), 'sometimes they’ve ', 'never met', '')]), 0.3)
add(C('q06', -0.25), ledger_scene('How each one is paid', [('The brand', 'a share of revenue', S_('q07', 0, 0.3)), ('The manager', 'a share of revenue, plus a bonus', S_('q07', 1, 0.6)),
                                                          ('The owner', 'whatever is left, last', C('q08', 0.5))], C('q06', -0.15), mark=(2, C('q09', 0.3)), cw=1500), 0.3)

# ================= e: the rest of the dollar =================
P_('mtlaurel3', 'e01', 'e03', 'Mount Laurel, New Jersey', caps=[(C('e02', 0.1), S_('e02', 1, -0.2), 'a hotel ', 'never closes', ''),
                                                                (S_('e02', 1), S_('e02', 2, -0.2), 'someone always ', 'at the desk', ''),
                                                                (S_('e02', 2), C('e03', -0.3), 'someone always ', 'cleaning a room', '')])
NW('e03', '35', 35, cents, 'of every dollar: labour, a typical US hotel, 2025', foot=(Wd('e03', '35', 1.3), 'CoStar'))
add(C('e04', -0.25), words_scene([('Laundry.', S_('e04', 0)), ('Power.', S_('e04', 1)), ('The breakfast.', S_('e04', 2)), ('Insurance.', S_('e04', 3)), ('Property tax.', S_('e04', 4))],
                                 84, gap=102), 0.3)
NW('e04b', 'three times', 3, lambda v: f'{v:.0f}×', 'as fast as revenue per room: booking commissions, almost', foot=(Wd('e04b', 'three', 1.3), 'CBRE Hotels'),
   pre=(C('e04b', 0.2), 'the travel websites'))
NW('e06', '3 percent', 3, pct0, 'of revenue: its usual base fee', foot=(Wd('e06', '3 percent', 1.2), 'HVS'), pre=(C('e05', 0.2), 'the management company'))
NW('e07', '2,216', 2216, fI, 'American hotels: CBRE’s study of 2025', foot=(Wd('e07', '2,216', 1.4), 'CBRE, Trends in the Hotel Industry, 2026'))
NW('e08', '22.8', 22.8, lambda v: f'{v:.1f}¢', 'of each dollar: what the average hotel kept', foot=(Wd('e08', '22.8', 1.3), 'CBRE · EBITDA margin, 2025'),
   pre=(C('e08', 0.2), 'after every running cost, before the loan'))
add(C('e09', -0.25), key_scene(C('e09', -0.1), ('One room dollar, a typical hotel', C('e09', 0.1)),
                               [(0.13, 'Hilton', '13¢', S_('e10', 0, 0.2), 'acc'), (0.35, 'The staff', '35¢', S_('e10', 1, 0.3), 'dim'),
                                (0.29, 'Everything else', '29¢', S_('e10', 2, 0.4), 'dim'), (0.23, 'Left over, before the loan', '23¢', S_('e10', 3, 0.5), 'you')],
                               foot=(S_('e10', 3, 1.4), 'Hilton: our estimate · the staff: CoStar · left over: CBRE'),
                               caps=[(C('e11', 0.1), C('e12', -0.2), 'that 23¢ ', 'isn’t profit', ' yet'), (C('e12', 0.1), C('f01', -0.4), 'you still owe ', 'the bank', '')]), 0.3)

# ================= f: a hundred rooms, worked through =================
add(C('f01', -0.25), rooms_scene(C('f01', -0.1), [(S_('f02', 1, 0.2), 66)], seed=21, foot=(C('f01', 1.0), 'our example'),
                                 caps=[(C('f01', 0.2), C('f02', -0.3), 'one hotel, ', 'on paper', ''), (C('f02', 0.0), S_('f02', 1, -0.2), '', '100 rooms', ''),
                                       (S_('f02', 1), S_('f02', 2, -0.2), '', '66% full', ''), (S_('f02', 2), C('f03', -0.3), '', '$137', ' a night')]), 0.3)
NW('f03', '3.29', 3.29, fM2, 'a year in room revenue', foot=(Wd('f03', '3.29', 1.2), 'our arithmetic: 100 rooms × 365 nights × 66% × $136.62'))
NW('f04', '437', 437000, usd1k, 'Hilton’s slice, at our 13%', foot=(Wd('f04', '437', 1.2), 'our estimate'), pre=(C('f04', 0.2), 'Hilton’s slice'),
   more=[(C('f05', 0.1), 'every year, whether you made money or not')])
NW('f06', '750,000', 750000, usd1k, 'a year, kept before the loan', foot=(Wd('f06', '750', 1.2), 'our arithmetic'), pre=(C('f06', 0.2), 'at the average margin: 22.8%'))
P_('ng3', 'f07', 'f09', None, caps=[(C('f08', 0.1), S_('f08', 1, -0.2), 'say it cost ', '$18 million', ''),
                                    (S_('f08', 1), S_('f08', 2, -0.1), 'Hilton’s range: ', '$15.2M to $26.0M', ''),
                                    (S_('f08', 2), C('f09', -0.3), '', 'our assumption', '')])
add(C('f09', -0.25), pair_scene(C('f09', -0.2), (Wd('f09', '7.2'), Wd('f09', '7.2', 0.8), 7.2, fM1, 'your own money'), (Wd('f09', '10.8'), Wd('f09', '10.8', 0.8), 10.8, fM1, 'the bank’s'),
                                190, dash=False, foot=(C('f09', 1.4), 'our assumption: a 60% loan')), 0.3)
NW('f10', '916', 916000, usd1k, 'a year in loan payments', foot=(Wd('f10', '916', 1.2), 'our assumption · our arithmetic'), pre=(C('f10', 0.2), 'the loan: 7%, over 25 years'))
add(C('f11', -0.25), pair_scene(C('f11', -0.2), (C('f11', 0.1), C('f11', 0.9), 750000, usd1k, 'in'), (S_('f11', 1, 0.1), S_('f11', 1, 0.9), 916000, usd1k, 'out'),
                                170, dash=False, line=(C('f11', 0.3), 'a year, at the average')), 0.3)
NW('f12', '166', 166000, lambda v: f'−${int(round(v / 1000) * 1000):,}', 'a year, at the average', foot=(Wd('f12', '166', 1.2), 'our arithmetic'))
add(C('f12b', -0.25), pair_scene(C('f12b', -0.2), (Wd('f12b', '38'), Wd('f12b', '38', 0.8), 38, usd, 'the bank needs'), (Wd('f12c', '31'), Wd('f12c', '31', 0.8), 31, usd, 'the hotel leaves you'),
                                 190, dash=False, line=(C('f12b', 0.1), 'from each night sold, at the average'), foot=(Wd('f12b', '38', 1.2), 'our arithmetic: about 24,090 nights sold a year')), 0.3)
P_('macon', 'f13', S_('f13', 1, -0.2), 'Macon', caps=[(C('f13', 0.5), S_('f13', 1, -0.3), 'a simple hotel usually runs ', 'leaner', '')])
P_('es_orlando', S_('f13', 1, -0.2), 'f14', 'Embassy Suites by Hilton, Orlando', caps=[(S_('f13', 1, 0.1), C('f14', -0.3), 'the average includes ', 'big hotels', ', with restaurants and ballrooms')])
NW('f14', '30 cents', 30, cents, 'of every dollar kept: our assumption', pre=(C('f14', 0.2), 'let’s be generous'))
add(C('f15', -0.25), numscene(Wd('f15', '987', -0.1), [(Wd('f15', '987'), Wd('f15', '987', 0.9), 0, 987000, usd1k), (Wd('f15', '71,000'), Wd('f15', '71,000', 0.9), 987000, 71000, usd1k)],
                              [(Wd('f15', '987', 0.25), 'a year, kept before the loan, at 30%'), (Wd('f15', '71,000', 0.2), 'a year, left after paying the bank')], foot=(Wd('f15', '987', 1.2), 'our arithmetic')), 0.3)
add(C('f16', -0.25), numscene(Wd('f16', '7.2', -0.1), [(Wd('f16', '7.2'), Wd('f16', '7.2', 0.8), 0, 7.2, fM1), (Wd('f17', '1 percent'), Wd('f17', '1 percent', 0.6), 0, 1, pct0)],
                              [(Wd('f16', '7.2', 0.25), 'of your own money'), (C('f17', 0.3), 'a year, on your money')], foot=(C('f17', 0.8), 'our arithmetic: $71,000 on $7.2 million')), 0.3)
add(C('f18', -0.25), words_scene([('A savings account would beat it.', C('f18', 0.1), True)], 96), 0.3)
add(C('f19', -0.25), pair_scene(C('f19', -0.2), (Wd('f19', '437'), Wd('f19', '437', 0.8), 437000, usd1k, 'Hilton collects'),
                                (S_('f19', 1, 0.3), S_('f19', 1, 1.0), 0, const('$0'), 'Hilton spends on the building'), 170, dash=False,
                                line=(C('f19', 0.3), 'a year, in our example')), 0.3)
NW('f20', '0.7', 0.7, pct1, 'growth in America’s hotel rooms, 2025', foot=(Wd('f20', '0.7', 1.2), 'CoStar'))
P_('ng2', 'f21', 'f22', None, caps=[(C('f21', 0.3), C('f22', -0.3), 'at today’s costs and rates, a new hotel is ', 'hard to make work', '')])
P_('columbus', 'f22', S_('f22', 2, -0.3), 'Columbus, Georgia')
P_('mobley_loc', S_('f22', 2, -0.3), 'g01', 'Cisco, Texas', (1.03, 1.08))

# ================= g: Cisco, 1919 =================
add(C('g01', -0.25), date_scene('1919', C('g01', 0.15), 'Conrad Hilton arrives in Cisco, Texas', Wd('g01', 'Conrad')), 0.3)
add(C('g02', -0.25), words_scene([('An oil boom town.', C('g02', 0.4)), ('He came to buy a bank.', S_('g02', 1, 0.1)),
                                  ('The owner raised the price.', Wd('g03', 'raised')), ('Hilton walked away.', S_('g03', 1, 0.1), True)], 88, gap=106), 0.3)
P_('mobley_6403', 'g04', 'g05', 'The Mobley Hotel, Cisco, Texas', caps=[(Wd('g04', 'two-storey'), S_('g04', 1, -0.2), 'across from the station: ', 'the Mobley', ''),
                                                                       (S_('g04', 1), C('g05', -0.3), '', '40 rooms', '')])
P_('mobley_1of1', 'g05', 'g06', None, caps=[(S_('g05', 1, -0.1), C('g06', -0.3), 'a bed? ', 'there wasn’t one', '')])
add(C('g06', -0.25), rooms_scene(C('g06', -0.1), [(C('g06', 0.0), 40)], floors=2, cols=20, sign=False, base=860,
                                 people=[S_('g06', 1, 0.0), S_('g06', 2, 0.0), S_('g06', 3, 0.0)],
                                 num=(Wd('g07', '300'), Wd('g07', '300', 1.0), 0, 300, pct0, 'average occupancy, according to Hilton’s own history'),
                                 caps=[(C('g06', 0.2), S_('g06', 1, -0.2), 'rooms rented in ', 'eight-hour shifts', ''),
                                       (S_('g06', 1), C('g07', -0.3), 'one slept, ', 'then the next', ', then the next'),
                                       (C('g08', 0.0), C('g09', -0.3), '3 guests, ', 'every bed', ', every day')]), 0.3)
NW('g09', '40,000', 40000, usd, 'for the Mobley, instead of the bank')
add(C('g10', -0.25), quote_scene(['“We considered it a bad day', 'when we didn’t have a three-time', 'turnover on the beds.”'], 1, 'three-time', 'Conrad Hilton', 'to Time magazine',
                                 S_('g10', 1, -0.1), Wd('g10', 'three-time'), C('g10', 0.3), 84), 0.3)
P_('mtlaurel14', 'g11', 'g12', None, caps=[(S_('g11', 1, 0.1), C('g12', -0.3), 'a bed that sits empty ', 'earns nothing', '')])
P_('dallas_indigo', 'g12', 'g14', 'The 1925 Dallas Hilton, today a Hotel Indigo', (1.02, 1.08), (0.5, 0.35), (0.5, 0.3),
   caps=[(C('g12', 0.4), C('g13', -0.3), 'built and bought: ', 'across Texas', ', then the world'),
         (C('g13', 0.2), S_('g13', 1, -0.1), '1925: the first hotel to ', 'carry his name', ''), (S_('g13', 1), C('g14', -0.3), '', 'the Dallas Hilton', '')])
add(C('g14', -0.25), words_scene([('He owned his hotels.', C('g14', 0.1)), ('Built them. Bought them. Ran them.', S_('g14', 1, 0.1), True)], 84), 0.3)
P_('mobley_caps', 'g15', 'g17', None, (1.04, 1.10), caps=[(C('g15', 0.3), C('g17', -0.3), 'for most of the next century: ', 'what a hotel company was', '')])
P_('mobley_room', 'g17', 'h01', 'A room in the old Mobley Hotel, Cisco, Texas', caps=[(Wd('g17', 'community'), S_('g17', 1, -0.2), 'today: ', 'a community centre', ' and a small museum'),
                                                                                     (S_('g17', 1), C('h01', -0.4), 'two rooms kept ', 'as they were in 1919', '')])

# ================= h: Memphis, 1984 =================
add(C('h01', -0.25), date_scene('1984', Wd('h01', '1984'), 'Memphis, Tennessee', Wd('h01', 'Memphis')), 0.3)
add(C('h02', -0.25), name_scene('Hampton Inn', 'a budget hotel from the Holiday Corporation, the company behind Holiday Inn', Wd('h02', 'a budget'), C('h02', 0.3), 160), 0.3)
NW('h03', '128', 128, fI, 'rooms in the first Hampton Inn', more=[(S_('h03', 1, 0.1), 'two storeys, every door onto the parking lot')])
NW('h04', '100 percent', 100, pct0, 'full for its first seven months, a Hilton executive later said', foot=(Wd('h04', '100', 1.2), 'CoStar News'), pre=(C('h04', 0.2), 'the first Hampton Inn'))
add(C('h05', -0.25), numscene(Wd('h05', '100 Hampton', -0.1), [(Wd('h05', '100 Hampton'), Wd('h05', '100 Hampton', 0.7), 0, 100, fI),
                                                              (S_('h05', 1, 0.6), S_('h05', 1, 1.3), 100, 200, fI), (S_('h05', 2, 0.6), S_('h05', 2, 1.4), 200, 800, fI)],
                              [(Wd('h05', '100 Hampton', 0.2), 'Hampton Inns by 1986'), (S_('h05', 1, 0.6), 'by 1989'), (S_('h05', 2, 0.6), 'by 1998')],
                              foot=(S_('h05', 2, 1.2), 'Promus Hotel Corporation, 1998')), 0.3)
P_('pennyan', 'h05b', 'h06', 'Breakfast room, Hampton Inn, Penn Yan, New York', caps=[(C('h05b', 0.4), C('h06', -0.3), 'one of the first mid-priced chains with ', 'free breakfast', '')])
P_('scottsboro', 'h06', 'i01', 'Scottsboro, Alabama', caps=[(C('h06', 0.3), C('h07', -0.3), 'how Hampton ', 'still grows', ''),
                                                           (C('h07', 0.2), S_('h07', 1, -0.2), 'franchising from ', 'its very first year', ''),
                                                           (S_('h07', 1), C('i01', -0.4), 'other people ', 'built the hotels', ', and paid for the name')])

# ================= i: the guarantee =================
add(C('i01', -0.25), date_scene('1989', C('i01', 0.2), 'a promise no hotel brand had made before', Wd('i01', 'a promise')), 0.3)
add(C('i02', -0.25), quote_scene(['“If you’re not satisfied,', 'we don’t expect you to pay.”'], 1, 'don’t expect you to pay', 'Hampton Inn', 'the 100% Satisfaction Guarantee, 1989',
                                 C('i02', 0.0), Wd('i02', 'expect'), C('i03', 0.0), 92), 0.3)
add(C('i04', -0.25), numscene(Wd('i04', 'fewer', -0.1), [(Wd('i04', 'fewer'), Wd('i04', 'fewer', 0.6), 0, 0, const('3 in 1,000'))],
                              [(C('i04', 0.1), 'it sounds expensive'), (Wd('i04', 'fewer', 0.4), 'fewer than this used it in a year, the company said in 1998')], 220,
                              foot=(Wd('i04', 'fewer', 1.4), 'Promus Hotel Corporation, 1998')), 0.3)
add(C('i05', -0.25), words_scene([('The most common reason?', C('i05', 0.1)), ('Something had broken.', S_('i05', 1, 0.1), True), ('Like a power cut.', S_('i05', 2, 0.1))], 92), 0.3)
P_('panoramio', 'i06', 'j01', None, caps=[(C('i06', 0.2), C('i07', -0.3), 'the guarantee: ', 'still there today', ''),
                                         (Wd('i07', 'the owner'), C('i08', -0.3), 'each claim, the owner pays Hilton ', '$200 to $300', ''),
                                         (C('i08', 0.0), S_('i08', 1, -0.2), 'the brand ', 'made the promise', ''),
                                         (S_('i08', 1), C('j01', -0.4), 'the owner ', 'pays for it', '')])

# ================= j: Promus, Blackstone, the split =================
NW('j01', '3.7', 3.7, fB1, 'for Promus, Hampton’s parent company', pre=(C('j01', 0.2), '1999: Hilton buys Promus'))
NW('j02', '26', 26, fB0, 'for all of Hilton', pre=(C('j02', 0.2), '2007: Blackstone buys Hilton'))
NW('j02b', '6.5', 6.5, fB1, 'of their own money', more=[(S_('j02b', 1, 0.1), 'the rest: borrowed')])
P_('hilton_hq', 'j03', 'j04', 'Hilton’s headquarters, Virginia', caps=[(C('j03', 0.3), S_('j03', 1, -0.2), 'one of the biggest buyouts ', 'of its time', ''),
                                                                     (S_('j03', 1), C('j04', -0.3), 'and the timing was ', 'terrible', '')])
NW('j04', '70', 70, lambda v: f'−{v:.0f}%', 'Blackstone writes down its investment', pre=(C('j04', 0.1), 'the financial crisis'))
add(C('j05', -0.25), words_scene([('More money in.', C('j05', 0.1)), ('The debt cut.', S_('j05', 1, 0.1)), ('Hotels kept opening.', S_('j05', 2, 0.2), True)], 100), 0.3)
add(C('j05b', -0.25), quote_scene(['“Our motto for Blackstone real estate', 'is buy it, fix it, sell it.”'], 1, 'buy it, fix it, sell it', 'Jonathan Gray', 'Blackstone',
                                  S_('j05b', 1, -0.1), Wd('j05b', 'buy it'), C('j05b', 0.3), 80, role2='to Bloomberg, May 2018'), 0.3)
add(C('j06', -0.25), date_scene('2013', C('j06', 0.2), 'Hilton goes public again', Wd('j06', 'went public')), 0.3)
add(C('j07', -0.25), date_scene('2017', C('j07', 0.3), 'the big hotels go to Park Hotels & Resorts, the timeshares to Hilton Grand Vacations', Wd('j07', 'split')), 0.3)
add(C('j08', -0.25), words_scene([('What was left:', C('j08', 0.2)), ('a name', S_('j08', 1, 0.1)), ('a booking engine', S_('j08', 2, 0.1)), ('a loyalty program', S_('j08', 3, 0.1)),
                                  ('thousands of contracts', S_('j08', 4, 0.1), True)], 80, gap=100), 0.3)
NW('j09', '14', 14, fB0, 'Blackstone’s profit on Hilton', pre=(C('j09', 0.2), '2018: Blackstone sells its last shares'),
   more=[(C('j10', 0.2), 'one of the most profitable private equity deals ever')], foot=(C('j10', 0.8), 'Blackstone'))

# ================= k: Hilton now =================
P_('hgi_ridgefield', 'k01', 'k02', 'Hilton Garden Inn, Ridgefield Park, New Jersey')
add(C('k02', -0.25), squares_scene(C('k02', -0.1), [(S_('k03', 0, 0.6), 'managed'), (C('k04', 0.6), 'owned')], head=('Hilton’s system, end of 2025: 9,158 hotels', C('k02', 0.8)),
                                   caps=[(C('k03', 0.2), S_('k03', 1, -0.2), '', '873', ' managed by Hilton'), (S_('k03', 1), C('k04', -0.2), '', '8,239', ' franchised or licensed'),
                                         (C('k04', 0.3), C('k05', -0.3), 'owned or leased: ', '46', '')],
                                   foot=(C('k02', 1.6), 'each square: 46 hotels · Hilton annual report (10-K), 2025')), 0.3)
NW('k05', '97,000', 97000, fI, 'new rooms opened in 2025', pre=(C('k05', 0.2), 'in 2025'), more=[(S_('k05', 1, 0.1), 'its best year of openings yet')])
P_('hb_fence', 'k06', 'k06b', 'Hillsboro, Oregon, 2014', caps=[(Wd('k06', 'one in'), C('k06b', -0.3), '', '1 in 5', ' hotel rooms under construction: for a Hilton brand')])
NW('k06b', '520,500', 520500, fI, 'rooms in the pipeline: planned or being built', size=280)
NW('k07b', '1.46', 1.46, fB2, 'Hilton’s net income, 2025')
NW('k07', '3.73', 3.73, fB2, 'adjusted EBITDA, 2025', pre=(C('k07', 0.2), 'earnings before interest, tax and depreciation'), foot=(Wd('k07', '3.73', 1.2), 'Hilton results, 2025'))
NW('k08', '95', 95, pct0, 'of that: from fees, says Hilton', foot=(Wd('k08', '95', 1.2), HP))
add(C('k10', -0.25), words_scene([('Charged on revenue.', S_('k10', 0, 0.4)), ('Not on profit.', S_('k10', 1, 0.1), True)], 110,
                                 sub=(C('k11', 0.2), 'a bad year: Hilton’s income dips, the owner’s can disappear')), 0.3)
P_('hgi_cheek', 'k12', 'l01', 'Hilton Garden Inn, Cheektowaga, New York', caps=[(Wd('k12', '1987'), S_('k12', 1, -0.2), '1987: ', 'Hilton’s loyalty program', ' begins'),
                                                                               (S_('k12', 1), C('l01', -0.4), 'how Hilton ', 'fills rooms it doesn’t own', '')])

# ================= l: who owns them =================
P_('bowlinggreen', 'l01', 'l02', 'Bowling Green, Ohio')
P_('moline', 'l02', 'l03', 'Moline, Illinois', caps=[(C('l02', 0.3), C('l03', -0.3), 'very often: ', 'families', ' who came with very little')])
NW('l03', '60', 60, pct0, 'of US hotels: owned by its members, it says', foot=(Wd('l03', '60', 1.2), 'AAHOA'), pre=(C('l03', 0.3), 'the Asian American Hotel Owners Association'))
add(C('l03b', -0.25), numscene(Wd('l03b', '1989', -0.1), [(Wd('l03b', '1989'), Wd('l03b', '1989', 0.4), 0, 0, const('1989'))],
                               [(C('l03b', 0.3), 'the association is founded'), (S_('l03b', 1, 0.1), 'the same year as the Hampton guarantee')], 330), 0.3)
NW("l04", "61.7", 61.7, pct1, "of upper-midscale hotels, Hampton’s class: a 2021 study", foot=(Wd("l04", "61.7", 1.2), "AAHOA"), pre=(C("l04", 0.2), "upper midscale, Hampton’s class"))
add(C('l05', -0.25), words_scene([('The front desk.', Wd('l05', 'front desk')), ('Housekeeping.', S_('l05', 1, 0.1)), ('Maintenance.', S_('l05', 2, 0.3)),
                                  ('Then one hotel. Then the next.', C('l06', 0.2), True)], 84, sub=(C('l05', 0.3), 'where many owners started, the association’s leaders say')), 0.3)
P_('wixom', 'l07', 'm01', 'Wixom, Michigan', caps=[(C('l07', 0.2), C('l08', -0.3), 'the people ', 'taking the risk', ''),
                                                   (C('l08', 0.1), S_('l08', 1, -0.2), 'the loan: ', 'their name', ''), (S_('l08', 1), C('m01', -0.4), 'the sign: ', 'Hilton’s', '')])

# ================= m: April 2020 =================
add(C('m01', -0.25), date_scene('April 2020', C('m01', 0.2), None, None, 240), 0.3)
add(C('m02', -0.25), rooms_scene(C('m02', -0.1), [(C('m02', -0.1), 66), (Wd('m02', '21'), 21)], seed=33,
                                 num=(Wd('m02', '21', -0.1), Wd('m02', '21', 0.8), 66, 21, pct0, 'US hotel occupancy, the week ending 11 April 2020'),
                                 caps=[(C('m03', 0.2), S_('m03', 1, -0.2), 'the whole month: ', '24.5%', ''), (S_('m03', 1), C('m03b', -0.3), '', 'the lowest month', ' on record'),
                                       (C('m03b', 0.2), C('m04', -0.3), 'the average room: ', '$73', ' a night'),
                                       (S_('m04', 1, 0.0), S_('m04', 2, -0.1), '', '21 lights on', ''), (S_('m04', 2), C('m05', -0.3), '', '79 dark', '')],
                                 foot=(C('m02', 2.2), 'STR')), 0.3)
add(C('m05', -0.25), words_scene([('Hilton’s fees: a share of revenue.', C('m05', 0.2)), ('Revenue collapsed. So did the fees.', S_('m05', 1, 0.3), True)], 76), 0.3)
P_('melbourne', 'm06', 'n01', None, caps=[(C('m06', 0.2), C('m07', -0.3), 'Hilton: ', 'no building', ' to pay for'),
                                         (C('m07', 0.1), S_('m07', 1, -0.2), 'the owner: ', 'still had the loan', ''),
                                         (S_('m07', 1), C('m08', -0.3), 'the bank: ', 'still wanted its payment', ''),
                                         (C('m08', 0.0), S_('m08', 1, -0.2), 'the brand ', 'shared the pain', ''),
                                         (S_('m08', 1), C('n01', -0.4), 'the owner ', 'carried the building', '')])

# ================= n: what can go wrong =================
P_('prescott', 'n01', 'n02', 'Prescott Valley, Arizona')
P_('ng5', 'n02', 'n03', None, caps=[(C('n02', 0.3), S_('n02', 1, -0.2), 'every few years: ', 'a required renovation', ''),
                                    (S_('n02', 1), C('n03', -0.3), 'a PIP: ', 'a property improvement plan', '')])
add(C('n03', -0.25), ledger_scene('The renovation', [('The PIP fee', '$10,000', S_('n03', 1, 0.1)), ('The renovation itself', 'yours to pay', S_('n04', 0, 0.6)),
                                                    ('Miss the deadline', '$10,000 every 6 months', S_('n04', 2, 0.3))],
                                  C('n03', -0.15), mark=(2, S_('n04', 2, 1.0)), cw=1400, foot=(C('n03', 1.0), FDD)), 0.3)
add(C('n05', -0.25), pair_scene(C('n05', -0.2), (Wd('n05', 'payroll'), Wd('n05', 'payroll', 0.8), 0.8, lambda v: f'+{v:.1f}', 'payroll, as a share of revenue'),
                                (Wd('n05', 'profit'), Wd('n05', 'profit', 0.8), 1.3, lambda v: f'−{v:.1f}', 'gross operating profit margin'), 190, dash=False,
                                line=(C('n05', 0.3), 'upper midscale hotels, early 2025: change, in percentage points'), foot=(Wd('n05', 'payroll', 1.2), 'HotStats')), 0.3)
NW('n06', '17.4', 17.4, lambda v: f'+{v:.1f}%', 'hotel insurance costs, in a single year: 2024', foot=(Wd('n06', '17.4', 1.2), 'CBRE'))
NW('n07', 'franchises', 3.9, lambda v: f'+{v:.1f}%', 'franchise-related fees, 2024: faster than revenue', foot=(Wd('n07', 'franchises', 1.2), 'CBRE'),
   more=[(S_('n07', 1, 0.1), 'loyalty charges grew the most')])
P_('mtlaurel2', 'n08', 'n09', None, (1.30, 1.36), (0.62, 0.62), caps=[(C('n08', 0.1), C('n09', -0.2), 'none of it is ', 'on the sign', ' out front')])
add(C('n09', -0.25), years_scene(C('n09', -0.1), [('The loan', 25, C('n10', 0.2)), ('The franchise', 22, S_('n10', 1, 0.1))],
                                 gap=(S_('n11', 2, 0.0), 22, 25, '3 years of loan, no sign'),
                                 caps=[(C('n09', 0.2), C('n10', -0.3), 'then there’s ', 'the calendar', ''),
                                       (C('n11', 0.2), S_('n11', 1, -0.2), 'to renew: ', 'Hilton’s agreement', ', and a fee'),
                                       (S_('n11', 1), S_('n11', 2, -0.2), 'or ', 'the sign comes down', ''),
                                       (S_('n11', 2), C('o01', -0.4), 'with ', '3 years of loan', ' still to pay')],
                                 foot=(C('n10', 1.0), 'our example: a 25-year loan · the 22-year term: ' + FDD)), 0.3)

# ================= o: to be fair to Hilton =================
P_('sanjose', 'o01', 'o02', 'San Jose')
add(C('o02', -0.25), rooms_scene(C('o02', -0.1), [(C('o02', -0.1), 48), (C('o03', 0.4), 72)], seed=41,
                                 caps=[(S_('o02', 1, 0.0), C('o03', -0.3), 'an empty room tonight: ', 'worth nothing', ' tomorrow'),
                                       (C('o03', 0.1), C('o04', -0.3), 'the brand’s whole job: ', 'fill it', '')]), 0.3)
NW('o04', '15', 15, pct0, 'more revenue per room than direct competitors, says Hilton', foot=(Wd('o04', '15', 1.2), HP))
add(C('o05', -0.25), pair_scene(C('o05', -0.2), (Wd('o05', '2.86'), Wd('o05', '2.86', 0.8), 2.86, fM2, 'without the sign'), (Wd('o05', '3.29'), Wd('o05', '3.29', 0.8), 3.29, fM2, 'with it'),
                                190, line=(C('o05', 0.3), 'room revenue a year, in our example'), foot=(Wd('o05', '2.86', 1.2), 'our arithmetic: $3.29 million ÷ 1.15')), 0.3)
add(C('o06', -0.25), pair_scene(C('o06', -0.2), (Wd('o06', '429'), Wd('o06', '429', 0.8), 429000, usd1k, 'what the brand adds'),
                                (S_('o06', 1, 0.3), S_('o06', 1, 1.1), 437000, usd1k, 'what Hilton charges'), 170, dash=False,
                                line=(C('o06', 0.3), 'a year, in our example'), foot=(S_('o06', 1, 1.2), 'our arithmetic and estimate')), 0.3)
P_('motel_alpine', 'o07', 'o08', 'Alpine Motel sign, Route 66, Flagstaff, Arizona', (1.18, 1.24),
   caps=[(C('o07', 0.3), S_('o07', 1, -0.2), 'branded hotels ', 'beat independents', ' in 2025'), (S_('o07', 1), C('o08', -0.3), 'loyalty membership: ', 'up about 12% a year', ' since 2019')])
P_('cambridge', 'o08', 'o09', 'Cambridge, Massachusetts', caps=[(C('o08', 0.3), C('o09', -0.3), 'a bigger premium: ', 'the fees pay for themselves', '')])
P_('glenwood', 'o09', 'p01', None, caps=[(C('o09', 0.6), C('p01', -0.4), 'no premium: ', '13¢ of every dollar', ' for a sign')])

# ================= p: where the money is made =================
P_('hb_pan', 'p01', 'p02', 'Hillsboro, Oregon, 2014', (1.0, 1.05))
add(C('p02', -0.25), words_scene([('The money isn’t made in year one.', C('p02', 0.4), True)], 96), 0.3)
add(C('p03', -0.25), numscene(C('p03', 0.2), [(C('p03', 0.3), C('p03', 1.2), 0, 10.8, fM1), (Wd('p03b', '10.8', 0.5), Wd('p03b', '2.5', 0.6), 10.8, 2.5, fM1)],
                              [(C('p03', 0.3), 'the loan, at the start'), (S_('p03', 1, 0.0), 'paid down month by month: that part becomes yours'),
                               (C('p03b', 0.3), 'in our example, by the end of the 22-year franchise'), (Wd('p03b', '2.5', 0.2), 'left on the loan when the franchise ends')], foot=(Wd('p03b', '2.5', 1.0), 'our arithmetic: 7%, 25 years')), 0.3)
P_('blueridge3', 'p04', 'p05', 'Blue Ridge, Georgia', caps=[(C('p04', 0.3), Wd('p04', 'while'), 'a fixed-rate loan: ', 'the payment stays the same', ''),
                                                            (Wd('p04', 'while'), C('p05', -0.3), 'room rates ', 'can rise', ' over the years')])
add(C('p05', -0.25), words_scene([('One day, you can sell the building.', C('p05', 0.3)), ('Hilton can’t.', S_('p05', 1, 0.0), True), ('It never owned it.', S_('p05', 2, 0.0))], 84), 0.3)
P_('miami', 'p06', 'p07', 'Glenvar Heights, Florida', caps=[(C('p06', 0.3), S_('p06', 1, -0.2), 'the owners who win: ', 'got in cheap', ''),
                                                            (S_('p06', 1), C('p07', -0.3), 'built early, or ', 'beat the average', ', year after year')])
P_('ng7', 'p07', 'p08', None, caps=[(C('p07', 0.2), S_('p07', 1, -0.2), 'the owners who lose: ', 'built at the top', ''),
                                    (S_('p07', 1), S_('p07', 2, -0.2), '', 'borrowed at the top', ''), (S_('p07', 2), C('p08', -0.3), 'opened into ', 'a bad year', '')])
add(C('p08', -0.25), words_scene([('Same sign.', C('p08', 0.1)), ('Same waffles.', S_('p08', 1, 0.1)), ('Completely different outcome.', S_('p08', 2, 0.2), True)], 96), 0.3)
add(C('p08b', -0.25), words_scene([('Not a bad business.', C('p08b', 0.3)), ('A business where the order matters.', S_('p08b', 1, 0.4), True)], 84), 0.3)

# ================= v: the answer =================
P_('tulsa', 'v01', 'v02', 'Tulsa, Oklahoma')
add(C('v02', -0.25), ledger_scene('To own a Hampton Inn', [('To build it', '$15.2M to $26.0M', Wd('v02', '15')), ('The contract', '22 years', S_('v02', 1, 0.2)),
                                                          ('And', 'a lot of patience', S_('v02', 2, 0.4))], C('v02', -0.15), cw=1300,
                                  foot=(C('v02', 1.5), FDD + ' · the estimated total')), 0.3)
add(C('v03', -0.25), words_scene([('1   The guest pays', C('v03', 0.1)), ('2   Hilton', C('v04', 0.1)), ('3   The staff', S_('v05', 0, 0.1)), ('4   The bank', S_('v05', 1, 0.1)),
                                  ('5   The owner', C('v06', 0.3), True)], 84, gap=104, sub=(S_('v04', 1, 0.2), 'Hilton: about 13¢ of every room dollar, off the top')), 0.3)
P_('mobley_room', 'v07', 'v08', None, (1.30, 1.38), (0.32, 0.68), caps=[(C('v07', 0.6), C('v08', -0.3), 'the same bed, ', 'three times a day', '')])
_final = final_scene('woodlands', TITLE, C('v08', -0.3), E_('v09', 2.4), 1.0, 1.06, (0.5, 0.3), (0.5, 0.32), 0.75)
add(C('v08', -0.3), with_caps(_final, [(C('v08', 0.1), S_('v09', 0, -0.1), 'his company found ', 'a better trick', ''),
                                       (S_('v09', 0), S_('v09', 1, -0.1), 'it rents out ', 'the name', ''),
                                       (S_('v09', 1), E_('v09', 1.6), 'someone else ', 'buys the bed', '')], 930), 0.5)

Hs.SC.sort(key=lambda s: s[0])
draw = Hs.draw
if __name__ == '__main__':
    if sys.argv[1] == 'photos':
        print(len(PHOTOS), ' '.join(sorted(PHOTOS)))
    else:
        Hs.cli('htl')

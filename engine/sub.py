"""The Economics of Owning a Subway (NomicsTube, film 5): scene list on the house library.
usage: sub.py list | stills <t,t,...> <tag> [cols] | mid [a b] | render <a> <b> <out.mp4> | photos"""
import sys, json
sys.path.insert(0, '/home/claude/eco/engine')
import house as Hs
from house import *
Hs.setup('/home/claude/eco/sub/vo/marks.json', accent='#00A04B', accent_text='#5BD68F', on_accent='#F4EFE6', photo_prefix='w_')
from sub_draw import *

DUR = Hs.DUR
TITLE = 'The economics of owning a Subway'
AL = json.load(open('/home/claude/eco/sub/vo/align.json'))
usd = lambda v: f'${int(round(v)):,}'
fK = lambda v: f'${int(round(v)):,}K'
fM0 = lambda v: f'${v:.0f}M'
fM1 = lambda v: f'${v:.1f}M'
fB1 = lambda v: f'${v:.1f}B'
pct0 = lambda v: f'{v:.0f}%'
pct1 = lambda v: f'{v:.1f}%'
fI = lambda v: f'{int(round(v)):,}'
cents = lambda v: f'{v:.0f}¢'
const = lambda s: (lambda v: s)
FDD = 'Subway franchise disclosure document'
PHOTOS = []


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
    if caps:
        add(t0, photo_cap(name, t0, t1, z[0], z[1], f0, f1, place, caps, max(shade, 0.7)), xf)
    else:
        add(t0, PH(name, t0, t1, z[0], z[1], f0, f1, place, shade), xf)


def NW(k, needle, v, fmt, line, size=300, foot=None, v0=0, dur=0.9, d=0.0, pre=None, more=()):
    """one counting figure that lands on a phrase of line k. pre: (t, text) a line shown before the figure"""
    t = Wd(k, needle, d)
    lines = ([pre] if pre else []) + [(t + 0.25, line)] + list(more)
    add(max(C(k, -0.25), t - 1.0) if not pre else C(k, -0.25), numscene(t - 0.1, [(t, t + dur, v0, v, fmt)], lines, size, foot), 0.3)


FOOT = [  # the worked shop, in inches of a footlong (12 inches = 1 dollar)
    (1.5, 'Subway', '12.5¢', 'acc'),
    (3.6, 'food & paper', '30¢', 'dim'),
    (3.24, 'wages', '27¢', 'dim'),
    (1.2, 'rent', '10¢', 'dim'),
    (1.2, 'other', '10¢', 'dim'),
    (1.26, 'the owner', '~10¢', 'you'),
]


def foot_segs(times):
    return [(sz, lab, val, t, st) for (sz, lab, val, st), t in zip(FOOT, times)]


# ================= a: cold open =================
P_('u88', 0.0, 'a02', 'Golden Valley, Minnesota', (1.07, 1.0), (0.5, 0.5), xf=0,
   caps=[(C('a01', 0.6), C('a02', -0.3), 'more restaurants in America than ', 'any other brand', '')])
add(C('a02', -0.25), grid_scene(C('a02', -0.1), 188, [(Wd('a02', '18,773', -0.2), 'lit', 188)], cols=24, size=44, gapx=11,
                                head=('Subway in America at the end of 2025: 18,773 restaurants', C('a02', 0.1)), legend='each square: 100 restaurants',
                                caps=[(S_('a03', 0), S_('a03', 1, -0.15), 'more than ', 'Starbucks', ''), (S_('a03', 1), C('a04', -0.3), 'more than ', 'McDonald’s', '')],
                                foot=(C('a02', 2.0), FDD + ' 2026, via Restaurant Dive')), 0.3)
NW('a04', '500,000', 500000, usd, 'the average Subway: sales in a year', foot=(C('a04', 2.4), 'Circana estimate, 2026'))
add(C('a05', -0.25), bars_scene(C('a05', -0.2), [('an average Subway', 0.5, '$0.5M', C('a05', 0.1), 'cream'),
                                                ('an average McDonald’s', 4.0, '$4M', Wd('a05', '8 times', -0.4), 'cream')],
                                head=('sales of one restaurant in America, a year', C('a05', 0.2)), foot=(C('a05', 2.0), 'about 8 times as much')), 0.3)
P_('u83', 'a06', 'a07', 'Miami, Florida, 2022', caps=[(S_('a06', 1), C('a07', -0.3), 'in 2025, a net ', '729', ' Subways closed in America')])
add(C('a07', -0.25), headline_scene('Restaurant Dive', '2026', ['Subway closed at least 729', 'stores in 2025'], 0, '729', C('a07', -0.1), C('a07', 0.5)), 0.3)
add(Wd('a08', '690', -1.0), numscene(Wd('a08', '690', -0.1), [(Wd('a08', '690'), Wd('a08', '690', 0.9), 0, 690, fM0), (C('a09', 0.2), C('a09', 1.4), 690, 15, fM0)],
                              [(Wd('a08', '690', 0.25), 'Subway’s profit in 2025 (net income)'), (C('a09', 0.25), 'Subway’s profit in 2023')],
                              foot=(C('a08', 1.6), FDD + ', via Restaurant Business')), 0.3)
P_('u71', 'a10', 'a11', None, (1.03, 1.08), caps=[(S_('a10', 0), S_('a10', 1, -0.15), '', 'fewer shops', ''), (S_('a10', 1), C('a11', -0.3), '', 'far more profit', '')])
P_('p01', 'a11', E_('a12', 0.5), None, (1.02, 1.09), (0.5, 0.45))
PHOTOS.append('u08')
add(E_('a12', 0.5), title_scene('u08', [['The', 'economics', 'of'], ['owning', 'a', 'Subway']], E_('a12', 0.5), C('b01', -0.3),
                                1.02, 1.07, (0.5, 0.5), (0.5, 0.46), 0.8), 0.5)

# ================= b: the price of the door =================
P_('u03', 'b01', 'b02', 'Franklin, North Carolina')
NW('b02', '15,000', 15000, usd, 'to sign: the franchise fee', foot=(C('b02', 2.2), FDD + ' 2026, as reported'))
P_('x17', 'b03', Wd('b03', '263,000', -0.9), 'Mishicot, Wisconsin', caps=[(C('b03', 0.2), Wd('b03', '263,000', -1.0), 'then you ', 'build the shop', '')])
add(Wd('b03', '263,000', -0.9), pair_scene(Wd('b03', '263,000', -0.85), (Wd('b03', '263,000'), Wd('b03', '263,000', 0.8), 263, fK, None), (Wd('b03', '630,000'), Wd('b03', '630,000', 0.8), 630, fK, None),
                                190, line=(Wd('b03', '263,000', -0.5), 'the estimated total to open a Subway'), foot=(S_('b03', 1, 1.6), FDD + ' 2026, as reported')), 0.3)
add(C('b04', -0.25), bars_scene(C('b04', -0.2), [('a Subway, at most', 0.63, '$0.63M', C('b04', 0.2), 'cream'),
                                                ('a McDonald’s, from', 1.5, '$1.5M+', S_('b04', 1, 0.2), 'cream')],
                                head=('what it takes to open one', C('b04', 0.2))), 0.3)
P_('u65', 'b05', 'b06', None, (1.03, 1.09), caps=[(S_('b05', 1), C('b06', -0.3), 'look at what ', 'isn’t there', '')])
add(C('b06', -0.25), words_scene([('No fryer.', S_('b06', 0)), ('No grill.', S_('b06', 1)), ('No big hood over the stove.', S_('b06', 2))], 104), 0.3)
add(S_('b06', 3, -0.1), quote_scene(['No fryer. No broiler.'], 0, 'No broiler.', 'Subway’s franchise page', 'subway.com, Own a franchise',
                                    S_('b06', 3, 0.1), S_('b06', 3, 1.4), S_('b06', 3, 0.8), size=104), 0.3)
P_('p08', 'b07', S_('b07', 1, -0.2), None, (1.02, 1.08), caps=[(C('b07', 0.3), S_('b07', 1, -0.3), 'the bread arrives frozen, and is ', 'baked in the shop', '')])
P_('i12', S_('b07', 1, -0.2), 'b08', None, (1.03, 1.08), (0.5, 0.55), caps=[(S_('b07', 1, 0.1), C('b08', -0.3), 'a cold counter, a toaster oven and ', 'a line of toppings', '')])
P_('i25', 'b08', 'b09', None, (1.02, 1.08), caps=[(Wd('b08', '400'), C('b09', -0.3), 'some formats start at about ', '400 square feet', '')])
P_('u21', 'b09', 'b10', 'Inverness, Florida', (1.03, 1.09), caps=[(C('b09', 0.5), C('b10', -0.3), 'a Subway in a ', 'Masonic temple', '')])
P_('u34', 'b10', S_('b10', 1, -0.15), 'Crawfordville, Florida', xf=0.25, caps=[(S_('b10', 0), S_('b10', 1, -0.15), 'inside ', 'a Walmart', '')])
P_('u27', S_('b10', 1, -0.15), S_('b10', 2, -0.15), 'Utica, Illinois', xf=0.2, caps=[(S_('b10', 1), S_('b10', 2, -0.15), 'at ', 'a truck stop', '')])
P_('u20', S_('b10', 2, -0.15), S_('b10', 3, -0.15), 'Ebro, Florida', xf=0.2, caps=[(S_('b10', 2), S_('b10', 3, -0.15), 'next to ', 'the pumps', '')])
P_('u48', S_('b10', 3, -0.15), 'b11', 'Fort Hood, Texas', (2.45, 2.55), (0.79, 0.15), xf=0.2, caps=[(S_('b10', 3), C('b11', -0.3), 'on ', 'an army base', '')])
add(C('b11', -0.25), words_scene([('A church in Buffalo.', S_('b11', 1)), ('A high school in Detroit.', S_('b11', 2)), ('A riverboat in Germany.', S_('b11', 3))], 96,
                                 sub=(C('b11', 0.2), 'Subway locations listed by the Wall Street Journal, 2011')), 0.3)
P_('u57', 'b12', 'c01', 'Tallahassee, Florida', caps=[(S_('b12', 1), C('c01', -0.3), 'what it costs ', 'to stay', '')])

# ================= c: twelve and a half cents =================
P_('u16', 'c01', 'c02', 'Miami, Florida')
add(C('c02', -0.25), ledger_scene('What a Subway owner pays the brand', [('Royalty', '8% of sales', C('c02', 0.1)), ('Advertising fund', '4.5% of sales', C('c03', 0.2))],
                                  C('c02', -0.2), total=('Every week, off the top', '12.5%', C('c04', 0.1)), mark=('total', C('c04', 0.6)),
                                  foot=(C('c03', 1.2), FDD + '; Subway franchising FAQ')), 0.3)
add(C('c05', -0.25), quote_scene(['…allow us to deposit drafts', 'against your bank account…'], 1, 'your bank account', 'Subway franchise disclosure document',
                                 'the weekly royalties and advertising fees, as quoted by StartupNation', C('c05', 0.0), S_('c05', 1, 1.2), S_('c05', 1, 0.6), size=84), 0.3)
NW('c06a', '20 years', 20, fI, 'years: the length of the franchise agreement', dur=0.6, d=-0.35, foot=(C('c06a', 1.6), 'IFPG, from the franchise disclosure document'))
P_('u90', S_('c06', 1, -0.25), Wd('c06', '5 percent', -1.0), 'Interstate 55', (1.0, 1.06), (0.5, 0.34),
   caps=[(S_('c06', 1, 0.1), Wd('c06', '5 percent', -1.1), 'America’s 100 biggest ', 'restaurant franchises', ', 2021')])
add(Wd('c06', '5 percent', -1.0), pair_scene(Wd('c06', '5 percent', -0.9), (Wd('c06', '5 percent'), Wd('c06', '5 percent', 0.8), 5, pct0, 'typical big franchise'),
                                (C('c07', 0.1), C('c07', 0.9), 8, pct0, 'Subway'), 220, dash=False,
                                line=(S_('c06', 1, 0.2), 'royalty, as a share of sales'), foot=(S_('c06', 1, 1.0), 'Restaurant Business, 2021')), 0.3)
P_('u23', S_('c07', 2, -0.2), 'c08', 'Rockville, Maryland', caps=[(S_('c07', 2, 0.1), C('c08', -0.3), 'some Subway agreements: ', '10%', '')])
P_('u12', 'c08', 'd01', 'Salida, California', (1.02, 1.08), (0.5, 0.3), caps=[(S_('c08', 2), C('d01', -0.3), 'one of the cleverest ideas in ', 'franchising', '')])

# ================= d: one footlong =================
P_('p02', 'd01', 'd02', None, (1.02, 1.08))
T_SEG = [Wd('d03', 'first inch'), S_('d04', 1), Wd('d07', '27 cents'), C('d08', 0.2), S_('d08', 1, 0.2), S_('d09', 1)]
add(C('d02', -0.25), footlong_scene(C('d02', -0.1), foot_segs(T_SEG), head=('one dollar of sales as a footlong: every inch is about 8¢', S_('d02', 2)),
                                    foot=(S_('d04', 3), 'food, wages, rent and other costs: our assumptions')), 0.3)
add(S_('d06', 1, -0.3), hour_scene(S_('d06', 1, -0.2), S_('d06', 2, -0.3), [S_('d06', 1, 0.35 * i) for i in range(8)],
                                line=(Wd('d06', '8 sandwiches', 0.8), 'Subway’s own target: about 8 sandwiches an hour'),
                                foot=(C('d06', 3.0), 'Restaurant Business, 2020')), 0.3)
add(C('d07', -0.25), footlong_scene(C('d07', -0.2), foot_segs([C('d07', -0.2), C('d07', -0.2)] + T_SEG[2:]), head=('one dollar of sales as a footlong: every inch is about 8¢', C('d07', -0.2)),
                                    foot=(C('d07', -0.2), 'food, wages, rent and other costs: our assumptions')), 0.3)
add(C('d10', -0.25), ledger_scene('One average Subway, a year (our example)', [('Sales', '$500,000', C('d10', 0.2)), ('To Subway: 12.5%', '$62,500', Wd('d10', '62,500', -0.3)),
                                                                                 ('Food, wages, rent and the rest', '$387,500', E_('d10', 0.1))],
                                  C('d10', -0.2), total=('Left for the owner, before the loan', '$50,000', C('d11', 0.1)), mark=('total', C('d11', 0.8)),
                                  foot=(C('d11', 1.5), 'our example: the costs are our assumptions')), 0.3)
add(C('d12', -0.25), footlong_scene(C('d12', -0.2), foot_segs([C('d12', -0.2)] * 6), head=('one dollar of sales as a footlong', C('d12', -0.2)),
                                    caps=[(C('d12', 0.2), S_('d12', 1, -0.15), 'an inch and a half for ', 'the brand', ''),
                                          (S_('d12', 1), C('q01', -0.3), 'about an inch for ', 'the owner', '')]), 0.3)

# ================= q: the food =================
P_('p05', 'q01', 'q02', None, (1.03, 1.09))
add(C('q02', -0.25), coop_scene(C('q02', -0.2), C('q02', 0.1), Wd('q02', 'purchasing cooperative'), C('q03', 0.1),
                                caps=[(S_('q03', 2), C('q04', -0.3), 'at one point: more than ', '$5 billion', ' a year')],
                                foot=(C('q02', 2.6), 'Independent Purchasing Cooperative, set up in 1996')), 0.3)
P_('u30', 'q04', 'q05', 'Groveton, Virginia', caps=[(C('q04', 0.3), C('q05', -0.3), 'every owner pays ', 'the same price', '')])
P_('u81', 'q05', 'q06', 'Honolulu, Hawaii')
P_('u67', 'q06', 'e01', None, caps=[(S_('q06', 1), C('e01', -0.3), 'money in the supply chain ', 'for the company too', '')])

# ================= e: Bridgeport, 1965 =================
P_('x02', 'e01', 'e02', 'Bridgeport, Connecticut', (1.04, 1.1))
add(C('e02', -0.25), name_scene('Fred DeLuca', '17 years old, in 1965', C('e02', 0.0), Wd('e02', 'asked', 0.0)), 0.3)
add(S_('e02', 1, -0.2), name_scene('Dr Peter Buck', 'a family friend, and a nuclear physicist', S_('e02', 1, 0.0), S_('e02', 1, 0.8)), 0.3)
NW('e03', '1,000', 1000, usd, 'from Peter Buck, to open a sandwich shop')
P_('x03', 'e04', 'e05', 'Bridgeport, Connecticut', caps=[(S_('e04', 1), C('e05', -0.3), 'the first shop: ', 'Pete’s Super Submarines', '')])
NW('e05', '312', 312, fI, 'sandwiches sold on the first day', more=[(Wd('e05', '49', 0.2), 'at 49 to 69 cents each')], foot=(C('e05', 2.6), 'Subway history'))
add(S_('e06', 1, -0.3), words_scene([('Pete’s Submarines', S_('e06', 1, 0.6)), ('Pizza Marines', Wd('e06', 'Pizza'), True)], 120,
                                 sub=(S_('e06', 1, 0.0), 'how the name sounded on local radio')), 0.3)
add(C('e07', -0.25), date_scene('1968', C('e07', 0.1), 'the shops become Subway', Wd('e07', 'Subway')), 0.3)
add(C('e08', -0.25), name_scene('Doctor’s Associates', 'after Dr Buck, and the doctor DeLuca hoped to become', C('e08', 0.1), S_('e08', 1), 130), 0.3)
NW('e09', '16 shops', 16, fI, 'Subway shops in Connecticut by 1974', foot=(C('e09', 2.0), 'Subway history'))
P_('x05', 'e10', 'e11', 'Wallingford, Connecticut', (1.03, 1.09), caps=[(S_('e10', 1), C('e11', -0.3), '1974: the first ', 'franchised', ' Subway')])
add(C('e11', -0.25), date_scene('1984', C('e11', 0.1), 'the first Subway outside America: Bahrain', S_('e11', 1, -0.2)), 0.3)

# ================= f: the agents =================
P_('u18', 'f01', 'f02', 'Newport, Vermont')
P_('u75', 'f02', 'f03', 'Foggy Bottom, Washington', caps=[(C('f02', 0.4), C('f02a', -0.2), 'his best owners became ', 'development agents', ''),
                                                       (S_('f02a', 0), S_('f02a', 1, -0.15), 'the fee to join: ', 'low', ''),
                                                       (S_('f02a', 1), C('f03', -0.3), 'the royalty: ', 'high', '')])
add(C('f03', -0.25), territory_scene(C('f03', -0.2), S_('f04', 1, 0.3), [], C('f05', 0),
                                     caps=[(C('f03', 0.1), C('f04', -0.2), 'agents sold, inspected and ', 'trained', ''),
                                           (C('f04', 0.1), C('f05', -0.3), 'paid out of ', 'the royalty', '')],
                                     foot=(S_('f04', 1, 1.2), 'Restaurant Business; franchising.com')), 0.3)
P_('u07', 'f05', 'f06', 'Cedar Rapids, Iowa', caps=[(S_('f05', 1), C('f06', -0.3), 'local salespeople, ', 'on commission', '')])
t_sh = [S_('f06', 1, 0.3 + 0.45 * i) for i in range(7)] + [S_('f07', 1, 0.6)]
add(C('f06', -0.25), territory_scene(C('f06', -0.2), C('f06', -0.2), t_sh, S_('f07', 1, 1.0),
                                     caps=[(S_('f07', 1, 0.6), C('f08', -0.3), 'even one ', 'down the road', ' from another Subway')],
                                     foot=(C('f06', 0.5), 'Restaurant Business; franchising.com')), 0.3)
P_('u05', 'f08', 'f09', 'Cross City, Florida', caps=[(S_('f08', 1), C('f09', -0.3), '2002: more restaurants in America than ', 'McDonald’s', '')])
add(C('f09', -0.25), pair_scene(C('f09', -0.2), (Wd('f09', '33,749'), Wd('f09', '33,749', 0.9), 33749, fI, 'Subway'),
                                (S_('f09', 1, 0.3), S_('f09', 1, 1.2), 32737, fI, 'McDonald’s'), 170, dash=False,
                                line=(C('f09', 0.3), 'restaurants worldwide, end of 2010'), foot=(S_('f09', 1, 1.4), 'CNN Money, March 2011')), 0.3)
add(C('f10', -0.25), headline_scene('CNN Money', 'March 7, 2011', ['Subway beats McDonald’s to become', 'top restaurant chain'], 1, 'top restaurant chain', C('f10', -0.1), C('f10', 0.5)), 0.3)
add(C('f11', -0.25), grid_scene(C('f11', -0.1), 271, [(S_('f11', 1, 0.2), 'lit', 271)], cols=28, size=38, gapx=10,
                                head=('Subway in America at its peak, 2015: about 27,100 restaurants', S_('f11', 1)), legend='each square: 100 restaurants',
                                caps=[(S_('f11', 2), C('g01', -0.3), 'worldwide: nearly ', '45,000', ' in 2016')], foot=(S_('f11', 1, 1.5), 'Restaurant Business; Entrepreneur')), 0.3)

# ================= g: the 5 dollar footlong =================
P_('u32', 'g01', 'g02', 'Little Havana, Miami')
P_('x07', 'g02', 'g03', 'Jackson Memorial Hospital, Miami', (1.02, 1.08), caps=[(C('g02', 0.3), C('g03', -0.3), 'Stuart Frankel: ', 'two Subways', ' at the hospital')])
add(C('g03', -0.25), date_scene('2004', C('g03', 0.0), 'his weekend sales sagged', C('g03', 0.4)), 0.3)
add(S_('g04', 1, -0.25), words_scene([('Saturdays and Sundays:', S_('g04', 1, 0.0)), ('every footlong, $5', Wd('g04', '5 dollars'), True)], 110,
                                 sub=(S_('g04', 2), 'about a dollar less than usual')), 0.3)
add(S_('g05', 2, -0.45), quote_scene(['I like round numbers.'], 0, 'round numbers', 'Stuart Frankel, Subway franchisee', 'to Bloomberg Businessweek, 2009',
                                    S_('g05', 2, -0.1), S_('g05', 2, 0.25), S_('g05', 2, 0.4), size=110), 0.3)
add(C('g06', -0.25), headline_scene('NBC News', '2009', ['$5 footlongs turbocharge Subway'], 0, 'turbocharge', C('g06', -0.1), S_('g06', 1)), 0.3)
add(S_('g07', 1, -0.2), date_scene('March 22, 2008', S_('g07', 1, 0.3), 'the $5 footlong goes national', S_('g07', 1, 1.4), size=230), 0.3)
P_('u62', 'g08', 'g09', 'Durham, North Carolina, November 2008', (1.03, 1.08))
NW('g09', '17 percent', 17, pct0, 'Subway’s sales growth in 2008', foot=(C('g09', 1.8), 'CBS News'))
NW('g10', '3.8 billion', 3.8, fB1, 'from the $5 footlong alone, year to August 2009', more=[(S_('g10', 1, 0.2), 'on its own: a top 10 fast food brand')],
   foot=(C('g10', 2.6), 'NPD Group, via NBC News'))

# ================= h: who pays for a deal =================
P_('p07', 'h01', 'h02', None, (1.02, 1.08))
P_('u29', 'h02', 'h03', 'Valdosta, Georgia', caps=[(C('h02', 0.2), S_('h02', 1, -0.15), 'bread, meat, wages: ', 'rising', ''), (S_('h02', 1), C('h03', -0.3), 'the price: ', '$5', '')])
add(C('h03', -0.25), headline_scene('The Mercury News', 'December 30, 2017', ['$5 Footlong could bankrupt', 'businesses'], 0, 'could bankrupt', C('h03', -0.1), S_('h03', 1)), 0.3)
add(S_('h03', 2, -0.2), numscene(Wd('h03', '900', -0.1), [(Wd('h03', '900'), Wd('h03', '900', 0.9), 0, 900, fI)],
                                 [(Wd('h03', '900', 0.25), 'owners in 39 states signed a petition against it')], foot=(S_('h03', 2, 1.6), 'Atlanta Journal-Constitution, from the Washington Post')), 0.3)
add(C('h04', -0.25), numscene(Wd('h04', '2 dollars', -0.1), [(Wd('h04', '2 dollars'), Wd('h04', '2 dollars', 0.7), 0, 2, lambda v: f'${v:.0f}'),
                                                               (S_('h04', 1, 0.2), S_('h04', 1, 0.8), 2, 4, lambda v: f'${v:.0f}+' if v > 3.99 else f'${v:.0f}')],
                              [(C('h04', 0.3), 'the ingredients in one footlong'), (S_('h04', 1, 0.3), 'the whole sandwich, says owner Keith Miller')], foot=(C('h04', 2.4), 'the Washington Post, 2017')), 0.3)
P_('u45', 'h04a', 'h05', None, (1.03, 1.08), caps=[(C('h04a', 0.4), C('h05', -0.3), 'from 2018: the $5 footlong is ', 'optional', '')])
HD = 'a $5 turkey footlong in Minneapolis, 2020'
add(C('h05', -0.25), footlong_scene(C('h05', -0.1), [(1.82, 'food', '$1.82', S_('h06', 1), 'dim'), (1.99, 'wages', '$1.99', S_('h06', 2), 'dim'),
                                                    (0.62, 'Subway', '62¢', S_('h06', 3), 'acc'), (0.50, 'rent', '50¢', C('h07', 0.1), 'dim'),
                                                    (0.07, 'left', '7¢', S_('h07', 1), 'you')],
                                    units=5.0, unit_fmt=lambda u: f'${u:g}', unit_word='dollars', head=(HD, C('h05', 0.4)),
                                    caps=[(S_('h07', 2), C('h08', -0.3), 'before ', 'card fees', '')], foot=(C('h05', 1.4), 'Keith Miller’s numbers, Restaurant Business, 2020')), 0.3)
add(C('h08', -0.25), footlong_scene(C('h08', -0.1), [(2.84, 'food', '$2.84', S_('h08', 1, 0.2), 'dim'), (1.99, 'wages', '$1.99', S_('h08', 1, 1.0), 'dim'),
                                                    (0.62, 'Subway', '62¢', S_('h08', 1, 1.6), 'loss')],
                                    units=5.0, unit_fmt=lambda u: f'${u:g}', unit_word='dollars', head=('a $5 roast beef footlong', C('h08', 0.2)),
                                    total=(S_('h08', 2), 'before rent:', '45¢ lost on every one'), foot=(C('h08', 1.0), 'Keith Miller’s numbers, Restaurant Business, 2020')), 0.3)
P_('u85', 'h09', 'h11', 'Pittsfield Township, Michigan', caps=[(S_('h09', 1), C('h10', -0.3), 'a share of ', 'sales', ', not profit'),
                                                             (C('h10', 0.3), C('h11', -0.3), 'a losing sandwich still pays ', '8%', '')])
P_('u73', 'h11', 'h12', 'Bethesda, Maryland, 2021', caps=[(S_('h11', 1), C('h12', -0.3), '2020: ', '2 for $10', ', pulled')])
add(C('h12', -0.25), quote_scene(['If your franchise agreement allows,', 'DO NOT PARTICIPATE'], 1, 'DO NOT PARTICIPATE', 'Bill Mathis, chairman of the franchisees’ association',
                                 'on the $6.99 footlong, 2024, as reported by RetailWire', C('h12', 0.2), S_('h12', 1, 0.8), S_('h12', 1, 0.3), size=82), 0.3)
add(C('h13', -0.25), hour_scene(C('h13', -0.1), C('h13', 0.0), [S_('h13', 1, 0.2 + 0.35 * i) for i in range(4)], n=4, title='the Sub Club, late 2025', acc_last=True,
                                caps=[(S_('h13', 1), C('h14', -0.3), 'buy three footlongs, ', 'the next is free', ''),
                                      (S_('h14', 1), C('h15', -0.3), 'from February 2026: ', '$2 off', ' for every 400 points')],
                                foot=(S_('h13', 1, 1.6), 'Restaurant Dive; Restaurant Business')), 0.3)
P_('u38', 'h15', 'i01', 'Ripon, California', caps=[(S_('h15', 0), S_('h15', 1, -0.15), 'the company ', 'sets the deal', ''), (S_('h15', 1), C('i01', -0.3), 'the shop ', 'pays for it', '')])

# ================= i: the shrink =================
P_('u02', 'i01', 'i02', 'Glenville, New York', (1.03, 1.1), (0.6, 0.4))
P_('u13', 'i02', 'i03', 'Sand Hill, Georgia', caps=[(C('i02', 0.3), C('i03', -0.3), 'crowded markets, ', 'low sales', ' in each shop')])
add(C('i03', -0.25), bars_scene(C('i03', -0.2), [('2012', 481, '$481K', C('i03', 0.2), 'cream'), ('2024', 490, '$490K', C('i04', 0.2), 'cream'),
                                                ('2012, kept up with inflation', 668, '$668K', S_('i05', 1, 0.6), 'ghost')],
                                head=('the average Subway’s sales in a year', C('i03', 0.1)), foot=(S_('i05', 1, 1.6), 'Technomic estimates, via Restaurant Business')), 0.3)
P_('u36', 'i06', 'i07', 'Miami, Florida, July 2023')
add(C('i07', -0.25), grid_scene(C('i07', -0.1), 271, [(C('i07', 0.2), 'lit', 271), (S_('i07', 1, 0.2), 'close', 83)], cols=28, size=38, gapx=10,
                                head=('Subway in America: 2015 to 2025', C('i07', 0.1)), legend='each square: 100 restaurants',
                                caps=[(C('i08', 0.1), S_('i08', 1, -0.15), 'more than ', '8,000', ' fewer'),
                                      (S_('i08', 1), C('i09', -0.3), 'every year, owners close about ', '4%', ' of the chain')],
                                foot=(S_('i07', 1, 1.2), 'Restaurant Business; Restaurant Dive; ' + FDD)), 0.3)
NW('i09', '499', 499, fI, 'new Subways opened in America in 2025', more=[(S_('i09', 1, 0.2), 'more than half: shops that had closed before')], foot=(C('i09', 2.4), 'FOX Business, from the 2026 disclosure document'))
NW('i10', '800', 800, fI, 'temporarily closed at the end of 2025', foot=(C('i10', 1.6), 'FOX Business'))
add(C('i10a', -0.25), pair_scene(C('i10a', -0.2), (C('i10a', 0.2), C('i10a', 1.0), 18773, fI, 'Subway, end of 2025'),
                                 (Wd('i10a', 'just under'), Wd('i10a', 'just under', 0.8), 17000, lambda v: f'<{int(round(v)):,}', 'Starbucks, end of 2024'), 170, dash=False,
                                 line=(C('i10a', 0.4), 'restaurants in America'), foot=(C('i10a', 2.4), 'Restaurant Business, 2025')), 0.3)
P_('u09', 'i11', 'j01', 'Fort Valley, Georgia', caps=[(S_('i11', 0, 0.8), S_('i11', 1, -0.1), 'Subway’s word: ', 'rightsizing', ''), (S_('i11', 1), C('j01', -0.3), 'fewer shops, ', 'in better places', '')])

# ================= j: the remodel =================
P_('u35', 'j01', 'j02', None, (1.03, 1.08))
add(C('j02', -0.25), remodel_scene(C('j02', -0.1), Wd('j02', 'new look'), price=(C('j03', 0.2), 'a full remodel, 2018: $90,000 to $100,000'),
                                   caps=[(S_('j02', 1), C('j03', -0.3), 'brighter colours, ', 'digital menu boards', ', kiosks in some shops'),
                                         (S_('j03', 1), C('j04', -0.3), 'a lighter version: about ', '$40,000', '')],
                                   foot=(C('j03', 1.4), 'Nation’s Restaurant News, 2018')), 0.3)
add(C('j04', -0.25), name_scene('Keith Miller', 'Subway franchisee, 2017', C('j04', 0.4), C('j04', 1.2)), 0.3)
add(C('j05', -0.25), quote_scene(['…pay for a $100,000 remodel', 'when they make $30,000 in EBITDA?'], 1, '$30,000 in EBITDA', 'Keith Miller, Subway franchisee',
                                 'Nation’s Restaurant News, July 2017', C('j05', -0.1), Wd('j05', '30,000', 0.0), C('j05', 1.2), size=78), 0.3)
add(C('j05a', -0.25), remodel_scene(C('j05a', -0.2), C('j05a', -0.2), bars=(C('j05a', 0.3), [('the remodel', '$100,000', 100), ('a year’s EBITDA', '$30,000', 30)]),
                                    foot=(C('j05a', 1.4), 'Keith Miller’s figures, 2017')), 0.3)
add(C('j06', -0.25), grid_scene(C('j06', -0.1), 200, [(C('j06', 0.0), 'lit', 200), (S_('j06', 1, 0.2), 'mark', 100)], cols=25, size=40, gapx=10,
                                head=('about 20,000 American Subways, 2023', C('j06', 0.0)), legend='each square: 100 restaurants · in green: remodeled',
                                caps=[(C('j06', 0.6), S_('j06', 1, -0.15), 'the chief executive: remodel, or ', 'leave', '')], foot=(S_('j06', 1, 1.4), 'Restaurant Business')), 0.3)
P_('u59', 'j07', 'j08', 'Miami, Florida, 2026', caps=[(C('j07', 0.3), C('j08', -0.3), 'the second version: ', 'Fresh Forward 2.0', '')])
add(C('j08', -0.25), headline_scene('Restaurant Business', '2025', ['Subway franchisees push back', 'on remodels'], 0, 'push back', C('j08', -0.1), C('j08', 0.8)), 0.3)
NW('j09', '100,000', 100000, lambda v: f'${int(round(v)):,}+', 'a shop, with no guaranteed return, says the association', foot=(C('j09', 2.2), 'North American Association of Subway Franchisees'))
P_('u56', 'j10', 'j11', 'North Abington, Massachusetts', caps=[(C('j10', 0.4), C('j11', -0.3), 'the deadline: from ', 'seven years to ten', '')])
P_('u50', 'j11', 'k01', 'Springville, Utah', caps=[(S_('j11', 1), S_('j11', 2, -0.15), 'the brand ', 'decides', ''), (S_('j11', 2), C('k01', -0.3), 'the owner ', 'pays', '')])

# ================= k: the bread and the inch =================
P_('p03', 'k01', 'k02', None, (1.02, 1.08))
add(C('k02', -0.25), footlong_scene(C('k02', -0.1), [], bun_units=11.0, head=('a footlong, Australia, 2013', C('k02', 0.3)),
                                    gap=(S_('k02', 1, 0.3), 11.0, 12.0, '1 inch short')), 0.3)
P_('u69', 'k03', 'k04', 'Fairfax County, Virginia', caps=[(S_('k03', 1), C('k04', -0.3), 'every footlong measured: ', '12 inches', '')])
P_('p14', 'k04', 'k05', None, (1.02, 1.07), caps=[(C('k04', 0.3), C('k05', -0.3), 'the appeals court: the settlement is ', 'thrown out', '')])
P_('x08', 'k05', 'k06', 'The Four Courts, Dublin', caps=[(C('k05', 0.4), C('k06', -0.3), 'Ireland’s Supreme Court, ', '2020', '')])
P_('x10', 'k06', 'k07', 'The Four Courts, Dublin', caps=[(S_('k06', 1), C('k07', -0.3), 'bread is a staple food: ', 'taxed at zero', '')])
add(C('k07', -0.25), sugar_scene(C('k07', -0.2), C('k07', 0.1), Wd('k07', '2 percent'), C('k08', 0.0), foot=(C('k08', 2.0), 'Supreme Court of Ireland, 29 September 2020')), 0.3)
add(C('k09', -0.25), headline_scene('NPR', 'October 1, 2020', ['For Subway, A Ruling Not So Sweet.', 'Irish Court Says Its Bread Isn’t Bread'], 1, 'Isn’t Bread', C('k09', -0.1), C('k09', 1.2), size=70), 0.3)

# ================= l: the sale =================
add(C('l01', -0.25), name_scene('Fred DeLuca', '1947 to 2015', C('l01', 0.1), S_('l01', 1)), 0.3)
add(C('l02', -0.25), name_scene('Peter Buck', '1930 to 2021', C('l02', 0.1), C('l02', 0.6)), 0.3)
P_('u22', S_('l02', 1, -0.2), 'l04', 'Milford, Connecticut', caps=[(S_('l02', 1), C('l03', -0.3), 'until 2015, the two of them owned ', 'the whole company', ''),
                                                               (C('l03', 0.2), C('l04', -0.3), '2023: Subway is ', 'for sale', '')])
add(C('l04', -0.25), name_scene('Roark Capital', 'private equity, Atlanta', C('l04', 0.4), Wd('l04', 'private equity')), 0.3)
P_('x13', S_('l04', 1, -0.25), Wd('l04', 'Jimmy', -0.15), 'Birmingham, Alabama', (1.25, 1.32), (0.5, 0.42), xf=0.25,
   caps=[(S_('l04', 1, 0.1), Wd('l04', 'Jimmy', -0.15), 'Roark already backed ', 'Arby’s', '')])
P_('x15', Wd('l04', 'Jimmy', -0.15), Wd('l04', 'Dunkin', -0.1), 'Tallahassee, Florida', xf=0.25, caps=[(Wd('l04', 'Jimmy', -0.1), Wd('l04', 'Dunkin', -0.1), '', 'Jimmy John’s', '')])
P_('u58', Wd('l04', 'Dunkin', -0.1), 'l04a', 'Denton, Maryland', xf=0.25, caps=[(Wd('l04', 'Dunkin'), C('l04a', -0.3), '', 'Dunkin’', ' and Sonic')])
P_('x11', 'l04a', 'l05', 'Federal Trade Commission, Washington', caps=[(C('l04a', 0.3), S_('l04a', 1, -0.15), 'a rival bid: more than ', '$9 billion', ''),
                                                                      (S_('l04a', 1), C('l05', -0.3), 'the FTC spent ', 'months', ' on the deal')])
add(C('l05', -0.25), headline_scene('Nation’s Restaurant News', 'April 30, 2024', ['Roark Capital completes', 'its purchase of Subway'], 0, 'completes', C('l05', -0.1), C('l05', 0.8)), 0.3)
NW('l05', '9.6 billion', 9.6, fB1, 'the reported price, part of it paid later', foot=(S_('l05', 1, 2.0), 'the Wall Street Journal, via Food Business News; Restaurant Business'), d=-0.1)
P_('u84', 'l06', 'l07', 'Miles City, Montana', caps=[(C('l06', 0.3), C('l07', -0.3), 'the first new owner since ', '1965', '')])
add(C('l07', -0.25), ledger_scene('How the purchase was paid for', [('Price, as reported', '$9.6 billion', C('l07', 0.3)),
                                                                   ('Borrowed against Subway’s future fees', 'bonds', S_('l07', 1, 0.2)),
                                                                   ('Paid back out of', 'franchisees’ fees', S_('l07', 2, 0.2))],
                                  C('l07', -0.2), total=('Debt at the end of 2025', '$5.7 billion', C('l08', 0.1)), mark=('total', Wd('l08', '5.7', 0.2)),
                                  foot=(C('l08', 1.2), 'Restaurant Business, from ' + FDD + ' 2026')), 0.3)
add(C('l09', -0.25), footlong_scene(C('l09', -0.2), [(1.5, 'Subway', '12.5¢', C('l09', -0.2), 'acc')], head=('one dollar of sales as a footlong', C('l09', -0.2)),
                                    caps=[(S_('l09', 1, 0.6), C('m01', -0.3), 'part of every royalty: ', 'paying the loans', '')]), 0.3)

# ================= m: the company's side =================
P_('u64', 'm01', 'm02', None, (1.03, 1.08))
add(C('m02', -0.25), pair_scene(C('m02', -0.2), (S_('m02', 1, 0.0), S_('m02', 1, 0.8), 972, fM0, '2023'), (Wd('m02', '925'), Wd('m02', '925', 0.8), 925, fM0, '2025'), 190, dash=False,
                                line=(C('m02', 0.4), 'Subway’s revenue'), foot=(C('m03', 0.2), 'royalties: down about 10% in two years · Restaurant Business')), 0.3)
add(C('m04', -0.25), pair_scene(C('m04', -0.2), (Wd('m04', '15 million'), Wd('m04', '15 million', 0.6), 15, fM0, '2023'), (Wd('m04', '690'), Wd('m04', '690', 0.9), 690, fM0, '2025'), 190, dash=False,
                                line=(C('m04', 0.3), 'Subway’s profit'), foot=(C('m05', 0.3), 'part of the answer: lower costs · Restaurant Dive')), 0.3)
add(C('m06', -0.25), headline_scene('Restaurant Business', '2023', ['Subway is shifting away from', 'a model that fueled its growth'], 0, 'shifting away', C('m06', -0.1), S_('m06', 1)), 0.3)
add(C('m07', -0.25), territory_scene(C('m07', -0.2), C('m07', -0.2), [C('m07', -0.2)] * 8, C('m07', -0.2),
                                     caps=[(C('m07', 0.2), C('m08', -0.3), 'a third of a royalty Subway ', 'no longer shares', '')]), 0.3)
add(C('m08', -0.25), coop_scene(C('m08', -0.2), C('m08', -0.2), C('m08', -0.2), C('m08', -0.2), t_reb=S_('m08', 1, 0.2),
                                foot=(S_('m08', 1, 1.8), 'rebates: Restaurant Business, from ' + FDD)), 0.3)
add(C('m09', -0.25), pair_scene(C('m09', -0.2), (C('m09', 0.2), C('m09', 1.0), 44.7, fM1, '2021'), (S_('m09', 1, 0.2), S_('m09', 1, 1.1), 136.5, fM1, '2025'), 160, dash=False,
                                line=(C('m09', 0.3), 'rebates from suppliers'), foot=(S_('m09', 2, 0.2), 'nearly 15% of all of Subway’s revenue · Restaurant Business')), 0.3)
P_('u86', 'm10', 'n01', 'Bethesda, Maryland', (1.03, 1.08), caps=[(S_('m10', 0), S_('m10', 1, -0.1), '', 'fewer shops', ''), (S_('m10', 1), S_('m10', 2, -0.1), '', 'less royalty', ''),
                                                  (S_('m10', 2), C('n01', -0.3), '', 'far more profit', '')])

# ================= n: the rest of the world =================
P_('i08', 'n01', 'n02', 'Hong Kong')
add(C('n02', -0.25), headline_scene('Nation’s Restaurant News', 'June 6, 2023', ['Subway signs master franchise', 'agreement for mainland China'], 0, 'master franchise', C('n02', -0.1), C('n02', 1.2)), 0.3)
P_('p09', S_('n02', 1, -0.2), 'n03', 'China', (1.02, 1.08), (0.5, 0.45), caps=[(S_('n02', 1), C('n03', -0.3), 'nearly ', '4,000 Subways', ' in mainland China, over 20 years')])
add(C('n03', -0.25), grid_scene(C('n03', -0.1), 45, [(C('n03', 0.2), 'lit', 5), (C('n03', 0.9), 'plan', 40)], cols=15, size=64, gapx=16,
                                head=('Subway in mainland China, 2023', C('n03', 0.0)), legend='each square: 100 restaurants · outlined: the plan',
                                caps=[(C('n03', 0.4), C('n04', -0.3), 'about ', '500', ' then; nearly 4,000 more planned'), (C('n04', 0.0), S_('n04', 1, -0.3), 'it’s called a ', 'master franchise', '')],
                                foot=(C('n03', 2.0), 'Quartz; Nation’s Restaurant News')), 0.3)
P_('i05', S_('n04', 1, -0.25), 'n05', 'Shenzhen', caps=[(S_('n04', 1), S_('n04', 2, -0.1), 'the partner pays, finds the money, ', 'builds', ''), (S_('n04', 2), C('n05', -0.3), 'Subway ', 'collects', '')])
NW('n05', '9,000', 9000, lambda v: f'{int(round(v)):,}+', 'future restaurants promised in 13 deals', foot=(C('n05', 2.4), 'Subway, June 2023'), d=-0.2)
add(C('n05a', -0.25), pair_scene(C('n05a', -0.2), (Wd('n05a', '3,500'), Wd('n05a', '3,500', 0.8), 3500, fI, 'then'), (Wd('n05a', '6,000'), Wd('n05a', '6,000', 0.8), 6000, lambda v: f'{int(round(v)):,}+', 'the plan'), 190,
                                 line=(C('n05a', 0.3), 'Subways in Asia and the Pacific, five-year plan'), foot=(C('n05a', 2.4), 'Nation’s Restaurant News, 2023')), 0.3)
P_('i02', 'n06', 'n07', 'mainland China', (1.02, 1.08), caps=[(C('n06', 0.3), C('n07', -0.3), 'the ', '1,000th', ' Subway in mainland China, 2025')])
n7 = [C('n07', -0.25), Wd('n07', '37,000', -0.2), Wd('n07', 'more than 100', -0.3), E_('n07', 0.2), C('o01', -0.3)]
P_('i10', n7[0], n7[1], 'Bogotá', xf=0.25, caps=[(n7[0] + 0.3, n7[1] - 0.1, 'about ', '37,000', ' Subways')])
P_('i07', n7[1], n7[2], 'Akita, Japan', xf=0.25)
P_('i15', n7[2], n7[3], 'Porto, Portugal', xf=0.25, caps=[(n7[2] + 0.2, n7[3], 'in more than ', '100 countries', '')])
P_('i18', n7[3], n7[4], 'Leeds, England', xf=0.25)

# ================= o: the fair side =================
P_('u15', 'o01', 'o02', None, (1.03, 1.08))
P_('u43', 'o02', 'o03', 'Miami, Florida', (1.04, 1.1), (0.5, 0.45), caps=[(C('o02', 0.4), S_('o02', 1, -0.1), 'a meat slicer in ', 'all 20,000', ' American shops'),
                                                                     (S_('o02', 1), C('o03', -0.3), 'about one every ', 'five minutes', ', for nine months')])
t6, t80 = Wd('o03', '6,000'), Wd('o03', '80 million')
add(C('o03', -0.25), numscene(t6 - 0.6, [(t6 - 0.5, t6 + 0.3, 0, 6000, usd), (t80 - 0.1, t80 + 0.8, 0, 80, lambda v: f'${v:.0f}M+')],
                              [(t6 - 0.2, 'each slicer'), (t80 + 0.25, 'spent on slicers, given to the owners free')], 300,
                              foot=(C('o03', 2.4), 'Subway, July 2023; CNN')), 0.3)
P_('u54', 'o04', 'o05', 'Miami, Florida', (1.04, 1.1), (0.5, 0.5), caps=[(C('o04', 0.3), Wd('o04', 'Subway says', -0.2), 'some owners: ', 'more work', ''),
                                                                    (Wd('o04', 'Subway says'), C('o05', -0.3), 'Subway: ', 'better sandwiches', '')])
t15 = Wd('o05', '15 items')
add(C('o05', -0.25), numscene(C('o05', 0.1), [(C('o05', 0.2), C('o05', 1.1), 0, 490, fK), (t15 - 0.1, t15 + 0.5, 0, 15, fI)],
                              [(C('o05', 0.45), 'the average Subway’s sales in 2024: a record'), (t15 + 0.15, 'items under $5 on the 2026 value menu')], 300,
                              foot=(C('o05', 3.0), 'Technomic; The Independent; Restaurant Business')), 0.3)
P_('u47', 'o06', 'o07', 'Cle Elum, Washington', caps=[(C('o06', 0.5), C('o07', -0.3), 'one of the ', 'cheapest ways in', '')])
P_('u24', 'o07', 'o08', 'Barksdale Air Force Base, Louisiana', caps=[(S_('o07', 2), C('o08', -0.3), 'Subway wants owners of ', 'several shops', '')])
P_('u49', 'o08', 'o09', 'Mayo, Florida')
P_('u63', 'o09', 'v01', 'Tallahassee, Florida', caps=[(S_('o09', 1), C('v01', -0.3), 'how much of each dollar ', 'you keep', '')])

# ================= v: the verdict =================
P_('u25', 'v01', 'v02', 'Lowndes County, Georgia')
add(C('v02', -0.25), pair_scene(C('v02', -0.2), (C('v02', 0.3), C('v02', 1.0), 263, fK, None), (Wd('v02', '630,000'), Wd('v02', '630,000', 0.8), 630, fK, None), 190,
                                line=(C('v02', 0.4), 'to open a Subway'), foot=(S_('v02', 1, 0.1), '$15,000 of it for the name')), 0.3)
TV = [C('v04', 0.1), C('v05', 0.3), S_('v05', 1, 0.1), S_('v05', 2, 0.1), S_('v05', 3, 0.1), C('v06', 0.3)]
add(C('v03', -0.25), footlong_scene(C('v03', -0.1), foot_segs(TV), head=('one dollar of sales as a footlong', C('v03', 0.0)),
                                    caps=[(C('v03', 0.2), C('v04', -0.3), 'the customer pays ', 'first', ''),
                                          (C('v04', 0.3), C('v05', -0.3), 'Subway: ', '12.5¢', ', every week'),
                                          (C('v06', 0.4), C('v07', -0.3), 'the owner keeps about ', 'an inch', '')],
                                    foot=(C('v05', 0.3), 'costs: our assumptions')), 0.3)
P_('x01', 'v07', 'v08', 'Bridgeport, Connecticut', caps=[(C('v07', 0.4), C('v08', -0.3), '1965: ', '312 sandwiches', ' on the first day')])
PHOTOS.append('u42')
add(C('v08', -0.3), final_scene('u42', TITLE, C('v08', -0.3), E_('v09', 0.8)), 0.5)

if __name__ == '__main__':
    if sys.argv[1] == 'photos':
        print(len(PHOTOS), 'photos'); print(' '.join(PHOTOS))
        sys.exit()
    Hs.cli('sub')

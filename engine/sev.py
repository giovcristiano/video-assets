"""The Economics of Owning a 7-Eleven (NomicsTube, film 3): scene list on the house library.
usage: sev.py list | stills <t,t,...> <tag> [cols] | mid [a b] | render <a> <b> <out.mp4>"""
import sys
sys.path.insert(0, '/home/claude/eco/engine')
import house as Hs
from house import *
Hs.setup('/home/claude/eco/sev/vo/marks.json', accent='#00875A', accent_text='#3ACB92', on_accent='#F4EFE6', photo_prefix='s_')
from sev_draw import *

DUR = Hs.DUR
TITLE = 'The economics of owning a 7-Eleven'
usd = lambda v: f'${int(round(v)):,}'
usd1k = lambda v: f'${int(round(v / 1000) * 1000):,}'
fM2 = lambda v: f'${v:.2f}M'
fB1 = lambda v: f'${v:.1f}B'
pct0 = lambda v: f'{v:.0f}%'
pct1 = lambda v: f'{v:.1f}%'
fI = lambda v: f'{int(round(v)):,}'
const = lambda s: (lambda v: s)
FDD = 'Franchise disclosure document, 2026'


def with_caps(fn, caps, y=1036):
    def g(c, t):
        fn(c, t)
        for cp in caps:
            cap(c, t, *cp, y=y)
    g.__name__ = getattr(fn, '__name__', '?') + '+caps'
    return g


def P_(name, k0, k1, place=None, z=(1.03, 1.09), f0=(0.5, 0.5), f1=None, d0=-0.3, d1=-0.25, xf=0.35, shade=0.55, caps=None):
    """a photograph from just before line k0 to just before line k1"""
    t0 = (C(k0, d0) if isinstance(k0, str) else k0)
    t1 = (C(k1, d1) if isinstance(k1, str) else k1)
    if caps:
        add(t0, photo_cap(name, t0, t1, z[0], z[1], f0, f1, place, caps, max(shade, 0.7)), xf)
    else:
        add(t0, PH(name, t0, t1, z[0], z[1], f0, f1, place, shade), xf)


def N(k, tc, v, fmt, line, size=300, foot=None, v0=0, dur=0.9, i=0):
    """one counting figure on line k: starts counting tc seconds into sentence i"""
    t = S_(k, i, tc)
    add(max(C(k, -0.25), t - 1.0), numscene(t - 0.1, [(t, t + dur, v0, v, fmt)], [(t + 0.25, line)], size, foot), 0.3)


# ================= a: cold open =================
P_('va_snow', 0.0, 'a02', None, (1.10, 1.03), (0.5, 0.5), xf=0)
add(C('a02', -0.25), hours_scene(C('a02', -0.1), num=(S_('a02', 2, 0.5), S_('a02', 2, 1.7), 0, 8760, fI, 'hours in a year'),
                                 caps=[(C('a02', 0.2), S_('a02', 1, -0.1), '', '24 hours', ' a day'), (S_('a02', 1), S_('a02', 2, -0.1), '', '365 days', ' a year')]), 0.3)
P_('ny_inside', 'a03', 'a04', None, (1.03, 1.09), caps=[(C('a03', 1.8), C('a04', -0.3), 'the average store sells ', '$5,717', ' a day, before fuel (2025)')])
N('a04', 0.4, 2.09, fM2, 'a year, per store: coffee, snacks, cigarettes and the rest', foot=(C('a04', 1.4), 'our arithmetic'))
P_('va_coolers', 'a05', 'a06', None, (1.04, 1.10),
   caps=[(S_('a05', 0, 1.6), S_('a05', 1, -0.1), 'not ', 'the building', ''), (S_('a05', 1), S_('a05', 2, -0.1), 'not ', 'the land', ''),
         (S_('a05', 2), C('a06', -0.3), 'not even ', 'the coffee machine', '')])
add(C('a06', -0.25), words_scene([('The stock on the shelves.', C('a06', 0.3)), ('And a contract.', S_('a06', 1, 0.1), True)], 104), 0.3)
P_('ma_webster', 'a07', 'a08', None, (1.03, 1.08))
add(C('a08', -0.25), words_scene([('Not a slice of your sales.', C('a08', 0.6)), ('About half of your gross profit.', S_('a08', 1, 0.5), True)], 96,
                                 sub=(C('a09', 0.2), 'before you pay a single wage')), 0.3)
P_('md_gas', 'a10', E_('a11', 0.9), None, (1.04, 1.10), (0.5, 0.5), (0.5, 0.46))
add(E_('a11', 0.9), title_scene('va_fairfax', [['The', 'economics', 'of'], ['owning', 'a', '7-Eleven']], E_('a11', 0.9), C('b01', -0.3),
                                1.02, 1.07, (0.5, 0.45), (0.5, 0.42), 0.8), 0.5)

# ================= b: the price of the door =================
P_('ca_santacruz', 'b01', 'b03', 'Santa Cruz, California', (1.03, 1.08), caps=[(C('b02', 0.3), C('b03', -0.3), 'every store has ', 'its own price', '')])
add(C('b03', -0.25), pair_scene(C('b03', -0.2), (C('b03', 2.6), C('b03', 2.7), 0, const('$0'), None), (C('b03', 3.6), C('b03', 4.5), 800000, usd1k, None),
                                190, line=(C('b03', 0.5), 'the franchise fee, 2025'), foot=(C('b03', 1.2), FDD)), 0.3)
P_('ca_manteca', 'b04', 'b06', 'Manteca, California', (1.03, 1.09),
   caps=[(S_('b04', 1), S_('b04', 2, -0.1), 'how ', 'old', ' it is'), (S_('b04', 2), S_('b04', 3, -0.1), '', 'where', ' it is'),
         (S_('b04', 3), C('b05', -0.3), 'how much it ', 'already sells', ''), (C('b05', 0.2), C('b06', -0.3), 'a busy store ', 'costs more', ' to get into')])
N('b06', 1.6, 65, pct0, 'of the fee: what 7-Eleven says it can lend you')
add(C('b07', -0.25), ledger_scene('Before you open', [('Down payment on the opening stock', '$20,000', S_('b07', 0, 0.9)), ('Licences, insurance, supplies', 'varies', S_('b07', 1, 0.1)),
                                                      ('Training', 'about 300 hours', S_('b07', 3, 0.1)), ('Cash for the first 3 months', '$66,000 to $198,000', S_('b07', 4, 0.3))],
                                  C('b07', -0.15), total=('Total, with the fee', '$162,900 to $1,656,800', C('b08', 3.6)), cw=1400, foot=(C('b08', 0.4), FDD)), 0.3)
add(C('b09', -0.25), lot_parts(C('b09', -0.2), S_('b10', 0, 0.1), S_('b10', 1, 0.1), S_('b10', 2, 0.3),
                               [(C('b10', 0.1), C('b11', -0.3), 'land, a building, ', 'the equipment', ''),
                                (C('b11', 0.2), C('b12', -0.3), '7-Eleven pays: a new site can cost it ', '$1 to 2 million', ''),
                                (C('b12', 0.1), C('b13', -0.3), 'it pays the rent and ', 'the property tax', ''),
                                (C('b13', 0.1), C('b14', -0.3), 'the water, the gas and ', 'the electricity', '')]), 0.3)
P_('va_hollin', 'b14', 'c01', None, (1.03, 1.09), caps=[(C('b14', 0.3), C('b15', -0.3), 'a finished shop, ', 'the lights already on', '')])

# ================= c: the split =================
P_('md_fairland', 'c01', 'c02', None, (1.03, 1.08))
P_('arch_hq', 'c02', 'c03', None, (1.03, 1.08), caps=[(S_('c02', 1, 0.2), C('c03', -0.3), 'McDonald’s: ', 'a percentage of every sale', ', and rent on top')])
add(C('c03', -0.25), words_scene([('Sales', C('c03', 0.3)), ('− the cost of the goods', S_('c03', 1, 0.8)), ('= gross profit', C('c04', 0.5), True)], 100,
                                 sub=(S_('c04', 1, 0.3), '7-Eleven takes its share of this')), 0.3)
add(C('c04b', -0.25), ledger_scene('One cup of coffee: an illustration', [('You sell it for', '$2.00', S_('c04b', 1, 0.5)), ('The cup, the beans and the milk', '$0.70', S_('c04b', 2, 1.6))],
                                   C('c04b', -0.15), total=('Gross profit', '$1.30', C('c04c', 0.9)), mark=('total', S_('c04c', 1, 0.4)), cw=1200), 0.3)
add(C('c05', -0.25), name_scene('The 7-Eleven Charge', 'a share of gross profit, set by the franchise agreement', S_('c05', 1, 0.1), S_('c05', 1, 1.1), 130), 0.3)
add(C('c06', -0.25), steps_scene(C('c06', -0.1), [('45%', C('c06', 2.2), False), ('49%', S_('c07', 1, 0.0), False), ('54%', S_('c07', 2, 0.0), False),
                                                  ('55%', S_('c07', 3, 0.1), False), ('56%', S_('c07', 3, 0.3), False), ('57%', S_('c07', 3, 0.5), False),
                                                  ('58%', S_('c07', 3, 0.7), False), ('59%', S_('c07', 3, 1.2), True)],
                                 caps=[(C('c06', 0.2), C('c07', -0.2), 'the smallest stores: ', '45%', ' of gross profit'),
                                       (C('c07', 0.2), C('c08', -0.3), 'the rate on ', 'each extra dollar', ' climbs'),
                                       (C('c08', 0.2), C('c09', -0.3), 'plus ', '1%', ' of gross profit for advertising'),
                                       (C('c09', 0.2), C('c10', -0.3), 'the better the store, ', 'the bigger the share', '')],
                                 foot=(C('c06', 1.0), FDD + ': the rate on each further slice of gross profit')), 0.3)
P_('va_beulah', 'c10', 'c12', None, (1.03, 1.09), caps=[(C('c11', 0.3), S_('c11', 1, -0.1), 'figures published for ', '9 states', ''),
                                                        (S_('c11', 1), C('c12', -0.3), 'Virginia: ', '497 stores', ', in thirds')])
add(C('c12', -0.25), numscene(C('c12', 1.2), [(C('c12', 1.3), C('c12', 2.2), 0, 2.41, fM2), (C('c13', 1.6), C('c13', 2.4), 2.41, 1.57, fM2)],
                              [(C('c12', 2.4), 'sales of the average middle-third store, Virginia, 2025'), (C('c13', 1.6), 'what the goods themselves cost')],
                              300, foot=(C('c12', 2.9), FDD)), 0.3)
add(C('c14', -0.25), cup_scene(C('c14', -0.2), ('Gross profit: $833,840 · about 35 cents of every dollar', C('c14', 0.6)),
                               [(0.52, '7-Eleven Charge at 52%', '$433,597', C('c16', 0.2), 'acc'), (0.01, 'Advertising, 1%', '$8,338', C('c17', 0.2), 'acc'),
                                (0.47, 'Left with the owner', '$391,905', C('c18', 0.6), 'you')],
                               foot=(S_('c15', 1, 2.6), 'the 52% is our assumption: the document gives a formula, 45% rising to 59% at the margin'),
                               caps=[(C('c20', 0.1), C('d01', -0.3), 'it isn’t ', 'yours', ' yet')]), 0.3)

# ================= d: what your share pays for =================
P_('md_balt', 'd01', 'd02', 'Baltimore, Maryland', (1.03, 1.09), caps=[(C('d01', 0.4), C('d02', -0.3), 'out of your share: ', 'the people', '')])
add(C('d02', -0.25), hours_scene(C('d02', -0.1), num=(S_('d02', 1, 0.1), S_('d02', 1, 1.0), 0, 8760, fI, 'hours a year'),
                                 staff=[S_('d03', 0, 0.6), S_('d06', 0, 0.5)],
                                 caps=[(S_('d02b', 0), S_('d02b', 3, -0.1), 'Christmas morning. New Year’s Eve. ', '3 o’clock on a Tuesday night', ''),
                                       (S_('d03', 1, 0.2), C('d04', -0.2), '1 person, every hour, at Virginia’s minimum wage: ', '$12.77', ''),
                                       (C('d04', 0.3), C('d06', -0.3), '', '$111,865', ' a year: for 1 person'),
                                       (C('d06', 1.2), C('d07', -0.3), '2 at a time: ', '$223,730', ', before payroll tax')],
                                 foot=(C('d04', 1.0), 'our arithmetic · Virginia minimum wage, 2026')), 0.3)
add(C('d07', -0.25), pair_scene(C('d07', -0.2), (S_('d07', 1, 0.6), S_('d07', 1, 1.3), 1100, usd, None), (S_('d07', 1, 1.7), S_('d07', 1, 2.5), 2500, usd, None),
                                190, line=(C('d07', 0.4), 'a month: the maintenance fee'), foot=(C('d07', 1.0), FDD)), 0.3)
add(C('d08', -0.25), words_scene([('Insurance.', S_('d08', 0)), ('Supplies.', S_('d08', 1)), ('Whatever gets stolen.', S_('d08', 2), True)], 100), 0.3)
add(C('d09', -0.25), numscene(S_('d09', 1, 0.5), [(S_('d09', 1, 0.6), S_('d09', 1, 1.5), 0, 8.75, lambda v: f'{v:.2f}%')],
                              [(C('d09', 0.4), 'if you borrow from 7-Eleven to fill the shelves'), (S_('d09', 1, 0.8), 'a year: interest on what 7-Eleven finances for you')], 300, foot=(S_('d09', 1, 1.4), FDD)), 0.3)
P_('ca_sangabriel', 'd10', 'd11', 'South San Gabriel, California', (1.03, 1.08),
   caps=[(S_('d10', 1, 0.2), S_('d10', 2, -0.1), 'the deal is about ', 'what sells inside', ''), (S_('d10', 2, 0.2), C('d11', -0.3), 'on 7-Eleven’s fuel, the owner earns ', 'a commission', '')])
P_('ut_jordan', 'd11', 'd13', None, (1.03, 1.08), caps=[(C('d12', 0.2), C('d13', -0.3), 'what is left for the owner? ', 'the document doesn’t say', '')])
add(C('d13', -0.25), words_scene([('Sales: published', S_('d13', 0, 0.2)), ('Gross profit: published', S_('d13', 1, 0.2)),
                                  ('What an owner takes home: not published', S_('d13', 2, 0.4), True)], 76), 0.3)
add(C('d14', -0.25), cup_scene(C('d14', -0.2), ('One dollar of sales at the example store', C('d14', 0.3)),
                               [(0.654, 'The goods', '65¢', C('d15', 0.2), 'dim'), (0.184, '7-Eleven', '18¢', C('d16', 0.8), 'acc'),
                                (0.162, 'The owner, before wages', '16¢', C('d17', 0.3), 'you')],
                               foot=(C('d15', 1.0), 'our arithmetic, on the 52% assumption'),
                               caps=[(S_('d17', 1, 0.1), C('p01', -0.3), 'to run a shop that ', 'never shuts', '')]), 0.3)

# ================= p: nobody runs the middle =================
P_('ca_modesto', 'p01', 'p03', 'Modesto, California', (1.03, 1.09), caps=[(S_('p01', 1), C('p02', -0.3), 'nobody runs ', 'the middle', '')])
add(C('p03', -0.25), pair_scene(C('p03', -0.2), (C('p03', 1.6), C('p03', 2.5), 3.23, fM2, 'sales'), (S_('p03', 1, 0.5), S_('p03', 1, 1.4), 1.11, fM2, 'gross profit'),
                                190, dash=False, line=(C('p03', 0.3), 'the top third of Virginia’s stores: the average, 2025'), foot=(C('p03', 0.9), FDD)), 0.3)
add(C('p04', -0.25), pair_scene(C('p04', -0.2), (S_('p04', 1, 0.2), S_('p04', 1, 1.1), 1.78, fM2, 'sales'), (S_('p04', 2, 0.2), S_('p04', 2, 1.1), 0.61, fM2, 'gross profit'),
                                190, dash=False, line=(C('p04', 0.2), 'the bottom third'), foot=(C('p04', 0.8), FDD)), 0.3)
add(C('p05', -0.25), cup_scene(C('p05', -0.2), ('Gross profit of the bottom-third store: $610,755', C('p05', 0.4)),
                               [(0.50, '7-Eleven Charge at 50%', '$305,378', S_('p06', 0, 1.2), 'acc'), (0.01, 'Advertising, 1%', '$6,108', C('p07', 0.2), 'acc'),
                                (0.366, '2 people, every hour', '$223,730', S_('p08', 3, 0.6), 'dim'),
                                (0.124, 'Left, before every other cost', '$75,540', C('p09', 0.7), 'you')],
                               foot=(S_('p06', 1, 0.2), 'the 50% and the staffing are our assumptions'),
                               caps=[(S_('p09', 1, 0.1), C('p10', -0.3), 'before maintenance, insurance, payroll tax ', 'and theft', '')]), 0.3)
P_('md_city', 'p10', 'p14', None, (1.03, 1.10), caps=[(C('p11', 0.1), C('p12', -0.3), 'sales can halve. ', 'the hours can’t', ''),
                                                      (C('p12', 0.2), C('p13', -0.3), 'a quiet store costs almost as much ', 'to staff', ''),
                                                      (C('p13', 0.3), C('p14', -0.3), 'the cheapest employee is ', 'the owner', '')])
add(C('p14', -0.25), pair_scene(C('p14', -0.2), (C('p14', 2.6), C('p14', 3.4), 1.38, fM2, 'the lowest third: Massachusetts'), (C('p14', 4.6), C('p14', 5.4), 3.71, fM2, 'the highest: West Virginia'),
                                190, line=(C('p14', 0.4), 'average sales by state and third, 2025'), foot=(C('p14', 1.0), FDD)), 0.3)
P_('calgary', 'p15', 'e01', 'A closed 7-Eleven in Calgary, Alberta', (1.03, 1.09), caps=[(C('p15', 0.2), C('e01', -0.4), 'and those are the stores that are ', 'still open', '')])

# ================= e: the contract =================
P_('pa_middletown', 'e01', 'e02', None, (1.04, 1.12), xf=0.5)
N('e02', 0.5, 15, fI, 'years: the term of the agreement')
add(S_('e03', 1, -0.1), numscene(S_('e03', 1, 1.0), [(S_('e03', 1, 1.1), S_('e03', 1, 2.0), 0, 50000, usd)],
                              [(S_('e03', 1, 1.3), 'to renew, once'), (C('e03b', 0.3), 'on whatever agreement 7-Eleven is offering that day')], 300, foot=(S_('e03', 1, 1.9), FDD)), 0.3)
add(C('e04', -0.25), near_scene(C('e04', -0.2), S_('e04', 1, 1.0), [(C('e04', 0.2), S_('e04', 1, -0.1), 'you get ', 'no territory', ''),
                                                                    (S_('e04', 1, 0.2), C('e04b', -0.3), 'another store can open ', 'down the street', '')]), 0.3)
add(C('e04b', -0.25), words_scene([('You run it yourself.', C('e04b', 0.2)), ('Your full time.', S_('e04b', 1, 0.9), True)], 104), 0.3)
add(C('e05', -0.25), numscene(C('e05', 1.6), [(C('e05', 1.7), C('e05', 2.5), 0, 85, pct0)],
                              [(C('e05', 2.0), 'of your stock: from the suppliers 7-Eleven recommends'), (S_('e05', 1, 0.3), 'miss it 3 months running, and the charge goes up 2 points')],
                              300, foot=(C('e05', 2.8), FDD)), 0.3)
add(C('e06', -0.25), hours_scene(C('e06', -0.1), dark=(C('e07', 0.2), 1, 6),
                                 caps=[(C('e06', 0.2), C('e07', -0.2), 'the hours are ', 'in the contract', ''),
                                       (C('e07', 0.3), C('e08', -0.3), 'close without permission: ', '+4 or +6 points', ' on the charge'),
                                       (C('e08', 0.3), C('e09', -0.3), 'with permission: ', '0.1% of gross profit', ' for each hour a week you stay shut')],
                                 foot=(C('e07', 1.0), FDD + ' · the hours shown dark are an illustration')), 0.3)
add(C('e09', -0.25), ledger_scene('The account', [('7-Eleven keeps the books', '', S_('e10', 0, 0.2)), ('It pays the bills and runs the payroll', '', S_('e10', 1, 0.2)),
                                                 ('You take a weekly draw', '', S_('e10', 2, 0.3))],
                                  C('e09', -0.15), total=('The stake you must keep in the store', '$10,000', S_('e11', 1, 0.2)), cw=1300), 0.3)
add(C('e12', -0.25), numscene(C('e12', 1.2), [(C('e12', 1.3), C('e12', 2.2), 0, 833, fI)],
                              [(C('e12', 2.4), 'stores sent a notice in 2025 that they were below it'), (S_('e12', 1, 0.1), 'about 1 in 9 franchised stores')],
                              300, foot=(C('e12', 2.9), FDD + ' · our arithmetic')), 0.3)
P_('pa_phil', 'e13', 'e14', 'Roxborough, Philadelphia', (1.03, 1.08))
add(C('e14', -0.25), ledger_scene('Franchised 7-Elevens, 2023 to 2025', [('Terminated, or not renewed', '0', C('e14', 2.0)), ('Reacquired by 7-Eleven', '567', C('e15', 1.6)),
                                                                        ('Sold on to another owner', '632', C('e16', 0.8))],
                                  C('e14', -0.15), mark=(2, S_('e16', 1, 1.4)), cw=1300, foot=(C('e14', 0.8), FDD + ', Item 20')), 0.3)
add(C('e17', -0.25), words_scene([('You sell the contract.', C('e17', 0.2)), ('Never the building.', S_('e17', 1, 0.1), True)], 104), 0.3)

# ================= f: Dallas, 1927 =================
P_('dal_dusk', 'f01', S_('f01', 1, -0.3), 'Dallas, Texas', (1.03, 1.08))
add(S_('f01', 1, -0.3), date_scene('1927', S_('f01', 1, -0.1), 'Dallas, Texas', S_('f01', 1, 0.7)), 0.3)
P_('ice_bryan', 'f02', 'f03', 'An old ice house in Bryan, Texas', (1.03, 1.08), caps=[(S_('f02', 1, 0.2), C('f03', -0.3), 'ice, sold in blocks from ', 'docks around the city', '')])
P_('postcard', 'f03', C('f03', 2.6), 'Oak Cliff, Dallas: a postcard', (1.05, 1.12))
add(C('f03', 2.6), name_scene('John Jefferson Green', 'ran a Southland ice dock in Oak Cliff', C('f03', 3.0), C('f03', 4.0), 130), 0.3)
add(C('f04', -0.25), words_scene([('The grocers: shut in the evening, and on Sundays', C('f04', 0.2)), ('The ice dock: open', S_('f04', 1, 0.1), True)], 72,
                                 sub=(C('f05', 1.0), 'so he sells milk, eggs and bread')), 0.3)
add(C('f06', -0.25), name_scene('Joe C. Thompson', 'a director of the Southland Ice Company', C('f06', 1.4), C('f06', 2.4), 140), 0.3)
add(C('f07', -0.25), words_scene([('Tote’m Stores', C('f07', 0.8), True)], 150, sub=(S_('f07', 1, 0.2), 'you tote your shopping away')), 0.3)
P_('postcard', 'f06b', 'f08', 'Oak Cliff, Dallas: an old postcard', (1.36, 1.44), (0.30, 0.5), caps=[(C('f06b', 0.6), S_('f06b', 1, -0.1), 'the Depression: the ice company goes ', 'bankrupt', ''),
                                                                               (S_('f06b', 1, 0.1), C('f08', -0.3), 'Thompson ', 'keeps it alive', '')])
add(C('f08', -0.25), date_scene('1946', C('f08', 0.1), '7 in the morning until 11 at night', C('f08', 2.4)), 0.3)
add(C('f09', -0.2), name_scene('7-Eleven', 'named for its hours', C('f09', -0.05), C('f09', 0.7), 190), 0.25)
add(C('f10', -0.25), date_scene('1963', C('f10', 0.1), 'Austin, Texas: after a football game, one store stays open all night', C('f10', 2.2)), 0.3)
add(C('f11', -0.25), date_scene('1964', C('f11', 0.2), 'the company starts to franchise', C('f11', 1.2)), 0.3)
P_('slurpee_machine', 'f12', 'f14', 'A Slurpee machine in Taipei', (1.38, 1.46), (0.78, 0.62), caps=[(C('f12', 0.3), C('f13', -0.3), '1965: a machine that turns ', 'soda into slush', ''),
                                                              (C('f13', 0.2), C('f14', -0.3), 'licensed: on condition it gets ', 'a name of its own', '')])
P_('slurpees', 'f14', 'f15', None, (1.03, 1.09))
add(C('f15', -0.2), name_scene('Slurpee', 'named in 1966, for the sound it makes', C('f15', -0.05), C('f15', 0.7), 190), 0.25)
N('f16', 1.0, 5000, fI, 'stores by 1974')

# ================= g: the student buys the school =================
P_('jp_toyosu', 'g01', 'g03', 'Toyosu, Tokyo', (1.03, 1.09), caps=[(C('g02', 0.3), C('g03', -0.3), 'Japan’s first 7-Eleven opens in Toyosu: ', 'May 1974', '')])
P_('jp_riceballs', 'g03', 'g03b', None, (1.04, 1.10), caps=[(C('g03', 0.2), C('g03b', -0.3), 'the Japanese stores lean on ', 'fresh food', '')])
add(C('g03b', 0.8), numscene(C('g03b', 1.8), [(C('g03b', 1.9), C('g03b', 2.8), 0, 3940, fI)],
                               [(C('g03b', 3.0), 'stores in Japan by 1990'), (S_('g03b', 1, 0.2), 'Southland’s largest licensee, and its most profitable')]), 0.3)
P_('dal_reunion', 'g04', 'g05', 'Dallas, Texas', (1.03, 1.08))
add(C('g05', -0.25), numscene(S_('g05', 1, 0.5), [(S_('g05', 1, 0.6), S_('g05', 1, 1.5), 0, 4.9, fB1)],
                              [(C('g05', 0.3), '1987: to fight off a takeover, the Thompsons buy the company back'), (S_('g05', 1, 0.8), 'the price of the buyout: most of it borrowed')]), 0.3)
add(C('g06', -0.25), date_scene('October 1987', C('g06', 0.1), 'the stock market crashes', C('g06', 1.0), 220), 0.3)
add(C('g07', -0.25), numscene(C('g07', 0.9), [(C('g07', 1.0), C('g07', 1.8), 0, 3.0, fB1)],
                              [(C('g07', 2.0), 'of debt, some of it at 18% interest'), (S_('g07', 3, 0.2), 'October 1990: bankruptcy, for the second time')]), 0.3)
P_('iy_musashi', 'g08', 'g09', 'An Ito-Yokado store, Japan', (1.03, 1.08), caps=[(C('g08', 0.3), C('g09', -0.3), 'the buyer who steps in: ', 'its own licensee', '')])
add(C('g09', -0.25), pair_scene(C('g09', -0.2), (C('g09', 0.6), C('g09', 1.5), 430, lambda v: f'${v:.0f}M', 'paid by Ito-Yokado and Seven-Eleven Japan'),
                                (C('g09', 2.6), C('g09', 3.4), 70, pct0, 'of the company'), 190, dash=False,
                                line=(C('g09', 0.2), 'March 1991'), foot=(C('g10', 0.5), 'the founding family is left with 5%')), 0.3)
add(C('g11b', -0.25), name_scene('Toshifumi Suzuki', 'brought 7-Eleven to Japan in 1974 · led the rescue of Southland in 1991', C('g11b', 0.5), C('g11b', 1.8), 140), 0.3)
add(C('g11', -0.25), date_scene('2005', C('g11', 0.1), 'the Japanese parent buys the rest', C('g11', 1.0)), 0.3)
P_('jp_niigata', 'g12', 'h01', 'Niigata, Japan', (1.03, 1.10), caps=[(C('g12', 0.2), C('g13', -0.3), 'the student now ', 'owns the school', ''),
                                                                      (C('g13', 0.3), C('h01', -0.4), 'the most American shop there is ', 'answers to Tokyo', '')])

# ================= h: the machine today =================
add(C('h01', 0.5), numscene(C('h01', 1.4), [(C('h01', 1.5), C('h01', 2.6), 0, 86939, fI)],
                              [(C('h01', 2.8), '7-Elevens in the world, end of 2025'), (S_('h01', 1, 0.2), 'the largest convenience chain there is')]), 0.3)
P_('jp_c', 'h02', 'h03b', None, (1.03, 1.09), caps=[(C('h02', 0.2), S_('h02', 1, -0.1), 'most are in ', 'Asia', ''), (S_('h02', 1, 0.1), C('h03b', -0.3), 'Japan alone: ', '21,722', '')])
P_('jp_bike', 'h03b', 'h03', 'Tokyo', (1.03, 1.09), caps=[(C('h03b', 0.6), C('h03', -0.3), 'Japan and North America: ', '30 million customers', ' a day')])
N('h03', 1.6, 12712, fI, 'stores in the United States and Canada')
add(C('h04', -0.25), pair_scene(C('h04', -0.2), (S_('h04', 1, 0.6), S_('h04', 1, 1.5), 7280, fI, 'run by franchisees'), (S_('h04', 2, 0.6), S_('h04', 2, 1.5), 5432, fI, 'run by 7-Eleven itself'),
                                190, dash=False, line=(C('h04', 0.4), 'the 12,712, at the end of 2025')), 0.3)
P_('sw_night', 'h05', 'h05b', None, (1.03, 1.09), caps=[(C('h05', 1.6), C('h05b', -0.3), '2021: ', '$21 billion', ' for Speedway and about 3,800 stores')])
N('h05b', 1.4, 390, fI, 'of its own stores to become franchises this fiscal year', i=1)
add(C('h06', -0.25), numscene(C('h06', 2.2), [(C('h06', 2.3), C('h06', 3.2), 0, 65.0, fB1)], [(C('h06', 0.3), 'sales of the North American stores, 2025')]), 0.3)
add(C('h07', -0.25), pair_scene(C('h07', -0.2), (C('h07', 0.2), C('h07', 1.0), 38.3, fB1, 'fuel'), (S_('h07', 1, 0.2), S_('h07', 1, 1.0), 26.7, fB1, 'everything inside'), 190, dash=False), 0.3)
P_('exxon', 'h08', 'h09', None, (1.03, 1.08), caps=[(S_('h08', 1, 0.1), C('h09', -0.3), 'fuel: about ', '41 cents', ' of gross profit a gallon')])
P_('va_penny', 'h09', 'h10', None, (1.3, 1.38), (0.6, 0.62), caps=[(C('h09', 0.6), C('h10', -0.3), 'inside, the shop keeps ', '33 cents', ' of every dollar')])
add(C('h10', -0.25), pair_scene(C('h10', -0.2), (C('h10', 0.4), C('h10', 1.2), 5.0, fB1, 'gross profit on fuel'), (C('h10', 1.6), C('h10', 2.4), 8.9, fB1, 'gross profit inside the shops'),
                                190, dash=False, line=(C('h11', 0.3), 'which is why the contract is written about the inside of the shop'), foot=(C('h10', 0.8), 'our arithmetic, North America, 2025')), 0.3)
N('h12', 2.6, 2.2, fB1, 'operating profit of 7-Eleven in North America, 2025')
P_('jp_gifu', 'h13', 'h15', None, (1.03, 1.09), caps=[(C('h14', 0.1), S_('h14', 1, -0.1), 'Japan: ', '21,722', ' stores'), (S_('h14', 1, 0.1), C('h15', -0.3), 'run by the company: ', '158', '')])
add(C('h15', 1.4), numscene(C('h15', 2.4), [(C('h15', 2.5), C('h15', 3.4), 0, 829, lambda v: f'¥{v:.0f}B')],
                              [(C('h15', 3.6), 'charges collected from Japanese franchisees, year to February 2026'), (S_('h15', 1, 0.2), 'roughly $5.5 billion')],
                              300, foot=(S_('h15', 1, 0.8), 'converted at about ¥150 to the dollar')), 0.3)
add(S_('h16', 1, -0.7), words_scene([('A share of gross profit.', S_('h16', 1, 0.1)), ('Not of sales.', S_('h16', 2, 0.1), True)], 104), 0.3)
add(C('h17', -0.25), numscene(S_('h17', 2, 2.0), [(S_('h17', 2, 2.1), S_('h17', 2, 2.9), 0, 20, lambda v: f'¥{v:.0f}M')],
                              [(S_('h17', 1, 0.2), 'in Japan, the contract guarantees the owner a minimum'), (S_('h17', 2, 2.3), 'of gross profit a year, about: for a store open all night')],
                              300, foot=(S_('h17', 2, 3.0), '¥22 million or ¥20 million, by contract type')), 0.3)

# ================= q: what sells inside =================
P_('fl_hotfood', 'q01', 'q02', 'Miami, Florida', (1.04, 1.10))
add(C('q02', -0.25), pair_scene(C('q02', -0.2), (C('q02', 3.4), C('q02', 4.2), 28.5, pct1, 'of what is sold inside'), (S_('q02', 1, 0.3), S_('q02', 1, 1.1), 38.9, pct1, 'of the gross profit inside'),
                                190, dash=False, line=(C('q02', 0.3), 'food and drink made in the store: US convenience stores, 2025'),
                                foot=(C('q03', 0.3), 'in 2005 it was 11.9% of in-store sales · NACS')), 0.3)
P_('fl_brickell', 'q04', 'q05', 'Miami, Florida', (1.03, 1.09), caps=[(S_('q04', 1, 0.1), C('q05', -0.3), 'towards coffee, pizza ', 'and sandwiches', '')])
P_('jp_bento', 'q05', 'q06', None, (1.04, 1.10))
add(C('q06', -0.25), pair_scene(C('q06', -0.2), (C('q06', 1.8), C('q06', 2.6), 40.7, pct1, 'Japan'), (S_('q06', 1, 1.2), S_('q06', 1, 2.0), 17.3, pct1, '7-Eleven in North America'),
                                190, dash=False, line=(C('q06', 0.3), 'fresh and fast food as a share of what the stores sell'),
                                foot=(C('q06', 0.9), 'our arithmetic from Seven & i’s category sales, fiscal 2024')), 0.3)
P_('md_beltsville', 'q07', 'q08', 'Beltsville, Maryland', (1.03, 1.09), caps=[(S_('q07', 1), S_('q07', 2, -0.1), 'bigger ', 'stores', ''), (S_('q07', 2), S_('q07', 3, -0.1), 'real ', 'kitchens', ''),
                                                                                (S_('q07', 3), C('q08', -0.3), 'more reasons to ', 'come inside', '')])
P_('jp_onigiri', 'q08', 'i01', None, (1.04, 1.10), caps=[(S_('q08', 1, 0.1), S_('q08', 2, -0.1), 'fresh food ', 'earns more', ''), (S_('q08', 2, 0.1), C('i01', -0.4), 'it also ', 'goes off', '')])

# ================= i: Japan and the 24 hours =================
P_('jp_otsu', 'i01', 'i02', 'Otsu, Japan', (1.03, 1.09))
add(C('i02', -0.25), date_scene('February 2019', C('i02', 0.0), 'near Osaka, an owner can’t find staff for the night shift', S_('i02', 1, 0.3), 200), 0.3)
add(C('i03', -0.25), hours_scene(C('i03', -0.1), dark=(S_('i03', 1, 0.5), 1, 6),
                                 caps=[(S_('i03', 1, 0.3), C('i03b', -0.3), 'he shuts from ', '1 until 6', ' in the morning'),
                                       (C('i03b', 0.2), C('i04', -0.3), 'he says he has been working ', '14-hour days', ''),
                                       (C('i04', 1.6), C('i05', -0.3), 'reopen, or lose the store and face a penalty of ', '¥17 million', ': press reports')]), 0.3)
add(C('i05', -0.25), quote_scene(['“If I had continued running', 'the store for 24 hours,', 'I would have collapsed.”'], 2, 'I would have collapsed', 'Mitoshi Matsumoto',
                                 '7-Eleven owner, Higashi-Osaka', S_('i05', 1, -0.1), S_('i05', 1, 3.0), C('i05', 0.2), 84,
                                 role2='to the Asahi Shimbun, as reported in English by China Daily, 1 March 2019'), 0.3)
add(C('i06', -0.25), words_scene([('31 December 2019: 7-Eleven ends his contract', C('i06', 0.5)), ('Its reason: complaints from customers', S_('i06', 1, 0.3))], 70), 0.3)
add(C('i07', -0.25), date_scene('2022', S_('i07', 1, 0.1), 'a court in Osaka rules for 7-Eleven: he must hand over the store', S_('i07', 1, 1.4)), 0.3)
P_('jp_a', 'i08', 'i09', None, (1.03, 1.09), caps=[(S_('i08', 1, 0.3), C('i09', -0.3), '2020: the competition regulator tells the chains to give owners ', 'more freedom over hours', '')])
P_('jp_sa', 'i09', 'j01', None, (1.03, 1.10), caps=[(S_('i09', 1, 0.1), C('j01', -0.4), 'the lights are ', 'a term of the deal', '')])

# ================= j: Australia =================
P_('au_anzac', 'j01', 'j02', 'Anzac station, Melbourne', (1.03, 1.09))
add(C('j02', -0.25), pair_scene(C('j02', -0.2), (S_('j02', 2, 0.1), S_('j02', 2, 0.9), 57, pct0, 'of gross profit to head office'), (S_('j02', 3, 0.1), S_('j02', 3, 0.8), 43, pct0, 'to the store owner'),
                                190, dash=False, line=(C('j02', 0.4), '7-Eleven Australia, under a local licence holder, until 2015'),
                                foot=(C('j03', 0.4), 'out of the 43%: every wage')), 0.3)
add(C('j04', -0.25), date_scene('2015', C('j04', 0.1), 'reporters find staff paid far less than the legal minimum', C('j04', 1.2)), 0.3)
add(C('j05', -0.25), words_scene([('The Fair Work Ombudsman investigates', C('j05', 0.3)), ('Some owners had falsified records', S_('j05', 1, 0.6)),
                                  ('“concerns about the 7-Eleven model”', C('j06', 1.2), True)], 70, sub=(C('j06', 2.0), 'Fair Work Ombudsman, 1 September 2015')), 0.3)
add(C('j07', -0.25), numscene(S_('j07', 1, 0.5), [(S_('j07', 1, 0.6), S_('j07', 1, 1.5), 0, 173, lambda v: f'A${v:.0f}M')],
                              [(C('j07', 0.3), 'head office sets up a repayment scheme'), (S_('j07', 1, 1.7), 'in wages, interest and superannuation, back to workers')]), 0.3)
add(C('j08', -0.25), pair_scene(C('j08', -0.2), (S_('j08', 1, 0.6), S_('j08', 1, 0.7), 50, pct0, 'head office'), (S_('j08', 1, 0.9), S_('j08', 1, 1.0), 50, pct0, 'the owner'),
                                190, dash=False, line=(C('j08', 0.4), 'the new split for stores under A$500,000 of gross profit')), 0.3)
add(C('j08b', -0.25), numscene(S_('j08b', 1, 0.5), [(S_('j08b', 1, 0.6), S_('j08b', 1, 1.5), 0, 399000, lambda v: f'A${int(round(v / 1000) * 1000):,}')],
                               [(C('j08b', 0.3), 'today the Australian contract guarantees a minimum gross income'), (S_('j08b', 1, 1.7), 'a year, for a store without fuel')], 260), 0.3)
P_('au_gosford', 'j09', 'j10', 'Gosford, New South Wales', (1.03, 1.09), caps=[(C('j09', 0.3), C('j10', -0.3), '2024: the Japanese parent buys 7-Eleven Australia for ', 'A$1.71 billion', '')])
add(C('j10', -0.25), words_scene([('Head office is paid first.', S_('j10', 1, 0.1)), ('The wages come out of what is left.', S_('j10', 1, 1.9), True)], 80), 0.3)

# ================= k: America, 2018 =================
P_('ny_hylan1', 'k01', 'k02', None, (1.03, 1.09))
add(C('k02', -0.25), numscene(C('k02', 2.4), [(C('k02', 2.5), C('k02', 2.6), 0, 0, const('50–50'))], [(C('k02', 0.3), 'the split in the early 2000s, according to owners')]), 0.3)
add(C('k03', -0.25), date_scene('2018', C('k03', 0.1), 'a new agreement, for contracts about to expire', C('k03', 1.6)), 0.3)
add(C('k04', -0.25), ledger_scene('What the owners’ association objected to', [('The renewal fee', '$50,000', S_('k04', 1, 0.3)), ('A sliding split, reaching', '59%', S_('k04', 2, 0.6)),
                                                                              ('Opening on Christmas Day', 'required', C('k04b', 0.6))],
                                  C('k04', -0.15), cw=1300, foot=(S_('k04b', 1, 0.5), '7-Eleven: one of its busiest days · 1.7% of stores had closed for it the year before')), 0.3)
add(C('k05', -0.25), words_scene([('7-Eleven’s reply:', C('k05', 0.1)), ('“average franchisee gross income is at an all-time high”', C('k05', 1.2), True),
                                  ('4,700 franchisees signed', S_('k05', 1, 0.3))], 58), 0.3)
P_('ny_30th', 'k06', 'l01', None, (1.03, 1.09), caps=[(S_('k06', 1, 0.2), C('l01', -0.4), 'a store can sell more: ', 'and its owner keep less', ' of each dollar')])

# ================= l: what can go wrong =================
P_('pa_pitt', 'l01', 'l02', 'Pittsburgh, Pennsylvania', (1.03, 1.09))
add(C('l02', -0.25), pair_scene(C('l02', -0.2), (C('l02', 3.4), C('l02', 4.2), 4.3, lambda v: f'−{v:.1f}%', '2025'), (S_('l02', 1, 0.8), S_('l02', 1, 1.6), 5.6, lambda v: f'−{v:.1f}%', '2024'),
                                190, dash=False, line=(C('l02', 0.4), 'customers at US stores open more than a year'),
                                foot=(C('l03', 0.3), 'spend per visit +4.0%, sales −0.4% in 2025')), 0.3)
add(C('l04', -0.25), pair_scene(C('l04', -0.2), (S_('l04', 1, 1.0), S_('l04', 1, 1.8), 122, fI, 'opened'), (S_('l04', 2, 0.4), S_('l04', 2, 1.2), 373, fI, 'closed'),
                                190, dash=False, line=(C('l04', 0.4), '7-Eleven stores in North America, 2025')), 0.3)
add(C('l05', -0.25), pair_scene(C('l05', -0.2), (C('l05', 1.4), C('l05', 2.2), 205, fI, 'to open'), (S_('l05', 1, 0.1), S_('l05', 1, 0.9), 645, fI, 'to close'),
                                190, dash=False, line=(C('l05', 0.3), 'the plan for fiscal 2026'), foot=(C('l06', 0.3), 'the fifth year running of more closures than openings')), 0.3)
P_('ck_knox', 'l07', S_('l08', 1, -0.2), 'A Circle K in Knoxville, Tennessee', (1.03, 1.09),
   caps=[(C('l08', 0.3), S_('l08', 1, -0.3), 'August 2024: the owner of Circle K offers to buy ', 'the whole parent company', '')])
add(S_('l08', 1, -0.2), numscene(S_('l08', 1, 1.2), [(S_('l08', 1, 1.3), S_('l08', 1, 2.2), 0, 47, lambda v: f'${v:.0f}B')],
                                 [(S_('l08', 1, 0.1), 'the offer, as later reported'), (C('l09', 0.3), 'it could have been the largest foreign takeover of a Japanese company')]), 0.3)
add(S_('l10', 1, 0.0), quote_scene(['“a calculated campaign of', 'obfuscation and delay”'], 1, 'obfuscation and delay', 'Alimentation Couche-Tard',
                                 'in a letter to the board of Seven & i Holdings', S_('l10', 1, 0.8), S_('l10', 1, 3.0), S_('l10', 1, 1.4), 88,
                                 role2='16 July 2025, withdrawing its offer'), 0.3)
add(C('l10b', -0.25), name_scene('Stephen Dacus', 'chief executive of Seven & i Holdings since May 2025 · the first who isn’t Japanese', C('l10b', 0.8), C('l10b', 2.4), 140), 0.3)
add(S_('l11', 1, -0.7), words_scene([('Fix the American stores', S_('l11', 1, 0.0)), ('Sell more fresh food', S_('l11', 1, 1.5)), ('List them on the stock market', S_('l11', 1, 2.7), True)], 84,
                                 sub=(C('l12', 0.8), 'the listing: pushed back to fiscal 2027 at the earliest')), 0.3)
P_('ut_park', 'l13', 'r01', 'Park City, Utah', (1.03, 1.09), caps=[(C('l13', 1.4), C('r01', -0.4), 'the owner of your store is ', 'still not you', '')])

# ================= r: the other side of the table =================
P_('md_georgia', 'r01', 'r02', None, (1.03, 1.09))
add(C('r02', -0.25), lot_parts(C('r02', -0.2), S_('r02', 0, 0.5), S_('r02', 1, 0.5), S_('r02', 2, 0.5),
                               [(C('r02', 0.2), C('r03', -0.3), 'the site, the store, the equipment: ', '7-Eleven’s cost', ''),
                                (C('r03', 0.2), C('r04', -0.3), 'the rent goes up, the power bill doubles: ', 'its problem', '')]), 0.3)
add(C('r04', -0.25), words_scene([('It finances the stock', C('r04', 0.2)), ('Keeps your books', C('r04', 1.5)), ('Pays your bills', C('r04', 2.5))], 96), 0.3)
P_('or_eugene', 'r05', 'r06', 'Eugene, Oregon', (1.03, 1.09), caps=[(C('r05', 0.8), C('r06', -0.3), 'short-term support if gross income falls below a set level: ', '7-Eleven says', '')])
add(C('r06', -0.25), pair_scene(C('r06', -0.2), (C('r06', 1.4), C('r06', 2.2), 1470000, usd1k, 'the least it takes to open a McDonald’s'),
                                (S_('r06', 1, 1.2), S_('r06', 1, 2.0), 163000, usd1k, 'the least it takes for a 7-Eleven'), 150, dash=False,
                                foot=(C('r06', 0.8), 'the low end of each disclosure document’s estimate')), 0.3)
add(C('r07', -0.25), words_scene([('A Chick-fil-A operator can’t sell.', C('r07', 0.4)), ('A 7-Eleven owner can.', C('r07', 2.2), True)], 84), 0.3)
add(C('r08', -0.25), words_scene([('Less money down.', S_('r08', 1, 0.0)), ('Less of the upside.', S_('r08', 2, 0.0), True)], 110), 0.3)

# ================= m: three deals =================
P_('ny_elmwood', 'm01', 'm02', 'Buffalo, New York', (1.03, 1.09))
add(C('m02', -0.25), ledger_scene('McDonald’s', [('To get in', 'over $1 million', S_('m02', 1, 0.3)), ('You own', 'the business, not the land', S_('m02', 2, 0.3)),
                                                ('It takes', 'a percentage of sales, plus rent', S_('m02', 3, 0.3))], C('m02', -0.15), cw=1400), 0.3)
add(C('m03', -0.25), ledger_scene('Chick-fil-A', [('To get in', '$10,000', S_('m03', 1, 0.3)), ('You own', 'nothing', S_('m03', 2, 0.3)),
                                                 ('It takes', '15% of sales, then half the profit', S_('m03', 3, 0.3))], C('m03', -0.15), cw=1400), 0.3)
add(C('m04', -0.25), ledger_scene('7-Eleven', [('To get in', '$0 to $800,000', S_('m04', 1, 0.3)), ('You own', 'the stock, and the contract', S_('m04', 2, 0.3)),
                                              ('It takes', 'about half the gross profit', S_('m04', 3, 0.3)), ('It pays', 'the rent and the power', S_('m04', 4, 0.4))],
                                  C('m04', -0.15), mark=(2, S_('m04', 3, 1.6)), cw=1400), 0.3)
add(C('m05', -0.25), words_scene([('3 chains.', S_('m05', 0)), ('3 answers.', S_('m05', 1)), ('Who carries the risk?', S_('m05', 2), True)], 110), 0.3)
P_('fl_diamond', 'm06', 'v01', None, (1.03, 1.10), caps=[(C('m06', 0.3), S_('m06', 1, -0.1), 'head office carries ', 'the building', ''), (S_('m06', 1), C('m07', -0.3), 'you carry ', 'the people', ''),
                                                         (C('m07', 0.3), C('v01', -0.4), 'in a shop that never closes, ', 'the people are the expensive part', '')])

# ================= v: the answer =================
P_('fl_merritt', 'v01', 'v02', 'Merritt Island, Florida', (1.03, 1.09))
add(C('v02', -0.25), lot_parts(C('v02', -0.2), S_('v02', 0, 0.2), S_('v02', 1, 0.2), S_('v02', 2, 0.2),
                               [(C('v02', 0.1), S_('v02', 1, -0.1), 'not ', 'the land', ''), (S_('v02', 1), S_('v02', 2, -0.1), 'not ', 'the walls', ''),
                                (S_('v02', 2), C('v03', -0.3), 'not ', 'the machines', '')]), 0.3)
add(C('v03', -0.25), words_scene([('15 years of a shop that can’t close.', C('v03', 0.6)), ('A little under half of what it makes, before wages.', S_('v03', 1, 0.3), True)], 66), 0.3)
P_('ca_martinez', 'v04', 'v05', 'Martinez, California', (1.03, 1.09), caps=[(S_('v04', 1, 0.2), C('v05', -0.3), 'franchised stores in the US and Canada: ', '7,280', '')])
add(C('v05', -0.25), words_scene([('1   The supplier', C('v06', 0.2)), ('2   7-Eleven', C('v07', 0.1)), ('3   The staff', C('v08', 0.1)), ('4   You', C('v09', 0.6), True)], 96,
                                 sub=(C('v05', 0.3), 'the order in which everyone is paid')), 0.3)
_final = final_scene('front', TITLE, C('v10', -0.3), E_('v10', 2.4), 1.0, 1.1, (0.5, 0.5), (0.5, 0.48), 0.75)
add(C('v10', -0.3), with_caps(_final, [(C('v10', 0.2), E_('v10', 1.6), 'with whatever ', 'the night', ' leaves behind')], 930), 0.5)

Hs.SC.sort(key=lambda s: s[0])
draw = Hs.draw
if __name__ == '__main__':
    Hs.cli('sev')

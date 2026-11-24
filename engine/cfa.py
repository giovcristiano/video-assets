"""The Economics of Owning a Chick-fil-A (NomicsTube): scene list on the house library.
usage: cfa.py list | stills <t,t,...> <tag> [cols] | mid [a b] | render <a> <b> <out.mp4>"""
import sys
sys.path.insert(0, '/home/claude/eco/engine')
import house as Hs
from house import *
Hs.setup('/home/claude/eco/cfa/vo/marks.json', accent='#E51636', accent_text='#FF5468', on_accent='#F4EFE6', photo_prefix='c_')
from cfa_draw import *

DUR = Hs.DUR
TITLE = 'The economics of owning a Chick-fil-A'
usd = lambda v: f'${int(round(v / 100) * 100):,}'
usd50 = lambda v: f'${int(round(v / 50) * 50):,}'
usd1k = lambda v: f'${int(round(v / 1000) * 1000):,}'
fM2 = lambda v: f'${v:.2f}M'
fB1 = lambda v: f'${v:.1f}B'
pct0 = lambda v: f'{v:.0f}%'
pct2 = lambda v: f'{v:.2f}%'
fI = lambda v: f'{int(round(v)):,}'
const = lambda s: (lambda v: s)
GA = 'Cornelia, Georgia'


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


# ================= cold open =================
P_('fairlawn', 0.0, 'a02', 'Fairlawn, Ohio', (1.10, 1.03), (0.42, 0.5), (0.48, 0.5), xf=0)
add(C('a02', -0.25), numscene(C('a02', 2.2), [(C('a02', 2.3), C('a02', 3.9), 0, 9.16, fM2)],
                              [(C('a02', 4.2), 'average sales of one free-standing Chick-fil-A in the US, 2025')]), 0.3)
P_('q_savannah', 'a03', 'a04', 'Savannah, Georgia', (1.03, 1.08), caps=[(C('a03', 0.3), C('a04', -0.3), 'the average McDonald’s: ', '$4.06M', '')])
P_('closed', 'a04', 'a05', None, (1.05, 1.12), (0.5, 0.5), xf=0)
add(C('a05', -0.25), numscene(C('a05', 1.5), [(C('a05', 1.6), C('a05', 2.7), 0, 500000, usd1k)],
                              [(C('a05', 2.9), 'of your own cash, to open a McDonald’s')], 280), 0.3)
add(C('a06', -0.25), numscene(C('a06', 1.2), [(C('a06', 1.3), C('a06', 2.1), 0, 10000, usd)],
                              [(C('a06', 2.2), 'to become the operator of a Chick-fil-A')], 300), 0.3)
add(C('a07', -0.25), words_scene([('No loan.', C('a07', 0.0)), ('No land to buy.', S_('a07', 1)), ('No building to pay for.', S_('a07', 2))], 104), 0.3)
add(C('a08', -0.25), dots_scene(C('a08', -0.1), [(C('a10', 0.6), 'one')],
                                [(C('a08', 2.2), C('a09', -0.1), 'about ', '100,000', ' people apply every year'),
                                 (C('a09', 0.2), C('a10', -0.1), 'around ', '200', ' get a restaurant'),
                                 (C('a10', 0.5), C('a11', -0.3), '', '1 in 500', '')],
                                (C('a08', 3.0), 'as counted by a Chick-fil-A operator in 2026 · 1 in 500 is our arithmetic')), 0.3)
P_('corn6', 'a11', 'a12', GA, (1.03, 1.08), (0.5, 0.55))
add(C('a12', -0.25), words_scene([('You will never own', C('a12', 0.0)), ('the restaurant.', C('a12', 0.7), True)], 120), 0.3)
add(C('a13', -0.25), lot_parts(C('a13', -0.2), C('a13', 0.1), S_('a13', 1), S_('a13', 2),
                               [(C('a13', 0.1), S_('a13', 1, -0.1), 'not ', 'the land', ''), (S_('a13', 1), S_('a13', 2, -0.1), 'not ', 'the building', ''),
                                (S_('a13', 2), C('a14', -0.3), 'not even ', 'the fryers', '')]), 0.3)
P_('bluemau', 'a14', E_('a14', 0.9), None, (1.04, 1.10), (0.5, 0.5), (0.5, 0.46))
add(E_('a14', 0.9), title_scene('cleveland', [['The', 'economics', 'of'], ['owning', 'a', 'Chick-fil-A']], E_('a14', 0.9), C('b01', -0.3),
                                1.02, 1.07, (0.4, 0.4), (0.42, 0.4), 0.8), 0.5)

# ================= b: the money going in =================
P_('stpaul', 'b01', 'b02', 'West St. Paul, Minnesota', (1.03, 1.08), (0.45, 0.5), xf=0.5)
add(C('b02', -0.25), ledger_scene('What an operator pays at signing', [('Paid when you sign', '$10,000', C('b02', 0.6)),
                                                                     ('of which: the franchise fee', '$5,000', C('b03', 0.3)),
                                                                     ('of which: a deposit, returned when you leave', '$5,000', S_('b03', 1, 0.3))],
                                  C('b02', -0.15), mark=(2, S_('b03', 2, 0.2)), cw=1340, foot=(C('b03', 0.6), 'Chick-fil-A franchise disclosure document, 2024')), 0.3)
P_('panama', 'b04', 'b05', 'Panama City, Florida', (1.03, 1.08), (0.5, 0.5))
add(C('b05', -0.25), lot_parts(C('b05', -0.2), S_('b05', 1, 0.3), S_('b05', 2, 0.3), S_('b05', 3, 0.3),
                               [(C('b05', 0.1), S_('b05', 1, -0.1), 'Chick-fil-A ', 'picks the site', ''),
                                (S_('b05', 1), S_('b05', 2, -0.1), 'buys or leases ', 'the land', ''),
                                (S_('b05', 2), S_('b05', 3, -0.1), 'builds ', 'the restaurant', ''),
                                (S_('b05', 3), C('b06', -0.1), 'fits out ', 'the kitchen', ''),
                                (C('b06', 0.1), C('b07', -0.3), 'and ', 'keeps', ' all of it')]), 0.3)
P_('corn5', 'b07', 'b08', GA, (1.03, 1.09), (0.5, 0.55),
   caps=[(C('b07', 0.1), S_('b07', 1, -0.1), 'you ', 'sublease', ' the building'), (S_('b07', 1), C('b08', -0.3), 'you ', 'rent', ' the equipment')])
P_('shanahan', 'b08', S_('b08', 1, -0.2), None, (1.04, 1.10), (0.5, 0.6))
add(S_('b08', 1, -0.2), pair_scene(S_('b08', 1, -0.2), (S_('b08', 1, 1.0), S_('b08', 1, 1.8), 22950, usd50, None), (S_('b08', 1, 2.0), S_('b08', 1, 2.9), 107000, usd1k, None),
                                   170, line=(S_('b08', 1, 3.2), 'of food and packaging: the opening stock, and the operator’s first bill'),
                                   foot=(S_('b08', 1, 3.6), 'Franchise disclosure document, 2026')), 0.3)
P_('q_brunswick', 'b09', 'b10', 'Brunswick, Georgia', (1.03, 1.07), (0.4, 0.4))
add(C('b10', -0.25), pair_scene(C('b10', -0.2), (C('b10', 2.2), C('b10', 3.0), 1.47, fM2, None), (C('b10', 3.3), C('b10', 4.1), 2.81, fM2, None),
                                line=(C('b10', 4.4), 'to open one new McDonald’s: paid by its owner')), 0.3)
P_('orl_hq', 'b11', 'b12', 'Orlando, Florida', (1.02, 1.08), (0.5, 0.55))
P_('atl1', 'b12', 'b13', 'Atlanta, Georgia', (1.03, 1.08), (0.5, 0.45), xf=0)
P_('valdosta', 'b13', 'b14', 'Valdosta, Georgia', (1.03, 1.09), (0.55, 0.5))
P_('m01229', 'b14', 'c01', None, (1.05, 1.12), (0.45, 0.45), xf=0)

# ================= c: the split =================
P_('corn1', 'c01', 'c02', GA, (1.03, 1.08), (0.5, 0.55), xf=0.5)
add(C('c02', -0.25), numscene(C('c02', 0.6), [(C('c02', 0.7), C('c02', 1.5), 0, 15, pct0)],
                              [(C('c02', 1.6), 'of sales, to Chick-fil-A, every month'), (C('c03', 0.2), 'of every dollar through the till: not of profit')], 330), 0.3)
add(C('c03b', -0.25), numscene(C('c03b', 1.4), [(C('c03b', 1.5), C('c03b', 2.3), 0, 5000, usd)],
                               [(C('c03b', 2.5), 'a month to rent the kitchen equipment: counted inside the 15%')], 300,
                               foot=(C('c03b', 2.9), 'free-standing restaurant · franchise disclosure document, 2024')), 0.3)
add(C('c04', -0.25), numscene(C('c04', 2.0), [(C('c04', 2.1), C('c04', 2.7), 0, 5, pct0)], [(C('c04', 0.3), 'the royalty on a new McDonald’s restaurant')], 330), 0.3)
add(C('c05', -0.25), words_scene([('Food', S_('c05', 1)), ('Wages', S_('c05', 2)), ('Rent', S_('c05', 3), True)], 120,
                                 sub=(S_('c05', 4, 0.2), 'paid to Chick-fil-A: it is also the landlord')), 0.3)
add(C('c06', -0.25), pair_scene(C('c06', -0.2), (C('c06', 2.0), C('c06', 2.8), 2725, lambda v: f'${int(v):,}', None), (C('c06', 3.9), C('c06', 4.8), 96285, lambda v: f'${int(v):,}', None),
                                170, line=(C('c06', 0.4), 'a month in rent for a Chick-fil-A restaurant'), foot=(C('c06', 1.0), 'Franchise disclosure document, 2025')), 0.3)
P_('truck2', 'c07', 'c08', None, (1.04, 1.10), (0.5, 0.55))
add(C('c08', -0.25), numscene(C('c08', 2.3), [(C('c08', 2.4), C('c08', 3.4), 0, 3.25, pct2), (S_('c08', 1, 2.2), S_('c08', 1, 3.0), 3.25, 0, pct2)],
                              [(C('c08', 3.6), 'of sales: the advertising charge the contract allows'),
                               (S_('c08', 1, 2.3), 'what Chick-fil-A has charged since 1989')], 300, foot=(C('c08', 4.0), 'Franchise disclosure document, 2024')), 0.3)
add(C('c09', -0.25), numscene(S_('c09', 1, 0.2), [(S_('c09', 1, 0.3), S_('c09', 1, 1.1), 0, 50, pct0)],
                              [(C('c09', 0.2), 'the second thing the operator owes'), (S_('c09', 1, 1.2), 'of whatever is left'), (C('c10', 0.2), 'half of the profit, every month')], 330), 0.3)
P_('thomasville', 'c11', 'c12', 'Thomasville, Georgia', (1.03, 1.09), (0.5, 0.5),
   caps=[(S_('c11', 1, 0.1), C('c12', -0.3), 'so here is ', 'an example', '')])
add(C('c12', -0.3), split_scene(dict(bar=C('c12', 0.9), costs=C('c13', 0.6), left=C('c13', 3.6), assume=S_('c13', 1, 0.2), n183=C('c14', 0.6),
                                     fee=C('c15', 0.5), n137=S_('c15', 1, 0.1), rest=C('c16', 0.1), halves=C('c17', 0.1), cfa_half=C('c18', 0.2),
                                     op_half=S_('c18', 1, 0.1), totals=C('c19', 0.2), t_ho=C('c20', 0.2), t_op=C('c21', 0.2),
                                     seven=C('c22', 0.3), end=C('c23', -0.3))), 0.35)
add(C('c23', -0.25), pair_scene(C('c23', -0.2), (C('c23', 3.3), C('c23', 4.1), 200000, usd1k, None), (C('c23', 4.5), C('c23', 5.2), 300000, usd1k, None),
                                170, line=(C('c23', 0.3), 'a year: outside estimates of what an operator makes'),
                                foot=(C('c23b', 0.2), 'Chick-fil-A does not publish what operators earn')), 0.3)
add(C('c24', -0.25), numscene(S_('c24', 1, 1.2), [(S_('c24', 1, 1.3), S_('c24', 1, 2.1), 0, 2.5, lambda v: f'{v:.1f}¢'), (C('c25', 0.9), C('c25', 1.6), 2.5, 11, lambda v: f'{v:.0f}¢')],
                              [(C('c24', 0.3), 'a very good income'), (S_('c24', 1, 1.1), 'of every dollar sold, in our example'),
                               (C('c25', 0.9), 'of every dollar, for a McDonald’s owner, before the loan')], 330), 0.3)
P_('corn7', 'c26', 'c27', GA, (1.03, 1.08), (0.5, 0.55))
add(C('c27', -0.25), numscene(C('c27', 2.9), [(C('c27', 3.0), C('c27', 3.9), 0, 91600, usd)], [(C('c27', 0.4), '1% of sales, in a restaurant this size')], 300,
                              foot=(C('c27', 3.4), 'our arithmetic')), 0.3)
P_('nuggets1', 'c28', 'c29', None, (1.04, 1.12), (0.5, 0.5),
   caps=[(C('c28', 0.1), S_('c28', 1, -0.1), 'waste a little ', 'less chicken', ''), (S_('c28', 1), S_('c28', 2, -0.1), 'plan the shifts ', 'a little better', ''),
         (S_('c28', 2), C('c29', -0.3), 'find that ', '1%', '')])
add(C('c29', -0.25), numscene(S_('c29', 1, 0.1), [(S_('c29', 1, 0.2), S_('c29', 1, 1.0), 0, 45800, usd)], [(C('c29', 0.2), 'half of it is the operator’s'),
                                                                                                         (S_('c29', 1, 1.2), 'a year, for the operator')], 300), 0.3)
P_('griffin', 'c30', 'd01', 'Griffin, Georgia', (1.03, 1.10), (0.5, 0.5), (0.48, 0.5))

# ================= d: you never own it =================
P_('contract', 'd01', 'd02', None, (1.04, 1.12), (0.45, 0.55), xf=0.5)
add(C('d02', -0.25), term_scene(dict(t0=C('d02', -0.2), dec=C('d02', 1.2), renew=C('d03', 0.3), notice=C('d04', 0.2), reason=C('d05', 0.1),
                                     sameday=C('d05b', 0.0), mcd=C('d06', 0.1), end=C('d07', -0.3))), 0.3)
add(C('d07', -0.25), words_scene([('You cannot sell it.', C('d07', 0.0)), ('There is nothing to sell.', S_('d07', 1), True)], 104), 0.3)
add(C('d08', -0.25), words_scene([('You cannot leave it', C('d08', 0.0)), ('to your children.', C('d08', 0.5))], 104,
                                 sub=(S_('d08', 1, 0.2), 'if the operator dies, the agreement ends')), 0.3)


def sc_zero(c, t):
    stage(c, t)
    la = eo(pr(t, C('d09', 0.4), 0.6))
    small_line(c, 'restaurants sold from one operator to another: 2021, 2022 and 2023', 722, la)
    a = eo(pr(t, E_('d09', -0.75), 0.4))
    num_draw(c, '0', W / 2, 600 + 12 * (1 - a), 340, a, settle(t, E_('d09', -0.4)), color=Hs.ACC_T)
    note(c, t, 'Franchise disclosure document, 2024, Item 20', C('d09', 1.0))


add(C('d09', -0.25), sc_zero, 0.3)
add(C('d09b', -0.25), pair_scene(C('d09b', -0.2), (S_('d09b', 1, 1.0), S_('d09b', 1, 1.7), 84, fI, 'went back to head office'),
                                 (S_('d09b', 2, 1.3), S_('d09b', 2, 2.0), 93, fI, 'handed to operators'), 230, dash=False,
                                 line=(C('d09b', 0.4), 'Chick-fil-A restaurants, 2023'), foot=(C('d09b', 1.0), 'Franchise disclosure document, 2024, Item 20')), 0.3)
add(C('d10', -0.25), quote_scene(['“It just goes back into the', 'hands of Chick-fil-A.”'], 1, 'hands of Chick-fil-A', 'Julian Good',
                                 'Chick-fil-A operator, St. Charles, Illinois', C('d11', -0.1), C('d11', 1.0), C('d10', 0.5), 92,
                                 role2='on the Founder Talk podcast, as reported by Fox News, 2026'), 0.3)
add(C('d12', -0.25), near_scene(C('d12', -0.2), S_('d12', 1, 1.6), [(C('d12', 0.2), S_('d12', 1, -0.1), 'you get ', 'no territory', ''),
                                                                    (S_('d12', 1, 0.2), C('d13', -0.3), 'another one can open down the road: ', 'it owes you nothing', '')]), 0.3)
add(C('d13', -0.25), words_scene([('No business on the side.', C('d13', 0.0)), ('Your full time.', S_('d13', 1, 1.6), True), ('Your best efforts.', S_('d13', 1, 2.3), True)], 96), 0.3)
add(C('d14', -0.25), words_scene([('1 year. 5 miles.', C('d14', 1.0))], 130,
                                 sub=(C('d14', 1.6), 'after you leave: no rival fast-food restaurant, for a year, within 5 miles')), 0.3)
add(C('d15', -0.25), week_scene(C('d15', -0.2), S_('d15', 1, 0.4), [(S_('d15', 1, 0.2), S_('d15', 1, 2.0), 'open on a ', 'Sunday', ' or on Christmas Day'),
                                                                  (S_('d15', 1, 2.1), C('d16', -0.3), 'and the agreement ', 'can be ended', '')],
                                foot=(C('d15', 1.0), 'Franchise disclosure document, 2024, Item 17')), 0.3)
add(C('d16', -0.25), words_scene([('$10,000 does not buy', C('d16', 0.0)), ('a restaurant.', C('d16', 1.3)), ('It buys a seat.', C('d17', 0.0), True)], 104), 0.3)

# ================= e: where the deal came from =================
P_('atl3', 'e01', E_('e01', -1.2), None, (1.03, 1.10), (0.5, 0.5), xf=0.5)
add(E_('e01', -1.2), date_scene('1946', E_('e01', -1.0)), 0.3)
P_('hapeville', 'e02', 'e03', 'Hapeville, Georgia', (1.03, 1.08), (0.45, 0.5))
P_('dwarf2', 'e03', 'e03b', 'Hapeville, Georgia · the Dwarf House, where the Dwarf Grill stood', (1.03, 1.09), (0.55, 0.5), xf=0,
   caps=[(S_('e03', 1, 0.1), C('e03b', -0.3), 'Truett and Ben Cathy open ', 'the Dwarf Grill', '')])
add(C('e03b', -0.25), pair_scene(C('e03b', -0.2), (C('e03b', 1.0), C('e03b', 1.8), 4000, usd, 'their own money'), (C('e03b', 4.3), C('e03b', 5.1), 6600, usd, 'a bank loan'),
                                 190, dash=False, line=(C('e03b', 2.2), 'some of it from selling Truett’s car')), 0.3)
P_('dwarfdoor', 'e04', 'e05', 'Hapeville, Georgia', (1.04, 1.10), (0.6, 0.5), caps=[(C('e04', 0.3), C('e05', -0.3), '', '10 stools', ' and 4 booths')])
add(C('e05', -0.25), numscene(C('e05', 1.4), [(C('e05', 1.5), C('e05', 2.4), 0, 58.2, lambda v: f'${v:.2f}')], [(C('e05', 2.6), 'taken on the first day, 23 May 1946')], 320), 0.3)
add(C('e06', -0.25), week_scene(C('e06', -0.2), C('e07', 0.3), [(C('e06', 0.4), C('e07', -0.1), 'open ', '24 hours a day', ', 6 days a week'),
                                                              (C('e07', 0.3), C('e07b', -0.3), 'Sundays: ', 'shut', ', from the first week')], sub6='24 h'), 0.3)
add(C('e07b', -0.25), date_scene('1949', C('e07b', 0.0), 'Ben Cathy is killed in a plane crash. Truett carries on without him.', C('e07b', 1.2)), 0.3)
P_('fp1', 'e07c', 'e08', 'Forest Park, Georgia', (1.03, 1.08), (0.5, 0.55), caps=[(C('e07c', 0.2), C('e08', -0.3), '1951: ', 'a second diner', '')])
P_('sandwich', 'e08', 'e09', None, (1.02, 1.10), (0.55, 0.5),
   caps=[(S_('e08', 1, 0.1), C('e09', -0.3), 'boneless breast · pressure-fried · buttered bun · ', '2 pickles', '')])
add(C('e09', -0.25), date_scene('1963', C('e09', 0.0), 'the name is registered: Chick-fil-A · the A, the company says, for grade A', C('e09', 1.6)), 0.3)
add(C('e09b', -0.25), date_scene('1964', C('e09b', 0.0), 'the recipe is settled', C('e09b', 1.0)), 0.3)
add(C('e10', -0.25), numscene(S_('e10', 1, 0.6), [(S_('e10', 1, 0.7), S_('e10', 1, 1.5), 0, 50, lambda v: f'{int(v)}+')],
                              [(C('e10', 0.2), 'at first, he licenses the sandwich'), (S_('e10', 1, 1.7), 'other restaurants selling it, 1964 to 1967')], 320), 0.3)
P_('astro1', S_('e10', 2, -0.2), 'e11', 'The Astrodome, Houston, Texas', (1.03, 1.08), (0.5, 0.5))
P_('greenbriar', 'e11', 'e13', 'Greenbriar Mall, Atlanta', (1.03, 1.09), (0.5, 0.5),
   caps=[(C('e11', 0.8), C('e13', -0.3), 'November 1967: ', 'the first Chick-fil-A', ', a counter inside the mall')])
add(C('e13', -0.25), name_scene('Doris Williams', 'the first Chick-fil-A operator, 1967 · she had been running a school cafeteria', C('e13', 0.4), C('e13', 1.5), 150), 0.3)
add(C('e14', -0.25), ledger_scene('The operator’s deal, as Truett Cathy described it in 1997',
                                  [('The operator puts in, and gets back on leaving', '$5,000', S_('e14', 1, 0.8)),
                                   ('The company takes, out of sales', '15%', C('e15', 1.2)),
                                   ('What is left is split', '50 / 50', S_('e15', 1, 1.0))], C('e14', -0.15), mark=(2, S_('e15', 1, 1.6)), cw=1360,
                                  foot=(C('e14', 0.8), 'QSR magazine interview, 1997')), 0.3)
P_('valmall', 'e16', 'e18', 'Valdosta Mall, Georgia', (1.03, 1.10), (0.4, 0.5), (0.36, 0.5),
   caps=[(S_('e16', 1, 0.1), C('e17', -0.2), 'a steady job, no capital: ', 'a business of their own', ''),
         (C('e17', 0.1), C('e18', -0.3), 'half the profit: ', 'every reason to chase it', '')])
add(C('e18', -0.25), pair_scene(C('e18', -0.2), (C('e18', 3.2), C('e18', 4.0), 82000, usd1k, 'average operator, 1997'),
                                (S_('e18', 1, 1.6), S_('e18', 1, 2.4), 30000, usd1k, 'guaranteed minimum'), 180, dash=False,
                                line=(C('e18', 0.4), 'a year, as Truett Cathy told QSR magazine')), 0.3)

# ================= f: growth =================
P_('fc2', 'f01', 'f02', 'Christiana Mall food court', (1.03, 1.08), (0.4, 0.5), xf=0.5)
add(C('f02', -0.25), date_scene('1982', C('f02', 0.3)), 0.3)
P_('sandwiches', 'f03', 'f04', None, (1.04, 1.10), (0.5, 0.55),
   caps=[(C('f03', 0.1), S_('f03', 1, -0.1), 'rivals launch ', 'chicken sandwiches', ' of their own'), (S_('f03', 1), S_('f03', 2, -0.1), 'sales ', 'fall', ''),
         (S_('f03', 2), C('f04', -0.3), 'the price of chicken ', 'rises', '')])
P_('hq', 'f04', 'f05', 'Chick-fil-A headquarters, Atlanta', (1.02, 1.07), (0.5, 0.5),
   caps=[(C('f04', 1.6), C('f05', -0.3), 'a new ', '$10 million', ' headquarters')])
add(C('f05', -0.25), words_scene([('A statement of purpose', C('f05', 2.2))], 100, sub=(C('f05', 0.3), 'the 8-person executive committee, Truett Cathy included, 1982')), 0.3)
add(S_('f05', 1, -0.2), product('nuggets2', S_('f05', 1, -0.2), C('f06', -0.25), 3840 / 2880, 'Chicken nuggets: on the menu since 1982', (0.80, 0.88)), 0.3)
add(C('f06', -0.25), numscene(C('f06', 0.9), [(C('f06', 1.0), C('f06', 1.9), 0, 36, lambda v: f'+{v:.0f}%')], [(C('f06', 2.1), 'sales, the following year')], 320), 0.3)
P_('dead2', 'f07', 'f08', None, (1.03, 1.09), (0.5, 0.5))
add(C('f08', -0.25), date_scene('1986', C('f08', 0.5), 'the first free-standing Chick-fil-A: North Druid Hills Road, Atlanta', C('f08', 2.0)), 0.3)
P_('luau', 'f09', 'f09b', None, (1.03, 1.09), (0.55, 0.5), caps=[(C('f09', 0.2), C('f09b', -0.3), '1993: the first that is ', 'drive-through only', '')])
P_('truck', 'f09b', 'f10', None, (1.05, 1.12), (0.6, 0.6), caps=[(C('f09b', 0.2), C('f10', -0.3), '1995: ', 'cows', ' on Atlanta billboards')])
add(C('f10', -0.25), numscene(C('f10', 1.2), [(C('f10', 1.3), C('f10', 2.3), 0, 757, fI), (C('f11', 2.2), C('f11', 3.4), 757, 3287, fI)],
                              [(C('f10', 2.5), 'Chick-fil-A restaurants, 1997'), (C('f11', 2.1), 'Chick-fil-A restaurants in the United States, end of 2025')], 300), 0.3)
add(C('f12', -0.25), lot_parts(C('f12', -0.2), S_('f12', 1, 0.1), S_('f12', 1, 0.3), S_('f12', 1, 0.5),
                               [(C('f12', 0.1), S_('f12', 1, -0.1), 'the deal has ', 'barely moved', ''), (S_('f12', 1), S_('f12', 2, -0.1), 'head office ', 'builds', ''),
                                (S_('f12', 2), S_('f12', 3, -0.1), 'the operator ', 'runs', ''), (S_('f12', 3), C('g01', -0.5), 'they ', 'split', '')]), 0.3)

# ================= g: the machine today =================
P_('cornx2', 'g01', 'g02', GA, (1.03, 1.08), (0.5, 0.5), xf=0.5)
add(C('g02', -0.25), numscene(C('g02', 1.7), [(C('g02', 1.8), C('g02', 3.0), 0, 23.9, fB1)], [(C('g02', 3.3), 'spent at Chick-fil-A in the United States, 2025')], 320), 0.3)
add(C('g03', -0.25), chains_scene(dict(t0=C('g03', -0.1), n_mcd=C('g04', 0.9), n_sbux=S_('g04', 1, 0.5), n_cfa=C('g05', 0.6), pop=C('g06', 0.1))), 0.3)
P_('hillsboro', 'g07', 'g08', 'Hillsboro, Oregon', (1.03, 1.08), (0.5, 0.5))
add(C('g08', -0.25), numscene(C('g08', 1.3), [(C('g08', 1.4), C('g08', 2.1), 0, 310, fI), (C('g09', 3.2), C('g09', 4.2), 0, 29500, usd), (C('g10', 1.2), C('g10', 1.9), 29500, 11000, usd)],
                              [(C('g08', 2.3), 'days open a year: closed on Sundays, Thanksgiving and Christmas'), (C('g09', 3.1), 'a day, at the average free-standing Chick-fil-A'),
                               (C('g10', 1.1), 'a day, at the average McDonald’s')], 300, foot=(C('g09', 3.6), 'our arithmetic')), 0.3)
P_('manteca', 'g11', 'g11b', 'Manteca, California', (1.10, 1.18), (0.62, 0.6), (0.66, 0.62),
   caps=[(S_('g11', 1, 0.2), C('g11b', -0.3), 'about ', '60%', ' of sales go out through the drive-through (2024)')])
add(C('g11b', -0.25), pair_scene(C('g11b', -0.2), (S_('g11b', 1, 1.0), S_('g11b', 1, 1.8), 4.74, lambda v: f'{v:.2f}', 'Chick-fil-A'),
                                 (S_('g11b', 2, 0.6), S_('g11b', 2, 1.0), 2, const('<2'), 'KFC'), 240, dash=False,
                                 line=(C('g11b', 0.4), 'cars waiting in line, on average'), foot=(C('g11b', 1.0), 'annual drive-thru study, 2022, as reported by Fortune')), 0.3)
add(C('g11c', -0.25), pair_scene(C('g11c', -0.2), (S_('g11c', 1, 1.0), S_('g11c', 1, 1.7), 91, pct0, 'Chick-fil-A'),
                                 (S_('g11c', 2, 1.2), S_('g11c', 2, 1.8), 79, pct0, 'the next best chain'), 240, dash=False,
                                 line=(C('g11c', 0.4), 'visits rated friendly'), foot=(C('g11c', 1.0), 'QSR Drive-Thru Report, 2023')), 0.3)
P_('tally', 'g12', 'g13', 'Tallahassee, Florida', (1.03, 1.09), (0.5, 0.55))
P_('drone', 'g13', 'g14', None, (1.03, 1.10), (0.5, 0.45), xf=0,
   caps=[(C('g13', 0.8), C('g14', -0.3), '“Film Studies”: ', 'drones', ' over the drive-through, since 2020')])
P_('rockford', 'g14', 'g15', 'Rockford, Illinois', (1.03, 1.08), (0.5, 0.5),
   caps=[(C('g14', 1.6), C('g15', -0.3), 'drive-through sales ', 'up by half', ' after a visit (2022)')])
P_('kop', 'g15', 'g16', 'King of Prussia, Pennsylvania', (1.03, 1.07), (0.5, 0.5))
add(C('g16', -0.25), pair_scene(C('g16', -0.2), (C('g16', 1.9), C('g16', 2.5), 9, fI, 'McDonald’s franchisee, on average'),
                                (C('g17', 2.4), C('g17', 2.8), 1, fI, 'most Chick-fil-A operators'), 300, dash=False, gap=520,
                                line=(C('g16', 0.4), 'restaurants each'), foot=(C('g17', 0.4), 'more than 8 in 10 Chick-fil-A operators run one restaurant')), 0.3)
add(C('g17b', -0.25), numscene(C('g17b', 2.0), [(C('g17b', 2.1), C('g17b', 2.9), 0, 5000, usd)],
                               [(C('g17b', 0.3), 'a few are offered a second restaurant'), (C('g17b', 3.0), 'the fee for a second restaurant'),
                                (S_('g17b', 1, 0.3), 'Chick-fil-A is under no obligation to offer one, and may never do so')], 300,
                               foot=(S_('g17b', 1, 0.8), 'Franchise disclosure document, 2024')), 0.3)
P_('cranberry', 'g17c', 'g17d', 'Cranberry Township, Pennsylvania', (1.03, 1.08), (0.5, 0.5),
   caps=[(C('g17c', 0.2), S_('g17c', 1, -0.1), 'the crew works for ', 'the operator', ''), (S_('g17c', 1), C('g17d', -0.3), 'who ', 'hires, pays', ' and sets the shifts')])
add(C('g17d', -0.25), numscene(S_('g17d', 1, 0.8), [(S_('g17d', 1, 0.9), S_('g17d', 1, 1.9), 0, 191, lambda v: f'${v:.0f}M')],
                               [(C('g17d', 0.2), 'head office adds scholarships'), (S_('g17d', 1, 2.0), 'in scholarships for restaurant staff, by 2024')], 320), 0.3)
add(C('g18', -0.25), words_scene([('1 restaurant.', C('g18', 0.0)), ('1 operator.', S_('g18', 1)), ('In the building.', S_('g18', 2), True)], 110), 0.3)

# ================= h: nobody runs the average =================
P_('shallotte', 'h01', 'h02', 'Shallotte, North Carolina', (1.03, 1.10), (0.5, 0.55), xf=0.5,
   caps=[(C('h01', 0.3), S_('h01', 1, -0.1), '', '$9.16 million', ' is an average')])
add(C('h02', -0.25), range_scene(dict(t0=C('h02', -0.2), top=C('h02', 2.6), low=C('h03', 0.3), third_hi=C('h04', 0.1), third_lo=S_('h04', 1, 0.0),
                                      half=C('h04b', 0.1), end=C('h05', -0.3))), 0.3)
P_('clevmall', 'h05', 'h07', 'Cleveland County Mall, North Carolina', (1.03, 1.10), (0.5, 0.5), (0.46, 0.5),
   caps=[(C('h06', 0.2), S_('h06', 1, -0.1), 'still ', '201', ' inside shopping malls'), (S_('h06', 1), S_('h06', 2, -0.1), 'they averaged ', '$4.58 million', ''),
         (S_('h06', 2), C('h07', -0.3), 'half of them made less than ', '$3.4 million', '')])
P_('wilson', 'h07', 'h08', 'Wilson, North Carolina', (1.03, 1.09), (0.5, 0.55),
   caps=[(C('h07', 0.2), S_('h07', 1, -0.1), 'the terms are ', 'the same', ' in every one'), (S_('h07', 1), C('h08', -0.3), 'the operator’s half just gets ', 'smaller', '')])
P_('yucaipa', 'h08', 'h09', 'Yucaipa, California', (1.03, 1.08), (0.5, 0.5), xf=0)
add(C('h09', -0.25), numscene(C('h09', 0.9), [(C('h09', 1.0), C('h09', 1.9), 0, 425, fI)], [(C('h09', 2.1), 'counters run under licence, outside the operator system')], 320), 0.3)
P_('campus', S_('h09', 1, -0.2), S_('h09', 2, 0.9), None, (1.03, 1.08), (0.5, 0.5),
   caps=[(S_('h09', 1, 0.0), S_('h09', 2, 0.8), 'on campuses, in hospitals, ', 'in airports', '')])
P_('airport', S_('h09', 2, 0.9), 'h10', None, (1.03, 1.08), (0.5, 0.5), xf=0,
   caps=[(S_('h09', 2, 1.0), C('h10', -0.3), 'run by ', 'food-service companies', '')])
add(C('h10', -0.25), numscene(C('h10', 1.6), [(C('h10', 1.7), C('h10', 2.5), 0, 1.4, lambda v: f'${v:.1f}M')], [(C('h10', 2.7), 'a year: just under this, at the average campus counter')], 320), 0.3)
add(C('h11', -0.25), words_scene([('December 2025', C('h11', 0.1))], 120, sub=(C('h11', 1.6), 'many licensed counters to pass to operators over the next few years')), 0.3)
P_('atlair', S_('h11', 1, -0.2), 'h12', 'Hartsfield-Jackson Atlanta International Airport', (1.03, 1.08), (0.5, 0.5),
   caps=[(S_('h11', 1, 0.1), C('h12', -0.3), 'the airports ', 'stay as they are', '')])
add(C('h12', -0.25), words_scene([('More seats.', C('h12', 0.0)), ('Same contract.', S_('h12', 1), True)], 120), 0.3)

# ================= i: Sunday =================
P_('miamicentral', 'i01', 'i02', 'MiamiCentral Station, Miami', (1.25, 1.5), (0.3, 0.6), (0.34, 0.7), xf=0.5)
add(C('i02', -0.25), week_scene(C('i02', -0.2), C('i02', 1.2), [(C('i02', 1.2), C('i03', -0.3), 'closed on Sundays ', 'since 1946', '')]), 0.3)
add(C('i03', -0.25), numscene(C('i03', 2.6), [(C('i03', 2.7), C('i03', 3.7), 0, 1.2, fB1)],
                              [(C('i03', 0.3), 'in 2019, analysts put a price on it'), (C('i03', 3.9), 'of sales a year, lost to Sundays: a 2019 estimate'),
                               (S_('i03', 1, 0.1), 'of sales a year, lost to Sundays: at least')], 320), 0.3)
add(C('i04', -0.25), numscene(C('i04', 0.1), [(C('i04', 0.2), C('i04', 1.7), 12.2, 23.9, fB1)], [(C('i04', 0.2), 'US sales: $12.2 billion in 2019, $23.9 billion in 2025')], 320), 0.3)
add(C('i05', -0.25), numscene(S_('i05', 1, 2.6), [(S_('i05', 1, 2.7), S_('i05', 1, 3.6), 0, 4, lambda v: f'${v:.0f}B')],
                              [(C('i05', 0.3), 'Fortune, October 2026: 1 more day a week, at the same pace'),
                               (C('i06', 0.3), 'Fortune’s own caveat: a seventh day would not add a full sixth')], 320,
                              foot=(S_('i05', 1, 3.0), 'a ceiling, not a forecast')), 0.3)
add(C('i07', -0.25), with_caps(name_scene('Andrew Cathy', 'chief executive, and the founder’s grandson', C('i07', 0.8), C('i07', 1.9), 150),
                               [(S_('i07', 1, 0.2), C('i08', -0.3), 'October 2026: says he has ', 'never run the numbers', '')], 900), 0.3)
add(C('i08', -0.25), week_scene(C('i08', -0.2), S_('i08', 1, 0.6), [(S_('i08', 1, 0.2), S_('i08', 2, -0.1), 'operators get ', '1 full day', ' with their families'),
                                                                  (S_('i08', 2, 0.1), C('i09', -0.3), 'a steady home, he said, makes for ', 'better work', '')],
                                mode='gift', foot=(C('i08', 1.0), 'Truett Cathy, interviewed by QSR magazine, 1997')), 0.3)
add(C('i09', -0.25), dots_scene(C('i09', -0.1), [(C('i10', 1.4), 'one')],
                                [(C('i10', 0.2), S_('i10', 1, -0.1), 'choosing from ', '100,000', ' applicants'),
                                 (S_('i10', 1, 0.2), C('i11', -0.3), 'a guaranteed day off, every week: ', 'part of the offer', '')]), 0.3)
add(C('i11', -0.25), pair_scene(C('i11', -0.2), (C('i12', 0.1), C('i12', 1.0), 9.16, fM2, 'Chick-fil-A · 6 days a week'),
                                (S_('i12', 1, 1.6), S_('i12', 1, 2.4), 4.09, fM2, 'McDonald’s · 7 days a week'), 210, dash=False,
                                line=(C('i11', 0.3), 'average sales of one restaurant, 2025'), foot=(C('i12', 0.5), 'free-standing Chick-fil-A (disclosure document) · McDonald’s (QSR 50)')), 0.3)

# ================= j: the other side of the table =================
P_('atl2', 'j01', 'j02', 'Atlanta, Georgia', (1.03, 1.08), (0.5, 0.5), xf=0.5)
add(C('j02', -0.25), words_scene([('A private company.', C('j02', 0.0)), ('One family, since 1946.', S_('j02', 1), True)], 104), 0.3)
add(C('j03', -0.25), three_scene([('Truett Cathy', 'the founder · until 2013', C('j03', 0.0)), ('Dan Cathy', 'his son', S_('j03', 1)),
                                  ('Andrew Cathy', 'his grandson · since November 2021', S_('j03', 2))]), 0.3)
P_('contract', 'j04', 'j05', None, (1.10, 1.03), (0.5, 0.5),
   caps=[(C('j04', 0.2), S_('j04', 1, -0.1), 'private companies ', 'publish no accounts', ''),
         (S_('j04', 1, 0.2), C('j05', -0.3), 'but anyone selling franchises must ', 'file a disclosure', '')])
add(C('j05', -0.25), numscene(C('j05', 3.0), [(C('j05', 3.1), C('j05', 4.2), 0, 10.3, fB1), (C('j07', 1.2), C('j07', 2.1), 10.3, 1.05, lambda v: f'${v:.2f}B')],
                              [(C('j05', 0.3), 'Chick-fil-A’s own revenue, 2025'), (S_('j05', 1, 0.1), 'Chick-fil-A’s own revenue, 2025: up 14% in a year'),
                               (C('j06', 0.2), 'up 14%, while sales in its restaurants grew 5.2%'), (C('j07', 1.1), 'net income, 2025, as reported from its filing')], 320), 0.3)
add(C('j08', -0.25), capture_scene(dict(t0=C('j08', -0.1), spent=S_('j08', 1, 0.2), booked=S_('j08', 2, 0.2), c43=C('j09', 0.6), mcd=C('j10', 0.2), end=C('j10b', -0.3))), 0.3)
add(C('j10b', -0.25), numscene(C('j10b', 3.0), [(C('j10b', 3.1), C('j10b', 4.0), 0, 3.15, fM2)], [(C('j10b', 0.3), 'spread across every Chick-fil-A in the country'),
                                                                                              (C('j10b', 4.2), 'of company revenue for each restaurant')], 320,
                               foot=(C('j10b', 3.5), '$10.34 billion ÷ 3,287 restaurants · our arithmetic')), 0.3)
add(C('j11', -0.25), lot_parts(C('j11', -0.2), S_('j11', 1, 0.2), S_('j11', 1, 0.6), S_('j11', 1, 1.9),
                               [(C('j11', 0.2), S_('j11', 1, -0.1), 'not the ', 'same kind', ' of money'), (S_('j11', 1, 0.1), S_('j11', 1, 1.6), 'it owns ', 'the buildings', ''),
                                (S_('j11', 1, 1.7), S_('j11', 1, 2.8), 'rents out ', 'the kitchens', ''), (S_('j11', 1, 2.9), C('j12', -0.3), 'and takes ', 'half the profit', '')]), 0.3)
add(C('j12', -0.25), ledger_scene('Chick-fil-A’s revenue, 2025', [('Fees and profit share from operators', '$4.7B', C('j12', 2.3)), ('Rent from operators', '$1.7B', S_('j12', 1, 0.6)), ('Everything else', '$4.0B', S_('j12', 1, 1.4))],
                                  C('j12', -0.15), total=('All revenue', '$10.3B', C('j12', 0.3)), cw=1300,
                                  foot=(C('j12', 0.8), 'One outside reading of the 2026 filing, not Chick-fil-A’s own · ‘everything else’ is the rest: our arithmetic')), 0.3)
add(C('j13', -0.25), two_lots(C('j13', -0.2), dict(land=C('j13', 1.2)), dict(land=S_('j13', 1, 0.6), bld=S_('j13', 1, 0.9), kit=S_('j13', 1, 1.2)),
                              [], rows_l=[('became the landlord', C('j13', 1.4))], rows_r=[('never stopped being the owner', S_('j13', 1, 1.0), True)], oy=600), 0.3)
P_('marker', 'j14', 'k01', 'Hapeville, Georgia', (1.03, 1.10), (0.45, 0.4), (0.42, 0.36),
   caps=[(S_('j14', 1, 0.1), S_('j14', 2, -0.1), 'a public company ', 'has stockholders to pay', ''),
         (S_('j14', 2, 0.1), C('k01', -0.5), 'staying private left more for ', 'employees and customers', '')])

# ================= k: who gets a seat =================
P_('silverspring', 'k01', 'k02', 'Silver Spring, Maryland', (1.03, 1.08), (0.5, 0.5), xf=0.5)
add(C('k02', -0.25), dots_scene(C('k02', -0.1), [(C('k03', 0.4), 'some'), (S_('k03', 1, 0.9), 'one')],
                                [(C('k02', 1.6), C('k03', -0.2), '', '100,000', ' people apply, for about 200 restaurants'),
                                 (C('k03', 0.4), S_('k03', 1, -0.1), 'Harvard admits about ', '3 or 4 in 100', ''),
                                 (S_('k03', 1, 0.6), C('k04', -0.3), 'Chick-fil-A takes ', '1 in 500', '')],
                                (C('k02', 2.2), 'applicant figures as counted by a Chick-fil-A operator, 2026')), 0.3)
add(C('k04', -0.25), words_scene([('No restaurant money.', C('k04', 0.0)), ('No experience there.', S_('k04', 1))], 104,
                                 sub=(S_('k04', 2, 0.2), 'more than a quarter of new operators had never worked for the chain')), 0.3)
P_('woodlands', 'k04b', 'k05', 'The Woodlands, Texas', (1.03, 1.09), (0.5, 0.5),
   caps=[(C('k04b', 0.8), C('k05', -0.3), 'from factories, hospitals, schools, ', 'police forces', ' and shops')])
add(C('k05', -0.25), numscene(S_('k05', 1, 2.2), [(S_('k05', 1, 2.2), S_('k05', 1, 2.3), 0, 0, const('3–5'))],
                              [(C('k05', 0.2), 'what you need is patience'), (S_('k05', 1, 2.5), 'years: the wait for many who come from outside'),
                               (S_('k06', 1, 0.2), 'weeks: the training, in Atlanta and in working restaurants'), (S_('k06', 2, 0.1), 'weeks of training: unpaid')], 320), 0.3)
add(C('k07', -0.25), words_scene([('Signed by 1 person.', C('k07', 0.6)), ('No silent partners.', S_('k07', 1)), ('No investors.', S_('k07', 2))], 100), 0.3)
add(C('k08', -0.25), ledger_scene('What is on the table', [('A restaurant that sells', '$9 million a year', C('k09', 0.3)), ('Down', '$10,000', S_('k09', 1, 0.1)),
                                                         ('Debt', 'none', S_('k09', 2, 0.0)), ('Sundays', 'off', S_('k09', 3, 0.1))], C('k08', -0.15), cw=1200), 0.3)
add(C('k10', -0.25), words_scene([('You have lost a job.', C('k10', 0.5)), ('Not your house.', S_('k10', 1), True)], 110), 0.3)
add(C('k11', -0.25), numscene(C('k11', 1.5), [(C('k11', 1.6), C('k11', 1.7), 0, 0, const('$1M+'))], [(C('k11', 2.0), 'often borrowed to open one new McDonald’s')], 320), 0.3)

# ================= l: what can go wrong =================
P_('lakepark', 'l01', 'l02', 'Lake Park, Georgia', (1.03, 1.08), (0.5, 0.5), xf=0.5)
add(C('l02', -0.25), words_scene([('Own nothing.', C('l02', 0.4)), ('Build nothing.', C('l02', 1.5), True)], 120), 0.3)
add(C('l03', -0.25), two_lots(C('l03', -0.2), dict(), dict(land=C('l04', 0.3), bld=C('l04', 0.5), kit=C('l04', 0.7), t=C('l04', -0.2)), [],
                              rows_l=[('after 20 good years:', C('l03', 1.0)), ('a business to sell', C('l03', 2.8), True)],
                              rows_r=[('after 20 good years:', C('l04', 1.0)), ('the deposit back: $5,000', C('l04', 2.6), True)], oy=560), 0.3)
P_('coyle', 'l05', 'l06', None, (1.03, 1.08), (0.5, 0.5))
add(C('l06', -0.25), growth_scene(dict(t0=C('l06', -0.1), avg=C('l06', 2.4), y24=C('l07', 0.9), y25=S_('l07', 1, 0.9))), 0.3)
add(C('l08', -0.25), numscene(S_('l08', 1, 2.3), [(S_('l08', 1, 2.4), S_('l08', 1, 3.3), 0, 1.7, lambda v: f'−{v:.1f}%')],
                              [(C('l08', 0.3), 'the growth came from opening new restaurants'), (S_('l08', 1, 2.2), 'sales of the average free-standing restaurant, 2025'),
                               (S_('l08', 2, 0.1), 'its second fall in a row')], 320), 0.3)
P_('tustin', 'l08b', 'l09', 'Tustin, California', (1.03, 1.09), (0.5, 0.5),
   caps=[(C('l08b', 0.8), C('l09', -0.3), 'fewer visits per restaurant', '', ' in October and November 2025 (Placer.ai)')])
add(C('l09', -0.25), numscene(C('l09', 0.1), [(C('l09', 0.1), C('l09', 0.6), 0, 18, fI), (S_('l09b', 1, 1.5), S_('l09b', 1, 2.4), 18, 178, lambda v: f'+{int(v)}'),
                                              (S_('l09b', 2, 1.0), S_('l09b', 2, 1.7), 178, 36, fI)],
                              [(C('l09', 0.7), 'restaurants closed for good in 2025'), (S_('l09b', 1, 1.4), 'more restaurants at the end of 2025 than at the start'),
                               (S_('l09b', 2, 0.9), 'new restaurants in Texas alone')], 320), 0.3)
P_('canes1', 'l10', S_('l10', 2, -0.2), 'Raising Cane’s · Union Station, Washington, D.C.', (1.03, 1.09), (0.5, 0.45),
   caps=[(S_('l10', 1, 0.2), S_('l10', 2, -0.3), 'chicken fingers, and ', 'almost nothing else', '')])
add(S_('l10', 2, -0.2), pair_scene(S_('l10', 2, -0.2), (S_('l10', 2, 0.9), S_('l10', 2, 1.6), 92, lambda v: f'+{int(v)}', 'restaurants added, 2025'),
                                   (S_('l10', 3, 1.4), S_('l10', 3, 2.3), 6.58, fM2, 'average sales of each one'), 210, dash=False,
                                   line=(S_('l10', 2, 0.2), 'Raising Cane’s'), foot=(S_('l10', 2, 1.0), 'QSR 50, 2026 edition')), 0.3)
add(C('l10b', -0.25), pair_scene(C('l10b', -0.2), (C('l10b', 1.2), C('l10b', 1.9), 0.5, lambda v: f'−{v:.1f}%', 'Popeyes'),
                                 (S_('l10b', 1, 1.0), S_('l10b', 1, 1.7), 4.6, lambda v: f'−{v:.1f}%', 'KFC'), 230, dash=False,
                                 line=(C('l10b', 0.3), 'US sales, 2025'), foot=(C('l10b', 0.9), 'Nation’s Restaurant News')), 0.3)
P_('houston', 'l11', 'l12', 'Houston, Texas', (1.03, 1.08), (0.5, 0.5),
   caps=[(S_('l11', 1, 0.1), S_('l11', 2, -0.1), 'head office sets ', 'the menu', ''), (S_('l11', 2, 0.1), C('l12', -0.3), 'head office picks ', 'the sites', '')])
add(C('l12', -0.25), numscene(C('l12', 1.2), [(C('l12', 1.3), C('l12', 1.4), 15, 15, pct0)], [(C('l12', 1.6), 'comes off the top, whatever happens to sales'),
                                                                                            (S_('l12', 1, 0.2), 'the half that shrinks is the one the operator shares')], 330), 0.3)

# ================= m: two deals, twenty years =================
add(C('m01', -0.3), two_lots(C('m01', -0.2), dict(t=C('m02', -0.1)), dict(land=C('m04', 0.3), bld=C('m04', 0.5), kit=C('m04', 0.7), t=C('m04', -0.1)), [],
                             rows_l=[('$500,000 in cash, and a loan', S_('m02', 1, 0.2)), ('yours for 20 years', C('m03', 0.2)),
                                     ('keep about 11¢ of each dollar', S_('m03', 1, 0.2)), ('sell at the end', S_('m03', 2, 0.6), True)],
                             rows_r=[('$10,000', S_('m04', 1, 0.6)), ('own nothing', S_('m04', 2, 0.2)), ('keep about 2.5¢ of each dollar', C('m05', 1.2)),
                                     ('on more than twice the sales', S_('m05', 1, 0.5)), ('hand back the keys', S_('m05', 2, 1.0), True)],
                             foot=(C('m05', 1.6), '2.5¢ is our example; 11¢ is before the McDonald’s owner’s loan'), oy=470), 0.5)
add(C('m06', -0.25), twenty_scene(dict(t0=C('m06', -0.1), sales=C('m07', 0.2), cfa=C('m08', 0.2), op=C('m09', 0.2), risk=C('m10', 0.1), end=C('m11', -0.3))), 0.3)
P_('lakecity', 'm11', 'v01', 'Lake City, Florida', (1.03, 1.10), (0.5, 0.45),
   caps=[(C('m11', 0.2), S_('m11', 1, -0.1), 'as a return on $10,000: ', 'hard to beat', ''),
         (S_('m11', 1, 0.2), C('v01', -0.6), 'as a way to build something you own: ', 'not one at all', '')])

# ================= v: the answer =================
P_('slc', 'v01', 'v02', 'Salt Lake City, Utah', (1.03, 1.08), (0.5, 0.5), xf=0.6)
add(C('v02', -0.25), words_scene([('You can’t.', C('v02', 0.0)), ('Only 1 family does.', S_('v02', 1), True)], 120), 0.3)
add(C('v03', -0.25), words_scene([('What $10,000 buys', C('v03', 0.0)), ('is a job.', C('v03', 1.5), True)], 120), 0.3)
P_('bradenton', 'v04', 'v05', 'Bradenton, Florida', (1.03, 1.10), (0.5, 0.5),
   caps=[(C('v04', 0.1), S_('v04', 1, -0.1), 'one of the ', 'best-paid jobs', ' in fast food'), (S_('v04', 1), S_('v04', 2, -0.1), 'about ', '$29,500', ' a day'),
         (S_('v04', 2), C('v05', -0.3), 'every ', 'Sunday', ' off')])
add(C('v05', -0.25), words_scene([('Renews every January.', C('v05', 0.3)), ('30 days’ notice.', C('v05', 2.3), True)], 110), 0.3)
add(C('v06', -0.25), two_lots(C('v06', -0.2), dict(land=C('v06', 1.9)), dict(land=C('v07', 0.6), bld=C('v07', 0.8), kit=C('v07', 1.0), t=C('v07', -0.2)),
                              [(S_('v07', 1, 0.2), C('v08', -0.4), 'then it looks for the ', '1 person in 500', ' it trusts to run it')],
                              rows_l=[('sells you a business', C('v06', 0.6)), ('keeps the land', C('v06', 2.0), True)],
                              rows_r=[('keeps everything', C('v07', 0.9), True)], oy=540), 0.3)
_final = final_scene('fairlawn', TITLE, C('v08', -0.3), E_('v09', 2.4), 1.0, 1.1, (0.48, 0.5), (0.44, 0.5), 0.75)
add(C('v08', -0.3), with_caps(_final, [(C('v08', 0.2), C('v09', -0.2), 'the operator gets ', 'an income', ' most owners would envy'),
                                       (C('v09', 0.1), E_('v09', 1.6), 'the family gets ', 'the restaurant', '')], 930), 0.5)

Hs.SC.sort(key=lambda s: s[0])
draw = Hs.draw
if __name__ == '__main__':
    Hs.cli('cfa')

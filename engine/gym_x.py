"""The Economics of Owning a Planet Fitness: the extension, chapters k to r (between chapter j and the verdict).
Imported by gym.py, which has already set up the house library and the helpers (P_, Wd, A_, BACK, Q_, SLOT, formats).
Drawings: gym_draw3.py (new) and the film's own gym_draw.py / gym_draw2.py (reused with new figures)."""
import sys as _sys
from house import *
import house as Hs
from gym_draw import *
from gym_draw2 import *
from gym_draw3 import *
from sub_draw import headline_scene
G = _sys.modules['__main__'] if hasattr(_sys.modules['__main__'], 'P_') else _sys.modules['gym']
P_, Wd, A_, BACK, Q_, CP, SLOT = G.P_, G.Wd, G.A_, G.BACK, G.Q_, G.CP, G.SLOT
usd, fI, fB1, fM, fM1, fMm, pct0, yr, const = G.usd, G.fI, G.fB1, G.fM, G.fM1, G.fMm, G.pct0, G.yr, G.const
pct1 = lambda v: f'{v:.1f}%'
f1 = lambda v: f'{v:.1f}'
f0 = lambda v: f'{v:.0f}'

# SLOTS_X_BEGIN
SLOT.update({
    'k01': ('k06', 'Ontario, Ohio', (1.3, 1.34), (0.76, 0.42)), 'k02': ('k09', 'St. Augustine, Florida'), 'k03': ('k03',), 'k04': ('k05', None, None, (0.4, 0.5)),
    'k08': ('k02',), 'k09': ('l11', None, (1.7, 1.76), (0.84, 0.64)), 'k10': ('k12',), 'k14': ('k01',), 'k17': ('k13',),
    'l01': ('l01',), 'l04': ('l13',), 'l05a': ('l05',), 'l08a': ('l09',), 'l12': ('l10',),
    'm01': ('m12', 'Huntington Beach, California'), 'm02': ('m15', 'Perry, Florida'), 'm06': ('m14',), 'm08a': ('k08', 'Winston-Salem, North Carolina'),
    'm09': ('m04', 'Boardman, Ohio'), 'm12': ('m01', 'Canton, Ohio'),
    'n01': ('n09',), 'n04': ('n11', 'New York City', None, (0.5, 0.45)), 'n12': ('n05', 'New York City'), 'n12b': ('n12', 'New York City'),
    'o01': ('o02', 'Berkeley, California', (1.14, 1.2), (0.5, 0.35)), 'o06': ('o05',), 'o09a': ('o03', 'Berkeley, California'), 'o09b': ('o01',), 'o11': ('o04',),
    'o12': ('k07', 'Edison, New Jersey'),
    'p01': ('p01', 'Redfield, Arkansas'), 'p08': ('p04', 'St. Petersburg, Florida'), 'p09': ('p03',), 'p11a': ('k14',), 'p12': ('p05', 'New York City', (1.32, 1.38), (0.55, 0.2)),
    'q01': ('q03',), 'q03': ('q02',), 'q07': ('v07', 'New York'), 'q08': ('f05',), 'q09': ('q04',), 'q10b': ('f03',),
    'r01': ('k10',), 'r05': ('r06', 'Lisbon, Portugal'), 'r08': ('j03', 'Tallahassee, Florida'), 'r08b': ('j04', None, (1.95, 2.0), (0.86, 0.56)),
    'r12': ('r05', 'Alpharetta, Georgia'), 'r12b': ('m10', 'Euclid, Ohio'),
})
# SLOTS_X_END

# ================= k: one club, line by line =================
P_('k01', 'k01', 'k02', d0=-0.6)
P_('k02', 'k02', 'k03', caps=[(C('k02', 0.1), S_('k02', 1, -0.2), 'Planet Fitness publishes the books of ', 'its own clubs', ''),
                              (S_('k02', 1, 0.0), C('k03', -0.3), 'the middle third: ', '87 clubs', '')])
P_('k03', 'k03', 'k04', caps=[(Wd('k03', 'almost 2', -0.4), C('k04', -0.3), 'the average club took in almost ', '$2 million', '')])
P_('k04', 'k04', 'k05', caps=[(C('k04', 0.1), S_('k04', 1, -0.15), 'the biggest bill isn’t ', 'the machines', ''), (S_('k04', 1, 0.0), C('k05', -0.3), 'it’s ', 'the building', '')])
TRE, T183 = Wd('k05', 'About 363,000', -0.1), Wd('k05', '18.3', -0.2)
TPAY = Wd('k07', 'About 347,000', -0.1)
TUT, TSU, TROY = Wd('k10', 'about 77,000', -0.2), Wd('k10', 'about 80,000', -0.2), Wd('k11', 'about 301,000', -0.2)
TALL, T127, T709, T358 = Wd('k12', 'Add it all', 0.0), Wd('k12', 'about 1.27', -0.1), Wd('k13', 'about 709,000', -0.1), C('k14', 0.15)   # the marks put '35.8 percent' at the head of k14's audio
PLATE_ITEMS = [(250, 363.3, 'rent', '$363,000', TRE, 'cost', (T183, '18.3%')),
               (560, 346.6, 'payroll', '$347,000', TPAY, 'cost', None),
               (790, 76.6, 'power and|water', '$77,000', TUT, 'cost', None),
               (985, 79.9, 'supplies and|repairs', '$80,000', TSU, 'cost', None),
               (1205, 301.4, 'royalty and|marketing', '$301,000', TROY, 'cost', None),
               (1405, 104.7, 'everything|else', None, TALL, 'dim', None),
               (1675, 708.9, 'what’s left', '$709,000', T709, 'left', (T358, '35.8%'))]
PLATE_TOTAL = (124, 1478, T127, 'the club spends about $1.27 million')
PLATE_HEAD = ('one club in the middle third, last year', C('k05', 0.0))
PLATE_LINES = [(S_('k05', 2, 0.0), '18.3% of everything the club takes in'), (C('k07', 0.1), 'next, the people'),
               (Wd('k11', 'Our', -0.1), 'the royalty and the marketing added up: our arithmetic'), (C('k14', 0.1), '35.8% of everything it takes in')]
PLATES = A_('k05', plates_scene(C('k05', -0.2), PLATE_ITEMS, PLATE_TOTAL, head=PLATE_HEAD, lines=PLATE_LINES))
T18 = Wd('k06', '18 dollars', -0.3)
A_('k06', plan_scene(C('k06', -0.2), [R('the rent, a year: about', C('k06', -0.2), C('k06', -0.2), 363000, 363000, usd),
                                      R('a square foot: a little over', T18, T18 + 0.9, 0, 18, usd, True)], T18 - 0.2,
                     head=('the rent, spread over the floor', C('k06', 0.0)), lines=[(S_('k06', 1, 0.0), 'our arithmetic')]))
BACK(C('k07', -0.25), PLATES)
P_('k08', 'k08', 'k09', d0=0, caps=[(Wd('k08', '4,020', -0.4), S_('k08', 1, -0.2), '', '4,020', ' people in its 292 clubs'),
                              (S_('k08', 1, 0.0), C('k09', -0.3), 'almost ', '14 a club', ' (our arithmetic)')])
P_('k09', 'k09', 'k10', caps=[(C('k09', 0.1), S_('k09', 1, -0.2), 'many are paid at rates tied to ', 'the minimum wage', ''),
                              (S_('k09', 1, 0.0), C('k10', -0.3), '', 'none of them', ' are in a union')])
P_('k10', 'k10', 'k11', caps=[(TUT - 0.1, S_('k10', 1, -0.2), 'power and water: about ', '$77,000', ''), (S_('k10', 1, 0.0), C('k11', -0.3), 'supplies and repairs: about ', '$80,000', '')])
A_('k11', plates_scene(C('k11', -0.2), PLATE_ITEMS, PLATE_TOTAL, head=PLATE_HEAD, lines=PLATE_LINES[2:], name='plates2'))
P_('k14', C('k14', 1.25), 'k15', d0=0, caps=[(C('k14', 1.4), S_('k14', 2, -0.2), 'before the loan payments, before ', 'the next set of treadmills', ''),
                              (S_('k14', 2, 0.0), C('k15', -0.3), 'neither is ', 'in the table', '')])
T13B, T21B, T27B, T42B = Wd('k15', 'about 1.3', -0.1), Wd('k15', 'kept 21', 0.0), Wd('k15', 'about 2.7', -0.1), Wd('k15', 'kept 42', 0.0)
A_('k15', treads_scene(C('k15', -0.2), [R('the bottom third|took in about', T13B, T13B + 0.8, 0, 1.3, fM1, more=[('the bottom third|kept', T21B, T21B + 0.6, 0, 21, pct0)]),
                                        R('the middle third|kept', C('k15', -0.2), C('k15', -0.2), 35.8, 35.8, pct1),
                                        R('the top third|took in about', T27B, T27B + 0.8, 0, 2.7, fM1, True, more=[('the top third|kept', T42B, T42B + 0.6, 0, 42, pct0)])],
                       hot=(2, C('k16', 0.0)), head=('the clubs Planet Fitness runs itself, by thirds', C('k15', 0.0)),
                       lines=[(C('k16', 0.1), 'the top third’s costs: about half as much again'), (S_('k16', 1, 0.0), 'its profit: almost four times as big (our arithmetic)')], name='treadmills2'))
P_('k17', 'k17', 'l01', d1=-0.6, caps=[(C('k17', 0.1), S_('k17', 1, -0.2), 'what matters isn’t ', 'what the room costs', ''),
                                       (S_('k17', 1, 0.0), C('l01', -0.8), 'it’s how many people ', 'pay for it', '')])

# ================= l: the build =================
P_('l01', 'l01', 'l02', d0=-0.6, caps=[CP('l01', 'l02', 'the bill ', 'before the first member', ' walks in', 0.2)])
TFIT = Wd('l04', 'Fitting', -0.3)
CLIP = A_('l02', clipboard_scene(C('l02', -0.2),
                                 [('the franchise fee', 'up to $40,000', Wd('l03', 'up to 40,000', -0.1)),
                                  ('fitting out the building', '$1M to almost $2.2M', Wd('l04', 'between', -0.1)),
                                  ('the fitness machines', 'up to almost $1M', Wd('l05', 'up to almost', -0.1)),
                                  ('everything else inside', 'up to about $1.3M', Wd('l05', 'Everything else', -0.1)),
                                  ('the signs outside', 'up to $40,000', Wd('l05b', 'up to 40,000', -0.1)),
                                  ('insurance', 'up to $45,000', Wd('l05b', 'Insurance', -0.1)),
                                  ('marketing before opening day', 'up to $120,000', Wd('l06', 'Up to 120,000', -0.1)),
                                  ('cash for the first three months', 'up to $459,000', Wd('l06', 'up to 459,000', -0.1))],
                                 [(Wd('l04', 'Fitting', -0.1), 'build'), (Wd('l05', 'The fitness', 0.0), 'machines'), (Wd('l05', 'Everything else', 0.0), 'inside'),
                                  (Wd('l05b', 'The signs', 0.0), 'signs')],
                                 head=('to open one club: the franchise disclosure, item by item', C('l02', 0.0)),
                                 lines=[(S_('l03', 1, 0.0), 'the franchise fee is the small part'), (S_('l06', 1, 0.0), 'and cash, to get through the first three months')]))
P_('l05a', 'l05a', 'l05b', caps=[(C('l05a', 0.1), S_('l05a', 1, -0.2), 'the company ', 'approves the suppliers', ''),
                                 (S_('l05a', 1, 0.0), C('l05b', -0.3), 'down to the tanning beds and ', 'the massage chairs', '')])
BACK(C('l05b', -0.25), CLIP)
P_('l04', TFIT, 'l05', d0=0, caps=[(Wd('l04', 'between', -0.4), C('l05', -0.3), 'fitting out the empty building: ', '$1 million to almost $2.2 million', '')])
BACK(C('l05', -0.25), CLIP)
TREN = Wd('l10', 'renewing', -0.2)
AGR = A_('l07', agreement_scene(C('l07', -0.2), Wd('l07', 'The agreement', 0.0), Wd('l08', 'the machines', -0.1), Wd('l08', 'in year 12', -0.1), TREN,
                                head=('the franchise agreement', C('l07', 0.0)),
                                lines=[(C('l07', 0.1), 'and that’s only the start'), (TREN + 0.3, 'renewing means signing the new terms')]))
P_('l08a', 'l08a', 'l09', caps=[(C('l08a', 0.1), S_('l08a', 1, -0.2), 'the equipment rules: ', 'a growing revenue stream', ''),
                                (S_('l08a', 1, 0.0), C('l09', -0.3), '', 'for the company', '')])
A_('l09', pallet_scene(C('l09', -0.2), [('by the finance chief’s account', 'replacements', C('l09', 0.2)),
                                        ('of the equipment sales: about', '60%', Wd('l09', 'about 60', -0.1)),
                                        ('this year, he expected: about', '70%', Wd('l09', 'about 70', -0.2), True)],
                       head=('the company’s equipment sales', C('l09', 0.0)), name='pallet2'))
BACK(C('l10', -0.25), AGR)
Q_('l11', ['…increased royalty payments,', 'advertising fees and other', 'fees and costs'], 0, 'increased royalty payments', 'Planet Fitness',
   'its annual report for 2025', C('l11', 0.4), size=92, t_attr=C('l11', 1.2))
P_('l12', 'l12', 'm01', d1=-0.6, caps=[(C('l12', 0.1), S_('l12', 1, -0.2), 'an owner doesn’t buy a gym ', 'once', ''), (S_('l12', 1, 0.0), C('m01', -0.8), 'they keep ', 'buying it', '')])

# ================= m: landlords =================
TFS = C('m02', 2.6)
P_('m01', 'm01', TFS, d0=-0.6, d1=0, caps=[(C('m02', 0.0), TFS - 0.2, 'generally in ', 'free-standing retail buildings', '')])
P_('m02', TFS, 'm03', d0=0, caps=[(TFS + 0.1, C('m03', -0.3), 'or ', 'neighborhood shopping centers', '')])
T225 = Wd('m05', '225', -0.2)
A_('m03', bigbox_scene(C('m03', -0.2), [(Wd('m03', 'High', -0.1), 'see'), (Wd('m03', 'Room', -0.1), 'sign'), (Wd('m03', 'Plenty', -0.1), 'park')],
                       C('m04', 0.0), Wd('m05', 'Planet Fitness said', -0.3), R('gyms to open|in 2019', T225, T225 + 0.9, 0, 225, fI, True),
                       head=('what the company looks for', C('m03', -0.1)),
                       lines=[(C('m04', 0.1), 'the shape of a store that has closed'), (C('m05', 0.3), 'Toys R Us and Sears were disappearing'),
                              (S_('m05', 1, 0.0), 'some would go into their old stores, it was reported')]))
P_('m06', 'm06', 'm07', caps=[CP('m06', 'm07', 'its chief executive ', 'at the time', '', 0.2)])
Q_('m07', ['…landlords are looking to', 'Planet Fitness as a key tenant', 'to drive traffic to their centers'], 1, 'a key tenant', 'Chris Rondeau',
   'then chief executive of Planet Fitness, to Scripps News, 2019', Wd('m07', 'key tenant', -0.2), size=86, t_attr=C('m07', 1.4))
T14K = Wd('m08', 'To more than 14,000', 0.3)
A_('m08', centre_scene(C('m08', -0.2), C('m08', 1.2), T14K + 0.3, 14000, fI, 'more than', head=('gyms in American shopping centers', C('m08', 0.0)),
                       lines=[(Wd('m08', 'had more than doubled', -0.1), 'more than doubled in a decade')]))
P_('m08a', 'm08a', 'm09', caps=[(C('m08a', 0.2), C('m09', -0.3), 'clearly benefited from what was happening to ', 'brick-and-mortar shops', '')])
P_('m09', 'm09', 'm10', caps=[(C('m09', 0.2), C('m10', -0.3), '2023: ', 'Bed Bath and Beyond', ' closed its stores')])
A_('m10', lease_scene(C('m10', -0.2), [('the landlord', 'the owner of the building', C('m10', 0.2)),
                                       ('the tenant', 'the franchisee', S_('m10', 1, -0.1), True),
                                       ('guaranteed by Planet Fitness', 'generally not', Wd('m11', 'generally not', -0.2)),
                                       ('the clubs it runs itself: first term', '10 to 12 years', Wd('m11a', '10 to 12', -0.2))],
                      t_store=S_('m10', 1, 0.0), head=('the lease', C('m10', 0.0)),
                      lines=[(Wd('m11a', 'usually with', -0.1), 'usually with options to renew')]))
P_('m12', 'm12', 'n01', d0=0, d1=-0.6, caps=[(C('m12', 0.1), S_('m12', 1, -0.2), 'when a shop dies, the landlord ', 'needs a tenant', ''),
                                            (S_('m12', 1, 0.0), S_('m12', 2, -0.3), 'the franchisee ', 'signs the lease', ''),
                                            (S_('m12', 2, 0.1), C('n01', -0.8), 'Planet Fitness ', 'collects the royalty', '')])

# ================= n: the calendar and the advertising =================
TCAL = Wd('n02', 'typically', -0.2)
P_('n01', 'n01', TCAL, d0=-0.6, d1=0, caps=[(C('n01', 0.1), TCAL - 0.2, 'then there’s ', 'the calendar', '')])
T60 = Wd('n03', 'about 60', -0.1)
A_(TCAL, calendar_scene(TCAL + 0.05, TCAL + 0.4, T60 - 0.3, (T60, T60 + 0.9, 60, pct0), 'of joins: about', 'in the first|three months',
                        head=('joins, month by month: January is the biggest', TCAL + 0.3), lines=[(S_('n03', 1, 0.0), 'and lately, more')]))
P_('n04', 'n04', 'n05', caps=[(C('n04', 0.2), C('n05', -0.3), 'the most important night of the year: ', 'New Year’s Eve', '')])
T11, T1B = Wd('n05', 'For 11', 0.0), Wd('n06', 'more than one billion', -0.1)
A_('n05', ball_scene(C('n05', -0.2), [R('the sponsor of the broadcast|from Times Square, for', T11, T11 + 0.6, 0, 11, lambda v: f'{v:.0f} years', True),
                                      R('the audience, by the company’s|count: more than', T1B, T1B + 0.4, 1, 1, const('1 billion'))],
                     t_drop=C('n06', 0.3), head=('the ball on its pole, Times Square', C('n05', 0.0)),
                     lines=[(S_('n05', 1, 0.0), 'and the sole presenting sponsor of the celebration itself')]))
T360, T3N, T6L = Wd('n07', 'more than 360', -0.2), Wd('n09', '3 percent', -0.2), Wd('n09', '6 percent', -0.2)
A_('n07', rack_scene(C('n07', -0.2), [(700, [(0, 2, 0), (T3N, 3, 0.6)], pct0, 'national fund|the brand’s advertising', C('n07', -0.2), 'acc'),
                                      (1220, [(0, 7, 0), (T6L, 6, 0.6)], pct0, 'local marketing|spent by each owner', C('n07', -0.2), 'dim')],
                     amounts=[(440, 1480, T360, 'more than $360 million', 'spent together, last year:')],
                     head=('the advertising, as a share of a club’s dues', C('n07', 0.0)),
                     lines=[(Wd('n08', 'more than 17', -0.2), 'more than $17 for every member (our arithmetic)'), (C('n09', 0.2), 'this year, the owners voted to move one point'),
                            (S_('n09', 1, 0.0), 'to the national fund: 3% national, 6% local')], name='rack2'))
T49, T208, T1BN = Wd('n10', '49 dollars', -0.2), Wd('n11', '20.8', -0.2), Wd('n11', 'more than a billion', -0.1)
A_('n10', tag_scene(C('n10', -0.2), [(T49, T49 + 0.7, 0, 49, lambda v: usd(v) if v > 0.5 else '')], [R('members', T208, T208 + 0.8, 0, 20.8, fMm),
                                                                   R('if every one paid it:|more than', T1BN, T1BN + 0.9, 0, 1.0, fB1, True)],
                    sub='a year', head=('the annual fee, on top of the monthly dues', C('n10', 0.0)), title='ANNUAL FEE',
                    lines=[(C('n10', 0.1), 'the standard one: $49 a year'), (S_('n11', 1, 0.0), 'almost a fifth of everything the clubs take in'), (S_('n11', 2, 0.0), 'our arithmetic')],
                    name='tag3'))
P_('n12', 'n12', S_('n12', 1, -0.2), d1=0, caps=[(C('n12', 0.1), S_('n12', 1, -0.3), 'most sign up while ', 'the resolution is still fresh', '')])
P_('n12b', S_('n12', 1, -0.2), 'o01', d0=0, d1=-0.6, caps=[(S_('n12', 1, 0.1), C('o01', -0.8), 'the dues keep coming ', 'after it fades', '')])

# ================= o: paying not to go =================
TPUB = Wd('o02', 'published', -0.2)
P_('o01', 'o01', TPUB, d0=-0.6, d1=0, caps=[(C('o02', 0.0), TPUB - 0.2, '2006: ', 'two economists', '')])
_hl = headline_scene('American Economic Review', 'June 2006', ['Paying Not to Go', 'to the Gym'], 0, 'Not to Go', TPUB + 0.1, Wd('o02', 'Paying', 0.0))
_hl.__name__ = 'quote'
cue('paper', TPUB + 0.2); cue('marker', Wd('o02', 'Paying', 0.0))
add(TPUB, _hl, 0.3)
T97, T01, T7752 = Wd('o03', 'from 1997', -0.1), Wd('o03', 'into 2001', -0.1), Wd('o03a', '7,752', -0.3)
A_('o03', turnstile_scene(C('o03', -0.2), [R('health clubs in New England', C('o03', 0.3), C('o03', 0.3), 3, 3, fI),
                                           R('every visit, from', T97, T97 + 0.1, 1997, 1997, yr, more=[('every visit, into', T01, T01 + 0.8, 1997, 2001, yr)]),
                                           R('memberships tracked', T7752, T7752 + 1.0, 0, 7752, fI, True)],
                          head=('the economists’ records', C('o03', 0.0)), name='turnstile4'))
T43, T17, T10 = Wd('o04', 'about 4.3', -0.1), Wd('o05', 'more than 17', -0.2), Wd('o05', 'cost them 10', 0.0)
PUNCH = A_('o04', punch_scene(C('o04', -0.2), R('visits a month: about', T43, T43 + 0.9, 0, 4.3, f1, more=[('a visit: more than', T17, T17 + 0.7, 0, 17, usd)]),
                              R('a visit, with the|ten-visit pass', T10, T10 + 0.4, 10, 10, usd, True), punches=(T43, T43 + 0.9, 4.3),
                              head=('members on a monthly contract, at the paper’s three clubs', C('o04', 0.0)),
                              lines=[(C('o07', 0.0), 'on average, each gave up about $600 of savings')]))
P_('o06', 'o06', 'o07', caps=[(C('o06', 0.1), C('o07', -0.3), '', 'four out of five', ' would have saved, paying as they went')])
BACK(C('o07', -0.25), PUNCH)
T187 = Wd('o09', '187', -0.2)
A_('o08', statement_lv_scene(C('o08', -0.2), C('o08', 0.2), S_('o08', 1, 0.3), 2.31, (T187, T187 + 0.9, 187, usd), 'that’s', 'for nothing', amount='$70+',
                          head=('after the last visit', C('o08', 0.0)), lines=[(S_('o08', 1, 0.2), 'on average, 2.31 months between the last visit and the end')], name='statement2'))
TAY = Wd('o09a', 'after a year', -0.2)
P_('o09a', 'o09a', TAY, d1=0, caps=[(C('o09a', 0.1), S_('o09a', 1, -0.2), 'something ', 'stranger', ''),
                                    (S_('o09a', 1, 0.0), TAY - 0.2, 'on a monthly contract: ', '17 percent', ' more likely to still be enrolled')])
P_('o09b', TAY, 'o10', d0=0, caps=[(TAY + 0.1, C('o10', -0.3), 'after a year, than people who committed to ', 'a whole year', '')])
T95, T4 = Wd('o10', '9 and a half', -0.2), Wd('o10', 'about 4', -0.1)
A_('o10', punch_scene(C('o10', -0.2), R('visits a month,|predicted', T95, T95 + 0.8, 0, 9.5, f1), R('visits a month,|the records: about', T4, T4 + 0.6, 0, 4, f0, True),
                      punches=(T4, T4 + 0.6, 4), rings=(T95, T95 + 0.8, 9.5), head=('in a survey, gym-goers predicted', C('o10', 0.0)), name='punchcard2'))
P_('o11', 'o11', 'o12', caps=[(C('o11', 0.1), S_('o11', 1, -0.2), 'people overestimate ', 'how often they’ll go', ''), (S_('o11', 1, 0.0), C('o12', -0.3), 'and ', 'how soon they’ll cancel', '')])
P_('o12', 'o12', 'p01', d1=-0.6, caps=[(C('o12', 0.1), S_('o12', 1, -0.2), 'Planet Fitness didn’t ', 'invent that habit', ''),
                                       (S_('o12', 1, 0.0), C('p01', -0.8), 'it lowered the price until ', 'the sum stopped hurting', '')])

# ================= p: the next members =================
TAGE = S_('p02', 1, -0.25)
P_('p01', 'p01', TAGE, d0=-0.6, d1=0, caps=[(C('p02', 0.0), TAGE - 0.2, 'every summer, teenagers work out ', 'for free', '')])
T37, T19, T168 = Wd('p03', 'more than 3.7', -0.1), Wd('p03', 'more than 19', -0.1), Wd('p04', 'more than 168', -0.1)
A_(TAGE, tag_scene(TAGE + 0.05, [(TAGE, TAGE, 0, 0, usd)], [R('teens, last year:|more than', T37, T37 + 0.9, 0, 3.7, fMm),
                                                           R('workouts, June to August:|more than', T19, T19 + 0.9, 0, 19, lambda v: f'{v:.0f}M'),
                                                           R('dues waived:|more than', T168, T168 + 0.9, 0, 168, fM, True)],
                   sub='ages 14 to 19', head=('the summer pass', TAGE + 0.2), title='SUMMER PASS',
                   lines=[(C('p04a', 0.1), 'the year before: just under 3 million teens'), (C('p05', 0.0), 'so why give it away?')], name='pass'))
# p05: no photo fits; the summer pass stays on with the line
Q_('p06', ['…we converted 8.3 percent', 'of teen participants', 'to paying members'], 0, '8.3 percent', 'Colleen Keating',
   'chief executive of Planet Fitness, on its earnings call, 24 February 2026', Wd('p06', '8.3', 0.0), size=92, t_attr=C('p06', 1.2))
T300 = Wd('p07', 'more than 300,000', -0.2)
A_('p07', turnstile_scene(C('p07', -0.2), [R('teens, last summer:|more than', C('p07', -0.2), C('p07', -0.2), 3.7, 3.7, fMm),
                                           R('paying members now:|more than', T300, T300 + 1.0, 0, 300000, fI, True)],
                          lamps=[(T300, 'in')], head=('8.3% of them stayed, paying', C('p07', 0.0)), lines=[(S_('p07', 1, 0.0), 'our arithmetic')], name='turnstile5'))
P_('p08', 'p08', 'p09', caps=[(C('p08', 0.1), S_('p08', 1, -0.2), 'the other new customer comes from ', 'the pharmacy', ''),
                              (S_('p08', 1, 0.0), C('p09', -0.3), 'the weight-loss drugs known as ', 'GLP-1s', '')])
P_('p09', 'p09', 'p09b', d0=0, caps=[(C('p09', 0.1), S_('p09', 1, -0.2), 'its members should mirror ', 'the national rate of use', ''),
                               (S_('p09', 1, 0.0), C('p09a', -0.1), 'roughly ', '13 percent', ''), (C('p09a', 0.1), C('p09b', -0.3), 'and she put ', 'the pitch', ' like this')])
Q_('p09b', ['For the GLP-1 user,', 'we are perfectly positioned', 'to meet that customer'], 1, 'perfectly positioned', 'Colleen Keating',
   'chief executive of Planet Fitness, on its earnings call, 24 February 2026', Wd('p09b', 'perfectly', -0.1), size=92, t_attr=C('p09b', 1.0))
T95S = Wd('p11', '95 percent', -0.2)
A_('p10', strength_scene(C('p10', -0.2), C('p10', 0.5), [R('of owners who opened or|remodelled a club, last year', T95S, T95S + 0.9, 0, 95, pct0, True)],
                         head=('the newer layout', C('p11', 0.0)),
                         lines=[(C('p10', 0.1), 'strength training is essential for those users, she said'), (S_('p11', 1, 0.0), 'reported as a more balanced mix of strength and cardio')]))
P_('p11a', 'p11a', 'p12', caps=[(C('p11a', 0.2), C('p12', -0.3), 'the clubs now carry ', 'free weights and plate-loaded machines', '')])
P_('p12', 'p12', 'q01', d1=-1.0, caps=[(C('p12', 0.1), C('q01', -1.2), 'built for people who don’t come, now selling to people ', 'who’ve been told they should', '')])

# ================= q: the debt and the old owners =================
P_('q01', 'q01', 'q02', d0=-1.0, caps=[(C('q01', 0.1), C('q02', -0.3), 'now follow the money ', 'upstairs', '')])
T25, T108 = Wd('q02', 'about 2.5', -0.1), Wd('q05', '108', -0.3)
BOND = A_('q02', bond_scene(C('q02', -0.2), [R('owed: about', T25, T25 + 0.9, 0, 2.5, fB1, True), R('interest, last year', T108, T108 + 0.9, 0, 108, fM)],
                            t_lock=S_('q03', 2, 0.5), head=('Planet Fitness’s debt', C('q02', 0.0)),
                            lines=[(C('q03', 0.0), 'it isn’t an ordinary loan'), (C('q04', 0.0), 'if the debt cover slips, or sales fall below certain levels'),
                                   (Wd('q04', 'the lenders', -0.1), 'the lenders can start taking repayment faster')]))
TSETUP = Wd('q03', 'set up', -0.2)
P_('q03', S_('q03', 1, -0.2), S_('q03', 2, -0.2), d0=0, d1=0, caps=[(S_('q03', 1, 0.1), TSETUP - 0.1, 'most of its American revenue-generating assets: ', 'separate companies', ''),
                                                                    (TSETUP + 0.1, S_('q03', 2, -0.4), 'set up to ', 'stand apart in a bankruptcy', '')])
BACK(S_('q03', 2, -0.2), BOND)
T750, T54 = Wd('q06', 'another 750', -0.1), Wd('q06', 'about 5.4', -0.1)
A_('q06', bond_scene(C('q06', -0.2), [R('borrowed in December', T750, T750 + 0.9, 0, 750, fM, True), R('at about', T54, T54 + 0.6, 0, 5.4, pct1)],
                     new=(T750 - 0.3, '$750M', 'at about 5.4%'), old=(S_('q06', 1, 0.2), 'less than 4%', 'the older debt, paid off'),
                     head=('December', C('q06', 0.0)), lines=[(S_('q06', 1, 0.0), 'and paid off older debt that had cost less than 4%')], name='notes2'))
P_('q07', 'q07', 'q08', caps=[(C('q07', 0.1), S_('q07', 1, -0.2), 'much of the money has gone ', 'back to shareholders', ''),
                              (S_('q07', 1, 0.0), C('q08', -0.3), 'last year: ', '$500 million', ' buying back its own shares')])
P_('q08', 'q08', 'q09', caps=[(C('q08', 0.1), S_('q08', 1, -0.2), 'on paper, it now owes ', 'more than it owns', ''),
                              (S_('q08', 1, 0.0), C('q09', -0.3), 'the shareholders’ stake: ', 'minus $483 million', '')])
P_('q09', 'q09', S_('q10', 1, -0.2), d1=0, caps=[(C('q09', 0.1), C('q10', -0.3), 'one more bill, ', 'from 2015', ''),
                                                (C('q10', 0.1), S_('q10', 1, -0.3), 'at the listing, agreements with ', 'its owners from before', '')])
P_('q10b', S_('q10', 1, -0.2), 'q11', d0=0, caps=[(S_('q10', 1, 0.1), C('q11', -0.3), 'including the private equity firm that ', 'bought a majority in 2012', '')])
T54M, T416 = Wd('q12', 'about 54', -0.1), Wd('q12', 'almost 416', -0.1)
A_('q11', taxform_scene(C('q11', -0.2), Wd('q11', '85 percent', -0.3), [R('paid to them, last year: about', T54M, T54M + 0.9, 0, 54, fM, True),
                                                                        R('booked, still to come: almost', T416, T416 + 0.9, 0, 416, fM)],
                        head=('when certain tax savings come out of that history', C('q11', 0.0)), lines=[(S_('q11', 1, 0.0), 'Planet Fitness keeps 15%'), (C('q13', 0.0), 'whether or not they still own a single share')]))
# q13: no photo shows it; the tax form stays on with the line

# ================= r: the price of a club, and the rivals =================
P_('r01', 'r01', S_('r02', 1, -0.2), d0=-0.6, d1=0, caps=[(C('r01', 0.1), C('r02', -0.3), 'the price of ', 'a club itself', ''),
                                                          (C('r02', 0.2), S_('r02', 1, -0.3), '2022: Planet Fitness bought ', 'one of its biggest franchisees', '')])
T114, T800, T7M = Wd('r02', '114 clubs', -0.2), Wd('r02', '800 million', -0.2), Wd('r03', 'A little over 7', 0.2)
T8, T216, T27M = Wd('r04', 'eight', -0.1), Wd('r04', '21.6', -0.2), Wd('r04', 'About 2.7', 0.0)
A_(S_('r02', 1, -0.2), store_scene(S_('r02', 1, -0.15), [R('Sunshine Fitness:|clubs', T114, T114 + 0.8, 0, 114, fI, more=[('sold in California:|clubs', T8, T8 + 0.5, 0, 8, fI)]),
                                                         R('the price:', T800, T800 + 0.9, 0, 800, fM, more=[('the price:', T216, T216 + 0.9, 0, 21.6, fM1)]),
                                                         R('a club: a little over', T7M, T7M + 0.8, 0, 7, lambda v: f'${v:.0f}M', True, more=[('a club: about', T27M, T27M + 0.8, 0, 2.7, fM1)])],
                                   head=('a club, for sale', S_('r02', 1, 0.0)),
                                   lines=[(Wd('r03', 'Our', -0.1), 'our arithmetic'), (C('r04', 0.1), 'last year, the other way: eight of its own clubs, to a franchisee')],
                                   name='storefront_sale'))
TBF = S_('r05', 2, -0.2)
T100 = Wd('r05', 'for about 100', -0.2)
P_('r05', 'r05', 'r06', d0=0, caps=[(C('r05', 0.1), S_('r05', 1, -0.15), 'this year: a chain in ', 'Portugal', ''), (S_('r05', 1, 0.0), TBF - 0.2, '', 'Be-Fit', ''),
                                     (TBF + 0.1, T100 - 0.1, '', '25 clubs', ', about 80,000 members'), (T100 + 0.1, C('r06', -0.3), 'about ', '€100 million', ' in cash')])
# r06: no photo shows Blink Fitness; the storefront drawing starts with the line
T121, T60G = Wd('r07', '121', -0.2), Wd('r07', 'for 60', 0.0)
A_('r06', store_scene(C('r06', -0.2), [R('PureGym paid', T121, T121 + 0.9, 0, 121, fM, True), R('Blink Fitness:|gyms', T60G, T60G + 0.8, 0, 60, fI), None],
                      head=('Blink Fitness, bankrupt: its gyms for sale', C('r06', 0.0)),
                      lines=[(C('r06', 0.1), 'in 2024, it even tried to buy a rival'), (S_('r06', 1, 0.0), 'Blink Fitness went bankrupt; Planet Fitness made late bids'),
                             (C('r07', 0.0), 'the judge chose the British chain PureGym instead'), (S_('r07', 2, 0.0), 'its offer would avoid antitrust risks, she said')], name='storefront_bid'))
P_('r08', 'r08', S_('r08', 2, -0.2), d1=0, caps=[(C('r08', 0.1), S_('r08', 1, -0.2), 'the low-price model ', 'has been copied', ''),
                                                 (S_('r08', 1, 0.0), S_('r08', 2, -0.3), 'Crunch Fitness: more than ', '500 gyms', ', over three million members')])
P_('r08b', S_('r08', 2, -0.2), 'r09', d0=0, caps=[(S_('r08', 2, 0.1), S_('r08', 3, -0.3), '2025: ', 'Leonard Green', ' bought control'),
                                                  (S_('r08', 3, 0.0), C('r09', -0.3), 'the price ', 'wasn’t disclosed', '')])
T3531, T255 = Wd('r09', '3,531', -0.4), Wd('r10', 'about 255', -0.2)
A_('r09', tags_t_scene(C('r09', -0.2), [('$3,531', 'a year', S_('r09', 1, -0.1), T3531, 'Life Time|per membership, last year'), ('$255', 'a year', C('r10', -0.2), T255, 'Planet Fitness clubs|per member (our arithmetic)')],
                     head=('at the top of the market, a different business', C('r09', 0.0)),
                     lines=[(S_('r09', 1, 0.0), 'the luxury chain Life Time')], name='tags2'))
TLT, TPF = Wd('r11', '189', -0.2), Wd('r11', 'almost 2,900', -0.1)
A_('r11', clubrows_scene(C('r11', -0.2), [(230, 3, 9, 'Life Time', (TLT, TLT + 0.8, 189, fI, 'clubs')),
                                          (720, 15, 145, 'Planet Fitness', (TPF, TPF + 1.0, 2900, fI, 'clubs: almost'))],
                         head=('at the end of last year', C('r11', 0.0))))
P_('r12', 'r12', S_('r12', 2, -0.2), d1=0, caps=[(C('r12', 0.1), S_('r12', 1, -0.2), 'one sells ', 'the gym', ''), (S_('r12', 1, 0.0), S_('r12', 2, -0.3), 'the other sells ', 'the idea of going', '')])
P_('r12b', S_('r12', 2, -0.2), 'v01', d0=0, d1=-0.6, caps=[(S_('r12', 2, 0.1), C('v01', -0.8), 'and somebody has to own ', 'the building it’s sold in', '')])

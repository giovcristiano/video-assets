"""The Economics of Owning a Costco: the extension, chapters j to q (between chapter i and the verdict v).
Imported by cst.py, which has already set up the house library and the helpers (P_, A_, Q_, CP, Wd, SLOT, formats).
Drawings: cst_draw3.py (new) and the film's own cst_draw.py / cst_draw2.py (reused with new figures)."""
import sys as _sys
from house import *
import house as Hs
from cst_draw import *
from cst_draw2 import *
from cst_draw3 import *
import cst_draw as D
G = _sys.modules['__main__'] if hasattr(_sys.modules['__main__'], 'P_') else _sys.modules['cst']
P_, A_, Q_, CP, Wd, PHOTOS, SLOT = G.P_, G.A_, G.Q_, G.CP, G.Wd, G.PHOTOS, G.SLOT
usd, usd2, fI, fB0, fB1, fM, fMn, pct0, pct1, const = G.usd, G.usd2, G.fI, G.fB0, G.fB1, G.fM, G.fMn, G.pct0, G.pct1, G.const
fM1 = lambda v: f'${v:.1f}M'
fMm1 = lambda v: f'{v:.1f}M'
fc1 = lambda v: f'{v:.1f}¢'
ftimes = lambda v: f'{v:.0f}×'

# SLOTS_X_BEGIN
SLOT.update({
    'j01': ('j08', 'Houston, Texas', None, (0.5, 0.55)), 'j05': ('j05', 'Villebon-sur-Yvette, France'), 'j08': ('j01', 'Bend, Oregon', None, (0.4, 0.6)),
    'j09': ('j04', 'Moriyama, Nagoya, Japan'), 'j10': ('j02', 'Wasaga Beach, Ontario, Canada', None, (0.6, 0.55)), 'j12': ('n02', 'Federal Way, Washington'),
    'j15': ('j03', 'Moriyama, Nagoya, Japan', None, (0.5, 0.6)),
    'k01': ('k13', 'Waltham, Massachusetts'), 'k03': ('k01', 'Kawasaki, Japan', None, (0.62, 0.45)), 'k06': ('k03',), 'k09': ('k08', 'Miami area, Florida'),
    'k12': ('k10', 'Billings, Montana'), 'k13': ('k02', 'Kawasaki, Japan'),
    'l01': ('l02', 'Bogalusa, Louisiana'), 'l02': ('m05',), 'l06': ('l05', 'Taipei, Taiwan', None, (0.62, 0.5)), 'l07': ('l06', None, None, (0.62, 0.5)),
    'l08': ('l12', 'Long Beach, California'), 'l11': ('l09', 'Washington, D.C.'), 'l14': ('l17', 'Washington, D.C.'), 'l15': ('l16', 'Pasir Panjang, Singapore'),
    'm01': ('m04', 'Federal Way, Washington'), 'm05': ('e09', 'Mountain View, California'), 'm06': ('j10',), 'm07b': ('o03', 'Kaohsiung, Taiwan'),
    'm12': ('o18', 'Edmonton, Alberta, Canada', (1.0, 1.04), (0.5, 0.6)),
    'n01': ('k11', 'Neihu, Taipei, Taiwan'), 'n02': ('j11',), 'n02a': ('m02', 'Taichung, Taiwan'), 'n04': ('n01', 'Federal Way, Washington'),
    'n06a': ('q07', 'Waterford, Connecticut', None, (0.35, 0.5)), 'n07': ('g02', 'Neihu, Taipei, Taiwan'), 'n09': ('o05', 'Hsinchu, Taiwan'),
    'o01': ('o08', 'Docklands, Melbourne, Australia'), 'o04': ('o09', 'Brampton, Ontario, Canada'), 'o04a': ('o06', 'Auckland, New Zealand'),
    'o06': ('o07', 'Canberra, Australia'), 'o07': ('o13', 'Pudong, Shanghai'), 'o08': ('o12', 'Nanjing Road, Shanghai'), 'o12': ('o04', 'Chiayi, Taiwan'),
    'p01': ('j12', 'Kadoma, Osaka, Japan'), 'p04': ('p02',), 'p06': ('e01',), 'p08': ('q14',), 'p11': ('p01', 'Columbus, Ohio'),
    'q01': ('q09', 'Bentonville, Arkansas'), 'q02': ('q01', 'Pittsfield Township, Michigan'), 'q03a': ('q05', 'Port Charlotte, Florida'),
    'q07': ('q17', 'Brentwood, California', (1.02, 1.06)), 'q08': ('g04', 'Livermore, California'), 'q10': ('q13', 'Times Square, New York'),
    'q11': ('k12', 'Tokoname, Japan'),
})
# SLOTS_X_END

# ================= j: one warehouse =================
TJ = C('j02', 0.5)
P_('j01', 'j01', TJ, d0=-0.6, d1=0, caps=[(C('j01', 0.1), TJ - 0.2, 'now take ', 'one warehouse', '')])
T292, T187, T306 = Wd('j02', '292 million', -0.2), Wd('j03', '187 million', -0.2), Wd('j04', '306 million', -0.2)
A_(TJ, carpark_scene(TJ + 0.05, [(C('j03', -0.3), 'first year, on course for', (T187, T187 + 0.9, 187, fM), 'opened last year|25 warehouses', False),
                                 (TJ, 'last year', (T292, T292 + 0.9, 292, fM), 'the average Costco|all 939', False),
                                 (C('j04', -0.3), 'last year, on average', (T306, T306 + 0.9, 306, fM), 'opened 2017 or earlier|741 warehouses', True)],
                     head=('what one warehouse sells, by when it opened', TJ + 0.2), lines=[(S_('j02', 1, 0.0), 'but that average hides a slow start')]), d=0)
P_('j05', 'j05', 'j06', caps=[(C('j05', 0.1), S_('j05', 1, -0.2), 'a Costco doesn’t open at ', 'full speed', ''),
                              (S_('j05', 1, 0.0), C('j06', -0.3), 'it grows into ', 'its car park', ', year after year')])
T161, T186 = Wd('j07', '161,000', -0.2), Wd('j07', '18.6 million', -0.2)
A_('j06', build_scene(C('j06', -0.2), C('j07', -0.2), [R('floor, square feet: about', T161, T161 + 0.9, 0, 161000, fI),
                                                      R('the estimated cost: about', T186, T186 + 0.9, 0, 18.6, fM1, True)],
                      t_roof=Wd('j07', 'in Forney', -0.2), slab=(Wd('j07', 'in Forney', 0.0), 'one new warehouse|Forney, Texas'),
                      head=('one Texas filing', C('j07', 0.0)), lines=[(C('j06', 0.1), 'the building isn’t the expensive part')]))
P_('j08', 'j08', 'j09', caps=[(C('j08', 0.1), S_('j08', 1, -0.2), 'that’s the building and ', 'the refrigeration', ''),
                              (S_('j08', 1, 0.0), C('j09', -0.3), '', 'not the land', '')])
P_('j09', 'j09', 'j10', caps=[(C('j09', 0.1), S_('j09', 1, -0.2), 'last year: ', '28 openings', ', three of them moves'),
                              (S_('j09', 1, 0.0), C('j10', -0.3), 'of the 25 new ones, ', '18 in America', '')])
P_('j10', 'j10', 'j11', caps=[(C('j10', 0.1), S_('j10', 1, -0.2), 'this year: up to ', '33', ' new warehouses'),
                              (S_('j10', 1, 0.0), C('j11', -0.3), 'and about ', '$7.5 billion', ' on property and equipment')])
T355, T939, T380 = Wd('j11', '355,000', -0.2), Wd('j11', '939', -0.2), Wd('j11', 'almost 380', -0.1)
A_('j11', warehouse_scene(C('j11', -0.2), [R('staff', T355, T355 + 1.0, 0, 355000, fI), R('a building: almost', T380, T380 + 0.8, 0, 380, fI, True)],
                          floor=(T939, 'spread over 939 warehouses'),
                          head=('the people', C('j11', 0.0)), lines=[(Wd('j11', 'counting', -0.1), 'counting the depots and head office'), (S_('j11', 1, 0.0), 'our arithmetic')],
                          name='staff'))
P_('j12', 'j12', 'j13', caps=[(C('j12', 0.1), S_('j12', 1, -0.2), 'and the shoppers come back ', 'more often', ''),
                              (S_('j12', 1, 0.0), S_('j12', 2, -0.2), 'last year: ', '3%', ' more visits'),
                              (S_('j12', 2, 0.0), C('j13', -0.3), 'and ', '5%', ' more spent each time')])
T33, T3213, T100 = Wd('j13', 'about 33', -0.1), Wd('j13', '3,213', -0.2), C('j14', -0.1)
A_('j13', cart_scene(C('j13', -0.2), [R('trips in 2025: about', T33, T33 + 0.9, 0, 33, fI), R('spent in the year', T3213, T3213 + 1.0, 0, 3213, usd),
                                      R('a trip: slightly under', T100, T100 + 0.7, 0, 100, usd, True)],
                     [(C('j13', -0.2), 0.0, 0), (T33, 0.55, 1.2), (T3213, 0.9, 1.4)],
                     head=('by one estimate, the average Costco shopper', C('j13', 0.0))))
P_('j15', 'j15', 'k01', d1=-0.6, caps=[(C('j15', 0.1), S_('j15', 1, -0.2), 'every new warehouse is a bet that ', 'takes years to pay', ''),
                                       (S_('j15', 1, 0.0), C('k01', -0.8), 'Costco keeps ', 'placing more of them', '')])

# ================= k: the treasure hunt =================
P_('k01', 'k01', 'k03', d0=-0.6, caps=[(C('k01', 0.1), C('k02', -0.2), 'now ', 'walk inside', ''),
                                       (C('k02', 0.0), S_('k02', 1, -0.2), 'no signs over the aisles telling you ', 'what’s in them', ''),
                                       (S_('k02', 1, 0.0), C('k03', -0.3), 'and ', 'things move', '')])
P_('k03', 'k03', 'k04', caps=[(C('k03', 0.1), S_('k03', 1, -0.2), 'some items turn up for a few weeks, then ', 'they’re gone', ''),
                              (S_('k03', 1, 0.0), C('k04', -0.3), 'Costco’s own name for it: ', 'the treasure hunt', '')])
T77 = Wd('k04', 'more than 77', -0.1)
TEL, TFU, TTI, TJE = S_('k05', 0, -0.1), S_('k05', 1, -0.1), S_('k05', 2, -0.15), S_('k05', 2, 0.65)
A_('k04', treasure_scene(C('k04', -0.2), [('tv', C('k04', 0.1), TFU, 'electronics', TEL), ('chair', TFU, TTI, 'furniture'), ('tires', TTI, TJE, 'tires'), ('ring', TJE, None, 'jewellery')],
                         [R('non-food goods sold|last year: more than', T77, T77 + 1.0, 0, 77, fB0, True)],
                         head=('a lot of the hunt isn’t food', C('k04', 0.0)),
                         lines=[(S_('k04', 2, 0.0), 'more than a quarter of everything (our arithmetic)')]))
P_('k06', 'k06', 'k07', caps=[(C('k06', 0.1), S_('k06', 1, -0.2), 'December 2023: about ', '$100 million', ' of one-ounce gold bars'),
                              (S_('k06', 1, 0.0), C('k07', -0.3), 'in a ', 'single quarter', '')])
TG1, TG2 = Wd('k07', 'between 100', 0.0), Wd('k07', 'and 200', 0.0)
A_('k07', treasure_scene(C('k07', -0.2), [('gold', C('k07', 0.0), None, 'one-ounce gold bars')],
                         [R('an analyst’s estimate,|a month: from', TG1, TG1 + 0.7, 0, 100, fM, more=[('an analyst’s estimate,|a month: between', TG2, TG2 + 0.8, 100, 200, lambda v: f'$100–{v:.0f}M')])],
                         head=('the next spring, one analyst’s estimate', C('k07', 0.0)),
                         lines=[(C('k08', 0.0), 'the profit on them: low, at best')], name='treasure_gold'))
P_('k09', 'k09', 'k10', caps=[(C('k09', 0.1), S_('k09', 1, -0.2), 'then there are ', 'the cars', ''),
                              (S_('k09', 1, 0.0), C('k10', -0.3), 'Costco doesn’t sell them itself: it arranges them ', 'through dealers', '')])
T500K, T3C = Wd('k10', 'more than 500,000', -0.1), Wd('k11', 'at least 3', -0.1)
A_('k10', treasure_scene(C('k10', -0.2), [('car', C('k10', 0.0), None, None)],
                         [R('vehicles a year, over five|years: more than', T500K, T500K + 1.0, 0, 500000, fI),
                          R('of every vehicle sold in|America: at least', T3C, T3C + 0.6, 0, 3, pct0, True)],
                         head=('Costco’s auto programme, 2024', C('k10', 0.0)),
                         lines=[(C('k11', 0.0), 'by the reporter’s reckoning')], name='treasure_car'))
P_('k12', 'k12', 'k13', caps=[(C('k12', 0.1), S_('k12', 1, -0.2), 'and online, it sells ', 'caskets', ''),
                              (S_('k12', 1, 0.0), C('k13', -0.3), 'delivered to ', 'the funeral home', '')])
P_('k13', 'k13', 'l01', d1=-0.6, caps=[(C('k13', 0.1), S_('k13', 2, -0.2), 'none of it was on your list: ', 'that’s the point', ''),
                                       (S_('k13', 2, 0.0), C('l01', -0.8), 'the list gets you in; ', 'the hunt keeps you walking', '')])

# ================= l: the supplier's side, and the tariffs =================
P_('l01', 'l01', 'l02', d0=-0.6, caps=[(C('l01', 0.1), S_('l01', 1, -0.1), 'then there’s ', 'the other side of the pallet', ''),
                                       (S_('l01', 1, 0.0), C('l02', -0.3), '', 'the supplier', '')])
P_('l02', 'l02', 'l03', caps=[(C('l02', 0.1), S_('l02', 1, -0.2), 'fewer than 4,000 items: every one ', 'a very big order', ''),
                              (S_('l02', 1, 0.0), C('l03', -0.3), 'and losing one ', 'hurts', '')])
SLOTS = ['Coca-Cola soft drinks', 'Dasani water', 'Vitamin Water', 'energy drinks']
TSL = [Wd('l03', 'The soft drinks', -0.1), Wd('l03', 'Dasani', -0.1), Wd('l03', 'Vitamin', -0.1), Wd('l03', 'several energy', -0.1)]
A_('l03', slot_scene(C('l03', -0.2), SLOTS, TSL, head=('November 2009: Costco stopped reordering Coca-Cola', C('l03', 0.1)),
                     lines=[(C('l04', 0.0), 'it told its members why, on its website')]))
Q_('l05', ['At this time, Coca-Cola has not', 'provided Costco with competitive pricing', 'so that we may pass along the value', 'our members deserve.'], 1, 'competitive pricing',
   'Costco', 'on its website, November 2009 (reported by Supermarket News, 18 November 2009)', Wd('l05', 'competitive pricing', 0.0), size=74, t_attr=C('l05', 1.2))
P_('l06', 'l06', 'l07', caps=[(C('l06', 0.1), S_('l06', 1, -0.2), 'Costco didn’t pull the stock ', 'off the shelves', ''),
                              (S_('l06', 1, 0.0), C('l07', -0.3), 'it just ', 'stopped buying more', '')])
P_('l07', 'l07', 'l08', caps=[(C('l07', 0.1), S_('l07', 1, -0.2), 'about three weeks later: ', 'settled', ''),
                              (S_('l07', 1, 0.0), C('l08', -0.3), 'neither side gave ', 'the terms', '')])
P_('l08', 'l08', 'l09', caps=[(C('l08', 0.1), S_('l08', 1, -0.2), 'the pressure ', 'hasn’t eased', ''),
                              (S_('l08', 1, 0.0), C('l09', -0.7), 'faster stock turns, and ', 'improved payment terms', ' with suppliers')])
T500 = Wd('l10', 'about 500', -0.1)
A_('l09', port_scene(C('l09', -0.6), [R('emergency tariffs paid: about', T500, T500 + 0.9, 0, 500, fM, True)], out=(C('l10', 0.2), T500 + 0.4),
                     head=('from February 2025, America’s emergency tariffs on imports', C('l10', 0.0)), lines=[(C('l09', 0.0), 'then came the tariffs')]), d=-0.6)
P_('l11', 'l11', 'l12', caps=[(C('l11', 0.1), C('l12', -0.3), 'February 2026: the Supreme Court rules those tariffs ', 'unlawful', '')])
T184, T155 = Wd('l12', '184 million', -0.2), Wd('l12', 'Another 155', 0.0)
A_('l12', port_scene(C('l12', -0.2), [R('back by the end of last year', T184, T184 + 0.9, 0, 184, fM, True), R('came in after', T155, T155 + 0.9, 0, 155, fM)],
                     back=(C('l12', 0.2), T155 + 0.4), board='REFUNDS', head=('after the ruling', C('l12', 0.0)),
                     lines=[(C('l13', 0.0), 'most of it, it says, goes back into value for members')], name='port_refund'))
TASK = Wd('l14', 'asking for', -0.2)
P_('l14', 'l14', 'l15', caps=[(C('l14', 0.1), TASK, 'March 2026: ', 'four class actions', ' against Costco'),
                              (TASK + 0.2, C('l15', -0.3), 'asking for the tariffs passed on to members ', 'to be refunded', '')])
P_('l15', 'l15', 'm01', d1=-0.6, caps=[(C('l15', 0.1), S_('l15', 1, -0.2), 'when a cost goes up, ', 'somebody pays it', ''),
                                       (S_('l15', 1, 0.0), C('m01', -0.8), 'Costco’s whole model is arguing about ', 'who', '')])

# ================= m: the executive card, worked through =================
P_('m01', 'm01', 'm03', d0=-0.6, caps=[(C('m01', 0.1), C('m02', -0.2), 'back to the card: ', 'the expensive one', ''),
                                       (C('m02', 0.0), S_('m02', 1, -0.2), 'the executive membership: ', '$130', ''),
                                       (S_('m02', 1, 0.0), C('m03', -0.3), '', '$65 more', ' than the basic card')])
T3250 = Wd('m03', '3,250', -0.2)
A_('m03', receipt_scene(C('m03', -0.2), [('the extra fee', C('m03', -0.1), C('m03', 0.0), 65, 65, usd, ''),
                                         ('spent in a year', T3250, T3250 + 1.0, 0, 3250, usd, ''),
                                         ('2% back', T3250 + 1.3, T3250 + 2.0, 0, 65, usd, 'accrule')],
                        notes=[(T3250 + 2.2, 2, 2, ['$65', 'the extra fee, paid back'], True)], title='ONE MEMBER, ONE YEAR',
                        lines=[(C('m03', 0.0), 'the executive card pays 2% back'), (S_('m03', 2, 0.0), 'our arithmetic'), (C('m04', 0.0), '$62.50 a week')],
                        head=('the executive card, worked through', C('m03', 0.0)), name='receipt_exec'))
P_('m05', 'm05', 'm06', caps=[(C('m05', 0.1), S_('m05', 1, -0.2), 'set that against ', 'the estimate', ' for shoppers'),
                              (S_('m05', 1, 0.0), S_('m05', 2, -0.2), 'the average shopper: ', '$3,213', ' a year'),
                              (S_('m05', 2, 0.0), C('m06', -0.3), '', 'just short', ' of the line')])
P_('m06', 'm06', 'm07', caps=[(C('m06', 0.1), S_('m06', 1, -0.2), 'the reward stops at ', '$1,250', ''),
                              (S_('m06', 1, 0.0), C('m07', -0.3), 'reaching it takes ', '$62,500', ' of shopping (our arithmetic)')])
T423, T354 = Wd('m07', '42.3', -0.2), Wd('m07', '35.4', -0.2)
A_('m07', cards_scene(C('m07', -0.2), [dict(cx=490, w=800, title='EXECUTIVE', dark=True, t=T354, acc=False, phases=[(T354, T354 + 0.9, 0, 35.4, fMm1)], lab=[(T354, 'members, two|years before')]),
                                       dict(cx=1430, w=800, title='EXECUTIVE', dark=True, t=T423, phases=[(T423, T423 + 0.9, 0, 42.3, fMm1)], lab=[(T423, 'members,|last year')])],
                      head=('still, the upgrades keep coming', C('m07', 0.0)), y0=270,
                      lines=[(C('m07a', 0.0), 'almost 7 million more, in two years (our arithmetic)')], name='cards_exec'))
P_('m07b', 'm07b', 'm08', caps=[(C('m07b', 0.1), S_('m07b', 1, -0.2), 'three things that ', 'materially influence', ' its profit'),
                                (S_('m07b', 1, 0.0), S_('m07b', 2, -0.1), '', 'growing the membership', ''),
                                (S_('m07b', 2, 0.0), S_('m07b', 3, -0.1), 'getting more of it onto ', 'the executive card', ''),
                                (S_('m07b', 3, 0.0), C('m08', -0.3), 'and ', 'keeping it', '')])
T34R = Wd('m08', 'almost 3.4', -0.1)
A_('m08', receipt_scene(C('m08', -0.2), [('membership fees', C('m08', -0.1), C('m08', 0.0), 5.9, 5.9, fB1, ''),
                                         ('the 2% reward: almost', T34R, T34R + 0.9, 0, 3.4, lambda v: f'−${v:.1f}B', 'accrule')],
                        notes=[(C('m09', 0.1), 1, 1, ['more than half', 'of the fees'], True)],
                        lines=[(C('m08', 0.0), 'the reward isn’t free'), (S_('m08', 1, 0.0), 'it comes off Costco’s sales'), (S_('m09', 1, 0.0), 'our arithmetic')],
                        head=('Costco, last year', C('m08', 0.0)), name='receipt_reward'))
T3R, T3F = Wd('m10', 'just over 3', -0.1), Wd('m10a', 'just over 3', -0.1)
A_('m10', cards_scene(C('m10', -0.2), [dict(cx=490, w=800, title='EXECUTIVE', dark=True, phases=[(T3R, T3R + 0.9, 0, 3.0, fB1)], lab=[(C('m10', 0.0), 'rewards not yet|spent: just over')]),
                                       dict(cx=1430, w=800, title='MEMBERSHIP', t=C('m10a', -0.1), acc=False, phases=[(T3F, T3F + 0.9, 0, 3.0, fB1)],
                                            lab=[(C('m10a', -0.1), 'fees for months not|yet used: just over')])],
                      head=('what Costco owed its members, at the end of last year', C('m10', 0.0)), y0=270,
                      lines=[(Wd('m10', 'rewards', 0.0), 'rewards they hadn’t spent yet'), (C('m10a', 0.1), 'and fees for months of membership not used yet'),
                             (C('m11', 0.0), 'rewards that don’t expire'), (S_('m11', 1, 0.0), 'and can only be spent at a Costco')], name='cards_owed'))
P_('m12', 'm12', 'n01', d1=-0.6, caps=[(C('m12', 0.1), C('n01', -0.8), 'the 2% is a refund that comes back ', 'through the same doors', '')])

# ================= n: the fee through history =================
P_('n01', 'n01', 'n02', d0=-0.6, caps=[(C('n01', 0.1), S_('n01', 1, -0.2), 'then there’s the price of ', 'the card itself', ''),
                                       (S_('n01', 1, 0.0), C('n02', -0.3), 'and how rarely ', 'it moves', '')])
P_('n02', 'n02', 'n02a', caps=[(C('n02', 0.1), C('n02a', -0.3), '1983: a business member at the first Costco paid ', '$25', ' a year')])
P_('n02a', 'n02a', 'n03', caps=[(C('n02a', 0.1), S_('n02a', 1, -0.2), 'the first rise came in ', '1992', ''),
                                (S_('n02a', 1, 0.0), C('n03', -0.3), '', 'five dollars', ', brought in market by market')])
TPRE = C('n03', -9.0)
EVS = [(1983, '$25', TPRE), (1992, '$30', TPRE), (2000, '$45', Wd('n03', '45 dollars', -0.1)), (2006, '$50', Wd('n03', ', 50.', 0.0)),
       (2011, '$55', Wd('n03', ', 55.', 0.0)), (2017, '$60', Wd('n03', ', 60.', 0.0)), (2024, '$65', Wd('n03', ', 65.', 0.0))]
A_('n03', feeline_scene(C('n03', -0.2), EVS, fig_lab='the basic card, a year', head=('the membership fee, in America', C('n03', 0.0))))
P_('n04', 'n04', 'n05', caps=[(C('n04', 0.1), S_('n04', 1, -0.2), '', 'five dollars', ' at a time'),
                              (S_('n04', 1, 0.0), C('n05', -0.3), 'every ', 'five to seven years', ' or so')])
EXS = [(2000, '$100', C('n05', 0.3)), (2011, '$110', Wd('n05', '110', -0.1)), (2017, '$120', Wd('n05', '120', -0.1)), (2024, '$130', Wd('n05', '130', -0.1))]
TN420 = Wd('n06', 'about 420', -0.1)
A_('n05', feeline_scene(C('n05', -0.2), [(y_, f_, TPRE) for (y_, f_, _) in EVS], ex=EXS, fig_lab='the basic card, a year',
                        over=[(TN420, '$420M', 'a year, if all 84M|members paid $5 more')],
                        head=('and the executive card', C('n05', 0.0)),
                        lines=[(C('n06', 0.0), 'so what’s $5 worth?'), (S_('n06', 2, 0.0), 'our arithmetic')], name='feeline_exec'))
P_('n06a', 'n06a', 'n07', caps=[(C('n06a', 0.1), S_('n06a', 1, -0.2), 'rivals ', 'move in step', ''),
                                (S_('n06a', 1, 0.0), S_('n06a', 2, -0.2), 'BJ’s raised its fee in ', 'January 2025', ''),
                                (S_('n06a', 2, 0.0), C('n07', -0.3), 'Sam’s Club, in ', 'May 2026', '')])
P_('n07', 'n07', 'n07a', caps=[(C('n07', 0.1), S_('n07', 1, -0.2), 'the higher fee: about ', '30%', ' of last year’s growth in fee income'),
                               (S_('n07', 1, 0.0), C('n07a', -0.3), 'the rest: ', 'new members and upgrades', '')])
T48, T59 = Wd('n08', '4.8 billion', -0.2), Wd('n08', 'to 5.9', 0.0)
A_('n07a', months_scene(C('n07a', -0.2), (C('n07a', 0.3), SE_('n07a', 0, -0.2)),
                        [R('fee income, two years|before: just over', T48, T48 + 0.9, 0, 4.8, fB1), R('fee income, last year', T59, T59 + 0.9, 0, 5.9, fB1, True)],
                        head=('fees are booked month by month, across each year of membership', C('n07a', 0.0)),
                        lines=[(S_('n07a', 1, 0.0), 'so the 2024 rise was still adding to growth'), (C('n08', 0.0), 'in two years')]))
P_('n09', 'n09', 'o01', d1=-0.6, caps=[(C('n09', 0.1), S_('n09', 1, -0.2), 'the one price at Costco that’s ', 'meant to go up', ''),
                                       (S_('n09', 1, 0.0), C('o01', -0.8), '', 'slowly', '')])

# ================= o: abroad =================
TO = C('o02', 0.1)
P_('o01', 'o01', TO, d0=-0.6, d1=0, caps=[(C('o01', 0.1), TO - 0.2, 'then there’s ', 'the rest of the world', '')])
T292o, T13 = Wd('o02', '292 warehouses', -0.2), Wd('o02', 'in 13', 0.0)
CTRY = [('Canada', 115, Wd('o03', 'Canada', -0.1)), ('Mexico', 43, Wd('o03', 'Mexico', -0.1)), ('Japan', 37, Wd('o03', 'Japan', -0.1)),
        ('Korea', 20, Wd('o03', 'Korea', -0.1)), ('Taiwan', 14, Wd('o03', 'Taiwan', -0.1)), ('Australia', 15, Wd('o03', 'Australia', -0.1)),
        ('Britain', 29, Wd('o03', 'Britain', -0.1)), ('Spain', 5, Wd('o03', 'Spain', -0.1)), ('France', 3, Wd('o03', 'France', -0.1)),
        ('Sweden', 2, Wd('o03', 'Sweden', -0.1)), ('Iceland', 1, Wd('o03', 'Iceland', -0.1)), ('New Zealand', 1, Wd('o03', 'New Zealand', -0.1)),
        ('China', 7, T13 + 0.6)]
A_(TO, countries_scene(TO + 0.05, CTRY, [R('outside America: warehouses', T292o, T292o + 1.0, 0, 292, fI, True)],
                       head=('Costco’s warehouses abroad', TO + 0.2), lines=[(T13, 'in 13 other countries (our arithmetic)')]), d=0)
P_('o04', 'o04', 'o04a', caps=[(C('o04', 0.1), S_('o04', 1, -0.2), 'including Canada: ', '27%', ' of the sales'),
                               (S_('o04', 1, 0.0), C('o04a', -0.3), 'and ', '35%', ' of the operating profit')])
P_('o04a', 'o04a', 'o05', caps=[(C('o04a', 0.2), C('o05', -0.3), 'beyond America and Canada: almost ', '$42.8 billion', ' of revenue')])
T45c, T35c = Wd('o05', 'about 4.5', -0.1), Wd('o05', 'about 3.5', -0.1)
A_('o05', cents_scene(C('o05', -0.2), [(C('o05', -0.2), 'operating profit kept from|every dollar: about', (T45c, T45c + 0.8, 4.5, fc1), 'outside America|and Canada', True),
                                       (S_('o05', 2, -0.3), 'operating profit kept from|every dollar: about', (T35c, T35c + 0.8, 3.5, fc1), 'in America', False)],
                      head=('per dollar, the foreign warehouses earn more', C('o05', 0.0)), lines=[(S_('o05', 3, 0.0), 'our arithmetic')]))
P_('o06', 'o06', 'o07', caps=[(C('o06', 0.1), S_('o06', 1, -0.2), 'members abroad renew ', 'a little less often', ''),
                              (S_('o06', 1, 0.0), C('o06a', -0.1), 'worldwide: ', '89.8%', ''),
                              (C('o06a', 0.0), C('o07', -0.3), 'in America and Canada: ', '92.3%', '')])
P_('o07', 'o07', 'o08', caps=[(C('o07', 0.1), C('o08', -0.3), 'mainland China: ', 'how badly people wanted in', '')])
P_('o08', 'o08', 'o09', caps=[(C('o08', 0.1), C('o09', -0.3), 'its first warehouse there: ', 'Shanghai', ', 27 August 2019')])
TSHUT = Wd('o10', 'shut early', -0.1)
A_('o09', gate_scene(C('o09', -0.2), [(C('o09', -0.2), 'WAIT TO PARK: 3 HOURS'), (TSHUT, 'CLOSED EARLY')], t_deny=TSHUT + 0.1,
                     head=('Shanghai, opening day', C('o09', 0.0)), lines=[(C('o09', 0.1), 'signs warned of a three-hour wait to park'), (C('o10', 0.1), 'that afternoon it shut early')],
                     name='gate_china'))
Q_('o11', ['Due to the extremely large crowds', 'at the newly opened supermarket,', 'for the safety of the public we urge', 'that residents consume in a rational manner'], 3,
   'consume in a rational manner', 'the local district government, Shanghai', 'quoted by a state-run outlet on the opening day (reported by CNBC, 27 August 2019)',
   Wd('o11', 'consume in', 0.0), size=74, t_attr=C('o11', 1.2))
P_('o12', 'o12', 'p01', d1=-0.6, caps=[(C('o12', 0.1), C('o13', -0.2), 'Costco now has ', 'seven warehouses', ' in China'),
                                       (C('o13', 0.0), S_('o13', 1, -0.2), 'the formula ', 'travels', ''),
                                       (S_('o13', 1, 0.0), C('p01', -0.8), 'a warehouse, a card, and ', 'a queue', '')])

# ================= p: the people at the top, and the union =================
P_('p01', 'p01', 'p03', d0=-0.6, caps=[(C('p01', 0.1), C('p02', -0.2), 'now look at ', 'who runs it', ''),
                                       (C('p02', 0.0), C('p03', -0.3), 'in 43 years: ', 'three chief executives', '')])
A_('p03', ceo_badges_scene(C('p03', -0.2), [('Jim Sinegal', '1983 to 2011', Wd('p03', 'Jim Sinegal', -0.1)), ('Craig Jelinek', '2012 to 2023', Wd('p03', 'Craig', -0.1)),
                                            ('Ron Vachris', 'since January 2024', Wd('p03', 'Ron Vachris', -0.1))],
                           head=('in 43 years, three chief executives', C('p03', 0.0))))
P_('p04', 'p04', 'p06', caps=[(C('p04', 0.1), C('p05', -0.2), 'Ron Vachris started out as ', 'a forklift driver', ' at Price Club, in his teens'),
                              (C('p05', 0.0), C('p06', -0.3), 'most senior officers: with the company ', 'more than 25 years', '')])
P_('p06', 'p06', 'p07', caps=[(C('p06', 0.1), S_('p06', 1, -0.2), 'Jim Sinegal’s salary was reported as ', '$350,000', ' a year'),
                              (S_('p06', 1, 0.0), C('p07', -0.3), 'he explained it ', 'like this', '')])
Q_('p07', ['I figured that if I was making something', 'like 12 times more than the typical person', 'working on the floor, that that was', 'a fair salary.'], 1, '12 times more',
   'Jim Sinegal', 'Costco’s co-founder, then its chief executive, to ABC News 20/20 (2005)', Wd('p07', '12 times', 0.0), size=74, t_attr=C('p07', 1.2))
P_('p08', 'p08', 'p09', caps=[(C('p08', 0.1), S_('p08', 1, -0.2), 'today’s chief executive ', 'earns more', ''),
                              (S_('p08', 1, 0.0), C('p09', -0.3), 'in 2025, his total pay: just over ', '$13.9 million', '')])
T283, T49K, T930, T29K = Wd('p09', '283', -0.2), Wd('p09', '49,186', -0.2), Wd('p10', '930', -0.2), Wd('p10', '29,469', -0.2)
A_('p09', stubs_scene(C('p09', -0.2), [dict(t=C('p09', -0.2), title='Costco, 2025', ceo=(C('p09', -0.2), C('p09', -0.2), 13.9, fM1), ratio=(T283, T283 + 0.9, 283, ftimes),
                                            med=(T49K, T49K + 0.9, 49186, usd)),
                                       dict(t=C('p10', -0.1), title='Walmart, its 2025 filing', ceo=None, ratio=(T930, T930 + 0.9, 930, ftimes), med=(T29K, T29K + 0.9, 29469, usd))]))
STUBS_B = [dict(t=C('p14', -9.0), title='Costco, 2025', ceo=(C('p14', -9.0), C('p14', -9.0), 13.9, fM1), ratio=(C('p14', -9.0), C('p14', -9.0), 283, ftimes),
                med=(C('p14', -9.0), C('p14', -9.0), 49186, usd)),
           dict(t=C('p14', -9.0), title='Walmart, its 2025 filing', ceo=None, ratio=(C('p14', -9.0), C('p14', -9.0), 930, ftimes), med=(C('p14', -9.0), C('p14', -9.0), 29469, usd))]
P_('p11', 'p11', 'p12', caps=[(C('p11', 0.1), S_('p11', 1, -0.2), 'around ', '5%', ' of Costco’s staff are in unions'),
                              (S_('p11', 1, 0.0), C('p12', -0.3), 'the Teamsters represent more than ', '18,000', ' of them')])
T85 = Wd('p12', '85 percent', -0.2)
A_('p12', contract_scene(C('p12', -0.2), (T85, T85 + 0.9, 85, pct0), C('p13', 0.2), Wd('p13', 'tentative', 0.0),
                         head=('January 2025', C('p12', 0.0)), vote_lab=('of those members voted to', 'authorise a nationwide strike'),
                         lines=[(S_('p13', 1, 0.0), 'the next day: a tentative deal')]))
A_('p14', stubs_scene(C('p14', -0.2), STUBS_B, head=('even at Costco, the wage bill gets bargained over', C('p14', 0.0)),
                      lines=[(S_('p14', 1, 0.0), 'it just starts from higher up')], name='stubs_again'))

# ================= q: the rivals and the risks =================
TQ = S_('q02', 1, -0.2)
P_('q01', 'q01', TQ, d0=-0.6, d1=0, caps=[(C('q01', 0.1), C('q02', -0.2), 'and then there are ', 'the rivals', ''),
                                         (C('q02', 0.0), TQ - 0.2, 'Sam’s Club belongs to ', 'Walmart', '')])
P_('q02', TQ, 'q03', d0=0, caps=[(TQ + 0.2, S_('q02', 2, -0.2), 'it runs ', '601 clubs', ' in America'),
                                 (S_('q02', 2, 0.0), C('q03', -0.3), 'in the year to January 2026: ', '$93 billion', '')])
T155, T292q, T80 = Wd('q03', 'about 155', -0.1), Wd('q03', 'sells 292', 0.0), Wd('q04', 'Almost 80', -0.1)
RIV = lambda tc, ts, tb: [(tc, 'a warehouse, last year', (T292q, T292q + 0.9, 292, fM), 'Costco|939 warehouses', True),
                          (ts, 'a club: about', (T155, T155 + 0.9, 155, fM), 'Sam’s Club|601 clubs', False),
                          (tb, 'a club: almost', (T80, T80 + 0.9, 80, fM), 'BJ’s Wholesale|263 clubs, in 21 states', False)]
A_('q03', rivals_scene(C('q03', -0.2), RIV(S_('q03', 1, -0.3), C('q03', -0.2), C('q04', 20.0)), head=('what one club sells in a year', C('q03', 0.0)),
                       lines=[(S_('q03', 2, 0.0), 'our arithmetic')]))
P_('q03a', 'q03a', 'q04', caps=[(C('q03a', 0.1), S_('q03a', 1, -0.2), 'Sam’s: just over ', '$2.5 billion', ' from membership and other income'),
                                (S_('q03a', 1, 0.0), C('q04', -0.3), 'Costco: ', '$5.9 billion', ' from fees alone')])
A_('q04', rivals_scene(C('q04', -0.2), RIV(C('q04', -9.0), C('q04', -9.0), C('q04', 0.1)), head=('what one club sells in a year', C('q04', -9.0)),
                       lines=[(Wd('q04', 'sold almost 21', -0.1), 'almost $21 billion from 263 clubs'), (S_('q04', 2, 0.0), 'our arithmetic'),
                              (C('q05', 0.0), 'so the bigger risk isn’t a rival'), (S_('q05', 1, 0.0), 'it’s a map')], name='rivals_bj'))
T86, T26 = Wd('q06', '86 percent', -0.1), Wd('q06', '26 percent', -0.1)
A_('q06', share_pallets_scene(C('q06', -0.2), [(T86, 86, 'cream', '86%', 'of Costco’s sales: America and Canada'),
                                               (T26, 26, 'acc', '26%', 'of its American sales: one state, California')],
                              head=('Costco’s sales, as a hundred cartons', C('q06', 0.0))))
P_('q07', 'q07', 'q08', caps=[(C('q07', 0.1), C('q08', -0.3), 'California has more of its ', 'busiest warehouses', '')])
TPART = Wd('q08', 'particularly', -0.2)
P_('q08', 'q08', 'q09', caps=[(C('q08', 0.1), TPART, 'among the risks: ', 'earthquakes and wildfires', ''),
                              (TPART + 0.2, C('q09', -0.3), 'in California and Washington state: ', 'its central systems', ' and head office')])
T1066, T51 = Wd('q09', '1,066', -0.2), Wd('q09', 'more than 51', -0.1)
A_('q09', ticker_scene(C('q09', -0.2), [R('a share, in November', T1066, T1066 + 0.9, 0, 1066, usd),
                                        R('times last year’s|earnings: more than', T51, T51 + 0.8, 0, 51, ftimes, True)], tape='COST   1,066',
                       head=('the stock market doesn’t seem to mind', C('q09', 0.0)), lines=[(S_('q09', 2, 0.0), 'our arithmetic')]))
P_('q10', 'q10', 'q11', caps=[(C('q10', 0.1), C('q11', -0.3), 'the price of a business people expect to work ', 'the same way for a very long time', '')])
P_('q11', 'q11', 'v01', d1=-0.4, caps=[(C('q11', 0.1), S_('q11', 1, -0.2), 'which brings it back to ', 'the basics', ''),
                                       (S_('q11', 1, 0.0), C('v01', -0.5), 'the building, the card, and ', 'the people who keep coming back', '')])

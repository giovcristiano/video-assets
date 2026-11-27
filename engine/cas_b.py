"""The Economics of Owning a Casino: chapters f to v. Imported by cas.py, which has set up the house library and helpers."""
from house import *
from cas_draw import *
from cas_draw2 import *
from nt_kit import icons_scene
import house as Hs
import sys as _sys
G = _sys.modules['__main__'] if hasattr(_sys.modules['__main__'], 'P_') else _sys.modules['cas']
P_, A_, Wd, PHOTOS, SFX = G.P_, G.A_, G.Wd, G.PHOTOS, G.SFX
roll, land, lift, soft = G.roll, G.land, G.lift, G.soft
usd, fB1, fB2, fM, fI, pct0, pct1, pct2 = G.usd, G.fB1, G.fB2, G.fM, G.fI, G.pct0, G.pct1, G.pct2
neg0 = lambda v: f'−{v:.0f}%'
neg1 = lambda v: f'−{v:.1f}%'

# ================= f: the landlord =================
P_('f01', 'f01', 'f02', None, (1.03, 1.08), (0.5, 0.5))
P_('f02a', 'f02', S_('f02', 1, -0.12), None, (1.03, 1.07), (0.5, 0.5), xf=0.15, caps=[(C('f02', 0.3), S_('f02', 1, -0.15), 'the ', 'MGM Grand', '')])
P_('f02b', S_('f02', 1, -0.12), S_('f02', 2, -0.12), None, (1.03, 1.06), (0.5, 0.5), xf=0.12, caps=[(S_('f02', 1, -0.1), S_('f02', 2, -0.15), '', 'Caesars Palace', '')])
P_('f02c', S_('f02', 2, -0.12), S_('f02', 3, -0.12), None, (1.03, 1.06), (0.5, 0.5), xf=0.12, caps=[(S_('f02', 2, -0.1), S_('f02', 3, -0.15), 'the ', 'Venetian', '')])
P_('f02d', S_('f02', 3, -0.12), 'f03', None, (1.03, 1.07), (0.5, 0.5), xf=0.12, caps=[(S_('f02', 3, -0.1), C('f03', -0.4), 'the ', 'Bellagio', '')])
TDN, TSOLD = Wd('f03', "doesn't own", -0.2), Wd('f04', 'sold', -0.2)
A_('f03', tower_scene(C('f03', -0.2), tags=[(C('f03', 0.2), 'podium', 'the casino:|run by the operator'), (TDN, 'slab', 'the building:|not the operator’s')],
                      sold=TSOLD, lines=[(S_('f04', 1, 0.0), 'sold, and rented straight back')], cx=640))
lift(C('f03', 0.2), TDN, n0=64); land(TSOLD); soft(S_('f04', 1, 0.0), 62)
P_('f05', 'f05', 'f06', 'Bellagio', (1.03, 1.09), (0.5, 0.5), caps=[(C('f05', 0.2), C('f06', -0.4), 'the Bellagio, 2019: sold for ', '$4.25 billion', '')])
P_('f06', 'f06', 'f07', 'The Venetian', (1.03, 1.09), (0.5, 0.5), caps=[(C('f06', 0.2), C('f07', -0.4), 'the Venetian’s land and buildings, 2022: ', '$4 billion', '')])
TN = [Wd('f07', 'Caesars', -0.2), Wd('f07', 'MGM', -0.2), Wd('f07', 'Venetian', -0.3)]
T13, T11 = Wd('f08', '1.3', -0.2), Wd('f08', '1.1', -0.1)
T74 = Wd('f08a', '74', -0.3)
LAND = A_('f07', landlord_scene(C('f07', -0.2), [(TN[0], 'Caesars Palace'), (TN[1], 'MGM Grand'), (TN[2], 'the Venetian')],
                                own=(TN[2] + 0.7, 'all three belong to one landlord: ', 'VICI'),
                                rents=[(0, T13, T13 + 0.9, 1.3, fB1, 'rent expected from Caesars, 2026'), (1, T11, T11 + 0.9, 1.1, fB1, 'rent expected from MGM, 2026')],
                                share=(T74, 'these two tenants: ', 'about 74% of everything VICI collects'),
                                head=('the buyer of the Venetian: a landlord called VICI', C('f07', 0.2))))
lift(*TN, n0=64); land(TN[2] + 0.7)
P_('f08', 'f08', S_('f08', 1, -0.2), 'Caesars Palace', (1.03, 1.09), (0.5, 0.5), caps=[(C('f08', 0.3), S_('f08', 1, -0.3), 'rent expected from Caesars this year: about ', '$1.3 billion', '')])
A_(S_('f08', 1, -0.2), LAND, new=False)
roll(T11, T11 + 0.9); land(T74)
T23, T250M = Wd('f09', '2.3', -0.2), Wd('f09a', '250', -0.2)
A_('f09', tower_scene(C('f09', -0.2), sold=C('f09', -30), head=('what the building costs the tenant', C('f09', 0.0)),
                      meter=[('MGM’s rent expense, a year', T23, T23 + 0.9, 0, 2.3, fB1, True), ('the Venetian’s lease, first year', T250M, T250M + 0.9, 0, 250, fM)]))
roll(T23, T23 + 0.9); roll(T250M, T250M + 0.9)
P_('f09b', 'f09b', 'f10', 'The Cosmopolitan', (1.03, 1.1), (0.5, 0.5),
   caps=[(Wd('f09b', '1.6', -0.3), S_('f09b', 1, -0.3), 'MGM paid ', '$1.6 billion', ' for the business'),
         (S_('f09b', 1, 0.0), C('f10', -0.4), 'and signed up for ', '$200 million a year', ' in rent on the building')])
BILLS = [(S_('f10', 1, 0.5), 'the rent'), (S_('f10', 2, 0.3), 'the taxes'), (S_('f10', 3, 0.3), 'the insurance'), (S_('f10', 4, 0.3), 'the repairs')]
A_('f10', lease_scene(C('f10', -0.2), 'MGM Resorts International, annual report', 'for 2025',
                      ['We lease the real estate assets of our', 'domestic properties pursuant to', 'triple net lease agreements'], 2, 'triple net lease agreements',
                      Wd('f10', 'triple net', 0.0), BILLS))
SFX.append(('paper', C('f10', -0.1), None)); SFX.append(('marker', Wd('f10', 'triple net', 0.0), None)); lift(*[b[0] for b in BILLS], n0=64)
P_('f11', 'f11', 'g01', None, (1.03, 1.1), (0.5, 0.5), caps=[(C('f11', 0.0), S_('f11', 1, -0.2), 'the casino takes ', 'the risk', ''), (S_('f11', 1, 0.0), C('g01', -0.5), 'the landlord takes ', 'the rent', '')])

# ================= g: the cost of a tower =================
P_('g01', 'g01', 'g02', None, (1.03, 1.09), (0.5, 0.5), caps=[(S_('g01', 1, 0.0), C('g02', -0.4), 'building one costs ', 'a fortune', '')])
P_('g02', 'g02', 'g03', 'Resorts World', (1.03, 1.09), (0.5, 0.5), caps=[(S_('g02', 1, 0.0), C('g03', -0.4), 'Resorts World, opened 2021: ', '$4.3 billion', '')])
P_('g03', 'g03', 'g04', 'Fontainebleau', (1.03, 1.09), (0.5, 0.5), caps=[(S_('g03', 1, 0.0), C('g04', -0.4), 'Fontainebleau, opened December 2023: ', '$3.7 billion', '')])
T1300, T128, THALF = Wd('g04', '1,300', -0.2), Wd('g04', '128', -0.2), Wd('g04a', 'half a million', -0.3)
A_('g04', floor_scene(icons_scene(C('g04', -0.2), 130, [(T1300, 'lit', 130)], mini_slot, cols=26, cw=64, ch=108, head=('slot machines at Fontainebleau on opening day:', C('g04', 0.1)),
                                  counter=[(T1300, T1300 + 1.1, 0, 1300, fI)], legend='each small machine stands for 10'),
                      [(T128, 'and 128 tables'), (C('g04a', 0.2), 'at $385 a day each…'), (THALF, 'at $385 a day each: about $500,000 a day (our arithmetic)')], 930))
roll(T1300, T1300 + 1.1); soft(T128, 64); land(THALF)
A_('g04b', tower_scene(C('g04b', -0.2), textfig=[(Wd('g04b', '3.7', -0.3), '$3.7B', 'what the building cost,|against about $500,000 a day from its machines')]))
land(Wd('g04b', '3.7', -0.3))
P_('g05', 'g05', 'g06', None, (1.03, 1.08), (0.5, 0.5), caps=[(C('g05', 0.0), C('g06', -0.4), 'and the money to build is ', 'borrowed', '')])
T22 = Wd('g06', '2.2', -0.2)
T10C = Wd('g07', 'ten cents', -0.3)
A_('g06', chip_scene(C('g06', -0.2), [(T22, 0.106)], fig=([(T22, T22 + 0.9, 0, 2.2, fB1)], [(T22 + 0.2, 'paid in interest by the|Strip’s casinos, in a year'), (T10C, 'more than 10¢|of every dollar they took in')]),
                     head=('every dollar the Strip’s casinos took in', C('g06', 0.0))))
roll(T22, T22 + 0.9); soft(T10C, 69)
P_('g08', 'g08', E_('g08', 0.9), None, (1.03, 1.08), (0.5, 0.5), d1=0, caps=[(C('g08', 0.0), E_('g08', 0.8), 'that is where ', 'the profit went', '')])

# ================= h: the state and the staff =================
P_('h01', E_('g08', 0.9), 'h02', None, (1.03, 1.09), (0.5, 0.5))
T675, T10P, T54 = Wd('h02', '6.75', -0.2), Wd('h03', '10 percent', -0.3), Wd('h04', '54', -0.9)
A_('h02', pairslots_scene(C('h02', -0.2), [(T675, 6.75, 0.8, pct2), (T10P, 10, 0.8, lambda v: f'about {v:.0f}%')], [(T54, 54, 0.9, pct0)], ('Nevada', 'Pennsylvania'),
                          ('on what the casinos win', 'on what the slot machines win'),
                          heads=[(C('h02', 0.0), 'the state’s cut: Nevada’s top tax rate'), (C('h03', 0.0), 'the state’s cut: with fees, about a tenth of gaming revenue'),
                                 (S_('h04', 1, -0.2), 'the state’s cut: Nevada, and Pennsylvania’s tax on slot machines')], scale=60.0, name='taxslots'))
roll(T675, T675 + 0.8); roll(T10P, T10P + 0.8); roll(T54, T54 + 0.9)
P_('h05', 'h05', 'h06a', None, (1.03, 1.1), (0.5, 0.5), d0=-0.1, caps=[(Wd('h06', '92,000', -0.4), C('h06a', -0.4), 'about ', '92,000 people', ' work in the Strip’s casinos')])
TTH = Wd('h06a', 'a third', -0.4)
A_('h06a', chip_scene(C('h06a', -0.2), [(TTH, 0.32)], words=[(TTH + 0.1, 'about a third|goes on payroll|(our arithmetic)')], head=('every dollar the Strip’s casinos took in', C('h06a', -0.1))))
land(TTH + 0.1)
P_('h07', 'h07', 'h08', None, (1.03, 1.1), (0.5, 0.5), caps=[(Wd('h07', '40,000', -0.3), C('h08', -0.4), '2023: about 40,000 hotel workers win ', 'a 32% raise', ' over five years')])
P_('h08', 'h08', S_('h08', 1, -0.2), None, (1.03, 1.08), (0.5, 0.5), caps=[(C('h08', 0.0), S_('h08', 1, -0.3), 'dealers, cleaners, cooks, ', 'security', '')])
P_('h08b', S_('h08', 1, -0.2), 'i01', None, (1.03, 1.1), (0.5, 0.5), xf=0.25, caps=[(S_('h08', 1, 0.0), C('i01', -0.5), 'a casino ', 'never closes', '')])

# ================= i: the year it closed =================
P_('i01', 'i01', 'i03', None, (1.02, 1.08), (0.5, 0.5))
A_('i03', calendar_scene(C('i03', -0.2), C('i03', 0.0), head=('Nevada’s casinos, closed by order: 18 March to 4 June 2020', C('i03', 0.0))))
roll(C('i03', 0.0), C('i03', 1.7))
T43, T37B, TTHIRD = Wd('i04', '43 percent', -0.2), Wd('i04', '3.7', -0.2), Wd('i04a', 'more than a third', -0.3)
A_('i04', slot_scene(C('i04', -0.2), [('the Strip’s gaming win, against 2019', T43, T43 + 0.9, 0, 43, neg0, True), ('the Strip’s gaming win, 2020', T37B, T37B + 0.9, 0, 3.7, fB1),
                                      ('all of Nevada: more than a third', TTHIRD, TTHIRD + 0.9, 0, 34.6, neg1)], head=('the year of the shutdown', C('i04', 0.0)), name='slot'))
roll(T43, T43 + 0.9); roll(T37B, T37B + 0.9); roll(TTHIRD, TTHIRD + 0.9)
P_('i05', 'i05', 'i06', None, (1.03, 1.09), (0.5, 0.5), caps=[(C('i05', 0.0), C('i05a', -0.2), 'the rent was ', 'still due', ''), (C('i05a', 0.0), C('i06', -0.4), 'so was ', 'the interest', '')])
T158 = Wd('i06', '15.8', -0.7)
A_('i06', slot_scene(C('i06', -0.2), [('Nevada’s casinos won, 2025', T158, T158 + 1.0, 0, 15.8, fB1, True)], head=('it came back', C('i06', 0.0)),
                     caps=[(T158 + 0.9, C('i07', -0.4), '', 'a record', '')], y0=280))
roll(T158, T158 + 1.0); land(T158 + 1.0)
T75F = S_('i07', 2, -0.2)
P_('i07', 'i07', T75F, None, (1.03, 1.09), (0.5, 0.5), caps=[(S_('i07', 1, 0.2), T75F - 0.15, '', '38.5 million', ' visitors to Las Vegas in 2025')])
P_('i07b', T75F, 'i07a', None, (1.03, 1.08), (0.5, 0.5), xf=0.25, caps=[(T75F + 0.2, C('i07a', -0.4), '', '7.5% fewer', ' than the year before')])
P_('i07a', 'i07a', 'i08', None, (1.03, 1.08), (0.5, 0.5), caps=[(C('i07a', 0.0), C('i08', -0.4), '', '6 million', ' of them came for a convention')])
P_('i08', 'i08', S_('i08', 1, -0.2), None, (1.03, 1.08), (0.5, 0.5), caps=[(C('i08', 0.0), S_('i08', 1, -0.3), 'about ', '81%', ' of them gambled')])
P_('i08b', S_('i08', 1, -0.2), 'j01', None, (1.03, 1.1), (0.5, 0.5), xf=0.25, caps=[(S_('i08', 1, 0.1), C('j01', -0.5), 'with an average budget of about ', '$850', '')])

# ================= j: you don't have to go =================
P_('j01', 'j01', 'j02', None, (1.03, 1.09), (0.5, 0.5))
T167, T17B = Wd('j02', '167', -0.2), Wd('j03', '17 billion', -0.2)
A_('j02', phone_scene(C('j02', -0.2), 'bet slip', [('bet on sports|in America, 2025', T167, T167 + 1.0, 0, 166.9, fB1), ('kept by the sportsbooks:|about', T17B, T17B + 0.9, 0, 17, lambda v: f'${v:.0f}B', True)],
                      'place bet', side=[(C('j02', 0.2), 'l', 'sports betting|in America'), (C('j03a', 0.1), 'r', 'about 10¢|of every|dollar bet', True)]))
roll(T167, T167 + 1.0); roll(T17B, T17B + 0.9); land(C('j03a', 0.1))
P_('j03a', S_('j03a', 1, -0.2), 'j04', None, (1.03, 1.09), (0.5, 0.5), caps=[(S_('j03a', 1, 0.2), C('j04', -0.4), 'no building, no rooms, ', 'no free drinks', '')])
T11B = Wd('j04', '11 billion', -0.8)
A_('j04', phone_scene(C('j04', -0.2), 'online casino', [('won by online casinos,|2025', T11B, T11B + 0.9, 0, 10.7, fB1, True)], 'spin', reels=C('j04', 0.0),
                      side=[(Wd('j04', 'seven states', -0.3), 'r', 'legal in just|seven states')], name='phone'), new=False)
roll(T11B, T11B + 0.9); soft(Wd('j04', 'seven states', -0.3), 64)
P_('j05', 'j05', S_('j05', 1, -0.2), None, (1.03, 1.09), (0.5, 0.5), caps=[(C('j05', 0.2), S_('j05', 1, -0.3), 'tribal casinos won ', '$46 billion', '')])
P_('j05b', S_('j05', 1, -0.2), 'j06', None, (1.03, 1.09), (0.5, 0.5), xf=0.25, caps=[(S_('j05', 1, 0.0), C('j06', -0.4), '', '545 casinos', ', in 29 states')])
T79, T158J, T5TH = Wd('j06', '79', -0.4), Wd('j07', '15.8', -0.2), Wd('j07', 'a fifth', -0.3)
A_('j06', roll_scene(C('j06', -0.2), [(15.8, 'Nevada', '$15.8B', T158J, 'acc'), (62.9, '', '', C('j06', -30), 'dim')], total=78.7,
                     head=('what America’s commercial casinos won, 2025', C('j06', 0.0)), whole=(T79, '$78.7B', 'the whole industry'),
                     lines=[(T5TH, 'Nevada: about a fifth of it now')], name='roll'), d=-0.3)
land(T79, T158J); soft(T5TH, 62)
P_('j08', C('j08', -0.5), 'j09', None, (1.03, 1.08), (0.5, 0.5), caps=[(C('j08', 0.0), C('j09', -0.4), 'so the Strip ', 'changed the odds', '')])
T65, T15, T12 = Wd('j09', '6 to 5', -0.2), Wd('j09a', '15', -0.3), S_('j09a', 1, 0.4)
A_('j09', bj_scene(C('j09', -0.2), T65, C('j09a', 0.0), T15, T12, t_deal=C('j09', 0.3), head=('a blackjack table on the Strip', C('j09', 0.0)),
                   lines=[(Wd('j09', 'two thirds', -0.4), 'by 2023: more than two thirds of the Strip’s blackjack tables'), (C('j10', 0.3), 'that one change: about 1.4 points more for the house')]))
SFX.append(('marker', T65, None)); lift(C('j09a', 0.0), n0=64); land(T15, T12); soft(C('j10', 0.3), 62)
TFEW, T78, T769 = Wd('j11', 'a few', -0.2), Wd('j11', '78', -0.2), Wd('j11a', '7.69', -0.6)
T3Z = Wd('j11', 'third zero', -0.3)
A_('j11', wheel_scene(C('j11', -0.2), 2, t_zero=C('j11', -30), t_third=T3Z,
                      fig=([(T78, T78 + 1.0, 0, 78, fI), (C('j11a', 0.3), C('j11a', 0.4), 5.26, 5.26, pct2), (T769, T769 + 0.9, 5.26, 7.69, pct2)],
                           [(TFEW, 'wheels with a third zero on the Strip:|a few, in 2016'), (T78, 'wheels with a third zero|on the Strip, 2022'),
                            (C('j11a', 0.3), 'the house’s edge|with two zeros'), (T769, 'the house’s edge|with three')]),
                      legend=(T3Z + 0.4, 'a third pocket for the house'), head=('roulette', C('j11', 0.0)), name='wheel'), new=True)
land(T3Z); roll(T78, T78 + 1.0); soft(C('j11a', 0.3), 64); roll(T769, T769 + 0.9)
P_('j12', 'j12', 'k01', None, (1.03, 1.1), (0.5, 0.5), caps=[(C('j12', 0.0), S_('j12', 1, -0.2), 'fewer ', 'players', ''), (S_('j12', 1, 0.0), C('k01', -0.5), 'a bigger cut of ', 'each one', '')])

# ================= k: the fair version =================
P_('k01', 'k01', 'k02', None, (1.03, 1.09), (0.5, 0.5))
T308, T17K = Wd('k02', '30.8', -0.2), Wd('k02', '1.7', -0.2)
A_('k02', slot_scene(C('k02', -0.2), [('taken in by 305 casinos', T308, T308 + 1.0, 0, 30.8, fB1), ('kept', T17K, T17K + 0.9, 0, 1.7, fB1, True)],
                     head=('all of Nevada, year to June 2025', C('k02', 0.0)), caps=[(C('k03', 0.1), C('k04', -0.35), 'about ', 'five and a half cents', ' on the dollar')], name='slot'))
roll(T308, T308 + 1.0); roll(T17K, T17K + 0.9); soft(C('k03', 0.1), 69)
P_('k04', 'k04', 'k05', None, (1.03, 1.09), (0.5, 0.5))
A_('k05', quote_scene(['This is one of the', 'healthiest evolutions', 'for the industry.'], 1, 'healthiest evolutions', 'Phil Satre', 'chairman of the board, Wynn Resorts',
                      C('k05', -0.1), Wd('k05', 'healthiest', 0.1), E_('k05', -0.6), size=92, role2='June 2026, as reported by CDC Gaming'), kind='quote')
SFX.append(('paper', C('k05', -0.1), None)); SFX.append(('marker', Wd('k05', 'healthiest', 0.1), None))
P_('k05a', 'k05a', 'k06', None, (1.03, 1.09), (0.5, 0.5), caps=[(C('k05a', 0.2), C('k06', -0.4), 'the 1970s, he said: gambling was about ', '90%', ' of what a casino earned')])
P_('k06', 'k06', Wd('k06', 'can survive', -0.2), None, (1.03, 1.09), (0.5, 0.5), caps=[(C('k06', 0.3), Wd('k06', 'can survive', -0.3), 'hotel rooms, restaurants ', 'and shows', '')])
P_('k06b', Wd('k06', 'can survive', -0.2), 'v01', None, (1.03, 1.1), (0.5, 0.5), xf=0.25, caps=[(Wd('k06', 'can survive', 0.0), E_('k06', 0.5), 'can survive a bad night ', 'at the tables', '')])

# ================= v: the verdict =================
P_('v01', 'v01', 'v02', None, (1.03, 1.09), (0.5, 0.5))
A_('v02', tower_scene(C('v02', -0.2), textfig=[(C('v02', 0.2), '$3B to $4B', 'to build one'), (S_('v02', 1, 0.6), 'over $1B', 'a year in rent,|to a landlord')], sold=S_('v02', 1, 0.2)))
land(C('v02', 0.2), S_('v02', 1, 0.6))
P_('v03', 'v03', 'v04', None, (1.03, 1.09), (0.5, 0.5), caps=[(Wd('v03', '385', -0.4), C('v04', -0.4), 'machines that win about ', '$385 each', ', every day')])
P_('v04', 'v04', 'v05', None, (1.03, 1.09), (0.5, 0.5), caps=[(C('v04', 0.3), C('v05', -0.4), 'gambling: only ', 'a quarter', ' of the money')])
P_('v05', 'v05', 'v06', None, (1.03, 1.08), (0.5, 0.5), caps=[(C('v05', 0.0), C('v06', -0.4), 'the rooms earn more than ', 'the tables', '')])
P_('v06', 'v06', 'v07', None, (1.03, 1.09), (0.5, 0.5), caps=[(C('v06', 0.0), C('v07', -0.4), 'the interest, the rent and the free drinks ', 'take most of it', '')])
TCENT = Wd('v07', 'less than a cent', -0.3)
A_('v07', chip_scene(C('v07', -0.2), [(TCENT, 0.0073)], words=[(TCENT + 0.1, 'less than 1¢|was left at the end')], head=('every dollar that came through the door on the Strip', C('v07', 0.0))))
land(TCENT + 0.1)
FINAL_PH = G.MAP['final'][0]
PHOTOS.append(FINAL_PH)
A_('v08', final_scene(FINAL_PH, G.TITLE, C('v08', -0.3), E_('v09', 0.9), 1.0, 1.1, (0.5, 0.5), None, 0.95) if G.HAVE(FINAL_PH) else G._missing('final', 0, 0, None), xf=0.5, kind='final')

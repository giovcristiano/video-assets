"""The Economics of Owning an Airline: chapters g to v (the scene list after the card chapter).
Imported by air.py, which has already set up the house library and the helpers (P_, A_, Wd, formats, SFX)."""
from house import *
from air_draw import *
from air_draw2 import *
import house as Hs
import sys as _sys
G = _sys.modules['__main__'] if hasattr(_sys.modules['__main__'], 'P_') else _sys.modules['air']
P_, A_, Wd, PHOTOS, SFX = G.P_, G.A_, G.Wd, G.PHOTOS, G.SFX
usd, fB1, fB0, fI, pct0 = G.usd, G.fB1, G.fB0, G.fI, G.pct0
roll, land, lift, soft = G.roll, G.land, G.lift, G.soft

# ================= g: deregulation and bankruptcy =================
P_('g07', 'g01', 'g02', 'Heathrow, 1973', d0=-0.5)
P_('g03', 'g02', 'g02a', 'New York JFK, 1970', caps=[(C('g02', 0.2), S_('g02', 1, -0.2), 'until 1978, the government decided ', 'where an airline could fly', ''),
                                              (S_('g02', 1, 0.0), C('g02a', -0.3), 'and ', 'what it could charge', '')])
TR1, TR2 = Wd('g04', 'any route', -0.15), Wd('g04', 'at any price', -0.1)
REG = dep_scene(C('g02a', -0.2), [((C('g02a', 0.1), 'THE FARE'), None, (Wd('g02a', 'set the fares', -0.2), [(0, 'SET BY A FEDERAL BOARD'), (TR2, 'ANY PRICE')], 'acc')),
                                  ((S_('g02a', 1, 0.1), 'A NEW ROUTE'), None, (Wd('g02a', 'without permission', -0.3), [(0, 'PERMISSION NEEDED'), (TR1, 'ANY ROUTE')], 'acc'))],
                sizes=(52, 52, 62), name='board_rules')
A_('g02a', REG)
soft(C('g02a', 0.1), 62); land(Wd('g02a', 'set the fares', -0.2)); soft(S_('g02a', 1, 0.1), 64); land(Wd('g02a', 'without permission', -0.3))
P_('g01', 'g02b', 'g03', 'New York JFK, 1970', caps=[(C('g02b', 0.0), S_('g02b', 1, -0.1), 'hard to ', 'get rich', ''), (S_('g02b', 1, 0.0), C('g03', -0.3), 'and almost impossible to ', 'go broke', '')])
P_('g02', 'g03', 'g04', 'Washington D.C., 1975', caps=[(C('g03', 0.2), C('g04', -0.3), '24 October 1978: the ', 'Airline Deregulation Act', ' is signed')])
A_('g04', REG)
land(TR1); land(TR2)
P_('g06', 'g05', 'g06', 'Rio de Janeiro, 1980', caps=[(C('g05', 0.0), S_('g05', 1, -0.1), 'fares ', 'fell', ''), (S_('g05', 1, 0.0), C('g06', -0.3), 'and the airlines started ', 'to fail', '')])
T214, T162 = Wd('g06', '214', -0.2), Wd('g06a', '162', -0.2)
A_('g06', dep_scene(C('g06', -0.2), [((C('g06', 0.2), 'BANKRUPTCY FILINGS SINCE 1978'), None, (T214, [(T214, T214 + 1.0, 0, 214, fI)], 'acc')),
                                      ((C('g06a', 0.0), 'ALREADY, BY 2005'), None, (T162, [(T162, T162 + 0.8, 0, 162, fI)]))],
                    sub=(C('g06', 0.2), 'America’s airlines'), sizes=(46, 46, 100), name='board_count'))
soft(C('g06', 0.2), 62); roll(T214, T214 + 1.0); soft(C('g06a', 0.0), 64); roll(T162, T162 + 0.8)
ROWS_B = []
for i, (k, nm, dt, tk) in enumerate((('g07', 'PAN AM', 'JAN 1991', C('g07', 0.0)), ('g08', 'UNITED', 'DEC 2002', C('g08', 0.0)), ('g09', 'DELTA', 'SEP 2005', C('g09', 0.0)),
                                     ('g09', 'NORTHWEST', 'SEP 2005', Wd('g09', 'Northwest', -0.2)), ('g10', 'AMERICAN', 'NOV 2011', C('g10', 0.0)))):
    td = {0: Wd('g07', 'January', -0.2), 1: Wd('g08', 'December', -0.2), 2: S_('g09', 1, 0.3), 3: S_('g09', 1, 0.5), 4: Wd('g10', 'November', -0.2)}[i]
    ROWS_B.append(((tk, nm), (td, dt), (td + 0.35, 'BANKRUPT', 'acc')))
    lift(tk, 62 + 2 * i); land(td + 0.35)
LIST = dep_scene(C('g07', -0.2), ROWS_B, cols=('AIRLINE', 'FILED', 'STATUS'), midx=0.47, name='board_list')
A_('g07', LIST)
P_('g10', 'g07a', 'g08', 'Miami, 1987', caps=[(C('g07a', 0.1), S_('g07a', 1, -0.2), 'once the most famous airline ', 'in the world', ''), (S_('g07a', 1, 0.0), C('g08', -0.3), 'it ', 'never flew again', '')])
A_('g08', LIST)
P_('g08', 'g11', 'h01', 'Washington National, 1995', caps=[(C('g11', 0.1), C('h01', -0.6), 'every one of the old giants has ', 'been through it', '')], d1=-0.5)

# ================= h: Buffett =================
P_('h03', 'h01', S_('h01', 1, -0.2), 'Omaha', d0=-0.5)
P_('h01', S_('h01', 1, -0.2), 'h02', 'Kill Devil Hills', xf=0.25, caps=[(S_('h01', 1, 0.0), C('h02', -0.3), 'in 2007, he wrote this to ', 'his shareholders', '')])
A_('h02', quote_scene(['…if a farsighted capitalist had been', 'present at Kitty Hawk, he would have', 'done his successors a huge favor', 'by shooting Orville down.'], 3, 'shooting Orville down',
                      'Warren Buffett', 'letter to the shareholders of Berkshire Hathaway for 2007', C('h02', 0.0), Wd('h02', 'by shooting', -0.1), E_('h02', -0.9), size=72))
SFX.append(('paper', C('h02', 0.0), None)); SFX.append(('marker', Wd('h02', 'by shooting', -0.1), None))
T4 = Wd('h03', 'the four', -0.2)
TSOLD = Wd('h04', 'sold', -0.2)
A_('h03', fins_scene(C('h03', -0.2), 4, names=[(T4, 'Delta'), (T4 + 0.3, 'United'), (T4 + 0.6, 'American'), (T4 + 0.9, 'Southwest')], dim=TSOLD,
                     head=('Berkshire Hathaway’s airline shares', C('h03', 0.2)),
                     lines=[(T4 + 0.4, 'years later, he bought into all four'), (TSOLD, 'spring 2020: sold, all of it')]))
for i in range(4):
    lift(T4 + 0.3 * i, 62 + 2 * i)
land(TSOLD)
QW = ('Warren Buffett', 'Berkshire Hathaway annual meeting, 2 May 2020')
A_(C('h04b', -0.3), quote_scene(['It turned out I was wrong', 'about that business.'], 0, 'I was wrong', QW[0], QW[1], C('h04b', -0.2), Wd('h04b', 'wrong', -0.1), C('h04b', 0.9), size=88))
SFX.append(('paper', C('h04b', -0.2), None)); SFX.append(('marker', Wd('h04b', 'wrong', -0.1), None))
A_('h05', quote_scene(['The world has changed', 'for the airlines.'], 0, 'has changed', QW[0], QW[1], C('h05', -0.15), Wd('h05', 'changed', -0.1), E_('h05', 0.1), size=88))
SFX.append(('paper', C('h05', -0.15), None)); SFX.append(('marker', Wd('h05', 'changed', -0.1), None))

# ================= i: 2020 =================
T923, T368 = Wd('i02', '923', -0.3), Wd('i03', '368', -0.2)
P_('i04', 'i01', T923 - 0.9, None)
fM = lambda v: f'{v:.0f}M'
A_(T923 - 0.9, fleet_scene(T923 - 0.85, 92, [(T923 - 0.7, 'lit', 92), (T368, 'dim', 55)], head=('passengers carried by America’s airlines:', T923 - 0.6),
                           counter=[(T923, T923 + 1.0, 0, 923, fM), (T368, T368 + 1.0, 923, 368, fM)], legend='each small aircraft stands for 10 million passengers',
                           lines=[(T923, '2019'), (T368 - 0.4, '2020')]))
roll(T923, T923 + 1.0); roll(T368, T368 + 1.0)
P_('i01', 'i04', S_('i04', 2, -0.2), 'Victorville, July 2020', caps=[(C('i04', 0.0), S_('i04', 1, -0.2), 'the leases were ', 'still due', ''), (S_('i04', 1, 0.0), S_('i04', 2, -0.3), 'the planes still had to be ', 'maintained', '')])
T35b, T54 = Wd('i05', '35 billion', -0.3), Wd('i06', '54', -0.2)
P_('i05', S_('i04', 2, -0.2), T35b - 0.8, 'Reno', xf=0.25, caps=[(S_('i04', 2, 0.0), T35b - 0.9, 'the crews were still ', 'on the payroll', '')])
A_(T35b - 0.8, parked_scene(T35b - 0.75, [(T35b, T35b + 0.8, 0, 35, fB0), (T54, T54 + 0.8, 35, 54, fB0)],
                            [(T35b + 0.2, 'lost by America’s airlines in 2020'), (C('i06', 0.0), 'paid by the government to keep airline workers on the payroll')]))
roll(T35b, T35b + 0.8); roll(T54, T54 + 0.8)
P_('i03', 'i06a', 'j01', 'Victorville, July 2020', caps=[(C('i06a', 0.0), S_('i06a', 1, -0.2), 'the planes stayed ', 'on the ground', ''), (S_('i06a', 1, 0.0), C('j01', -0.6), 'the paychecks ', 'kept coming', '')], d1=-0.5)

# ================= j: four airlines =================
P_('v03', 'j01', 'j02', 'Pinal Air Park', d0=-0.5)
TM = Wd('j02', 'turned', -0.4)
P_('b03', 'j02', TM, 'Atlanta', caps=[(C('j02', 0.1), TM - 0.1, '2008 to 2013: ', 'a string of mergers', '')])
T85 = Wd('j04', '85', -0.2)
A_(TM, fins_scene(TM + 0.05, 8, merge=(Wd('j02', 'into four', -0.9), Wd('j02', 'into four', 0.7)), t_in=TM + 0.1,
                  names=[(S_('j03', 0, -0.05), 'American'), (S_('j03', 1, -0.05), 'Delta'), (S_('j03', 2, -0.05), 'United'), (S_('j03', 3, -0.05), 'Southwest')],
                  fig=([(T85, T85 + 0.9, 0, 85, pct0)], [(T85 + 0.2, 'of the country’s passengers, by 2013')]), head=('the big American airlines', TM + 0.3)))
soft(Wd('j02', 'into four', -0.9), 60)
for i in range(4):
    lift(S_('j03', i, -0.05), 62 + 2 * i)
roll(T85, T85 + 0.9)
P_('d05', 'j04a', 'j05', None, caps=[(C('j04a', 0.0), S_('j04a', 1, -0.1), 'fewer ', 'airlines', ''), (S_('j04a', 1, 0.0), C('j05', -0.3), 'fuller ', 'planes', '')])
P_('d08', 'j05', 'j06', 'Atlanta')
P_('j05', 'j06', 'j06a', 'Boston', caps=[(C('j06', 0.2), C('j06a', -0.3), 'January 2024: a judge blocks JetBlue from ', 'buying Spirit', '')])
P_('d07', 'j06a', 'j06b', 'Indianapolis', caps=[(C('j06a', 0.3), C('j06b', -0.3), 'it would hurt the travelers who relied on Spirit’s ', 'low fares', '')])
P_('j07', 'j06b', 'j07', 'Boston', caps=[(C('j06b', 0.1), C('j07', -0.3), 'JetBlue had offered ', '$3.8 billion', '')])
ROWS_S = [((C('j07', 0.1), 'SPIRIT'), (Wd('j07', 'filed', -0.6), 'NOV 2024'), (Wd('j07', 'bankruptcy', -0.2), 'BANKRUPT', 'acc')),
          ((S_('j07', 1, 0.0), 'SPIRIT'), (S_('j07', 1, 0.2), 'AUG 2025'), (Wd('j07', 'it filed again', 0.2), 'BANKRUPT AGAIN', 'acc')),
          ((C('j08', 0.0), 'SPIRIT'), (C('j08', 0.3), '2 MAY 2026'), (Wd('j08', 'stopped', -0.2), 'STOPPED FLYING', 'acc'))]
A_('j07', dep_scene(C('j07', -0.2), ROWS_S, cols=('AIRLINE', 'DATE', 'STATUS'), midx=0.34, sizes=(52, 52, 70), name='board_spirit'))
lift(C('j07', 0.1), 62); land(Wd('j07', 'bankruptcy', -0.2)); lift(S_('j07', 1, 0.0), 64); land(Wd('j07', 'it filed again', 0.2)); lift(C('j08', 0.0), 66); land(Wd('j08', 'stopped', -0.2))
P_('j08', 'j09', 'k01', 'Victorville, May 2026', caps=[(C('j09', 0.1), C('k01', -0.6), 'the cheapest seats in America ', 'didn’t make it', '')], d1=-0.5)

# ================= k: the front of the plane =================
P_('f08', 'k01', 'k02', None, d0=-0.5)
T63, T23 = Wd('k02', '63', -0.2), Wd('k03', '23 billion', -0.3)
A_('k02', cabin_scene(C('k02', -0.2), fig=([(T63, T63 + 0.9, 0, 63, fB0)], [(T63 + 0.2, 'Delta’s revenue, 2025')]), whole=(T63 + 0.3, 'the length of the cabin: every dollar Delta took in'),
                      main=(T23, 0.37, '$23B', 'the main cabin: the ordinary economy seat'), caps=[(S_('k03', 1, 0.0), C('k04', -0.3), 'barely more than ', 'a third', '')]))
roll(T63, T63 + 0.9); land(T23); soft(S_('k03', 1, 0.0), 62)
P_('f04', 'k04', S_('k04', 1, -0.3), 'Atlanta', caps=[(C('k04', 0.3), S_('k04', 1, -0.4), '60% of Delta’s revenue now comes from ', 'somewhere else', '')])
A_(S_('k04', 1, -0.3), cabin_scene(S_('k04', 1, -0.25), main=(0, 0.37, '$23B', 'the main cabin'), front=(S_('k04', 1, -0.2), 0.60, '60%', 'of Delta’s revenue'),
                                   items=[(S_('k04', 1, 0.0), 'premium seats'), (S_('k04', 2, 0.0), 'the credit card'), (S_('k04', 3, 0.0), 'cargo'), (S_('k04', 4, 0.0), 'repairs for other airlines')]))
for i in range(4):
    lift(S_('k04', i + 1, 0.0), 62 + 2 * i)
ROWS_C = [((0, 'UNITED'), (0, '21%'), (0, '32.5%', 'acc')),
          ((0, 'AMERICAN'), None, (0, '33%', 'acc')),
          ((C('k06', 0.0), 'DELTA'), (Wd('k06', '17', -0.2), '17%'), (Wd('k06', '30', -0.2), '30%', 'acc'))]
COSTS = dep_scene(C('k06', -0.2), ROWS_C, cols=('AIRLINE', 'FUEL', 'LABOR'), midx=0.52, sub=(C('k06', -0.1), 'share of each airline’s costs, 2025'), name='board_costs')
TAA = S_('k04a', 1, -0.2)
P_('j04', 'k04a', TAA, 'San Francisco', caps=[(C('k04a', 0.2), Wd('k04a', 'and labor', -0.2), 'United: fuel is ', '21%', ' of the costs'), (Wd('k04a', 'and labor', 0.0), TAA - 0.1, 'and labor ', '32.5%', '')])
P_('j01', TAA, 'k04b', 'Baltimore-Washington', xf=0.25, caps=[(TAA + 0.2, C('k04b', -0.3), 'American: labor is ', '33%', '')])
P_('k05', 'k04b', S_('k04b', 1, -0.2), 'Columbus', caps=[(C('k04b', 0.2), S_('k04b', 1, -0.3), 'the planes and the fuel cost every airline ', 'about the same', '')])
P_('f05', S_('k04b', 1, -0.2), 'k05', None, xf=0.25, caps=[(S_('k04b', 1, 0.0), S_('k04b', 2, -0.2), 'what differs is who’s sitting ', 'at the front', ''), (S_('k04b', 2, 0.0), C('k05', -0.3), 'and whose card is ', 'in their wallet', '')])
P_('j02', 'k05', 'k05a', 'Boston', caps=[(S_('k05', 1, 0.2), C('k05a', -0.3), '2023: Delta’s pilots win a raise of ', '34%', ' over four years')])
P_('k01', 'k05a', 'k06', 'Boston', caps=[(C('k05a', 0.3), C('k06', -0.3), 'the people who fly the planes are ', 'first in line', '')])
A_('k06', COSTS)
lift(C('k06', 0.0), 66); land(Wd('k06', '30', -0.2)); land(Wd('k06', '17', -0.2))

# ================= v: the verdict =================
P_('v02', 'v01', 'v02', 'Pinal Air Park', d0=-0.5)
T100, T400v = Wd('v02', 'a hundred million', -0.2), Wd('v02', '400,000', -0.2)
A_('v02', plane_scene(C('v02', -0.2), fig=([(T100, T100 + 0.8, 0, 100, lambda v: f'${v:.0f}M')], [(T100 + 0.2, 'a machine')]),
                      meter=[('or rent, a month', T400v, T400v + 0.8, 0, 400000, usd, True)]))
roll(T100, T100 + 0.8); roll(T400v, T400v + 0.8)
P_('b04', 'v03', 'v04', 'Denver', caps=[(C('v03', 0.0), C('v04', -0.3), 'fuel at a price ', 'you don’t control', '')])
P_('h05', 'v04', 'v05', 'San Francisco', caps=[(C('v04', 0.0), C('v05', -0.3), 'a payroll that takes ', '38¢', ' of every dollar')])
P_('b01', 'v05', 'v06', 'Seattle-Tacoma', caps=[(C('v05', 0.2), C('v06', -0.3), 'a seat worth nothing the moment ', 'the door closes', '')])
T9v = Wd('v06', '9 dollars', -0.4)
A_('v06', ticket_scene(C('v06', -0.2), (0, 0.1, 387, usd), keep=(T9v, 9 / 387, 'about $9', 'a passenger')))
land(T9v + 0.3)
P_('i07', 'v07', S_('v07', 2, -0.2), None, (1.36, 1.42), (0.55, 1.0), caps=[(C('v07', 0.0), S_('v07', 1, -0.2), 'the ones that survive sell ', 'something else', ''), (S_('v07', 1, 0.0), S_('v07', 2, -0.3), '', 'a bag', '')])
P_('f02', S_('v07', 2, -0.2), 'v08', None, xf=0.25, caps=[(S_('v07', 3, 0.0), C('v08', -0.3), 'and miles, ', 'to a bank', '')])
P_('v01', 'v08', C('v09', -0.3), 'Baltimore-Washington')
PHOTOS.append('h04')
add(C('v09', -0.3), final_scene('h04', G.TITLE, C('v09', -0.3), E_('v09', 0.9), 1.0, 1.1, (0.5, 0.5)), 0.5)

"""The Economics of Owning an Airline: the extension chapters l to s (one flight, the price of a seat, the taxes inside a
ticket, fuel hedging and the refinery, the slot, engines and grounded planes, pilots, pensions and the cost of capital),
inserted between chapter k and the verdict. Imported by air.py after air_b, so it shares its helpers (P_, A_, Wd,
formats, SFX). New drawings are in air_draw3.py; the film's earlier drawings return where a line is about the same
object (the fuelling meter, the departures board, the parked aircraft, the small aircraft in rows)."""
from house import *
from air_draw import *
from air_draw2 import *
from air_draw3 import *
import house as Hs
import sys as _sys
G = _sys.modules['__main__'] if hasattr(_sys.modules['__main__'], 'P_') else _sys.modules['air']
P_, A_, Wd, PHOTOS, SFX, ANIM = G.P_, G.A_, G.Wd, G.PHOTOS, G.SFX, G.ANIM
usd, fB1, fB0, fI, pct0 = G.usd, G.fB1, G.fB0, G.fI, G.pct0
roll, land, lift, soft = G.roll, G.land, G.lift, G.soft
fM = lambda v: f'${v:.0f}M'

T_START = C('l01', -0.1)        # the first new scene; the k06 board before it keeps its old length

# photo for each slot of the new chapters (names from air/ph/list2.tsv, plus the first set's unused ones)
PICK = dict(l01='l01', l02='l04', l06='l03', l07='l07', l08='l09', l09='l02', l12a='l10',
            m01='m04', m05='m03', m06='l08', m08='q09', m09='m01', m10='p10', m11='m08',
            n01='n01', n02a='m02', n02b='s05', n05='m07', n06='n04', n07='n03', n07a='n06', n09='s06',
            o01='o08', o02='l11', o05='o06', o08='o03', o11a='o02', o11b='o01', o12='p11', o13='o07', o15='l05',
            p01='p04', p03a='p03', p04='p02', p05a='p09', p06='p07', p07='p05', p10='q10', p11='p01',
            q01='q02', q02='q01', q04='q03', q05='l12', q06='q05', q07='q06', q08='q07', q12='d09',
            r01='r04', r02='r06', r03a='r01', r04a='r02', r05='r03', r06='r07', r09='r08', r09a='q08', r10='r05',
            s01='s01', s02='s04', s07='g04', s07b='j06', s10='s02', s11='s03', s12='h02')
PLACE = dict(l02='Baltimore', l06='Islip', l07='Dallas Love Field', l09='Columbus', m05='Heathrow', m06='Dallas Love Field',
             n01='Washington, D.C.', n02b='Chicago O’Hare', n06='New Orleans', n07='Phoenix Sky Harbor',
             o12='Washington National', p01='Reagan National', p03a='LaGuardia', p04='LaGuardia', p06='London Heathrow',
             p07='Reagan National', p11='LaGuardia', q01='Paine Field, Everett', q02='Boeing Field, Seattle, April 2019',
             q04='Moses Lake', q06='Boston', q08='Toulouse', q12='Baltimore-Washington', r06='Boston', r09='Los Angeles',
             s01='Brooklyn, New York', s02='Los Angeles', s12='Kill Devil Hills')


def ph(k):
    return PICK.get(k, '?' + k)


def P2(k, k0, k1, **kw):
    """a photograph for slot k, with its place label where the photo notes give one that fits the line"""
    P_(ph(k), k0, k1, place=PLACE.get(k), **kw)


# ================= l: one flight =================
T14 = Wd('l02', 'more than 1.4', -0.1)
P2('l01', T_START, S_('l02', 1, -0.2), xf=0.3, caps=[(T14, S_('l02', 1, -0.3), 'Southwest, last year: ', 'more than 1.4 million trips', '')])
P2('l02', S_('l02', 1, -0.2), 'l03', xf=0.25, caps=[(S_('l02', 1, 0.0), C('l03', -0.3), 'the average one: ', '780 miles', '')])
T119, T774, T82i = Wd('l04', '119', -0.2), Wd('l04a', '77.4', -0.2), Wd('l04a', "industry's 82", -0.1)
T195, T198, T300, T250p = Wd('l10', '19,500', -0.2), Wd('l11', '19,800', -0.2), Wd('l12', '300', -0.2), S_('l12', 1, 0.1)
T2E, TGONE = Wd('l14', 'Two more', 0.0), Wd('l14', 'profit is gone', -0.2)
CELLS = [('DISTANCE', (C('l03', 0.3), '780 mi'), None),
         ('ON BOARD', (T119, [(T119, T119 + 0.9, 0, 119, fI)]), None),
         ('SEATS FILLED', (T774, '77.4%'), None),
         ('COST', (T195, [(T195, T195 + 0.9, 0, 19500, usd)]), None),
         ('TOOK IN', (T198, [(T198, T198 + 0.9, 0, 19800, usd)]), None),
         ('LEFT', (T300, [(T300, T300 + 0.8, 0, 300, usd)], [(TGONE, 'gone')]), 'acc')]
STRIP = strip_scene(C('l03', -0.2), CELLS, fill=(T119, T119 + 1.3), empty2=(T2E, 'two more empty seats'),
                    notes=[(2, T82i, None, 'the industry: 82%'), (5, T250p, TGONE - 0.2, 'about $2.50 a passenger')],
                    lines=[(S_('l03', 1, 0.0), 'Southwest’s 2025 books, divided by its flights (our arithmetic)')])
A_('l03', STRIP)
roll(T119, T119 + 0.9); lift(T119 + 0.4, 64); land(T774); soft(T82i, 66)
T1530, T241, T3700 = Wd('l05', '1,530', -0.2), Wd('l05', '2 dollars and 41', -0.2), Wd('l05', '3,700', -0.3)
A_('l05', fuel_scene(C('l05', -0.2), [('gallons, one flight', T1530, T1530 + 0.9, 0, 1530, fI), ('a gallon', T241, T241 + 0.8, 0, 2.41, lambda v: f'${v:.2f}'),
                                     ('the fuel bill', T3700, T3700 + 0.9, 0, 3700, usd, True)],
                     head=('the average Southwest flight, 2025', C('l05', 0.1)), flow=(C('l05', 0.3), C('l06', -0.6)), lines=[(T3700 + 0.4, 'our arithmetic')]))
roll(T1530, T1530 + 0.9); roll(T241, T241 + 0.8); roll(T3700, T3700 + 0.9)
T915 = Wd('l06', '9,150', -0.3)
P2('l06', 'l06', 'l07', caps=[(C('l06', 0.2), T915 - 0.1, 'its share of the payroll, ', 'pilots to gate staff', ''), (T915 + 0.1, C('l07', -0.3), 'about ', '$9,150', '')])
P2('l07', 'l07', 'l08', caps=[(C('l07', 0.1), C('l08', -0.3), 'landing fees and airport rent: about ', '$1,540', '')])
P2('l08', 'l08', 'l09', caps=[(C('l08', 0.1), S_('l08', 1, -0.2), 'maintenance: about ', '$870', ''), (S_('l08', 1, 0.0), C('l09', -0.3), 'the wearing out of the planes: about ', '$1,100', '')])
P2('l09', 'l09', 'l10', caps=[(C('l09', 0.1), C('l10', -0.3), 'everything else: about ', '$3,150', '')])
A_('l10', STRIP)
roll(T195, T195 + 0.9); roll(T198, T198 + 0.9); roll(T300, T300 + 0.8); soft(T250p, 68)
P2('l12a', 'l12a', 'l13', caps=[(C('l12a', 0.2), S_('l12a', 1, -0.2), 'fuel: ', 'less than a fifth', ' of that flight'), (S_('l12a', 1, 0.0), C('l13', -0.3), 'the payroll: ', 'almost half', ' (our arithmetic)')])
TU1, TU2, TS1, TS2 = Wd('l13', '17.88', -0.2), Wd('l13', '16.46', -0.2), Wd('l13a', '15.59', -0.2), Wd('l13a', '15.35', -0.2)
fC = lambda v: f'{v:.2f}¢'
A_('l13', dep_scene(C('l13', -0.2), [((C('l13', 0.2), 'UNITED'), (TU1, [(TU1, TU1 + 0.9, 0, 17.88, fC)], 'acc'), (TU2, [(TU2, TU2 + 0.9, 0, 16.46, fC)])),
                                     ((C('l13a', -0.2), 'SOUTHWEST'), (TS1, [(TS1, TS1 + 0.9, 0, 15.59, fC)], 'acc'), (TS2, [(TS2, TS2 + 0.9, 0, 15.35, fC)]))],
                    cols=('AIRLINE', 'TOOK IN', 'SPENT'), midx=0.50, mid_align='r', sizes=(56, 84, 84), sub=(C('l13', 0.2), 'per seat, per mile, 2025'), name='board_casm'))
for tt in (TU1, TU2, TS1, TS2):
    roll(tt, tt + 0.9)
A_('l14', STRIP)
lift(T2E, 62); lift(T2E + 0.3, 64); land(TGONE)

# ================= m: the price of a seat =================
P2('m01', 'm01', 'm03', d0=-0.5, caps=[(C('m02', 0.1), C('m03', -0.3), 'side by side, ', 'very different fares', '')])
T26 = Wd('m03', 'all 26', -0.1)
A_('m03', ladder_scene(C('m03', -0.2), alpha=T26, close=(C('m04', 0.1), S_('m04', 1, -0.4)), seat_t=S_('m04', 1, 0.0), moves=S_('m04', 2, 0.0),
                       head=('one cabin, one seat, many prices', C('m03', 0.2)), lines=[(T26 + 0.3, 'most airlines use all 26 letters')]))
soft(T26, 62)
for i in range(5):
    lift(C('m04', 0.1) + (S_('m04', 1, -0.4) - C('m04', 0.1)) * i / 4, 62 + 2 * i)
soft(S_('m04', 1, 0.0), 70)
P2('m05', 'm05', 'm06', caps=[(C('m05', 0.2), S_('m05', 1, -0.2), 'some flights are sold to ', 'more people than there are seats', ''), (S_('m05', 1, 0.0), C('m06', -0.3), 'an empty seat ', 'earns nothing', '')])
P2('m06', 'm06', 'm07', caps=[(C('m06', 0.1), S_('m06', 1, -0.2), 'too many turn up: ', 'someone gets bumped', ''), (S_('m06', 1, 0.0), C('m07', -0.3), 'and the law ', 'sets a price', ' on that')])
TX4, TC1, TX2, TC2 = Wd('m07', 'at least four', -0.1), S_('m07', 1, 0.1), Wd('m07a', 'twice', -0.1), S_('m07a', 1, 0.1)
A_('m07', slip_scene(C('m07', -0.2), [(C('m07', 0.1), 'ARRIVING MORE THAN 2 HOURS LATE', (TX4, 'at least 4×', 'your fare'), (TC1, '$2,150')),
                                      (C('m07a', 0.0), 'ARRIVING 1 TO 2 HOURS LATE', (TX2, '2×', 'the fare'), (TC2, '$1,075'))]))
soft(C('m07', 0.1), 62); land(TX4); land(TC1); soft(C('m07a', 0.0), 64); land(TX2); land(TC2)
P2('m08', 'm08', 'm09', caps=[(C('m08', 0.3), S_('m08', 1, -0.2), 'first half of 2025: Delta bumped ', 'nobody', ' against their will'), (S_('m08', 1, 0.0), C('m09', -0.3), 'across more than ', '91 million passengers', '')])
P2('m09', 'm09', 'm10', caps=[(C('m09', 0.1), C('m10', -0.3), 'it paid volunteers instead: ', 'gift cards and travel credit', '')])
P2('m10', 'm10', 'm11', caps=[(C('m10', 0.1), C('m11', -0.3), 'American bumped ', '7,163', '')])
P2('m11', 'm11', 'm12', caps=[(C('m11', 0.1), C('m12', -0.3), 'a fare to fight ', 'the cheap ones', '')])
TBE = Wd('m12', 'basic economy', -0.3)
A_('m12', ladder_scene(C('m12', -0.2), basic=(TBE, 'basic economy', [(TBE + 0.5, 'Delta, December 2014'), (S_('m12', 1, 0.0), 'aimed at Spirit and Frontier'), (C('m13', 0.0), 'United and American: early 2017')])))
land(TBE + 0.2); soft(S_('m12', 1, 0.0), 64); soft(C('m13', 0.0), 66)
P_('j09', 'm14', 'n01', 'Victorville, May 2026', caps=[(C('m14', 0.0), S_('m14', 1, -0.2), '', 'Spirit is gone', ''), (S_('m14', 1, 0.0), C('n01', -0.6), 'basic economy is ', 'still here', '')], d1=-0.5)

# ================= n: the taxes inside a ticket =================
P2('n01', 'n01', 'n02', d0=-0.5)
P2('n02a', 'n02', S_('n02', 1, -0.2), caps=[(C('n02', 0.2), S_('n02', 1, -0.3), 'one real ticket, worked through by ', 'the airlines’ own trade group', '')])
P2('n02b', S_('n02', 1, -0.2), 'n03', caps=[(S_('n02', 1, 0.0), S_('n02', 2, -0.2), 'Peoria to Raleigh-Durham ', 'and back', ', through Chicago'), (S_('n02', 2, 0.0), C('n03', -0.3), 'sold on ', '1 January 2026', '')])
TF, TTX = Wd('n03', '325', -0.2), Wd('n04', '24 dollars', -0.3)
TRET = C('n08', -0.25)              # the receipt returns; the lines said over the photographs print one after another
T7479, T400, T187 = Wd('n08', '74', -0.2), Wd('n08', '400', -0.2), Wd('n08', '18.7', -0.2)
ROWS_R = [(TF, 'FARE', '', '$325.21', False), (TTX, 'FEDERAL TICKET TAX', '7.5%', '$24.39', True),
          (TRET + 0.35, 'SEGMENT TAX', 'every take-off', '4 × $5.30', True), (TRET + 0.65, 'SECURITY FEE', 'each way', '2 × $5.60', True),
          (TRET + 0.95, 'AIRPORT CHARGE', 'each airport boarded', '4 × $4.50', True)]
RECEIPT = receipt_scene(C('n03', -0.2), ROWS_R, [(T7479, 'TAXES', '$74.79', True), (T400, 'TICKET', '$400.00', False)],
                        tax_mark=(T7479, '$74.79', 'in tax'), pct=(T187, '18.7%', 'of the ticket is tax'))
A_('n03', RECEIPT)
land(TF); land(TTX)
P2('n05', 'n05', 'n06', caps=[(C('n05', 0.1), S_('n05', 1, -0.2), 'a segment tax, ', 'for every take-off', ''), (S_('n05', 1, 0.0), C('n06', -0.3), '', '$5.30', ', four times')])
P2('n06', 'n06', 'n07', caps=[(C('n06', 0.1), C('n07', -0.3), 'a security fee: ', '$5.60', ', each way')])
P2('n07', 'n07', 'n07a', caps=[(C('n07', 0.1), S_('n07', 1, -0.2), 'a charge for ', 'each airport you board at', ''), (S_('n07', 1, 0.0), C('n07a', -0.3), '', '$4.50', ', four of those too')])
P2('n07a', 'n07a', 'n08', caps=[(C('n07a', 0.1), S_('n07a', 1, -0.2), 'the security fee stops at ', '$11.20', ' a round trip'), (S_('n07a', 1, 0.0), C('n08', -0.3), 'the airport charges stop at ', '$18', '')])
A_('n08', RECEIPT)
lift(TRET + 0.35, 62); lift(TRET + 0.65, 64); lift(TRET + 0.95, 66); land(T7479); land(T400); soft(T187, 68)
P2('n09', 'n09', 'n10', caps=[(C('n09', 0.1), S_('n09', 1, -0.2), 'the airline collects it, ', 'and passes it on', ''), (S_('n09', 1, 0.0), C('n10', -0.3), 'more taxes, charged to the airline, ', 'never appear on the ticket', '')])
LEGS = [(C('n10', -0.1) + 0.15 * i, r) for i, r in enumerate(('PIA – ORD', 'ORD – RDU', 'RDU – ORD', 'ORD – PIA'))]
T187p, T250n, T7x = Wd('n10', 'Almost 19', -0.2), Wd('n11', 'About 2 dollars', -0.2), Wd('n12', 'seven times', -0.3)
A_('n10', coupons_scene(C('n10', -0.2), LEGS, T187p, '$18.70', keep=(T250n, 2.54 / 18.70, 'about $2.50', 'what Southwest keeps, a passenger'),
                        times=(T7x, 'more than 7×', 'the government, against the airline'), head=('one passenger, four flights', C('n10', 0.1)),
                        lines=[(S_('n10', 2, 0.0), 'our arithmetic')]))
for i in range(4):
    lift(C('n10', -0.1) + 0.15 * i, 62 + 2 * i)
land(T187p); land(T250n); land(T7x)

# ================= o: fuel hedging and the refinery =================
P2('o01', S_('n12', 1, -0.2), 'o02')
P2('o02', 'o02', 'o03', caps=[(C('o02', 0.1), S_('o02', 1, -0.2), 'one airline had ', 'an answer', ''), (S_('o02', 1, 0.0), C('o03', -0.3), 'Southwest bought its fuel ', 'in advance', '')])
HT = dict(mkt=Wd('o03', 'well above', -0.2), tag=S_('o03', 1, 0.1), gain=Wd('o04', '291', -0.2), profit=Wd('o04', '34 million', -0.2), fall=C('o06', 0.0),
          turn=Wd('o06', 'turned around', -0.3), loss=Wd('o07', '120 million', -0.2), loss_out=C('o08', -0.5), unlock=Wd('o12', 'closed out', -0.2),
          lines=[(C('o03', 0.2), 'mid 2008'), (S_('o03', 1, 0.1), '70% of Southwest’s fuel for 2008, locked in at $51'), (C('o06', 0.1), 'then oil fell'),
                 (C('o07', 0.2), 'July to September 2008: Southwest’s first loss in 17 years'), (S_('o12', 1, 0.0), '2025: Southwest closes out its last contracts')])
HEDGE = hedge_scene(C('o03', -0.2), HT)
A_('o03', HEDGE)
roll(HT['mkt'], HT['mkt'] + 1.2); land(HT['tag']); land(HT['gain']); land(HT['profit'])
P2('o05', 'o05', 'o06', caps=[(C('o05', 0.2), C('o06', -0.3), 'since 1999, it was reported, the hedges had saved it ', '$3.5 billion', '')])
A_('o06', HEDGE)
roll(HT['fall'], HT['fall'] + 1.6); soft(HT['turn'], 62); land(HT['loss'])
P2('o08', 'o08', 'o09', caps=[(C('o08', 0.1), S_('o08', 1, -0.2), 'Delta tried ', 'something bigger', ''), (S_('o08', 1, 0.0), C('o09', -0.3), '2012: ', 'an oil refinery', '')])
T150, T300o = Wd('o09', '150 million', -0.2), Wd('o10', '300 million', -0.2)
A_('o09', refinery_scene(C('o09', -0.2), ([(T150, T150 + 0.9, 0, 150, fM), (T300o, T300o + 0.9, 150, 300, fM)],
                                          [(T150 + 0.2, 'the price, after $30M from Pennsylvania'), (T300o + 0.1, 'a year off the fuel bill: Delta’s aim')]),
                         S_('o09', 1, 0.0), t_flow=C('o10', 0.0), head=('Trainer, near Philadelphia', C('o09', 0.1))))
lift(S_('o09', 1, 0.0), 64); roll(T150, T150 + 0.9); roll(T300o, T300o + 0.9)
P2('o11a', 'o11', S_('o11', 1, -0.2), caps=[(C('o11', 0.2), S_('o11', 1, -0.3), 'last year, the refinery saved it ', '4¢ a gallon', '')])
P2('o11b', S_('o11', 1, -0.2), 'o12', xf=0.25, caps=[(S_('o11', 1, 0.0), C('o12', -0.3), 'on 4.27 billion gallons: about ', '$170 million', ' (our arithmetic)')])
P2('o12', 'o12', S_('o12', 1, -0.2), caps=[(C('o12', 0.1), S_('o12', 1, -0.3), 'American stopped hedging ', 'in 2014', '')])
A_(S_('o12', 1, -0.2), HEDGE)
soft(HT['unlock'], 64); land(HT['unlock'] + 0.6)
P2('o13', 'o13', 'o14', caps=[(C('o13', 0.2), C('o14', -0.3), 'June 2026: the head of ', 'the airlines’ global trade group', '')])
A_('o14', quote_scene(['All airline bottom lines are suffering', 'from the rapid 70% rise', 'in jet fuel prices.'], 1, '70% rise',
                      'Willie Walsh, Director General of IATA', 'IATA press release, June 2026', C('o14', -0.1), Wd('o14', '70 percent', -0.1), E_('o14', -0.8), size=80))
SFX.append(('paper', C('o14', -0.1), None)); SFX.append(('marker', Wd('o14', '70 percent', -0.1), None))
P2('o15', 'o15', 'p01', caps=[(C('o15', 0.1), S_('o15', 1, -0.2), 'Southwest is now ', 'fully exposed', ' to the price of fuel'), (S_('o15', 1, 0.0), C('p01', -0.6), 'like most of ', 'its competitors', '')], d1=-0.5)

# ================= p: the slot and the hub =================
P2('p01', 'p01', S_('p02', 1, -0.2), d0=-0.5, caps=[(C('p02', 0.1), S_('p02', 1, -0.3), 'at the busiest airports, you can’t just ', 'turn up and fly', '')])
T72, T425 = Wd('p03', '72 million', -0.2), Wd('p05', '425', -0.2)
T52, T17 = Wd('p04', '52 daily', -0.2), Wd('p04', '17 at', -0.2)
SLOTS = slots_scene(S_('p02', 1, -0.15), one=(S_('p02', 1, 0.1), 'a slot: the right to take off or land at a set time', C('p03', 0.0)),
                    jet=(T72 - 0.1, C('p04', -1.0)), sold=(T52, 52, 17), counts=[(0, T52, '52 GIVEN UP'), (1, T17, '17 GIVEN UP')],
                    fig_gap=(C('p03a', -0.3), T425 - 0.2),
                    fig=([(T72, T72 + 0.9, 0, 72, fM), (T425, T425 + 0.9, 0, 425, lambda v: f'${v:.0f}M+')],
                         [(T72 + 0.2, 'bid by JetBlue, 2011'), (T425 + 0.2, 'paid for American’s, 2014'), (S_('p05', 1, 0.0), 'more than $6M for each daily round trip (our arithmetic)')]))
A_(S_('p02', 1, -0.2), SLOTS)
lift(S_('p02', 1, 0.1), 66); roll(T72, T72 + 0.9)
P2('p03a', 'p03a', 'p04', caps=[(C('p03a', 0.1), S_('p03a', 1, -0.2), 'it ', 'outbid Southwest', ''), (S_('p03a', 1, 0.0), C('p04', -0.3), 'and ended up with ', '2.8%', ' of LaGuardia’s capacity')])
TP4 = Wd('p04', 'American had to', -0.3)
P2('p04', 'p04', TP4, caps=[(C('p04', 0.1), TP4 - 0.1, 'to settle the government’s challenge to ', 'its merger with US Airways', '')])
A_(TP4, SLOTS)
land(T52); land(T17); roll(T425, T425 + 0.9); soft(S_('p05', 1, 0.0), 66)
P2('p05a', 'p05a', 'p06', caps=[(C('p05a', 0.1), C('p06', -0.3), 'the buyers: ', 'Southwest, JetBlue and Virgin America', '')])
P2('p06', 'p06', 'p07', caps=[(C('p06', 0.2), S_('p06', 1, -0.2), 'Heathrow, 2016: one slot, reportedly ', '$75 million', ''), (S_('p06', 1, 0.0), C('p07', -0.3), '', 'a record', '')])
P2('p07', 'p07', 'p08', caps=[(C('p07', 0.1), C('p08', -0.3), 'where a few airlines hold most of an airport: ', 'higher fares', '')])
T27, T38 = Wd('p09', '27 percent', -0.2), Wd('p09', '38 other', -0.2)
ROWS_H = [((C('p08', 0.1), '15 AIRPORTS'), (Wd('p08', 'concentrated', -0.2), 'A FEW AIRLINES'), (T27, '+27%', 'acc')),
          ((T38, '38 OTHERS'), (T38 + 0.3, 'SPREAD OUT'), None)]
A_('p08', dep_scene(C('p08', -0.2), ROWS_H, cols=('AIRPORTS', 'TRAFFIC', 'MORE PER PASSENGER MILE'), midx=0.36, sizes=(52, 52, 96), sub=(C('p09', 0.0), '1988'), name='board_hubs'))
soft(C('p08', 0.1), 62); land(Wd('p08', 'concentrated', -0.2)); land(T27); soft(T38, 64)
P2('p10', 'p10', 'p11', caps=[(C('p10', 0.0), S_('p10', 1, -0.1), 'planes ', 'can be leased', ''), (S_('p10', 1, 0.0), C('p11', -0.3), 'pilots ', 'can be hired', '')])
P2('p11', 'p11', 'q01', caps=[(C('p11', 0.1), C('q01', -0.6), 'a take-off time at LaGuardia: bought only from ', 'someone who has one', '')], d1=-0.5)

# ================= q: engines and late planes =================
TMAX = Wd('q02', 'the 737 MAX', -0.3)
P2('q01', 'q01', TMAX, d0=-0.5, caps=[(C('q02', 0.1), TMAX - 0.1, 'March 2019: after two crashes that killed ', '346 people', '')])
P2('q02', TMAX, 'q03', xf=0.25, caps=[(TMAX + 0.1, C('q03', -0.3), 'the 737 MAX is ', 'grounded', '')])
T34, T41 = Wd('q03', '34', -0.2), Wd('q03', '41 more', -0.2)
A_('q03', parked_scene(C('q03', -0.2), [(T34, T34 + 0.8, 0, 34, fI), (T41, T41 + 0.7, 0, 41, lambda v: f'+{v:.0f}')],
                       [(T34 + 0.2, '737 MAX aircraft Southwest had when they were grounded'), (T41 + 0.1, 'more due that year')], head=('Southwest, March 2019', C('q03', 0.0))))
roll(T34, T34 + 0.8); roll(T41, T41 + 0.7)
P2('q04', 'q04', 'q05', caps=[(C('q04', 0.1), S_('q04', 1, -0.2), 'it took ', 'almost two years', ''), (S_('q04', 1, 0.0), C('q05', -0.3), '18 November 2020: ', 'cleared to fly again', '')])
P2('q05', 'q05', 'q06', caps=[(C('q05', 0.2), C('q06', -0.3), 'Boeing paid Southwest ', '$428 million', ' in compensation')])
P2('q06', 'q06', 'q07', caps=[(C('q06', 0.2), C('q07', -0.3), 'January 2024: a door plug blows out of ', 'an Alaska Airlines MAX 9', '')])
P2('q07', 'q07', 'q08', caps=[(C('q07', 0.1), C('q08', -0.3), 'Boeing paid Alaska ', '$160 million', ', a first instalment')])
P2('q08', 'q08', 'q09a', caps=[(C('q08', 0.0), C('q09', -0.2), 'then came ', 'the engine', ''), (C('q09', 0.2), C('q09a', -0.3), '2023: a flaw in the metal of ', 'engines for the new A320 family', '')])
T3B, T7B, T600 = Wd('q10', '3 billion', -0.2), Wd('q10a', '7 billion', -0.2), Wd('q10a', '600 to 700', -0.2)
A_('q09a', engine_scene(C('q09a', -0.2), C('q09a', 0.4), fig=([(T3B, T3B + 0.8, 0, 3, fB0), (T7B, T7B + 0.8, 3, 7, fB0)],
                                                          [(T3B + 0.2, 'a charge, taken by its parent company'), (T7B + 0.1, 'the total it could reach, with partners')]),
                        readout=(T600, 'MORE ENGINES OFF FOR INSPECTION', '600–700'), lines=[(C('q09a', 0.2), 'flown by Spirit, JetBlue and Wizz Air')]))
land(C('q09a', 0.4)); roll(T3B, T3B + 0.8); roll(T7B, T7B + 0.8); land(T600)
T350, T300d = Wd('q11', '350', -0.2), Wd('q11', 'up to 300', -0.1)
A_('q11', noeng_scene(C('q11', -0.2), ([(T350, T350 + 0.9, 0, 350, fI), (T300d, T300d + 0.8, 0, 300, lambda v: f'up to {v:.0f} days')],
                                       [(T350 + 0.2, 'A320-family planes on the ground, on average, every year through 2026'), (T300d + 0.1, 'off the wing, for one engine')]),
                      legend='each stands for 10 aircraft'))
roll(T350, T350 + 0.9); roll(T300d, T300d + 0.8)
P2('q12', 'q12', 'q13', caps=[(C('q12', 0.2), C('q13', -0.3), 'Spirit expected ', '$150 to $200 million', ' in compensation, for 2024 alone')])
P_('i02', 'q13', 'r01', 'Victorville, July 2020', caps=[(C('q13', 0.0), C('r01', -0.6), 'the rent on a grounded plane is ', 'still due', '')], d1=-0.5)

# ================= r: pilots =================
P2('r01', 'r01', 'r02', d0=-0.5)
P2('r02', 'r02', 'r03', caps=[(C('r02', 0.2), C('r03', -0.3), '2009: a regional airliner crashes near Buffalo, and ', 'the rules change', '')])
T1500 = Wd('r03', '1,500', -0.2)
TC1, TC2 = Wd('r04', '123,995', -0.2), Wd('r04', '12,000', -0.2)
LOG = logbook_scene(C('r03', -0.2), hours=(S_('r03', 1, 0.2), T1500 + 0.4, 1500),
                    cost_rows=[(TC1, 'ONE BIG FLIGHT SCHOOL', '$123,995'), (TC2, 'PLUS EXAM FEES, ABOUT', '$12,000')],
                    head=('a co-pilot on an American airliner, since July 2013', S_('r03', 1, 0.0)))
A_('r03', LOG)
roll(S_('r03', 1, 0.2), T1500 + 0.4)
P2('r03a', 'r03a', 'r04', caps=[(C('r03a', 0.1), S_('r03a', 1, -0.2), 'military pilots: ', '750 hours', ''), (S_('r03a', 1, 0.0), C('r04', -0.3), 'some university graduates: ', '1,000', '')])
A_('r04', LOG)
land(TC1 + 0.3); land(TC2 + 0.3)
P2('r04a', 'r04a', 'r05', caps=[(C('r04a', 0.2), C('r05', -0.3), 'four instalments of ', '$30,750', ', after a $995 deposit')])
P2('r05', 'r05', 'r06', caps=[(C('r05', 0.1), S_('r05', 1, -0.2), 'and the career has ', 'an end date', ''), (S_('r05', 1, 0.0), S_('r05', 2, -0.2), 'since December 2007, airline pilots stop at ', '65', ''),
                                  (S_('r05', 2, 0.0), C('r06', -0.3), 'before that: ', '60', '')])
P2('r06', 'r06', 'r07', caps=[(C('r06', 0.1), C('r07', -0.3), '2022: the regional airlines ', 'ran short of pilots', '')])
T10p = Wd('r07', '10 of', -0.2)
A_('r07', fleet_scene(C('r07', -0.2), 60, [(C('r07', -0.1), 'lit', 60), (T10p, 'dim', 10)], cols=15, head=('Piedmont, a regional airline owned by American', C('r07', 0.1)),
                      legend='roughly 60 planes', lines=[(T10p + 0.2, '10 of them couldn’t fly')]))
land(T10p + 0.3)
A_('r07a', quote_scene(['…we’re not able to put', 'our fleet in the air'], 0, 'not able', 'Piedmont’s chief executive', 'CNBC, 13 June 2022',
                       C('r07b', -0.3), Wd('r07b', 'not able', -0.1), C('r07a', 0.2), size=92))
SFX.append(('paper', C('r07a', -0.2), None)); SFX.append(('marker', Wd('r07b', 'not able', -0.1), None))
T51, T90, T78, T146 = Wd('r08', '51', -0.2), Wd('r08', 'to 90', -0.1), Wd('r08', '78', -0.2), Wd('r08', '146', -0.2)
A_('r08', paycard_scene(C('r08', -0.2), [(C('r08', 0.0), 'NEW FIRST OFFICER', (T51, '$51'), (T90, '$90')), (S_('r08', 1, 0.0), 'FIRST-YEAR CAPTAIN', (T78, '$78'), (T146, '$146'))]))
land(T51); land(T90); land(T78); land(T146)
P2('r09', 'r09', 'r09a', caps=[(C('r09', 0.1), S_('r09', 1, -0.2), 'that August, Mesa: ', '$100 an hour', ' for a new first officer'), (S_('r09', 1, 0.0), C('r09a', -0.3), 'a rise of ', '118%', '')])
P2('r09a', 'r09a', 'r10', caps=[(C('r09a', 0.1), S_('r09a', 1, -0.2), '', '$150', ' for a new captain'), (S_('r09a', 1, 0.0), C('r10', -0.3), 'a rise of ', '172%', '')])
P2('r10', 'r10', 's01', caps=[(C('r10', 0.1), S_('r10', 1, -0.2), 'the shortage ended up ', 'on the payroll', ''), (S_('r10', 1, 0.0), C('s01', -0.6), 'where ', '38¢', ' of every dollar already goes')], d1=-0.5)

# ================= s: when it fails, and what the capital earns =================
P2('s01', 's01', 's02', d0=-0.5, caps=[(C('s01', 0.2), C('s02', -0.3), 'when the bills can’t be paid: ', 'one more tool', '')])
P2('s02', 's02', 's03', caps=[(C('s02', 0.2), C('s03', -0.3), '2005, in bankruptcy: United hands its pensions to ', 'the government’s insurer', '')])
T10b, T7b, T3b = Wd('s03', 'more than 10', -0.2), Wd('s03', 'nearly 7', -0.2), Wd('s04', 'more than 3', -0.2)
A_('s03', pension_scene(C('s03', -0.2), C('s03', 0.1), ([(T10b, T10b + 0.9, 0, 10, lambda v: f'more than ${v:.0f}B')], [(T10b + 0.2, 'what United’s pension plans were short')]),
                        (T7b, 'nearly $7B', 'the insurer’s loss'), (T3b, 'more than $3B', 'forfeited by workers and retirees')))
land(C('s03', 0.4)); roll(T10b, T10b + 0.9); land(T7b); land(T3b)
A_('s05', quote_scene(['…the largest corporate pension', 'default in U.S. history'], 0, 'largest corporate pension', 'Pension Benefit Guaranty Corporation',
                      'annual report, 2005', C('s06', -0.3), Wd('s06', 'largest', -0.1), C('s05', 0.2), size=88))
SFX.append(('paper', C('s05', -0.2), None)); SFX.append(('marker', Wd('s06', 'largest', -0.1), None))
P2('s07', 's07', S_('s07a', 2, -0.2), caps=[(C('s07', 0.1), C('s07a', -0.3), 'even in the good years, ', 'the sums don’t close', ''), (C('s07a', 0.2), S_('s07a', 1, -0.2), 'last year, the world’s airlines made ', '$45 billion', ''), (S_('s07a', 1, 0.0), S_('s07a', 2, -0.3), 'a margin of ', '4.2%', '')])
P2('s07b', S_('s07a', 2, -0.2), 's08', xf=0.25, caps=[(S_('s07a', 2, 0.0), S_('s07a', 3, -0.2), 'this year, their trade group expects ', '$23 billion', ''), (S_('s07a', 3, 0.0), C('s08', -0.3), 'and ', '2%', '')])
T66, T43, T85 = Wd('s08', '6.6', -0.3), Wd('s08', '4.3', -0.3), Wd('s09', '8.5', -0.2)
fP = lambda v: f'{v:.1f}%'
A_('s08', dep_scene(C('s08', -0.2), [((T85 - 0.2, 'COST OF CAPITAL'), (T85 - 0.1, 'WHAT THE MONEY COSTS'), (T85, '8.5%')),
                                     ((C('s08', 0.2), 'EARNED, 2025'), (Wd('s08', 'on the money', -0.2), 'ON THE MONEY INVESTED'), (T66, [(T66, T66 + 1.1, 0, 6.6, fP)], 'acc')),
                                     ((S_('s08', 1, 0.0), 'EXPECTED, 2026'), (S_('s08', 1, 0.3), 'THEIR TRADE GROUP'), (T43, [(T43, T43 + 1.1, 0, 4.3, fP)], 'acc'))],
                    midx=0.40, sizes=(52, 40, 96), sub=(C('s08', 0.2), 'the world’s airlines'), name='board_roic'))
roll(T66, T66 + 1.1); roll(T43, T43 + 1.1); land(T85)
P2('s10', 's10', 's11', caps=[(C('s10', 0.2), C('s11', -0.3), 'below their cost of capital ', 'every year since at least 1996', '')])
P2('s11', 's11', 's11a', caps=[(C('s11', 0.1), S_('s11', 1, -0.2), 'the biggest profits went to ', 'the businesses around them', ''), (S_('s11', 1, 0.0), C('s11a', -0.3), 'lessors, freight forwarders, ', 'booking systems', '')])
T36, T46 = Wd('s11a', '36', -0.2), Wd('s11a', '46', -0.2)
A_('s11a', value_scene(C('s11a', -0.2), 100, [(T36, 36, 'acc'), (T46, 46, 'lit')], fig=([(T36, T36 + 0.8, 0, 36, pct0), (T46, T46 + 0.6, 36, 46, pct0)],
                                                                               [(T36 + 0.2, 'of the world’s airlines created value, 2024'), (T46 + 0.1, 'the year before')]),
                       legend='each small aircraft: 1% of the world’s airlines'))
roll(T36, T36 + 0.8); roll(T46, T46 + 0.6)
P2('s12', 's12', C('v01', -0.5), caps=[(C('s12', 0.1), S_('s12', 1, -0.2), 'almost 30 years of ', 'falling short', ''), (S_('s12', 1, 0.0), C('v01', -0.8), 'and still, someone always wants ', 'to own one', '')])


DOUBTS_X = [
    'Join: the k06 departures board (board_costs) had no explicit end; it now ends where the first new photograph starts (C(l01) - 0.1 = 594.75), the same 7.82 s it had before the verdict, and the verdict opener (v02 photo) keys on v01, so it already starts from the end of the last new line. Only the import line was added to air.py; no timing edit was needed in air_b.py.',
    'The IATA quotation (o14) is typeset with "70%" as in the press release; the narration line spells it "70 percent". Willie Walsh is named because research_air_2.md names him.',
    'The Piedmont quotation names no person (research does not); typeset as "…we’re not able to put / our fleet in the air", no full stop. The PBGC quotation likewise starts lower-case with an ellipsis and has no full stop.',
    'The flight strip shows Southwest’s averages exactly as said (780 mi, 119, 77.4%, $19,500, $19,800, $300, about $2.50); the cabin has 154 seats so that 119 = 77.4% (our layout); which seats are empty is arbitrary.',
    'Cost per seat mile is now two rows of the departures board (UNITED / SOUTHWEST, took in / spent, cents); the gap between them is not printed, as the narration does not say it.',
    'Fare ladder: nine fare letters (Y B M H Q K L T N) printed as rungs stand for the 26; five close bottom up as the line says they close. The rung letters are a typical economy set, not one airline’s.',
    'The receipt prints the segment, security and airport lines one after another when it returns at n08 (they were said, and captioned, over four photographs between); only fare and ticket tax print on their words.',
    'Coupons: four coupons each carry $18.70 (the narration says "almost 19 dollars"); the airline sliver is drawn at 2.54/18.70 of a coupon’s width and labelled "about $2.50".',
    'Hedge drawing: the oil column rises to about $145 for "well above 140" and falls to about $72 for "then oil fell" (no figure printed for the fall); the scale’s ticks imply a value the narration does not give.',
    'Refinery: one figure swaps from $150M (the price) to $300M (a year off the fuel bill, Delta’s aim); the line under it explains each. The flame and the pipe to the aircraft are illustration.',
    'Slot board: 72 strips per airport stand for daily round trips; JetBlue’s highlighted 8 + 8 follow the DOT split in the research (S only). American’s 52 and 17 light as said.',
    'Engines: 35 small aircraft without engines for 350 grounded a year ("each stands for 10 aircraft"); "up to 300 days" replaces the figure for the second sentence.',
    'Logbook: the flights written on the left page and their hours are illustration; only TOTAL TIME 1,500 and the two costs are sourced. The 750 / 1,000 hour routes and the $30,750 instalments are captions on photographs.',
    'Pension ledger: the page tears at 68% / 32% so the halves read as the insurer’s ~$7B and the workers’ >$3B of the >$10B shortfall (illustrative proportion).',
    'Return on capital is now the departures board: COST OF CAPITAL 8.5% on the top row (it lands on "8.5 percent", after the two rows under it), EARNED, 2025 6.6% and EXPECTED, 2026 4.3%. No dials, needles or arcs remain in the new chapters.',
    'Scenes over 15 s without a photo cut: strip return at l10 (17.6 s), coupons (16.6), hedge (16.5), slot board return (15.7), engine (16.4), strip (15.0). All under 20 s.',
    'Animation starts: 28, two over the 22 to 26 target, to keep every gap under about 40 s (the longest is 38.6 s).',
    'Photos that fit only loosely: l10 and o08 fuel trucks show Ryanair (no place label); m04 ticket kiosks are ANA in Tokyo (no label); m02 Zurich board under the A4A ticket line; m01 Dulles board under Delta’s volunteers line; n06 Oslo customs gates under the cap on airport charges; m07 Frontier and q10 Frontier as generic aircraft; o03 (Fawley) and o02 (Anacortes) refineries under Delta’s refinery lines (not Trainer, no labels); o01 Munich fuel farm; r06 United Express CRJ under the Colgan crash line (caption does not name Colgan); q08 an A320neo engine close-up under Mesa’s captain pay; g04 (Pan Am 747, Munich), j06 (Boston courthouse), s02 and s03 (Chicago towers) under the industry-profit and cost-of-capital lines; h02 (Wright Brothers memorial) for the last line as a callback to Kitty Hawk.',
    'Remote helper files left on newbox: /tmp/chk_airx.py, air/frames/unused.tsv and the stills/sheets under air/frames (nothing deleted).',
]


def report_ext(path):
    """the scene report for the new chapters"""
    Hs.SC.sort(key=lambda s_: s_[0])
    t_end = C('v01', -0.5)
    out = ['The Economics of Owning an Airline: scene report for the extension chapters l to s', '']
    tot = {'photo': 0.0, 'animation': 0.0, 'quote': 0.0}
    starts = []
    for i, (s_, fn, xf) in enumerate(Hs.SC):
        e = Hs.SC[i + 1][0] if i + 1 < len(Hs.SC) else G.DUR
        if s_ < T_START - 0.01 or s_ >= t_end - 0.01:
            continue
        n = getattr(fn, '__name__', '?')
        kind = 'photo' if n.startswith(('PH', 'SLOT')) else ('quote' if n == 'quote' else 'animation')
        tot[kind] += e - s_
        if kind == 'animation':
            starts.append((s_, n))
        out.append('%7.2f %5.2f  %-9s  %s' % (s_, e - s_, kind, n))
    out += ['', 'Gaps between animation starts (seconds), from the last animation of chapter k:']
    prev = max(s_ for (s_, fn, xf) in Hs.SC if s_ < T_START - 0.01 and not getattr(fn, '__name__', '').startswith(('PH', 'SLOT')))
    worst = (0, 0, '')
    for (s_, n) in starts:
        out.append('  %7.2f  +%5.1f  %s' % (s_, s_ - prev, n))
        if s_ - prev > worst[0]:
            worst = (s_ - prev, s_, n)
        prev = s_
    nxt = min(s_ for (s_, fn, xf) in Hs.SC if s_ >= t_end - 0.01 and not getattr(fn, '__name__', '').startswith(('PH', 'SLOT')))
    out.append('  (first verdict animation %7.2f  +%5.1f)' % (nxt, nxt - prev))
    newp = [p for p in PHOTOS[PHOTOS.index(ph('l01')):] if p != 'h04'] if ph('l01') in PHOTOS else []
    span = t_end - T_START
    out += ['', 'Longest gap between animation starts: %.1f s (before %.2f, %s)' % worst,
            'Animation starts in the new chapters (counting returns to a running drawing): %d' % len(starts),
            'Drawings used: %s' % ', '.join(sorted(set(n for _, n in starts))),
            'Photographs in the new chapters: %d (%s)' % (len(newp), ' '.join(newp)),
            'Running time %.0f s: photographs %.0f s (%.0f%%), animations %.0f s, quotations %.0f s' % (span, tot['photo'], 100 * tot['photo'] / span, tot['animation'], tot['quote']),
            'Sound cues in the new chapters: %d' % len([e for e in SFX if T_START <= e[1] < t_end]), '', 'Doubts:'] + ['- ' + d for d in DOUBTS_X]
    open(path, 'w').write('\n'.join(out) + '\n')
    print('\n'.join(out[-(len(DOUBTS_X) + 10):]))

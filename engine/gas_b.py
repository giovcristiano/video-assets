"""The Economics of Owning a Gas Station: chapters e to v (the scene list after the first three minutes).
Imported by gas.py, which has already set up the house library and the helpers (P_, Wd, formats)."""
from house import *
from gas_draw2 import *
from gas_draw3 import *
from sub_draw import headline_scene
import house as Hs
import sys as _sys
G = _sys.modules['__main__'] if hasattr(_sys.modules['__main__'], 'P_') else _sys.modules['gas']
P_, Wd, PHOTOS = G.P_, G.Wd, G.PHOTOS
usd, fB1, pct0, pct1, fI = G.usd, G.fB1, G.pct0, G.pct1, G.fI
cent = lambda v: f'{v:.0f}¢'
const = lambda s: (lambda v: s)
MAR = (1.19, 1.25)       # Margolies slide scans: stay inside the dark mount


def A_(k, fn, d=-0.25, xf=0.3):
    add(C(k, d) if isinstance(k, str) else k, fn, xf)
    return fn


# ================= e: what's for sale in there =================
P_('n48', 'e01', 'e02', 'Watkinsville, Georgia', (1.03, 1.09), (0.45, 0.45))
P_('n50', 'e02', 'e03', 'Farragut, Tennessee', (1.03, 1.1), (0.5, 0.4))
T19, T7 = Wd('e04', '19 percent', -0.2), Wd('e05', '7 percent', -0.2)
A_('e03', rack_scene(C('e03', -0.15), [(T19, 19.4), (T7, 7.1)], head=('cigarettes at America’s convenience stores, 2024', C('e03', 0.3)),
                     fig=([(T19, T19 + 0.9, 0, 19.4, pct1), (T7, T7 + 0.9, 19.4, 7.1, pct1), (Wd('e06', '13', -0.2), Wd('e06', '13', 0.6), 7.1, 13, pct0)],
                          [(T19 + 0.2, 'of everything|sold inside'), (T7, 'of the|gross profit'), (Wd('e06', '13', -0.2), 'the margin|on a pack')]),
                     lines=[(C('e07', 0.1), 'a lot of money through the till; very little of it stays')]))
P_('k20', 'e07', 'e08', None, (1.03, 1.09), (0.5, 0.45), caps=[(C('e07', 0.1), C('e08', -0.3), 'a lot of money through the till; ', 'very little of it stays', '')])
P_('k21', 'e08', S_('e08', 1, -0.2), None, (1.03, 1.1), (0.5, 0.5), caps=[(C('e08', 0.3), S_('e08', 1, -0.3), 'lottery tickets: ', 'the same story', '')])
TTX, TFL = Wd('e08', '5 percent', -0.2), S_('e08', 2, 0.5)
A_(S_('e08', 1, -0.2), till_scene(S_('e08', 1, -0.15), [('Texas: the store keeps', TTX, TTX + 0.7, 0, 5, pct0), ('Florida: the store keeps', TFL, TFL + 0.7, 0, 6, pct0)],
                                  head=('a lottery ticket: the retailer’s commission', S_('e08', 1, 0.1))))
P_('n53', 'e09', 'e10', 'Luling, Texas', (1.03, 1.1), (0.5, 0.55))
P_('n54', 'e10', 'e11', 'Johnstown, Colorado', (1.03, 1.09), (0.5, 0.5), caps=[(C('e10', 0.2), C('e11', -0.3), 'anything ', 'made on site', '')])
T56, T65 = Wd('e11', '56', -0.2), Wd('e12', '65', -0.2)
A_('e11', margin_scene(C('e11', -0.2), [('pack', 'a pack of cigarettes', 13, C('e11', -0.1), C('e11', 0.5)), ('box', 'prepared food', 56, T56, T56 + 0.8),
                                        ('cup', 'frozen drinks', 65, T65, T65 + 0.8)], head=('gross margin: what the store keeps of each sale', C('e11', 0.2))))
P_('m55', 'e12a', 'e13', None, (1.03, 1.09), (0.4, 0.55), caps=[(C('e12a', 0.3), C('e13', -0.3), 'cold drinks: almost ', '19%', ' of everything sold inside, 2025')])
P_('m62', 'e13', 'e14', 'Fairland, Maryland', (1.03, 1.09), (0.55, 0.45), caps=[(C('e13', 0.6), C('e14', -0.3), 'trying to turn into ', 'a restaurant', '')])
P_('n47', 'e14', 'e16', 'Watkinsville, Georgia', (1.02, 1.14), (0.5, 0.5), (0.6, 0.6), caps=[(C('e15', 0.0), C('e16', -0.3), 'you have to get the driver ', 'through the door', '')])
T62 = Wd('e16', '62 percent', -0.2)
ST_E = A_('e16', station_scene(C('e16', -0.2), car=(C('e16', -6), C('e16', -5)), steps=(T62 + 0.3, T62 + 1.6), store_glow=T62 + 0.5,
                               zones=[(T62, T62 + 0.8, 'the last time they bought gas', 38, 62)], names=('never came in', 'went inside'),
                               lines=[(C('e18', 0.2), 'about 24% say they usually buy fuel and nothing else')]))
P_('n55', 'e17', 'e18', None, (1.03, 1.09), (0.5, 0.5), caps=[(C('e17', 0.0), C('e18', -0.3), 'the other 38% ', 'never came in', '')])
add(C('e18', -0.25), ST_E, 0.3)

# ================= f: people, and the card =================
P_('n56', 'f01', 'f02', 'Cecil, Georgia', (1.03, 1.09), (0.5, 0.5))
P_('m52', 'f02', 'f04', 'Sevierville, Tennessee', (1.03, 1.1), (0.5, 0.45), caps=[(S_('f03', 1, 0.0), C('f04', -0.3), 'a pump runs itself; ', 'a kitchen doesn’t', '')])
T15, T104 = Wd('f04', '15 dollars', -0.2), Wd('f05', '104,000', -0.2)
A_('f04', till_scene(C('f04', -0.2), [('paid per hour, 2025', T15, T15 + 0.8, 0, 15.04, lambda v: f'${v:.2f}'),
                                      ('staff costs a month', T104, T104 + 1.0, 80000, 104000, usd, True)],
                     head=('what one store pays its staff', C('f04', 0.1)), lines=[(C('f06', 0.1), 'five years earlier: about $80,000 a month')]))
P_('m56', 'f06', 'f07', None, (1.03, 1.09), (0.5, 0.5), caps=[(C('f06', 0.1), C('f07', -0.3), 'five years earlier: about ', '$80,000', ' a month')])
T130, T99 = Wd('f07', '130', -0.2), Wd('f07', '99', -0.3)
A_('f07', crew_scene(C('f07', -0.2), [(T130, T130 + 1.6, 130), (T99, T99 + 1.0, 99)], head=('staff turnover in a year', C('f07', 0.2)),
                     lines=[(T130 + 0.2, 'the peak, 2021'), (T99, 'the lowest since'), (C('f08', 0.1), 'nearly the whole crew replaced, every year')]))
P_('k14', 'f08', 'f09', None, (1.03, 1.09), (0.5, 0.5), caps=[(C('f08', 0.2), C('f09', -0.3), 'nearly the whole crew replaced, ', 'every year', '')])
A_('f09', station_scene(C('f09', -0.2), head=('a store’s two biggest costs', C('f09', 0.1)),
                        callouts=[(C('f09', 0.2), 'staff', '1. labor'), (C('f11', 0.0), 'card', '2. the card fee')]))
A_('f12', quote_scene(['For many in the c-store industry,', 'the swipe fees they pay', 'exceed their pre-tax profits.'], 2, 'exceed their pre-tax profits', 'NACS',
                      'the convenience store industry’s association, 2026', C('f12', 0.0), C('f13', 0.9), C('f13', 0.4), size=80))
T111 = Wd('f14', '11.1', -0.2)
A_(S_('f14', 1, -0.2), reader_scene(S_('f14', 1, -0.15), [(T111, T111 + 0.9, 0, 11.1, fB1), (C('f15', 0.4), C('f15', 1.2), 11.1, 11.0, fB1)], S_('f14', 1, 0.1),
                                    lines=[(T111 + 0.2, 'card fees paid by convenience stores, 2018'), (C('f15', 0.3), 'the whole industry’s profit before tax, 2018')]))
P_('n33', 'f14', S_('f14', 1, -0.2), 'Valdosta, Georgia', (1.03, 1.08), (0.5, 0.5))

# ================= q: one station, one year =================
P_('m38', 'q01', 'q02', 'Greenville, South Carolina', (1.03, 1.09), (0.5, 0.5))
T912, T365 = Wd('q02', '912,000', -0.2), Wd('q03', '365,000', -0.2)
A_('q02', meter_scene(C('q02', -0.15), [('gallons in a year', T912, T912 + 1.0, 0, 912500, fI), ('fuel margin at 40¢', T365, T365 + 1.0, 0, 365000, usd, True)],
                      head=('one average station, one year (our arithmetic)', C('q02', 0.1))))
T84 = Wd('q04', '8.4', -0.2)
SQ1 = [(31.6, 'the rest of the margin', '', C('q04', -30), 'dim'), (8.4, 'the card fee', '8.4¢', T84, 'acc')]
A_('q04', pump_scene(C('q04', -0.2), SQ1, price='40¢', head=('the margin on one gallon', C('q04', 0.1)),
                     caps=[(C('q05', 0.1), C('q06', -0.3), 'about $77,000 a year: ', 'more than a fifth', ' of the margin')]))
T20 = Wd('q06', '20 cents', -0.2)
SQ2 = [(20, 'the cost of selling it', '20¢+', T20, 'dim'), (20, 'what is left', 'under 20¢', C('q07', 0.3), 'acc')]
A_('q06', pump_scene(C('q06', -0.2), SQ2, price='40¢', head=('the margin on one gallon', C('q06', -30))))
TQ8 = Wd('q08', 'barely', -0.4)
A_('q08', sign2_scene(C('q08', -0.2), [(C('q08', -0.1), C('q08', 0.0), 40, 40, cent), (TQ8, TQ8 + 1.0, 40, 23, cent)],
                      [(C('q08', -0.1), 'margin on a gallon, 2025'), (TQ8, 'margin on a gallon, 2014 to 2019')],
                      lines=[(C('q09', 0.1), 'on those numbers, the pumps paid for themselves, and for nothing else')]))
P_('n36', 'q10', 'g01', None, (1.03, 1.1), (0.55, 0.5), d1=-0.6)

# ================= g: 1913 =================
P_('m07', 'g01', 'g02', 'Irrigon, Oregon', MAR, (0.5, 0.5))
A_('g02', sign2_scene(C('g02', -0.2), [(C('g02', 0.0), C('g02', 0.1), 1913, 1913, lambda v: '1913')], [(C('g02', 0.1), 'Pittsburgh, December')]))
P_('k22', 'g03', 'g04', 'Pennsylvania Turnpike, a postcard', (1.03, 1.1), (0.5, 0.55), caps=[(S_('g03', 1, 0.0), C('g04', -0.3), 'one of the first ', 'built for the job', '')])
T30 = Wd('g04', '30 gallons', -0.2)
A_('g04', oldpump_scene(C('g04', -0.2), T30, T30 + 0.9, 30, fI, head=('Gulf, Baum Boulevard, Pittsburgh: 1 December 1913', C('g04', 0.1)),
                        lines=[(T30 + 0.3, 'gallons sold on the first day')]))
P_('m12', 'g05', 'g06', 'Lehi, Utah', MAR, (0.5, 0.5), caps=[(S_('g05', 1, -0.1), C('g06', -0.3), 'water and air: ', 'for free', '')])
P_('m02', 'g06', 'g07', 'Kingsland, Georgia', MAR, (0.5, 0.5))
T300 = Wd('g07', '300,000', -0.3)
A_('g07', stations2_scene(C('g07', -0.2), 120, [(T300, 'lit', 120), (C('g08', 0.0), 'dim', 60)], cols=20, head=('places selling fuel in America:', C('g07', 0.2)),
                          counter=[(T300, T300 + 1.1, 0, 300000, fI), (C('g08', 0.0), C('g08', 1.0), 300000, 150000, fI)],
                          legend='each small station stands for 2,500', lines=[(T300 + 0.3, 'the 1920s, an estimate'), (C('g08', 0.0), 'today')]))
P_('m05', 'g09', 'g10', 'Monterey Park, California', MAR, (0.5, 0.5))
P_('m11', 'g10', 'h01', None, (1.03, 1.1), (0.4, 0.45), caps=[(C('g10', 0.3), S_('g10', 1, -0.2), 'the oil company’s name ', 'on the sign', '')])

# ================= h: the customer holds the nozzle =================
P_('n40', 'h01', 'h02', 'Bellemont, Arizona', (1.03, 1.1), (0.5, 0.5))
A_('h02', sign2_scene(C('h02', -0.2), [(C('h02', 0.0), C('h02', 0.1), 1947, 1947, lambda v: '1947')], [(C('h02', 0.1), 'Los Angeles')],
                      lines=[(S_('h02', 1, 0.2), 'Frank Urich opens the first modern self-serve station')]))
T75 = Wd('h03', '7,500', -0.3)
A_('h03', stations2_scene(C('h03', -0.2), 220, [(C('h03', -9), 'lit', 220), (T75, 'mark', 8)], cols=24, scale=0.74, head=('self-serve stations in America, 1972:', C('h03', 0.2)),
                          counter=[(T75, T75 + 0.9, 0, 7500, fI)], legend='each small station stands for 1,000 · in orange: self-serve', lines=[(T75 + 1.2, 'out of 220,000')]))
P_('m09', 'h04', 'h05', 'Fabens, Texas', MAR, (0.5, 0.5))
T124 = Wd('h06', '124', -0.2)
ST_H = A_('h05', station_scene(C('h05', -0.2), head=('Westminster, Colorado, 10 June 1964', C('h05', 0.3)), car=(C('h05', 0.4), C('h05', 1.6)),
                               figure=(T124, T124 + 0.8, 124, fI, 'gallons on the first day'), store_glow=C('h07', 1.0), sign_text='',
                               tags=[(S_('h08', 0, 0.2), 655, GY + 4, 655, GY + 130, 'the customer does the work', 'c'), (S_('h08', 1, 0.3), 1430, GY + 4, 1430, GY + 130, 'the staff stay inside', 'c')]))
P_('m13', 'h07', 'h08', 'Wilhoit, Arizona', MAR, (0.5, 0.5), caps=[(S_('h07', 1, 0.0), C('h08', -0.3), 'the whole modern business, ', 'in one building', '')])
add(C('h08', -0.25), ST_H, 0.3)
A_('h09', reader_scene(C('h09', -0.2), [(C('h09', 0.2), C('h09', 0.3), 0, 0, const('pay here'))], S_('h09', 0, 0.9), tag=(C('h09', 0.3), 'the 1980s'),
                       lines=[(S_('h09', 1, 0.0), 'now nobody has to come in at all')]))
P_('m58', 'h10', 'h11', 'Wildwood, New Jersey', (1.03, 1.09), (0.5, 0.5), caps=[(S_('h10', 1, 0.2), C('h11', -0.3), 'New Jersey: still against the law to ', 'pump your own gas', '')])
P_('m04', 'h11', 'i01', 'Portland, Oregon', MAR, (0.5, 0.5), caps=[(C('h11', 0.1), C('i01', -0.6), 'Oregon held out ', 'until 2023', '')], d1=-0.6)

# ================= i: the oil companies leave =================
P_('m19', 'i01', 'i01a', 'Chandler, Oklahoma', (1.03, 1.09), (0.45, 0.5))
T222, T130k = Wd('i01a', '222,000', -0.3), Wd('i01a', '130,000', -0.3)
A_('i01a', stations2_scene(C('i01a', -0.2), 222, [(C('i01a', -9), 'lit', 222), (T130k, 'dim', 92)], cols=24, scale=0.74, head=('gas stations in America:', C('i01a', 0.2)),
                           counter=[(T222, T222 + 0.6, 222000, 222000, fI), (T130k, T130k + 1.2, 222000, 130000, fI)],
                           legend='each small station stands for 1,000', lines=[(T222, '1970'), (T130k, '1985')]))
P_('m26', 'i02', 'i03', 'Round Rock, Texas', (1.03, 1.1), (0.5, 0.45))
A_('i03', headline_scene('Oil & Gas Journal', '13 June 2008', ['ExxonMobil to sell', 'all retail outlets'], 1, 'all retail outlets', C('i03', -0.15), S_('i03', 1, 0.6)))
P_('m27', S_('i03', 2, -0.2), S_('i03', 3, -0.2), 'Hiawassee, Georgia', (1.03, 1.08), (0.5, 0.5), caps=[(S_('i03', 2, 0.0), S_('i03', 3, -0.3), '', '820', ' it ran itself')])
P_('m25', S_('i03', 3, -0.2), 'i04', 'Washington, D.C.', (1.03, 1.08), (0.6, 0.45), xf=0.25, caps=[(S_('i03', 3, 0.1), C('i04', -0.3), 'and ', '1,400', ' run by dealers')])
P_('m28', 'i04', 'i05', 'Mill Hall, Pennsylvania', (1.03, 1.1), (0.55, 0.45), caps=[(C('i04', 0.2), C('i05', -0.3), 'the reason, as it was reported: ', 'tight margins', '')])
A_('i05', station_scene(C('i05', -0.2), brand=(C('i06', 0.0), 'but the names stayed on the canopies'),
                        owner=(Wd('i05', 'less than', -0.2), 'owned by a major oil company, 2017: ', 'under 0.5% of stations', Wd('i05', 'less than', 0.6))))
TY = Wd('i08', '10 years', -0.2)
BR = A_('i07', brand_scene(C('i07', -0.2), C('i07', 0.0), years=(TY, 10, 'a typical supply contract: 10 years'),
                           give=[(S_('i09', 0, 0.1), 'buy that brand’s fuel'), (S_('i09', 1, 0.1), 'a set amount every month'), (S_('i09', 2, 0.1), 'a few cents more a gallon')],
                           get=[(S_('i10', 0, 0.6), 'the brand’s marketing'), (S_('i10', 1, 0.3), 'money to refit'), (S_('i11', 0, 0.3), '…as a loan')],
                           back=(S_('i11', 1, 0.2), 'change brands early, and it can have to be repaid'), head=('the name on the canopy is rented', C('i07', 0.4))))
P_('m29', 'i08', Wd('i08', '10 years', -0.5), 'Kensington, Maryland', (1.03, 1.08), (0.4, 0.5), caps=[(C('i08', 0.2), Wd('i08', '10 years', -0.6), 'a station signs ', 'a supply contract', '')])
add(Wd('i08', '10 years', -0.5), BR, 0.3)
T31 = Wd('i12', '31 percent', -0.2)
A_('i12', stations2_scene(C('i12', -0.2), 100, [(C('i12', -9), 'lit', 100), (T31, 'mark', 31)], cols=20, head=('fuel outlets carrying one of the five big oil brands:', C('i12', 0.2)),
                          counter=[(T31, T31 + 0.8, 0, 31, pct0)], legend='each small station stands for 1% of America’s 150,000 outlets',
                          lines=[(C('i13', 0.0), 'owned by those oil companies: about 0.5%')]))
P_('m24', 'i13', 'i14', 'Washington, D.C.', (1.03, 1.09), (0.55, 0.55), caps=[(C('i13', 0.0), C('i14', -0.3), 'almost none of them ', 'belong to it', '')])
T6 = Wd('i14', '6 cents', -0.2)
A_('i14', twosigns_scene(C('i14', -0.2), [(0, 3.10, 0)], [(0, 3.10, 0), (T6, 3.04, 0.7)], ('a big-brand station', 'no big name'), head=('the same street (an illustration)', C('i14', 0.2)),
                         lines=[(T6 + 0.4, 'about 6¢ a gallon cheaper, on average, since 2018')]))

# ================= j: who sets the number =================
P_('k08', 'j01', 'j02', None, (1.03, 1.1), (0.55, 0.5))
P_('n30', 'j02', 'j03', None, (1.03, 1.09), (0.45, 0.5), caps=[(C('j02', 0.6), C('j03', -0.3), 'the day’s ', 'wholesale price', '')])
T10 = Wd('j03', '10 cents', -0.3)
A_('j03', tanker_scene(C('j03', -0.2), C('j03', 0.0), filled=5, comps=5, bigtext=('±10¢', T10), line=(T10 + 0.4, 'the wholesale price can move this much, or more, in a single day')))
P_('n32', 'j04', 'j04a', None, (1.03, 1.09), (0.5, 0.5), caps=[(C('j04', 0.4), C('j04a', -0.3), 'priced on what ', 'the next load', ' will cost')])
A_('j04a', quote_scene(['Retailers price their fuel', 'based on replacement cost.'], 1, 'replacement cost', 'NACS', 'the convenience store industry’s association',
                       C('j04a', 0.3), S_('j04a', 1, 1.2), S_('j04a', 1, 0.6), size=88))
T5 = Wd('j06', '5 cents', -0.2)
TS_J = A_('j05', twosigns_scene(C('j05', -0.2), [(0, 3.10, 0)], [(0, 3.10, 0), (T5, 3.05, 0.6)], ('your station', 'across the street'), head=('two stations, one street (an illustration)', C('j05', 0.3)),
                                lines=[(Wd('j06', '69 percent', -0.2), '69% say they’d drive 5 minutes to save 5¢ a gallon'), (C('j07', 0.0), '5¢ on a 10 gallon fill: 50¢'),
                                       (C('j08', 0.2), 'you can’t go up until the other one does')]))
P_('n14', 'j07', 'j08', 'Laramie, Wyoming', (1.03, 1.1), (0.6, 0.5), caps=[(C('j07', 0.0), C('j08', -0.3), '5¢ on a 10 gallon fill: ', '50¢', '')])
add(C('j08', -0.25), TS_J, 0.3)
P_('n02', 'j09', 'j10', 'Reno, Nevada', (1.03, 1.09), (0.45, 0.5), caps=[(C('j09', 0.0), C('j10', -0.3), 'the margin ', 'gets crushed', '')])
P_('k07', 'j10', 'j11', 'Queens, New York', (1.03, 1.09), (0.55, 0.45))
dc = lambda v: ('+' if v > 0.5 else '') + f'{v:.0f}¢'
TU, TD = C('j12', 0.2), S_('j12', 1, 0.2)
A_('j11', twosigns_scene(C('j11', -0.2), [(0, 0, 0), (TU, 50, 0.5), (TD, 0, 0.6)], [(0, 0, 0), (TU + 0.15, 50, 0.6), (TD + 0.2, 12, 9.0)], ('what the station pays', 'what you pay'),
                         head=('rockets and feathers (an illustration)', S_('j11', 1, 0.0)), fmt=dc, words=('wholesale', 'the sign'),
                         lines=[(TU, 'up like a rocket'), (TD, 'down like a feather'), (C('j13', 0.6), 'one FTC study: prices rise more than 4× as fast as they fall')]))
P_('n60', 'j14', 'j15', 'Florida’s Turnpike', (1.03, 1.09), (0.5, 0.5))
P_('m35', 'j15', 'k01', 'Salt Lake City, Utah', (1.03, 1.1), (0.55, 0.5), caps=[(C('j15', 0.2), C('k01', -0.6), 'the best margins come when prices are ', 'falling', '')], d1=-0.6)

# ================= k: the strangest year =================
P_('n20', 'k01', 'k02', 'O’Brien, Florida', (1.03, 1.09), (0.5, 0.5))
P_('k01', 'k02', 'k03', 'Interstate 405, 2020', (1.03, 1.1), (0.5, 0.55))
P_('k02', 'k03', 'k04', 'Denver, 30 April 2020', (1.03, 1.1), (0.5, 0.6), caps=[(C('k03', 0.3), C('k04', -0.3), 'gasoline demand: down ', 'a quarter', ' in one month')])
T12, T26 = Wd('k04', '12 percent', -0.2), Wd('k04a', '26 percent', -0.2)
neg = lambda v: f'−{v:.1f}%'
A_('k04', meter_scene(C('k04', -0.15), [('gallons per store', T12, T12 + 0.9, 0, 12.4, neg), ('fuel sales in dollars', T26, T26 + 0.9, 0, 26.1, neg, True)],
                      head=('America’s convenience stores, 2020 against 2019', C('k04', 0.1)), lines=[(C('k05', 0.0), 'it should have been a disaster')]))
T35 = Wd('k07', '35', -0.2)
A_('k06', sign2_scene(C('k06', -0.2), [(C('k06', 0.6), C('k06', 0.7), 0, 0, const('22–24¢')), (T35, T35 + 0.1, 0, 0, const('35¢'))],
                      [(C('k06', 0.6), 'margin on a gallon, the 2010s'), (T35, 'margin on a gallon, 2020')],
                      lines=[(C('k08', 0.0), 'fewer gallons; more money on each one')]))
P_('m16', 'k08', 'k09', 'Ewing, Virginia', (1.03, 1.1), (0.5, 0.5), caps=[(C('k08', 0.0), C('k09', -0.3), 'fewer gallons; ', 'more money on each one', '')])
A_('k09', sign2_scene(C('k09', -0.2), [(S_('k09', 1, 0.6), S_('k09', 1, 1.5), 3.10, 5.01, lambda v: f'${v:.2f}')], [(C('k09', 0.2), 'national average, regular: 13 June 2022')]))
P_('m69', S_('k09', 2, -0.2), 'k10', 'Chicago, June 2022', (1.03, 1.1), (0.5, 0.45), caps=[(S_('k09', 2, 0.0), C('k10', -0.3), 'the highest ', 'ever recorded', '')])
P_('k06', 'k10', 'k11', 'New York, 2022', (1.03, 1.09), (0.5, 0.45), caps=[(C('k10', 0.8), C('k11', -0.3), 'and blamed ', 'the station', '')])
T53, T40b = Wd('k11', '53', -0.2), Wd('k12', '40', -0.2)
A_('k11', sign2_scene(C('k11', -0.2), [(T53, T53 + 0.1, 0, 0, const('53.5¢')), (T40b, T40b + 0.1, 0, 0, const('40¢'))],
                      [(C('k11', 0.3), 'margin on a gallon, summer 2022'), (T40b, 'margin on a gallon, 2025')],
                      lines=[(C('k13', 0.1), 'in ten years, the margin on a gallon has almost doubled')]))
P_('n03', 'k13', 'l01', 'Eugene, Oregon, June 2022', (1.03, 1.1), (0.5, 0.4), d1=-0.6, caps=[(C('k13', 0.1), C('l01', -0.7), 'in ten years, the margin on a gallon has ', 'almost doubled', '')])

# ================= l: under the ground =================
P_('n34', 'l01', 'l02', None, (1.03, 1.1), (0.5, 0.6))
P_('m42', 'l02', 'l03', 'San Francisco', (1.03, 1.09), (0.5, 0.5), caps=[(C('l02', 0.6), C('l03', -0.3), 'the part ', 'you never see', '')])
T21m = Wd('l04', '2.1', -0.2)
A_('l03', tanks_scene(C('l03', -0.2), C('l03', 0.4), leak=C('l05', 0.0),
                      fig=([(T21m, T21m + 0.9, 0, 2.1, lambda v: f'{v:.1f}M')], [(T21m + 0.2, 'underground tanks in America: the 1985 estimate'), (C('l05', 0.2), 'and a lot of them leaked')])))
P_('m41', 'l06', 'l07', None, (1.03, 1.1), (0.5, 0.45), caps=[(S_('l06', 1, 0.1), S_('l06', 2, -0.2), 'upgraded, replaced ', 'or shut', ''), (S_('l06', 2, 0.0), C('l07', -0.3), 'the deadline: ', '22 December 1998', '')])
T100k, T12m = Wd('l07', '100,000', -0.2), Wd('l08', '1.2', -0.2)
A_('l07', tanks_scene(C('l07', -0.2), C('l07', -30), lift=T12m,
                      fig=([(T100k, T100k + 0.9, 0, 100000, usd), (T12m, T12m + 1.0, 0, 1236007, fI), (C('l09', 0.3), C('l09', 1.2), 1236007, 532613, fI)],
                           [(T100k + 0.2, 'the average upgrade'), (T12m, 'tanks closed by the deadline'), (C('l09', 0.3), 'tanks in use today')])))
T585, T52 = Wd('l10', '585,000', -0.2), Wd('l10', '52,000', -0.2)
A_('l10', tanks_scene(C('l10', -0.2), C('l10', -30), leak=C('l10', 0.2),
                      fig=([(T585, T585 + 1.0, 0, 585440, fI), (T52, T52 + 0.9, 585440, 51962, fI)], [(T585 + 0.2, 'leaks confirmed by the government'), (T52, 'still waiting to be cleaned up')])))
P_('m43', 'l11', 'm01', 'Shamrock, Oklahoma', (1.03, 1.1), (0.5, 0.5), caps=[(C('l11', 0.0), C('m01', -0.6), 'your tank, ', 'your leak', '')], d1=-0.6)

# ================= m: the price of the door =================
P_('m37', 'm01', 'm02', 'Murphy, North Carolina', (1.03, 1.09), (0.5, 0.5))
A_('m02', station_scene(C('m02', -0.2), textfig=(Wd('m02', '3.85', -0.2), '$3.85M to $10M+', 'a new station, by one consultant’s estimate'),
                        tags=[(S_('m03', 0), 200, GY + 4, 200, GY + 130, 'the land', 'c'), (S_('m03', 1, 0.1), 560, GY + 4, 560, GY + 130, 'the tanks', 'c'),
                              (S_('m03', 2, 0.1), 500, GY - 450, 500, 330, 'the canopy', 'c'), (S_('m03', 3, 0.1), 880, GY + 4, 880, GY + 130, 'the pumps', 'c'),
                              (S_('m03', 4, 0.1), 1430, GY - 372, 1430, 330, 'the store', 'c')]))
P_('n19', 'm04', S_('m04', 1, -0.2), None, (1.03, 1.09), (0.5, 0.5), caps=[(C('m04', 0.1), S_('m04', 1, -0.3), 'and most of it is ', 'borrowed', '')])
T18, T15m = Wd('m04', '1,800', -0.2), S_('m04', 2, 1.0)
A_(S_('m04', 1, -0.2), till_scene(S_('m04', 1, -0.15), [('loans to gas stations since 2020', T18, T18 + 0.9, 0, 1776, fI), ('the average loan', T15m, T15m + 0.9, 0, 1500000, usd, True)],
                                  head=('government-backed small business loans (one count)', S_('m04', 1, 0.1)),
                                  lines=[(S_('m05', 1, 0.0), 'to sell a product at 40¢ a gallon'), (C('m06', 0.0), 'before the wages, and before the card')]))
P_('m36', 'm05', 'n01', 'Bethesda, Maryland', (1.03, 1.1), (0.5, 0.5), d1=-0.6, caps=[(S_('m05', 1, 0.0), C('m06', -0.3), 'to sell a product at ', '40¢ a gallon', ''), (C('m06', 0.0), C('n01', -0.7), 'before the wages, and ', 'before the card', '')])

# ================= n: who you're up against =================
P_('m60', 'n01', 'n01a', 'Beltsville, Maryland', (1.03, 1.09), (0.5, 0.5))
P_('m61', 'n01a', S_('n01a', 1, -0.2), None, (1.03, 1.09), (0.5, 0.5), caps=[(C('n01a', 0.2), S_('n01a', 1, -0.3), '7-Eleven: more than ', '12,000 stores', ', US and Canada')])
P_('k16', S_('n01a', 1, -0.2), 'n02', None, (1.03, 1.09), (0.4, 0.5), xf=0.25, caps=[(S_('n01a', 1, 0.1), C('n02', -0.3), 'Circle K: more than ', '7,300', ' in the US')])
P_('m72', 'n02', 'n03', None, (1.03, 1.1), (0.4, 0.4))
P_('m46', 'n03', 'n03a', None, (1.03, 1.09), (0.5, 0.5), caps=[(C('n03', 0.2), S_('n03', 1, -0.2), '', '747', ' gas stations'), (S_('n03', 1, 0.0), C('n03a', -0.3), 'about ', 'a tenth', ' of the whole company’s sales')])
P_('m47', 'n03a', 'n04', None, (1.03, 1.1), (0.5, 0.5), caps=[(C('n03a', 0.2), C('n04', -0.3), 'about ', '6,900', ' big-box fuel sites in America')])
A_('n04', bigbox_scene(C('n04', -0.2), C('n04', 0.0), Wd('n04', '10 times', -0.6)))
P_('m48', 'n05', 'n06', 'New Orleans, 2025', (1.03, 1.09), (0.5, 0.55), caps=[(C('n05', 0.6), C('n06', -0.3), 'reported: only ', 'a few cents', ' a gallon')])
P_('m45', 'n06', 'n07', 'Sun Prairie, Wisconsin', (1.03, 1.09), (0.5, 0.5))
A_('n07', quote_scene(['…members who use our gas stations', 'typically spend more with us', 'in the warehouse'], 1, 'spend more with us', 'Costco’s chief executive',
                      'quoted by CNN, May 2026', C('n07', 0.0), Wd('n07', 'spend more', 0.2), E_('n07', -0.6), size=80))
P_('n13', 'n08', 'n09', 'New Orleans, 2026', (1.03, 1.09), (0.55, 0.45), caps=[(C('n08', 0.3), C('n09', -0.3), 'the gallon is ', 'an advertisement', '')])
P_('m49', 'n09', S_('n09', 1, -0.3), None, (1.03, 1.09), (0.5, 0.4))
T120 = Wd('n09', '120 pumps', -0.3)
A_(S_('n09', 1, -0.3), pumps_scene(S_('n09', 1, -0.25), T120, head=('Buc-ee’s, Luling, Texas', S_('n09', 1, 0.0)),
                                 sq=(S_('n09', 2, 0.3), 75000, 2500, 'more than 75,000 sq ft inside', 'a typical store: about 2,500')))
P_('m53', 'n11', 'n12', 'Eagle Grove, Iowa', (1.03, 1.09), (0.55, 0.45), caps=[(S_('n11', 1, 0.0), C('n12', -0.3), 'nearly ', '3,000', ' stores')])
P_('k13', 'n12', 'n13', None, (1.03, 1.1), (0.5, 0.5), caps=[(C('n12', 0.3), C('n13', -0.3), '“the fifth largest ', 'pizza chain', ' in America”: Casey’s')])
T106 = Wd('n13', '10.6', -0.2)
A_('n13', tanker_scene(C('n13', -0.2), S_('n13', 2, 0.6), filled=1, comps=7, bigtext=('$10.6B', T106), line=(T106 + 0.3, 'Casey’s fuel sales, financial year 2026'),
                       labels=(S_('n13', 2, 1.0), 'gross profit: $1.5B', 'the cost of the fuel')))
A_('n14', pizza_scene(C('n14', -0.2), C('n14', 0.0), S_('n14', 1, 0.2), 0.585, ('$1.8B', 'prepared food and drinks: sales'), ('$1.04B', 'gross profit'),
                      head=('Casey’s, financial year 2026', C('n14', 0.2)), lines=[(C('n15', 0.1), 'a sixth of the sales, and two thirds as much profit')]))
P_('k15', 'n15', 'n16', 'Farragut, Tennessee', (1.03, 1.09), (0.5, 0.5), caps=[(C('n15', 0.0), C('n16', -0.3), 'a sixth of the sales, and ', 'two thirds as much profit', '')])
P_('n17', 'n16', 'o01', 'Mica, Georgia', (1.03, 1.1), (0.55, 0.55), d1=-0.6)

# ================= o: the count =================
P_('n16', 'o01', 'o02', 'Griffin, Georgia', (1.03, 1.09), (0.5, 0.5))
T152 = Wd('o02', '152,396', -0.3)
A_('o02', stations2_scene(C('o02', -0.2), 152, [(T152, 'lit', 152), (S_('o03', 1, 0.0), 'dim', 1)], cols=19, scale=0.92, head=('convenience stores in America:', C('o02', 0.2)),
                          counter=[(T152, T152 + 1.1, 0, 152396, fI), (C('o03', 0.2), C('o03', 0.9), 152396, 152255, fI), (S_('o03', 1, 0.1), S_('o03', 1, 0.9), 152255, 151975, fI)],
                          legend='each small station stands for 1,000', lines=[(T152 + 0.3, 'end of 2023'), (C('o03', 0.2), 'end of 2024'), (S_('o03', 1, 0.1), 'end of 2025')]))
T22, T63 = Wd('o04', '22 percent', -0.2), Wd('o04a', '63 percent', -0.2)
A_('o04', stations2_scene(C('o04', -0.2), 100, [(C('o04', -9), 'lit', 100), (T22, 'mark', 22), (T63, 'bright', 63)], cols=20, head=('who owns America’s convenience stores', C('o04', 0.2)),
                          legend='each small station stands for 1% of them', lines=[(T22, 'companies with 500 stores or more: 22%'), (T63, 'companies with ten stores or fewer: 63%')]))
P_('m57', 'o05', 'o06', 'Hatboro, Pennsylvania', (1.03, 1.09), (0.5, 0.5), caps=[(C('o05', 0.6), S_('o05', 1, -0.2), '', '35 buyout deals', ' closed in 2025'), (S_('o05', 1, 0.0), C('o06', -0.3), '', '25% more', ' than the year before')])
T63b, T60 = Wd('o06', '63 percent', -0.2), S_('o06', 1, 0.5)
A_('o06', sign2_scene(C('o06', -0.2), [(T63b, T63b + 0.8, 0, 63.2, pct1), (T60, T60 + 0.8, 63.2, 60.4, pct1)],
                      [(C('o06', 0.2), 'single-store owners, 2017'), (T60, 'single-store owners, 2021')], lines=[(C('o06', 0.3), 'their share of all America’s convenience stores')]))
P_('n57', 'o07', 'p01', 'rural Alabama', (1.03, 1.1), (0.5, 0.5), caps=[(S_('o07', 2, 0.0), C('p01', -0.6), 'a little rarer ', 'every year', '')], d1=-0.6)

# ================= p: running out of road =================
P_('k10', 'p01', 'p02', 'Ludlow, California', (1.03, 1.1), (0.55, 0.45))
T392 = Wd('p02', '392', -0.2)
A_('p02', meter_scene(C('p02', -0.15), [('gallons a day, 2018: the peak', T392, T392 + 1.0, 0, 392, lambda v: f'{v:.0f}M')],
                      head=('gasoline used in America', C('p02', 0.1)), lines=[(C('p03', 0.2), 'the forecast: lower in 2026, and lower again in 2027')]))
P_('m70', 'p03', 'p04', 'Bristow, Oklahoma', (1.03, 1.09), (0.5, 0.5), caps=[(C('p03', 0.2), C('p04', -0.3), 'the forecast: lower this year, and ', 'lower again', ' next year')])
T78, T64 = Wd('p04', '7.8', -0.2), Wd('p04a', '6.4', -0.2)
A_('p04', charger_scene(C('p04', -0.2), [(T78, T78 + 0.8, 0, 7.8, pct1), (T64, T64 + 0.8, 7.8, 6.4, pct1)],
                        [(T78 + 0.2, 'of new cars sold|in America, 2025'), (T64, 'of new cars sold|July to September 2026')]))
P_('m67', 'p05', 'p06', 'Inyokern, California', (1.03, 1.1), (0.5, 0.5), caps=[(C('p05', 0.0), C('p06', -0.3), 'they don’t need ', 'a gallon', '')])
T81 = Wd('p06', '81,000', -0.2)
A_('p06', charger_scene(C('p06', -0.2), [(T81, T81 + 0.9, 0, 81207, fI)], [(T81 + 0.2, 'public fast-charging ports|in America, November 2026')]))
P_('m63', 'p07', 'p08', 'Tift County, Georgia', (1.03, 1.09), (0.5, 0.5))
A_('p08', charger_scene(C('p08', -0.2), [], [(C('p08', 0.3), 'a typical session|around 30 minutes')], timer=(C('p08', 0.2), E_('p08', 0.6), 30)))
A_('p09', station_scene(C('p09', -0.2), car=(C('p09', -6), C('p09', -5)), steps=(S_('p09', 1, 0.0), E_('p09', 0.4)), store_glow=E_('p09', 0.0),
                        caps=[(C('p09', 0.2), S_('p09', 1, -0.2), 'a customer who ', 'can’t leave', ''), (S_('p09', 1, 0.0), C('p10', -0.3), '', 'thirty steps', ' from the door')]))
T636, T173 = Wd('p10', '636', -0.2), Wd('p10', '173', -0.2)
A_('p10', rack_scene(C('p10', -0.2), [(C('p10', 0.3), 100), (T173, 27.3)], head=('cigarettes sold in America', C('p10', 0.3)),
                     fig=([(T636, T636 + 0.9, 0, 636.5, lambda v: f'{v:.0f}B'), (T173, T173 + 1.0, 636.5, 173.5, lambda v: f'{v:.0f}B')], [(T636 + 0.2, 'in 1981'), (T173, 'in 2022')]),
                     lines=[(C('p11', 0.2), 'the two products that built the gas station are both in decline')]))
P_('m44', 'p11', 'p12', 'Oakhurst, Oklahoma', (1.03, 1.1), (0.5, 0.5), caps=[(C('p11', 0.2), C('p12', -0.3), 'the two products that built the gas station: ', 'both in decline', '')])
A_('p12', shelf_scene(C('p12', -0.2), [(C('p12', 0.2), 'coffee', 'coffee'), (C('p12', 0.6), 'cold', 'cold drinks'), (C('p12', 1.0), 'hot', 'hot food')], head=('what’s left', C('p12', 0.1))))

# ================= v: the verdict =================
P_('m39', 'v01', 'v02', 'Bethesda, Maryland', (1.03, 1.09), (0.5, 0.5))
A_('v02', station_scene(C('v02', -0.2), tags=[(Wd('v02', 'the ground', -0.2), 240, GY + 4, 240, GY + 130, 'the ground', 'c'), (Wd('v02', 'the tanks', -0.2), 655, GY + 4, 655, GY + 130, 'the tanks', 'c'),
                                              (Wd('v02', 'the canopy', -0.2), 500, GY - 450, 380, 330, 'the canopy', 'c')],
                        textfig=(C('v02', 0.1), 'millions', 'of dollars, before the first gallon')))
P_('m31', 'v03', 'v04', None, (1.03, 1.09), (0.5, 0.5), caps=[(C('v03', 0.0), C('v04', -0.3), 'a ten year contract for ', 'the name on the sign', '')])
P_('k19', 'v04', 'v05', 'Thomas County, Georgia', (1.03, 1.09), (0.4, 0.5), caps=[(C('v04', 0.2), C('v05', -0.3), 'a product whose price ', 'you don’t set', '')])
SV = [(a, b, c_, C('v05', -30.0), e) for (a, b, c_, d, e) in G.SEG]
A_('v05', pump_scene(C('v05', -30.0), SV, head=(G.HEAD_G, C('v05', -30.0)), margin=(Wd('v06', '40 cents', -0.2), 15 / 55, 'the station: 40¢+')))
P_('m30', S_('v06', 1, -0.2), 'v07', 'Okeechobee, Florida', (1.03, 1.09), (0.5, 0.5), caps=[(S_('v06', 1, 0.0), C('v07', -0.3), 'then the staff, the card company and the tanks ', 'take theirs', '')])
P_('m50', 'v07', 'v08', None, (1.03, 1.09), (0.5, 0.55), caps=[(C('v07', 0.6), C('v08', -0.3), 'fuel as ', 'an advertisement', '')])
P_('m32', 'v08', 'v09', 'Columbia, Maryland', (1.03, 1.09), (0.5, 0.5))
P_('m54', 'v09', 'v10', 'Oakley, Kansas', (1.03, 1.1), (0.5, 0.45), caps=[(C('v09', 0.1), C('v10', -0.3), 'restaurants, with ', 'a very expensive sign', '')])
PHOTOS.append('m59')
add(C('v10', -0.3), final_scene('m59', G.TITLE, C('v10', -0.3), E_('v11', 0.9), 1.0, 1.1, (0.5, 0.5)), 0.5)

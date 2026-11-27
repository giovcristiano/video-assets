"""The Economics of Owning a Movie Theater: chapters f to v. Imported by cin.py, which has already set up the house
library and the helpers (P_, A_, Q_, Wd, formats)."""
from house import *
from cin_draw import *
from cin_draw2 import *
import cin_draw as D
import house as Hs
import sys as _sys
G = _sys.modules['__main__'] if hasattr(_sys.modules['__main__'], 'P_') else _sys.modules['cin']
P_, A_, Q_, CP, Wd, PHOTOS, SLOT, FRAMES = G.P_, G.A_, G.Q_, G.CP, G.Wd, G.PHOTOS, G.SLOT, G.FRAMES
usd, usd2, fI, fB1, fB2, fM, pct0, pct1, cent, const = G.usd, G.usd2, G.fI, G.fB1, G.fB2, G.fM, G.pct0, G.pct1, G.cent, G.const

# ================= f: the crowd =================
P_('f01', 'f01', 'f02', caps=[CP('f01', 'f02', 'every year, ', 'fewer people', ' to sell to', 0.3)])
T157, T124, T780 = Wd('f02', '1.57', -0.2), Wd('f03', '1.24', -0.2), Wd('f04', '780', -0.2)
A_('f02', rolls_scene(C('f02', -0.2), [('2002', T157, T157 + 1.1, 1.57, fB2), ('2019', T124, T124 + 1.0, 1.24, fB2),
                                       ('last year', T780, T780 + 0.9, 0.78, lambda v: f'{v * 1000:.0f}M', True)], 1.57,
                      head=('movie tickets sold in North America', C('f02', 0.0)), lines=[(C('f02', 0.2), '2002 was the peak')]))
P_('f05', 'f05', 'f06', caps=[(C('f05', 0.1), S_('f05', 1, -0.2), 'the money held up better than ', 'the crowd', ''), (S_('f05', 1, 0.0), C('f06', -0.3), 'because ', 'the price', ' went up')])
P_('f06', 'f06', S_('f06', 1, -0.2), caps=[(Wd('f06', '11.4', -0.3), S_('f06', 1, -0.3), 'the North American box office, 2019: ', '$11.4 billion', '')])
P_('f06b', S_('f06', 1, -0.2), 'f06a', caps=[(S_('f06', 1, 0.1), C('f06a', -0.3), 'last year: about ', '$8.9 billion', '')], xf=0.25)
T916, T1140 = Wd('f06a', '9 dollars', -0.2), Wd('f06a', 'about 11', -0.1)
A_('f06a', window_scene(C('f06a', -0.15), [R('the average ticket, 2019', T916, T916 + 0.9, 0, 9.16, usd2), R('last year: about', T1140, T1140 + 0.9, 9.16, 11.40, usd2, True)],
                        head=('North America', C('f06a', 0.1)), lines=[(S_('f06a', 2, 0.0), 'our arithmetic')]))
TUP, TDN = Wd('f06b', 'up by a quarter', -0.5), Wd('f06b', 'went down', -0.3)
A_('f06b', seats_scene(C('f06b', -0.2), all_lit=C('f06b', -0.2), fade=(TDN, 87, 1.4),
                       phases=[(C('f06b', -0.1), C('f06b', 0.0), 9.16, 9.16, usd2), (TUP, TUP + 1.0, 9.16, 11.40, usd2)],
                       flines=[(C('f06b', -0.1), 'the average ticket, 2019'), (TUP, 'the price: up by a quarter')],
                       lines=[(TDN, 'the crowd: down by more than a third')], head=('North America, 2019 to last year', C('f06b', 0.0)), name='seats2'))
P_('f07', 'f07', 'f08', caps=[(C('f07', 0.1), S_('f07', 1, -0.2), 'half the audience ', 'of 2002', ''), (S_('f07', 1, 0.0), C('f08', -0.3), 'each of them ', 'paying more', '')])
P_('f08', 'f08', S_('f08', 1, -0.2), caps=[(C('f08', 0.2), S_('f08', 1, -0.3), 'and the screens are ', 'going with them', '')])
T2K = Wd('f08', 'just over 2,000', -0.2)
A_(S_('f08', 1, -0.2), fronts_scene(S_('f08', 1, -0.15), 20, [(S_('f08', 1, -3), 'lit', 20), (T2K, 'dim', 1)], cols=10, scale=1.7,
                                    head=('screens America lost, 2019 to 2022: just over', S_('f08', 1, 0.0)), counter=[(T2K, T2K + 1.0, 0, 2000, fI)],
                                    lines=[(S_('f08', 2, 0.0), 'about one in twenty')]))

# ================= g: the year with no audience =================
P_('g01', 'g01', 'g02', d0=-0.6)
TSH = S_('g02', 1, 0.5)
A_('g02', fronts_scene(C('g02', -0.2), 30, [(C('g02', -3), 'lit', 30), (TSH, 'dim', 30)], cols=10, scale=1.5, head=('AMC’s theaters in America, 17 March 2020', C('g02', 0.1)),
                       lines=[(TSH + 0.4, 'every one of them shut')], name='fronts_shut'))
P_('g03', 'g03', 'g04', caps=[CP('g03', 'g04', 'dark for about ', 'five months', '', 0.2)])
T55, T12, T46 = Wd('g04', 'almost five', -0.1), Wd('g04', '1.2 billion', -0.2), Wd('g05', '4.6', -0.2)
MQ_G = A_('g04', marquee_scene(C('g04', -0.2), [R('AMC took in, 2019: almost', T55, T55 + 1.0, 0, 5.5, fB1), R('in 2020', T12, T12 + 1.0, 5.5, 1.2, fB1),
                                                R('lost in 2020', T46, T46 + 0.9, 0, 4.6, fB1, True)], rh=140, size=100, y0=215, ly=930))
P_('g05a', 'g05a', 'g06', caps=[CP('g05a', 'g06', 'more than ', 'three and a half times', ' everything it took in that year', 0.1, -0.2)], d1=-0.15)
Q_('g06', ['…current cash burn rates', 'are not sustainable'], 1, 'not sustainable', 'AMC', 'its annual report for 2020', Wd('g06', 'not sustainable', 0.0), size=92, d=-0.15)
T917 = Wd('g07', '917', -0.2)
P_('g07', T917 - 0.5, 'g08', z=(1.02, 1.12), caps=[(T917, S_('g07', 1, -0.3), 'January 2021: it raises ', '$917 million', ''),
                                                    (S_('g07', 1, 0.0), C('g08', -0.3), 'and its ', 'chief executive', ' said this')])
Q_('g08', ['…any talk of an imminent', 'bankruptcy for AMC is', 'completely off the table'], 2, 'off the table', 'Adam Aron', 'AMC’s chief executive, 25 January 2021',
   Wd('g08', 'off the table', 0.0), size=84, t_attr=E_('g08', -0.5))
P_('g09', 'g09', S_('g09', 1, -0.2), caps=[(C('g09', 0.1), S_('g09', 1, -0.3), 'its biggest rival ', 'wasn’t so lucky', '')])
P_('g09b', S_('g09', 1, -0.2), 'g10', caps=[(S_('g09', 1, 0.2), C('g10', -0.3), '2022: the owner of Regal files for ', 'bankruptcy', '')], xf=0.25)
T45 = Wd('g10', 'four and a half', -0.2)
A_('g10', building_scene(C('g10', -0.2), [R('debt cut away: about', T45, T45 + 0.9, 0, 4.5, fB1, True)], dark=(C('g10', -3), C('g10', 0.5)),
                         head=('Regal’s owner comes out of bankruptcy, 2023', C('g10', 0.0)), name='building_regal'))
P_('g11', 'g11', 'g12', caps=[CP('g11', 'g12', 'the studios ', 'learned something', ' that year', 0.2)], d0=-0.1)
T3M, T17 = Wd('g12', 'about three months', -0.2), S_('g13', 1, -0.1)
DAYS = A_('g12', days_scene(C('g12', -0.2), t_cut=T17, fig=[(T3M, T3M + 0.9, 0, 90, fI), (T17, T17 + 0.9, 90, 17, fI)],
                            flines=[(T3M, 'days in theaters only:|before 2020, about'), (T17, 'days: the Universal and AMC|deal of July 2020')], weekends=C('g14', -0.3),
                            head=('how long a film plays only in theaters', C('g12', 0.0)),
                            lines=[(C('g15', 0.2), 'a theater used to have a film to itself for a season'),
                                   (S_('g15', 1, 0.0), 'now it has it for three weekends')]))
P_('g14', S_('g14', 1, -0.2), 'g15', caps=[(S_('g14', 1, 0.0), C('g15', -0.3), 'then the film can be ', 'rented at home', '')])
add(C('g15', -0.25), DAYS, 0.3)

# ================= h: the building =================
P_('h01', 'h01', 'h02', caps=[CP('h01', 'h02', 'through all of it, ', 'the rent is due', '', 0.3)])
T887, T1M, T2800, T87b, T3RD = Wd('h02', '887', -0.2), Wd('h02a', 'about a million', -0.1), Wd('h02a', 'About 2,800', 0.0), Wd('h02b', 'About 8,700', 0.0), Wd('h02b', 'A third', -0.1)
BLD_H = A_('h02', building_scene(C('h02', -0.2), [R('AMC’s rent, last year', T887, T887 + 1.0, 0, 887, fM, True,
                                                   more=[('a year, for each theater: about', T1M, T1M + 0.2, 0, 0, const('$1M')), ('a day, for each theater: about', T2800, T2800 + 0.9, 0, 2800, usd)]),
                                                 R('what a theater keeps in a day: about', T87b, T87b + 0.9, 0, 8700, usd)],
                                 bay=(T3RD, 'the rent: a third of it'), head=('the rent is due', C('h02', 0.0)),
                                 lines=[(S_('h02a', 2, 0.0), 'our arithmetic'), (T87b - 0.3, ''), (T3RD + 0.4, 'gone before anyone is paid')], name='building_rent'))
P_('h02a', 'h02a', T1M - 0.5, caps=[(C('h02a', 0.0), T1M - 0.6, 'spread across its ', '855', ' theaters')])
add(T1M - 0.5, BLD_H, 0.3)
P_('h02b', 'h02b', S_('h02b', 1, -0.3), caps=[(C('h02b', 0.1), S_('h02b', 1, -0.4), 'what a theater keeps from ', 'its tickets and its counter', '')])
add(S_('h02b', 1, -0.3), BLD_H, 0.3)
P_('h03', 'h03', 'h04', caps=[CP('h03', 'h04', 'AMC still carries about ', '$4 billion', ' of debt', 0.3)])
P_('h04', 'h04', 'h05', caps=[CP('h04', 'h05', 'and the equipment ', 'keeps changing', '', 0.1)])
T150, T40, T100 = Wd('h05', '150,000', -0.2), Wd('h06', 'about 40,000', -0.1), Wd('h06', 'a hundred thousand', -0.2)
A_('h05', projector_scene(C('h05', -0.2), [(T150, T150 + 1.0, 0, 150000, usd), (T40, T40 + 0.9, 150000, 40000, usd), (T100, T100 + 0.7, 40000, 100000, lambda v: usd(v) + '+')],
                          big=T100 - 0.4, head=('the price of one projector', C('h05', 0.0)),
                          lines=[(C('h05', 0.2), 'the first digital projectors: as much as'), (C('h06', 0.2), 'a new laser projector, for a standard screen: about'),
                                 (S_('h06', 1, 0.0), 'for the biggest screens')]))
P_('h07', 'h07', 'h07a', caps=[(Wd('h07', '632', -0.3), C('h07a', -0.3), 'last year, AMC lost ', '$632 million', '')])
T219, T3 = Wd('h07a', '219', -0.2), Wd('h07a', 'almost 3', -0.1)
A_('h07a', window_scene(C('h07a', -0.15), [R('AMC lost, last year', C('h07a', 0.0), C('h07a', 0.1), 632, 632, fM), R('customers', T219, T219 + 0.9, 0, 219, lambda v: f'{v:.0f}M'),
                                           R('lost on each one: almost', T3, T3 + 0.8, 0, 3, usd, True)], head=('AMC', C('h07a', 0.1)), name='window_loss'))
T138, T56, T96, T4B = Wd('h08', '138', -0.2), Wd('h08b', '5,600', -0.2), Wd('h08b', '9,600', -0.2), Wd('h08c', '4 billion', -0.2)
TWO = A_('h08', twofronts_scene(C('h08', -0.2), ('AMC', 'CINEMARK'),
                                [('lost last year', C('h08', -0.1), C('h08', 0.0), 632, 632, lambda v: f'−${v:.0f}M'), ('screens', T96, T96 + 0.8, 0, 9600, fI),
                                 ('of debt', T4B, T4B + 0.7, 0, 4, lambda v: f'${v:.0f}B')],
                                [('made last year', T138, T138 + 0.6, 0, 138, lambda v: f'+${v:.0f}M', True), ('screens', T56, T56 + 0.8, 0, 5600, fI)]))
P_('h08a', 'h08a', 'h08b', caps=[(C('h08a', 0.2), C('h08b', -0.3), 'Cinemark’s margin, on the measure it reports: ', '18.6%', '')])
add(C('h08b', -0.25), TWO, 0.3)
P_('h09', 'h09', 'i01', d1=-0.6, z=(1.02, 1.12), caps=[(C('h09', 0.0), S_('h09', 1, -0.15), 'same ', 'films', ''), (S_('h09', 1, 0.0), S_('h09', 2, -0.3), 'same ', 'popcorn', ''),
                                                  (S_('h09', 2, 0.0), C('i01', -0.7), 'a very ', 'different result', '')])

# ================= i: more than a seat =================
P_('i01', 'i01', 'i02', caps=[CP('i01', 'i02', 'theaters stopped selling ', 'just a seat', '', 0.3)])
P_('i02', 'i02', S_('i02', 1, -0.2), caps=[(C('i02', 0.1), S_('i02', 1, -0.3), 'they sell ', 'a bigger screen', '')])
T52 = Wd('i02', '5.2', -0.2)
A_(S_('i02', 1, -0.2), screens_scene(S_('i02', 1, -0.15), S_('i02', 1, 0.3), [(T52, T52 + 0.9, 0, 5.2, pct1)], flines=[(T52 + 0.2, 'of the domestic box office last year: a record')],
                                     head=('IMAX', S_('i02', 1, 0.0))))
T11M, T5TH = Wd('i03', '1.1', -0.2), S_('i03', 2, 0.2)
A_('i03', card_scene(C('i03', -0.2), [(T11M, T11M + 0.9, 0, 1.1, lambda v: f'{v:.1f}M')], 'members: more than', T5TH, 'about a fifth of AMC’s American audience',
                     head=('AMC’s A-List: a subscription', C('i03', 0.2)), lines=[(Wd('i04', 'only one thing', -0.2), 'already paid for the ticket: only one thing left to buy')]))
P_('i04a', 'i04a', S_('i04a', 1, -0.2), caps=[(C('i04a', 0.1), S_('i04a', 1, -0.3), 'then there’s ', 'everything else', '')])
T525 = Wd('i04a', '525', -0.2)
A_(S_('i04a', 1, -0.2), seats_scene(S_('i04a', 1, -0.15), rows=5, slides=[(Wd('i04a', 'The ads', 0.0), 'the ads before the film'), (Wd('i04a', 'the booking fees', -0.1), 'the booking fees'),
                                                                        (Wd('i04a', 'the rentals', -0.1), 'the rentals')],
                                    phases=[(T525, T525 + 1.0, 0, 525, fM)], flines=[(T525, 'AMC, last year')], lines=[(S_('i04a', 3, 0.0), 'about 11% of its revenue')],
                                    head=('everything else a theater sells', S_('i04a', 1, 0.0)), name='preshow'))
P_('i04b', 'i04b', 'i05', caps=[CP('i04b', 'i05', 'none of that is shared with ', 'a studio', ' either', 0.2)])
P_('i05', 'i05', 'i06', caps=[CP('i05', 'i06', 'the founder of a chain of ', 'dine-in cinemas', '', 0.3)])
Q_('i06', ['You can’t make it', 'on just the tickets.'], 1, 'just the tickets', 'Jeff Benson', 'founder of Cinergy Dine-In Cinemas, IndieWire, 8 May 2023',
   Wd('i06', 'just the tickets', 0.0), size=92, t_attr=E_('i06', -0.2))

# ================= j: one screen =================
P_('j01', 'j01', 'j02', caps=[CP('j01', 'j02', 'all of it is harder when ', 'you’re small', '', 0.3)], d0=-0.5)
P_('j02', 'j02', S_('j02', 1, -0.2), caps=[(C('j02', 0.0), S_('j02', 1, -0.3), 'most theater companies ', 'are', '')])
T130, T30 = Wd('j02', '130', -0.2), Wd('j03', '30', -0.2)
A_(S_('j02', 1, -0.2), fronts_scene(S_('j02', 1, -0.15), 196, [(S_('j02', 1, 0.2), 'lit', 196), (T130, 'mark', 130), (T30, 'solo', 30)], cols=28,
                                    head=('one trade group’s members in twelve states:', S_('j02', 1, 0.0)), counter=[(S_('j02', 1, 0.3), S_('j02', 1, 1.2), 0, 196, fI)],
                                    legend='each small theater is one company', lines=[(T130, 'fewer than ten screens: 130'), (T30, 'exactly one screen: 30')], name='fronts_small'))
P_('j04', 'j04', 'j04a', caps=[CP('j04', 'j04a', 'the same films, on ', 'the studio’s terms', '', 0.2, -0.2)], d1=-0.1)
P_('j04a', 'j04a', 'j04b', caps=[CP('j04a', 'j04b', 'no ten thousand screens to ', 'spread the cost', ' across', 0.4)], d0=-0.1)
TW4 = Wd('j04b', 'the biggest screen', -0.1)
A_('j04b', letterboard_scene(C('j04b', -0.2), [(TW4 + 0.35 * i, f'WEEK {i + 1}', 'THE BIG FILM') for i in range(4)], head=('a theater with one screen', C('j04b', 0.1)),
                             lines=[(Wd('j04b', 'nothing else', -0.2), 'nothing else to sell')]))
P_('j05', 'j05', 'j06', caps=[CP('j05', 'j06', 'one ', 'independent owner', '', 0.2)])
Q_('j06', ['After the distributor takes its cut,', 'we barely make money', 'on ticket sales.'], 1, 'barely make money', 'Allen Michaan', 'theater owner, The Hustle, 2024',
   Wd('j06', 'we barely', 0.2), size=80, t_attr=E_('j06', -0.3))

# ================= v: the verdict =================
P_('v01', 'v01', 'v02', d0=-0.4)
P_('v02', 'v02', 'v03', caps=[CP('v02', 'v03', 'a building you pay rent on, ', 'whether anyone comes or not', '', 0.2)])
TVH = Wd('v03', 'about half', -0.3)
A_('v03', ticket_scene(C('v03', -0.2), [(0, 50, 0)], t_tear=TVH, llab=(TVH + 0.3, 'the theater'), rlab=(TVH + 0.2, 'back to the people who made it'),
                       rtext=[(TVH + 0.1, 'about half')], whole=(C('v03', 0.1), None, 'a ticket to a film you don’t own'), away=TVH + 0.6))
P_('v04', 'v04', 'v05', caps=[CP('v04', 'v05', 'an audience ', 'half the size', ' it was twenty years ago', 0.2)])
A_('v05', days_scene(C('v05', -0.2), t_cut=C('v05', -4), fig=[(C('v05', -0.1), C('v05', 0.0), 17, 17, fI)], flines=[(C('v05', -0.1), 'days: as little as|three weekends')],
                     weekends=Wd('v05', 'three weekends', -0.1), head=('before the film leaves for the living room', Wd('v05', 'before', 0.0)), name='days2'))
P_('v06', 'v06', 'v07', caps=[CP('v06', 'v07', 'what’s left is ', 'the counter', '', 0.1)])
T80 = Wd('v07', '80 cents', -0.3)
A_('v07', tub_scene(C('v07', -0.2), 0.2, cost=(C('v07', -0.1), '', ''), second=(T80, '80¢', 'of every dollar|spent there stays', 'rest'), head=('the counter', C('v07', 0.0))))
P_('v08', 'v08', 'v09', caps=[CP('v08', 'v09', 'the film gets you ', 'through the door', '', 0.0)])
PHOTOS.append(SLOT.get('final', ('?final',))[0])
add(C('v09', -0.3), final_scene(PHOTOS[-1], G.TITLE, C('v09', -0.3), E_('v09', 0.9), 1.0, 1.1, (SLOT.get('final', (0, 0, 0, None)) + (None,) * 4)[3] or (0.5, 0.5), None, 0.9), 0.5)

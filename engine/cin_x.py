"""The Economics of Owning a Movie Theater: the extension, chapters k to r (between chapter j and the verdict).
Imported by cin.py, which has already set up the house library and the helpers (P_, A_, Q_, CP, Wd, SLOT, formats).
Drawings: cin_draw3.py (new) and the film's own cin_draw.py / cin_draw2.py (reused with new figures)."""
import sys as _sys
from house import *
import house as Hs
from cin_draw import *
from cin_draw2 import *
from cin_draw3 import *
import cin_draw as D
G = _sys.modules['__main__'] if hasattr(_sys.modules['__main__'], 'P_') else _sys.modules['cin']
P_, A_, Q_, CP, Wd, PHOTOS, SLOT = G.P_, G.A_, G.Q_, G.CP, G.Wd, G.PHOTOS, G.SLOT
usd, usd2, fI, fB1, fM, pct0, cent, const = G.usd, G.usd2, G.fI, G.fB1, G.fM, G.pct0, G.cent, G.const
fMm = lambda v: f'{v:.0f}M'
fM1 = lambda v: f'${v:.1f}M'

# SLOTS_X_BEGIN
SLOT.update({
    'k01': ('k01', 'Burbank, California', None, (0.4, 0.45)), 'k02': ('r06',), 'k03': ('k03', 'Burbank, California'), 'k04': ('k10', 'Denver, Colorado'),
    'k07': ('k07', 'Universal City, California'), 'k08': ('k06', 'Culver City, California', (1.16, 1.22), (0.4, 0.5)), 'k09': ('l06', 'Trinidad, Colorado'), 'k11': ('k04', 'Burbank, California'),
    'k14': ('j02', 'Roseville, Michigan'),
    'l01': ('l01', None, (1.18, 1.24), (0.5, 0.36)), 'l04': ('p07',), 'l07': ('f01', 'San Francisco'), 'l08': ('r02',), 'l09': ('k12', 'Natchez, Mississippi'),
    'l12': ('p06',), 'l13': ('r36', 'Le Mars, Iowa'), 'l14': ('p03',),
    'm01': ('j05', 'Brunswick, Missouri'), 'm05': ('m04', 'Leawood, Kansas'), 'm09': ('r07',), 'm12': ('p11',), 'm13': ('n06', 'New York City'),
    'n01': ('n03', 'New York City'), 'n04': ('n04', 'New York City'), 'n05': ('n05',), 'n08': ('n08', 'New York City'), 'n12': ('m01', 'Alexandria, Virginia'),
    'n13': ('q02',), 'n15': ('p09', 'Seminole, Florida'),
    'o01': ('o01', 'Burbank, California'), 'o04': ('o13',), 'o07': ('b08', None, (1.5, 1.56), (0.22, 0.3)), 'o09': ('k08', 'Burbank, California'), 'o09b': ('o02', 'Burbank, California'),
    'o11': ('o06', 'Los Angeles, California'), 'o13': ('j12', 'Chehalis, Washington'), 'o14': ('o04', 'Burbank, California'),
    'p01': ('p01', 'Disney Springs, Florida'), 'p04a': ('l04', 'Universal CityWalk, California', (1.22, 1.28), (0.5, 0.3)), 'p05': ('m03', 'Progress Ridge, Oregon'),
    'p09': ('p02',), 'p10': ('h08',), 'p12': ('i03', 'Alamogordo, New Mexico'),
    'q01': ('p04',), 'q07': ('r35', 'Clarion, Iowa'), 'q09': ('r27', 'Amarillo, Texas'), 'q10': ('q01',), 'q13': ('q04',),
    'r01': ('h06',), 'r02': ('h04',), 'r03': ('p10',), 'r06': ('r03',), 'r07': ('f08',), 'r09': ('r37', 'Brooklyn, Iowa'), 'r11': ('r22', 'Rubidoux, California'),
    'r13': ('r15', 'Barstow, California'), 'r14': ('r09', 'McKees Rocks, Pennsylvania'),
})
# SLOTS_X_END

# ================= k: how a film gets booked =================
P_('k01', 'k01', 'k02', d0=-0.6, caps=[CP('k01', 'k02', 'how a film ', 'gets booked', '', 0.2)])
P_('k02', 'k02', 'k03', caps=[(C('k02', 0.1), S_('k02', 2, -0.2), 'a theater doesn’t buy a film: ', 'it licenses it', ''),
                              (S_('k02', 2, 0.0), C('k03', -0.3), 'one film at a time, ', 'one theater at a time', '')])
P_('k03', 'k03', 'k04', caps=[(C('k03', 0.1), S_('k03', 1, -0.2), 'two cinemas, one town: ', 'the studio decides', ''),
                              (S_('k03', 1, 0.0), C('k04', -0.3), 'then ', 'the haggling', ' starts')])
P_('k04', 'k04', 'k05', caps=[CP('k04', 'k05', 'one chain’s annual report: ', 'the ways it’s done', '', 0.2)])
TK51 = S_('k05', 1, 0.2)
A_('k05', booking_scene(C('k05', -0.2), [(0, [30, 30, 30, 30], 1.0), (TK51, [30, 42, 54, 64], 1.0), (Wd('k06', 'The better', 0.0), [22, 32, 44, 54], 1.0)],
                        [(TK51 + 0.2, 0), (TK51 + 1.3, 1), (TK51 + 2.1, 2), (TK51 + 2.9, 3), (Wd('k06', 'the bigger', -0.2), 0)],
                        [(C('k05', 0.0), 'FIRM TERMS'), (C('k06', -0.1), 'SLIDING SCALE')],
                        head=('one film, booked into one theater', C('k05', 0.0)),
                        lines=[(C('k05', 0.2), 'agreed before the film opens'), (TK51, 'the studio’s share starts high, and comes down week by week'),
                               (Wd('k06', 'The better', 0.0), 'the better the film does nationally, the bigger the studio’s share')]))
P_('k07', 'k07', 'k08', caps=[CP('k07', 'k08', 'or a settlement, ', 'once the run is over', '', 0.2)])
P_('k08', 'k08', 'k09', caps=[(C('k08', 0.1), S_('k08', 2, -0.2), 'some studios: ', 'one percentage', ' for the whole run'),
                              (S_('k08', 2, 0.0), C('k09', -0.3), '', 'aggregate terms', '')])
P_('k09', 'k09', 'k10', caps=[CP('k09', 'k10', 'an older trick: ', 'the house nut', '', 0.2)])
A_('k10', nut_scene(C('k10', -0.2), Wd('k10', 'a fixed sum', -0.1), Wd('k10a', '90 percent', -0.2), 0.3,
                    whole=(Wd('k10a', 'on a hit', -0.1), 'one week’s ticket sales, a hit early in its run'),
                    head=('an older kind of deal', C('k10', 0.0)), lines=[(C('k10', 0.3), 'kept each week, for its running costs'), (C('k10a', 0.2), 'by one academic study of these contracts')]))
P_('k11', 'k11', 'k12', caps=[CP('k11', 'k12', 'by one trade report, still in use as late as ', 'about 2005', '', 0.4)])
TK13 = S_('k13', 2, 0.1)
A_('k12', booking_scene(C('k12', -0.2), [(0, [30, 42, 54, 64], 1.0)],
                        [(C('k12', 0.2), 0), (TK13 + 0.2, 1), (TK13 + 0.8, 2), (TK13 + 1.4, 3)],
                        [(C('k12', 0.0), 'TODAY'), (C('k13', -0.1), 'EITHER WAY')],
                        fig=[(Wd('k12', 'between 50', -0.1), '50 to 60%', 'of the box office, paid in film rental|on average, in North America')],
                        head=('one film, booked into one theater', C('k12', 0.0)),
                        lines=[(S_('k13', 1, 0.0), 'the studio takes the most in the first weeks'), (TK13, 'the theater keeps more the longer the film stays')], name='booking2'))
P_('k14', 'k14', 'l01', d1=-0.6, caps=[(C('k14', 0.1), S_('k14', 1, -0.2), 'the weeks that pay best ', 'come at the end', ''),
                                       (S_('k14', 1, 0.0), C('l01', -0.8), 'if the film ', 'is still there', '')])

# ================= l: the ads before the film =================
P_('l01', 'l01', 'l03', d0=-0.6, caps=[CP('l01', 'l02', 'the time ', 'before the film', ' starts', 0.1),
                                       (C('l02', 0.1), S_('l02', 1, -0.2), '2005: the big chains set up a company to ', 'sell it', ''),
                                       (S_('l02', 1, 0.0), C('l03', -0.3), '', 'National CineMedia', '')])
A_('l03', preshow_scene(C('l03', -0.2), C('l03', 0.3), Wd('l03', 'Each one', -0.1), Wd('l03a', 'after', -0.1), C('l03a', 0.0),
                        head=('the pre-show', C('l03', 0.0)), lines=[(Wd('l03a', 'after', 0.1), 'since 2019, some of it runs after that time')]))
P_('l04', 'l04', 'l05', caps=[(C('l04', 0.1), S_('l04', 1, -0.2), 'advertisers pay to reach ', 'the crowd', ''),
                              (S_('l04', 1, 0.0), C('l05', -0.3), 'the theaters: a fee for ', 'every person', ' and every screen')])
T212, T651, T444, T68 = Wd('l05', '21,208', -0.2), Wd('l05', '651', -0.2), Wd('l06', '444.8', -0.2), Wd('l06', '68 cents', -0.2)
A_('l05', adslot_scene(C('l05', -0.2), [(T212, T212 + 1.0, 0, 21208, fI), (T651, T651 + 0.9, 0, 651, fMm), (T444, T444 + 0.9, 0, 444.8, fM1), (T68, T68 + 0.8, 0, 68, cent)],
                       flines=[(T212, 'screens in the network'), (T651, 'people sat through its ads'), (T444, 'it took in'), (T68, 'for every person in the room (our arithmetic)')],
                       people=(T651, T651 + 1.5, 0.9), head=('National CineMedia, 2019', C('l05', 0.0))))
P_('l07', 'l07', 'l08')
P_('l08', 'l08', 'l09', caps=[CP('l08', 'l09', 'April 2023: National CineMedia’s business ', 'files for bankruptcy', '', 0.2)])
P_('l09', 'l09', 'l10', caps=[(C('l09', 0.1), S_('l09', 1, -0.2), 'its lenders took ', 'ownership', ' in place of their debt'),
                              (S_('l09', 1, 0.0), C('l10', -0.3), 'out of bankruptcy ', 'four months later', '')])
T176, T398, T243 = Wd('l11', '17,621', -0.2), Wd('l11', '398', -0.2), Wd('l11', '243.2', -0.2)
T0L = C('l10', -0.2)
A_('l10', adslot_scene(T0L, [(T0L, T0L, 21208, 21208, fI), (T176, T176 + 1.0, 21208, 17621, fI), (T398, T398 + 0.9, 651, 398, fMm), (T243, T243 + 0.9, 444.8, 243.2, fM1)],
                       flines=[(T0L, 'screens in the network, 2019'), (T176, 'screens in the network, last year'), (T398, 'people, down from 651 million'), (T243, 'it took in, last year')],
                       people=(T0L, T0L + 0.6, 0.9), empty=(T398, 398 / 651), head=('National CineMedia', C('l10', 0.0)),
                       lines=[(C('l10', 0.1), 'during the case, Regal walked away'), (S_('l10', 1, 0.0), 'its agreement ended in July 2023'), (T176 - 0.2, '')], name='adslot2'))
P_('l12', 'l12', 'l13', caps=[CP('l12', 'l13', 'about ', '61¢', ' a head (our arithmetic)', 0.1)])
P_('l13', 'l13', 'l14', caps=[(C('l13', 0.1), S_('l13', 1, -0.2), 'paid to the theaters in fees: ', '$118.5 million', ''),
                              (S_('l13', 1, 0.0), C('l14', -0.3), 'about ', '30¢', ' for each person in a seat')])
P_('l14', 'l14', 'm01', d1=-0.6, caps=[(C('l14', 0.1), S_('l14', 1, -0.2), 'the ads ', 'follow the crowd', ''),
                                       (S_('l14', 1, 0.0), C('m01', -0.8), 'fewer people: the minutes before the film are ', 'worth less', '')])

# ================= m: the subscription =================
P_('m01', 'm01', 'm02', d0=-0.6, caps=[CP('m01', 'm02', 'selling the movies ', 'by the month', '', 0.2)])
T995 = Wd('m02', '9 dollars 95', -0.2)
A_('m02', pass_scene(C('m02', -0.55), [(T995, T995 + 0.8, 0, 9.95, usd2)], 'a month', pour=(C('m03', 0.1), E_('m04', -0.6), 30),
                     full=(Wd('m04', 'the full price', -0.2), 'and the pass paid the theater full price for every one'),
                     head=('MoviePass, from 15 August 2017', C('m02', 0.0))), d=-0.6)
P_('m05', 'm05', 'm06', caps=[(C('m05', 0.1), C('m06', -0.3), 'AMC saw ', 'the problem', ' straight away')])
Q_('m06', ['MoviePass will be losing money', 'on every subscriber seeing two', 'movies or more in a month'], 0, 'losing money', 'AMC',
   'its statement on MoviePass, 2017, as reported by NBC News', Wd('m06', 'losing money', 0.0), size=84, t_attr=C('m06', 1.6))
T3M, T5P = Wd('m07', 'more than 3', -0.2), Wd('m08', 'more than 5', -0.2)
A_('m07', pass_scene(C('m07', -0.2), [(T3M, T3M + 0.9, 0, 3, lambda v: f'{v:.0f}M')], 'paying subscribers',
                     share=(T5P, 'more than 5%|of all the box office in America, it said'),
                     head=('MoviePass, June 2018, by its own count', C('m07', 0.0)), lines=[(T3M + 0.3, 'more than 3 million, it said')], name='pass2'))
P_('m09', 'm09', 'm10', caps=[(C('m09', 0.1), S_('m09', 1, -0.2), 'the losses ', 'came with them', ''),
                              (S_('m09', 1, 0.0), C('m10', -0.3), 'its parent company lost ', '$256.4 million', ' in nine months of 2018')])
T1995 = Wd('m10', '19 dollars 95', -0.2)
A_('m10', card_scene(C('m10', -0.15), [(T1995, T1995 + 0.8, 0, 19.95, usd2)], 'a month', head=('AMC’s own plan, June 2018: A-List', C('m10', 0.1)),
                     lines=[(Wd('m10', 'for up to three', -0.1), 'up to three films a week'), (C('m11', 0.1), 'twice the price'),
                            (S_('m11', 1, 0.0), 'but AMC owned the screens'), (S_('m11', 2, 0.0), 'and the counter')]))
P_('m12', 'm12', 'm13', caps=[(C('m12', 0.1), S_('m12', 1, -0.2), 'September 2019: MoviePass ', 'shuts down', ''),
                              (S_('m12', 1, 0.0), C('m13', -0.3), 'January 2020: its parent files to be ', 'liquidated', '')])
P_('m13', 'm13', 'm14', caps=[CP('m13', 'm14', 'an analyst at ', 'Wedbush Securities', '', 0.2)])
Q_('m14', ['They were selling', 'dollars for nickels.'], 1, 'dollars for nickels', 'Michael Pachter', 'analyst, Wedbush Securities, to NBC News, 29 January 2020',
   Wd('m14', 'dollars', -0.1), size=96, t_attr=C('m14', 1.0))
A_('m15', pass_scene(C('m15', -0.2), [(C('m15', -0.2), C('m15', -0.2), 9.95, 9.95, usd2)], 'a month', pour=(C('m15', 0.4), E_('m15', -0.3), 30),
                     full=(C('m16', 0.1), 'it just couldn’t be the one paying for the tickets'),
                     head=('paying by the month', C('m15', 0.0)), lines=[(C('m15', 0.3), 'people went more often')], name='pass3', count_label=('films seen',)))

# ================= n: the meme stock =================
P_('n01', 'n01', 'n02', d0=-0.6, caps=[CP('n01', 'n02', 'in 2021, ', 'something stranger', ' happened', 0.2)])
T191, T7262 = Wd('n02', '1 dollar 91', -0.2), Wd('n03', '72 dollars 62', -0.2)
A_('n02', marquee_scene(C('n02', -0.2), [R('a share, 5 January 2021: as low as', T191, T191 + 0.8, 0, 1.91, usd2),
                                         R('2 June 2021: as high as', T7262, T7262 + 1.0, 1.91, 72.62, usd2, True)],
                        head=('AMC’s shares', C('n02', 0.0)), lsize=34, name='marquee_shares'))
P_('n04', 'n04', 'n05', caps=[(C('n04', 0.1), S_('n04', 1, -0.2), 'small investors, egged on by ', 'online forums', ''),
                              (S_('n04', 1, 0.0), C('n05', -0.3), 'that day, AMC was worth roughly ', '$28 billion', '')])
P_('n05', 'n05', 'n06', caps=[(C('n05', 0.1), S_('n05', 1, -0.2), 'what a company with ', 'a debt problem', ' does'),
                              (S_('n05', 1, 0.0), C('n06', -0.3), 'it ', 'sold more shares', '')])
T125, T1155, T5874 = Wd('n06', 'about one and a quarter', -0.1), Wd('n07', '11.55', -0.2), Wd('n07', '587.4', -0.2)
A_('n06', certs_scene(C('n06', -0.2), grow=(520, C('n06', 0.3), E_('n07', -0.6), 14),
                      rows=[R('raised from new shares,|April to June 2021: about', T125, T125 + 0.9, 0, 1.25, lambda v: f'${v:.2f}B', True),
                            R('one batch:|shares', T1155, T1155 + 0.8, 0, 11.55, lambda v: f'{v:.2f}M', more=[('one batch:|it brought in', T5874, T5874 + 0.9, 0, 587.4, fM1)])],
                      head=('AMC sells new shares', C('n06', 0.0))))
P_('n08', 'n08', 'n09', caps=[CP('n08', 'n09', 'the paperwork for that sale ', 'told buyers this', '', 0.2)])
Q_('n09', ['…we caution you against investing', 'in our Class A common stock, unless', 'you are prepared to incur the risk', 'of losing all or a substantial', 'portion of your investment'],
   0, 'caution you', 'AMC', 'its prospectus supplement, 3 June 2021', Wd('n09', 'caution', 0.0), size=72, t_attr=C('n09', 1.6))
T173, T513 = Wd('n11', 'about 173', -0.1), Wd('n11', 'about 513', -0.1)
A_('n11', certs_scene(C('n11', -0.2), stacks=[(560, 'end of 2020', T173, T173 + 0.9, 173, fMm, 8, False), (1360, 'September 2021', T513, T513 + 1.2, 513, fMm, 24, True)],
                      head=('AMC’s shares', C('n11', 0.0)), lines=[(S_('n11', 2, 0.0), 'almost three times as many (our arithmetic)')], name='certs2'))
P_('n12', 'n12', 'n13', caps=[CP('n12', 'n13', 'the end of June 2021: ', '$1.81 billion', ' in cash', 0.2)])
P_('n13', 'n13', 'n14', caps=[(C('n13', 0.1), S_('n13', 1, -0.2), 'perks for ', 'its new owners', ''),
                              (S_('n13', 1, 0.0), C('n14', -0.3), 'special screenings, ', 'free popcorn', '')])
T57, T4B = Wd('n14', 'about 5.7', -0.1), Wd('n14', 'still about 4', 0.0)
A_('n14', building_scene(C('n14', -0.2), [R('AMC owed, end of 2020: about', T57, T57 + 0.9, 0, 5.7, fB1, True,
                                            more=[('last year: still about', T4B, T4B + 0.8, 5.7, 4.0, lambda v: f'${v:.0f}B')])],
                         head=('the cash bought time', C('n14', 0.0)), name='building_debt'))
P_('n15', 'n15', 'o01', d1=-0.6, caps=[(C('n15', 0.1), S_('n15', 1, -0.2), 'the fans could save ', 'the company', ''),
                                       (S_('n15', 1, 0.0), C('o01', -0.8), 'they couldn’t ', 'fill the seats', '')])

# ================= o: the studios test the theaters =================
P_('o01', 'o01', 'o02', d0=-0.6, caps=[CP('o01', 'o02', 'the theaters’ ', 'worst fear', '', 0.2)])
THBO = Wd('o02', 'and on HBO Max', 0.0)
A_('o02', tv_scene(C('o02', -0.2), 45, tv=(THBO, S_('o03', 1, 0.0)),
                   brackets=[(C('o03', 0.0), 1, 30, 'a month of streaming', False), (S_('o03', 1, 0.1), 31, 45, 'then only in theaters', True)],
                   head=('Warner Bros., its films for 2021, as announced on 3 December 2020', C('o02', 0.0)),
                   lines=[(THBO, 'in American theaters and on HBO Max, the same day')]))
P_('o04', 'o04', 'o05', caps=[(C('o04', 0.1), S_('o04', 1, -0.2), 'July 2021: Disney releases ', 'Black Widow', ' in theaters'),
                              (S_('o04', 1, 0.0), C('o05', -0.3), 'and at home, the same day: ', 'a $30 rental', '')])
T80, T60, T67 = Wd('o05', '80 million', -0.2), Wd('o05', '60 million', -0.2), Wd('o06', '67 percent', -0.2)
A_('o05', tv_scene(C('o05', -0.2), 45, tv=(C('o05', -0.2), None),
                   left=([(T80, T80 + 0.9, 0, 80, fM), (T67, T67 + 0.7, 0, 67, lambda v: f'−{v:.0f}%')], [(T80, 'opening weekend, North America'), (T67, 'ticket sales, the next weekend')]),
                   right=([(T60, T60 + 0.9, 0, 60, fM)], [(T60, 'at home, Disney said')]),
                   head=('Black Widow, July 2021', C('o05', 0.0)), name='tvwindow2'))
P_('o07', 'o07', 'o08', caps=[CP('o07', 'o08', 'the theater owners’ trade group asked ', 'the obvious question', '', 0.2)])
Q_('o08', ['Why did such a well-made,', 'well-received, highly anticipated', 'movie underperform?'], 2, 'underperform', 'National Association of Theatre Owners',
   'the theater owners’ trade group, to CNBC, 19 July 2021', Wd('o08', 'underperform', -0.1), size=88, t_attr=C('o08', 1.4))
T45 = Wd('o10', '45 days', -0.3)
TD3 = T45 - 2.4
P_('o09', 'o09', S_('o09', 2, -0.2), caps=[(C('o09', 0.1), S_('o09', 1, -0.2), 'its star ', 'sued Disney', ''), (S_('o09', 1, 0.0), S_('o09', 2, -0.3), 'her pay was tied to ', 'the box office', '')])
P_('o09b', S_('o09', 2, -0.2), TD3, caps=[(S_('o09', 2, 0.0), C('o10', -0.3), 'settled that September: ', 'terms not disclosed', ''),
                                          (C('o10', 0.1), TD3 - 0.2, 'it was reported: Warner’s 2022 films, ', 'in theaters alone', '')], xf=0.25)
A_(TD3, days_scene(TD3 + 0.05, t_cut=T45, keep=45, fig=[(T45, T45 + 0.7, 0, 45, fI)], flines=[(T45, 'days in theaters only:|Warner’s 2022 films, as reported')],
                     head=('Warner and the theaters, 2021', C('o10', 0.0)), name='days3'))
P_('o11', 'o11', 'o12', caps=[(C('o11', 0.1), S_('o11', 1, -0.2), '2023: Hollywood ', 'stopped working', ''),
                              (S_('o11', 1, 0.0), C('o12', -0.3), 'the writers struck for ', '148 days', ', the actors for 118')])
T910, T593, T670 = Wd('o12', '910', -0.2), Wd('o12', '593', -0.2), Wd('o12', '670', -0.2)
A_('o12', cans_scene(C('o12', -0.2), [('2019', T910, T910 + 1.2, 910, False), ('2023', T593, T593 + 1.0, 593, False), ('last year', T670, T670 + 1.0, 670, True)],
                     head=('films that played in North American theaters, by Box Office Mojo’s count', C('o12', 0.0))))
P_('o13', 'o13', 'o14', caps=[(Wd('o13', 'an average', -0.3), S_('o13', 1, -0.2), 'the top 100 films last year: ', '37 days', ' in theaters, on average'),
                              (S_('o13', 1, 0.0), C('o14', -0.3), 'the theater owners’ ', 'own figure', '')])
P_('o14', 'o14', 'p01', d1=-0.6, caps=[(C('o14', 0.0), S_('o14', 1, -0.2), '', 'fewer films', ''), (S_('o14', 1, 0.0), C('p01', -0.8), 'and ', 'less time', ' with each one')])

# ================= p: the room itself =================
P_('p01', 'p01', 'p02', d0=-0.6, caps=[CP('p01', 'p02', 'the theaters ', 'rebuilt the room', '', 0.2)])
A_('p02', recliner_scene(C('p02', -0.2), S_('p02', 1, -0.3),
                         figs=[(Wd('p03', 'up to two-thirds', -0.2), 'up to two thirds of the seats', 'what a refit typically cost an auditorium, AMC said in 2016'),
                               (Wd('p04', 'almost half', -0.2), 'almost half', 'more people came to those theaters in the first year, it said')],
                         head=('one auditorium, refitted', C('p02', 0.0))))
P_('p04a', 'p04a', 'p05', caps=[CP('p04a', 'p05', 'then prices at those theaters rose ', 'well over', ' the rest, by its own account', 0.2)])
P_('p05', 'p05', 'p06', caps=[(C('p05', 0.1), S_('p05', 1, -0.2), 'more than half of AMC’s American screens: ', 'recliners', ''),
                              (S_('p05', 1, 0.0), C('p06', -0.3), '', '3,658', ' of them')])
T185, T56, T174 = Wd('p07', '185', -0.2), Wd('p07', '56 percent', -0.2), Wd('p08', '174', -0.2)
A_('p06', screens_scene(C('p06', -0.2), C('p06', 0.3), [(T185, T185 + 0.8, 0, 185, fI), (T56, T56 + 0.7, 0, 56, pct0), (T174, T174 + 0.8, 0, 174, fI)],
                        flines=[(T185, 'AMC theaters with IMAX'), (T56, 'of the IMAX market in the country'), (T174, 'Dolby Cinema screens, on top')],
                        head=('AMC: the largest IMAX operator in the country', C('p07', 0.0)), big='the bigger screen'))
P_('p09', 'p09', 'p10', caps=[(C('p09', 0.1), S_('p09', 1, -0.2), 'those tickets ', 'usually cost more', ''),
                              (S_('p09', 1, 0.0), C('p10', -0.3), 'and theaters don’t always ', 'buy the equipment', '')])
P_('p10', 'p10', 'p11', caps=[(C('p10', 0.1), S_('p10', 1, -0.2), 'IMAX puts the system in on ', 'a long lease', ''),
                              (S_('p10', 1, 0.0), C('p11', -0.3), 'instead of a price up front: ', 'a percentage', ' of the box office')])
T128, T40 = Wd('p11', '1.28', -0.2), Wd('p11a', '40 percent', -0.2)
A_('p11', screens_scene(C('p11', -0.2), C('p11', -0.1), [(T128, T128 + 0.9, 0, 1.28, lambda v: f'${v:.2f}B'), (T40, T40 + 0.7, 0, 40, lambda v: f'+{v:.0f}%')],
                        flines=[(T128, 'IMAX screens worldwide, last year: a record'), (T40, 'on the year before')],
                        lines=[(S_('p11a', 1, 0.0), 'and past its old record, from 2019')], head=('IMAX', C('p11', 0.0))))
P_('p12', 'p12', 'p13', caps=[(C('p12', 0.1), S_('p12', 1, -0.2), '', '1,864', ' IMAX screens, in 91 countries'),
                              (S_('p12', 1, 0.0), C('p13', -0.3), 'only ', '464', ' in the United States and Canada')])
A_('p13', recliner_scene(C('p13', -0.2), C('p13', -0.2), tags=S_('p14', 1, 0.0), start_new=True,
                         head=('the idea', C('p13', 0.0)),
                         lines=[(S_('p13', 1, 0.0), 'if fewer people come, make each visit worth more'), (C('p14', 0.0), 'fewer seats'),
                                (S_('p14', 1, 0.0), 'a higher price for each one'), (S_('p14', 2, 0.0), 'and a share of the ticket, for whoever owns the screen')], name='recliners2'))

# ================= q: the people who work there =================
P_('q01', 'q01', 'q02', d0=-0.6, caps=[CP('q01', 'q02', 'the people who ', 'work there', '', 0.2)])
T333, T303 = Wd('q02', '33,311', -0.2), Wd('q02', '30,380', -0.2)
A_('q02', rota_scene(C('q02', -0.2), [R('people AMC employed,|end of last year', T333, T333 + 1.0, 0, 33311, fI), R('of them|part-time', T303, T303 + 1.0, 0, 30380, fI, True)],
                     T303, C('q02a', 0.0), head=('AMC', C('q02', 0.0)), lines=[(C('q02a', 0.0), 'full-time: fewer than one in ten (our arithmetic)')]))
T237, T39 = Wd('q03', '23,777', -0.2), Wd('q04', 'about 39', -0.1)
A_('q03', building_scene(C('q03', -0.2), [R('worked in America', T237, T237 + 0.9, 0, 23777, fI, True, more=[('people for each theater: about', T39, T39 + 0.8, 0, 39, fI)])],
                         head=('AMC', C('q03', 0.0)), lines=[(T39 + 0.6, '33,311 people across 855 theaters, head office included (our arithmetic)')], name='building_staff'))
Q_('q06', ['A significant portion of our theatre level', 'employees are part-time workers who are', 'paid at or near the applicable minimum', 'wage in the theatre’s jurisdiction.'],
   1, 'part-time workers', 'AMC', 'its annual report for 2025', Wd('q06', 'part-time', 0.0), size=72, t_attr=C('q06', 1.6))
P_('q07', 'q07', 'q08', caps=[(C('q07', 0.1), S_('q07', 1, -0.2), 'the minimum wage goes up: ', 'so does the wage bill', ''),
                              (S_('q07', 1, 0.0), C('q08', -0.3), 'the same report ', 'says so', '')])
A_('q08', paystub_scene(C('q08', -0.2), [(C('q08', 0.3), 'employee', 'AMC’s median worker'), (Wd('q08', 'part-time', -0.1), 'job', 'part-time theater crew'),
                                        (Wd('q08', 'Last year', 0.0), 'period', 'the whole of last year'),
                                        (Wd('q08', '12,756', -0.2), 'total pay', (12756, usd, 1.0), True)],
                        head=('AMC, last year', C('q08', 0.0)), lines=[(S_('q08', 2, 0.0), 'for the whole year')]))
P_('q09', 'q09', 'q10', caps=[CP('q09', 'q10', 'about ', '58,000', ' ushers, lobby attendants and ticket takers in film and video', 0.2)])
P_('q10', 'q10', 'q11', caps=[(C('q10', 0.1), S_('q10', 1, -0.2), '2023, in film and video: ', '$13.71', ' an hour'),
                              (S_('q10', 1, 0.0), C('q11', -0.3), 'the same job across all industries: ', '$14.67', '')])
T411, T321, T213 = Wd('q11', '411.1', -0.2), Wd('q11', '321.8', -0.2), Wd('q12', '2 dollars', -0.2)
A_('q11', building_scene(C('q11', -0.2), [R('wages, last year', T411, T411 + 0.9, 0, 411.1, fM1), R('rent, last year', T321, T321 + 0.9, 0, 321.8, fM1),
                                          R('wages, for each customer: about', T213, T213 + 0.9, 0, 2.13, usd2, True)],
                         head=('Cinemark', C('q11', 0.0)), lines=[(S_('q12', 1, 0.0), 'our arithmetic')], name='building_wages'))
P_('q13', 'q13', 'r01', d1=-0.6, caps=[CP('q13', 'r01', 'the shifts are staffed ', 'whether the room is full or not', '', 0.1, -0.8)])

# ================= r: the small ones =================
P_('r01', 'r01', 'r02', d0=-0.6, caps=[CP('r01', 'r02', 'for the smallest theaters, ', 'one change', ' nearly finished them', 0.2)])
P_('r02', 'r02', 'r03', caps=[CP('r02', 'r03', 'the early 2010s: from film ', 'to digital', '', 0.2)])
P_('r03', 'r03', 'r04', caps=[(C('r03', 0.1), S_('r03', 1, -0.2), 'digital copies: ', 'far cheaper', ' to send'),
                              (S_('r03', 1, 0.0), C('r04', -0.3), 'a digital projector: ', '$65,000 to $150,000', ' a screen')])
T70 = Wd('r05', 'about 70', -0.2)
A_('r04', vpf_scene(C('r04', -0.2), C('r04', 0.1), C('r04', 1.3), (S_('r04', 1, 0.2), T70 - 1.0, 8), 70,
                    head=('a virtual print fee', S_('r04', 1, 0.0)),
                    lines=[(C('r05', 0.1), 'the studios’ savings on prints, shared with the theaters that converted'), (S_('r05', 1, 0.0), 'by one report')]))
TCONV = Wd('r06', 'to convert', -0.2)
P_('r06', 'r06', 'r07', shade=0.9, caps=[(C('r06', 0.1), TCONV, 'March 2010: AMC, Cinemark and Regal arrange ', '$660 million', ''),
                              (TCONV + 0.2, C('r07', -0.3), 'to convert nearly ', '14,000 screens', '')])
P_('r07', 'r07', 'r08', caps=[(C('r07', 0.1), S_('r07', 1, -0.2), 'the small theaters had to ', 'find the rest', ''),
                              (S_('r07', 1, 0.0), C('r08', -0.3), 'banks were often ', 'unwilling to lend', '')])
T1020 = Wd('r08', '10 to 20', -0.1)
A_('r08', fronts_scene(C('r08', -0.2), 30, [(C('r08', -3), 'lit', 30), (T1020, 'dim', 6)], cols=10, scale=1.5, head=('the theaters, 2012', C('r08', 0.0)),
                       lines=[(T1020 + 0.2, 'by one estimate, 10 to 20% might not convert at all'), (S_('r08', 1, 0.0), 'and could close')], name='fronts_dark'))
P_('r09', 'r09', 'r10', caps=[CP('r09', 'r10', 'the theater owners’ trade group ', 'put it plainly', '', 0.1)])
Q_('r10', ['This is existential', 'at this point.'], 0, 'existential', 'Patrick Corcoran', 'National Association of Theatre Owners, to TheWrap, 16 August 2012',
   Wd('r10', 'existential', -0.1), size=100, t_attr=C('r10', 1.0))
P_('r11', 'r11', 'r12', caps=[CP('r11', 'r12', 'the drive-ins tell ', 'the long version', '', 0.1)])
T4063, T283 = Wd('r12', '4,063', -0.2), Wd('r12', 'about 283', -0.1)
A_('r12', drivein_scene(C('r12', -0.2), [(T4063, T4063 + 1.0, 0, 4063, fI), (T283, T283 + 1.3, 4063, 283, fI)],
                        flines=[(T4063, 'drive-ins in America, 1958, by their trade group’s estimate'), (T283, 'in 2024: about')], head=('the drive-in', C('r12', 0.0))))
QT = E_('r13', 4.5)      # the marks for r14 and r15 are off (words lost in the transcript): the quotation starts about 4.5 s after r13 ends
P_('r13', 'r13', 'r14', caps=[(C('r13', 0.2), C('r14', -0.3), 'late March to mid-August 2020: drive-ins took ', '85%', ' of the American box office')])
P_('r14', 'r14', QT, d1=-0.2, caps=[(C('r14', 0.1), S_('r14', 1, -0.1), 'it ', 'didn’t last', ''), (S_('r14', 1, 0.0), QT - 0.3, 'the head of ', 'the drive-in owners’ association', '')])
Q_(QT, ['For the most part, we’re', 'independently owned.', 'For many, it’s a second job.'], 2, 'a second job', 'John Vincent',
   'president of the United Drive-In Theatre Owners Association, to CNN, 23 August 2025', QT + 3.6, size=88, t_attr=QT + 1.2)
A_('r16', twofronts_scene(C('r16', -0.25), ('BIG CHAIN', 'SINGLE SCREEN'), [], [], lines=[(C('r16', 0.3), 'they’re all running the same sums')]))

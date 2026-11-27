"""The Economics of Owning a Casino: the extension, chapters l to r (between chapter k and the verdict), 27 Nov 2026.
Imported by cas.py after cas_b.py; it has set up the house library and the helpers (P_, A_, Wd, MAP, SFX).
Drawings: cas_draw3.py (new) and the film's own cas_draw.py / cas_draw2.py (reused with new figures)."""
import sys as _sys
from house import *
import house as Hs
from cas_draw import *
from cas_draw2 import *
from cas_draw3 import *
G = _sys.modules['__main__'] if hasattr(_sys.modules['__main__'], 'P_') else _sys.modules['cas']
P_, A_, Wd, PHOTOS, SFX = G.P_, G.A_, G.Wd, G.PHOTOS, G.SFX
roll, land, lift, soft_ = G.roll, G.land, G.lift, G.soft
usd, fB1, fB2, fM, fI, pct0, pct1, pct2 = G.usd, G.fB1, G.fB2, G.fM, G.fI, G.pct0, G.pct1, G.pct2
LV = ', Las Vegas'
fMm = lambda v: f'${v:.0f}M'


def paper_cue(t):
    SFX.append(('paper', t, None))


def mark_cue(t):
    SFX.append(('marker', t, None))


# slot in the scene list -> (photograph, place label from cas/ph/notes2.tsv or notes.tsv, focus or None)
# MAP_X_BEGIN
G.MAP.update({
 'l01': ('l01', None, None),
 'l03': ('c09', 'Main Street Station, Las Vegas', None),
 'l06': ('l03', 'Reno-Tahoe International Airport', None),
 'l09': ('l04', 'International Game Technology, Reno', None),
 'l11': ('b13', 'Bellagio, Las Vegas', None),
 'l15': ('l05', 'International Game Technology, Las Vegas', None),
 'l16': ('l06', 'International Game Technology, Reno', None),
 'm01': ('m01', None, None),
 'm02': ('m02', None, None),
 'm05': ('m05', 'Ocean Resort Casino, Atlantic City', None),
 'm07': ('m04', None, None),
 'm08': ('r05', 'MGM Grand, Las Vegas', None),
 'm11a': ('p12', 'Macau', None),
 'm12': ('n01', 'Fontainebleau Las Vegas', None),
 'm14a': ('m03', None, None),
 'm15': ('j06', 'Las Vegas', None),
 'm16': ('h07', 'Mohegan Poconos casino, Plains Township, Pennsylvania', None),
 'n01': ('n02', 'Trump International Hotel, Las Vegas', None),
 'n03': ('j04', 'Fontainebleau Las Vegas', None),
 'n04': ('h06', 'Live! Casino Pittsburgh, Hempfield Township, Pennsylvania', None),
 'n06': ('e04', None, None),
 'n07': ('i04', 'Las Vegas Convention Center', None),
 'n09': ('d13', 'The Venetian, Las Vegas', None),
 'n10b': ('o15', 'Tropicana Las Vegas', None),
 'n14': ('n05', 'Las Vegas', None),
 'n16': ('j10', 'Pechanga Resort and Casino, Temecula, California', None),
 'n17': ('h03', 'Parx Casino, Bensalem Township, Pennsylvania', None),
 'o01': ('a03', 'Las Vegas Strip', None),
 'o02': ('o02', 'Sphere, Las Vegas', None),
 'o06': ('o05', 'Sphere, Las Vegas', None),
 'o07': ('o08', 'Allegiant Stadium, Las Vegas', None),
 'o07b': ('o10', 'Allegiant Stadium, Las Vegas', None),
 'o10': ('o12', 'Tropicana Las Vegas', None),
 'o12': ('o16', 'Neon Museum, Las Vegas', None),
 'o13': ('o04', 'Sphere, Las Vegas', None),
 'p01': ('p01', 'Cotai Strip, Macau', None),
 'p02a': ('p07', 'Grand Lisboa, Macau', None),
 'p04': ('p08', 'Galaxy Macau', None),
 'p05': ('p16', 'Grand Lisboa and Casino Lisboa, Macau', None),
 'p08': ('p10', 'Wynn Palace, Cotai, Macau', None),
 'p12': ('p15', 'The Venetian and Palazzo, Las Vegas', None),
 'p12b': ('p04', 'The Venetian Macao', None),
 'p14': ('p03', 'The Venetian Macao', None),
 'q01': ('q12', 'Atlantic City', None),
 'q02': ('q09', 'Trump Plaza, Atlantic City', None),
 'q05': ('q10', 'Former Trump Plaza site, Atlantic City', None),
 'q06': ('q07', 'Revel, Atlantic City', None),
 'q07': ('q03', 'Trump Taj Mahal, Atlantic City', None),
 'q08': ('q04', 'Trump Taj Mahal, Atlantic City', None),
 'q11': ('q08', 'Ocean Resort (former Revel), Atlantic City', None),
 'q12': ('q14', 'The Mirage, Las Vegas', None),
 'q13': ('q16', 'The Mirage, Las Vegas', None),
 'q14': ('q15', 'The Mirage, Las Vegas', None),
 'q15': ('q13', 'The Mirage, Las Vegas', None),
 'r01': ('r04', 'Cosmopolitan, Las Vegas', None),
 'r02': ('h02', 'Nevada State Capitol, Carson City', None),
 'r05': ('h05', 'Hollywood Casino', None),
 'r06': ('o13', 'Tropicana Las Vegas', None),
 'r08': ('r06', 'Wynn Las Vegas', None),
 'r09': ('r07', 'Wynn Las Vegas', None),
 'r12': ('g01', 'Conrad, Resorts World Las Vegas', None),
})
# MAP_X_END

# ================= l: the machine =================
P_('l01', 'l01', 'l02')
SHEET_LINES = [(Wd('l02', 'par sheet', -0.3), 'the par sheet: the maker’s maths for the game')]
A_('l02', backslot_scene(C('l02', -0.2), [], ox=290, head=('inside one slot machine, from the back', C('l02', 0.0)), lines=SHEET_LINES))
lift(C('l02', 0.0), Wd('l02', 'par sheet', -0.3), n0=64)
P_('l03', 'l03', 'l04', caps=[(C('l03', 0.1), C('l04', -0.4), 'it sets how much the machine ', 'pays back', ', over millions of spins')])
T75 = Wd('l04', '75 percent', -0.3)
A_('l04', backslot_scene(C('l04', -0.2), [(T75, 'by law, at least', '75%', True)], big=[(T75, '75%', 'the least a machine in Nevada|must be built to pay back')],
                         head=('inside one slot machine, from the back', C('l04', -1.0)), lines=[(C('l04', 0.1), 'Nevada sets a floor')]), new=False)
land(T75); mark_cue(T75 + 0.2)
T713, T93 = Wd('l05', '7.13', -0.3), Wd('l05', 'almost 93', -0.2)
A_('l05', slot_scene(C('l05', -0.2), [('the machines kept', T713, T713 + 0.9, 0, 7.13, pct2, True), ('so they paid back almost', T93, T93 + 0.9, 0, 93, pct0)],
                     head=('every slot machine in Nevada, 2025', C('l05', 0.0)), lines=[(S_('l05', 3, 0.0), 'our arithmetic')], name='slot'))
roll(T713, T713 + 0.9); roll(T93, T93 + 0.9)
P_('l06', 'l06', 'l07', caps=[(C('l06', 0.1), C('l07', -0.4), 'and the casino can ', 'change the setting', '')])
A_('l07', quote_scene(['Changes to a slot machine’s', 'hold percentage do not', 'require GCB approval.'], 2, 'require GCB approval', 'Michael Lawton',
                      'Nevada Gaming Control Board', C('l07', -0.1), Wd('l07', 'require', 0.0), C('l07', 1.4), size=84,
                      role2='quoted by Las Vegas Advisor, 7 May 2021'), kind='quote')
paper_cue(C('l07', -0.1)); mark_cue(Wd('l07', 'require', 0.0))
TCHIP, TNET = Wd('l08', 'swapping', -0.3), S_('l08', 1, 0.0)
A_('l08', backslot_scene(C('l08', -0.2), [], chip=TCHIP, ox=200, net=(TNET, 'the casino’s server|changed remotely'),
                         head=('inside one slot machine, from the back', C('l08', -1.0)),
                         lines=[(C('l08', 0.1), 'on older machines: swap a chip inside'), (TNET + 0.1, 'on networked ones: it can be done remotely')]), new=False)
lift(TCHIP, TCHIP + 0.7, n0=64); soft_(TNET, 69)
P_('l09', 'l09', 'l10', caps=[(C('l09', 0.1), C('l10', -0.4), 'often the casino doesn’t ', 'own the machine', ' either')])
TLEASE = S_('l10', 1, 0.0)
A_('l10', leasepair_scene(C('l10', -0.2), TLEASE, head=('two machines on one casino floor', C('l10', 0.0)),
                          lines=[(C('l10', 0.1), 'the makers sell machines'), (Wd('l10', 'daily fee', -0.3), 'or lease them: for a daily fee, or a cut of what they win')]))
lift(C('l10', 0.1), TLEASE, n0=64)
P_('l11', 'l11', 'l12', caps=[(C('l11', 0.3), C('l12', -0.4), 'Light & Wonder: ', '48,326', ' machines on those terms, America and Canada')])
T47, T385, TCUT = Wd('l12', '47 dollars', -0.3), Wd('l13', '385', -0.3), Wd('l13', 'more than one dollar', -0.2)
A_('l12', leasepair_scene(C('l12', -0.2), C('l12', -30), fee=(T47, T47 + 0.9), win=(T385, T385 + 0.9), cut=TCUT,
                          head=('two machines on one casino floor', C('l12', -1.0)),
                          lines=[(C('l12', 0.1), 'Light & Wonder’s leased machines, on average'), (C('l13', 0.1), 'a machine like that, on the Strip'),
                                 (TCUT + 0.2, 'the maker takes more than $1 in every $10 (our arithmetic)')]), new=False)
roll(T47, T47 + 0.9); roll(T385, T385 + 0.9); soft_(TCUT, 69)
T101 = Wd('l14', 'just over a billion', -0.2)
A_('l14', slot_scene(C('l14', -0.2), [('Aristocrat’s profit, year to September 2025', T101, T101 + 0.9, 0, 1.01, lambda v: f'${v:.2f}B', True)],
                     head=('there are only a few big makers', C('l14', 0.0)), lines=[(Wd('l14', 'just over', -0.1), 'just over a billion US dollars')], name='slot'))
roll(T101, T101 + 0.9)
P_('l15', 'l15', 'l16', caps=[(C('l15', 0.2), Wd('l15', '6.3', -0.5), 'July 2025: Apollo buys IGT’s gaming business, ', 'with Everi', ''),
                              (Wd('l15', '6.3', -0.3), C('l16', -0.4), 'for about ', '$6.3 billion', '')])
P_('l16', 'l16', 'm01', d1=-0.3, caps=[(C('l16', 0.1), S_('l16', 1, -0.2), 'the house ', 'sets the odds', ''),
                                      (S_('l16', 1, 0.0), C('m01', -0.5), 'someone else often ', 'owns the box', '')])

# ================= m: the high roller =================
P_('m01', 'm01', 'm02')
P_('m02', 'm02', 'm03', caps=[(C('m02', 0.1), S_('m02', 1, -0.2), 'at the top end, the game is ', 'baccarat', ''),
                              (S_('m02', 1, 0.0), C('m03', -0.4), 'bets big enough to ', 'move the whole Strip', '')])
TDROP, T85, T171 = Wd('m03', '15 percent', -0.2), Wd('m04', '8.5', -0.3), S_('m04', 1, 0.0)
A_('m03', baccarat_scene(C('m03', -0.2), TDROP, [(T85, '8.5%', 'what the house kept,|September 2025', True, 0), (T171 + 0.3, '17.1%', 'kept, a year before', False, 1)],
                         head=('the baccarat tables on the Strip, September 2025', C('m03', 0.0)),
                         lines=[(TDROP + 0.3, '15% more money brought to the tables than a year before')]))
lift(TDROP, n0=64); land(T85, T171 + 0.3)
P_('m05', 'm05', 'm06', caps=[(Wd('m05', '42.7', -0.3), C('m06', -0.4), 'baccarat win: ', '−42.7%', ', to $50.7 million')])
T54 = Wd('m06', '5.4', -0.3)
A_('m06', baccarat_scene(C('m06', -0.2), C('m06', -30), [(C('m06', -0.2), '−42.7%', 'baccarat win, to $50.7 million', False, 0),
                                                        (T54, '−5.4%', 'the whole Strip’s gaming win,|that month', True, 1)],
                         head=('the baccarat tables on the Strip, September 2025', C('m06', -1.0)), lines=[(S_('m06', 1, 0.0), 'because of one game')]), new=False)
land(T54)
P_('m07', 'm07', 'm08', caps=[(C('m07', 0.1), C('m08', -0.4), 'players like that ', 'play on credit', '')])
P_('m08', 'm08', 'm09', caps=[(C('m08', 0.0), C('m09', -0.4), 'MGM says so in its ', 'annual report', '')])
A_('m09', quote_scene(['Marker play represents', 'a significant portion of', 'the table games volume.'], 1, 'a significant portion',
                      'MGM Resorts International', 'annual report (Form 10-K) for 2025', C('m09', -0.1), Wd('m09', 'significant', 0.0), C('m09', 1.2), size=84), kind='quote')
paper_cue(C('m09', -0.1)); mark_cue(Wd('m09', 'significant', 0.0))
T718, T129 = Wd('m10', '718', -0.3), Wd('m11', '129', -0.3)
A_('m10', marker_scene(C('m10', -0.2), C('m10', 0.4), [(T718, '$718M', 'owed to MGM by its casino|customers, end of 2025', False, 0),
                                                      (T129, '$129M', 'set aside, in case|it’s never paid', True, 1)],
                       head=('a marker: credit at the table', C('m10', 0.0)),
                       lines=[(C('m10', 0.1), 'a marker is an IOU'), (S_('m11', 1, 0.0), '18% of what was owed')]))
SFX.append(('paper', C('m10', -0.1), None)); land(T718, T129); soft_(S_('m11', 1, 0.0), 64)
P_('m11a', 'm11a', 'm12', caps=[(C('m11a', 0.2), C('m12', -0.4), 'legally enforceable in the United States ', 'and in Macau', '')])
P_('m12', 'm12', 'm13', caps=[(C('m12', 0.0), S_('m12', 1, -0.2), 'then there’s ', 'the discount', ''),
                              (S_('m12', 1, 0.0), C('m13', -0.4), 'lose enough, and some of it ', 'comes back', '')])
T3P, T2M, T460 = Wd('m13', '3 percent', -0.4), Wd('m14', '2 million', -0.3), Wd('m14', '460,000', -0.4)
A_('m13', schedule_scene(C('m13', -0.2), 'Airfare / discount policy',
                         [(T3P, '$25,000', '3%'), (T2M - 0.3, None, None), (T2M, '$2,000,000', '23%', True)],
                         back=(T460, T460 + 0.9, 460000, 'on a $2 million loss'),
                         head=('one casino’s schedule, as reported by a Las Vegas news site, November 2026', C('m13', 0.0))))
SFX.append(('paper', C('m13', -0.1), None)); land(T3P, T2M); mark_cue(T2M + 0.3); roll(T460, T460 + 0.9)
P_('m14a', 'm14a', 'm15', caps=[(C('m14a', 0.0), C('m15', -0.4), 'one game left out: ', 'no discounts on dice', '')])
P_('m15', 'm15', 'm16', caps=[(C('m15', 0.1), C('m16', -0.4), 'standard ', 'across town', ', the site was told')])
P_('m16', 'm16', 'n01', caps=[(C('m16', 0.0), S_('m16', 1, -0.15), 'a big player can make ', 'the casino’s month', ''),
                              (S_('m16', 1, 0.0), E_('m16', 0.8), '', 'or break it', '')])

# ================= n: the card and the fee =================
P_('n01', 'n01', 'n02')
T65, T50 = Wd('n02', '65 million', -0.3), Wd('n02', '50 million', -0.3)
A_('n02', players_scene(C('n02', -0.2), [(C('n02', 0.2), 'Caesars Rewards', (T65, T65 + 0.9, 65, lambda v: f'{v:.0f}M+')),
                                          (S_('n02', 1, 0.0), 'MGM Rewards, 2025', (T50, T50 + 0.9, 50, lambda v: f'{v:.0f}M+'))],
                        head=('the card in your wallet', C('n02', 0.0))))
roll(T65, T65 + 0.9); roll(T50, T50 + 0.9)
P_('n03', 'n03', 'n04', caps=[(C('n03', 0.3), C('n04', -0.4), 'the casino learns how much you bet, on what, ', 'and how fast', '')])
P_('n04', 'n04', 'n05', caps=[(C('n04', 0.1), S_('n04', 2, -0.2), 'what you ', 'should', ' lose, not what you did'),
                              (S_('n04', 2, 0.0), C('n05', -0.4), 'your theoretical loss: ', 'theo', '')])
TR = [Wd('n05', 'Five dollars', -0.2), Wd('n05', '600 spins', -0.2), Wd('n05', 'four hours', -0.2), Wd('n05', '8 percent', -0.3)]
T960 = Wd('n05', '960', -0.4)
A_('n05', theo_scene(C('n05', -0.2), [(TR[0], 'bet a spin', '$5'), (TR[1], 'spins an hour', '600'), (TR[2], 'hours', '4'), (TR[3], 'the machine keeps', '8%')],
                     (T960, T960 + 0.9, 960, lambda v: f'${v:.0f}'), sub='one industry explainer’s example'))
SFX.append(('paper', C('n05', -0.1), None)); lift(*TR, n0=62); roll(T960, T960 + 0.9)
P_('n06', 'n06', 'n07', caps=[(Wd('n06', '20 to 40', -0.4), C('n07', -0.4), 'commonly handed back: ', '20 to 40% of theo', ', as free rooms, food and play')])
P_('n07', 'n07', 'n08', caps=[(C('n07', 0.0), C('n08', -0.4), 'win or lose, the comps ', 'follow the theo', '')])
T15M = Wd('n08', '1.5 million', -0.3)
A_('n08', players_scene(C('n08', -0.2), top=(C('n08', 0.2), T15M, '$1.5M', 'of estimated spending, about:|to be invited to the new top tier'),
                        head=('Caesars adds a new tier in January', C('n08', 0.0))))
land(T15M)
P_('n09', 'n09', S_('n10', 1, -0.2), caps=[(C('n09', 0.1), C('n10', -0.3), 'the house takes some back ', 'with the other hand', ''),
                                         (C('n10', 0.1), S_('n10', 1, -0.3), 'the early 2000s: a nightly fee on the room bill, ', 'the resort fee', '')])
P_('n10b', S_('n10', 1, -0.2), 'n12', caps=[(S_('n10', 1, 0.0), C('n11', -0.3), 'Station Casinos: ', 'one of the first', ''),
                                          (C('n11', 0.0), C('n12', -0.4), 'Caesars, the last of the big operators: ', '2013', '')])
T50F, T250, T20 = Wd('n12', '50 dollars', -0.3), Wd('n13', '250', -0.3), Wd('n13', '20 percent', -0.3)
A_('n12', folio_scene(C('n12', -0.2), [(T250, 'room', '$250.00'), (T50F, 'resort fee', '$50.00', True)],
                      side=[(T20, '+20%', 'on a $250 room|(our arithmetic)')],
                      head=('MGM’s resort fee at the Bellagio and the Aria, from January 2024', C('n12', 0.0))))
SFX.append(('paper', C('n12', -0.1), None)); land(T50F, T250); mark_cue(T50F + 0.2); land(T20)
P_('n14', 'n14', 'n15', caps=[(C('n14', 0.0), S_('n14', 1, -0.2), '2016: MGM starts charging ', 'for parking', ''),
                              (S_('n14', 1, 0.0), C('n15', -0.4), '', 'Caesars followed', '')])
TADV = Wd('n15', 'advertised', -0.4)
A_('n15', folio_scene(C('n15', -0.2), [(C('n15', -30), 'room', '$250.00'), (C('n15', -30), 'resort fee', '$50.00', True), (C('n15', 0.2), 'parking', 'charged')],
                      bracket=(TADV, 0, 1, 'in the advertised price|by federal rule, since May 2025'),
                      head=('one night on the Strip', C('n15', -1.0)), lines=[(S_('n15', 1, 0.0), 'the rule doesn’t cap the fee')]))
lift(C('n15', 0.2), n0=64); soft_(TADV, 67)
P_('n16', 'n16', 'n17', caps=[(C('n16', 0.1), S_('n16', 1, -0.2), 'how much do the fees ', 'bring in?', ''),
                              (S_('n16', 1, 0.3), C('n17', -0.4), 'never reported as ', 'a line of its own', ', a long-running guide said')])
P_('n17', 'n17', 'o01', caps=[(C('n17', 0.0), S_('n17', 1, -0.15), 'the card gives ', 'a little back', ''),
                              (S_('n17', 1, 0.0), E_('n17', 0.9), 'the bill quietly ', 'takes it again', '')])

# ================= o: the show =================
P_('o01', 'o01', 'o02')
TSPH = S_('o02', 1, -0.2)
P_('o02', 'o02', TSPH, caps=[(C('o02', 0.2), TSPH - 0.3, 'September 2023: ', 'the Sphere', ' opens')])
TS = [Wd('o02', '2.3', -0.3), Wd('o02', '17,500', -0.3), Wd('o03', '27 percent', -0.3), Wd('o03', '268', -0.3)]
A_(TSPH, sphere_scene(TSPH + 0.05, [('cost to build', TS[0], TS[0] + 0.9, 0, 2.3, fB1), ('seats', TS[1], TS[1] + 0.9, 0, 17500, fI),
                                    ('revenue, 2025, on the year', TS[2], TS[2] + 0.8, 0, 27, lambda v: f'+{v:.0f}%'),
                                    ('operating loss, 2025', TS[3], TS[3] + 0.9, 0, 268, lambda v: f'−${v:.0f}M', True)],
                      head=('the Sphere, opened with U2', S_('o02', 3, 0.0))))
for t_ in TS:
    roll(t_, t_ + 0.9)
T500, TF1, TF2, TF3 = Wd('o04', '500 million', -0.3), Wd('o05', 'almost 1.5', -0.2), Wd('o06', '934', -0.4), Wd('o06a', '45 million', -0.3)
RACE_HEAD = 'Formula 1, on the Las Vegas Strip'
A_('o04', race_scene(C('o04', -0.2), [(T500, T500 + 0.9, 0, 500, fMm), (TF1, TF1 + 0.9, 0, 1.5, lambda v: f'${v:.1f}B')],
                     flines=[(T500, 'reported: spent on 39 acres of land and a pit building'), (TF1, 'almost, for the local economy: the first race, 2023')],
                     head=(RACE_HEAD, C('o04', 0.2))))
roll(T500, T500 + 0.9); roll(TF1, TF1 + 0.9)
P_('o06', 'o06', 'o06a', caps=[(TF2, C('o06a', -0.4), 'the second race, 2024: ', '$934 million', ', by the organisers’ report')])
A_('o06a', race_scene(C('o06a', -0.2), [(TF3, TF3 + 0.8, 0, 45, fMm)], flines=[(TF3, 'in state and local taxes, from the second race')],
                      head=(RACE_HEAD, C('o06a', -1.0))), new=False)
roll(TF3, TF3 + 0.8)
P_('o07', 'o07', S_('o07', 2, -0.2), caps=[(S_('o07', 1, 0.0), S_('o07', 2, -0.3), 'Allegiant Stadium, home of the Raiders: ', 'finished 2020', '')])
P_('o07b', S_('o07', 2, -0.2), 'o08', xf=0.25, caps=[(S_('o07', 2, 0.0), C('o08', -0.4), 'its budget: ', '$1.97 billion', '')])
TTAX, TPUB, TTEAM = Wd('o08', '0.88', -0.4), Wd('o08', '750', -0.2), Wd('o08a', '1.2', -0.3)
A_('o08', stadium_scene(C('o08', -0.2), TTAX, TPUB, TTEAM, '0.88%', ('$750M', 'public money'), ('$1.2B', 'the team’s side'),
                        head=('Allegiant Stadium: a $1.97 billion budget', C('o08', 0.0)),
                        lines=[(S_('o08', 1, 0.0), 'paid by a tax on hotel rooms'), (C('o09', 0.1), 'every guest on the Strip helps pay for the stadium')]))
land(TPUB, TTEAM); mark_cue(TTAX + 0.2)
TBLOW = Wd('o10', 'was blown up', -0.2)
TB0 = TBLOW - 1.6
P_('o10', 'o10', TB0, caps=[(C('o10', 0.2), TB0 - 0.3, 'the Tropicana, open since ', '1957', '')])
T2B, T33, T380 = Wd('o11', 'About 2 billion', -0.2), Wd('o11', '33,000', -0.3), Wd('o11', '380', -0.4)
A_(TB0, skyline_scene(TB0 + 0.05, 9, {4: ('fall', TBLOW, 'the Tropicana|open since 1957')},
                      fig=[(T2B, T2B + 0.8, 0, 2, lambda v: f'${v:.0f}B'), (T33, T33 + 0.9, 0, 33000, fI), (T380, T380 + 0.9, 0, 380, fMm)],
                      flines=[(T2B, 'a ballpark for the Athletics, on its land: about'), (T33, 'seats'), (T380, 'in public money, up to')],
                      lines=[(TBLOW + 0.4, 'October 2024: blown up')], x0=260, x1=1660, name='skyline'))
land(TBLOW); roll(T2B, T2B + 0.8); roll(T33, T33 + 0.9); roll(T380, T380 + 0.9)
P_('o12', 'o12', 'o13', caps=[(C('o12', 0.0), C('o13', -0.4), 'an old casino, ', 'cleared away for a game', '')])
P_('o13', 'o13', 'p01', caps=[(C('o13', 0.0), S_('o13', 1, -0.2), 'the casino used to be ', 'the reason to come', ''),
                              (S_('o13', 1, 0.0), E_('o13', 0.9), 'now it’s where you sleep ', 'after the show', '')])

# ================= p: Macau =================
P_('p01', 'p01', 'p02')
TMOP, T308 = Wd('p02', '247.4', -0.3), Wd('p02', '30.8', -0.3)
MAC = lambda t_in, grow, figs, labels, t_out=None: (760, labels, grow, figs, t_in, t_out)
STRIP = lambda t_in, grow, figs, t_out=None: (1300, [(t_in, 'the Las Vegas Strip')], grow, figs, t_in, t_out)
MOP = lambda v: f'{v:.1f}B patacas'
FIG308 = (T308, T308 + 0.01, 30.8, 30.8, fB1)
A_('p02', stacks_scene(C('p02', -0.2), [MAC(C('p02', -0.2), [(C('p02', 0.3), 30.8, TMOP + 1.0 - C('p02', 0.3))], [(TMOP, TMOP + 0.9, 0, 247.4, MOP), FIG308], [(C('p02', -0.2), 'Macau, 2025')])], 45,
                       head=('what the casinos won, last year', C('p02', 0.0))))
roll(TMOP, TMOP + 1.2); land(T308)
P_('p02a', 'p02a', 'p03', caps=[(C('p02a', 0.0), C('p03', -0.4), 'up 9.1%, from just ', 'six licensed operators', '')])
T88, T35 = Wd('p03', '8.8', -0.4), Wd('p03', 'three and a half', -0.3)
PAST = C('p01', 0.0)
A_('p03', stacks_scene(C('p03', -0.2), [MAC(PAST, [(PAST, 30.8, 0.01)], [(PAST, PAST + 0.01, 30.8, 30.8, fB1)], [(PAST, 'Macau, 2025')]),
                                        STRIP(T88 - 0.3, [(T88, 8.8, 0.9)], [(T88, T88 + 0.9, 0, 8.8, fB1)])], 45,
                       head=('what the casinos won, last year', C('p03', -1.0)), lines=[(T35, 'Macau: about 3.5 times as much (our arithmetic)')]))
roll(T88, T88 + 0.9); soft_(T35, 66)
P_('p04', 'p04', 'p05', caps=[(C('p04', 0.0), S_('p04', 1, -0.2), 'and that’s ', 'not even the peak', ''),
                              (S_('p04', 1, 0.2), C('p04a', -0.3), '2013: 360.8 billion patacas, about ', '$45 billion', ''),
                              (C('p04a', 0.0), C('p05', -0.4), 'more than ', 'seven times', ' the Strip, by one analyst’s estimate')])
P_('p05', 'p05', 'p06', z=(1.14, 1.2), f0=(0.45, 0.3), caps=[(C('p05', 0.2), S_('p05', 1, -0.2), 'middlemen called ', 'junkets', ''),
                              (S_('p05', 1, 0.0), C('p06', -0.4), 'they brought in the big players, ', 'and handled their credit', '')])
T18 = Wd('p07', 'had 18', 0.0)
A_('p06', junket_scene(C('p06', -0.2), C('p06', 0.0), T18 - 1.9,
                       lines=[(Wd('p06', '235', 0.3), 'at the peak: 235 licensed junkets'), (S_('p06', 1, 0.0), 'by one count: around 60% of casino revenue came through them'),
                              (C('p07', 0.1), 'after a crackdown and new rules: 18, on the 2024 list')]))
SFX.append(('paper', C('p06', -0.1), None)); roll(C('p06', 0.0), C('p06', 1.6)); roll(T18 - 1.9, T18 - 0.3)
P_('p08', 'p08', 'p09', caps=[(C('p08', 0.0), S_('p08', 1, -0.2), 'the government takes ', 'a large cut', ''),
                              (Wd('p08', '94.86', -0.4), C('p09', -0.4), 'gaming tax, last year: ', '94.86 billion patacas', '')])
T38P, T10P = Wd('p09', '38 percent', -0.3), Wd('p09', 'about 10', -0.3)
A_('p09', stacks_scene(C('p09', -0.2), [MAC(PAST, [(PAST, 30.8, 0.01)], [(PAST, PAST + 0.01, 30.8, 30.8, fB1)], [(PAST, 'Macau, 2025')]),
                                        STRIP(PAST, [(PAST, 8.8, 0.01)], [(PAST, PAST + 0.01, 8.8, 8.8, fB1)])], 45,
                       taxes=[(0, T38P, 0.38, '38%|in gaming tax (our arithmetic)', 'l'), (1, T10P, 0.10, 'about 10%|in Nevada', 'r')],
                       head=('what the casinos won last year, and the state’s cut', C('p09', 0.0)),
                       lines=[(C('p10', 0.0), 'gaming tax: 82.7% of the Macau government’s revenue')], name='stacks'))
land(T38P, T10P); soft_(C('p10', 0.0), 64)
T625 = Wd('p11', '6.25', -0.3)
A_('p11', tower_scene(C('p11', -0.2), textfig=[(T625, '$6.25B', 'its Las Vegas business, sold, 2021')], sold=Wd('p11', 'agreed to sell', -0.1),
                      head=('Las Vegas Sands, the company that built the Venetian', S_('p11', 1, 0.0)),
                      lines=[(C('p11', 0.1), 'Las Vegas Sands put its bet on Asia')], cx=640))
land(T625); land(Wd('p11', 'agreed to sell', -0.1))
P_('p12', 'p12', S_('p12', 1, -0.2), caps=[(Wd('p12', '90 percent', -0.4), S_('p12', 1, -0.3), 'before the pandemic, Asia: roughly ', '90%', ' of its revenue')])
P_('p12b', S_('p12', 1, -0.2), 'p13', xf=0.25)
A_('p13', quote_scene(['Asia remains the backbone', 'of this company.'], 0, 'the backbone', 'Robert Goldstein', 'chairman and chief executive, Las Vegas Sands',
                      C('p13', -0.1), Wd('p13', 'backbone', 0.0), C('p13', 0.9), size=92, role2='March 2021, as reported by CNBC'), kind='quote')
paper_cue(C('p13', -0.1)); mark_cue(Wd('p13', 'backbone', 0.0))
P_('p14', 'p14', 'q01', caps=[(C('p14', 0.2), E_('p14', 0.9), 'the builder of the Venetian now earns its living ', 'in Asia', '')])

# ================= q: when it goes wrong =================
P_('q01', 'q01', 'q02')
P_('q02', 'q02', 'q03', caps=[(C('q02', 0.2), C('q03', -0.4), '2006, Atlantic City’s casinos: more than ', '$5.2 billion', '')])
T287 = Wd('q03', '2.87', -0.3)
AC = {1: ('dark', Wd('q04', 'Atlantic Club', -0.2), 'Atlantic Club|January'), 4: ('dark', Wd('q04', 'Showboat', -0.2), 'Showboat'),
      7: ('dark', Wd('q04', 'Revel', -0.2), 'Revel'), 10: ('dark', Wd('q04', 'Trump Plaza', -0.2), 'Trump Plaza')}
A_('q03', skyline_scene(C('q03', -0.2), 12, AC, fig=[(C('q03', -0.2), C('q03', -0.19), 5.22, 5.22, lambda v: f'${v:.1f}B'), (T287, T287 + 0.9, 5.22, 2.87, fB2)],
                        flines=[(C('q03', -0.2), 'won by Atlantic City’s casinos, 2006'), (T287, 'by 2013')],
                        lines=[(C('q04', 0.1), '2014: four of its 12 casinos closed'), (S_('q04', 2, 0.0), 'three of them in just over two weeks')], name='skyline'))
roll(T287, T287 + 0.9); lift(*[v[1] for v in AC.values()], n0=62)
P_('q05', 'q05', 'q06', caps=[(C('q05', 0.0), C('q06', -0.4), 'about ', '8,000 people', ' lost their jobs')])
TREV = S_('q06', 1, -0.2)
P_('q06', 'q06', TREV, caps=[(C('q06', 0.2), TREV - 0.3, 'Revel had cost ', '$2.4 billion', '')])
T200 = Wd('q06a', '200', -0.3)
A_(TREV, tower_scene(TREV + 0.05, textfig=[(TREV + 0.2, '$2.4B', 'what Revel cost; it opened April 2012'), (T200, '$200M', 'what it sold for, in 2018')],
                     sold=T200, lines=[(S_('q06', 2, 0.0), 'closed less than two and a half years later')], cx=640))
land(TREV + 0.2, T200)
P_('q07', 'q07', 'q08', caps=[(C('q07', 0.2), S_('q07', 1, -0.2), '2016: the Trump Taj Mahal ', 'closed too', ', after a strike'),
                              (S_('q07', 1, 0.0), C('q08', -0.4), 'about ', '3,000', ' more jobs')])
P_('q08', 'q08', 'q09', d1=-0.5, caps=[(Wd('q08', 'nearly 100', -0.5), C('q09', -0.6), 'its owner: nearly ', '$100 million', ' lost in 18 months')])
A_(C('q09', -0.5), quote_scene(['It was a bad bet.'], 0, 'a bad bet', 'Carl Icahn', 'owner of the Trump Taj Mahal', C('q09', -0.4), C('q09', 0.2), C('q09', 0.3),
                               size=110, role2='August 2016, as reported by the Associated Press'), kind='quote')
paper_cue(C('q09', -0.4)); mark_cue(C('q09', 0.2))
TQ10 = C('q10', 0.6)
T289, THALF = Wd('q10', '2.89', -0.4), Wd('q10', 'little over half', -0.3)
A_(TQ10, stacks_scene(TQ10 + 0.05, [(760, [(TQ10, '2006')], [(TQ10, 5.22, 0.01)], [(TQ10, TQ10 + 0.01, 5.22, 5.22, lambda v: f'${v:.1f}B')], TQ10, None),
                                    (1300, [(T289 - 0.3, '2025: slots and tables')], [(T289, 2.89, 0.9)], [(T289, T289 + 0.9, 0, 2.89, fB2)], T289 - 0.3, None)], 6.0,
                      head=('what Atlantic City’s casinos won', TQ10 + 0.2), lines=[(THALF, 'a little over half of 2006 (our arithmetic)')], name='stacks'))
roll(T289, T289 + 0.9); soft_(THALF, 64)
P_('q11', 'q11', 'q12', caps=[(Wd('q11', '2.91', -0.4), S_('q11', 1, -0.2), 'in the same figures, online casinos won ', '$2.91 billion', ''),
                              (S_('q11', 1, 0.0), C('q12', -0.4), 'more than ', 'the slots and tables combined', '')])
P_('q12', 'q12', 'q13', caps=[(S_('q12', 1, 0.0), C('q13', -0.4), 'the Mirage, 1989: the Strip’s ', 'first megaresort', '')])
TMC = S_('q13', 1, -0.2)
P_('q13', 'q13', TMC, caps=[(C('q13', 0.3), TMC - 0.3, '2022: Hard Rock paid ', '$1.075 billion', ' for its business')])
T3000, T80 = Wd('q13', '3,000', -0.4), Wd('q13a', '80 million', -0.3)
A_(TMC, skyline_scene(TMC + 0.05, 9, {4: ('dark', TMC + 0.3, 'the Mirage|opened 1989')},
                      fig=[(T3000, T3000 + 0.9, 0, 3000, lambda v: f'{v:,.0f}+'), (T80, T80 + 0.8, 0, 80, fMm)],
                      flines=[(T3000, 'people laid off'), (T80, 'in severance, Hard Rock expected to pay')],
                      lines=[(TMC + 0.3, 'July 2024: closed')], x0=260, x1=1660, name='skyline'))
land(TMC + 0.3); roll(T3000, T3000 + 0.9); roll(T80, T80 + 0.8)
P_('q14', 'q14', 'q15', caps=[(C('q14', 0.2), C('q15', -0.4), 'due back in ', '2027', ', as a Hard Rock, with a guitar-shaped tower')])
P_('q15', 'q15', 'r01', caps=[(C('q15', 0.0), S_('q15', 1, -0.15), 'a famous name is ', 'no protection', ''),
                              (S_('q15', 1, 0.0), E_('q15', 0.9), 'when the numbers stop working, ', 'the doors close', '')])

# ================= r: the licence =================
P_('r01', 'r01', 'r02')
P_('r02', 'r02', 'r03', caps=[(C('r02', 0.2), S_('r02', 1, -0.2), 'in Nevada, the people behind a casino are ', 'investigated', ''),
                              (S_('r02', 1, 0.0), C('r03', -0.4), 'the owners, the directors, ', 'the officers', '')])
T1000 = Wd('r03', '1,000', -0.3)
TB = [S_('r04', 0, 0.0), S_('r04', 1, 0.0), S_('r04', 2, 0.0), S_('r04', 3, 0.0)]
A_('r03', licence_scene(C('r03', -0.2), bill=(C('r03', -0.2), [(T1000, 'to file an application', '$1,000'), (S_('r03', 1, 0.0), 'then the investigation itself', ''),
                                                               (TB[0], 'the agents’ hours', None), (TB[1], 'their travel', None), (TB[2], 'their food', None),
                                                               (TB[3], 'their hotels', None)], (S_('r04', 4, 0.0), 'paid up front, as a deposit'))))
SFX.append(('paper', C('r03', -0.1), None)); land(T1000); lift(*TB, n0=62); mark_cue(S_('r04', 4, 0.2))
P_('r05', 'r05', 'r06', caps=[(C('r05', 0.2), C('r06', -0.4), 'a full casino licence: six months to ', 'more than a year', ', by lawyers’ estimates')])
P_('r06', 'r06', 'r07', caps=[(C('r06', 0.0), C('r07', -0.4), 'and keeping it is ', 'not guaranteed', '')])
F20 = (Wd('r07', '20 million', -0.3), Wd('r07', '20 million', 0.6), 20, fMm)
F55 = (Wd('r07a', '5.5', -0.4), Wd('r07a', '5.5', 0.4), 5.5, lambda v: f'${v:.1f}M')
F105 = (Wd('r11', '10.5', -0.4), Wd('r11', '10.5', 0.5), 10.5, lambda v: f'${v:.1f}M')
F745 = (Wd('r13', '7.45', -0.4), Wd('r13', '7.45', 0.5), 7.45, lambda v: f'${v:.2f}M')
N20 = (1, C('r07', 0.0), F20, 'Wynn Resorts|2019', 'a record', True)
N55 = (0, C('r07a', 0.0), F55, '2014', 'the previous record')
A_('r07', notices_scene(C('r07', -0.2), [N20, N55], head=('fines from Nevada’s gaming regulators', C('r07', 0.0)),
                        lines=[(C('r07a', 0.1), 'more than three times the previous record')]))
SFX.append(('paper', C('r07', 0.0), None)); roll(F20[0], F20[1]); SFX.append(('paper', C('r07a', 0.0), None)); roll(F55[0], F55[1])
P_('r08', 'r08', 'r09', caps=[(C('r08', 0.3), C('r09', -0.4), 'regulators: its former executives ', 'failed to investigate', '')])
P_('r09', 'r09', 'r10', d1=-0.4, caps=[(C('r09', 0.1), S_('r09', 1, -0.2), 'the company ', 'kept its licence', '')])
A_(C('r10', -0.4), quote_scene(['…this state has never seen'], 0, 'never seen', 'Tony Alamo', 'chairman, Nevada Gaming Commission',
                               C('r10', -0.3), Wd('r10', 'never', 0.0), C('r10', 0.4), size=96, role2='26 February 2019, as reported by The Nevada Independent'),
   kind='quote')
paper_cue(C('r10', -0.3)); mark_cue(Wd('r10', 'never', 0.0))
PASTN = C('r01', 0.0)
OLD = lambda n: (n[0], PASTN, (PASTN, PASTN + 0.01) + n[2][2:], *n[3:])
N105 = (2, C('r11', 0.0), F105, 'Resorts World|March 2025', 'the second-largest', True)
A_('r11', notices_scene(C('r11', -0.2), [OLD(N20), OLD(N55), N105], head=('fines from Nevada’s gaming regulators', C('r11', -1.0)),
                        lines=[(S_('r11', 1, 0.0), 'the second-largest fine in the state’s history')]))
SFX.append(('paper', C('r11', 0.0), None)); roll(F105[0], F105[1])
P_('r12', 'r12', 'r13', caps=[(C('r12', 0.2), S_('r12', 1, -0.2), 'accused of letting gamblers tied to ', 'illegal bookmaking', ' play'),
                              (S_('r12', 1, 0.0), C('r13', -0.4), 'it neither ', 'admitted nor denied', ' it')])
N745 = (3, C('r13', 0.0), F745, 'the MGM Grand and|the Cosmopolitan', 'a separate case')
A_('r13', notices_scene(C('r13', -0.2), [OLD(N20), OLD(N55), OLD(N105), N745], head=('fines from Nevada’s gaming regulators', C('r13', -1.0)),
                        lines=[(C('r13', 0.1), 'a separate case: fined a combined $7.45 million')]), new=False)
SFX.append(('paper', C('r13', 0.0), None)); roll(F745[0], F745[1])
A_('r14', licence_scene(C('r14', -0.2), cx=960, glow=S_('r14', 1, 0.0),
                        lines=[(C('r14', 0.1), 'the one thing a casino can’t borrow, lease or sell back to itself'),
                               (S_('r14', 1, 0.0), 'without it, nothing else in the building is worth a thing')]), new=False)
soft_(S_('r14', 1, 0.0), 62)

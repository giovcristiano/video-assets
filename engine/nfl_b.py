"""The Economics of Owning an NFL Team: chapters e to v. Imported by nfl.py, which has set up the house library and
the helpers (P_, A_, Wd, formats, SFX)."""
from house import *
from nfl_draw import *
from nfl_draw2 import *
import house as Hs
import sys as _sys
G = _sys.modules['__main__'] if hasattr(_sys.modules['__main__'], 'P_') else _sys.modules['nfl']
P_, A_, Wd, PHOTOS, SFX = G.P_, G.A_, G.Wd, G.PHOTOS, G.SFX
m0, m1, B0, B1, B2, fI, usd, const = G.m0, G.m1, G.B0, G.B1, G.B2, G.fI, G.usd, G.const
roll, land, lift, soft, CHK = G.roll, G.land, G.lift, G.soft, G.CHK


def quote(k, fn, t_q, t_mark):
    add(C(k, -0.25) if isinstance(k, str) else k, fn, 0.3)
    SFX.append(('paper', t_q, None)); SFX.append(('marker', t_mark, None))


# ================= e: local money =================
P_('e_share', 'e01', 'e02', None, (1.03, 1.08))
TE2 = [C('e02', 0.0), 248.3, 249.1, 250.09, 250.88]
A_('e02', bowl_scene(C('e02', -0.2), callouts=[(TE2[0], 'tickets', 'tickets'), (TE2[1], 'suites', 'suites'), (TE2[2], 'sponsors', 'sponsors'),
                                               (TE2[3], 'parking', 'parking'), (TE2[4], 'beer', 'beer')],
                     head=('what a team sells for itself', C('e02', 0.0))))
for i, tt in enumerate(TE2):
    lift(tt, 62 + 2 * i)
T300 = Wd('e03', 'almost 300', -0.1)
A_('e03', field_scene(C('e03', -0.2), [(453, 'the national check', '', C('e03', -0.2), 'dim'), (300, 'what the team sells for itself', 'almost $300M', T300, 'acc')],
                      whole=('everything the Packers took in last season', C('e03', 0.2)), lines=[(C('e03a', 0.0), 'two dollars in every five')]))
SFX.append(('roll', T300, T300 + 0.7)); soft(C('e03a', 0.0), 69)
P_('e_beat', 'e04', 'e05', None, (1.03, 1.09), caps=[(C('e04', 0.3), C('e05', -0.3), 'the only part where one team can ', 'beat another', '')])
P_('e_dal', 'e05', 'e06', 'Arlington, Texas', (1.03, 1.09))
T677, T25v = Wd('e06', '677', -0.2), Wd('e06', 'at 25', -0.1)
A_('e06', board_scene(C('e06', -0.2), 'OPERATING PROFIT, AS ESTIMATED', [''],
                      [('the Dallas Cowboys', C('e06', 0.2), [[(T677, T677 + 0.9, 0, 677, m0, True)]]),
                       ('the Minnesota Vikings:|the lowest in the league', S_('e06', 1, 0.0), [[(T25v, T25v + 0.7, 0, 25, m0)]])],
                      lines=[(C('e06a', 0.0), 'twenty-seven times more')], lw=500))
soft(C('e06', 0.2), 62); soft(S_('e06', 1, 0.0), 65); roll(T677); roll(T25v, 0.7); soft(C('e06a', 0.0), 71)
P_('e_same', S_('e06a', 1, -0.2), 'e07', None, (1.03, 1.08), caps=[(S_('e06a', 1, 0.0), C('e07', -0.3), 'the same league, ', 'the same check', '')])
P_('e_sell1', 'e07', E_('e07', 0.6), None, (1.03, 1.08), d1=0, caps=[(C('e07', 0.2), E_('e07', 0.5), 'everything a team ', 'sells for itself', '')])
P_('e_sell2', E_('e07', 0.6), 'f01', None, (1.03, 1.08), d1=-0.4)

# ================= f: the stadium =================
P_('f_stad', 'f01', 'f02', None, (1.03, 1.09), d0=-0.4, caps=[(C('f01', 0.6), C('f02', -0.3), 'the one thing an owner usually ', 'doesn’t pay for alone', '')])
T21, T850 = Wd('f02', '2.1', -0.2), Wd('f02', '850', -0.2)
LEG = ('public money', 'everyone else')
A_('f02', bowl_scene(C('f02', -0.2), build=C('f02', 0.1), public=(T850, 8), phases=[(T21, T21 + 0.8, 0, 2.1, B1), (T850, T850 + 0.9, 0, 850, m0, True)],
                     flines=[(T21 + 0.2, 'the budget'), (T850, 'of the $2.1 billion: public money')], legend=(T850 + 0.4, *LEG),
                     head=('the Buffalo Bills’ new stadium', C('f02', 0.0))))
SFX.append(('roll', C('f02', 0.1), C('f02', 1.4))); roll(T21, 0.8); roll(T850); soft(T850 + 0.4, 69)
P_('f_nash', 'f03', S_('f03', 1, -0.2), 'Nashville, Tennessee', (1.03, 1.08), caps=[(C('f03', 0.9), S_('f03', 1, -0.4), 'the Titans’ new stadium costs ', 'about the same', '')])
T126 = Wd('f03', '1.26', -0.2)
A_(S_('f03', 1, -0.2), bowl_scene(S_('f03', 1, -0.15), public=(T126, 12), phases=[(T126, T126 + 0.9, 0, 1.26, B2, True)], flines=[(T126, 'public money')],
                                  legend=(T126 + 0.4, *LEG), head=('the Tennessee Titans’ new stadium', S_('f03', 1, -0.1))))
roll(T126); soft(T126 + 0.4, 69)
P_('f_lv', 'f04', 'f04a', 'Las Vegas, Nevada', (1.03, 1.09), caps=[(Wd('f04', '750', -0.2), C('f04a', -0.3), '', '$750 million', ' from a tax on hotel rooms')])
P_('f_worry1', 'f04a', S_('f04a', 1, -0.2), None, (1.03, 1.08), caps=[(C('f04a', 0.2), S_('f04a', 1, -0.4), 'behind every one of those deals, ', 'the same worry', '')])
P_('f_worry2', S_('f04a', 1, -0.2), 'f05', None, (1.03, 1.08), xf=0.25, caps=[(S_('f04a', 1, 0.0), C('f05', -0.3), 'that the team ', 'might leave', '')])
P_('f_fans', 'f05', 'f06', None, (1.03, 1.08), caps=[(C('f05', 0.2), C('f06', -0.3), 'the fans pay before they ever ', 'buy a ticket', '')])
T549 = Wd('f06', '549', -0.2)
A_('f06', licence_scene(C('f06', -0.2), [(T549, T549 + 1.0, 0, 549, m0)], 'by the Raiders,|for their Las Vegas stadium',
                        head=('what the Raiders sold before the stadium opened', C('f06', 0.1))))
SFX.append(('paper', C('f06', -0.2), None)); roll(T549, 1.0); soft(C('f06', 0.1), 64)
TR = [Wd('f07', 'The Rams', -0.1), Wd('f07', 'the Chargers', -0.1), S_('f07', 2, 0.0)]
T645, T378 = Wd('f07', '645', -0.2), Wd('f07', '378', -0.2)
A_('f07', cheques_row_scene(C('f07', -0.2), [(TR[0], 'the Rams', [(T645, T645 + 0.8, 0, 645, m0)], 'to move to Los Angeles'),
                                             (TR[1], 'the Chargers', [(T645 + 0.15, T645 + 0.95, 0, 645, m0)], 'to move to Los Angeles'),
                                             (TR[2], 'the Raiders', [(T378, T378 + 0.8, 0, 378, m0)], 'to move to Las Vegas')],
                            'the other owners', head=('a team that moves pays the other owners', C('f07', 0.1))))
for i, tt in enumerate(TR):
    lift(tt, 64 + 3 * i)
roll(T645, 0.95); roll(T378, 0.8)
P_('f_pub', 'f08', E_('f08', 0.5), None, (1.03, 1.09), d1=0, caps=[(C('f08', 0.0), S_('f08', 1, -0.25), 'the public ', 'builds it', ''),
                                                                 (S_('f08', 1, 0.0), E_('f08', 0.4), 'the team keeps ', 'what’s sold inside', '')])
P_('f_out', E_('f08', 0.5), 'g01', None, (1.03, 1.08), d1=-0.4)

# ================= g: the price =================
P_('g_prize', 'g01', 'g02', None, (1.03, 1.08), d0=-0.4)
T140, T17, T121 = Wd('g02', '140', -0.2), Wd('g03', '17 billion', -0.2), Wd('g03a', '121', -0.2)
P_('g_1989', 'g02', T140 - 1.0, None, (1.03, 1.08))
A_(T140 - 1.0, sale_scene(T140 - 0.95, [(T140 - 0.9, 'SOLD'), (T17 - 0.1, 'VALUED AT')], [(T140, T140 + 0.8, 0, 140, m0), (T17, T17 + 1.0, 0.14, 17, lambda v: f'${v * 1000:.0f}M' if v < 1 else f'${v:.0f}B')],
                          subs=[(T140 - 0.7, 'the Dallas Cowboys, 1989'), (T17 - 0.1, 'the Dallas Cowboys, this year')], tag=(T121, '121×', 'what he paid')))
lift(T140 - 0.9, 64); roll(T140, 0.8); roll(T17, 1.0); land(T121)
TL = [Wd('g05', '4.65', -0.5), S_('g06', 1, -0.3), S_('g07', 1, -0.3)]
LAD = ladder_scene(C('g05', -0.2), [(TL[0], '2022', 'the Denver Broncos', 4.65, '$4.65B'), (TL[1], '2023', 'the Washington Commanders', 6.05, '$6.05B'),
                                    (TL[2], 'this summer', 'the Seattle Seahawks', 9.6, '$9.6B')], head=('what a whole team has sold for', C('g05', 0.0)),
                   caps=[(C('g08', 0.0), C('g09b', -0.3), 'the price ', 'doubled', ' in four years')])
A_('g05', LAD)
P_('g_sea', 'g07', S_('g07', 1, -0.5), 'Seattle, Washington', (1.03, 1.08))
A_(S_('g07', 1, -0.5), LAD, new=False)
for i, tt in enumerate(TL):
    roll(tt, 0.8)
soft(C('g08', 0.0), 72); soft(C('g05', 0.0), 60)
P_('g_mia', 'g09b', 'g09', 'Miami Gardens, Florida', (1.03, 1.09), caps=[(C('g09b', 0.3), S_('g09b', 1, -0.3), 'March: ', '1%', ' of the Miami Dolphins changes hands'),
                                                                        (S_('g09b', 1, 0.0), C('g09', -0.3), 'at a price that valued the team at ', '$12.5 billion', '')])
T95, T300b = Wd('g09', 'nine and a half', -0.2), Wd('g09a', '300', -0.2)
A_('g09', helmets_scene(C('g09', -0.2), C('g09', -0.1), heads=[(C('g09', 0.0), 'the average NFL team is now valued at', [(T95, T95 + 0.9, 0, 9.5, B1)]),
                                                               (C('g09a', -0.1), '32 teams, between them: about', [(T300b, T300b + 1.0, 0, 300, B0)])],
                        lines=[(S_('g09', 1, 0.1), 'up 34% in a single year'), (C('g09a', -0.1), 'our arithmetic')]))
SFX.append(('roll', C('g09', -0.1), C('g09', 0.9))); roll(T95); soft(S_('g09', 1, 0.1), 67); roll(T300b, 1.0)
quote('g11', quote_scene(['…every NFL franchise is', 'essentially guaranteed', 'to make money'], 1, 'essentially guaranteed', 'Forbes',
                         'NFL team valuations, 10 September 2026', C('g11', -0.1), C('g11', 1.5), C('g11', 0.9), size=88), C('g11', -0.1), C('g11', 1.5))
A_('g12', helmets_scene(C('g12', -0.2), C('g12', -9.0), heads=[(C('g12', 0.0), 'there are only 32 of them', None)], ghost=S_('g12', 1, 0.5),
                        lines=[(S_('g12', 1, 0.1), 'and nobody can start a 33rd')]))
lift(S_('g12', 1, 0.5), 60)
P_('h_gap', E_('g12', 0.5), 'h01', None, (1.03, 1.08), d1=-0.3)

# ================= h: who can own one =================
P_('h_careful', 'h01', 'h02', None, (1.03, 1.09), caps=[(C('h01', 0.3), C('h02', -0.3), 'the league is careful about ', 'who gets in', '')])
T30, T25o, T700 = Wd('h02', 'at least 30', -0.2), Wd('h03', '25', -0.3), Wd('h04', '700', -0.3)
A_('h02', ring_scene(C('h02', -0.2), lead=T30, owners=(T25o, 'no more than 25 owners'), debt=(T700, 'debt on the team: no more than', '$700M'),
                     head=('one team', C('h02', 0.0))))
SFX.append(('roll', T30, T30 + 0.8)); lift(T25o, 66); land(T700)
P_('h_cash', 'h05', 'h06', None, (1.03, 1.08), caps=[(C('h05', 0.2), C('h06', -0.3), 'almost nobody has ', 'that kind of cash', '')])
P_('h_rule', 'h06', S_('h06', 1, -0.2), None, (1.03, 1.08), caps=[(C('h06', 0.2), S_('h06', 1, -0.4), 'August 2024: the owners ', 'change a rule', '')])
T10 = Wd('h06', 'up to 10', -0.2)
TF = [S_('h06a', 1, 0.0), S_('h06a', 2, 0.0), S_('h06a', 2, 0.75), S_('h06a', 4, 0.2)]
A_(S_('h06', 1, -0.2), ring_scene(S_('h06', 1, -0.15), lead=C('h06', -30), pe=T10,
                                  firms=[(TF[0], 'Arctos'), (TF[1], 'Ares'), (TF[2], 'Sixth Street'), (TF[3], 'and one more group of firms')],
                                  head=('one team', C('h06', -30))))
SFX.append(('roll', T10, T10 + 0.7))
for i, tt in enumerate(TF):
    lift(tt, 64 + 2 * i)
P_('h_novote', 'h07', 'h09', None, (1.03, 1.1), caps=[(C('h07', 0.0), S_('h07', 2, -0.3), 'no vote; ', 'no say', ' in the football'),
                                                      (S_('h07', 2, 0.0), C('h08', -0.3), 'just a share of ', 'the price going up', '')])
quote('h09', quote_scene(['This won’t change a thing.'], 0, 'won’t change a thing', 'Roger Goodell', 'NFL commissioner, on private equity',
                         C('h09', -0.1), C('h09', 1.3), C('h09', 0.8), size=96, role2='nfl.com, August 2024'), C('h09', -0.1), C('h09', 1.3))

# ================= i: the tax =================
P_('i_tax', 'i01', S_('i02', 1, -0.2), None, (1.03, 1.1), caps=[(Wd('i02', 'almost none', -0.1), S_('i02', 1, -0.4), 'almost nothing ', 'you can touch', '')])
P_('i_name', S_('i02', 1, -0.2), 'i03', None, (1.03, 1.08), xf=0.25, caps=[(S_('i02', 1, 0.0), C('i03', -0.3), 'contracts, rights, ', 'a name', '')])
T90, T15y, T96i, T570 = Wd('i03', '90 percent', -0.3), Wd('i03', 'fifteen', -0.2), Wd('i03a', '9.6', -0.2), Wd('i03a', '570', -0.5)
A_('i03', tax_scene(C('i03', -0.2), 'Buying a team, on the tax return', 'an illustration: our arithmetic',
                    [(T90, 'the part that can be written off', 'about 90%'), (T15y, 'written off over', '15 years'),
                     (T96i, 'on a team bought for', '$9.6B'), (T570, 'the deduction, every year', 'more than $570M')],
                    years=(T15y, T15y + 2.4, 15), mark=T570 + 0.5))
SFX.append(('paper', C('i03', -0.2), None)); land(T90); SFX.append(('roll', T15y, T15y + 2.4)); land(T96i); land(T570); SFX.append(('marker', T570 + 0.5, None))
P_('i_real', 'i04', 'i04a', None, (1.03, 1.09), caps=[(C('i04', 0.2), S_('i04', 1, -0.3), 'make money ', 'in the real world', ''), (S_('i04', 1, 0.0), C('i04a', -0.3), 'and lose it ', 'on paper', '')])
P_('i_gb', 'i04a', 'j01', 'Green Bay, Wisconsin', (1.03, 1.1), d1=-0.4, caps=[(S_('i04a', 1, 0.0), C('j01', -0.6), 'the Packers can’t: ', 'nobody bought them', '')])

# ================= j: Green Bay =================
P_('j_back', 'j01', 'j02', None, (1.03, 1.1), d0=-0.4, caps=[(S_('j01', 1, 0.5), C('j02', -0.3), 'what a team is, ', 'without an owner', '')])
T539 = Wd('j02', '539', -0.3)
TERMS = [(S_('j03', 0, 0.5), 'pays no dividend'), (S_('j03', 1, 0.2), 'cannot be traded')]
A_('j02', cert_scene(C('j02', -0.2), [(T539, T539 + 1.1, 0, 539000, fI)], ('the team belongs to about', 'shareholders', C('j02', 0.0)), terms=TERMS,
                     lines=[(S_('j03', 2, 0.1), 'nobody gets rich when the price goes up')]))
SFX.append(('paper', C('j02', -0.2), None)); roll(T539, 1.1); soft(S_('j03', 2, 0.1), 71); lift(TERMS[0][0], 64); lift(TERMS[1][0], 67)
P_('j_300', 'j03a', 'j03b', None, (1.03, 1.1), caps=[(C('j03a', 0.3), S_('j03a', 1, -0.3), 'the last sale of shares, in 2021: ', '$300 each', ''),
                                                     (S_('j03a', 1, 0.0), C('j03b', -0.3), 'the money went into ', 'the stadium', '')])
TV_ = S_('j03b', 1, 0.2)
A_('j03b', cert_scene(C('j03b', -0.2), [(C('j03b', -9), C('j03b', -8), 539000, 539000, fI)], ('the team belongs to about', 'shareholders', C('j03b', -9)),
                      terms=[(C('j03b', -9), TERMS[0][1]), (C('j03b', -9), TERMS[1][1]), (TV_, 'one vote at the annual meeting')], mark=(2, TV_ + 0.5),
                      lines=[(C('j03b', 0.2), 'what a shareholder gets: a certificate')]))
lift(TV_, 69); SFX.append(('marker', TV_ + 0.5, None))
P_('j_slice', 'j04', S_('j04', 1, -0.2), None, (1.03, 1.08), caps=[(C('j04', 0.3), S_('j04', 1, -0.4), 'no slice for ', 'a private equity fund', '')])
P_('j_sold', S_('j04', 1, -0.2), 'j06', None, (1.03, 1.09), xf=0.25, caps=[(S_('j04', 1, 0.0), C('j05', -0.3), 'and they ', 'can’t be sold', '')])
quote('j06', quote_scene(['It’s like other teams kind of have', 'access to this ATM machine', 'that we just don’t have.'], 1, 'ATM machine', 'Ed Policy',
                         'president of the Green Bay Packers', C('j06', -0.1), Wd('j06', 'ATM', 0.1), C('j06', 1.2), size=84, role2='Sports Illustrated, 24 July 2026'),
      C('j06', -0.1), Wd('j06', 'ATM', 0.1))
T701, T132n = Wd('j07', '701', -0.2), Wd('j07a', '132', -0.4)
SBJ = board_scene(C('j07', -0.2), 'GREEN BAY PACKERS', [''],
                  [('the reserve fund', S_('j07', 1, 0.0), [[(T701, T701 + 1.0, 0, 701, m0, True)]]),
                   ('last season, counting|the fund’s investments', S_('j07a', 1, 0.0), [[(T132n, T132n + 0.9, 0, 132.5, lambda v: f'+${v:.1f}M')]])],
                  lines=[(C('j07', 0.3), 'what they have instead: a savings account')], lw=500)
A_('j07', SBJ)
soft(C('j07', 0.3), 62); roll(T701, 1.0); roll(T132n)
P_('j_invest', 'j07a', S_('j07a', 1, -0.2), None, (1.03, 1.08), caps=[(C('j07a', 0.3), S_('j07a', 1, -0.4), 'the fund’s investments ', 'kept the team ahead', '')])
A_(S_('j07a', 1, -0.2), SBJ, new=False)
T211, T62, T39 = Wd('j09', '211', -0.2), Wd('j09', 'to 62', -0.1), Wd('j10', '39', -0.4)
A_('j08', stands_scene(C('j08', -0.2), S_('j09', 0, 1.0), [('local revenue', [(T211, T211 + 0.3, 211, 211, m0), (T62, T62 + 1.1, 211, 62, m0)]),
                                                         ('on operations', [(T39, T39 + 0.8, 0, 38.8, lambda v: f'−${v:.1f}M', True)])],
                       head=('Green Bay, the 2020 season', C('j09', 0.0)), lines=[(S_('j09', 0, 1.6), 'the stadium was almost empty')]))
SFX.append(('roll', S_('j09', 0, 1.0), S_('j09', 0, 2.4))); land(T211); roll(T62, 1.1); roll(T39, 0.8)
A_('j11', cheque_scene(C('j11', -0.2), 'each of 32 teams', [(C('j11', 0.0), C('j11', 0.7), 0, 309, m0)], date='the 2020 season',
                       lines=[(C('j11', 0.9), 'the national check still came')], hot=C('j11', 0.7), **CHK))
SFX.append(('paper', C('j11', -0.2), None)); roll(C('j11', 0.0), 0.7)

# ================= v: the verdict =================
P_('v_take', 'v01', 'v02', None, (1.03, 1.09), d0=-0.4)
P_('v_bill', 'v02', 'v03', None, (1.03, 1.09), caps=[(C('v02', 0.0), S_('v02', 1, -0.3), '', 'several billion dollars', ''), (S_('v02', 1, 0.0), C('v03', -0.3), 'at least ', '30%', ' of it your own')])
TV3 = Wd('v03', '453', -0.2)
A_('v03', cheque_scene(C('v03', -0.2), 'each of 32 teams', [(TV3, TV3 + 0.8, 0, 453, m0)], date='every year',
                       lines=[(Wd('v03', 'the same', -0.1), 'the same as every other owner’s'), (C('v04', 0.1), 'and a payroll that rises as fast as the check does')], **CHK))
roll(TV3, 0.8); soft(C('v04', 0.1), 67)
P_('v_build', 'v05', 'v06', None, (1.03, 1.08), caps=[(C('v05', 0.3), C('v06', -0.3), 'a stadium the public ', 'helps to build', '')])
P_('v_even', 'v06', 'v07', 'Green Bay, Wisconsin', (1.03, 1.08), caps=[(Wd('v06', 'the football', -0.1), C('v07', -0.3), 'the football itself can ', 'break even', '')])
P_('v_earn', 'v07', 'v09', None, (1.03, 1.09))
assert G.PM['final'][0] not in PHOTOS
PHOTOS.append(G.PM['final'][0])
add(C('v09', -0.3), final_scene(G.PM['final'][0], G.TITLE, C('v09', -0.3), E_('v09', 0.9), 1.0, 1.1, (0.5, 0.5)), 0.5)

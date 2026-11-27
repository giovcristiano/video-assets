"""The Economics of Owning an NFL Team: the extension, chapters k to r (between chapter j and the verdict).
Imported by nfl.py, which has already set up the house library and the helpers (P_, A_, Wd, PM, FX, formats, SFX).
Drawings: nfl_draw3.py (new) and the film's own nfl_draw.py / nfl_draw2.py (reused with new figures)."""
import sys as _sys
from house import *
import house as Hs
from nfl_draw import *
from nfl_draw2 import *
from nfl_draw3 import *
G = _sys.modules['__main__'] if hasattr(_sys.modules['__main__'], 'P_') else _sys.modules['nfl']
P_, A_, Wd, PHOTOS, SFX, PM, FX = G.P_, G.A_, G.Wd, G.PHOTOS, G.SFX, G.PM, G.FX
m0, m1, B0, B1, B2, fI, usd, const = G.m0, G.m1, G.B0, G.B1, G.B2, G.fI, G.usd, G.const
roll, land, lift, soft = G.roll, G.land, G.lift, G.soft
pct = lambda v: f'{v:.0f}%'
yr_ = lambda v: f'{v:.0f}'


def cue(kind, t, extra=None):
    SFX.append((kind, t, extra))


def quote(t0, fn, t_q, t_mark):
    add(t0, fn, 0.3)
    cue('paper', t_q); cue('marker', t_mark)


# slot -> (photo in nfl/ph/list.tsv or list2.tsv, place label from the notes or None)
# PHOTOS_X_BEGIN
PM.update({
    'k01': ('k10', 'Veterans Stadium, Philadelphia'), 'k02': ('k06', 'Kingdome, Seattle'), 'k04': ('k03', 'U.S. District Courthouse, Minneapolis'),
    'k08': ('k09', 'Giants Stadium, East Rutherford'), 'k09': ('k08', None), 'k11': ('j06', None), 'k13': ('o01', 'SoFi Stadium, Los Angeles'),
    'l01': ('k02', None), 'l05': ('e08', None), 'l06': ('l05', 'Denver, Colorado'), 'l12': ('l01', None), 'l14': ('b05', None), 'l16': ('k01', None),
    'm01': ('j07', None), 'm02': ('m01', 'James A. Byrne U.S. Courthouse, Philadelphia'), 'm05': ('m02', 'James A. Byrne U.S. Courthouse, Philadelphia'),
    'm05a': ('m04', None), 'm08b': ('m03', None), 'm11': ('c14', None),
    'n01': ('j01', None), 'n03': ('n14', 'Las Vegas'), 'n06': ('n12', None), 'n07a': ('r06', None), 'n07b': ('r07', None),
    'n08': ('n06', 'Estadio Azteca, Mexico City'), 'n10a': ('n02', 'Tottenham Hotspur Stadium, London'), 'n11': ('n05', 'Allianz Arena, Munich'),
    'o01': ('r02', None), 'o03': ('o03', 'SoFi Stadium, Los Angeles'), 'o06': ('o04', 'Caesars Superdome, New Orleans'), 'o09': ('l03', None),
    'o10': ('l06', None), 'o13': ('g11', 'Hard Rock Stadium'),
    'p01': ('p02', 'Memorial Stadium, Baltimore'), 'p04': ('p13', 'Memorial Stadium, Baltimore'), 'p05': ('p05', 'Cleveland Stadium, Cleveland'),
    'p07': ('p08', 'Edward Jones Dome, St. Louis'), 'p08': ('f10', 'Hollywood Park, Los Angeles'), 'p12': ('o02', 'SoFi Stadium, Los Angeles'),
    'p13': ('p10', 'Gateway Arch, St. Louis'),
    'q01': ('q03', 'Buffalo City Hall'), 'q02': ('q07', 'Meadowlands, East Rutherford'), 'q03a': ('q06', 'Heinz Field, Pittsburgh'),
    'q07': ('p14', 'Texas Stadium, Irving'), 'q07a': ('c02', 'US Capitol'), 'q11': ('q02', 'Internal Revenue Service Building, Washington'),
    'q12': ('f03', 'Highmark Stadium'),
    'r01': ('r04', 'Lower Manhattan, New York'), 'r03a': ('r01', 'Bank of America Stadium, Charlotte'), 'r05': ('g08', None), 'r07': ('h01', None),
    'm10b': ('a06', None), 'o08': ('o06', 'Superdome, New Orleans'), 'o12': ('f09', None), 'p10': ('p11', 'Old Courthouse, St. Louis'),
    'r11': ('i03', 'New York Stock Exchange'), 'r12': ('r05', 'Lower Manhattan, New York'),
})
FX.update({'n06': dict(z=(1.24, 1.3), f0=(0.7, 0.3)), 'l12': dict(z=(1.06, 1.12), f0=(0.6, 0.45)), 'o10': dict(z=(1.04, 1.1), f0=(0.5, 0.4)),
           'l06': dict(z=(1.06, 1.12), f0=(0.5, 0.35))})
# PHOTOS_X_END


def PX(slot, t0, t1, caps=None, xf=0.35):
    P_(slot, t0, t1, None, (1.03, 1.08), caps=caps, xf=xf)


# ================= k: the labor fights =================
PX('k01', C('k01', -0.3), C('k02', -0.3), caps=[(C('k01', 0.1), C('k02', -0.4), 'now, how that split was ', 'fought for', '')])
PX('k02', C('k02', -0.3), C('k03', -0.25), xf=0.25, caps=[(C('k02', 0.1), C('k03', -0.4), 'for decades, a team could ', 'hold on to its best players', '')])
F87, F93, F11, F20 = 0.1, 0.35, 0.6, 0.9
T87s, T24, TNOD = Wd('k03', 'went on strike', -0.1), Wd('k03', 'After 24', -0.1), Wd('k03', 'With no new', -0.1)
TFA, TSC = Wd('k05', 'Free agency', -0.1), Wd('k05', 'A salary cap', -0.1)
M87 = (C('k03', 0.1), F87, '1987', None, [(T87s, 'a strike'), (T24, '24 days'), (TNOD, 'no new deal')])
M93 = (C('k05', 0.0), F93, '1993', None, [(TFA, 'free agency'), (TSC, 'a salary cap')])
YARD1 = A_(C('k03', -0.25), yardline_scene(C('k03', -0.2), [M87, M93], head=('the labor deals, down the field', C('k03', 0.0)),
                                            lines=[(C('k05', 0.3), 'the players get to move; the owners get a limit')]))
lift(C('k03', 0.1), 62); soft(T87s, 64); soft(T24, 66); soft(TNOD, 67)
PX('k04', C('k04', -0.3), C('k05', -0.3), caps=[(C('k04', 0.2), S_('k04', 1, -0.3), 'so they went ', 'to court', ' instead'),
                                               (S_('k04', 1, 0.0), C('k05', -0.4), '1992: a jury in Minneapolis ', 'strikes down', ' the owners’ system')])
A_(C('k05', -0.3), YARD1, new=False)
lift(C('k05', 0.0), 66); soft(TFA, 69); soft(TSC, 71)
T346, T301 = Wd('k06', '34.6', -0.2), Wd('k07', 'almost nine', -0.1)
A_('k06', board_scene(C('k06', -0.2), 'THE SALARY CAP, FOR EACH TEAM', ['1994', 'this season'],
                      [('the cap', C('k06', 0.0), [[(T346, T346 + 0.9, 0, 34.6, m1)], [(T301, T301 + 0.9, 0, 301.2, m1, True)]])],
                      lines=[(C('k06', 0.2), 'the first cap'), (C('k07', 0.3), 'almost nine times as much'), (S_('k07', 1, 0.0), 'our arithmetic')], lw=300))
roll(T346); roll(T301); soft(C('k06', 0.2), 62)
PX('k08', C('k08', -0.3), C('k09', -0.3), caps=[(C('k08', 0.1), S_('k08', 1, -0.3), '2008: the owners ', 'opt out', ' of the deal'),
                                               (S_('k08', 1, 0.0), C('k09', -0.4), 'their costs, they said, were ', 'too high', '')])
PX('k09', C('k09', -0.3), C('k10', -0.3), caps=[(C('k09', 0.1), S_('k09', 1, -0.3), '2011: the players are ', 'locked out', ' for four and a half months'),
                                               (S_('k09', 1, 0.0), C('k10', -0.4), 'the longest stoppage in ', 'the league’s history', '')])
T47, T1019, T48, T17 = Wd('k10', '47', -0.2), Wd('k11', '1,019', -0.2), Wd('k12', '48', -0.2), Wd('k12', 'a 17th', -0.1)
M87b = (C('k10', -9), F87, '1987', None, M87[4])
M93b = (C('k10', -9), F93, '1993', None, M93[4])
M11 = (C('k10', 0.0), F11, '2011', [(T47, T47 + 0.8, 0, 47, pct)], [(C('k10', 0.3), 'before:'), (C('k10', 0.4), 'nearly 50-50'), (S_('k10', 2, 0.0), 'for ten years')])
M20 = (S_('k11', 1, 0.0), F20, '2020', [(T48, T48 + 0.8, 0, 48, pct, True)], [(T1019, 'approved'), (T1019 + 0.1, '1,019 to 959'), (T17, 'and a 17th game')])
YARD2 = A_(C('k10', -0.3), yardline_scene(C('k10', -0.25), [M87b, M93b, M11, M20], head=('the labor deals, down the field', C('k10', -9)),
                                           lines=[(S_('k10', 1, 0.0), 'the players’ share of the money')], name='yardlines2'))
lift(C('k10', 0.0), 64); roll(T47, 0.8); soft(S_('k10', 2, 0.0), 67)
PX('k11', C('k11', -0.3), S_('k11', 1, -0.2), caps=[(C('k11', 0.1), S_('k11', 1, -0.3), 'the next deal: ', '2020', '')])
A_(S_('k11', 1, -0.2), YARD2, new=False)
lift(S_('k11', 1, 0.0), 68); soft(T1019, 69); roll(T48, 0.8); soft(T17, 72)
PX('k13', C('k13', -0.3), C('l01', -0.4), caps=[(C('k13', 0.1), S_('k13', 1, -0.3), 'one more game ', 'to sell', ''),
                                               (S_('k13', 1, 0.0), C('l01', -0.6), 'and one more point of the money ', 'to pay for it', '')])

# ================= l: how the cap really works =================
TL2 = S_('l02', 1, -0.2)
PX('l01', C('l01', -0.4), TL2, caps=[(C('l01', 0.1), C('l02', -0.3), 'the cap ', 'isn’t quite what it looks like', ''),
                                     (C('l02', 0.0), TL2 - 0.2, 'a signing bonus is ', 'paid up front', '')])
TSPL, TFLY = Wd('l02', 'spread', -0.1), S_('l02', 2, 0.0)
TB50, TB10 = Wd('l03', '50 million', -0.2), Wd('l03', '10 million', -0.2)
TCUT, TTEAR, TDROP, TDEAD = Wd('l04', 'after two', -0.1), Wd('l04', 'and the 30', -0.2), Wd('l04', 'lands on', -0.3), Wd('l04', 'at once', -0.3)
A_(TL2, contract_scene(TL2 + 0.05, dict(name='a player', sub='an illustration', t_name=TL2, rows=[(TL2 + 0.2, 'length of the deal', 'five seasons')], t_tear=TTEAR),
                       prorate=dict(n=5, bonus='$50M', t_bonus=TB50, t_split=TSPL, t_fly=TFLY, t_per=TB10, per='$10M', t_cut=TCUT, t_drop=TDROP,
                                    dead=(TDEAD, '$30M', 'left over:|on the cap at once'), played=(TCUT + 0.2, 'two seasons played')),
                       head=('a signing bonus, on the cap', TL2 + 0.2),
                       lines=[(TSPL + 0.2, 'spread across the contract: up to five seasons'), (TB10 + 0.2, '$10 million a season (our arithmetic)'),
                              (TTEAR + 0.3, 'cut after two seasons (our arithmetic)')]))
cue('paper', TL2 + 0.05); lift(TSPL, 62); SFX.append(('roll', TFLY, TFLY + 1.4)); land(TB50); soft(TB10, 66)
lift(TCUT, 64); cue('paper', TTEAR); SFX.append(('roll', TDROP, TDROP + 1.0)); land(TDEAD)
PX('l05', C('l05', -0.3), C('l06', -0.3), caps=[(C('l05', 0.0), S_('l05', 1, -0.3), 'that’s called ', 'dead money', ''),
                                               (S_('l05', 1, 0.0), C('l06', -0.4), 'cap space spent on ', 'a player who’s gone', '')])
TL6 = S_('l06', 1, -0.2)
PX('l06', C('l06', -0.3), TL6, caps=[(C('l06', 0.1), TL6 - 0.2, '2022: the Denver Broncos ', 'trade for a quarterback', '')])
T5Y, T2426, TGO = Wd('l06', 'five-year', -0.2), Wd('l06', '242.6', -0.2), Wd('l07', 'let him go', -0.1)
T85, T405 = Wd('l08', '85 million', -0.2), Wd('l09', '40.5', -0.2)
A_(TL6, contract_scene(TL6 + 0.05, dict(name='Russell Wilson', sub='Denver Broncos', t_name=TL6, title='QUARTERBACK',
                                        rows=[(T5Y, 'length of the deal', 'five years'), (T2426, 'total value', [(T2426, T2426 + 1.0, 0, 242.6, m1)])], t_tear=TGO),
                       stacks=[(T85 - 0.7, 'Denver Broncos|Russell Wilson, 2024', [(T85, T85 + 0.9, 0, 85, m0, True)], 85 * 4.6, True),
                               (C('l09', 0.2), 'Atlanta Falcons|after trading Matt Ryan', [(T405, T405 + 0.8, 0, 40.5, m1)], 40.5 * 4.6, False)],
                       head=('the biggest dead money, on the cap', T85 - 0.7),
                       lines=[(C('l07', 0.0), 'two seasons later: let go'), (S_('l08', 1, 0.0), 'more than the next two biggest cases put together'),
                              (C('l09', 0.0), 'the record before')], name='contract2'))
cue('paper', TL6 + 0.05); roll(T2426, 1.0); cue('paper', TGO); roll(T85); lift(C('l09', 0.2), 66); roll(T405, 0.8)
TQB, T439, TK, T66 = Wd('l11', 'for a quarterback', -0.2), Wd('l11', '43.9', -0.2), Wd('l11', 'For a kicker', -0.1), Wd('l11', '6.6', -0.2)
TL12 = SE_('l11', 1, 0.25)
A_('l10', ftag_scene(C('l10', -0.2), [(TQB, 'quarterback', [(T439, T439 + 0.9, 0, 43.9, m1)], 'one year: almost'),
                                      (TK, 'kicker', [(T66, T66 + 0.8, 0, 6.6, m1)], 'one year: just over')],
                     head=('the franchise tag', C('l10', 0.0)),
                     lines=[(S_('l10', 1, 0.0), 'one player kept off the open market, for a year, at a set price'), (C('l11', 0.0), 'this year')]))
lift(TQB, 64); roll(T439); lift(TK, 67); roll(T66, 0.8)
TSAM, T78 = Wd('l13', 'Sam Bradford', -0.2), Wd('l13', '78 million', -0.2)
PX('l12', TL12, TSAM - 0.2, caps=[(C('l12', 0.0), C('l13', -0.3), 'the cheapest players of all: ', 'the new ones', ''),
                                  (C('l13', 0.0), TSAM - 0.4, '2010: ', 'the first pick', ' in the draft')])
TNEW, T22, TWARD, T48w = Wd('l14', 'Cam Newton', -0.2), Wd('l14', '22 million', -0.2), Wd('l15', 'Cam Ward', -0.2), Wd('l15', '48 million', -0.2)
TSCALE = S_('l14', 1, -0.2)
ROOK = A_(TSAM - 0.2, rookie_scene(TSAM - 0.15, [(TSAM - 0.15, 450, '2010', 'Sam Bradford', [(T78, T78 + 1.0, 0, 78, m0)], 'over six years', TSAM),
                                                  (TNEW, 1060, '2011', 'Cam Newton', [(T22, T22 + 0.8, 0, 22, m0)], 'over four years', TNEW),
                                                  (TWARD, 1490, 'last year', 'Cam Ward', [(T48w, T48w + 0.9, 0, 48, m0, True)], 'over four years', TWARD)],
                                   divider=(TSCALE, 760, 'the 2011 deal:|a rookie wage scale'), head=('the first pick in the draft, signing', TSAM),
                                   lines=[(S_('l15', 1, 0.0), 'fifteen years on, still well short of 2010')]))
lift(TSAM, 62); roll(T78, 1.0)
PX('l14', C('l14', -0.3), TSCALE, caps=[(C('l14', 0.1), TSCALE - 0.3, 'the 2011 deal brings in ', 'a rookie wage scale', '')])
A_(TSCALE, ROOK, new=False)
soft(TSCALE + 0.2, 64); lift(TNEW, 66); roll(T22, 0.8); lift(TWARD, 69); roll(T48w); soft(S_('l15', 1, 0.0), 72)
PX('l16', C('l16', -0.3), C('m01', -0.4), caps=[(C('l16', 0.1), S_('l16', 1, -0.3), 'the rules decide ', 'what a player costs', ''),
                                               (S_('l16', 1, 0.0), C('m01', -0.6), 'long before ', 'the player does', '')])

# ================= m: the concussion bill =================
PX('m01', C('m01', -0.4), C('m02', -0.3), caps=[(C('m01', 0.1), C('m02', -0.4), 'some costs arrive ', 'long after the final whistle', '')])
PX('m02', C('m02', -0.3), C('m03', -0.3), caps=[(C('m02', 0.1), C('m03', -0.4), 'August 2013: a deal with former players over ', 'brain injuries', '')])
T675, TREJ, TLIFT = Wd('m03', '675', -0.2), C('m04', 0.2), S_('m04', 1, 0.3)
T20K, T65 = Wd('m05', 'more than 20,000', -0.1), Wd('m05', '65 years', -0.2)
TM5 = S_('m05', 1, -0.2)
CASE = dict(court='UNITED STATES DISTRICT COURT, EASTERN DISTRICT OF PENNSYLVANIA', case='In re: National Football League Players’|Concussion Injury Litigation')
PAGE1 = dict(CASE, kind='SETTLEMENT AGREEMENT',
             rows=[(C('m03', 0.0), 'damages: capped at', '$675M', TLIFT, 'no cap'),
                   (T20K, 'former players covered: more than', '20,000', None, None),
                   (T65, 'it runs for', '65 years', None, None)],
             stamps=[(TREJ, TM5, 'TURNED DOWN', None), (TM5 + 0.15, None, 'FINAL APPROVAL', 'APRIL 2015')])
TM6 = C('m06', -0.25)
PAGE2 = dict(CASE, kind='MONETARY AWARD GRID',
             rows=[(Wd('m06', 'up to 5', -0.3), 'Lou Gehrig’s disease (ALS)', 'up to $5M', None, None),
                   (Wd('m06', 'up to 3', -0.3), 'dementia', 'up to $3M', None, None),
                   (Wd('m06', 'up to 4', -0.3), 'a death linked to CTE', 'up to $4M', None, None)])
ORDER = A_('m03', court_scene(C('m03', -0.2), [(C('m03', -0.2), PAGE1), (TM6, PAGE2)], head=('the settlement with former players', C('m03', 0.0)),
                              lines=[(S_('m04', 1, 0.2), 'the league lifted the cap'), (C('m05a', 0.0), 'announced with a ceiling; it ended up with none'),
                                     (Wd('m06', 'the brain disease', -0.1), 'CTE: the brain disease found in former players')]))
cue('paper', C('m03', -0.2)); land(T675); land(TREJ); cue('marker', TLIFT)
PX('m05', C('m05', -0.3), TM5, caps=[(C('m05', 0.1), TM5 - 0.3, 'April 2015: Judge Anita Brody gives ', 'final approval', '')])
A_(TM5, ORDER, new=False)
land(TM5 + 0.15); lift(T20K, 66); lift(T65, 69)
PX('m05a', C('m05a', -0.3), TM6, caps=[(C('m05a', 0.0), S_('m05a', 1, -0.3), 'announced ', 'with a ceiling', ''),
                                       (S_('m05a', 1, 0.0), TM6 - 0.2, 'it ended up ', 'with none', '')])
A_(TM6, ORDER, new=False)
cue('paper', TM6); lift(Wd('m06', 'up to 5', -0.3), 64); lift(Wd('m06', 'up to 3', -0.3), 66); lift(Wd('m06', 'up to 4', -0.3), 69)
T1B, T155, T162 = Wd('m07', 'nearly a billion', -0.1), Wd('m08', '1.55', -0.2), Wd('m08a', '1.62', -0.2)
A_('m07', board_scene(C('m07', -0.2), 'THE CONCUSSION SETTLEMENT', [''],
                      [('expected to cost,|at the time: nearly', C('m07', 0.0), [[(T1B, T1B + 0.5, 1, 1, B0)]]),
                       ('paid out|so far', C('m08', 0.0), [[(T155, T155 + 0.9, 0, 1.55, B2, True)]]),
                       ('the awards it owes|so far', S_('m08a', 1, 0.0), [[(T162, T162 + 0.9, 0, 1.62, B2)]])],
                      lines=[(C('m08', 0.3), 'by the administrator’s own count'), (C('m08a', 0.0), 'more than 20,000 have registered with the program')], lw=500))
soft(C('m07', 0.0), 62); land(T1B); soft(C('m08', 0.0), 65); roll(T155); soft(S_('m08a', 1, 0.0), 68); roll(T162)
PX('m08b', C('m08b', -0.3), C('m09', -0.3), caps=[(C('m08b', 0.1), C('m09', -0.4), 'by one report in 2024: about ', '4%', ' of what had been paid went to lawyers’ fees')])
T48m = Wd('m09', 'a little over 48', -0.1)
A_('m09', cheques32_scene(C('m09', -0.2), C('m09', 0.2), head=('shared 32 ways, each team: a little over', C('m09', 0.0)),
                          counter=(T48m + 0.3, T48m + 1.2, 0, 48, m0),
                          lines=[(S_('m09', 1, 0.0), 'our arithmetic'), (C('m10', 0.0), 'about a tenth of one season’s television check'),
                                 (S_('m10', 1, 0.0), 'paid out since the program began in 2017')]))
TM10 = S_('m10', 1, -0.2)
PX('m10b', TM10, C('m11', -0.3), caps=[(S_('m10', 1, 0.0), C('m11', -0.4), 'paid out since the program began in ', '2017', '')])
SFX.append(('roll', C('m09', 0.2), C('m09', 1.7))); roll(T48m + 0.3, 0.9); soft(C('m10', 0.0), 67)
PX('m11', C('m11', -0.3), C('n01', -0.4), caps=[(C('m11', 0.1), S_('m11', 1, -0.3), 'the money is ', 'real', ''),
                                               (S_('m11', 1, 0.0), C('n01', -0.6), 'next to the check, ', 'it’s small', '')])

# ================= n: the rest of the shared business =================
PX('n01', C('n01', -0.4), C('n02', -0.3), caps=[(C('n01', 0.1), C('n02', -0.4), 'television isn’t the only thing the league ', 'sells as one', '')])
T27s = Wd('n02', '2.7 billion', -0.2)
A_('n02', sideline_scene(C('n02', -0.2), S_('n02', 1, 0.0), [(T27s, T27s + 1.0, 0, 2.7, B1)], 'the teams’ sponsors, last season: by one count',
                         tag=(S_('n02', 2, 0.0), '+8%'), head=('the boards along the sideline', C('n02', 0.0))))
SFX.append(('roll', S_('n02', 1, 0.0), S_('n02', 1, 2.2))); roll(T27s, 1.0); land(S_('n02', 2, 0.0))
TODD = S_('n03', 2, -0.25)
PX('n03', C('n03', -0.3), TODD, caps=[(C('n03', 0.1), TODD - 0.2, '2021: the league’s first ', 'sportsbook partners', '')])
TN1 = [Wd('n03', 'Caesars', -0.1), Wd('n03', 'DraftKings', -0.1), Wd('n03', 'FanDuel', -0.1)]
TN2 = [Wd('n05', 'DraftKings', -0.1), Wd('n05', 'FanDuel', -0.1), Wd('n05', 'Fanatics', -0.1)]
A_(TODD, odds_scene(TODD + 0.05, [(TODD + 0.05, '2021', list(zip(TN1, ('Caesars', 'DraftKings', 'FanDuel'))),
                                   (Wd('n04', 'Worth', -0.1), 'five-year deals, by one report: just under', '$1B')),
                                  (C('n05', 0.0), 'this August', list(zip(TN2, ('DraftKings', 'FanDuel', 'Fanatics'))),
                                   (S_('n05', 2, 0.0), 'the price', 'not disclosed'))]))
for i, tt in enumerate(TN1):
    lift(tt, 62 + 2 * i)
land(Wd('n04', 'Worth', -0.1))
for i, tt in enumerate(TN2):
    lift(tt, 66 + 2 * i)
land(S_('n05', 2, 0.0))
TJ = S_('n06', 1, 0.1)
PX('n06', C('n06', -0.3), TJ, caps=[(C('n06', 0.0), TJ - 0.2, 'Fanatics: better known for ', 'selling jerseys', '')])
T320, T27b = Wd('n06', '320', -0.2), Wd('n06', '27 billion', -0.2)
A_(TJ, jersey_scene(TJ + 0.05, [(T320 - 0.3, 'the league put in, 2022', [(T320, T320 + 0.9, 0, 320, m0)]),
                                 (S_('n06', 2, 0.0), 'at a value, for the company, of', [(T27b, T27b + 0.8, 0, 27, B0)])],
                    head=('Fanatics', TJ + 0.1)))
roll(T320); roll(T27b, 0.8)
TN7 = S_('n07', 1, -0.2)
PX('n07a', C('n07', -0.3), TN7, caps=[(C('n07', 0.1), TN7 - 0.2, 'since 2013, the owners have run ', 'a fund of their own', '')])
PX('n07b', TN7, C('n08', -0.3), xf=0.25, caps=[(S_('n07', 1, 0.0), S_('n07', 2, -0.3), 'it’s called ', '32 Equity', ''),
                                              (S_('n07', 2, 0.0), C('n08', -0.4), 'put in by the end of 2022: ', '$256 million', '')])
TPASS = S_('n09', 1, -0.2)
PX('n08', C('n08', -0.3), TPASS, caps=[(C('n08', 0.0), C('n09', -0.3), 'then there’s ', 'the rest of the world', ''),
                                       (C('n09', 0.1), TPASS - 0.2, 'Mexico City, 2005: the first regular-season game ', 'abroad', '')])
T62, T9 = Wd('n09', '62', -0.2), Wd('n10', 'nine', -0.2)
TS7 = S_('n10', 1, 0.0)
TAU, TBR = Wd('n10', 'Australia', -0.1), Wd('n10', 'Brazil', -0.1)
STAMPS = [(TS7 + 0.12 * i, nm) for i, nm in enumerate(('MEXICO', 'U.K.', 'GERMANY', 'SPAIN', 'FRANCE'))] + [(TAU, 'AUSTRALIA'), (TBR, 'BRAZIL')]
TN10A = S_('n10a', 1, -0.2)
PASS = A_(TPASS, passport_scene(TPASS + 0.05, (TPASS + 0.1, 'MEXICO CITY', '2005'), (TPASS + 0.3, [(T62, T62 + 0.9, 0, 62, yr_)], 'regular-season games abroad,|before this season'),
                                (C('n10', 0.0), [(T9, T9 + 0.5, 0, 9, yr_)], 'games this season'), STAMPS,
                                head=('the league’s road games', TPASS + 0.1),
                                lines=[(TS7, 'in seven countries'), (TN10A + 0.1, 'all 32 teams now take part'), (S_('n10a', 2, 0.0), 'across more than 20 markets')]))
land(TPASS + 0.1); roll(T62); roll(T9, 0.5)
for i, (tt, nm) in enumerate(STAMPS):
    if i in (0, 5, 6):
        land(tt)
PX('n10a', C('n10a', -0.3), TN10A, caps=[(C('n10a', 0.1), TN10A - 0.2, 'since 2022: teams get ', 'marketing rights in other countries', '')])
A_(TN10A, PASS, new=False)
soft(TN10A + 0.1, 67); soft(S_('n10a', 2, 0.0), 71)
PX('n11', C('n11', -0.3), C('o01', -0.6), caps=[(C('n11', 0.1), S_('n11', 1, -0.3), 'more games, in ', 'more places', ''),
                                               (S_('n11', 1, 0.0), C('o01', -0.8), 'for the same 32 teams, ', 'and no more', '')])

# ================= o: the building =================
TTK = C('o02', 0.6)
PX('o01', C('o01', -0.6), TTK, caps=[(C('o01', 0.0), TTK - 0.2, 'now look at ', 'game day', '')])
T136 = Wd('o02', '136', -0.2)
A_(TTK, ticket_scene(TTK + 0.05, [(T136, T136 + 1.0, 0, 136.38, lambda v: f'${v:.2f}')], rows=[(TTK + 0.2, 'the average NFL ticket'), (TTK + 0.4, 'the 2024 season')],
                     tag=(S_('o02', 1, 0.0), 'up 12.2% in a year'), head=('game day', TTK + 0.1)))
cue('paper', TTK + 0.05); roll(T136, 1.0); land(S_('o02', 1, 0.0))
TNM = S_('o04', 1, -0.2)
PX('o03', C('o03', -0.3), TNM, caps=[(C('o03', 0.0), C('o04', -0.3), 'and then there’s ', 'the name on the building', ''),
                                     (C('o04', 0.1), TNM - 0.2, 'SoFi Stadium, Los Angeles: a naming deal for ', '20 years', '')])
T400, T600 = Wd('o05', 'about 400', -0.2), S_('o05', 1, 0.0)
TSD = S_('o06', 1, -0.2)
T138, T69 = Wd('o06', '138', -0.2), Wd('o07', '6.9', -0.2)
NAME = A_(TNM, namesign_scene(TNM + 0.05, TNM + 0.1, [(TNM + 0.1, 'THE PRICE', 'not disclosed', 'twenty years'), (T400, 'SOME REPORTS', 'about $400M', ''),
                                                       (T600, 'OTHERS', 'more than $600M', ''),
                                                       (T138 - 0.1, 'THE PRICE', '$138M', 'over 20 years'), (C('o07', 0.0), 'A YEAR', '$6.9M', 'our arithmetic')],
                              years=(Wd('o06', 'over 20', -0.1), Wd('o06', 'over 20', 1.9), 20), head=('the name on the building', TNM + 0.1),
                              lines=[(S_('o04', 2, 0.0), 'for a stadium expected to cost just under $5 billion'), (TSD + 0.1, 'the Caesars Superdome, New Orleans'),
                                     (C('o08', 0.0), 'the lease gives the team the naming rights'), (S_('o08', 1, 0.0), 'so Caesars pays the team directly'),
                                     (S_('o08', 2, 0.0), 'and the money goes into the stadium')]))
lift(TNM + 0.1, 62); land(TNM + 0.1); land(T400); land(T600)
TO8 = S_('o08', 1, -0.2)
PX('o08', TO8, C('o09', -0.3), caps=[(S_('o08', 1, 0.0), S_('o08', 2, -0.3), 'so Caesars pays ', 'the team directly', ''),
                                     (S_('o08', 2, 0.0), C('o09', -0.4), 'and the money goes ', 'into the stadium', '')])
PX('o06', C('o06', -0.3), TSD, caps=[(C('o06', 0.1), TSD - 0.2, 'New Orleans: Caesars buys ', 'the name on the Superdome', '')])
A_(TSD, NAME, new=False)
land(T138 - 0.1); SFX.append(('roll', Wd('o06', 'over 20', -0.1), Wd('o06', 'over 20', 1.9))); land(C('o07', 0.0)); soft(C('o08', 0.0), 66)
TCOST = Wd('o10', 'It cost', -0.3)
PX('o09', C('o09', -0.3), C('o10', -0.3), caps=[(C('o09', 0.1), C('o10', -0.4), 'buildings ', 'the fans never see', '')])
PX('o10', C('o10', -0.3), TCOST, xf=0.25, caps=[(C('o10', 0.2), TCOST - 0.2, 'Jacksonville, 2023: a practice facility of ', '125,000 square feet', '')])
T120, TBRO, T320k, T175 = Wd('o10', '120', -0.2), Wd('o11', 'The Broncos', -0.1), Wd('o11', '320,000', -0.2), Wd('o11', '175', -0.2)
A_(TCOST, board_scene(TCOST + 0.05, 'BUILDINGS THE FANS NEVER SEE', ['square feet', 'cost'],
                      [('Jacksonville Jaguars,|practice facility, 2023', TCOST + 0.1, [[(TCOST + 0.1, TCOST + 0.2, 125000, 125000, fI)], [(T120, T120 + 0.8, 0, 120, m0)]]),
                       ('Denver Broncos,|headquarters, this season', TBRO, [[(T320k, T320k + 0.9, 0, 320000, fI)], [(T175, T175 + 0.8, 0, 175, m0, True)]])],
                      lines=[(Wd('o11', 'Paid for', -0.1), 'paid for entirely by the owners')], lw=500))
roll(T120, 0.8); soft(TBRO, 64); roll(T320k); roll(T175, 0.8); soft(C('o12', 0.0), 69)
TO13 = S_('o13', 1, -0.2)
PX('o12', C('o12', -0.3), TO13, caps=[(C('o12', 0.0), C('o13', -0.3), 'none of it counts ', 'against the cap', ''),
                                      (C('o13', 0.0), TO13 - 0.2, 'a stadium is ', 'a business of its own', '')])
PX('o13', TO13, C('p01', -0.4), xf=0.25, caps=[(S_('o13', 1, 0.0), C('p01', -0.6), 'sold ', 'twenty years at a time', '')])

# ================= p: relocation as leverage =================
PX('p01', C('p01', -0.4), C('p02', -0.3), caps=[(C('p01', 0.1), C('p02', -0.4), 'behind every stadium deal: ', 'the oldest threat', ' in the league')])
A_('p02', trucks_scene(C('p02', -0.2), C('p03', -0.3), sign=(Wd('p03', 'Indianapolis', -0.4), 'INDIANAPOLIS'), dawn=C('p03', -0.2),
                       date=(C('p02', 0.0), 'the night of March 28, 1984'), building='the Baltimore Colts’ training complex',
                       lines=[(Wd('p02', 'moving vans', 0.0), 'moving vans pull up'), (C('p03', 0.1), 'by morning, the team is on its way')]))
soft(C('p02', 0.0), 60); SFX.append(('roll', C('p03', -0.3), C('p03', 2.4))); land(Wd('p03', 'Indianapolis', -0.4))
PX('p04', C('p04', -0.3), C('p05', -0.3), caps=[(C('p04', 0.1), C('p05', -0.4), 'Maryland’s lawmakers were close to giving Baltimore ', 'the power to seize the team', '')])
PX('p05', C('p05', -0.3), C('p06', -0.3), caps=[(C('p05', 0.1), C('p06', -0.4), '1995: the Browns’ owner, Art Modell, announces a move to ', 'Baltimore', '')])
TWENT = S_('p06', 1, 0.0)
A_('p06', trucks_scene(C('p06', -0.2), TWENT, sign=(TWENT + 0.3, 'BALTIMORE'), dawn=C('p06', -0.2), date=(C('p06', 0.0), 'Cleveland, 1995'),
                       building='the Cleveland Browns',
                       crates=[(Wd('p06', 'name', -0.1), 'the name'), (Wd('p06', 'colors', -0.1), 'the colors'), (Wd('p06', 'records', -0.1), 'the records')],
                       lines=[(C('p06', 0.1), 'Cleveland fought it'), (TWENT + 0.1, 'the team went; these stayed behind'), (S_('p06', 2, 0.0), 'officially: a deactivation'),
                              (S_('p06', 3, 0.0), '1999: a new Browns team')], name='trucks2'))
SFX.append(('roll', TWENT, TWENT + 3.0)); land(TWENT + 0.3)
for i, k_ in enumerate(('name', 'colors', 'records')):
    lift(Wd('p06', k_, -0.1), 64 + 2 * i)
soft(S_('p06', 3, 0.0), 71)
PX('p07', C('p07', -0.3), C('p08', -0.3), caps=[(C('p07', 0.1), C('p08', -0.4), '1995: the Rams leave Los Angeles for ', 'St. Louis', '')])
PX('p08', C('p08', -0.3), C('p09', -0.3), caps=[(C('p08', 0.1), C('p09', -0.4), 'January 2016: the owners vote to ', 'let them move back', '')])
TSUE = [Wd('p09', 'The city', -0.1), Wd('p09', 'the county', -0.1), Wd('p09', 'the authority', -0.1)]
PAGE_SL = dict(court='A LAWSUIT, FILED IN 2017', case='St. Louis v. the Rams and the league', kind='THE PLAINTIFFS',
               rows=[(TSUE[0], 'the City of St. Louis', None, None, None), (TSUE[1], 'St. Louis County', None, None, None),
                     (TSUE[2], 'the authority that ran its stadium', None, None, None), (C('p10a', 0.0), 'trial set for', 'January 10', None, None)])
ORD2 = A_('p09', court_scene(C('p09', -0.2), [(C('p09', -0.2), PAGE_SL)], head=('St. Louis sued', C('p09', 0.0)),
                             lines=[(C('p10a', 0.0), 'the case had been set to go to trial')], name='order2'))
TP10A = C('p10a', -0.3)
PX('p10', C('p10', -0.3), TP10A, caps=[(C('p10', 0.1), S_('p10', 1, -0.3), 'the claim: by 2013 they knew ', 'the Rams planned to leave', ''),
                                       (S_('p10', 1, 0.0), TP10A - 0.2, 'and had ', 'denied it', '')])
A_(TP10A, ORD2, new=False)
cue('paper', C('p09', -0.2))
for i, tt in enumerate(TSUE):
    lift(tt, 62 + 2 * i)
land(C('p10a', 0.0))
T790 = Wd('p11', '790', -0.2)
A_('p11', cheque_scene(C('p11', -0.2), 'St. Louis', [(T790, T790 + 1.0, 0, 790, m0)], memo='to settle the lawsuit', title='the league and the Rams’ owner',
                       date='November 2021', lines=[(C('p11', 0.2), 'weeks before the trial')], name='cheque_stl'))
cue('paper', C('p11', -0.2)); roll(T790, 1.0)
TP13 = S_('p13', 1, -0.2)
PX('p12', C('p12', -0.3), TP13, caps=[(C('p12', 0.0), C('p13', -0.3), 'the Rams stayed in ', 'Los Angeles', ''), (C('p13', 0.0), TP13 - 0.2, 'a city can’t ', 'keep a team', '')])
PX('p13', TP13, C('q01', -0.4), xf=0.25, caps=[(S_('p13', 1, 0.0), C('q01', -0.6), 'it can only ', 'send the bill', '')])

# ================= q: what the public gets back =================
PX('q01', C('q01', -0.4), C('q02', -0.3), caps=[(C('q01', 0.1), S_('q01', 1, -0.3), 'the question economists ', 'keep asking', ''),
                                               (S_('q01', 1, 0.0), C('q02', -0.4), 'what does ', 'the public', ' get back?')])
PX('q02', C('q02', -0.3), C('q03', -0.3), caps=[(C('q02', 0.2), S_('q02', 1, -0.3), 'three economists reviewed ', 'more than 130 studies', ''),
                                               (S_('q02', 1, 0.0), C('q03', -0.4), 'covering ', 'more than 30 years', '')])
T33 = Wd('q03', '33 billion', -0.2)
A_('q03', bowl_scene(C('q03', -0.2), build=C('q03', 0.0), public=(T33, 20), phases=[(T33, T33 + 1.0, 0, 33, B0)],
                     flines=[(T33 + 0.3, 'into major-league venues, 1970 to 2020')], head=('state and local governments', C('q03', 0.1)), name='bowl_public'))
SFX.append(('roll', C('q03', 0.0), C('q03', 1.3))); roll(T33, 1.0); soft(T33 + 0.3, 67)
TPIE = C('q04', -0.3)
PX('q03a', C('q03a', -0.3), TPIE, caps=[(C('q03a', 0.1), TPIE - 0.2, 'about ', '$660 million a year', ', on average (our arithmetic)')])
T73 = Wd('q04', '73', -0.4)
A_(TPIE, pie_scene(TPIE + 0.05, (T73, 0.73, T73 + 0.6, (1220, 470)),
                   [(C('q04', 0.0), None, 330, [('the typical public share', 38, 'cream', F5, False), ('of the cost', 38, 'cream', F5, False)]),
                    (T73, None, 450, [('73%', 120, 'acc', F7, True)])],
                   head=('one venue, all of its cost', TPIE + 0.1), lines=[(C('q04a', 0.0), 'for the typical venue, the public paid for most of it')]))
SFX.append(('roll', T73, T73 + 1.2)); land(T73 + 0.6); soft(C('q04a', 0.0), 70)
TQ6 = C('q06', -0.1)
quote(C('q05', -0.3), quote_scene(['…very limited economic impacts', 'of professional sports teams', 'and stadiums'], 0, 'very limited economic impacts',
                                  'John Charles Bradbury, Dennis Coates and Brad Humphreys', 'economists, their summary of the newest research',
                                  TQ6, Wd('q06', 'economic impacts', 0.2), C('q05', 0.2), size=86, role2='Journal of Economic Surveys, 2023'),
      TQ6, Wd('q06', 'economic impacts', 0.2))
PX('q07', C('q07', -0.3), C('q07a', -0.3), caps=[(C('q07', 0.1), C('q07a', -0.4), 'even counting civic pride, the gains fall ', 'well short of what the public spends', '')])
PX('q07a', C('q07a', -0.3), C('q08', -0.3), caps=[(C('q07a', 0.1), C('q08', -0.4), 'why do governments ', 'keep paying', ' anyway?')])
T73y, T1942, T2015 = Wd('q08', '73 years', -0.2), Wd('q09', '1942', -0.3), Wd('q09', 'In 2015', -0.1)
TPAY = S_('q11', 2, -0.2)
TAXF = A_('q08', tax_scene(C('q08', -0.2), 'The league office, on federal income tax', 'our arithmetic: 1942 to 2015',
                           [(T73y, 'years exempt from income tax', '73'), (T1942, 'exempt since', '1942'), (T2015, 'gave the exemption up', '2015'),
                            (TPAY + 0.3, 'commissioner’s pay, public', 'no longer')],
                           mark=Wd('q11', 'made public', 0.0), lines=[(S_('q09', 2, 0.0), 'the commissioner wrote to the owners')], name='taxform2'))
cue('paper', C('q08', -0.2)); land(T73y); land(T1942); land(T2015)
TQ10 = C('q10', -0.1)
quote(C('q10', -0.3), quote_scene(['The fact is that', 'the business of the NFL', 'has never been tax exempt.'], 2, 'never been tax exempt', 'Roger Goodell',
                                  'NFL commissioner, in a letter to the owners', TQ10, Wd('q10', 'never been', 0.0), C('q10', 1.0), size=90,
                                  role2='reported by CBS New York, 28 April 2015'),
      TQ10, Wd('q10', 'never been', 0.0))
PX('q11', C('q11', -0.3), TPAY, caps=[(C('q11', 0.1), S_('q11', 1, -0.3), 'the teams had ', 'always paid tax', ''), (S_('q11', 1, 0.0), TPAY - 0.2, 'what changed ', 'was this', '')])
A_(TPAY, TAXF, new=False)
land(TPAY + 0.3); cue('marker', Wd('q11', 'made public', 0.0))
PX('q12', C('q12', -0.3), C('r01', -0.4), caps=[(C('q12', 0.1), S_('q12', 1, -0.3), 'the public helps pay for ', 'the stadium', ''),
                                               (S_('q12', 1, 0.0), C('r01', -0.6), 'it doesn’t get to see ', 'the books', '')])

# ================= r: who is allowed to buy =================
PX('r01', C('r01', -0.4), C('r02', -0.3), caps=[(C('r01', 0.1), S_('r01', 1, -0.3), 'one last question: ', 'who’s allowed to buy?', '')])
T14, T2275, T96r = Wd('r02', '1.4', -0.2), Wd('r03', '2.275', -0.2), Wd('r04', '9.6', -0.2)
LAD2 = A_('r02', ladder2_scene(C('r02', -0.2), [(T14 - 0.6, '2014', 'the Buffalo Bills', 1.4, '$1.4B'), (T2275 - 0.6, '2018', 'the Carolina Panthers', 2.275, '$2.275B'),
                                                (T96r - 0.6, 'this summer', 'the Seattle Seahawks', 9.6, '$9.6B')],
                               head=('what a whole team has sold for', C('r02', 0.0)),
                               lines=[(S_('r03', 1, 0.0), 'a record at the time'), (S_('r04', 1, 0.0), 'almost seven times the Bills’ price, twelve years later'),
                                      (S_('r04', 2, 0.0), 'our arithmetic')]))
SFX.append(('roll', T14 - 0.6, T14 + 0.3)); SFX.append(('roll', T2275 - 0.6, T2275 + 0.3)); SFX.append(('roll', T96r - 0.6, T96r + 0.3)); soft(S_('r03', 1, 0.0), 66)
PX('r03a', C('r03a', -0.3), C('r04', -0.3), caps=[(C('r03a', 0.1), S_('r03a', 1, -0.3), 'and he wasn’t even ', 'the highest bidder', ''),
                                                 (S_('r03a', 1, 0.0), C('r04', -0.4), 'one rival offer, as reported: ', '$2.6 billion', '')])
A_(C('r04', -0.3), LAD2, new=False)
soft(S_('r04', 1, 0.0), 71)
PX('r05', C('r05', -0.3), C('r06', -0.3), caps=[(C('r05', 0.1), S_('r05', 1, -0.3), 'at that price, ', 'the list of buyers is short', ''),
                                               (S_('r05', 1, 0.0), C('r06', -0.4), 'and the league ', 'keeps it short', '')])
T10p, T3 = Wd('r06', 'up to 10', -0.2), S_('r06', 1, 0.0)
PE = (T10p, 30, 66, 'cream', None)
A_('r06', ringx_scene(C('r06', -0.2), [PE, (T3, 30, 40.8, 'acc', None)],
                      [(T10p + 0.3, 56, (1220, 560), 'cream'), (T3 + 0.3, 35, (1220, 800), 'acc')],
                      [(T10p + 0.2, None, 470, [('private equity funds,', 34, 'cream', F5, False), ('between them: up to', 34, 'cream', F5, False), ('10%', 96, 'cream', F7, False)]),
                       (T3 + 0.2, None, 760, [('no single fund: less than', 34, 'cream', F5, False), ('3%', 84, 'acc', F7, True)])],
                      head=('one team, and the money allowed in from outside', C('r06', 0.0))))
SFX.append(('roll', T10p, T10p + 0.7)); land(T3 + 0.2)
PX('r07', C('r07', -0.3), C('r08', -0.3), caps=[(C('r07', 0.1), C('r08', -0.4), 'a fund that buys in has to stay ', 'at least six years', '')])
TSW, TNO, T75, T075 = C('r08', 0.0), Wd('r08', "can't buy", -0.1), Wd('r09', '7.5', -0.2), Wd('r10', 'three quarters', -0.2)
A_('r08', ringx_scene(C('r08', -0.2), [(C('r08', -9), 30, 66, 'cream', T075), (T075, 50, 52.7, 'acc', None)],
                      [(C('r08', -9), 56, (1220, 560), 'cream'), (T075 + 0.3, 51.3, (1220, 820), 'acc')],
                      [(C('r08', -9), None, 470, [('private equity funds,', 34, 'cream', F5, False), ('between them: up to', 34, 'cream', F5, False), ('10%', 96, 'cream', F7, False)]),
                       (TSW, None, 150, [('sovereign wealth funds,', 36, 'cream', F6, False), ('the investment arms of governments', 28, 'dim', F4, False),
                                         ('and pension funds', 36, 'cream', F6, False)]),
                       (TNO, None, 290, [('buying in directly: not allowed', 32, 'dim', F5, False)]),
                       (T75 - 0.2, None, 330, [('through an approved fund:', 32, 'cream', F5, False), ('up to 7.5% of it', 40, 'acc', F6, False)]),
                       (T075, None, 760, [('at most, of a team:', 34, 'cream', F5, False), ('0.75%', 84, 'acc', F7, True), ('our arithmetic', 28, 'dim', F4, False)])],
                      head=('one team, and the money allowed in from outside', C('r08', -9)), name='ring_limits2'))
lift(TSW, 64); land(TNO); lift(T75, 67); land(T075)
PX('r11', C('r11', -0.3), C('r12', 0.5), caps=[(C('r11', 0.1), S_('r11', 1, -0.3), 'the money can come from ', 'almost anywhere', ''),
                                              (S_('r11', 1, 0.0), C('r12', 0.3), 'the control ', 'can’t', '')])
PX('r12', C('r12', 0.5), C('v01', -0.4), xf=0.25, caps=[(C('r12', 0.6), S_('r12', 1, -0.3), 'the league still wants ', 'one face at the top', ''),
                                                       (S_('r12', 1, 0.0), C('v01', -0.6), 'a person, or a family, with ', 'billions of their own', '')])

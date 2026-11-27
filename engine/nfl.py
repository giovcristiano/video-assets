"""The Economics of Owning an NFL Team (NomicsTube, film 10, key `nfl`): the scene list on the house library.
Every figure sits on something from a football team (nfl_draw.py, nfl_draw2.py): the scoreboard, the league's check,
the field cut into shares, the television set, the stadium bowl, the seat license, the sale sign, helmets, the
seating ring, the stock certificate, the tax form, the stands. No bare number cards, no source credits under figures.
usage: nfl.py list | stills <t,t,...> <tag> [cols] | mid [a b] | render <a> <b> <out.mp4> | photos"""
import sys, json, os
sys.path.insert(0, '/tmp/nteco/engine')
import house as Hs
from house import *
Hs.setup('/tmp/nteco/nfl/vo/marks.json', accent='#3FA34D', accent_text='#7BD389', on_accent='#07140A', photo_prefix='nf_')
from nfl_draw import *
from nfl_draw2 import *

DUR = Hs.DUR
TITLE = 'The economics of owning an NFL team'
AL = json.load(open('/tmp/nteco/nfl/vo/align.json'))
PHOTOS = []
SFX = []
ANIM = []          # (start, name) of each business-specific animation, for the report

m0 = lambda v: f'${v:.0f}M'
m1 = lambda v: f'${v:.1f}M'
B0 = lambda v: f'${v:.0f}B'
B1 = lambda v: f'${v:.1f}B'
B2 = lambda v: f'${v:.2f}B'
fI = lambda v: f'{int(round(v)):,}'
usd = lambda v: f'${int(round(v)):,}'
const = lambda s: (lambda v: s)


# slot -> (photo in nfl/ph/list.tsv, place label from notes.tsv or None)
PM = dict(
    a_open=('a01', 'Lambeau Field, Green Bay'), a_sold=('a03', 'Lumen Field, Seattle'), a_why1=('a04', None), a_why2=('a05', None), a_check=('b07', None),
    title=('h07', None), b_tv=('c11', None), b_gb=('b02', 'Green Bay, Wisconsin'), b_ny=('b06', 'New York'),
    b_game1=('d04', 'MetLife Stadium'), b_game2=('b08', None), b_win1=('d12', 'Arrowhead Stadium'), b_win2=('d03', None),
    c_law=('c01', 'US Capitol'), c_pack=('c13', None), c_five=('c12', None), c_deal=('c04', 'CBS Broadcast Center, New York'),
    c_afford1=('c07', None), c_afford2=('c05', None), c_espn=('c06', 'ESPN Headquarters, Bristol'),
    d_gap=('d07', None), d_48=('d05', 'Arrowhead Stadium'), d_next=('d02', None), d_pocket=('d09', None), d_cash=('g06', None),
    d_coach=('v08', None), d_exp=('d01', 'Lambeau Field'), d_rev=('d11', 'Lambeau Field, Green Bay'),
    e_share=('f11', None), e_beat=('e03', 'AT&T Stadium'), e_dal=('e01', 'AT&T Stadium, Arlington'), e_same=('e05', 'U.S. Bank Stadium, Minneapolis'),
    e_sell1=('e04', None), e_sell2=('b04', None),
    f_stad=('f02', 'Highmark Stadium, Orchard Park'), f_nash=('f04', 'Nissan Stadium, Nashville'), f_lv=('f06', 'Allegiant Stadium'),
    f_worry1=('f05', None), f_worry2=('g05', None), f_fans=('f08', 'Allegiant Stadium'), f_pub=('f14', 'Highmark Stadium'), f_out=('f12', None),
    g_prize=('d10', None), g_1989=('g12', 'Cowboys Stadium, Arlington'), g_sea=('g07', 'Lumen Field, Seattle'), g_mia=('g10', 'Hard Rock Stadium, Miami'),
    h_gap=('g03', None), h_careful=('g02', None), h_cash=('h08', None), h_rule=('h02', None), h_novote=('h03', None),
    i_tax=('i02', 'Internal Revenue Service building, Washington'), i_name=('h05', None), i_real=('i04', None), i_gb=('v03', 'Lambeau Field, Green Bay'),
    j_back=('b01', 'Lambeau Field, Green Bay'), j_300=('j10', 'Lambeau Field, Green Bay'), j_slice=('i05', None), j_sold=('j12', 'Lambeau Field'),
    j_invest=('j02', 'Lambeau Field, Green Bay'), v_take=('e06', None), v_bill=('v02', 'SoFi Stadium'), v_build=('v05', 'Highmark Stadium'),
    v_even=('v04', 'Lambeau Field'), v_earn=('j05', None), final=('a02', None))
FX = dict(a_why2=dict(z=(1.16, 1.22), f0=(0.62, 0.42)), a_why1=dict(z=(1.12, 1.18), f0=(0.55, 0.42)), f_worry2=dict(z=(1.3, 1.36), f0=(0.35, 0.22)), g_prize=dict(z=(1.2, 1.26), f0=(0.5, 0.3)), v_even=dict(z=(1.26, 1.32), f0=(0.5, 0.18)), e_share=dict(z=(1.12, 1.18), f0=(0.5, 0.3)), c_pack=dict(z=(1.08, 1.16), f0=(0.7, 0.5)))            # slot -> dict(z=, f0=, f1=) crops found on the stills


def Wd(k, needle, d=0.0):
    """estimated time a phrase starts inside line k (by its place in the sentence)"""
    for i, s in enumerate(AL[k]['sent']):
        j = s['text'].find(needle)
        if j >= 0:
            t0, t1 = Hs.MK[k]['sent'][i], Hs.MK[k]['send'][i]
            return t0 + (t1 - t0) * j / max(1, len(s['text'])) + d
    raise KeyError((k, needle))


def P_(name, k0, k1, place=None, z=(1.03, 1.09), f0=(0.5, 0.5), f1=None, d0=-0.3, d1=-0.25, xf=0.35, shade=0.55, caps=None):
    """a photograph from just before line k0 to just before line k1 (or between two times)"""
    slot = name
    name, place = PM[slot]
    z, f0, f1 = FX.get(slot, {}).get('z', z), FX.get(slot, {}).get('f0', f0), FX.get(slot, {}).get('f1', f1)
    assert name not in PHOTOS, ('photo used twice', name)
    PHOTOS.append(name)
    t0 = (C(k0, d0) if isinstance(k0, str) else k0)
    t1 = (C(k1, d1) if isinstance(k1, str) else k1)
    if not os.path.exists(f'/tmp/nteco/photos/nf_{name}.jpg'):
        def fn(c, t, name=name):
            stage(c, t)
            text(c, 'PHOTO ' + name, W / 2, 540, F6, 60, CREAM, 'c', 0.4)
        fn.__name__ = 'MISSING:' + name
        add(t0, fn, xf)
    elif caps:
        add(t0, photo_cap(name, t0, t1, z[0], z[1], f0, f1, place, caps, max(shade, 0.7)), xf)
    else:
        add(t0, PH(name, t0, t1, z[0], z[1], f0, f1, place, shade), xf)


def A_(k, fn, d=-0.25, xf=0.3, new=True):
    t = C(k, d) if isinstance(k, str) else k
    add(t, fn, xf)
    if new:
        ANIM.append((t, fn.__name__))
    return fn


def roll(t, d=0.9):
    SFX.append(('roll', t, t + d))


def land(t):
    SFX.append(('land', t, None))


def lift(t, n=64):
    SFX.append(('lift', t, n))


def soft(t, n=67):
    SFX.append(('soft', t, n))


CHK = dict(memo='television, mostly', title='National Football League')

# ================= a: cold open =================
P_('a_open', 0.0, C('a02', -0.3), 'Green Bay, Wisconsin', (1.08, 1.02), xf=0)
T753, T754, TLOST = Wd('a02', '753', -0.15), Wd('a03', '754', -0.15), Wd('a04', 'lost', -0.1)
A_('a02', board_scene(C('a02', -0.2), 'GREEN BAY PACKERS  ·  LAST SEASON', [''],
                      [('revenue', C('a02', 0.1), [[(T753, T753 + 0.9, 0, 753, m0)]]),
                       ('expenses', C('a03', -0.1), [[(T754, T754 + 0.8, 0, 754, m0)]]),
                       ('on football', C('a04', 0.0), [[(TLOST, TLOST + 0.1, 0, 0, const('−$1.1M'), True)]])],
                      lines=[(TLOST + 0.3, 'on football, they lost money')]), d=-0.3)
roll(T753); roll(T754, 0.8); land(TLOST); soft(C('a02', 0.1), 62)
P_('a_sold', 'a05', 'a06', None, (1.03, 1.08))
T96 = Wd('a06', '9.6', -0.15)
A_('a06', sale_scene(C('a06', -0.2), [(C('a06', -0.1), 'SOLD')], [(T96, T96 + 0.9, 0, 9.6, B1)],
                     subs=[(C('a06', 0.1), 'another NFL team, that same summer')]))
roll(T96); lift(C('a06', -0.1), 66)
P_('a_why1', 'a07', Wd('a07', 'for a business', -0.2), None, (1.03, 1.08), caps=[(Wd('a07', 'almost', -0.1), Wd('a07', 'for a business', -0.5), 'almost ', 'ten billion dollars', '')])
P_('a_why2', Wd('a07', 'for a business', -0.2), 'a08', None, (1.03, 1.08), xf=0.25,
   caps=[(Wd('a07', 'for a business', 0.0), C('a08', -0.3), 'for a business that can ', 'spend everything it earns', '')])
P_('a_check', 'a08', E_('a09', 0.5), None, (1.03, 1.1), d1=0, caps=[(C('a08', 0.3), C('a09', -0.3), 'a check that arrives before ', 'a single ticket', ' is sold')])
PHOTOS.append(PM['title'][0])
add(E_('a09', 0.5), title_scene(PM['title'][0], [['The', 'economics', 'of'], ['owning', 'an', 'NFL', 'team']], E_('a09', 0.5), C('b01', -0.3),
                                1.02, 1.07, (0.5, 0.5), (0.5, 0.46), 0.8), 0.5)
SFX.append(('title', E_('a09', 0.5) + 0.25, None))

# ================= b: the check =================
P_('b_tv', 'b01', S_('b02', 1, -0.2), None, (1.03, 1.1), caps=[(C('b02', 0.4), S_('b02', 1, -0.4), 'the television rights, sold as ', 'one league', '')])
TB3 = [Wd('b03', 'The best team', -0.1), Wd('b03', 'the worst', -0.1), Wd('b03', 'The biggest city', -0.1), Wd('b03', 'the smallest', -0.1)]
A_(S_('b02', 1, -0.2), cheques32_scene(S_('b02', 1, -0.15), S_('b02', 1, 0.5),
                                       hi=[(TB3[0], 1, 'the best team'), (TB3[1], 6, 'the worst'), (TB3[2], 25, 'the biggest city'), (TB3[3], 30, 'the smallest')],
                                       head=('one television deal, split 32 ways', S_('b02', 1, 0.2)), lines=[(C('b03', 0.0), 'every team gets the same share')]))
SFX.append(('roll', S_('b02', 1, 0.5), S_('b02', 1, 2.0)))
for i, tt in enumerate(TB3):
    lift(tt, 64 + 2 * i)
P_('b_gb', 'b03a', S_('b03a', 1, -0.2), 'Green Bay, Wisconsin', (1.03, 1.08), caps=[(C('b03a', 0.3), S_('b03a', 1, -0.4), 'a city of a little over ', '100,000 people', '')])
P_('b_ny', S_('b03a', 1, -0.2), 'b04', 'New York', (1.03, 1.08), xf=0.25, caps=[(S_('b03a', 1, 0.0), C('b04', -0.3), 'it gets exactly what ', 'New York', ' gets')])
T453 = Wd('b04', '453', -0.2)
A_('b04', cheque_scene(C('b04', -0.2), 'each of 32 teams', [(T453, T453 + 1.0, 0, 453, m0)], date='last season',
                       lines=[(Wd('b05', 'about 14', -0.2), 'between them: about $14.5 billion')], **CHK))
roll(T453, 1.0); soft(Wd('b05', 'about 14', -0.2), 69)
P_('b_game1', 'b05a', S_('b05a', 1, -0.2), None, (1.03, 1.08), caps=[(C('b05a', 0.3), S_('b05a', 1, -0.4), '', '17 games', ' in a regular season')])
P_('b_game2', S_('b05a', 1, -0.2), 'b06', None, (1.03, 1.09), xf=0.25, caps=[(S_('b05a', 1, 0.1), C('b06', -0.3), 'almost ', '$27 million a game', ' (our arithmetic)')])
T60 = Wd('b06', '60 percent', -0.2)
A_('b06', field_scene(C('b06', -0.2), [(60, 'that one check', '60%', T60, 'acc'), (40, 'everything else', '', C('b06', -0.2), 'dim')],
                      whole=('everything the Packers took in last season', C('b06', 0.3))))
SFX.append(('roll', T60, T60 + 0.7)); soft(C('b06', 0.3), 64)
T222, T309, T453b = Wd('b08', '222', -0.15), Wd('b09', '309', -0.15), Wd('b10', '453', -0.15)
A_('b07', board_scene(C('b07', -0.2), 'THE NATIONAL CHECK', ['ten years ago', 'five years ago', 'now'],
                      [('each team’s|share', C('b07', 0.0), [[(T222, T222 + 0.8, 0, 222, m0)], [(T309, T309 + 0.8, 222, 309, m0)], [(T453b, T453b + 0.8, 309, 453, m0, True)]])],
                      lines=[(S_('b10', 1, 0.1), 'it has doubled in a decade')], lw=300))
roll(T222, 0.8); roll(T309, 0.8); roll(T453b, 0.8); soft(S_('b10', 1, 0.1), 71)
P_('b_win1', 'b11', E_('b11', 0.9), None, (1.03, 1.08), d1=0, caps=[(C('b11', 0.1), E_('b11', 0.8), 'no team has to ', 'win a game', ' to get it')])
P_('b_win2', E_('b11', 0.9), 'c02', None, (1.03, 1.09))
P_('c_law', 'c02', S_('c03', 1, -0.2), 'Washington, D.C.', (1.03, 1.1), caps=[(C('c03', 0.3), S_('c03', 1, -0.4), '1961: the ', 'Sports Broadcasting Act', '')])
P_('c_pack', S_('c03', 1, -0.2), 'c04', None, (1.03, 1.09), caps=[(S_('c03', 1, 0.2), C('c04', -0.3), 'all its teams’ television rights, ', 'as one package', '')])
T465, T330, T1300 = Wd('c04', '4.65', -0.15), Wd('c04a', '330,000', -0.2), Wd('c04b', '1,300', -0.2)
A_('c04', tv_scene(C('c04', -0.2), [('CBS', Wd('c04', 'CBS', -0.1))],
                   [(T465, T465 + 0.9, 0, 4.65, lambda v: f'${v:.2f}M'), (T330, T330 + 0.9, 0, 330000, usd), (T1300, T1300 + 0.8, 0, 1300, lambda v: f'{v:,.0f}×')],
                   [(T465 + 0.2, 'a year, for the whole league'), (C('c04a', 0.2), 'for each of the 14 teams: about'), (C('c04b', 0.0), 'today’s check, against that: more than')],
                   old=True, head=('1962', C('c04', 0.0))))
lift(Wd('c04', 'CBS', -0.1), 62); roll(T465); roll(T330); roll(T1300, 0.8)
P_('c_five', 'c05', S_('c05', 1, -0.2), None, (1.03, 1.08), caps=[(C('c05', 0.3), S_('c05', 1, -0.4), 'today, ', 'five companies', ' share the games')])
NETS = ('Amazon', 'CBS', 'ESPN', 'Fox', 'NBC')
TN = [S_('c05', 1, 0.0)] + [Wd('c05', n, -0.1) for n in NETS[1:]]
T110, T2B = Wd('c06', '110', -0.2), Wd('c07', '2 billion', -0.2)
TVN = tv_scene(S_('c05', 1, -0.15), list(zip(NETS, TN)), [(T110, T110 + 0.9, 0, 110, B0), (T2B, T2B + 0.7, 0, 2, B0)],
               [(T110 + 0.2, 'the five deals together, 2023 to 2033: about'), (T2B - 0.2, 'a year, for the Sunday Ticket package: about')],
               extra=('YouTube', 'Sunday Ticket', Wd('c07', 'YouTube', -0.1)), dimt=Wd('c07', 'YouTube', -0.1))
A_(S_('c05', 1, -0.2), TVN)
for i, tt in enumerate(TN):
    lift(tt, 62 + 2 * i)
P_('c_deal', 'c06', S_('c06', 1, -0.2), None, (1.03, 1.08), caps=[(C('c06', 0.2), S_('c06', 1, -0.4), 'their deals run from ', '2023 to 2033', '')])
A_(S_('c06', 1, -0.2), TVN, new=False)
roll(T110); lift(Wd('c07', 'YouTube', -0.1), 72); roll(T2B, 0.7)
P_('c_afford1', 'c07a', S_('c07a', 1, -0.2), None, (1.03, 1.08), caps=[(C('c07a', 0.2), S_('c07a', 1, -0.4), 'nobody in television can afford ', 'not to have it', '')])
P_('c_afford2', S_('c07a', 1, -0.2), 'c08', None, (1.03, 1.08), xf=0.25, caps=[(S_('c07a', 1, 0.1), C('c08', -0.3), 'every time the deals come up, ', 'the price goes up', '')])
P_('c_espn', 'c08', 'c09', None, (1.03, 1.09), caps=[(C('c08', 0.5), C('c09', -0.3), 'this year the league took ', '10%', ' of ESPN itself')])
T22, T25 = Wd('c09', '22 billion', -0.2), Wd('c10', '25 billion', -0.2)
A_('c09', board_scene(C('c09', -0.2), 'THE WHOLE LEAGUE, IN A YEAR', [''],
                      [('what it takes in now:|more than', C('c09', 0.1), [[(T22, T22 + 0.9, 0, 22, B0)]]),
                       ('the goal for 2027,|set back in 2010', C('c10', 0.1), [[(T25, T25 + 0.9, 0, 25, B0, True)]])], lw=470))
roll(T22); roll(T25); soft(C('c09', 0.1), 62); soft(C('c10', 0.1), 66)
P_('d_gap', E_('c10', 0.5), 'd02', None, (1.03, 1.09), d1=-0.2)

# ================= d: the players =================
P_('d_48', 'd02', S_('d04', 1, -0.2), None, (1.03, 1.1), d0=-0.2, caps=[(Wd('d03', 'at least', -0.2), C('d04', -0.3), 'the players are owed at least ', '48%', ' of the revenue'),
                                                                    (C('d04', 0.0), S_('d04', 1, -0.4), 'that’s what sets ', 'the salary cap', '')])
T301, T155 = Wd('d04', '301.2', -0.15), Wd('d05', '155', -0.15)
TD6a, TD6b = S_('d06', 1, 0.1), S_('d06', 1, 0.7)
A_(S_('d04', 1, -0.2), board_scene(S_('d04', 1, -0.15), 'WHAT EACH TEAM GETS, AND WHAT IT MAY SPEND ON PLAYERS', ['ten years ago', 'this season'],
                                   [('the salary cap', S_('d04', 1, 0.0), [[(T155, T155 + 0.8, 0, 155, m0)], [(T301, T301 + 0.9, 0, 301.2, m1, True)]]),
                                    ('the check', TD6a - 0.3, [[(TD6a, TD6a + 0.6, 0, 222, m0)], [(TD6b, TD6b + 0.6, 0, 453, m0, True)]])],
                                   lines=[(C('d06', 0.0), 'the cap has doubled too')]))
soft(C('d06', 0.0), 69); roll(T301); roll(T155, 0.8); roll(TD6a, 0.6); roll(TD6b, 0.6)
P_('d_next', 'd04a', S_('d04a', 1, -0.2), None, (1.03, 1.08))
TDa = [Wd('d04a', '453', -0.2), Wd('d04a', '301', -0.2), Wd('d04a', '150', -0.2)]
A_(S_('d04a', 1, -0.2), field_scene(S_('d04a', 1, -0.15), [(301, 'for the players', '$301M', TDa[1], 'acc'), (152, 'to spare', '$150M', TDa[2], 'you')],
                                    whole=('the check: $453 million', TDa[0]), lines=[(S_('d04a', 3, 0.2), 'the television money pays the whole roster')]))
land(TDa[0]); SFX.append(('roll', TDa[1], TDa[1] + 0.7)); SFX.append(('roll', TDa[2], TDa[2] + 0.7))
P_('d_pocket', 'd07', S_('d07', 1, -0.2), None, (1.03, 1.08), caps=[(C('d07', 0.3), S_('d07', 1, -0.4), 'a team can’t simply ', 'pocket the difference', '')])
P_('d_cash', S_('d07', 1, -0.2), 'd07a', None, (1.03, 1.08), xf=0.25, caps=[(S_('d07', 1, 0.1), C('d07a', -0.3), 'over time, about ', '90% of the cap', ', in cash')])
P_('d_coach', 'd07a', 'd08', None, (1.03, 1.1), caps=[(C('d07a', 0.2), S_('d07a', 1, -0.3), 'and the cap ', 'only covers players', ''),
                                                       (S_('d07a', 1, 0.3), C('d08', -0.3), 'the best paid coach, as reported: about ', '$20 million a year', '')])
T132, T84, T11 = Wd('d08', '132', -0.4), Wd('d09', '84', -0.4), Wd('d09', '1.1', -0.3)
A_('d08', board_scene(C('d08', -0.2), 'GREEN BAY PACKERS', [''],
                                    [('player costs, last season:|up by', S_('d08', 1, 0.0), [[(T132, T132 + 0.9, 0, 131.7, lambda v: f'+${v:.1f}M')]]),
                                     ('operating profit,|the year before', C('d09', 0.0), [[(T84, T84 + 0.9, 0, 83.7, m1)]]),
                                     ('on operations,|last season', S_('d09', 1, 0.0), [[(T11, T11 + 0.1, 0, 0, const('−$1.1M'), True)]])], lw=500))
roll(T132); roll(T84); land(T11); soft(C('d09', 0.0), 64); soft(S_('d09', 1, 0.0), 67)
P_('d_exp', 'd09a', S_('d09a', 1, -0.2), None, (1.03, 1.08), caps=[(C('d09a', 0.2), S_('d09a', 1, -0.4), 'expenses: ', '$754 million', '')])
P_('d_rev', S_('d09a', 1, -0.2), 'd11', None, (1.03, 1.09), xf=0.25, caps=[(S_('d09a', 1, 0.1), C('d10', -0.3), 'revenue: ', '$753 million', '')])
add(C('d11', -0.25), quote_scene(['The NFL is more competitive', 'and more expensive than ever.'], 1, 'more expensive than ever', 'Ed Policy',
                                 'president of the Green Bay Packers', C('d11', -0.1), C('d11', 1.6), C('d11', 0.9), size=88, role2='packers.com, 24 July 2026'), 0.3)
SFX.append(('paper', C('d11', -0.1), None)); SFX.append(('marker', C('d11', 1.6), None))

import nfl_b          # noqa: E402  chapters e to v
import nfl_x          # noqa: E402  the extension, chapters k to r

if __name__ == '__main__':
    if len(sys.argv) > 1 and sys.argv[1] == 'photos':
        print(len(PHOTOS), ' '.join(PHOTOS))
    elif len(sys.argv) > 1 and sys.argv[1] == 'anim':
        ANIM.sort()
        for i, (t, n) in enumerate(ANIM):
            print('%7.2f %-12s gap %5.1f' % (t, n, t - ANIM[i - 1][0] if i else t))
        print(len(SFX), 'cues,', len(SFX) / DUR * 60, 'per minute')
    else:
        Hs.cli('nfl')

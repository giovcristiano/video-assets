"""The Entire Story of Subway Surfers: scene specs for every part.   H1_VOICE=vincent python3 h1/build.py [part ...]
Part 1 = cold open + chapter 1, parts 2 to 9 = chapters 2 to 9. Every duration and cue comes from Vincent's own take (tts/ev/vincent).
On screen: the official store screenshots and key art of Subway Surfers, Subway Surfers City, Blades of Brim and Subway Surfers Tag, gameplay recorded from SYBO's
official web version, free-licence photographs (Wikimedia Commons, credits in h1/cmeta.json), and the film's own devices (rm/src/ss.jsx). No character is drawn."""
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tl import S, build, ROOT, D as DUR
from bk import *
PM = json.load(open(f'{ROOT}/h1/pmeta.json'))
VC = json.load(open(f'{ROOT}/h1/vclips.json'))
VI = {}
def wide(k): v = PM.get(k, [0, 1]); return v[0] >= 1400 and v[0] / v[1] >= 1.2
def ok(k): return k.startswith('v:') or (k in PM and have(k))
GAP = .5                 # the pause between two lines inside a scene
def gp(vo, gaps): return gaps or [GAP] * (len(vo) - 1)
def tot(vo, pre, post, gaps): return pre + sum(DUR.get(l, 3.) for l in vo) + sum(gp(vo, gaps)) + post
def foot(pool, t0, total, b=None, **lab):
    """real trailer footage laid end to end over `total` seconds, the next stretch of the trailer each time"""
    segs = VC.get(pool, []); els = []; t = 0.
    if not segs: return []
    while t < total - .05:
        i = VI.get(pool, 0) % len(segs); VI[pool] = i + 1; src, frm, L = segs[i]; L = min(L, total - t)
        if total - t - L < 1.2 and total - t > L: L = total - t if total - t <= segs[i][2] + 1.2 else L
        e = Z('zvid', src=src, frm=frm, at=round(t0 + t, 2), len=round(L + .05, 2), **(lab if not els else {}))
        if b is not None: e['b'] = b
        els.append(e); t += L
    return els
def pic(k, at, ln, label=None, sub=None, i=0, **kw):
    if k.startswith('v:'): return foot(k[2:], at, ln, **({'label': label} if label else {}), **({'sub': sub} if sub else {}))
    lab = ({'label': label} if label else {}) | ({'sub': sub} if sub else {})
    if wide(k): return [ph(k, round(at, 2), b=1.0, sat=1.0, vig=.22, fade=.3, len=ln + .4, zoom=([1.0, 1.04] if i % 2 == 0 else [1.04, 1.0]), **lab, **kw)]
    f = max(1, 1100 / max(PM[k]))
    return [Z('fn_card', src=k, at=round(at, 2), w=round(PM[k][0] * f), h=round(PM[k][1] * f), len=ln + 2, **lab)]
FALL = ['s319510_ss_07']
def P(sn, vo, pics, label=None, sub=None, li=0, cues=None, pre=.3, post=1.0, gaps=None):
    gaps = gp(vo, gaps)
    """real pictures (or trailer footage, 'v:<trailer>') filling the frame, one after another"""
    pics = [p for p in pics if ok(p)] or FALL; T = tot(vo, pre, post, gaps); sg = T / len(pics); els = []
    for i, p in enumerate(pics): els += pic(p, i * sg, sg, label if i == li else None, sub if i == li else None, i=i)
    return B(sn, vo, pre=pre, post=post, gaps=gaps, flat=True, cues=cues, els=els)
def Dv(sn, vo, k, bg=None, cues=None, pre=.4, post=1.2, gaps=None, b=.42, more=(), **dev):
    gaps = gp(vo, gaps)
    """one of the film's devices, over a real picture or trailer footage dimmed behind it"""
    T = tot(vo, pre, post, gaps); els = []; bgd = None
    if 'frm_' in dev: dev['from'] = dev.pop('frm_')
    if 'cur' in dev: dev['pre'] = dev.pop('cur')
    if bg and bg.startswith('v:'): els = [dict(e, blur=12) for e in foot(bg[2:], 0, T, b=b * .9)]
    elif bg and ok(bg): bgd = BG(bg, b=b, sat=.9, zoom=[1.0, 1.05], blur=12, **({} if wide(bg) else {'w': PM[bg][0], 'h': PM[bg][1]}))
    return B(sn, vo, pre=pre, post=post, gaps=gaps, flat=True, cues=cues, bg=bgd, els=els + [Z(k, **dev)] + list(more))
def clipset(total):
    segs = VC.get('run', []); o = []; t = 0.
    while t < total and segs:
        i = VI.get('split', 5) % len(segs); VI['split'] = i + 1; src, f0, L = segs[i]; o.append([src, f0, L]); t += L
    return o
def card(k, label=None, sub=None, at=0): return Z('fn_card', src=k, at=at, w=PM[k][0], h=PM[k][1], **({'label': label} if label else {}), **({'sub': sub} if sub else {}))
def C(sn, vo, k, label=None, sub=None, cues=None, pre=.4, post=1.0, gaps=None, labAt=None):
    gaps = gp(vo, gaps)
    """a real picture smaller than the frame, at its own size, with a label (used for every named person: never a name without their photograph)"""
    if not ok(k): return P(sn, vo, FALL, cues=cues, pre=pre, post=post, gaps=gaps)
    e = card(k, label, sub); e['len'] = tot(vo, pre, post, gaps) + 2
    if labAt: e['labAt'] = labAt
    return B(sn, vo, pre=pre, post=post, gaps=gaps, flat=True, cues=cues, els=[e])
CHS = ['Trainbombing', 'Kiloo', 'Five Months', 'Launch', 'World Tour', 'Two Studios', 'The Split Screen', 'Sold', 'Subway City']
YRS = ['2009 to 2011', '2000 to 2011', '2012', '2012 to 2013', '2013 to 2015', '2015 to 2020', '2022 to 2025', '2022 to 2023', '2024 to 2026']
def CP(n, q, photo=None, vid=None): return CH(n, CHS[n - 1], q, hold=7.5, years=YRS, **({'photo': photo} if photo and ok(photo) else {}), **({'vid': vid} if vid else {}))
def A_(k, d=-.15): return [k, d]
# the official pictures: store screenshots of the original game (OG), of Subway Surfers City (CITY), key art (ART), Blades of Brim (BOB), Subway Surfers Tag (TAG)
OG = ['a_512939461_06', 'a_512939461_07', 'a_512939461_08', 'a_512939461_09']
CITY = ['a_6504188939_00', 'a_6504188939_01', 'a_6504188939_02', 'a_6504188939_03', 'a_6504188939_04', 'a_6504188939_05', 'a_6504188939_06', 'a_6504188939_07']
CITY2 = ['a_6504188939_10', 'a_6504188939_11', 'a_6504188939_12', 'a_6504188939_13', 'a_6504188939_14', 'a_6504188939_15']
ART = ['w_gplay_13', 'w_gplay_15', 'w_gplay_62', 'w_citygp_62', 'w_citygp_63', 'w_citygp_74']
EVT = ['w_gplay_40', 'w_gplay_41', 'w_gplay_42', 'w_gplay_43', 'w_gplay_44', 'w_citygp_32', 'w_citygp_33', 'w_citygp_34']
BOB = ['a_891278325_00', 'a_891278325_01', 'a_891278325_02', 'a_891278325_03']
TAG = ['a_1526309639_06', 'a_1526309639_07', 'a_1526309639_08', 'a_1526309639_09', 'a_1526309639_10', 'a_1526309639_11']
RUN = 'v:run'                   # gameplay recorded from SYBO's official web version of the game
ICON = 'w_gplay_00'
def c(k): return f'c_{k}'      # a Commons photograph (h1/cmeta.json)
FALL = ['w_gplay_13']

# ===================================================================================================== cold open + chapter 1
P1 = [
 Dv('co_film', ['co01', 'co02'], 'ss_tag', cues={'d': 'Denmark', 'p': 'He paints a train', 'g': 'grumpy guard'}, bg=c('graffiti_train_0'), b=.45, text='Trainbombing', at=A_('d', .2), sub='a five minute cartoon, 2009', subAt=A_('p')),
 Dv('co_prize', ['co03'], 'ss_board', cues={'w': 'It won a prize', 'g': 'Then it became a game', 'f': 'five months'}, bg=c('hamburg_hauptbahnhof_0'), b=.35, title='Departures',
    rows=[{'time': '2009', 'dest': 'A prize', 'note': 'best animated film, Hamburg', 'at': A_('w')}, {'time': '2012', 'dest': 'A game', 'note': 'built in about five months', 'at': A_('g')}]),
 P('co_nobody', ['co04', 'co04b'], [RUN, c('aarhus_harbour_skyline_0')]),
 Dv('co_million', ['co05'], 'ss_score', cues={'o': 'One million', 'f': 'first three days'}, bg=RUN, b=.35, label='Downloads', to=1000000, at=A_('o', -.5), dur=1.6, sub='in its first three days', subAt=A_('f')),
 Dv('co_billion', ['co06', 'co07'], 'ss_chart', cues={'g': 'Google Play', 'e': 'By the end of the decade', 'm': 'most downloaded'}, bg=RUN, b=.3, title='Most downloaded mobile game, 2010s',
    rows=[{'rank': '1', 'name': 'Subway Surfers', 'val': 'App Annie', 'at': A_('m'), 'hl': True}], note='Google Play: first game past one billion downloads'),
 Dv('co_tiktok', ['co07b'], 'ss_split', cues={'s': 'second life', 'c': 'corner of millions'}, bg=c('smartphone_game_playing_1'), b=.3, clips=clipset(8 + 12), top='a video about something else'),
 Dv('co_today', ['co08'], 'ss_score', cues={'f': 'four and a half billion'}, bg=RUN, b=.35, label='Installed', text='4.5 billion+', at=A_('f', -.6), unit='times'),
 P('co_title', ['co09', 'co10'], ['w_gplay_13', c('the_animation_workshop_viborg_0')]),
 CP(1, 'Who drew the kid with the spray can?', c('viborg_denmark_cathedral_0')),
 P('p1_viborg', ['p1_01'], [c('viborg_denmark_cathedral_0'), c('viborg_denmark_cathedral_1')], label='Viborg', sub='Jutland, Denmark', li=0),
 P('p1_taw', ['p1_02', 'p1_02b'], [c('the_animation_workshop_viborg_0'), c('viborg_denmark_cathedral_1')], label='The Animation Workshop', sub='Viborg', li=0),
 Dv('p1_two', ['p1_03', 'p1_04'], 'ss_ticket', cues={'s': 'Sylvester was an artist', 'b': 'Bodie was the one', 'p': 'partners'}, bg=c('the_animation_workshop_viborg_0'), b=.3, top='The Animation Workshop', title='Two students',
    rows=[{'k': 'Sylvester Rishøj Jensen', 'v': 'the artist', 'at': A_('s')}, {'k': 'Bodie Jahn-Mulliner', 'v': 'the business', 'at': A_('b')}], stamp='PARTNERS', stampAt=A_('p')),
 Dv('p1_graffiti', ['p1_05', 'p1_06'], 'ss_tag', cues={'g': 'Graffiti', 't': 'They called it Trainbombing'}, bg=c('new_york_city_subway_graffiti_1970s_0'), b=.4, text='Trainbombing', at=A_('t'), sub='slang for painting a whole train', subAt=A_('t', 1.8), col='#25b4ff'),
 P('p1_kid', ['p1_06b'], [c('graffiti_subway_car_0'), c('spray_paint_cans_1')]),
 Dv('p1_plot', ['p1_07', 'p1_08'], 'ss_line', cues={'f': 'five minutes', 's': 'sneaks into', 'p': 'starts to paint', 'c': 'gets caught', 'g': 'A security guard', 'd': 'down the tracks'}, bg=c('copenhagen_metro_train_0'), b=.35, title='Trainbombing, 2009: five minutes', col='#ff3d8b',
    stops=[{'name': 'The train yard', 'at': A_('s')}, {'name': 'Paint', 'at': A_('p')}, {'name': 'Caught', 'at': A_('c')}, {'name': 'The chase', 'sub': 'guard and dog', 'at': A_('d')}]),
 Dv('p1_buster', ['p1_09'], 'ss_ticket', cues={'f': 'Four animators', 's': 'sound designer', 'p': 'premiered'}, bg=c('copenhagen_nyhavn_1'), b=.3, top='Buster festival, Copenhagen', title='Trainbombing',
    rows=[{'k': 'Animators', 'v': 'four', 'at': A_('f')}, {'k': 'Music', 'v': 'a sound designer', 'at': A_('s')}, {'k': 'Premiere', 'v': '2009, a children\'s film festival', 'at': A_('p')}], stamp='2009', stampAt=A_('p', 1.5)),
 P('p1_laughs', ['p1_09b'], [c('graffiti_train_1'), c('graffiti_train_2')]),
 Dv('p1_hamburg', ['p1_10', 'p1_11'], 'ss_toast', cues={'f': 'first prize', 's': 'small prize'}, bg=c('hamburg_hauptbahnhof_1'), b=.35, title='Hamburg Animation Award', text='First prize', at=A_('f', -.4), sub='best animated film, 2009', subAt=A_('f', 1.2)),
 Dv('p1_run', ['p1_12', 'p1_12b'], 'ss_lanes', bg=RUN, b=.55, plain=True, cues={'w': 'What if', 'r': 'and run', 'a': 'again and again'}, title='What if you could be the kid?', at=A_('w', -.6),
    swipes=[{'dir': 'up', 'label': 'Run', 'at': A_('r')}, {'dir': 'left', 'label': 'Again', 'at': A_('a')}, {'dir': 'right', 'label': 'and again', 'at': A_('a', 1.2)}]),
 Dv('p1_nds', ['p1_13', 'p1_13b'], 'ss_ticket', cues={'n': 'New Danish Screen', 'p': 'put money', 'o': 'other Danish games'}, bg=c('copenhagen_skyline_0'), b=.3, top='Danish Film Institute', title='New Danish Screen',
    rows=[{'k': 'Backed', 'v': 'turning the film into a game', 'at': A_('p')}, {'k': 'Also funded', 'v': 'other Danish games for children', 'at': A_('o')}]),
 Dv('p1_sybo', ['p1_14', 'p1_15'], 'ss_tag', cues={'h': 'Holbeck', 's': 'S Y for', 'b': 'B O for', 'x': 'SYBO.'}, bg=c('holb_k_harbour_0'), b=.4, text='SY BO', at=A_('s', -.2), dur=1.6, sub='Holbæk, 2010', subAt=A_('x'), col='#ffd21e'),
 Dv('p1_first', ['p1_16', 'p1_17'], 'ss_chart', cues={'f': 'The first SYBO games', 'c': 'Cosmic Cab', 'p': 'Powerflow', 'h': 'Hardly anyone'}, bg=c('holb_k_town_0'), b=.3, title='The first SYBO games, 2011',
    rows=[{'name': 'Cosmic Cab', 'val': 'a taxi game', 'at': A_('c')}, {'name': 'Powerflow', 'val': 'a puzzle game', 'at': A_('p')}], note='hardly anyone played them'),
 Dv('p1_pitch', ['p1_17b', 'p1_17c'], 'ss_toast', cues={'b': 'best pitch', 'h': 'a hit'}, bg=c('holb_k_harbour_1'), b=.35, title='Growing Games 2011', text='Best pitch', at=A_('b', -.4), sub='What they needed was a hit.', subAt=A_('h', -.6)),
 Dv('p1_need', ['p1_18', 'p1_19'], 'ss_score', cues={'d': 'more than a decade'}, bg=c('holb_k_harbour_1'), b=.3, label='They needed someone selling games to phones for', text='10+ years', at=A_('d', -.5)),
]
# ===================================================================================================== chapter 2: Kiloo
P2 = [
 CP(2, 'Who sold games to phones before the iPhone?', c('aarhus_harbour_skyline_0')),
 P('p2_aarhus', ['p2_01'], [c('aarhus_harbour_skyline_0'), c('aarhus_latin_quarter_0')], label='Aarhus', sub="Denmark's second city", li=0),
 Dv('p2_jacob', ['p2_02', 'p2_02b'], 'ss_ticket', cues={'j': 'Jacob Muller', 'b': 'businessman', 'p': 'phones would become'}, bg=c('aarhus_latin_quarter_0'), b=.3, top='Aarhus, 2000', title='Kiloo',
    rows=[{'k': 'Founder', 'v': 'Jacob Møller', 'at': A_('j')}, {'k': 'Started in', 'v': 'a small apartment', 'at': A_('j', 1.6)}, {'k': 'The bet', 'v': 'phones as game machines', 'at': A_('p')}]),
 P('p2_phones', ['p2_03'], [c('smartphone_game_playing_0'), c('smartphone_game_playing_0')]),
 Dv('p2_nokia', ['p2_04'], 'ss_chart', cues={'p': 'Popstar', 'n': 'Nokia Mobile Challenge', 'f': 'five hundred'}, bg=c('aarhus_harbour_skyline_1'), b=.3, title='Nokia Mobile Challenge 2002: games',
    rows=[{'rank': '1', 'name': 'Popstar', 'val': 'Kiloo', 'at': A_('n'), 'hl': True}, {'name': 'about 500 other companies', 'at': A_('f')}]),
 Dv('p2_licences', ['p2_05', 'p2_06', 'p2_06b'], 'ss_board', cues={'h': 'Hugo games', 'w': 'versions of Worms', 'l': 'Lego games', 'm': 'Whac-A-Mole', 'f': 'Wham-O'}, bg=c('aarhus_latin_quarter_0'), b=.3, title='Kiloo, on phones',
    rows=[{'time': '', 'dest': 'Hugo', 'note': 'a Danish TV troll', 'at': A_('h')}, {'time': '', 'dest': 'Worms', 'at': A_('w')}, {'time': '2006', 'dest': 'Lego', 'note': 'worldwide mobile rights', 'at': A_('l')}, {'time': '', 'dest': 'Whac-A-Mole', 'at': A_('m')}, {'time': '', 'dest': 'Wham-O', 'note': 'the Frisbee company', 'at': A_('f')}]),
 Dv('p2_gazelle', ['p2_06c'], 'ss_score', cues={'h': 'hundred fastest'}, bg=c('aarhus_harbour_skyline_1'), b=.3, label='2007: one of Denmark\'s', text='100 fastest', at=A_('h', -.4), unit='growing companies'),
 Dv('p2_simon', ['p2_07'], 'ss_ticket', cues={'s': 'brother Simon', 't': 'smartphone arrived'}, bg=c('iphone_4s_0'), b=.35, top='Kiloo, 2008', title='Simon Møller joins', rows=[{'k': 'Then', 'v': 'the smartphone arrives', 'at': A_('t')}]),
 Dv('p2_frisbee', ['p2_08', 'p2_08b', 'p2_08c'], 'ss_ticket', cues={'f': 'Frisbee Forever', 'b': 'Bullet Time', 'w': 'It did well', 'k': 'Kiloo had learned'}, bg=c('smartphone_game_playing_0'), b=.3, top='Kiloo, 2011', title='Frisbee Forever',
    rows=[{'k': 'Price', 'v': 'free', 'at': A_('f', 1.0)}, {'k': 'Play', 'v': 'tilt the phone, steer the disc', 'at': A_('w', -2.4)}, {'k': 'Lesson', 'v': 'free + polish reaches more people', 'at': A_('k')}], stamp='IT DID WELL', stampAt=A_('w')),
 Dv('p2_freel', ['p2_09', 'p2_10'], 'ss_ticket', cues={'b': 'Bullet Time', 's': 'A small studio called SYBO', 'f': 'short film'}, bg=c('graffiti_train_0'), b=.3, top='Bullet Time, 2011', title='The freelancers',
    rows=[{'k': 'Studio', 'v': 'SYBO', 'at': A_('s')}, {'k': 'Kiloo liked', 'v': 'the short film', 'at': A_('f')}], stamp='HIRED', stampAt=A_('f', 1.6)),
 Dv('p2_store', ['p2_11', 'p2_11b'], 'ss_chart', cues={'i': 'idea for a game', 'a': 'Angry Birds', 'c': 'Cut the Rope', 'o': 'one new kind'}, bg=c('iphone_4s_1'), b=.3, title='The App Store, 2011',
    rows=[{'name': 'Angry Birds', 'at': A_('a')}, {'name': 'Cut the Rope', 'at': A_('c')}, {'name': 'and one new kind of game', 'at': A_('o'), 'hl': True}]),
 Dv('p2_runner', ['p2_12', 'p2_13'], 'ss_lanes', bg=RUN, b=.55, plain=True, cues={'t': 'Temple Run', 's': 'swiped to turn', 'e': 'endless runner', 'n': 'no finish line'}, title='The endless runner', at=A_('t', -.4),
    swipes=[{'dir': 'right', 'label': 'Turn', 'at': A_('s')}, {'dir': 'up', 'label': 'Jump', 'at': A_('s', .6)}, {'dir': 'down', 'label': 'Slide', 'at': A_('s', 1.2)}, {'dir': 'up', 'label': 'No finish line', 'at': A_('n')}]),
 Dv('p2_pitch', ['p2_14', 'p2_14b'], 'ss_line', cues={'k': 'Take the kid', 't': 'Put him on the tracks', 'g': 'let the guard'}, bg=c('copenhagen_metro_train_1'), b=.35, title='The pitch', col='#25b4ff',
    stops=[{'name': 'The kid', 'sub': 'from the film', 'at': A_('k')}, {'name': 'The tracks', 'at': A_('t')}, {'name': 'The chase', 'sub': 'forever', 'at': A_('g')}]),
 Dv('p2_start', ['p2_15'], 'ss_board', cues={'t': 'twentieth of December'}, bg=c('copenhagen_central_station_0'), b=.35, title='Design starts', rows=[{'time': '20.12.2011', 'dest': 'Subway Surfers', 'at': A_('t')}]),
]
# ===================================================================================================== chapter 3: five months
P3 = [
 CP(3, 'How do you build a hit in five months?', vid='run'),
 Dv('p3_split', ['p3_01'], 'ss_coins', cues={'s': 'They split the work', 'g': 'SYBO made', 'k': 'Kiloo did'}, bg=RUN, b=.3, label='Who did what', left='SYBO: the game', right='Kiloo: the business', pct='', splitAt=A_('g')),
 Dv('p3_unity', ['p3_02', 'p3_02b', 'p3_03'], 'ss_board', cues={'u': 'built it in Unity', 'p': 'picked it that year', 'j': 'By January 2012'}, bg=RUN, b=.3, title='The build',
    rows=[{'time': '2012', 'dest': 'Unity', 'note': 'small team, 3D, phones', 'at': A_('u')}, {'time': '2020s', 'dest': 'Still Unity', 'note': 'more than ten years later', 'at': A_('p', 1.2)}, {'time': 'JAN 2012', 'dest': 'Prototype', 'at': A_('j')}]),
 P('p3_light', ['p3_04', 'p3_05'], ART[:2]),
 Dv('p3_runners', ['p3_05b', 'p3_05c'], 'ss_chart', cues={'c': 'Canabalt', 'j': 'Jetpack Joyride', 't': 'And Temple Run', 's': 'Subway Surfers would be a city'}, bg=RUN, b=.3, title='The runners they admired',
    rows=[{'name': 'Canabalt', 'val': 'rooftops', 'at': A_('c')}, {'name': 'Jetpack Joyride', 'at': A_('j')}, {'name': 'Temple Run', 'val': 'a jungle', 'at': A_('t')}, {'name': 'Subway Surfers', 'val': 'a city', 'at': A_('s'), 'hl': True}]),
 P('p3_cast', ['p3_06', 'p3_07', 'p3_08'], ['w_gplay_15', 'w_gplay_62', 'w_citygp_62']),
 Dv('p3_any', ['p3_08b', 'p3_08c'], 'ss_tag', cues={'a': 'Anyone, anywhere', 'p': 'Passion'}, bg=c('christiania_copenhagen_murals_0'), b=.4, text='street culture', at=A_('p', .4), dur=1.6, sub='passion, fashion, animation, music,\ngraffiti, skateboarding', subAt=A_('p', 2.4), col='#5ee05a'),
 Dv('p3_lanes', ['p3_09', 'p3_10', 'p3_11', 'p3_12'], 'ss_lanes', bg=RUN, b=.55, plain=True, cues={'t': 'three lanes', 'l': 'Swipe left', 'u': 'Swipe up', 'd': 'Swipe down', 'c': 'Trains come', 'f': 'faster it gets'}, title='Three lanes of track', at=A_('t', -.5), speed=1.2,
    swipes=[{'dir': 'left', 'label': 'Change lanes', 'at': A_('l')}, {'dir': 'up', 'label': 'Jump', 'at': A_('u')}, {'dir': 'down', 'label': 'Roll', 'at': A_('d')}, {'dir': 'up', 'label': 'Faster and faster', 'at': A_('f')}]),
 P('p3_crash', ['p3_13', 'p3_13b'], [RUN]),
 Dv('p3_power', ['p3_14', 'p3_15'], 'ss_power', cues={'c': 'collect coins', 'j': 'A jetpack', 's': 'Super sneakers', 'm': 'A magnet', 'h': 'hoverboard', 't': 'thirty seconds'}, bg=RUN, b=.3, title='Along the way',
    rows=[{'name': 'Jetpack', 'sub': 'over the trains', 'at': A_('j')}, {'name': 'Super sneakers', 'sub': 'jump higher', 'at': A_('s')}, {'name': 'Coin magnet', 'at': A_('m')}, {'name': 'Hoverboard', 'sub': 'about 30 s', 'at': A_('h'), 'drain': True, 'dur': 4}]),
 Dv('p3_free', ['p3_16', 'p3_17'], 'ss_coins', cues={'c': 'Coins buy', 'f': 'would be free', 'a': 'from ads'}, bg=RUN, b=.3, label='Free to play', left='people who want more', right='ads', pct='', splitAt=A_('a', -.6)),
 Dv('p3_cheap', ['p3_17b'], 'ss_score', cues={'c': 'cheap phones', 'e': 'Every coin'}, bg=RUN, b=.35, label='It had to run on', text='almost anything', at=A_('c', -.4), sub='not just the newest iPhone', subAt=A_('e')),
 Dv('p3_team', ['p3_18', 'p3_19'], 'ss_score', cues={'t': 'just over ten', 'f': 'five months'}, bg=RUN, b=.35, label='The team at its peak', text='10+', at=A_('t', -.5), unit='people', sub='finished in about five months', subAt=A_('f')),
]
# ===================================================================================================== chapter 4: launch
P4 = [
 CP(4, 'What happens when nobody advertises it?', vid='run'),
 Dv('p4_store', ['p4_01', 'p4_02'], 'ss_store', cues={'d': 'twenty-fourth of May', 'n': 'no big campaign'}, icon=ICON, title='Subway Surfers', dev='Kiloo', price='GET', shot='a_512939461_06', rating=['24 May 2012', 'Free'], ratingAt=A_('d'),
    big='$0', bigAt=A_('n', 1.4), bigSub='spent on marketing'),
 Dv('p4_3days', ['p4_03', 'p4_04'], 'ss_score', cues={'t': 'In three days', 'f': 'first week', 'n': 'number one game'}, bg=RUN, b=.35, label='Downloads, first three days', to=1000000, at=A_('t', -.5), dur=1.5, sub='three million in week one.  Number one game in 20 countries', subAt=A_('n')),
 P('p4_unusual', ['p4_04b'], [RUN]),
 Dv('p4_reviews', ['p4_05', 'p4_06', 'p4_07'], 'ss_chart', cues={'a': 'AppAdvice', 'p': 'Pocket Gamer', 'm': 'Metacritic'}, bg=RUN, b=.3, title='What the critics said',
    rows=[{'name': 'AppAdvice', 'val': 'Game of the Week', 'at': A_('a')}, {'name': 'Pocket Gamer', 'val': '5 / 10', 'at': A_('p')}, {'name': 'Metacritic', 'val': '71', 'at': A_('m')}]),
 P('p4_bus', ['p4_08'], [c('smartphone_game_playing_1'), c('smartphone_game_playing_1')]),
 Dv('p4_cartoon', ['p4_09', 'p4_09b'], 'ss_tag', cues={'c': 'a cartoon you could play', 'k': 'And kids'}, bg='w_gplay_13', b=.4, text='a cartoon\nyou could play', at=A_('c', -.3), col='#ffd21e'),
 Dv('p4_android', ['p4_10', 'p4_11'], 'ss_board', cues={'s': 'By September', 'a': 'came to Android'}, bg=RUN, b=.3, title='September 2012',
    rows=[{'time': 'IOS', 'dest': '20 million+ downloads', 'at': A_('s')}, {'time': 'NEW', 'dest': 'Android', 'at': A_('a'), 'c': '#5ee05a'}]),
 Dv('p4_world', ['p4_12', 'p4_12b'], 'ss_line', cues={'i': 'in India', 'b': 'in Brazil', 'n': 'in Indonesia', 't': 'ten million'}, bg=c('smartphone_game_playing_1'), b=.3, title='Cheaper phones, spreading fast', col='#5ee05a',
    stops=[{'name': 'India', 'at': A_('i')}, {'name': 'Brazil', 'at': A_('b')}, {'name': 'Indonesia', 'at': A_('n')}, {'name': 'Every day', 'sub': '10m Android, 15m iPhone', 'at': A_('t')}]),
 Dv('p4_trailer', ['p4_13', 'p4_14', 'p4_15'], 'ss_score', cues={'t': 'a trailer', 'm': 'three hundred and fifty-nine', 'g': 'Guinness'}, bg=RUN, b=.3, label='Views of one 30 second trailer, 2019', to=359375055, at=A_('t'), dur=6.0,
    sub='Guinness World Records: most watched gaming video on YouTube', subAt=A_('g')),
 P('p4_aarhus', ['p4_15b'], [c('aarhus_harbour_skyline_1')]),
 Dv('p4_100m', ['p4_16', 'p4_16b'], 'ss_score', cues={'o': 'one hundred million', 's': 'a sequel'}, bg=RUN, b=.35, label='Downloads after eight months', to=100000000, at=A_('o', -.8), dur=1.6, sub='A sequel?  Kiloo would not say.', subAt=A_('s')),
 P('p4_bored', ['p4_17'], [RUN]),
]
# ===================================================================================================== chapter 5: world tour
P5 = [
 CP(5, 'How do you keep an endless game new?', c('new_york_city_subway_graffiti_1970s_0')),
 P('p5_updates', ['p5_01'], EVT[:4]),
 Dv('p5_drop', ['p5_02', 'p5_03'], 'ss_score', cues={'u': 'did not come', 'd': 'dropped right away'}, bg=RUN, b=.35, label='One September, no update', text='Players: down', at=A_('d', -.4), col='#ff4d5e', sub='and its US top grossing rank', subAt=A_('d', 1.4)),
 Dv('p5_lesson', ['p5_04', 'p5_04b'], 'ss_tag', cues={'s': 'something new', 'o': 'the only ending'}, bg=c('copenhagen_street_art_wall_0'), b=.4, text='something new', at=A_('s', -.3), sub='for a game you never finish,\nan update is the only ending', subAt=A_('o', .3)),
 Dv('p5_ny', ['p5_05', 'p5_06', 'p5_07'], 'ss_post', cues={'j': 'third of January', 'n': 'New York City', 't': 'Tony'}, src=c('new_york_city_subway_graffiti_1970s_2'), city='New York', at=A_('n', -.6), stamp='STOP 1', sub='3 January 2013'),
 P('p5_rebuilt', ['p5_07b', 'p5_08'], EVT[4:8]),
 Dv('p5_cities', ['p5_09', 'p5_10'], 'ss_line', cues={'t': 'Tokyo', 'r': 'Rio', 'p': 'Paris', 'l': 'London', 'm': 'Mumbai', 'e': 'every three weeks'}, bg=c('tokyo_shibuya_crossing_0'), b=.3, title='The World Tour', col='#ffd21e',
    stops=[{'name': 'Tokyo', 'at': A_('t')}, {'name': 'Rio', 'at': A_('r')}, {'name': 'Paris', 'at': A_('p')}, {'name': 'London', 'at': A_('l')}, {'name': 'Mumbai', 'at': A_('m')}]),
 P('p5_post2', ['p5_10b'], [c('tokyo_shibuya_crossing_0'), c('rio_de_janeiro_sugarloaf_0'), c('paris_eiffel_tower_0'), c('london_tower_bridge_0'), c('mumbai_chhatrapati_shivaji_terminus_0')]),
 Dv('p5_hour', ['p5_11'], 'ss_board', cues={'i': 'iPhone, Android', 'w': 'within the hour'}, bg=RUN, b=.3, title='Every update',
    rows=[{'time': 'LIVE', 'dest': 'iPhone', 'at': A_('i')}, {'time': 'LIVE', 'dest': 'Android', 'at': A_('i', .5)}, {'time': 'LIVE', 'dest': 'Amazon', 'at': A_('i', 1.0)}, {'time': '<1 H', 'dest': 'Usually within the hour', 'at': A_('w')}]),
 Dv('p5_130', ['p5_12', 'p5_13', 'p5_14'], 'ss_chart', cues={'m': 'one hundred and thirty million', 'd': 'Twenty-five million', 'n': 'new people downloaded'}, bg=RUN, b=.3, title='March 2013, ten months in',
    rows=[{'name': 'Installs', 'val': '130 million+', 'at': A_('m')}, {'name': 'Players a day', 'val': '25 million', 'at': A_('d')}, {'name': 'Players a month', 'val': '75 million', 'at': A_('d', 2.6)}, {'name': 'New downloads a day', 'val': '750k to 1m', 'at': A_('n'), 'hl': True}]),
 P('p5_network', ['p5_14b'], [RUN]),
 Dv('p5_split', ['p5_15', 'p5_16'], 'ss_coins', cues={'s': 'split the money', 'f': 'Fifty fifty'}, bg=RUN, b=.3, label='After the costs were paid back', left='Kiloo', right='SYBO', splitAt=A_('s', .6)),
 Dv('p5_billion', ['p5_17', 'p5_18'], 'ss_board', cues={'j': 'July 2014', 's': 'September 2015'}, bg=RUN, b=.3, title='Downloads',
    rows=[{'time': '07.2014', 'dest': '500 million', 'at': A_('j')}, {'time': '09.2015', 'dest': '1 billion', 'at': A_('s'), 'c': '#ffd21e'}]),
 Dv('p5_growth', ['p5_19'], 'ss_toast', cues={'g': 'growth company'}, bg=c('aarhus_harbour_skyline_0'), b=.35, title='Kiloo', text="Denmark's growth company of the year", at=A_('g', -.6)),
 Dv('p5_missions', ['p5_19b', 'p5_19c'], 'ss_power', cues={'m': 'There were missions', 'd': 'daily challenges', 'w': 'word hunts', 'b': 'mystery boxes'}, bg=RUN, b=.3, title='One more reason to open it',
    rows=[{'name': 'Missions', 'at': A_('m')}, {'name': 'Daily challenges', 'at': A_('d')}, {'name': 'Word hunts', 'sub': 'letters on the track', 'at': A_('w')}, {'name': 'Mystery boxes', 'at': A_('b')}]),
 P('p5_diff', ['p5_20'], [RUN]),
]
# ===================================================================================================== chapter 6: two studios
P6 = [
 CP(6, 'What happens when the partners want different things?', c('game_developers_conference_san_francisco_1')),
 Dv('p6_gdc', ['p6_01', 'p6_02'], 'ss_ticket', cues={'m': 'March 2015', 's': 'successful studio'}, bg=c('game_developers_conference_san_francisco_1'), b=.3, top='GDC 2015, San Francisco', title='SYBO, out loud',
    rows=[{'k': 'They said', 'v': '"we want to be able to publish', 'at': A_('s')}, {'k': '', 'v': 'our own productions"', 'at': A_('s', 1.4)}]),
 P('p6_hire', ['p6_03'], [c('game_developers_conference_san_francisco_1')]),
 P('p6_brim', ['p6_04', 'p6_05'], BOB, label='Blades of Brim', sub='SYBO, 2015', li=0),
 Dv('p6_kiloo', ['p6_06', 'p6_07'], 'ss_chart', cues={'s': 'Smash Champs', 't': 'Stormblades', 'f': 'fallen out'}, bg=c('aarhus_latin_quarter_0'), b=.3, title="Kiloo's own new games",
    rows=[{'name': 'Smash Champs', 'val': 'kung fu', 'at': A_('s')}, {'name': 'Stormblades', 'val': 'swords', 'at': A_('t')}], note='a month later: out of most App Store charts'),
 Dv('p6_second', ['p6_08', 'p6_09'], 'ss_tag', cues={'n': 'Neither studio', 'k': 'kept growing'}, bg=RUN, b=.45, text='no second\nSubway Surfers', at=A_('n', .3), col='#ff3d8b', sub='so both kept working on the first one', subAt=A_('k', -.8)),
 Dv('p6_myth', ['p6_09b', 'p6_09c'], 'ss_ticket', cues={'s': 'a story went around', 'n': 'It was not true', 'p': 'SYBO said so'}, bg=c('graffiti_train_1'), b=.3, top='A story online', title='The skating son',
    rows=[{'k': 'Claim', 'v': 'made in memory of a lost son', 'at': A_('s', 1.6)}, {'k': 'SYBO', 'v': 'a tribute to street culture', 'at': A_('p')}], stamp='NOT TRUE', stampAt=A_('n')),
 Dv('p6_2017', ['p6_10', 'p6_11'], 'ss_score', cues={'f': 'four hundred million', 'm': 'The most of any'}, bg=RUN, b=.35, label='More than this many downloads, 2017 alone', to=400000000, at=A_('f', -.8), dur=1.6, sub='the most of any game in the world', subAt=A_('m')),
 Dv('p6_gp', ['p6_12', 'p6_12b', 'p6_13'], 'ss_store', cues={'f': 'fifteenth of March', 'o': 'one billion downloads', 'j': 'Jacob Muller', 'n': 'No game had done'}, icon=ICON, title='Subway Surfers', dev='Kiloo and SYBO', price='INSTALL', shot='a_512939461_07',
    badge='1,000,000,000+', badgeAt=A_('o'), big='1 billion', bigAt=A_('o', .2), bigSub='downloads on Google Play.\nThe first game to get there.'),
 Dv('p6_79', ['p6_14', 'p6_15'], 'ss_board', cues={'s': 'seventy-nine stops', 'i': 'Iceland', 'p': 'seventy-five people', 'n': 'Mathias'}, bg=c('copenhagen_skyline_0'), b=.3, title='March 2018',
    rows=[{'time': '79', 'dest': 'World Tour stops', 'note': 'six continents', 'at': A_('s')}, {'time': 'NEXT', 'dest': 'Iceland', 'at': A_('i')}, {'time': '75+', 'dest': 'SYBO staff', 'note': 'nearly twenty countries', 'at': A_('p')},
          {'time': 'CEO', 'dest': 'Mathias Gredal Nørvig', 'note': 'once the lead designer', 'at': A_('n')}]),
 Dv('p6_show', ['p6_16', 'p6_17', 'p6_18'], 'ss_split', cues={'s': 'his own show', 'v': 'one hundred and seventy million'}, bg=c('the_animation_workshop_viborg_0'), b=.25, img='w_gplay_15', top='The Animated Series, 2018', likes='170m views', likesAt=A_('v', -.4)),
 Dv('p6_airtime', ['p6_18b', 'p6_18c'], 'ss_chart', cues={'a': 'Airtime', 'w': 'Webby Awards', 'p': 'Playing for the Planet'}, bg=RUN, b=.3, title='2019',
    rows=[{'name': 'Subway Surfers Airtime', 'val': 'on Snapchat', 'at': A_('a')}, {'name': 'Webby Awards', 'val': 'nominated twice', 'at': A_('w')}, {'name': 'Playing for the Planet', 'val': 'UN climate pledge', 'at': A_('p')}]),
 Dv('p6_decade', ['p6_19', 'p6_20'], 'ss_chart', cues={'a': 'App Annie', 'c': 'Candy Crush', 't': 'Temple Run', 's': 'It was Subway Surfers'}, bg=RUN, b=.3, title='Most downloaded mobile game of the 2010s',
    rows=[{'name': 'Candy Crush?', 'val': 'no', 'at': A_('c')}, {'name': 'Temple Run?', 'val': 'no', 'at': A_('t')}, {'rank': '1', 'name': 'Subway Surfers', 'at': A_('s'), 'hl': True}], note='App Annie, December 2019'),
 Dv('p6_india', ['p6_21', 'p6_21b'], 'ss_score', cues={'o': 'one in seven', 'i': 'India.'}, bg=c('mumbai_chhatrapati_shivaji_terminus_0'), b=.3, label='Downloads from India', text='1 in 7', at=A_('o', -.4), sub='often on a first phone, a cheap Android', subAt=A_('i', 2.4)),
 Dv('p6_end', ['p6_22', 'p6_23'], 'ss_ticket', cues={'e': 'in early 2020', 'k': 'Kiloo stopped', 's': 'SYBO took over'}, bg=RUN, b=.3, top='Early 2020', title='The partnership ends',
    rows=[{'k': 'Kiloo', 'v': 'stops working on the game', 'at': A_('k')}, {'k': 'SYBO', 'v': 'takes over the whole thing', 'at': A_('s')}], stamp='SYBO', stampAt=A_('s', 1.4)),
]
# ===================================================================================================== chapter 7: the split screen
P7 = [
 CP(7, 'Why was it playing under everything?', c('smartphone_game_playing_0')),
 Dv('p7_split', ['p7_02', 'p7_03', 'p7_04'], 'ss_split', cues={'t': 'top half', 'b': 'The bottom half', 'j': 'Jake, running'}, bg=c('smartphone_game_playing_1'), b=.25, clips=clipset(25 + 12), top='a TV clip, a podcast, a story'),
 Dv('p7_sludge', ['p7_05', 'p7_06'], 'ss_tag', cues={'s': 'sludge content', 'b': 'Bloomberg'}, bg=RUN, b=.45, text='sludge content', at=A_('s', -.2), sub='"the end of our attention spans"  Bloomberg', subAt=A_('b', .6)),
 P('p7_joke', ['p7_07'], [RUN]),
 Dv('p7_experts', ['p7_08', 'p7_08b', 'p7_08c'], 'ss_ticket', cues={'t': 'Tufts University', 'g': 'Goldsmiths', 'v': 'visual tactility', 'r': 'retention bait'}, bg=RUN, b=.3, top='Asked to explain it', title='Why it works',
    rows=[{'k': 'Researchers', 'v': 'Tufts, Goldsmiths', 'at': A_('t')}, {'k': 'A psychologist', 'v': '"visual tactility"', 'at': A_('v')}, {'k': 'An editor', 'v': '"retention bait"', 'at': A_('r')}]),
 Dv('p7_allow', ['p7_09', 'p7_10', 'p7_10b'], 'ss_ticket', cues={'o': 'SYBO did the opposite', 'n': 'not only do we allow', 'w': 'a new wave of eyes'}, bg=RUN, b=.3, top='Mathias Gredal Nørvig, SYBO', title='SYBO\'s answer',
    rows=[{'k': '', 'v': '"not only do we allow them to do it,', 'at': A_('n')}, {'k': '', 'v': 'we also share it afterwards"', 'at': A_('n', 2.2)}], stamp='SHARE IT', stampAt=A_('w')),
 Dv('p7_top', ['p7_11', 'p7_12', 'p7_12b'], 'ss_chart', cues={'f': 'for free', 'b': 'back to the top', 'n': 'Nobody had planned'}, bg=RUN, b=.3, title='Top charts',
    rows=[{'rank': '1', 'name': 'Subway Surfers', 'val': 'again', 'at': A_('b'), 'hl': True}], note='a ten year old game, shown free to hundreds of millions'),
 Dv('p7_2022', ['p7_13'], 'ss_toast', cues={'m': 'most downloaded game'}, bg=RUN, b=.35, title='2022', text='Most downloaded game in the world', at=A_('m', -.6), sub='ten years after it came out'),
 Dv('p7_tt', ['p7_14', 'p7_14b'], 'ss_split', cues={'s': 'seven million', 't': 'ten million'}, bg=RUN, b=.25, img='w_citygp_62', top="SYBO's own account", likes='7m followers', likesAt=A_('s', -.4)),
 Dv('p7_liveops', ['p7_15', 'p7_16'], 'ss_toast', cues={'b': 'Best Live Ops', 'n': 'A new city'}, bg=c('copenhagen_nyhavn_1'), b=.35, title='Mobile Games Awards 2022', text='Best Live Ops', at=A_('b', -.4), sub='a new city every three weeks, for ten years', subAt=A_('n')),
 P('p7_worth', ['p7_17'], ART[2:4]),
]
# ===================================================================================================== chapter 8: sold
P8 = [
 CP(8, 'Who would buy SYBO?', c('copenhagen_skyline_1')),
 Dv('p8_miniclip', ['p8_01', 'p8_02', 'p8_03'], 'ss_board', cues={'m': 'That someone was Miniclip', 's': 'started in 2001', 't': 'Tencent'}, bg=c('copenhagen_skyline_1'), b=.3, title='Miniclip',
    rows=[{'time': '2001', 'dest': 'Free browser games', 'note': 'a budget of £40,000', 'at': A_('s')}, {'time': '2015', 'dest': 'Majority owned by Tencent', 'at': A_('t')}]),
 Dv('p8_deal', ['p8_04', 'p8_05'], 'ss_ticket', cues={'j': 'June 2022', 'c': 'closed in July', 'p': 'never made public'}, bg=c('copenhagen_skyline_1'), b=.3, top='June 2022', title='Miniclip buys SYBO',
    rows=[{'k': 'Agreed', 'v': 'June 2022', 'at': A_('j')}, {'k': 'Closed', 'v': 'July 2022', 'at': A_('c')}, {'k': 'Price', 'v': 'never made public', 'at': A_('p')}], stamp='SOLD', stampAt=A_('c', .4)),
 Dv('p8_150', ['p8_06'], 'ss_score', cues={'o': 'one hundred and fifty million', 't': 'three billion'}, bg=RUN, b=.35, label='More than this many players a month', to=150000000, at=A_('o', -.8), dur=1.6, sub='and more than three billion downloads', subAt=A_('t')),
 P('p8_stay', ['p8_07'], [c('copenhagen_nyhavn_1'), c('slotsholmen_copenhagen_0')]),
 Dv('p8_studios', ['p8_07b', 'p8_07c'], 'ss_line', cues={'i': 'Israel', 't': 'Turkey', 'r': 'Romania', 'b': 'Britain', 's': 'SYBO was the biggest', 'c': 'In China'}, bg=c('copenhagen_skyline_1'), b=.3, title="Miniclip's studios", col='#ff8a1e',
    stops=[{'name': 'Israel', 'at': A_('i')}, {'name': 'Turkey', 'at': A_('t')}, {'name': 'Romania', 'at': A_('r')}, {'name': 'Britain', 'at': A_('b')}, {'name': 'Denmark', 'sub': 'SYBO', 'at': A_('s')}]),
 P('p8_tag', ['p8_08', 'p8_09'], TAG, label='Subway Surfers Tag', sub='Apple Arcade', li=0),
 Dv('p8_4b', ['p8_10', 'p8_11'], 'ss_board', cues={'m': 'March 2023', 'b': 'Subway Surfers Blast'}, bg=RUN, b=.3, title='2023',
    rows=[{'time': '03.2023', 'dest': '4 billion downloads', 'at': A_('m'), 'c': '#ffd21e'}, {'time': '04.2023', 'dest': 'Subway Surfers Blast', 'note': 'a puzzle game, with Outplay', 'at': A_('b')}]),
 Dv('p8_19m', ['p8_12'], 'ss_score', cues={'n': 'nineteen million', 'a': 'quarter of them'}, bg=c('smartphone_game_playing_1'), b=.3, label='New Google Play downloads, August 2022', to=19000000, at=A_('n', -.6), dur=1.5, sub='almost a quarter from India', subAt=A_('a')),
 Dv('p8_qr', ['p8_12b', 'p8_12c'], 'ss_line', cues={'t': 'Tivoli Gardens', 'a': 'the airport', 'r': 'Royal Library', 's': 'Scan one'}, bg=c('copenhagen_nyhavn_1'), b=.3, title='Copenhagen, May 2023', col='#25b4ff',
    stops=[{'name': 'Tivoli Gardens', 'at': A_('t')}, {'name': 'The airport', 'at': A_('a')}, {'name': 'Royal Library', 'at': A_('r')}, {'name': 'Scan', 'sub': 'a hoverboard in the game', 'at': A_('s')}]),
 Dv('p8_kiloo', ['p8_13', 'p8_14', 'p8_15', 'p8_16'], 'ss_ticket', cues={'a': 'news came from Aarhus', 'c': 'was closing', 't': 'twenty-three years', 'h': 'three years'}, bg=c('aarhus_harbour_skyline_1'), b=.3, top='Aarhus, June 2023', title='Kiloo closes',
    rows=[{'k': 'After', 'v': '23 years', 'at': A_('t')}, {'k': 'Staff', 'v': 'about 100, all let go', 'at': A_('t', 1.6)}, {'k': 'Subway Surfers', 'v': 'not its game for three years', 'at': A_('h')}], stamp='CLOSED', stampAt=A_('c')),
 Dv('p8_after', ['p8_17', 'p8_17b'], 'ss_coins', cues={'k': 'Kiloo had made', 's': 'SYBO, the studio'}, bg=RUN, b=.3, label='Ten years after the hit', left='Kiloo: gone', right='SYBO: 100+ people', pct='', splitAt=A_('s')),
]
# ===================================================================================================== chapter 9: subway city
P9 = [
 CP(9, 'Where does a game that never ends go next?', vid='run'),
 Dv('p9_classic', ['p9_01', 'p9_02', 'p9_03'], 'ss_board', cues={'m': 'May 2024', 'b': 'back in time', 't': 'three weeks', 'c': 'Subway Surfers Classic'}, bg=RUN, b=.3, title='Twelfth birthday',
    rows=[{'time': '2024', 'dest': 'Back in time', 'at': A_('b')}, {'time': '2012', 'dest': 'Old menus, old tracks', 'at': A_('t')}, {'time': '3 WK', 'dest': 'Subway Surfers Classic', 'at': A_('c'), 'c': '#ffd21e'}]),
 Dv('p9_hammy', ['p9_04', 'p9_04b', 'p9_05'], 'ss_score', cues={'h': 'Hammy-Bee', 's': 'seven hundred'}, bg=RUN, b=.35, label='More than this many fan designs entered', to=700, at=A_('s', -.6), dur=1.2, sub='the winner: Hammy-Bee, by an animation student', subAt=A_('s', 1.6)),
 P('p9_city', ['p9_06', 'p9_07'], CITY[:4], label='Subway Surfers City', sub='soft launch, July 2024', li=0),
 Dv('p9_200', ['p9_08', 'p9_08b'], 'ss_post', cues={'c': 'It was Copenhagen', 'l': 'Loc and Stevie'}, src=c('copenhagen_nyhavn_1'), city='Copenhagen', at=A_('c', -.5), stamp='No. 200', sub='May 2025'),
 Dv('p9_45', ['p9_09', 'p9_10'], 'ss_score', cues={'f': 'four and a half billion', 's': 'longer stories'}, bg=RUN, b=.35, label='The original', text='4.5 billion+', at=A_('f', -.6), unit='downloads', sub='100 to 150 million players a month', subAt=A_('f', 2.4)),
 Dv('p9_global', ['p9_11', 'p9_12'], 'ss_line', cues={'a': 'announced the global launch', 'd': 'The Docks', 's': 'Southline', 'b': 'Sunrise Boulevard'}, bg=CITY[4], b=.3, title='Subway City', col='#ff3d8b',
    stops=[{'name': 'The Docks', 'at': A_('d')}, {'name': 'Southline', 'at': A_('s')}, {'name': 'Sunrise Boulevard', 'at': A_('b')}]),
 P('p9_moves', ['p9_13', 'p9_13b', 'p9_13c'], CITY[4:] + CITY2[:2]),
 Dv('p9_launch', ['p9_14', 'p9_15'], 'ss_chart', cues={'w': 'twenty-sixth of February', 'f': 'five million', 'r': 'Free Fire'}, bg=CITY2[2], b=.3, title='First ten days, action games',
    rows=[{'rank': '2', 'name': 'Subway Surfers City', 'val': '~5 million', 'at': A_('f'), 'hl': True}, {'name': 'Free Fire, PUBG Mobile,', 'at': A_('r')}, {'name': 'Brawl Stars, Call of Duty Mobile', 'at': A_('r', 1.2)}], note='Appfigures, 2026'),
 Dv('p9_orig', ['p9_16', 'p9_17'], 'ss_score', cues={'o': 'The original Subway Surfers', 'h': 'half a million'}, bg=RUN, b=.35, label='Number one over those ten days: the original', text='500,000+', at=A_('h', -.6), unit='installs a day, fourteen years on'),
 Dv('p9_money', ['p9_17b'], 'ss_coins', cues={'h': 'half a million dollars', 'a': 'from ads'}, bg=CITY2[3], b=.3, label='Ten days of store spending', left='City: ~$500K', right='Original: ads', pct='', splitAt=A_('a')),
 Dv('p9_14th', ['p9_18', 'p9_19'], 'ss_post', cues={'f': 'futuristic Copenhagen', 'r': 'Red and Chuck'}, src=c('copenhagen_skyline_0'), city='Copenhagen, again', at=A_('f', -.5), stamp='14', sub='May 2026'),
 Dv('p9_tour', ['p9_19b'], 'ss_line', cues={'n': 'New York', 't': 'Tokyo', 'r': 'Rio', 'p': 'Paris', 'l': 'London', 'i': 'Iceland', 'c': 'Copenhagen'}, bg=RUN, b=.3, title='200+ cities', col='#ffd21e',
    stops=[{'name': 'New York', 'at': A_('n')}, {'name': 'Tokyo', 'at': A_('t')}, {'name': 'Rio', 'at': A_('r')}, {'name': 'Paris', 'at': A_('p')}, {'name': 'London', 'at': A_('l')}, {'name': 'Iceland', 'at': A_('i')}, {'name': 'Copenhagen', 'at': A_('c')}]),
 Dv('p9_gone', ['p9_20', 'p9_20b'], 'ss_board', cues={'k': 'Kiloo is gone', 's': 'seventeen years', 'm': 'most downloaded'}, bg=c('the_animation_workshop_viborg_0'), b=.3, title='2026',
    rows=[{'time': '2000-23', 'dest': 'Kiloo', 'note': 'gone', 'at': A_('k')}, {'time': '2009', 'dest': 'Trainbombing', 'note': 'seventeen years old', 'at': A_('s')}, {'time': 'ALL TIME', 'dest': 'Most downloaded mobile game', 'at': A_('m'), 'c': '#ffd21e'}]),
 Dv('p9_rules', ['p9_20c'], 'ss_lanes', bg=RUN, b=.55, plain=True, cues={'r': 'Run, jump, roll', 'j': 'jump', 'o': 'roll.', 'd': 'do not get caught'}, title='The whole story', at=A_('r', -1.6),
    swipes=[{'dir': 'up', 'label': 'Run', 'at': A_('r')}, {'dir': 'up', 'label': 'Jump', 'at': A_('j')}, {'dir': 'down', 'label': 'Roll', 'at': A_('o')}, {'dir': 'right', 'label': 'Do not get caught', 'at': A_('d')}]),
 Dv('p9_end', ['p9_21', 'p9_22'], 'ss_split', cues={'b': 'bottom half', 's': 'still one step'}, bg=RUN, b=.3, clips=clipset(16 + 12), top='right now, somewhere'),
]
P9.append(S('end_black', hold=3.0, comp='rs_black'))
PARTS = {1: P1, 2: P2, 3: P3, 4: P4, 5: P5, 6: P6, 7: P7, 8: P8, 9: P9}
if __name__ == '__main__':
    want = [int(a) for a in sys.argv[1:]] or list(PARTS)
    tt = 0
    for n in want:
        o = build(PARTS[n], f'rs_p{n}', quiet=True); tt += sum(s['dur'] for s in o)
    used = {l for n in PARTS for s in PARTS[n] for l in s['vo']}
    from tl import V
    print('total', round(tt, 1), 's', round(tt / 60, 2), 'min;  lines not placed:', [l for l in V if l not in used])
    with open(f'{ROOT}/rm/src/parts.js', 'w') as f:
        f.write(''.join(f"import p{n} from './rs_p{n}.json';\n" for n in PARTS) + 'export const PARTS = {' + ', '.join(f"'{n}': p{n}" for n in PARTS) + '};\n')

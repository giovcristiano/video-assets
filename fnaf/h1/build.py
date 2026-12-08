"""The Entire Story of Five Nights at Freddy's: scene specs for every part.   H1_VOICE=vincent python3 h1/build.py [part ...]
Part 1 = cold open + chapter 1, parts 2 to 9 = chapters 2 to 9. Every duration and cue comes from Vincent's own take (tts/ev/vincent).
On screen: Scott Cawthon's own pictures (Steam store pages, the teasers and game pictures from scottgames.com via the Internet Archive), Steel Wool's and
Mega Cat's Steam pictures and trailers, free-licence photographs (Wikimedia Commons, credits in h1/pmeta.json), and the film's own devices (rm/src/fn.jsx):
security cameras, the office readout, the night clock, the answering machine, the paycheck, clippings, the camera map. No character is drawn."""
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tl import S, build, ROOT, D as DUR
from bk import *
PM = json.load(open(f'{ROOT}/h1/pmeta.json'))
VC = json.load(open(f'{ROOT}/h1/vclips.json'))
VI = {}
def wide(k): v = PM.get(k, [0, 1]); return v[0] >= 1400 and v[0] / v[1] >= 1.2
def ok(k): return k.startswith('v:') or (k in PM and have(k))
GAP = .55                # the pause between two lines inside a scene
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
    if wide(k): return [ph(k, round(at, 2), b=1.0, sat=1.0, vig=.22, fade=.3, len=ln + .4, zoom=(([1.0, 1.04] if i % 2 == 0 else [1.04, 1.0]) if k.startswith('s') else ([1.0, 1.12] if i % 2 == 0 else [1.12, 1.0])), pan=([0, 0, 0, 0] if k.startswith('s') else ([-30, 30, 0, 0] if i % 2 == 0 else [30, -30, 0, 0])), **lab, **kw)]
    return [Z('fn_card', src=k, at=round(at, 2), w=PM[k][0], h=PM[k][1], len=ln + 2, i=i, up=(1 if k.startswith('p_') else 2), **lab)]
FALL = ['s319510_ss_07']
def P(sn, vo, pics, label=None, sub=None, li=0, cues=None, pre=.3, post=1.25, gaps=None):
    gaps = gp(vo, gaps)
    """real pictures (or trailer footage, 'v:<trailer>') filling the frame, one after another"""
    pics = [p for p in pics if ok(p)] or FALL; T = tot(vo, pre, post, gaps); sg = T / len(pics); els = []
    for i, p in enumerate(pics): els += pic(p, i * sg, sg, label if i == li else None, sub if i == li else None, i=i)
    return B(sn, vo, pre=pre, post=post, gaps=gaps, flat=True, cues=cues, els=els)
F_AMBER, F_DIM = '#ffcf3d', '#c9cfc7'
def Wall(sn, vo, pics, cues=None, ats=None, label=None, sub=None, labAt=None, pre=.3, post=1.25, gaps=None, cols=None):
    """real pictures flying onto a wall, big, one after another"""
    gaps = gp(vo, gaps); pics = [p for p in pics if ok(p)]; T = tot(vo, pre, post, gaps); st = min(1.3, T * .55 / max(1, len(pics)))
    ps = [dict(src=p, w=PM[p][0], h=PM[p][1], at=(ats[i] if ats and i < len(ats) else round(.2 + i * st, 2))) for i, p in enumerate(pics)]
    return B(sn, vo, pre=pre, post=post, gaps=gaps, flat=True, cues=cues, els=[Z('fn_wall', pics=ps, **({'label': label} if label else {}), **({'sub': sub} if sub else {}), **({'labAt': labAt} if labAt else {}), **({'cols': cols} if cols else {}))])
def Say(sn, vo, src, lines, cues=None, zoom=(1.0, 1.04), pan=(0, 0, 0, 0), b=.85, pre=.4, post=1.4, gaps=None, y='low'):
    """a real picture, moving, with a few big lines landing on it"""
    gaps = gp(vo, gaps)
    return B(sn, vo, pre=pre, post=post, gaps=gaps, flat=True, cues=cues, els=[ph(src, b=b, sat=1.0, vig=.3, zoom=list(zoom), pan=list(pan), len=tot(vo, pre, post, gaps)), Z('fn_say', lines=lines, y=y)])
def Dv(sn, vo, k, bg=None, cues=None, pre=.4, post=1.4, gaps=None, b=.42, more=(), **dev):
    gaps = gp(vo, gaps)
    """one of the film's devices, over a real picture or trailer footage dimmed behind it"""
    T = tot(vo, pre, post, gaps); els = []; bgd = None
    if 'frm_' in dev: dev['from'] = dev.pop('frm_')
    if 'cur' in dev: dev['pre'] = dev.pop('cur')
    if bg and bg.startswith('v:'): els = [dict(e, blur=12) for e in foot(bg[2:], 0, T, b=b * .9)]
    elif bg and ok(bg): bgd = BG(bg, b=max(b, .5), sat=.95, zoom=[1.0, 1.12], blur=10, **({} if wide(bg) else {'w': PM[bg][0], 'h': PM[bg][1]}))
    return B(sn, vo, pre=pre, post=post, gaps=gaps, flat=True, cues=cues, bg=bgd, els=els + [Z(k, **dev)] + list(more))
def card(k, label=None, sub=None, at=0): return Z('fn_card', src=k, at=at, w=PM[k][0], h=PM[k][1], **({'label': label} if label else {}), **({'sub': sub} if sub else {}))
def C(sn, vo, k, label=None, sub=None, cues=None, pre=.4, post=1.25, gaps=None, labAt=None):
    gaps = gp(vo, gaps)
    """a real picture smaller than the frame, at its own size, with a label (used for every named person: never a name without their photograph)"""
    if not ok(k): return P(sn, vo, FALL, cues=cues, pre=pre, post=post, gaps=gaps)
    e = card(k, label, sub); e['len'] = tot(vo, pre, post, gaps) + 2
    if labAt: e['labAt'] = labAt
    return B(sn, vo, pre=pre, post=post, gaps=gaps, flat=True, cues=cues, els=[e])
CHS = ['The Animator', 'The Beaver', 'Night Shift', "Let's Play", 'Four in a Year', 'The Lore', 'Steel Wool', 'The Retirement', 'The Movie']
YRS = ['1978 to 2012', '2013', '2014', '2014', '2014 to 2016', '2015 to 2018', '2019 to 2023', '2021', '2015 to 2025']
def CP(n, q, photo=None): return CH(n, CHS[n - 1], q, hold=7.5, all=CHS, years=YRS, **({'photo': photo} if photo and ok(photo) and wide(photo) else {}))
def A_(k, d=-.15): return [k, d]
F1 = ['s319510_ss_00', 's319510_ss_04', 's319510_ss_05', 's319510_ss_07', 's319510_ss_02', 's319510_ss_06']
F2 = ['s332800_ss_00', 's332800_ss_03', 's332800_ss_01', 's332800_ss_04', 's332800_ss_02', 's332800_ss_05']
F3 = ['s354140_ss_03', 's354140_ss_00', 's354140_ss_01', 's354140_ss_02', 's354140_ss_04']
F4 = ['s388090_ss_02', 's388090_ss_00', 's388090_ss_01', 's388090_ss_03', 's388090_ss_04']
TDH = ['t_20131228_dh01', 't_20131228_dh04', 't_20120808_TDH21', 't_20120809_TDH03', 't_20131228_dh02', 't_20120808_TDH01', 't_20120808_TDH23', 't_20120809_TDH10']
PIL = ['t_20131228_p00', 't_20131228_p09', 't_20131228_p13', 't_20131228_p15', 't_20131228_p02', 't_20131228_p12']
OLD = ['t_20110129_CastleD2', 't_20110515_iff06', 't_20110129_Starnest2', 't_20110129_Mistden2', 't_20110129_Miracatchy2', 't_20110515_iff03', 't_20110129_Clockshop2', 't_20110129_Sunroom2']
TINY = ['t_20050110_ms3', 't_20050205_f2pic3', 't_20040102_lof3pic6', 't_20050110_ms6', 't_20050205_f2pic7', 't_20040101_lof3pic4']

# ===================================================================================================== cold open + chapter 1
P1 = [
 B('co_store', ['co01', 'co02'], pre=.6, post=1.8, flat=True, cues={'d': 'In 2013', 'g': 'family game', 'l': 'The internet laughed', 'c': 'creepy animatronic'}, els=[
    Z('fn_card', src='p_scott2', at=0, w=PM['p_scott2'][0], h=PM['p_scott2'][1], len=8, label='2013', sub='a man in Texas', labAt=A_('d'), labOut=A_('g', -.4)),
    Z('fn_say', lines=[{'t': 'A family game about a beaver', 'at': A_('g', -.2), 's': 64}, {'t': 'Chipper & Sons Lumber Co., on Steam Greenlight', 'at': A_('g', 1.2), 's': 40, 'w': 600, 'c': F_AMBER}]),
    Z('fn_wall', at=A_('l', -.2), pics=[dict(src=p, w=PM[p][0], h=PM[p][1], at=a) for p, a in [('p_cec_anim', A_('l', -.2)), ('p_cec_band', A_('l', 1.2)), ('p_cec_stage', A_('c', -.2))]], label='"A creepy animatronic"', sub='like the robots at a kids pizza restaurant', labAt=A_('c'), cols=3)]),
 P('co_years', ['co03', 'co04'], ['t_20050110_ms3', 't_20081113_iff01', 't_20120808_TDH01', 't_20131228_p00']),
 Dv('co_snap', ['co05', 'co05b', 'co06'], 'fn_hud', cues={'i': 'Instead', 'w': 'strangest', 'a': 'alone'}, bg='s319510_ss_07', b=.45, night='Night 1', clock={'at': A_('i'), 'dur': 9, 'from': '12 AM', 'to': '6 AM'},
    big={'at': A_('a', .3), 'text': 'One man', 'sub': 'about six months', 'subAt': A_('a', 1.2)}),
 Dv('co_four', ['co07'], 'fn_nights', cues={'w': 'Within a year', 'b': 'the books', 't': 'the toys', 'v': 'virtual reality'}, bg='t_20150803_thankyou', b=.3, title='Within a year',
    rows=[{'t': 'Night 1', 'sub': 'August 2014', 'at': A_('w', .1)}, {'t': 'Night 2', 'sub': 'November 2014', 'at': A_('w', .4)}, {'t': 'Night 3', 'sub': 'March 2015', 'at': A_('w', .7)}, {'t': 'Night 4', 'sub': 'July 2015', 'at': A_('w', 1.0)},
          {'t': 'Then', 'sub': 'books, toys, VR', 'at': A_('b'), 'c': '#ffcf3d'}]),
 Dv('co_film', ['co08'], 'fn_tickets', cues={'f': 'a film', 'm': 'nearly three hundred'}, bg='s747660_ss_01', b=.3, label='Five Nights at Freddy\'s (2023)\nworldwide box office', to=297, cur='$', unit=' million', at=A_('f'), dur=2.6, sub='nearly three hundred million dollars'),
 C('co_scott', ['co09'], 'p_scott2', label='Scott Cawthon', sub='creator of Five Nights at Freddy\'s', cues={'s': 'Scott Cawthon'}, labAt=A_('s')),
 P('co_title', ['co10', 'co11'], ['s319510_ss_00', 't_20140826_768']),
 CP(1, 'Who was he before Freddy?', 't_20110129_CastleD2'),
 Dv('p1_born', ['p1_01', 'p1_02'], 'fn_clock', cues={'b': 'born', 'y': '1978', 'a': '1996'}, bg='t_20110129_Fardown2', b=.35,
    steps=[{'h': '1978', 'label': 'Born in Houston, Texas', 'sub': '4 June 1978', 'at': A_('b')}, {'h': '1996', 'label': 'The Art Institute of Houston', 'sub': 'computer graphics', 'at': A_('a')}]),
 Dv('p1_doofas', ['p1_02b', 'p1_02c'], 'fn_clock', cues={'f': 'Doofas', 'y': '1994', 'r': 'never released', 'p': '2017'}, bg='t_20030412_gamestitle', b=.3,
    steps=[{'h': '1994', 'label': 'Doofas', 'sub': 'his first finished game', 'at': A_('f')}, {'h': '2017', 'label': 'Doofas comes out', 'sub': 'more than twenty years later', 'at': A_('p')}]),
 Dv('p1_click', ['p1_03', 'p1_03b', 'p1_04'], 'fn_editor', cues={'c': 'Clickteam Fusion', 's': 'same program', 'd': 'drag and drop'}, title='game.mfa', img='t_20050205_f2pic3',
    rows=[{'t': 'Start of frame', 'at': A_('c')}, {'t': 'Upon pressing "Enter"', 'at': A_('s')}, {'t': '  Jump to next frame', 'at': A_('s', 1.2)}, {'t': 'No code written', 'at': A_('d', .8)}, {'t': 'Drag. Drop. Run.', 'at': A_('d', 2.6)}]),
 Wall('p1_games', ['p1_05'], ['t_20040102_lof3pic6', 't_20050110_ms6', 't_20040101_lof3pic4', 't_20050205_f2pic7', 't_20050110_ms11', 't_20040102_lof3pic8']),
 Dv('p1_anim', ['p1_05b', 'p1_05c'], 'fn_site', cues={'n': 'Animdude', 'r': 'role-playing', 'f': 'Flan', 'p': 'Powermon'}, url='scottgames.com', date='2005', img='t_20050205_f2pic3', imgW=1300,
    lines=[{'t': 'Games by Animdude', 'at': A_('n'), 'type': 1.0}, {'t': 'Legend of Flan  ·  The Powermon Adventure', 'at': A_('f'), 'type': 1.8}]),
 Wall('p1_dozens', ['p1_05d'], ['t_20050110_ms1', 't_20050205_f2pic1', 't_20050110_ms10', 't_20050205_f2pic8', 't_20050110_ms2', 't_20050110_ms7'], label='2003 to 2014', sub='dozens of games, most free or close to it'),
 P('p1_hope', ['p1_06', 'p1_07'], ['t_20070328_cj3', 't_20070328_cjcover', 't_20070328_cj1', 't_20060104_pil5']),
 P('p1_steady', ['p1_07b', 'p1_08'], ['t_20070328_cj6', 't_20081113_iff01']),
 P('p1_tdh', ['p1_09', 'p1_09b'], ['t_20131228_dh01', 't_20120809_TDH02', 't_20120808_TDH21', 't_20120808_TDH13'], label='The Desolate Hope', sub='2012', li=0),
 Dv('p1_life', ['p1_09c'], 'fn_phone', cues={'s': 'Scott said', 'h': 'very high value'}, bg='t_20131228_dh04', b=.35, title='In his words', frm_='Scott Cawthon, on The Desolate Hope',
    lines=[{'t': '"...a very high value on human life, even at its smallest."', 'at': A_('h', -.2), 'type': 3.4}]),
 P('p1_pilgrim', ['p1_09d'], ['t_20131127_progressbanner', 't_20131228_p09', 't_20131228_p13'], label="The Pilgrim's Progress", sub='the video game', li=1),
 Dv('p1_fail', ['p1_10', 'p1_11'], 'fn_hud', cues={'r': 'reviews were kind', 's': 'sales were not', 'w': 'In his own words'}, bg='t_20131228_p02', b=.35,
    rows=[{'label': 'Reviews:', 'text': 'kind', 'at': A_('r'), 'c': '#7dff9a'}, {'label': 'Sales:', 'text': 'not', 'at': A_('s'), 'c': '#ff3b30'}],
    big={'at': A_('w', .6), 'text': '"financial failures"', 's': 120, 'sub': 'Scott Cawthon, on his Christian projects'}),
 P('p1_family', ['p1_12'], ['t_20131228_p06', 't_20131228_p10']),
 Dv('p1_apps', ['p1_13'], 'fn_check', cues={'s': 'Slot machine', 'f': 'forty or fifty'}, bg='t_20131228_p14', b=.3, payee='Scott Cawthon', to=40, amtAt=A_('f'), dur=1.2, date='a month, per app', memo='slot machines, a tip calculator, small mobile games', memoAt=A_('s', .4)),
 Dv('p1_jobs', ['p1_14', 'p1_15'], 'fn_nights', cues={'w': 'Web design', 'p': 'Programming', 't': 'truck driving', 'o': 'one more family game'}, bg='t_20131228_p06', b=.8, title='Other jobs he tried',
    rows=[{'t': 'Web design', 'at': A_('w')}, {'t': 'Programming', 'at': A_('p')}, {'t': 'Truck driving', 'at': A_('t')}, {'t': 'One more family game', 'sub': '2013', 'at': A_('o'), 'c': '#ffcf3d'}]),
]
# ===================================================================================================== chapter 2: the beaver
P2 = [
 CP(2, 'What did the internet see?', 't_20131228_p06'),
 Dv('p2_chip', ['p2_01', 'p2_02'], 'fn_room', cues={'c': 'Chipper', 'b': 'young beaver'}, text='CHIPPER & SONS', textAt=A_('c'), sub='LUMBER CO.  2013', tint='#25401f'),
 B('p2_models', ['p2_02c', 'p2_02d'], pre=.4, post=1.8, flat=True, cues={'m': 'three D models', 'r': 'rendered', 'p': 'the problem', 'f': 'faces were stiff', 'e': 'eyes stared'}, els=[
    Z('fn_wall', at=0, pics=[dict(src=p, w=PM[p][0], h=PM[p][1], at=a) for p, a in [('t_20110515_iff08', .2), ('t_20110515_iff05', A_('r')), ('t_20081113_iff01', A_('r', 1.4))]], cols=3, bot=320),
    Z('fn_say', lines=[{'t': 'Modelled in 3D, rendered flat', 'at': A_('m'), 's': 64}, {'t': 'his earlier 3D characters, from Iffermoon', 'at': A_('m', .8), 's': 36, 'w': 500, 'c': F_DIM},
                       {'t': 'Stiff faces. Still mouths. Staring eyes.', 'at': A_('f'), 's': 56, 'c': F_AMBER}])]),
 Say('p2_greenlight', ['p2_03', 'p2_04'], 'p_cec_band', cues={'s': 'simply put', 'g': 'Greenlight', 'v': 'voted', 'b': 'brutal'}, zoom=(1.0, 1.1), pan=(-20, 20, 0, 0), b=.75,
    lines=[{'t': 'Steam Greenlight', 'at': A_('g'), 's': 84}, {'t': 'players voted on which games got in', 'at': A_('v'), 's': 48, 'w': 500, 'c': F_DIM}, {'t': 'The comments were brutal.', 'at': A_('b'), 's': 64, 'c': F_AMBER}]),
 Dv('p2_gentle', ['p2_04b'], 'fn_nights', cues={'c': 'Chop wood', 's': 'sell it', 'g': 'grow', 'n': 'No fighting'}, bg='t_20131228_p10', b=.3, title='A gentle game',
    rows=[{'t': 'Chop wood', 'at': A_('c')}, {'t': 'Sell it', 'at': A_('s')}, {'t': 'Grow the business', 'at': A_('g')}, {'t': 'No fighting. No danger.', 'at': A_('n'), 'c': '#7dff9a'}]),
 Dv('p2_robots', ['p2_05', 'p2_06'], 'fn_cam', cues={'d': 'did not see', 's': 'They saw', 'o': 'One player'}, bg='p_cec_stage', b=.6, cam='1A', room='Show Stage', stamp='2013',
    note='"creepy animatronic animals"', noteAt=A_('o', .6)),
 Dv('p2_sterling', ['p2_07', 'p2_07b'], 'fn_cut', bg='p_cec_stage', b=.6, cues={'j': 'Jim Sterling', 't': 'terrifying', 'f': 'The faces'}, text='"TERRIFYING"', sub='a critic, on video, 2013', at=A_('t', -.1)),
 P('p2_worst', ['p2_08', 'p2_09'], ['t_20131228_p07', 't_20131228_p08']),
 Dv('p2_wasted', ['p2_10', 'p2_10b'], 'fn_phone', cues={'w': 'He wrote', 'g': 'either God', 'm': 'mid thirties', 'a': 'accidentally scary'}, bg='t_20131228_p14', b=.3, title='What he wrote', frm_='Scott Cawthon',
    lines=[{'t': 'He had begun to feel he had wasted his life.', 'at': A_('w', .3), 'type': 2.0}, {'t': 'Almost twenty years of games.', 'at': A_('m', .3), 'type': 1.6}, {'t': 'Remembered for being accidentally scary.', 'at': A_('a', -.6), 'type': 1.8}]),
 B('p2_quit', ['p2_11', 'p2_11b'], pre=.4, post=1.4, flat=True, cues={'r': 'ready to quit', 'f': 'family'}, els=[
    Z('fn_wall', at=0, pics=[dict(src=p, w=PM[p][0], h=PM[p][1], at=a) for p, a in [('t_20070328_cjcover', .2), ('t_20120808_TDH01', 1.0), ('t_20131127_progressbanner', 1.8), ('t_20081113_iff01', 2.6)]], cols=4, bot=330),
    Z('fn_say', lines=[{'t': 'Ready to quit.', 'at': A_('r'), 's': 96}, {'t': 'nearly two decades of games that had gone nowhere', 'at': A_('f', 1.2), 's': 48, 'w': 500, 'c': F_DIM}])]),
 Say('p2_snap', ['p2_12'], 's319510_ss_05', cues={'s': 'something just snapped', 'b': 'I bet'}, zoom=(1.0, 1.04), b=.7,
    lines=[{'t': 'Something snapped.', 'at': A_('s', -.1), 's': 96}, {'t': '"I bet I can make something\na lot scarier than that."', 'at': A_('b', -.1), 's': 60, 'w': 600, 'c': F_AMBER}]),
 Say('p2_monster', ['p2_13', 'p2_13b'], 's319510_ss_00', cues={'m': 'not going to be the mistake', 'o': 'the monster', 's': 'stiff faces', 'd': 'dead eyes', 'j': 'jerky', 'p': 'the point'}, zoom=(1.0, 1.1), b=.8,
    lines=[{'t': 'Not the mistake anymore.', 'at': A_('m'), 's': 64, 'w': 600, 'c': F_DIM}, {'t': 'The monster.', 'at': A_('o'), 's': 110}, {'t': 'Stiff faces. Dead eyes. Jerky movement.', 'at': A_('s'), 's': 52, 'w': 600, 'c': F_AMBER}]),
]
# ===================================================================================================== chapter 3: night shift
P3 = [
 CP(3, 'What made it so frightening?', None),
 Dv('p3_start', ['p3_01', 'p3_02'], 'fn_editor', cues={'e': 'early in 2014', 'm': 'three D models', 's': 'still pictures'}, title='Five Nights at Freddy\'s.mfa', img='s319510_ss_04',
    rows=[{'t': 'Early 2014: start', 'at': A_('e')}, {'t': 'Model the characters in 3D', 'at': A_('m')}, {'t': 'Render: still pictures', 'at': A_('s')}, {'t': 'Frame by frame', 'at': A_('s', 1.4)}]),
 Dv('p3_sound', ['p3_03'], 'fn_hud', cues={'s': 'sounds himself', 't': 'tested it'}, bg='s319510_ss_07', b=.4, rows=[{'label': 'Sound:', 'text': 'made himself', 'at': A_('s')}, {'label': 'Testers:', 'text': 'his sons and their friends', 'at': A_('t')}]),
 P('p3_pizza', ['p3_04'], ['p_cec_stage', 'p_cec_band', 'p_cec_anim']),
 Dv('p3_name', ['p3_05', 'p3_05b'], 'fn_marquee', cues={'c': 'He called it', 'f': 'friendly', 'r': 'free roaming'}, bg='s319510_ss_04', b=.35, top='Family pizza and fun', lines=[{'t': "FREDDY FAZBEAR'S", 'at': A_('c'), 's': 74}, {'t': 'PIZZA', 'at': A_('c', 1.0), 's': 96}]),
 Dv('p3_guard', ['p3_06'], 'fn_hud', cues={'n': 'night security guard', 'm': 'midnight', 's': 'six in the morning'}, bg='s319510_ss_07', b=.55, night='Night 1', clock={'at': A_('m'), 'dur': 2.6},
    rows=[{'label': 'Job:', 'text': 'night security guard', 'at': A_('n')}]),
 P('p3_four', ['p3_07'], ['s319510_ss_04', 's319510_ss_05', 's319510_ss_00'], label='Freddy, Bonnie, Chica and Foxy', li=0),
 Dv('p3_map', ['p3_07b', 'p3_07c'], 'fn_map', cues={'b': 'Bonnie comes', 'c': 'Chica comes', 'f': 'Foxy hides', 'h': 'runs down', 'w': 'Freddy waits'}, title='The building at night',
    items=[{'cam': '2A', 'label': 'Bonnie', 'sub': 'comes from the left', 'at': A_('b')}, {'cam': '4A', 'label': 'Chica', 'sub': 'comes from the right', 'at': A_('c')}, {'cam': '1C', 'label': 'Foxy', 'sub': 'behind the curtain in Pirate Cove', 'at': A_('f')},
           {'cam': '2B', 'label': 'Foxy runs', 'sub': 'down the West Hall', 'at': A_('h')}, {'cam': '1A', 'label': 'Freddy waits', 'sub': 'and laughs when he comes', 'at': A_('w')}]),
 P('p3_wander', ['p3_08'], ['s319510_ss_03', 's319510_ss_09']),
 Say('p3_cannot', ['p3_09', 'p3_09b'], 's319510_ss_07', cues={'r': 'cannot run', 'f': 'cannot fight', 'o': 'one small office', 't': 'the trick'}, zoom=(1.0, 1.04), b=.85,
    lines=[{'t': 'You cannot run.', 'at': A_('r'), 's': 88}, {'t': 'You cannot fight.', 'at': A_('f'), 's': 88}, {'t': 'You sit in one small office.', 'at': A_('o'), 's': 56, 'w': 600, 'c': F_DIM}, {'t': 'The fear is what you cannot do.', 'at': A_('t', .6), 's': 56, 'w': 700, 'c': F_AMBER}]),
 Say('p3_tablet', ['p3_10'], 's319510_ss_02', cues={'t': 'tablet', 'd': 'Two doors', 'l': 'Two lights'}, zoom=(1.0, 1.04), b=.9,
    lines=[{'t': 'A tablet of cameras.', 'at': A_('t'), 's': 80}, {'t': 'Two doors.', 'at': A_('d'), 's': 80}, {'t': 'Two lights.', 'at': A_('l'), 's': 80}]),
 Dv('p3_gone', ['p3_10b'], 'fn_cam', cues={'m': 'Most of the time', 's': 'the stage', 'a': 'You flip away', 'b': 'You flip back', 'g': 'One is gone'}, bg='s319510_ss_04', b=.75, cam='1A', stamp='2 AM',
    flips=[{'at': A_('a'), 'cam': '1B'}, {'at': A_('b', .1), 'cam': '1A'}], note='One is gone.', noteAt=A_('g')),
 Dv('p3_power', ['p3_11'], 'fn_hud', cues={'p': 'uses power', 'w': 'whole night'}, bg='s319510_ss_07', b=.5, night='Night 2', clock='3 AM',
    rows=[{'label': 'Power left:', 'from': 99, 'to': 46, 'dur': 3, 'unit': '%', 'at': A_('p')}], usage={'at': A_('p', .2), 'from': 1, 'to': 4, 'dur': 2.4}),
 Dv('p3_out', ['p3_12', 'p3_12b'], 'fn_power', cues={'r': 'runs out', 'd': 'in the dark', 'f': 'the face'}, frm_=6, to=0, dur=2.2, at=A_('r', -.3), outAt=A_('d', -.2), otxt='the doors open, the lights go off', line='A music box starts to play', lineAt=A_('d', .9)),
 Dv('p3_hours', ['p3_13', 'p3_13b'], 'fn_clock', cues={'h': 'Each hour', 'n': 'roughly ten minutes', 'f': 'first night', 'a': 'Each night after'}, bg='s319510_ss_07', b=.25,
    steps=[{'h': '12 AM', 'label': 'One hour', 'sub': 'about a minute and a half', 'at': A_('h')}, {'h': '6 AM', 'label': 'One night', 'sub': 'roughly ten minutes', 'at': A_('n')},
           {'h': '1 AM', 'label': 'Night 1: easy', 'at': A_('f')}, {'h': '4 AM', 'label': 'Every night after', 'sub': 'faster, more aggressive, less power', 'at': A_('a')}], sixAt=A_('n', .3)),
 P('p3_five', ['p3_13c'], ['s319510_ss_08', 's319510_ss_01']),
 Dv('p3_phone', ['p3_14', 'p3_14b', 'p3_14c'], 'fn_phone', cues={'r': 'the phone rings', 'w': 'welcomes you', 'e': 'endoskeleton', 's': 'stuff you', 'd': 'And death'}, bg='s319510_ss_07', b=.35, title='Night 1: Message 1',
    lines=[{'t': 'Welcome to your new summer job.', 'at': A_('w'), 'type': 1.6, 'c': '#a9b0a8'}, {'t': 'They may see you as an endoskeleton without its costume on.', 'at': A_('e'), 'type': 2.6}, {'t': 'They will try to stuff you inside a suit.', 'at': A_('s'), 'type': 2.0},
           {'t': 'A little discomfort. And death.', 'at': A_('d', -1.6), 'type': 1.6, 'c': '#ff3b30'}], frm_='The recorded message, in short'),
 Dv('p3_bite', ['p3_15', 'p3_15b'], 'fn_phone', cues={'b': 'the bite', 'e': 'Every night', 'f': 'fourth night', 'd': 'banging'}, bg='s319510_ss_09', b=.35, title='Night 4: Message 4',
    lines=[{'t': '"The bite of \'87"', 'at': A_('b'), 'type': 1.0}, {'t': 'Never explained.', 'at': A_('b', 2.4), 'type': .8, 'c': '#a9b0a8'}, {'t': 'Night 4: banging on a door.', 'at': A_('d', -1.0), 'type': 1.4, 'c': '#ff3b30'}]),
 Dv('p3_secret', ['p3_15c'], 'fn_cam', cues={'r': 'Very rarely', 'p': 'a poster changes', 'g': 'golden bear', 'c': 'crashes'}, bg='s319510_ss_06', b=.7, cam='1B', stamp='4 AM',
    flips=[{'at': A_('p'), 'cam': '1B', 'room': 'Dining Area'}, {'at': A_('g'), 'cam': '2B'}], note='Crash to desktop', noteAt=A_('c')),
 Dv('p3_pay', ['p3_15d', 'p3_16'], 'fn_check', cues={'b': 'Beat the fifth', 'o': 'One hundred', 'w': 'week of work', 's': 'six months'}, bg='s319510_ss_07', b=.25, payee='Night Guard', to=120.5, amtAt=A_('o', -.1), dur=2.2,
    words='One hundred twenty dollars and 50/100', memo='one week, five nights', memoAt=A_('w'), date='Pay period: 1 week'),
]
# ===================================================================================================== chapter 4: let's play
P4 = [
 CP(4, 'Why did everyone watch it?', 's871720_ss_06'),
 Dv('p4_desura', ['p4_01', 'p4_02'], 'fn_store', cues={'e': 'eighth of August', 'd': 'Desura', 'g': 'Greenlight', 'y': 'voted yes', 't': 'ten days later'}, bg='s319510_ss_00', b=.3, store='Desura', title="Five Nights at Freddy's", img='s319510_ss_04',
    date={'t': '8 August 2014', 'at': A_('e')}, price={'t': 'On Steam', 'btn': '18 August', 'at': A_('t')}, vote={'q': 'Steam Greenlight:', 'at': A_('g'), 'pick': 'Yes', 'pickAt': A_('y')}),
 P('p4_film', ['p4_04', 'p4_05'], ['s319510_ss_05', 's319510_ss_00', 's319510_ss_03', 's319510_ss_04']),
 C('p4_mark', ['p4_06'], 'p_mark17', label='Markiplier', sub='YouTuber', cues={'m': 'Markiplier'}),
 Dv('p4_views', ['p4_07'], 'fn_video', cues={'f': 'first video', 'v': 'pass a hundred'}, img='s319510_ss_05', title="Five Nights at Freddy's: the first video", chan='Markiplier', views={'to': 120000000, 'at': A_('v', -.2), 'dur': 2.6, 'label': 'views, and counting'}),
 Dv('p4_loop', ['p4_07b'], 'fn_tickets', cues={'e': 'Every new video', 'a': 'another video'}, bg='s319510_ss_08', b=.3, label='Every video sold the game\nto more people who made more videos', to=1000, frm_=1, at=A_('e', -.2), dur=4.5, sub='and around again'),
 Dv('p4_fan', ['p4_07c', 'p4_07d'], 'fn_grid', cues={'s': 'fan songs', 'a': 'fan art', 't': 'fan theories', 'l': 'Living Tombstone'},
    cells=[{'src': 't_20150803_thankyou', 'cam': 'CAM 01', 'label': 'Fan songs', 'at': A_('s')}, {'src': 's871720_ss_06', 'cam': 'CAM 02', 'label': 'Fan art', 'at': A_('a')}, {'src': 't_20150302_guesswho', 'cam': 'CAM 03', 'label': 'Fan theories', 'at': A_('t')},
           {'src': 's319510_ss_04', 'cam': 'CAM 04', 'label': 'A fan song hit', 'at': A_('l')}]),
 Dv('p4_phones', ['p4_08', 'p4_08b', 'p4_08c'], 'fn_clock', cues={'w': 'Within weeks', 'a': 'Android', 'i': 'iPhone', 't': 'Teenagers'}, bg='s319510_ss_01', b=.25,
    steps=[{'h': 'AUG', 'label': 'Android', 'sub': 'end of August 2014', 'at': A_('a')}, {'h': 'SEPT', 'label': 'iPhone', 'sub': 'September 2014', 'at': A_('i')}, {'h': '6 AM', 'label': 'Night 5', 'sub': 'played under the covers', 'at': A_('t')}], sixAt=A_('t', .4)),
 Dv('p4_meta', ['p4_09', 'p4_09b'], 'fn_hud', cues={'c': 'Critics liked', 's': 'seventy-eight', 'p': 'praised the sound', 'r': 'repetitive'}, bg='s319510_ss_03', b=.4,
    big={'top': 'Metacritic, PC', 'to': 78, 'at': A_('s', -.3), 'dur': 1.2, 'sub': 'praised: the sound, the unseen\ncriticised: repetitive jump scares', 'subAt': A_('p')}),
 Dv('p4_top10', ['p4_10', 'p4_10b'], 'fn_nights', cues={'m': 'By May 2015', 't': 'ten most watched', 'f': 'forty dollars'}, bg='t_20150803_thankyou', b=.3, title='YouTube, May 2015',
    rows=[{'t': 'Top 10', 'sub': 'most watched games on YouTube', 'at': A_('t'), 'star': A_('t', .9)}, {'t': '$40 a month', 'sub': 'what his apps had made', 'at': A_('f'), 'c': '#a9b0a8'}]),
 P('p4_nobody', ['p4_11', 'p4_11b', 'p4_12'], ['t_20131228_dh01', 's319510_ss_00', 't_20140924_fnaf2']),
]
# ===================================================================================================== chapter 5: four in a year
P5 = [
 CP(5, 'How did he make four games in one year?', 't_20150803_thankyou'),
 Dv('p5_teaser', ['p5_01', 'p5_02'], 'fn_teaser', cues={'m': 'About a month', 'n': 'no announcement', 'z': 'zoomed in'}, src='t_20140924_fnaf2', w=PM['t_20140924_fnaf2'][0], h=PM['t_20140924_fnaf2'][1], hidAt=A_('z'), hidden='2', cap='scottgames.com, September 2014'),
 Dv('p5_talk', ['p5_03'], 'fn_site', cues={'w': 'his way', 'a': 'A teaser', 'r': 'release date'}, url='scottgames.com', date='2014', img='t_20141016_fnaf2', imgW=PM['t_20141016_fnaf2'][0],
    lines=[{'t': 'Teaser. Teaser. Release date.', 'at': A_('a'), 'type': 2.0, 'center': True}]),
 P('p5_two', ['p5_04'], ['s332800_ss_00', 'v:f2_0', 's332800_ss_03'], label="Five Nights at Freddy's 2", sub='November 2014', li=0),
 Dv('p5_mask', ['p5_05', 'p5_05b', 'p5_05c'], 'fn_doors', cues={'m': 'more animatronics', 'n': 'no doors', 'e': 'empty Freddy mask', 'f': 'flashlight', 'b': 'music box', 'r': 'ran down'}, bg='s332800_ss_01', b=.3,
    left={'top': 'DOOR', 'bottom': 'DOOR', 'at': A_('n'), 'label': 'No doors', 'ok': False}, right={'top': 'MASK', 'bottom': 'LIGHT', 'at': A_('e'), 'label': 'A mask\nA flashlight'},
    mid={'t': 'Wind the music box', 'sub': 'or something worse comes out', 'at': A_('b')}),
 Dv('p5_87', ['p5_05d'], 'fn_phone', cues={'p': 'phone calls', 'd': 'a date', 'n': 'Nineteen eighty-seven'}, bg='s332800_ss_04', b=.35, title='Night 1: Message 1', lines=[{'t': '1987', 'at': A_('n'), 'type': .6, 's': 120, 'c': '#ffcf3d'}], frm_='The year the calls are made'),
 Dv('p5_three', ['p5_06', 'p5_07'], 'fn_clock', cues={'t': 'Three came', 's': 'second of March', 'y': 'Thirty years'}, bg='s354140_ss_03', b=.3,
    steps=[{'h': '3', 'label': "Five Nights at Freddy's 3", 'sub': '2 March 2015', 'at': A_('t')}, {'h': '+30', 'label': 'years after the restaurant closed', 'at': A_('y')}]),
 P('p5_fright', ['p5_07b'], ['s354140_ss_03', 's354140_ss_00'], label="Fazbear's Fright", sub='the horror attraction', li=0),
 Dv('p5_systems', ['p5_07c'], 'fn_hud', cues={'d': 'with doors', 's': 'with systems', 'c': 'The cameras', 'a': 'the audio', 'v': 'ventilation', 'r': 'reboot'}, bg='s354140_ss_01', b=.4,
    rows=[{'label': 'cameras', 'text': 'error', 'at': A_('c'), 'c': '#ff3b30'}, {'label': 'audio devices', 'text': 'error', 'at': A_('a'), 'c': '#ff3b30'}, {'label': 'ventilation', 'text': 'error', 'at': A_('v'), 'c': '#ff3b30'},
          {'label': 'reboot all', 'text': '...', 'at': A_('r'), 'c': '#7dff9a'}]),
 Dv('p5_mini', ['p5_07d'], 'fn_room', cues={'b': 'Between nights', 'd': 'darker'}, text='BETWEEN NIGHTS', textAt=A_('b'), sub='THE STORY GETS DARKER', tint='#1d1a3b', year='1987'),
 P('p5_four', ['p5_08'], ['s388090_ss_02', 'v:f4_0', 't_20150428_4', 's388090_ss_00'], label="Five Nights at Freddy's 4", sub='The Final Chapter, 23 July 2015', li=0),
 Dv('p5_child', ['p5_08b'], 'fn_doors', cues={'g': 'not a guard', 'c': 'a child', 'f': 'flashlight', 'l': 'listening'}, bg='s388090_ss_01', b=.35,
    left={'top': 'LISTEN', 'bottom': 'LIGHT', 'at': A_('f'), 'label': 'Left door'}, right={'top': 'LISTEN', 'bottom': 'LIGHT', 'at': A_('l'), 'label': 'Right door'}, mid={'t': 'A child', 'sub': 'alone in a bedroom', 'at': A_('c')}),
 Dv('p5_party', ['p5_08c', 'p5_08d'], 'fn_room', cues={'m': 'mini games', 'b': 'birthday party', 'l': 'locked box'}, text='HAPPY BIRTHDAY', textAt=A_('b'), sub='', tint='#3b1f2a'),
 Dv('p5_year', ['p5_09', 'p5_09b', 'p5_10'], 'fn_nights', cues={'f': 'Four games', 'm': 'Most studios', 's': 'Scott made three', 'g': 'Guinness'}, bg='t_20150803_thankyou', b=.25, title='August 2014 to July 2015',
    rows=[{'t': 'FNAF', 'sub': 'Aug 2014', 'at': A_('f')}, {'t': 'FNAF 2', 'sub': 'Nov 2014', 'at': A_('f', .4)}, {'t': 'FNAF 3', 'sub': 'Mar 2015', 'at': A_('f', .8)}, {'t': 'FNAF 4', 'sub': 'Jul 2015', 'at': A_('f', 1.2)},
          {'t': 'Guinness World Records', 'sub': 'most sequels in one year', 'at': A_('g'), 'c': '#ffcf3d', 'star': A_('g', 1.2)}]),
 P('p5_world', ['p5_11', 'p5_11b'], ['t_20150919_fnafworld', 't_20150921_fnafworld', 't_20151017_fnaftitle'], label='FNaF World', sub='January 2016', li=0),
 Dv('p5_refund', ['p5_12', 'p5_13', 'p5_14'], 'fn_store', cues={'d': 'Within days', 'r': 'refund', 'e': 'too eager', 'f': 'for free'}, bg='t_20150921_fnafworld', b=.25, store='Store', title='FNaF World', img='t_20150921_fnafworld',
    date={'t': 'Taken off Steam within days', 'at': A_('d')}, price={'t': 'Refund for everyone', 'btn': 'Free', 'at': A_('r')}),
 P('p5_stumble', ['p5_14b'], ['t_20150916_fnafworld', 't_20160401_project']),
]
# ===================================================================================================== chapter 6: the lore
P6 = [
 CP(6, 'What story was he hiding?', 's738060_ss_00'),
 P('p6_study', ['p6_01', 'p6_02'], ['t_20150302_guesswho', 't_20150303_inyourmind', 't_20150507_4']),
 Dv('p6_clips', ['p6_03', 'p6_03b'], 'fn_news', cues={'n': 'Newspaper clippings', 'm': 'Missing children', 'p': 'man in purple', 't': 'The pieces', 'k': 'A killer'}, bg='s319510_ss_07', b=.3, paper='The Local Courier',
    head='CHILDREN STILL MISSING', headAt=A_('m'), sub='Clippings on the office walls, a man in purple,\nand an eight bit mini game that appears by chance.', subAt=A_('p')),
 P('p6_pieces', ['p6_04', 'p6_05'], ['t_20150428_4', 't_20150516_4', 't_20150529_4']),
 Dv('p6_files', ['p6_05b'], 'fn_teaser', cues={'f': 'pulled apart', 'c': 'counted the pixels'}, src='t_20150709_4', w=PM['t_20150709_4'][0], h=PM['t_20150709_4'][1], hidAt=A_('c', -.6), cap='scottgames.com, July 2015'),
 Dv('p6_theory', ['p6_06'], 'fn_tickets', cues={'g': 'Game Theorists', 's': 'sixty videos', 'e': 'eight hundred million'}, bg='t_20150302_guesswho', b=.3, label='The Game Theorists: more than 60 videos', to=800, unit=' million', at=A_('e', -.4), dur=2.0, sub='views between them'),
 Dv('p6_answer', ['p6_06b'], 'fn_site', cues={'r': 'read the theories', 'a': 'answered'}, url='scottgames.com', img='t_20151027_gotopieces', imgW=1100, lines=[{'t': 'Some confirmed. Most left hanging.', 'at': A_('r', 1.0), 'type': 1.8, 'center': True}]),
 Dv('p6_novel', ['p6_07', 'p6_07b', 'p6_07c'], 'fn_news', cues={'d': 'December 2015', 's': 'The Silver Eyes', 'h': 'Hurricane', 't': 'The Twisted Ones'}, bg='t_20151220_FNaF_TheNovel', b=.3, paper='Book News', date='December 2015',
    head='THE SILVER EYES', headAt=A_('s'), sub='The first Five Nights at Freddy\'s novel. Set in Hurricane, Utah.\nThen The Twisted Ones and The Fourth Closet, from Scholastic.', subAt=A_('h'), photo='t_20151220_FNaF_TheNovel', pos='50% 30%'),
 P('p6_books', ['p6_08'], ['t_20170625_TheTwistedOnes', 't_20171117_TheTwistedOnes']),
 Dv('p6_frights', ['p6_08d', 'p6_08e'], 'fn_nights', cues={'d': 'December 2019', 't': 'twelve books', 'p': 'Tales from the Pizzaplex'}, bg='t_20151220_FNaF_TheNovel', b=.25, title='The short story books',
    rows=[{'t': 'Fazbear Frights', 'sub': 'Dec 2019 to Apr 2022, 12 books', 'at': A_('d')}, {'t': 'Tales from the Pizzaplex', 'sub': '8 more, to Oct 2023', 'at': A_('p')}]),
 Dv('p6_pit', ['p6_08f', 'p6_08g'], 'fn_marquee', cues={'i': 'Into the Pit', 'v': 'video game'}, bg='s2638370_ss_03', b=.3, top='the very first story',
    lines=[{'t': 'INTO THE PIT', 'at': A_('i'), 's': 100}, {'t': '2019 A STORY  2024 A GAME', 'at': A_('v'), 's': 44}]),
 Dv('p6_toys', ['p6_08b', 'p6_08c'], 'fn_nights', cues={'t': 'The toys', 'p': 'Plush', 'a': 'action figures', 'f': 'Funko', 'l': 'Lego-style', 'h': 'Halloween', 'c': 'once called creepy'}, bg='t_20150913_thankyou', b=.3, title='The toys',
    rows=[{'t': 'Plush', 'at': A_('p')}, {'t': 'Action figures', 'at': A_('a')}, {'t': 'Funko figures', 'at': A_('f')}, {'t': 'Building sets', 'at': A_('l')}, {'t': 'Halloween costumes', 'at': A_('h')}]),
 P('p6_sister', ['p6_09', 'p6_09b'], ['s506610_ss_00', 'v:sl_0', 't_20160617_project', 's506610_ss_04'], label='Sister Location', sub='October 2016', li=0),
 Dv('p6_afton', ['p6_09c'], 'fn_marquee', cues={'c': 'company inside the story', 'a': 'Afton Robotics', 'k': 'the key'}, bg='s506610_ss_01', b=.3, top='inside the story', lines=[{'t': 'AFTON', 'at': A_('a'), 's': 110}, {'t': 'ROBOTICS', 'at': A_('a', .8), 's': 80}]),
 P('p6_sim', ['p6_10'], ['s738060_ss_03', 's738060_ss_01', 'v:ps_0', 's738060_ss_02'], label="Freddy Fazbear's Pizzeria Simulator", sub='December 2017, free', li=0),
 Dv('p6_fire', ['p6_10b'], 'fn_cam', cues={'b': 'from every game', 'f': 'on fire', 'e': 'the end of the story'}, bg='v:ps_0', b=.7, cam='6', room='Kitchen', stamp='2017', note='The end of the story?', noteAt=A_('e')),
 Dv('p6_ucn', ['p6_11', 'p6_11b'], 'fn_hud', cues={'u': 'Ultimate Custom Night', 'f': 'fifty', 'l': 'last game', 'o': 'One man'}, bg='s871720_ss_06', b=.45, night='Ultimate Custom Night', clock='2018',
    big={'top': 'characters in one office', 'to': 50, 'at': A_('f', -.3), 'dur': 1.3, 'sub': 'One man. One office. One program.', 'subAt': A_('o')}),
 P('p6_fangames', ['p6_12', 'p6_13'], ['s871720_ss_00', 's871720_ss_09', 's871720_ss_02']),
 Dv('p6_fund', ['p6_13b', 'p6_13c'], 'fn_nights', cues={'f': 'a fund', 'c': 'on consoles', 'g': 'Games like', 'p': 'Popgoes', 'o': 'One Night at Flumpty', 'j': 'The Joy of Creation'}, bg='s871720_ss_05', b=.3, title='The Fazbear Fanverse, 2020',
    rows=[{'t': "Five Nights at Candy's", 'at': A_('g', .4)}, {'t': 'Popgoes', 'at': A_('p')}, {'t': "One Night at Flumpty's", 'at': A_('o')}, {'t': 'The Joy of Creation', 'at': A_('j'), 'star': A_('j', 1.4)}]),
]
# ===================================================================================================== chapter 7: steel wool
P7 = [
 CP(7, 'Could Freddy go on without him?', 's732690_ss_01'),
 Dv('p7_others', ['p7_01', 'p7_02'], 'fn_marquee', cues={'f': 'For five years', 'w': 'working with others', 's': 'Steel Wool'}, bg='s732690_ss_00', b=.3, top='2019', lines=[{'t': 'SCOTT CAWTHON', 'at': A_('w'), 's': 70}, {'t': '+ STEEL WOOL', 'at': A_('s'), 's': 70}]),
 P('p7_hw', ['p7_03', 'p7_03b'], ['v:hw_0', 's732690_ss_00', 'v:hw_1', 's732690_ss_01'], label='Help Wanted', sub='May 2019, virtual reality', li=0),
 Dv('p7_collect', ['p7_03c'], 'fn_grid', cues={'c': 'a collection', 'e': 'Every classic night', 'd': 'dozens of new', 'f': 'fixing animatronic faces', 'v': 'crawling through vents'},
    cells=[{'src': 's732690_ss_00', 'cam': 'CAM 01', 'label': 'Every classic night', 'at': A_('e')}, {'src': 's732690_ss_03', 'cam': 'CAM 02', 'label': 'rebuilt in 3D', 'at': A_('e', 1.2)}, {'src': 's732690_ss_01', 'cam': 'CAM 03', 'label': 'Fixing faces in the dark', 'at': A_('f')},
           {'src': 's732690_ss_04', 'cam': 'CAM 04', 'label': 'Crawling through vents', 'at': A_('v')}]),
 Dv('p7_meta', ['p7_04', 'p7_05'], 'fn_hud', cues={'s': 'eighty', 'n': 'That November', 'p': 'PlayStation'}, bg='s732690_ss_02', b=.4,
    big={'top': 'Metacritic', 'to': 80, 'at': A_('s', -.3), 'dur': 1.2, 'sub': 'the best rated in the series, up to then'}, rows=[{'label': 'November 2019:', 'text': 'PlayStation, Xbox, Switch', 'at': A_('p'), 's': 52}]),
 P('p7_console', ['p7_05b'], ['v:hw_1', 's319510_ss_07']),
 Dv('p7_space', ['p7_06', 'p7_06b', 'p7_07'], 'fn_tickets', cues={'f': 'Freddy in Space Two', 's': 'St. Jude', 'h': 'hunted', 'm': 'Markiplier', 'p': 'half a million'}, bg='t_20160401_project', b=.3,
    label="Freddy in Space 2 (2019)\nfor St. Jude Children's Research Hospital", to=500000, cur='up to $', at=A_('p', -.4), dur=2.0, sub='put in by Scott Cawthon'),
 P('p7_sb', ['p7_08', 'p7_09'], ['t_20200505_SB', 'v:sb_0', 's747660_ss_00'], label='Security Breach', sub='a whole shopping mall', li=1),
 Dv('p7_glam', ['p7_09b'], 'fn_cam', cues={'b': 'brand new', 'g': 'Glamrock Freddy', 'o': 'on your side'}, bg='v:sb_0', b=.75, cam='MALL', room='Mega Pizzaplex', stamp='2021', map=False, note='Glamrock Freddy: on your side', noteAt=A_('o', -.6)),
 P('p7_huge', ['p7_09c'], ['v:sb_0', 's747660_ss_03', 's747660_ss_02']),
 Dv('p7_ar', ['p7_09d'], 'fn_clock', cues={'s': 'Special Delivery', 'f': 'four and a half years', 'd': 'servers went dark'}, bg='t_20191121_AR', b=.3,
    steps=[{'h': '2019', 'label': 'Special Delivery', 'sub': 'augmented reality, in your own living room', 'at': A_('s')}, {'h': '2024', 'label': 'Servers off', 'sub': 'after four and a half years', 'at': A_('d', -.4)}]),
 Dv('p7_delay', ['p7_10', 'p7_11'], 'fn_hud', cues={'d': 'delayed again', 'c': 'sixteenth of December', 'b': 'It had bugs', 'r': 'Ruin'}, bg='s747660_ss_04', b=.35, clock='16 DEC 2021', night='Security Breach',
    rows=[{'label': 'Bugs:', 'text': 'a lot', 'at': A_('b'), 'c': '#ff3b30'}, {'label': 'Free expansion:', 'text': 'Ruin', 'at': A_('r'), 'c': '#7dff9a'}]),
 P('p7_hw2', ['p7_11b', 'p7_11c', 'p7_12'], ['v:hw2_0', 's2287520_ss_01', 's2287520_ss_03', 's2287520_ss_05'], label='Help Wanted 2', sub='December 2023', li=1),
]
# ===================================================================================================== chapter 8: the retirement
P8 = [
 CP(8, 'Why did he step away?', None),
 Dv('p8_dons', ['p8_01', 'p8_02', 'p8_03'], 'fn_news', cues={'j': 'June 2021', 'r': 'records that anyone', 'g': 'Republican politicians', 'a': 'Many fans'}, paper='Public Records', date='June 2021',
    head='POLITICAL DONATIONS', headAt=A_('j', .5), sub='Public records showed donations\nto Republican politicians.', subAt=A_('g')),
 Dv('p8_reddit', ['p8_04', 'p8_04b', 'p8_04c'], 'fn_phone', cues={'r': 'on Reddit', 'c': 'a Christian', 'd': 'doxxed', 'b': 'both parties', 's': 'supported his gay'}, title='His reply, on Reddit', frm_='Scott Cawthon, June 2021',
    lines=[{'t': 'A Republican, a Christian, and pro life.', 'at': A_('c', -.6), 'type': 1.8}, {'t': 'His family doxxed and threatened.', 'at': A_('d', -.4), 'type': 1.4}, {'t': 'Gave to both parties. Supports his LGBTQ fans.', 'at': A_('b'), 'type': 2.2}]),
 Dv('p8_letter', ['p8_05', 'p8_06', 'p8_07'], 'fn_site', cues={'l': 'a letter', 'b': 'I have had', 'a': 'All of this'}, url='scottgames.com', date='June 2021', img='t_20210617_theflipside', imgW=760,
    lines=[{'t': '"I\'ve had a blessed, fulfilling, and rich career."', 'at': A_('b'), 'type': 2.4, 'center': True}, {'t': '"All of this to say that I\'m retiring."', 'at': A_('a'), 'type': 1.8, 'center': True}]),
 P('p8_kids', ['p8_08', 'p8_08b'], ['t_20210617_theflipside', 's871720_ss_06']),
 Dv('p8_keep', ['p8_09', 'p8_09b'], 'fn_doors', cues={'d': 'did not let go', 'r': 'the rights', 'c': 'creative control', 's': 'someone else', 'p': 'A promise'}, bg='s747660_ss_00', b=.3,
    left={'top': 'RIGHTS', 'bottom': 'KEPT', 'at': A_('r'), 'label': 'The rights'}, right={'top': 'CONTROL', 'bottom': 'KEPT', 'at': A_('c'), 'label': 'Creative control'}, mid={'t': 'The story', 'sub': 'is not over', 'at': A_('p', .4)}),
 Dv('p8_studios', ['p8_10', 'p8_10b'], 'fn_map', cues={'s': 'Steel Wool, and other', 'b': 'big games', 'o': 'Other studios'}, title='Under his plan',
    items=[{'cam': '1A', 'label': 'Steel Wool', 'sub': 'the big games', 'at': A_('b')}, {'cam': '6', 'label': 'Other studios', 'sub': 'the smaller ones, under his supervision', 'at': A_('o')}]),
 Dv('p8_games', ['p8_11'], 'fn_grid', cues={'h': 'Help Wanted Two', 'p': 'Into the Pit', 'm': 'Secret of the Mimic'},
    cells=[{'src': 's2287520_ss_00', 'cam': 'CAM 01', 'label': 'Help Wanted 2', 'at': A_('h')}, {'src': 's2638370_ss_03', 'cam': 'CAM 02', 'label': 'Into the Pit', 'at': A_('p')}, {'src': 's2215390_ss_04', 'cam': 'CAM 03', 'label': 'Secret of the Mimic', 'at': A_('m')},
           {'src': 's2215390_ss_02', 'cam': 'CAM 04', 'label': 'a toy factory', 'at': A_('m', 1.4)}]),
 Dv('p8_pit', ['p8_11e'], 'fn_hud', cues={'p': 'Into the Pit', 'e': 'eighty-seven', 'm': 'Secret of the Mimic'}, bg='v:pit_0', b=.45, night='Into the Pit', clock='AUG 2024',
    big={'top': 'Metacritic', 'to': 87, 'at': A_('e', -.3), 'dur': 1.2, 'sub': 'Secret of the Mimic: June 2025', 'subAt': A_('m')}),
 P('p8_mimic', ['p8_11c', 'p8_12'], ['v:mimic_0', 's2215390_ss_01', 'v:pit_0', 's2638370_ss_06']),
]
# ===================================================================================================== chapter 9: the movie
P9 = [
 CP(9, 'Could it work in a cinema?', None),
 Dv('p9_rights', ['p9_01', 'p9_02'], 'fn_clock', cues={'w': 'Warner Brothers', 's': 'stalled', 'b': 'Blumhouse'}, bg='p_van', b=.3,
    steps=[{'h': '2015', 'label': 'Warner Bros. buys the film rights', 'sub': 'April 2015', 'at': A_('w')}, {'h': '2017', 'label': 'The film moves to Blumhouse', 'at': A_('b')}]),
 Dv('p9_columbus', ['p9_03', 'p9_04', 'p9_05'], 'fn_news', cues={'c': 'Chris Columbus', 'f': 'A script', 't': 'threw it away', 'd': 'entirely his fault'}, paper='The Trade', date='2018',
    head='A DIRECTOR SIGNS ON', headAt=A_('c'), sub='A script was finished. The studio liked it.\nScott threw it away, and took the blame.', subAt=A_('t')),
 Dv('p9_drafts', ['p9_05b', 'p9_06'], 'fn_tickets', cues={'w': 'The fans waited', 'f': 'fourteen drafts'}, bg='t_20151212_FNaF_TheNovel', b=.25, label='Drafts of the script', to=14, frm_=1, at=A_('f', -.6), dur=2.0, sub='around fourteen, to get it right'),
 C('p9_tammi', ['p9_07'], 'p_tammi', label='Emma Tammi', sub='director', cues={'e': 'Emma Tammi'}, labAt=A_('e')),
 Dv('p9_puppets', ['p9_07b'], 'fn_hud', cues={'r': 'were real'}, bg='p_cec_anim', b=.3, big={'top': 'The monsters on screen', 'text': 'REAL', 'at': A_('r'), 's': 170, 'sub': 'puppets, with weight'}),
 C('p9_josh', ['p9_08'], 'p_josh', label='Josh Hutcherson', sub='the night guard', cues={'j': 'Josh Hutcherson'}, labAt=A_('j')),
 C('p9_lillard', ['p9_08b'], 'p_lillard', label='Matthew Lillard', sub='the villain', cues={'m': 'Matthew Lillard'}, labAt=A_('m')),
 Dv('p9_open', ['p9_09', 'p9_09b'], 'fn_marquee', cues={'o': 'opened on', 's': 'streaming on Peacock', 'a': 'aimed at 2020'}, bg='p_van', b=.3, top='27 October 2023',
    lines=[{'t': "FIVE NIGHTS", 'at': A_('o'), 's': 90}, {'t': "AT FREDDY'S", 'at': A_('o', .7), 's': 90}, {'t': 'ALSO ON PEACOCK', 'at': A_('s'), 's': 50}]),
 Dv('p9_critics', ['p9_10', 'p9_10b', 'p9_10c'], 'fn_hud', cues={'c': 'Critics hated', 'm': 'Most reviews', 'a': 'A minus', 'f': 'full of things'}, bg='p_van', b=.35,
    rows=[{'label': 'Critics:', 'text': 'dull, not scary', 'at': A_('m'), 'c': '#ff3b30'}, {'label': 'CinemaScore:', 'text': 'A-', 'at': A_('a'), 'c': '#7dff9a'}], big={'at': A_('f', .5), 'text': 'made for the fans', 's': 110}),
 Dv('p9_80', ['p9_11', 'p9_11b'], 'fn_tickets', cues={'e': 'eighty million', 'b': 'biggest opening', 'd': 'Its first day'}, bg='p_van', b=.3, label='First weekend in America', to=80, cur='$', unit=' million', at=A_('e', -.4), dur=1.8, sub="Blumhouse's biggest opening ever"),
 P('p9_every', ['p9_11c'], ['p_van', 'p_drone']),
 Dv('p9_297', ['p9_12', 'p9_12b'], 'fn_marquee', cues={'w': 'Worldwide', 't': 'two hundred and ninety-seven', 'b': 'budget', 'f': 'For a while'}, bg='p_van', b=.3, top='Worldwide',
    lines=[{'t': '$297 MILLION', 'at': A_('t'), 's': 96}, {'t': 'BUDGET ABOUT $20 MILLION', 'at': A_('b'), 's': 50}]),
 Dv('p9_sequel', ['p9_13', 'p9_13b', 'p9_13c'], 'fn_clock', cues={'s': 'The sequel', 'm': 'MatPat', 'c': 'cinemas only'}, bg='p_drone', b=.35,
    steps=[{'h': '5 DEC', 'label': "Five Nights at Freddy's 2", 'sub': '2025, written by Scott Cawthon', 'at': A_('s')}, {'h': 'TOYS', 'label': 'the toy animatronics return', 'sub': 'one voiced by the Game Theorist himself', 'at': A_('m', -1.4)},
           {'h': 'ONLY', 'label': 'in cinemas', 'at': A_('c')}]),
 Dv('p9_64', ['p9_14', 'p9_15'], 'fn_tickets', cues={'s': 'sixty-four million', 'f': 'finished at'}, bg='p_drone', b=.3, label='First weekend', to=64, cur='$', unit=' million', at=A_('s', -.4), dur=1.6, sub='finished at around $240 million'),
 Dv('p9_half', ['p9_15c', 'p9_15b'], 'fn_hud', cues={'c': 'Critics disliked', 't': 'Two films', 'h': 'half a billion', 'b': 'beaver'}, bg='p_drone', b=.35,
    big={'top': 'Two films', 'text': 'Half a billion+', 'at': A_('h', -.3), 's': 150, 'sub': 'from a story that began with a beaver', 'subAt': A_('b', -.4)}),
 C('p9_still', ['p9_15d'], 'p_scott', label='Scott Cawthon', sub='still in Texas', cues={'s': 'Scott Cawthon'}, labAt=A_('s')),
 P('p9_more', ['p9_15e'], ['s2215390_ss_04', 's2638370_ss_03', 's2287520_ss_01']),
 Dv('p9_pixels', ['p9_15f'], 'fn_teaser', cues={'e': 'every few months', 'z': 'zoom in'}, src='t_20200807_obey', w=PM['t_20200807_obey'][0], h=PM['t_20200807_obey'][1], hidAt=A_('z'), cap='scottgames.com'),
 Dv('p9_beaver', ['p9_16', 'p9_17'], 'fn_nights', cues={'e': 'Eleven years', 'm': 'more than sixty', 'o': 'one more'}, bg='s319510_ss_07', b=.3, title='Scott Cawthon',
    rows=[{'t': '60+ games', 'sub': 'before anyone cared', 'at': A_('m'), 'c': '#a9b0a8'}, {'t': 'One more', 'sub': 'out of the thing they laughed at', 'at': A_('o'), 'star': A_('o', 1.0)}]),
 P('p9_strange', ['p9_17b'], ['s319510_ss_04', 's319510_ss_00']),
 Dv('p9_end', ['p9_18'], 'fn_hud', cues={'t': 'Twelve years', 'w': 'watching the cameras', 's': 'six A M'}, bg='s319510_ss_07', b=.5, night='Night 5', clock={'at': A_('t'), 'dur': 5.2, 'from': '1 AM', 'to': '6 AM'}),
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

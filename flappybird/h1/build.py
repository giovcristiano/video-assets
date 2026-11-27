"""The Entire Story of Flappy Bird: scene specs.   H1_VOICE=vincent python3 h1/build.py 1 2 3 4 5 6 7 8
Part 1 = cold open + chapter 1; parts 2 to 8 = chapters 2 to 8. Every duration and cue comes from Vincent's own take (tts/ev/vincent).
On screen: the film's own devices (rm/src/fbw.jsx: the game's world drawn from scratch, a plain marker instead of the bird) and real pictures
full frame (free-licence photographs and page captures, credits in h1/photos.json). Nobody is named on screen without a photograph."""
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tl import S, build, ROOT
from bk import *
from bk import _shift
def W(k, **kw): return Z('fb_' + k, **kw)
NPH = [0]; MISSING = set()
def F(key, at=0, out=None, label=None, sub=None, **kw):
    """a real picture, full frame, nothing on top unless a label is given (no credit line on screen: credits go in the description)"""
    if not have(key): MISSING.add(key); return []
    NPH[0] += 1; z = kw.pop('zoom', [[1.03, 1.1], [1.11, 1.04], [1.05, 1.12]][NPH[0] % 3]); e = dict(k='zphoto', src=key, at=at, zoom=z, fade=.25 if at == 0 else .4, vig=.14); e.update(kw)
    if label: e.update(label=label, labAt=_shift(at, .35))
    if sub: e['sub'] = sub
    if out is not None: e['out'] = out
    return [e]
# v2: real moving footage (h1/clips.json, cut by h1/clips.py into rm/public/a/vid/<key>.mp4), drawn on top of the scene from `at` to `out` (or the end of the scene).
# The sound of the film is v1's, unchanged: a clip sits over a picture or over a device's quiet stretch, and its label lands on the device's own sound where it replaces one.
CL = json.load(open(f'{os.path.dirname(os.path.abspath(__file__))}/clips.json'))['clips'] if os.path.exists(f'{os.path.dirname(os.path.abspath(__file__))}/clips.json') else {}
USED = []
def V(key, at=0, out=None, label=None, sub=None, labAt=None, subAt=None, **kw):
    """a real clip of the game (or of a game the script names): full frame when 1920 wide, otherwise framed at its own size or in a phone, never enlarged"""
    c = CL.get(key, {}); USED.append(key)
    if not os.path.exists(f'{ROOT}/rm/public/a/vid/{key}.mp4'): MISSING.add('vid:' + key)
    e = dict(k='fb_vid', src=key, at=at, size=c.get('size', [1920, 1080]), fade=.2 if at == 0 else .3, **kw)
    for f in ('framed', 'ph', 'gap'):
        if c.get(f) is not None and f not in e: e[f] = c[f]
    if label: e['label'] = label
    if sub: e['sub'] = sub
    if labAt is not None: e['labAt'] = labAt
    if subAt is not None: e['subAt'] = subAt
    if out is not None: e['out'] = out
    return [e]
def DONG(at=0, out=None, role='The creator of Flappy Bird', top=None, **kw):
    """Gio's photograph of Dong Nguyen (photos-from-gio/dong_nguyen.jpg, 739x415): a 350x415 crop shown at its own pixel size on a portrait card, never enlarged, never full frame"""
    e = dict(k='zwho', photo='dong_card', name='Dong Nguyen', role=role, at=at, pw=350, ph=415, zm=[1.0, 1.0], pos='50% 50%', s=84, **kw)
    if top: e['top'] = top
    if out is not None: e['out'] = out
    return [e] if have('dong_card') else (MISSING.add('dong_card') or [])
OR, RED, GRN, YEL = '#f8a62a', '#ff6a55', '#b6f27a', '#f8d21e'
def say(who, lines, mood='night', **kw): return W('say', who=who, lines=[dict(text=t, at=a, dur=d) for t, a, d in lines], mood=mood, **kw)
COLD = [
 B('c1', ['co01'], pre=.7, post=.5, enter='fade', flat=True, cues={'most': 'most downloaded', 'msg': 'a message'},
   els=[W('phone', chart=True, **{'from': 1}, to=1, climbAt=0, dur=.01, bar='Top Charts', tabs=['Paid', 'Free', 'Top Grossing'], head='8 February 2014', lines=[{'text': 'The most downloaded\nfree game on the iPhone', 'at': ['most', 0]}])] + F('com1', 0, ['most', -.25]) + V('k_c1', ['msg', -.3])),
 B('c2', ['co02'], post=.8, flat=True, cues={'h': '22 hours', 'cannot': 'I cannot'},
   els=[say('8 FEBRUARY 2014', [('"I am sorry \'Flappy Bird\' users,', .25, 1.6), ('22 hours from now, I will take \'Flappy Bird\' down.', ['h', -.1], 2.6), ('I cannot take this anymore."', ['cannot', -.1], 1.6)])]),
 B('c3', ['co03'], post=.5, flat=True, cues={'free': 'free', 'n': 'more than 50'},
   els=[W('score', over='More than', overAt=['n', -.2], score={'from': 0, 'to': 50, 'unit': ' MILLION', 'at': ['n', -.1], 'dur': 1.5}, at=['n', -.1], s=170, label='DOWNLOADS', labelAt=['n', .5])] + V('k_c3', 0, ['n', -.3])),
 B('c4', ['co04'], post=.6, flat=True, cues={'n': '50,000', 'day': 'a day'},
   els=[W('score', ad=True, over='By his own account', score={'from': 0, 'to': 50000, 'pre': '$', 'at': ['n', -.3], 'dur': 1.3}, at=['n', -.3], s=200, label='A DAY', labelAt=['day', -.1], sub='From the advertisements', subAt=['day', .5])] + V('k_c4', 0, ['n', -.5])),
 B('c5', ['co05'], post=.5, flat=True, cues={'han': 'Hanoi', 'two': 'in two'},
   els=F('hn_sky1', 0, label='Hanoi, Vietnam') + F('hn_old1', ['two', -.3])),
 B('c6', ['co06'], post=1.6, flat=True, cues={'h': '22 hours', 'gone': 'it was gone'},
   els=[W('run', pipes=[{'at': 1.0, 'g': .45}, {'at': ['gone', .25], 'g': .05, 'hit': True}], fill=False, count='all', s0=21, vals=['22'], vals0='21', scoreLabel='HOURS', over={'title': 'GONE', 'titleC': RED, 'medal': False, 'pw': 900, 'rows': [{'label': 'REMOVED BY', 'v': 'ITS MAKER', 's': 52}]})]),
 B('c7', ['co07'], post=.7, flat=True, els=F('cap_tw14b', 0, zoom=[1.0, 1.06])),
 B('c8', ['co08'], post=.6, flat=True, cues={'back': 'is back', 'he': 'He has'},
   els=[W('title', live=False, mood='night', over='Today', title='SAME NAME', sub='Not his game', subAt=['he', 0], at=['back', -.5], tap=True)] + V('k_c8', 0, ['he', -.2])),
 B('c9', ['co09'], pre=.3, post=1.3, flat=True, enter='fade', cues={'story': 'entire story'},
   els=[W('title', live=True, title='THE ENTIRE STORY OF\nFLAPPY BIRD', s=104, top=330, at=['story', -.2])]),
]
P1 = [
 CH(1, 'Hanoi', 'Who makes a game like that?'),
 B('who', ['p1_01'], pre=.4, post=.5, flat=True, enter='fade', cues={'m': 'is'}, els=F('hn_moto1', 0, b=.38, vig=.5) + DONG(['m', -.4])),
 B('vp', ['p1_02'], post=.5, flat=True, cues={'cap': 'the capital'}, els=F('hadong1', 0, label='A village near Hanoi') + F('hn_lake1', ['cap', -.4], label='Hanoi', sub='The capital of Vietnam')),
 B('mario', ['p1_03'], post=.5, flat=True, cues={'play': 'by playing'}, els=F('fami2', 0) + F('nes1', ['play', -.2], label='Super Mario Bros.', sub='Where he discovered video games')),
 B('age', ['p1_04', 'p1_05'], gaps=[.4], post=1.3, flat=True, cues={'a16': 'At 16', 'stud': 'while he was', 'won': 'he won', 'few': 'one of the few'},
   els=[W('run', pipes=[{'at': ['a16', 2.2], 'g': .55, 'label': 'His own games', 'sub': 'He starts writing them'}, {'at': ['won', 2.6], 'g': .35, 'label': 'An internship', 'sub': 'Punch Entertainment, Hanoi'}], vals=['16', '19'], vals0='', scoreLabel='AGE', fill=False)] +
       F('netshop', 0, ['a16', .2]) + F('hust1', ['stud', -.2], ['won', .3], label='A university in Hanoi', sub='Studying programming')),
 B('gears', ['p1_06'], post=.5, flat=True, cues={'name': 'studio name'}, els=[W('title', over='His studio name', title='.GEARS', s=170, at=['name', .5], tap=True)] + F('cap_gears14', 0, ['name', -.2], zoom=[1.0, 1.05])),
 B('pure', ['p1_07'], post=.6, flat=True, cues={'h': 'heavily', 'p': 'Pure'},
   els=[say('.GEARS, ON ITS GAMES', [('"heavily influenced by retro pixelated games"', ['h', -.2], 2.2), ('"pure, extremely hard and incredibly fun to play"', ['p', -.1], 2.6)], mood='day')] + V('k_pure', 0, ['p', -.4], label='Shuriken Block', sub='One of his .GEARS games')),
 B('based', ['p1_07b'], post=.5, flat=True, cues={'y': 'In 2022'}, els=F('hn_sky3', 0, label='Hanoi', sub='.GEARS is still based here · 5 employees listed in 2022') + F('hn_old2', ['y', -.2])),
 B('iph', ['p1_08'], post=.5, flat=True, cues={'pop': 'most popular', 'comp': 'too complicated'}, els=F('ip_old', 0, label='Then came the iPhone') + V('k_angry', ['pop', -.3], label='Angry Birds')),
 B('move', ['p1_09', 'p1_10'], gaps=[.4], post=.5, flat=True, cues={'game': 'A game for', 'also': 'He also'},
   els=[say('WHAT HE WANTED', [('Something simpler.', .3, .9), ('A game for people who are', ['game', -.1], 1.2), ('"always on the move".', ['game', 1.6], 1.0)], mood='day'), say('WESTERN GAMES', [('He found them overly complex.', ['also', .2], 1.5)], mood='day', on=['also', -.3], at=['also', -.3])]),
 B('bird', ['p1_11'], post=1.5, flat=True, cues={'y': 'In 2012', 'can': 'cancelled'},
   els=[W('run', head='2012', sub='A small pixel bird, for a platform game', pipes=[{'at': 1.3, 'g': .5}, {'at': ['can', .2], 'g': 1.0, 'hit': True}], noScore=True, fill=False, hy=110, over={'title': 'CANCELLED', 'titleC': RED, 'medal': False, 'pw': 900, 'rows': [{'label': 'THE PLATFORM GAME', 'v': 'NEVER RELEASED', 's': 46}]})]),
 B('kept', ['p1_12'], post=1.1, flat=True, els=[W('title', live=False, title='HE KEPT\nTHE BIRD', s=120, top=170, at=.2, my=700, tap=True, tx=1220, ty=760)]),
]
P2 = [
 CH(2, 'Three Days', 'How long does a hit take to make?'),
 B('days', ['p2_01'], pre=.4, post=.6, flat=True, enter='fade', cues={'acc': 'By his account', 'two': 'two to three'},
   els=[W('score', over='Built in', big='2 TO 3 DAYS', s=150, at=['two', -.2], sub='By his account', label='2013', labelAt=['two', .6])] + F('hn_old3', 0, ['acc', -.2], label='Hanoi')),
 B('flap', ['p2_02'], post=.6, flat=True, cues={'f': 'Flap Flap'}, els=[W('title', over='Its first name', title='FLAP FLAP', s=170, at=['f', -.1], tap=True)] + F('coffee', 0, ['f', -.3])),
 B('pong', ['p2_03'], post=.5, flat=True, cues={'b': 'bouncing'}, els=F('pp2', 0, label='The idea', sub='A ping-pong paddle') + F('pp1', ['b', -.2], label='Keep the ball in the air', sub='For as long as you can')),
 B('rules', ['p2_04'], post=.5, flat=True, cues={'tap': 'Tap to flap', 'no': 'do not'}, els=[W('title', live=True, title='TAP TO FLAP', s=150, top=250, at=['tap', -.1], sub="Do not touch anything", subAt=['no', 0], tap=True, tx=1500, ty=760)] + F('sub2', 0, ['tap', -.25]) + V('k_rules', 0, label='TAP TO FLAP', labAt=['tap', -.1], sub='Do not touch anything', subAt=['no', 0])),
 B('phys', ['p2_05'], post=.6, flat=True, cues={'r': 'moves to the right', 'f': 'It falls', 'up': 'only rises'},
   els=[W('run', noScore=True, pipes=[], seed=4, pops=[{'text': 'MOVES RIGHT', 'at': ['r', 0], 'x': 780, 'y': 150, 'sub': 'On its own'}, {'text': 'FALLS', 'at': ['f', 0], 'x': 780, 'y': 400, 'sub': 'On its own, too'}, {'text': 'TAP = UP', 'at': ['up', 0], 'x': 780, 'y': 640, 'c': YEL}])] + V('k_phys', 0, label='Tap, and it rises', labAt=['up', 0])),
 B('gap', ['p2_06'], post=.6, flat=True, cues={'pairs': 'in pairs', 'gap': 'a gap between', 'same': 'always the same', 'h': 'Only its height'},
   els=[W('gap', measureAt=['gap', 0], tag='THE GAP', tagSub='Always the same size', moves=[{'at': ['h', 0], 'g': .08}, {'at': ['h', .9], 'g': .95}, {'at': ['h', 1.8], 'g': .4}], head='Pipes, in pairs', headAt=['pairs', -.3])] + V('k_gap', 0, ['h', -.2])),
 B('point', ['p2_07'], post=2.2, flat=True, cues={'pt': 'one point', 'touch': 'Touch a pipe', 'over': 'is over'},
   els=[W('run', pipes=[{'at': 1.1, 'g': .5}, {'at': ['pt', .3], 'g': .3}, {'at': ['over', .1], 'g': 1.0, 'hit': True}], fill=False, count='all', over={'title': 'GAME OVER', 'medal': 'none', 'rows': [{'label': 'SCORE', 'v': '2'}, {'label': 'BEST', 'v': '2'}], 'btns': ['OK', 'SHARE']})] + V('k_point', 0, ['over', -.4])),
 B('medals', ['p2_08'], post=.7, flat=True, cues={'b': 'Bronze', 's': 'Silver', 'g': 'Gold', 'p': 'Platinum'},
   els=[W('medals', title='FOUR MEDALS', items=[{'m': 'bronze', 'label': 'BRONZE', 'val': '10', 'sub': 'points', 'at': ['b', 0]}, {'m': 'silver', 'label': 'SILVER', 'val': '20', 'sub': 'points', 'at': ['s', 0]}, {'m': 'gold', 'label': 'GOLD', 'val': '30', 'sub': 'points', 'at': ['g', 0]}, {'m': 'plat', 'label': 'PLATINUM', 'val': '40', 'sub': 'points', 'at': ['p', 0]}], pw=1400)]),
 B('hard', ['p2_09'], post=.7, flat=True, cues={'easy': 'much easier', 'bor': 'boring', 'hard': 'made it harder'},
   els=[W('gap', gap=510, gaps=[{'at': ['hard', -.1], 'gap': 312}], head='The first version', sub='Much easier', subAt=['easy', -.2], flyAt=1.2, flyDur=2.4, measureAt=['hard', .5], tag='HARDER', tagSub='The version he released', pops=[{'text': 'BORING', 'at': ['bor', -.1], 'x': 140, 'y': 520, 'sub': 'His verdict'}])] + V('k_hard', 0, label='The version he released', sub='Harder', labAt=['hard', 0])),
 B('free', ['p2_10'], post=.6, flat=True, cues={'ad': 'with advertisements', 'jp': 'very common'},
   els=[W('score', ad=True, adAt=['ad', -.1], big='FREE', s=210, at=.3, label='With advertisements inside', labelS=44, labelAt=['ad', 0], sub='"very common in the Japanese market"', subAt=['jp', -.2])] + F('unbox', 0, .9) + V('k_free', .9, label='Free, with advertisements inside', labAt=['ad', 0], sub='"very common in the Japanese market"', subAt=['jp', -.2])),
 B('rel', ['p2_11'], post=.6, flat=True, cues={'fb': 'Flappy Bird came'},
   els=[W('title', over='24 May 2013', title='FLAPPY BIRD', s=150, sub='Out on the iPhone', at=['fb', -.2], tap=True)] + F('ip5a', 0, ['fb', -.3], label='24 May 2013')),
 B('nowhere', ['p2_12', 'p2_13'], gaps=[.4], post=.6, flat=True, cues={'no': 'nowhere', 'sep': 'In September', 'sat': 'Then it sat', 'th': 'thousands'},
   els=[W('bars', head='At first: nowhere', bars=[{'label': m, 'v': .035, 'at': .3 + i * .22} for i, m in enumerate(['May', 'Jun', 'Jul', 'Aug', 'Sep'])], out=['sat', -.2]),
        W('phone', on=['sat', -.2], at=['sat', -.2], bar='Free Games', rows=[{'title': t, 'at': ['sat', .2 + i * .22], 'ours': t == 'Flappy Bird'} for i, t in enumerate(['A free game', 'Another free game', 'One more free game', 'Flappy Bird', 'A free game', 'Another free game', 'One more free game'])], head='In the store', lines=[{'text': 'One of thousands\nof free games', 'at': ['th', -.2]}])] +
       V('k_ios7', ['sep', -.2], ['sat', -.2], label='September 2013', sub='An update for iOS 7')),
]
P3 = [
 CH(3, 'Number One', 'What happened in January 2014?'),
 B('move3', ['p3_01'], pre=.4, post=.5, flat=True, enter='fade', cues={'mv': 'it started'}, els=F('hn_night1', 0, label='Late 2013') + V('k_move3', ['mv', -.9])),
 B('dist', ['p3_02', 'p3_03'], gaps=[.4], post=1.4, flat=True, cues={'d': 'Distimo', 'n16': 'On the 16th', 'fam': 'family games', 'd13': 'On the 13th', 'main': 'the main chart'},
   els=[W('run', noScore=True, fill=False, head='The climb', sub='Traced by the analytics firm Distimo', subAt=['d', 0], hy=90, pipes=[{'at': ['n16', 2.6], 'g': .7, 'label': '16 November 2013', 'sub': 'A US chart for family games'}, {'at': ['d13', 3.0], 'g': .4, 'label': '13 December 2013', 'sub': 'US top free iPhone apps'}])] + F('hn_train', 0, ['d', -.3]) + V('k_dist', ['n16', 3.4], ['d13', 2.7])),
 B('one', ['p3_04'], post=.9, flat=True, cues={'n': 'number one'},
   els=[W('phone', chart=True, **{'from': 30}, to=1, climbAt=.2, dur=2.5, bar='Top Charts', tabs=['Paid', 'Free', 'Top Grossing'], head='17 January 2014', lines=[{'text': 'Top free iPhone app\nin the United States', 'at': ['n', .4]}])]),
 B('china', ['p3_05'], post=.6, flat=True, cues={'cn': 'China', 'uk': 'Britain', 'new': 'the new Angry'},
   els=[W('medals', list=True, title='TOP OF THE FREE CHART', titleS=60, items=[{'m': 'gold', 'label': 'United States', 'val': '#1', 'at': .3}, {'m': 'gold', 'label': 'China', 'val': '#1', 'at': ['cn', -.1]}, {'m': 'gold', 'label': 'United Kingdom', 'sub': 'Touted as "the new Angry Birds"', 'val': '#1', 'at': ['uk', -.1]}])]),
 B('pew', ['p3_06'], post=.5, flat=True, cues={'p': 'PewDiePie'}, els=F('pewd', 0, label='PewDiePie', sub='The surge is often linked to one of his videos · pictured in 2015', pos='80% 25%')),
 B('luck', ['p3_07'], post=.6, flat=True, cues={'no': 'no promotion', 'luck': 'possibly luck'},
   els=[say('ASKED HOW IT HAPPENED', [('No promotion at all.', ['no', -.1], 1.0), ('Possibly "luck".', ['luck', -.2], .9)], mood='day', pw=1100, s=70, at=['no', -.6])] + F('hn_lake1', 0, ['no', -.7], b=.38, vig=.5) + DONG(.15, ['no', -.7])),
 B('brutal', ['p3_08'], post=2.0, flat=True, cues={'br': 'brutal', 'half': 'half an hour', 'five': 'a score of 5'},
   els=[W('run', s0=3, count='all', fill=False, pipes=[{'at': .9, 'g': .5}, {'at': 2.6, 'g': .3}, {'at': ['five', .5], 'g': 1.0, 'hit': True}], over={'title': 'GAME OVER', 'medal': 'none', 'rows': [{'label': 'SCORE', 'v': '5'}, {'label': 'TIME SPENT', 'v': '30 MIN', 's': 50}], 'note': 'One player, by his own account'})] + V('k_brutal', 0, ['five', -.3])),
 B('ign', ['p3_09'], post=.5, flat=True, cues={'n': '5.4', 'sh': 'as addictive'},
   els=[W('bars', head='The critics', bars=[{'label': 'IGN', 'v': .54, 'val': '5.4', 'sub': 'out of 10', 'at': ['n', -.4]}, {'label': 'A perfect score', 'v': 1.0, 'val': '10', 'at': .2, 'dead': True}], span=520, sub='"as addictive as it was shallow"', subAt=['sh', -.2], maxH=470)]),
 B('huff', ['p3_10'], post=.5, flat=True, cues={'i': 'insanely'}, els=[say('THE HUFFINGTON POST', [('"insanely irritating, difficult and frustrating"', ['i', -.2], 2.4)], mood='day')]),
 B('meta', ['p3_10b', 'p3_10c'], gaps=[.4], post=.5, flat=True, cues={'n': '52', 'none': 'None of it'},
   els=[W('bars', head='Metacritic', bars=[{'label': 'Average review', 'v': .52, 'val': '52', 'sub': 'out of 100', 'at': ['n', -.4]}, {'label': 'The top mark', 'v': 1.0, 'val': '100', 'at': .2, 'dead': True}], span=520, maxH=470)] + V('k_meta', ['none', -.5])),
 B('android', ['p3_11', 'p3_11b'], gaps=[.4], post=.5, flat=True, cues={'acc': 'According', 'gp': 'through Google'}, els=F('cap_gplay', 0, zoom=[1.0, 1.05]) + V('k_and1', ['gp', -.2], label='30 January 2014', sub='On Android, through Google Play')),
 B('most', ['p3_12'], post=.6, flat=True, cues={'most': 'most downloaded'},
   els=[W('over', title='JANUARY 2014', medal='gold', medalAt=['most', 0], rows=[{'label': 'ON THE APP STORE', 'v': 'MOST\nDOWNLOADED\nAPP', 's': 44, 'at': ['most', -.2]}], ph=420, at=['most', -.7])] + F('apl1', 0, ['most', -.8])),
 B('verge', ['p3_13'], post=.6, flat=True, cues={'told': 'told The Verge', 'n': 'Around 50,000', 'day': 'a day'},
   els=[W('score', ad=True, over='What the advertisements brought in', score={'from': 0, 'to': 50000, 'pre': '$', 'at': ['n', .1], 'dur': 1.2}, at=['n', .1], s=200, label='A DAY', labelAt=['day', -.1], sub='As he told The Verge', subAt=['day', .5])] + V('k_verge', 0, ['n', -.3], label='Early February 2014')),
 B('fifty', ['p3_14'], post=.6, flat=True, cues={'n': 'more than 50'},
   els=[W('score', over='More than', score={'from': 0, 'to': 50, 'unit': ' MILLION', 'at': ['n', -.1], 'dur': 1.4}, at=['n', -.1], s=170, label='DOWNLOADS', labelAt=['n', .6])]),
 B('others', ['p3_15'], post=.7, flat=True, cues={'a': 'Super Ball', 'b': 'Shuriken'},
   els=[W('medals', list=True, title='HIS OTHER GAMES', titleS=60, items=[{'m': 'silver', 'label': 'Super Ball Juggling', 'sub': 'On the App Store', 'val': '6TH', 'at': ['a', -.1]}, {'m': 'bronze', 'label': 'Shuriken Block', 'sub': 'On the App Store', 'val': '18TH', 'at': ['b', -.1]}])]),
]
P4 = [
 CH(4, 'The Backlash', 'What did everyone want from him?'),
 B('turn', ['p4_01'], pre=.4, post=.5, flat=True, enter='fade', els=V('k_turn', 0)),
 B('bots', ['p4_02'], post=.6, flat=True, cues={'bots': 'bots'},
   els=[W('phone', chart=True, **{'from': 1}, to=1, climbAt=0, dur=.01, bar='Top Charts', tabs=['Paid', 'Free', 'Top Grossing'], head='Bots?', headAt=['bots', -.2], lines=[{'text': 'An online marketer\nsuspected the climb was faked', 'at': ['bots', .3]}])] + V('k_bots', 0, label='Bots?', labAt=['bots', -.2], sub='An online marketer suspected the climb was faked', subAt=['bots', .3])),
 B('peace', ['p4_03'], post=.6, flat=True, cues={'told': 'He told', 'q': "I'd like"},
   els=[say('TO THE DAILY TELEGRAPH', [('"I\'d like to make my games in peace."', ['q', -.1], 1.9)], at=['told', -.3])] + F('hn_lake3', 0, ['told', -.4])),
 B('news', ['p4_04'], post=.6, flat=True, cues={'q': 'If I did'}, els=[say('TO NEWSWEEK', [('"If I did fake it, should Apple let it live for months?"', ['q', -.1], 2.6)])]),
 B('kotaku', ['p4_05', 'p4_06'], gaps=[.4], post=.7, flat=True, cues={'rip': 'ripped-off', 'pipes': 'the green pipes', 'mario': 'which looked', 'corr': 'It later', 'new': 'a new albeit'},
   els=[W('gap', head='Kotaku', sub='A story about the art', measureAt=99, pops=[{'text': '"ripped-off art"', 'at': ['rip', -.1], 'x': 110, 'y': 400, 's': 64, 'c': RED}, {'text': '"a new albeit\nunoriginal drawing"', 'at': ['new', -.1], 'x': 110, 'y': 560, 's': 54, 'sub': 'Its correction'}], x=1300)] +
       V('k_smb2', ['rip', 1.6], ['corr', -.2], label='The pipes looked like the ones in Mario', labAt=['mario', -.2])),
 B('piou', ['p4_07'], post=.6, flat=True, cues={'g': 'a 2011 game', 'name': 'Piou Piou', 'bird': 'A small yellow'},
   els=[W('over', title='A 2011 GAME', medal=False, pw=1200, at=['g', -.3], rows=[{'label': 'FROM FRANCE', 'v': 'PIOU PIOU\nVS. CACTUS', 's': 50, 'at': ['name', -.1]}, {'label': 'YOU TAP', 'v': 'A SMALL YELLOW BIRD', 's': 36, 'at': ['bird', 0]}])] + F('kiosk', 0, ['g', -.3], label='Newspapers in France and Vietnam') + V('k_piou', ['name', 1.0], label='Piou Piou vs. Cactus', sub='A 2011 game from France')),
 B('kek', ['p4_08'], post=.6, flat=True, cues={'sim': 'very similar', 'c': 'He contacted', 'nk': 'did not think'},
   els=[say('ITS FRENCH DEVELOPER', [('The two games are "very similar".', ['sim', -.6], 1.5)], mood='day', out=['c', -.2]), say('THE ANSWER HE GOT', [('He did not think he had known the game.', ['nk', -.6], 2.0)], mood='day', on=['c', -.2], at=['c', -.2])]),
 B('players', ['p4_09'], post=.5, flat=True, cues={'wr': 'people wrote', 'br': 'break their phones', 'ad': 'Adults'},
   els=V('k_players', 0, ['br', -.9], label='And then, the players') + F('brk1', ['br', -.9], label='Broken phones', sub='As reported by Rolling Stone') + F('wom3', ['ad', -.2])),
 B('hurt', ['p4_10'], post=.6, flat=True, cues={'a': 'At first', 'b': 'But I realize'},
   els=[say('HE SAID LATER', [('"At first I thought they were just joking.', ['a', 0], 1.9), ('But I realize they really hurt themselves."', ['b', -.1], 2.2)])]),
 B('parents', ['p4_11'], post=.5, flat=True, cues={'ph': 'his photograph'}, els=F('alley', 0) + F('hn_moto2', ['ph', -.3], label='Hanoi', sub='His parents learned it from the news')),
 B('ruin', ['p4_12'], post=.5, flat=True, els=F('hn_tr1', 0)),
 B('post', ['p4_13'], post=.6, flat=True, cues={'p': 'he posted', 'h': '22 hours'},
   els=[say('8 FEBRUARY 2014', [('"22 hours from now, I will take \'Flappy Bird\' down."', ['p', -.2], 2.2)], title='22 HOURS', titleS=110, titleC=YEL, at=['h', -.2])] + F('cap_tw14b', 0, ['h', -.3], zoom=[1.3, 1.42], org='35% 90%')),
 B('ten', ['p4_14'], post=.6, flat=True, cues={'n': 'another 10'},
   els=[W('score', over='In those 22 hours', score={'from': 0, 'to': 10, 'unit': ' MILLION', 'at': ['n', -.1], 'dur': 1.3}, at=['n', -.1], s=170, label='MORE DOWNLOADS', labelAt=['n', .7])] + V('k_ten', 0, ['n', 0])),
 B('removed', ['p4_15'], post=1.0, flat=True, cues={'rm': 'removed', 'as': 'App Store', 'gp': 'Google Play'},
   els=[W('phone', bar='Search', rows=[{'title': 'Flappy Bird', 'sub': '.GEARS Studios', 'ours': True, 'at': .15, 'goneAt': ['rm', .1]}], head='February 2014', lines=[{'text': 'Gone from the App Store', 'at': ['as', -.1]}, {'text': 'Gone from Google Play', 'at': ['gp', -.1]}])]),
]
P5 = [
 CH(5, 'Gone Forever', 'Why would anyone delete it?'),
 B('sale', ['p5_01'], pre=.4, post=.5, flat=True, enter='fade', cues={'so': 'So the phones'}, els=V('k_sale', 0, ['so', -.1]) + F('s4b', ['so', -.2], label='Phones with the game on them', sub='Up for sale')),
 B('ebay', ['p5_02'], post=.7, flat=True, cues={'a': '1,499', 'b': 'over 90,000'},
   els=[W('bars', head='On eBay', sub='Phones with Flappy Bird installed', bars=[{'label': 'Asking price', 'v': .05, 'val': '$1,499', 'sub': 'or more', 'at': ['a', -.2], 'vs': 64}, {'label': 'Bids on some listings', 'v': 1.0, 'val': 'OVER $90,000', 'at': ['b', -.2], 'vs': 64}], span=640, cx=1080, maxH=500)] + F('ebay1', 0, ['a', -.6], label='eBay')),
 B('ebay2', ['p5_03'], post=.6, flat=True, cues={'down': 'took the listings', 'rule': 'Its rules'},
   els=[W('over', title='LISTINGS', medal=False, pw=1150, rows=[{'label': 'ON EBAY', 'v': 'TAKEN DOWN', 'c': RED, 'at': ['down', .2]}, {'label': 'THE RULE, BEFORE A PHONE IS SOLD', 'v': 'FACTORY RESET', 's': 50, 'at': ['rule', .4]}])]),
 B('nin', ['p5_04'], post=.5, flat=True, cues={'nin': 'that Nintendo', 'den': 'A Nintendo spokesman'},
   els=F('vnnews', 0, label='A theory, reported in Vietnam') + F('nin1', ['nin', -.3], label='Nintendo, Kyoto', sub='The theory: a legal challenge') + F('nin2', ['den', -.2], label='Denied', sub='By a Nintendo spokesman, to The Wall Street Journal')),
 B('forbes', ['p5_05'], post=.4, flat=True, els=F('forbes', 0, label='Forbes', sub='February 2014')),
 B('q1', ['p5_06'], post=.6, flat=True, cues={'a': 'Flappy Bird was', 'b': 'But it happened', 'c': 'I think'},
   els=[say('TO FORBES', [('"Flappy Bird was designed to play in a few minutes when you are relaxed.', ['a', 0], 3.2), ('But it happened to become an addictive product.', ['b', -.1], 2.3), ('I think it has become a problem."', ['c', -.1], 1.6)], s=50)]),
 B('q2', ['p5_07'], post=.9, flat=True, cues={'a': 'To solve', 'b': "It's gone"},
   els=[say('TO FORBES', [('"To solve that problem, it\'s best to take down Flappy Bird.', ['a', 0], 2.6), ('It\'s gone forever."', ['b', -.1], 1.1)], s=54)]),
 B('sleep', ['p5_08'], post=.5, flat=True, cues={'once': 'once the game'}, els=F('wom1', 0) + F('hadong2', ['once', -.3])),
 B('earn', ['p5_09'], post=.6, flat=True, cues={'kept': 'kept earning', 'no': 'nobody new'},
   els=[W('phone', bar='Search', rows=[{'title': 'Flappy Bird', 'sub': '.GEARS Studios', 'at': 0, 'goneAt': 0}], head='After the removal', lines=[{'text': 'Copies already on phones\nkept earning', 'at': ['kept', -.3]}, {'text': 'No new downloads', 'at': ['no', -.1], 'c': RED}])] + V('k_earn', 0, ['no', -.3], label='Copies already on phones kept earning', labAt=['kept', -.3])),
 B('off', ['p5_10'], post=2.2, flat=True, cues={'one': 'at number one', 'off': 'switched off'},
   els=[W('run', count='all', s0=0, vals0='#1', vals=['#1', '#1'], fill=False, pipes=[{'at': 1.0, 'g': .5}, {'at': ['off', .5], 'g': .02, 'hit': True}], over={'title': 'SWITCHED OFF', 'titleC': RED, 'medal': 'gold', 'rows': [{'label': 'PRICE', 'v': 'FREE'}, {'label': 'RANK', 'v': '#1'}]})] + V('k_off', 0, ['one', .9])),
]
P6 = [
 CH(6, 'Sixty a Day', 'What fills the gap?'),
 B('gap6', ['p6_01'], pre=.4, post=.6, flat=True, enter='fade', cues={'not': 'did not stay'},
   els=[W('gap', tag='THE GAP', tagSub='In the store', measureAt=.4, flyAt=['not', -.2], flyDur=2.2, mx=300)] + V('k_gap6', ['not', -.6])),
 B('cnet', ['p6_02', 'p6_03'], gaps=[.4], post=.6, flat=True, cues={'seven': 'seven Flappy', 'bleak': 'pretty bleak', 'sp': 'Splashy Fish'},
   els=[W('phone', bar='Search', rows=[{'title': 'A Flappy copycat', 'at': ['seven', -.2 + i * .16]} for i in range(6)] + [{'title': 'Splashy Fish', 'sub': 'The underwater one', 'ic': '#2f8fe0', 'at': ['sp', -.1]}], head='Two days later', lines=[{'text': 'CNET reviews seven copycats', 'at': ['seven', 0]}, {'text': '"pretty bleak"', 'at': ['bleak', -.1], 'c': RED}, {'text': 'The closest: Splashy Fish', 'at': ['sp', .2], 'c': YEL}])] + V('k_tux', ['seven', 1.4], ['bleak', -.3], label='Flappy Tux', sub='A free clone') + V('k_crashy', ['bleak', 1.0], ['sp', -.3], label='Crashy Plane', sub='Another free clone') + V('k_splashy', ['sp', -.3], label='Splashy Fish', sub='The closest to the real thing, said CNET')),
 B('sixty', ['p6_04'], post=.7, flat=True, cues={'avg': 'On average', 'n': '60 Flappy'},
   els=[W('score', flock=18, flockAt=['n', -.3], score={'from': 0, 'to': 60, 'at': ['n', -.2], 'dur': 1.2}, at=['n', -.2], label='CLONES A DAY', labelAt=['n', .6], sub='Reaching the App Store, on average · counted by Pocket Gamer', subAt=['n', 1.2])] + V('k_sixty', 0, ['avg', -.2])),
 B('third', ['p6_05'], post=.7, flat=True, cues={'a': 'Out of 293', 'b': '95 were', 'c': 'About one'},
   els=[W('bars', head='The Guardian counted', sub='About one in three', subAt=['c', -.1], bars=[{'label': 'New iPhone games', 'v': 1.0, 'val': '293', 'at': ['a', -.1]}, {'label': 'Flappy Bird clones', 'v': .324, 'val': '95', 'at': ['b', -.2], 'c': YEL}], span=560, cx=1120, maxH=480)] + V('k_third', 0, ['a', -.6])),
 B('reject', ['p6_06'], post=.6, flat=True, cues={'rej': 'began rejecting', 'w': 'the word Flappy'},
   els=[W('phone', bar='New submissions', rows=[{'title': 'Flappy ' + '_' * 8, 'at': .3 + i * .15, 'blockAt': ['rej', .2 + i * .25]} for i in range(5)], head='Apple and Google', headAt=.2, lines=[{'text': 'Games with "Flappy"\nin the name: rejected', 'at': ['w', -.3]}])] + F('goog2', 0, .9) ),
 B('bert', ['p6_07'], post=.5, flat=True, cues={'band': 'The band'}, els=V('k_bert', 0, ['band', -.2], label='Flappy Bert', sub='Made by Sesame Street') + F('fob', ['band', -.2], label='Fall Out Boy', sub='Made Fall Out Bird')),
 B('tom', ['p6_07b'], post=.6, flat=True, cues={'t': 'Flappy Tom'},
   els=[W('medals', list=True, title='EVERYONE MADE ONE', titleS=60, items=[{'label': 'Flappy Bert', 'sub': 'Sesame Street', 'at': .2}, {'label': 'Fall Out Bird', 'sub': 'Fall Out Boy', 'at': .5}, {'label': 'Flappy Tom', 'sub': 'A mini-game in My Talking Tom', 'm': 'gold', 'at': ['t', -.1]}])] + V('k_tom', 0, label='Flappy Tom', sub='A mini-game in My Talking Tom', labAt=['t', -.1])),
 B('malware', ['p6_08'], post=.6, flat=True, cues={'mal': 'contained malware', 'bill': 'phone bill'},
   els=[W('over', mood='night', title='WARNING', titleC=RED, medal=False, pw=1200, at=['mal', -1.0], rows=[{'label': 'COPIES ON ALTERNATIVE ANDROID STORES', 'v': 'MALWARE', 'at': ['mal', 0], 'c': RED}, {'label': 'ON THE PHONE BILL', 'v': 'UNAUTHORISED\nCHARGES', 's': 44, 'at': ['bill', -.6]}], ph=470)] + F('lawn1', 0, ['mal', -1.1])),
 B('code', ['p6_09'], post=.5, flat=True, cues={'les': 'a set of lessons', 'they': 'They let'}, els=F('hoc1', 0, label='February 2014', sub='Code.org publishes lessons · an Hour of Code class, pictured that year') + V('k_code', ['they', -.2], label='Make your own Flappy Bird clone', sub='Code.org')),
 B('lolli', ['p6_10'], post=.5, flat=True, cues={'in': 'In Android Lollipop', 'robot': 'a small robot'}, els=F('lawn2', 0, label='Google hid one inside Android') + V('k_lolli', ['in', -.2], label='Android Lollipop', sub='A secret game: a robot flying between lollipops')),
 B('six', ['p6_11'], post=.6, flat=True, cues={'n': 'up to 6'}, els=[W('score', mood='night', flock=6, big='6', s=260, at=['n', 0], label='PLAYERS AT ONCE', sub='In the next version of Android', over='The secret game')]),
 B('doodle', ['p6_12'], post=.5, flat=True, cues={'wc': 'the World Cup', 'ice': 'the Ice Bucket'}, els=F('goog1', 0, label="New Year's Eve 2014", sub='A Google Doodle of the most searched things of the year') + F('wc', ['wc', -.2], label='The World Cup') + F('ice', ['ice', -.2], label='The Ice Bucket Challenge')),
 B('seth', ['p6_13'], post=.5, flat=True, els=V('k_seth', 0, label='2016', sub='Rebuilt inside Super Mario World, by injecting code')),
 B('drg', ['p6_14'], post=.6, flat=True, cues={'on': 'The game on it', 'j': 'Jetty Boot'},
   els=[W('title', mood='night', over='Deep Rock Galactic, 2023', title='JETTY BOOT', s=150, sub='A Flappy Bird parody, on an arcade cabinet in its bar', at=['on', -.2])] + F('arc1', 0, ['on', -.3]) + V('k_jetty', ['on', -.3], label='Jetty Boot', sub='Deep Rock Galactic, 2023')),
 B('genre', ['p6_15'], post=1.0, flat=True, cues={'g': 'a genre'}, els=[W('score', flock=24, big='A GENRE', s=170, at=['g', -.2], over='One small game, made in a few days')] + V('k_genre', 0, label='A genre of its own', labAt=['g', -.2])),
]
P7 = [
 CH(7, 'Take a Break', 'Would he ever bring it back?'),
 B('rs', ['p7_01', 'p7_02'], pre=.4, gaps=[.4], post=.6, flat=True, enter='fade', cues={'age': 'He was 28', 'quit': 'had quit'},
   els=[W('over', title='MARCH 2014', medal=False, pw=1000, at=['age', -.4], rows=[{'label': 'AGE', 'v': '28', 'at': ['age', .2]}, {'label': 'HIS JOB', 'v': 'QUIT', 'at': ['quit', .1]}])] + F('tol', 0, ['age', -.5], label='Hanoi')),
 B('good', ['p7_03'], post=.6, flat=True, cues={'a': "I can't", 'b': "But I'm"},
   els=[say('TO ROLLING STONE', [('"I can\'t go back to my life before,', ['a', 0], 1.7), ('but I\'m good now."', ['b', -.1], 1.0)], mood='day', s=64)]),
 B('fate', ['p7_04'], post=.6, flat=True, cues={'q': "I'm master"},
   els=[say('WHY HE REMOVED IT', [('"I\'m master of my own fate."', ['q', -.1], 1.6)], mood='day', s=68, at=['q', -.7])] + F('lb1', 0, ['q', -.8])),
 B('three', ['p7_05'], post=.6, flat=True, cues={'n': 'three new', 'rule': 'rule out'},
   els=[W('bars', head='What next?', bars=[{'label': 'New game', 'v': .45, 'at': ['n', -.1]}, {'label': 'New game', 'v': .45, 'at': ['n', .2]}, {'label': 'New game', 'v': .45, 'at': ['n', .5]}, {'label': 'Flappy Bird?', 'v': .85, 'val': '?', 'at': ['rule', -.1], 'c': YEL}], span=1150)] + F('morning', 0, ['n', -.4])),
 B('break', ['p7_06'], post=.8, flat=True, cues={'w': 'a warning', 'q': 'Please take'},
   els=[say('IF IT EVER CAME BACK', [('"Please take a break."', ['q', -.1], 1.3)], mood='day', title='WARNING', titleAt=['w', 0], titleC=OR, s=84, pw=1200, btns=['OK'], btnAt=['q', 1.4])]),
 B('cnbc', ['p7_07'], post=1.6, flat=True, cues={'may': 'In May', 'aug': 'in August', 'multi': 'multiplayer'},
   els=[W('run', noScore=True, fill=False, head='2014', hy=90, pipes=[{'at': ['may', 2.4], 'g': .6, 'label': 'May', 'sub': 'He tells CNBC it will return'}, {'at': ['aug', 2.6], 'g': .35, 'label': 'August', 'sub': 'With multiplayer, and less addictive'}])]),
 B('family', ['p7_08'], post=.5, flat=True, cues={'did': 'it did', 'fam': 'Flappy Birds Family', 'dev': 'one device'},
   els=[W('title', over='August 2014', title='FLAPPY BIRDS\nFAMILY', s=120, top=190, at=['fam', -.2], my=760)] + F('ftv1', ['dev', -.2], label='One device only', sub='The Amazon Fire TV') + V('k_fam', 0, ['dev', -.2], label='Flappy Birds Family', labAt=['fam', -.2], sub='August 2014')),
 B('fam2', ['p7_09'], post=.6, flat=True, cues={'obs': 'new obstacles', 'mp': 'multiplayer', 'never': 'never came back'},
   els=[W('over', title='FLAPPY BIRDS FAMILY', titleS=64, medal=False, pw=1150, rows=[{'label': 'NEW OBSTACLES', 'v': 'YES', 'at': ['obs', 0], 'c': GRN}, {'label': 'MULTIPLAYER', 'v': 'YES', 'at': ['mp', 0], 'c': GRN}, {'label': 'THE ORIGINAL, BACK ON PHONES', 'v': 'NEVER', 'at': ['never', 0], 'c': RED}])] + V('k_fam2', 0, ['never', -.3], label='New obstacles, and multiplayer', labAt=['obs', 0])),
 B('swing', ['p7_10'], post=.5, flat=True, cues={'d': 'on the 21st', 'sc': 'Swing Copters', 'hard': 'even harder'},
   els=[W('title', mood='night', over='21 August 2014', title='SWING COPTERS', s=130, sub='Even harder to control', subAt=['hard', -.1], at=['sc', -.2])] + F('hn_sky2', 0, ['sc', -.3]) + V('k_swing', ['sc', 1.6], label='Swing Copters', sub='Even harder to control', subAt=['hard', -.1])),
 B('swing2', ['p7_11'], post=.5, flat=True, els=[W('title', mood='night', over='December 2015', title='SWING COPTERS 2', s=120, at=.3)] + V('k_swing2', 0, label='Swing Copters 2', sub='December 2015', labAt=.3)),
 B('arcade', ['p7_12'], post=.5, flat=True, cues={'coin': 'operated by coins'}, els=F('fb_arcade', 0, label='The arcade machine', sub='Licensed, and built by Bay Tek Games') + V('k_arcade', ['coin', -.8])),
 B('spinki', ['p7_13'], post=.6, flat=True, cues={'n': 'Ninja Spinki', 'not': 'Nothing like'},
   els=[W('title', over='January 2017', title='NINJA SPINKI\nCHALLENGES', s=110, top=190, at=['n', -.2], sub='Nothing like Flappy Bird. Just as difficult.', subAt=['not', 0], my=780)] + F('hn_train2', 0, ['n', -.3]) + V('k_spinki', ['n', 2.0], label='Ninja Spinki Challenges', sub='January 2017')),
 B('boop', ['p7_13b'], post=.5, flat=True, cues={'b': 'BOOP'}, els=[W('title', over='2022', title='BOOP', s=190, sub='A basketball game', at=['b', -.2])] + F('hn_air', 0, ['b', -.3])),
 B('site', ['p7_13c'], post=.5, flat=True, cues={'orig': 'Flappy Bird, the original'}, els=F('cap_dotgears', 0, zoom=[1.0, 1.04]) + F('cap_dotgears2', ['orig', -1.0], zoom=[1.0, 1.05])),
 B('silent', ['p7_14'], post=.8, flat=True, cues={'sil': 'went silent', 'seven': 'seven years'},
   els=[W('bars', mood='night', head='His account', sub='Silent for seven years', subAt=['seven', -.2], bars=[{'label': str(y), 'v': .03, 'at': ['sil', -.2 + i * .16], 'ls': 34} for i, y in enumerate(range(2017, 2025))], span=1480, cx=1000)] + F('flagt', 0, ['sil', -.3])),
]
P8 = [
 CH(8, 'The Name', 'Who owns Flappy Bird now?'),
 B('name', ['p8_01'], pre=.4, post=.6, flat=True, enter='fade', cues={'n': 'the name'}, els=[W('title', title='THE NAME', s=170, at=.25, sub='What he did not hold on to', subAt=['n', -.6], tap=True)] + V('k_name', ['n', -.6])),
 B('tm', ['p8_02', 'p8_03'], gaps=[.4], post=.6, flat=True, cues={'g': 'Gametech', 'us': 'United States', 'ab': 'declared abandoned', 'dec': 'in a decade'},
   els=[W('over', title='TRADEMARK', medal=False, pw=1200, at=['us', -.3], rows=[{'label': 'FILED BY', 'v': 'GAMETECH HOLDINGS', 's': 44, 'at': ['us', 0]}, {'label': 'THE CLAIM', 'v': 'ABANDONED', 'at': ['ab', 0]}, {'label': 'NAME NOT USED FOR', 'v': 'A DECADE', 'at': ['dec', 0]}])] + F('uspto', 0, ['us', -.4], label='The United States trademark office')),
 B('term', ['p8_04'], post=.8, flat=True, cues={'no': 'did not contest', 'd': 'On the 12th', 'term': 'terminated'},
   els=[W('over', title='12 JANUARY 2024', titleS=76, medal=False, pw=1200, rows=[{'label': 'CONTESTED', 'v': 'NO', 'at': ['no', 0], 'c': RED}, {'label': 'HIS TRADEMARK', 'v': 'FLAPPY BIRD', 'at': .4}], stamp={'text': 'TERMINATED', 'at': ['term', 0]})]),
 B('found', ['p8_05'], post=.6, flat=True, cues={'grp': 'a group', 'fbf': 'the Flappy Bird Foundation', 'back': 'coming back'},
   els=[W('title', over='12 September 2024', title='THE FLAPPY BIRD\nFOUNDATION', s=96, top=210, at=['fbf', -.2], sub='Announces that Flappy Bird is coming back', subAt=['back', -.4], my=790)] + F('cap_fborg', 0, ['fbf', -.3], zoom=[1.0, 1.05]) + V('k_found', ['back', -.9], label='Flappy Bird is coming back', sub='12 September 2024')),
 B('rights', ['p8_06'], post=.6, flat=True, cues={'r': 'the rights', 'p': 'Piou Piou', 'dev': 'its developer'},
   els=[W('medals', list=True, title='WHAT IT SAID IT HELD', titleS=60, items=[{'m': 'gold', 'label': 'The Flappy Bird rights', 'sub': 'From Gametech Holdings', 'at': ['r', 0]}, {'m': 'silver', 'label': 'Piou Piou vs. Cactus', 'sub': 'The 2011 game, and its developer', 'at': ['p', 0]}], at=['r', -.6])] + F('cap_wiki24', 0, ['r', -.7], zoom=[1.0, 1.05]) + V('k_rights', ['p', 1.2], label='Piou Piou vs. Cactus', sub='Now under the same roof')),
 B('modes', ['p8_07'], post=.6, flat=True, cues={'n': '100 players'},
   els=[W('score', flock=26, over='New characters, new modes', score={'from': 0, 'to': 100, 'at': ['n', -.2], 'dur': 1.1}, at=['n', -.2], label='PLAYERS IN ONE MODE', labelAt=['n', .5])] + V('k_modes', 0, ['n', -.3], label='New characters, new modes')),
 B('web3', ['p8_08'], post=.6, flat=True, cues={'un': 'unlisted pages', 'w': 'Web 3.0', 's': 'the Solana'},
   els=[W('over', mood='night', title='UNLISTED PAGES', titleS=76, medal=False, pw=1100, at=['un', -.2], rows=[{'label': 'THEY MENTIONED', 'v': 'WEB 3.0', 'at': ['w', 0]}, {'label': 'AND A BLOCKCHAIN', 'v': 'SOLANA', 'at': ['s', .2]}])] + F('btc1', 0, ['un', -.3])),
 B('post8', ['p8_09', 'p8_10'], gaps=[.5], post=.9, flat=True, cues={'a': 'No, I have', 'b': 'I did not sell', 'c': 'I also'},
   els=[say('15 SEPTEMBER 2024', [('"No, I have no related with their game.', ['a', 0], 2.0), ('I did not sell anything.', ['b', -.1], 1.3), ('I also don\'t support crypto."', ['c', -.1], 1.5)], at=['a', -.5], s=60)] + F('hn_night2', 0, ['a', -.6], b=.38, vig=.5) + DONG(.15, ['a', -.6], top='15 September 2024', role='His first post since 2017')),
 B('nft', ['p8_11'], post=.6, flat=True, cues={'n': 'never have', 'o': 'optional'},
   els=[W('over', title='THE REPLY', medal=False, pw=1100, rows=[{'label': 'NFTS', 'v': 'NEVER', 'at': ['n', 0]}, {'label': 'WEB3 FEATURES', 'v': 'OPTIONAL', 'at': ['o', -.1]}])] + V('k_nft', 0, ['o', -.3])),
 B('tg', ['p8_12'], post=.6, flat=True, cues={'tg': 'Telegram', 'ton': 'TON', 'flap': 'FLAP'},
   els=[W('score', mood='night', over='A token to be mined, on the TON blockchain', overAt=['ton', -.2], big='FLAP', s=230, c=YEL, at=['flap', -.1])] + F('tg1', 0, ['tg', .4], label='September 2024', sub='The new game opens inside Telegram') + V('k_tg', ['tg', .4], ['ton', -.3])),
 B('never', ['p8_13'], post=2.0, flat=True, cues={'n': 'never launched', 'apr': 'In April'},
   els=[W('run', mood='night', mc='#f8d21e', noScore=True, fill=False, pipes=[{'at': .8, 'g': .5}, {'at': ['n', .5], 'g': 1.0, 'hit': True}], over={'title': 'NEVER LAUNCHED', 'titleS': 76, 'titleC': RED, 'medal': 'none', 'medalLabel': 'TOKEN', 'rows': [{'label': 'THE TOKEN', 'v': 'FLAP'}, {'label': 'MINING ENDED', 'v': 'APRIL 2025', 's': 46, 'at': ['apr', .2]}]})]),
 B('epic', ['p8_14'], post=.6, flat=True, cues={'d': 'On the 29th', 'no': 'with no Web3', 'warn': 'warned', 'tok': 'no official'},
   els=[W('over', title='29 APRIL 2025', titleS=76, medal=False, pw=1200, at=['no', -.5], rows=[{'label': 'WEB3 FEATURES', 'v': 'NONE', 'at': ['no', 0]}, {'label': 'OFFICIAL FLAPPY BIRD TOKEN', 'v': 'NONE', 'at': ['tok', 0]}])] + F('cap_fborg2', 0, ['d', 1.6], zoom=[1.0, 1.05]) + V('k_epic', ['d', 1.6], ['no', -.6], label='29 April 2025', sub='On Android, through the Epic Games Store')),
 B('june', ['p8_14b'], post=.6, flat=True, cues={'ch': 'Telegram channel', 'w': 'a Web3 reboot'}, els=F('cap_tg', 0, zoom=[1.0, 1.05]) + [W('score', on=['w', -.2], at=['w', -.2], mood='night', over='June 2025, on its channel', big='WEB3 REBOOT?', s=110, sub='Talk of on-chain rewards', c=YEL)] + V('k_june', ['w', 1.4])),
 B('wh', ['p8_15'], post=.5, flat=True, cues={'d': 'On the 3rd', 'one': 'One of its games', 'eagle': 'a bald eagle', 'mall': 'the landmarks'},
   els=F('db', 0) + F('wh1', ['d', -.3], label='3 September 2026', sub='The White House puts an arcade on its website') + F('cap_arcade', ['one', -.2], zoom=[1.0, 1.05]) + V('k_bill', ['eagle', -.2], ['mall', .8], label='Flappy Bill', sub='A bald eagle, carrying a bill') + F('mall1', ['mall', .8], label='The National Mall')),
 B('tetris', ['p8_15b'], post=.5, flat=True, cues={'rm': 'was removed'}, els=F('tetris', 0, label='A block-stacking game', sub='Removed after The Tetris Company objected') + F('wh2', ['rm', .9])),
 B('gone8', ['p8_16'], post=.6, flat=True, cues={'still': 'still gone', 'feb': 'since February'},
   els=[W('phone', bar='Search', rows=[{'title': 'Flappy Bird', 'sub': '.GEARS Studios', 'at': 0, 'goneAt': 0}], head='The original', lines=[{'text': 'Still gone', 'at': ['still', -.1], 'c': RED}, {'text': 'Not in a store\nsince February 2014', 'at': ['feb', -.3]}])] + F('ip4s', 0, ['still', -.3])),
 B('sum', ['p8_17'], post=2.4, flat=True, cues={'two': 'two or three', 'j': 'on the 17th', 'd24': '24 days', 'took': 'took it away'},
   els=[W('run', noScore=True, fill=False, pipes=[{'at': ['two', 2.3], 'g': .6, 'label': '2 or 3 days', 'sub': 'To make it'}, {'at': ['j', 2.5], 'g': .4, 'label': '17 January 2014', 'sub': 'Number one'}, {'at': ['took', .3], 'g': 1.0, 'hit': True}], over={'title': '24 DAYS LATER', 'titleS': 76, 'medal': 'gold', 'rows': [{'label': 'TAKEN AWAY BY', 'v': 'ITS MAKER', 's': 50}]})]),
 B('last', ['p8_18'], post=1.0, flat=True, cues={'e': 'Everyone else'},
   els=F('hn_sun', 0, ['e', -.2]) + V('k_last', ['e', -.2], label='Everyone else keeps trying') + [W('score', on=['e', -.2], at=['e', -.2], flock=26, flockAt=['e', -.2], big='EVERYONE ELSE\nKEEPS TRYING', s=100)]),
 B('subs', ['p8_19'], post=1.6, flat=True, cues={'sub': 'subscribe'},
   els=[W('title', live=True, over='Graphics made for this video · unofficial, not endorsed by .GEARS', title='TROPICGAMES', s=130, top=280, at=['sub', -.2], sub='Which game next?')]),
]
PARTS = {1: COLD + P1, 2: P2, 3: P3, 4: P4, 5: P5, 6: P6, 7: P7, 8: P8}
def parts_js():
    have_ = sorted((f[4:-5] for f in os.listdir(f'{ROOT}/rm/src') if f.startswith('rs_p') and f.endswith('.json')), key=lambda s: (len(s), s)); t0 = 0.
    for n in have_:
        p = f'{ROOT}/rm/src/rs_p{n}.json'; d = json.load(open(p)); d['t0'] = round(t0, 3); json.dump(d, open(p, 'w'), indent=1); t0 += d['total']
    open(f'{ROOT}/rm/src/parts.js', 'w').write(''.join(f"import p{n} from './rs_p{n}.json';\n" for n in have_) + 'export const PARTS = {' + ', '.join(f"'{n}': p{n}" for n in have_) + '};\n')
# a held photograph closes each chapter (no narration): a breath before the next card
END = {1: 'hn_lake2', 2: 'apl2', 3: 'ip5s3', 4: 'hn_night3', 5: 'opera', 6: 'arc2', 7: 'lb2'}
def finish(n, scenes):
    out = [dict(sc, post=sc['post'] + .25) if sc['comp'] == 't' else sc for sc in scenes]
    if n in END: e = F(END[n], 0); out += [B(f'end{n}', [], hold=3.2, post=.4, flat=True, els=e)] if e else []
    return out
if __name__ == '__main__':
    shots_json()
    for a in sys.argv[1:]: build(finish(int(a), PARTS[int(a)]), f'rs_p{a}', quiet=True)
    parts_js(); tot = 0; ph = 0; per = {}
    for f in sorted(os.listdir(f'{ROOT}/rm/src')):
        if f.startswith('rs_p') and f.endswith('.json'):
            d = json.load(open(f'{ROOT}/rm/src/{f}')); tot += d['total']; n = sum(1 for s in d['scenes'] for e in (s.get('props') or {}).get('els', []) if e.get('k') == 'zphoto'); per[f[4:-5]] = (n, round(d['total'])); ph += n
    print(f'film {tot:.1f}s = {tot/60:.2f} min, real pictures full frame {ph}, per part (pictures, seconds) {per}'); print('missing pictures:', sorted(MISSING))
    # v2: footage per part, as placed (window from `at` to `out` or the end of its scene), and whether each clip is long enough for its window
    def cuev(c, v): return v if isinstance(v, (int, float)) else c.get(v[0], 0) + v[1] if isinstance(v, list) else c.get(v, 0)
    tot_s = 0; tot_n = 0; T0 = 0; rows = []
    for n in range(1, 9):
        d = json.load(open(f'{ROOT}/rm/src/rs_p{n}.json')); secs = 0; cnt = 0; full = 0
        for sc in d['scenes']:
            for e in sc['props'].get('els', []):
                if e.get('k') != 'fb_vid': continue
                a = cuev(sc['cues'], e['at']); b = cuev(sc['cues'], e['out']) + .35 if e.get('out') is not None else sc['dur'] + (.4 if sc is not d['scenes'][-1] else 0)
                b = min(b, sc['dur']); w = b - a; secs += w; cnt += 1; sz = e.get('size', [0, 0]); fl = sz[0] >= 1900 and sz[0] > sz[1] and not e.get('framed'); full += w if fl else 0
                have_d = CL.get(e['src'], {}).get('dur', 0); rows.append((n, sc['name'], e['src'], round(T0 + sc['start'] + a, 1), round(w, 2), have_d, 'FULL' if fl else 'framed'))
                if have_d and have_d < w + .05: print('CLIP TOO SHORT', e['src'], have_d, '<', round(w, 2))
        print(f'part {n}: {cnt} clips, {secs:.1f} s of footage ({full:.1f} s full frame)'); tot_s += secs; tot_n += cnt; T0 += round(d['total'] * 30) / 30
    print(f'FOOTAGE {tot_n} clips, {tot_s:.1f} s = {tot_s / 60:.2f} min')
    json.dump(rows, open(f'{ROOT}/h1/footage_windows.json', 'w'), indent=0)

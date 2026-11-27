"""The footage pass (27 Nov 2026, Gio: "you CAN put game footage ... find anything like ANYTHING"). Real moving Roblox footage laid over the approved film without touching a single timing:
scene names, narration lines, pauses and cues stay exactly as h1/build.py and h1/build_rest.py set them; only what is drawn changes. apply(PARTS) is called at the end of h1/build.py.
Sources are listed in h1/sources.json (Roblox's own YouTube channel first); h1/clips.py cuts each clip to the time it is on screen. Every clip is muted.
Rules kept: no chat with usernames, no real faces, no creator branding; 1080p footage full frame, older footage at its own size inside a monitor (frame='crt' / 'lcd' / 'card')."""
from bk import *
def HUD(**kw): return Z('rw_hud', at=kw.pop('at', 0), bg=None, **kw)
def sc(P, part, name): return next(s for s in P[part] if s['name'] == name)
def els(P, part, name): return sc(P, part, name)['props']['els']
def put(P, part, name, new, bg=False):
    s = sc(P, part, name); s['props']['els'] = new
    if bg is None: s['props'].pop('bg', None)
def over(e, **kw):
    """the same in-game furniture (board, chat, counter) the scene already had, now over footage instead of a still"""
    e = dict(e); e['bg'] = None; e.pop('credit', None); e.pop('b', None); e.pop('pos', None); e.update(kw); return e
# source ids (h1/sources.json)
WEL, GAG, T19, T20, XBX, LNX, AGE, AGC, AGU, BB4, CLS, CRS, G06, IPA, IPB, STU, IOS, CARJ, WWB, CIN, RET, ANT, STO, TPT, OWC, EGG, BLX, P26, NGG, CUB, N99, DRL, REP, PAR, PB12, BA11, AWD, JLB, SAB = (
 'DZo6u0c7DWk', 'ER5c9YOyCoA', 'sme76WoJ_-U', 'eAvXhNlO-rA', 'FlwaW69OQC4', '7S9xh69I7Go', '1EhPECwVvUo', '1Gum-zgUpFY', 'wrt2Cs5LbbI', 'mq0CXVCxhl8', 'dYnwWWomNIM', 'tyRxtNBaK0Y', 'LTnMKjXEnMY', 'PkNcd9uVF0Y_98_128', 'PkNcd9uVF0Y_336_356',
 'QWg8LbV6dpM_40_80', 'fklDq4AUClA_46_80', 'TfkmnWqTJWA', 'LHdA7Yc-8Rg', '_EPelwsaF9E_45_150', 'UvVEzQAEwY8', 'bzXzGMbdQfY', 'VL6rYNmfrjM', 'A9AnJm5h0jU', 'ULyUh4UG_6I', 'G6JFUa5tcrM', 'mvQmmTMXoFw', 'fs2PV8JDiS4', 'cmiq6-qqX3U', '85PNb99CT68',
 'tVeEucGN8MU', 'oy3LFc_yFs4', 'S-fKAVMkEk8', 'nKiWWH7eCtY', '8GST_Nz5irA', '97dyt7MXWpo', 'jt8r9V_1mZM', 'kmSZ0wlBJcI', 'ZqFgDAwthUM_300_325')
# in-points: seconds into each source, chosen from contact sheets of the sources (h1/vsheet.sh)
IN = {'year.a': .5, 'year.b': 18, 'users': 32, 'duty': 54, 'ip': 17, 'millions': 2.0, 'testers': 15, 'hire': 148, 'aug06.a': 232, 'aug06.b': 8, 'aug06.c': 22, 'studio': 16, 'surprise': 78, 'thousand': 5,
      'stop.a': 18.5, 'stop.b': 13.5, 'quiet': 3, 'ipad': 3, 'mobile': 17.5, 'pay': 8, 'xbox': 2.2, 'nine': 24.5, 'hundred': 8.2, 'dau4': 40, 'earn': 3.0, 'march': 4, 'book.a': 25, 'book.b': 40, 'dau5': 58, 'hours': 12.6,
      'made.a': 2.2, 'made.b': 10.4, 'direct': 34, 'dark': 46, 'account': 65, 'oof': 22.6, 'back7': 11.2, 'age1.a': 4.0, 'age1.b': 9.1, 'groups': 16.5, 'vendor': 29.2, 'global': 16.0, 'fortyfive': 6, 'checked': 5,
      'biggest': 36.5, 'gag.a': 1.0, 'gag.b': 6.3, 'gag.c': 13.2, 'gag.d': 19.7, 'p45': 44.5, 'yt': 2, 'rev': 3, 'q3loss': 22, 'ai.a': 14.3, 'ai.b': 36, 'today': 7.6, 'safe': 32}
def apply(P):
    # ---- cold open
    o = els(P, 1, 'year')[0]
    put(P, 1, 'year', [vid(WEL, IN['year.a'], out=['L_co04', -.3], b=.66), vid(WEL, IN['year.b'], at=['L_co04', -.35], b=.66), over(o)])
    put(P, 1, 'users', [vid(WEL, IN['users'], label='Its users did', sub='Roblox did not make these games', labAt=['its', -.05])])
    put(P, 1, 'duty', [vid(G06, IN['duty'], frame='crt', label='August 2006', sub='About 1,850 accounts. One multiplayer map.', labAt=['aug', .1])])
    # ---- chapter 1: the physics program itself, as its publisher shows it
    put(P, 1, 'ip', [vid(IPA, IN['ip'], label='Interactive Physics', sub='The program, as its publisher shows it today')], bg=None)
    put(P, 1, 'millions', [vid(IPB, IN['millions'], label='[[Millions]] of students', sub='David Baszucki, writing in 2013', labAt=['m', -.2])])
    put(P, 1, 'chaos', els(P, 1, 'chaos') + [vid(CARJ, 0, frame='card', dw=1280, out=['car', -1.0], label='Not the lesson', sub='A car jump built in Interactive Physics', labAt=['not', -.2])])
    # ---- chapter 2: Roblox as it was filmed in 2006
    put(P, 2, 'testers', els(P, 2, 'testers') + [vid(G06, IN['testers'], at=['float', -.4], frame='crt', label='Stiff, like ghosts', sub='Roblox, filmed in 2006', labAt=['float', .2])])
    put(P, 2, 'hire', [vid(G06, IN['hire'], frame='crt', label='Mid-2006', sub='Two employees hired. One joined the game as user number 261.', labAt=['two', -.3], subAt=['n', -1.0])])
    put(P, 2, 'aug06', [vid(G06, IN['aug06.a'], frame='crt', out=['map', -.35], label='August 2006', sub='About 1,850 accounts', labAt=['acc', -.3]),
                        vid(CRS, IN['aug06.b'], at=['map', -.4], frame='lcd', dw=1160, out=['L_p2_09', -.3], label='Crossroads', sub='The one multiplayer map. Shown here in a 2012 Roblox video.', labAt=['map', 1.0]),
                        vid(CRS, IN['aug06.c'], at=['L_p2_09', -.35], frame='lcd', dw=1160, label='Five people in the game', sub='On a good day', labAt=['five', -.2])])
    st = els(P, 2, 'studio')
    put(P, 2, 'studio', [vid(STU, IN['studio'], out=['bm', -.4], label='Roblox Studio', sub='Launched in September 2006. Shown here in 2016.', labAt=['studio', -.2])] + st[1:])
    put(P, 2, 'surprise', els(P, 2, 'surprise') + [vid(G06, IN['surprise'], frame='crt', out=['way', -.5], label='What the players built', sub='Roblox, filmed in 2006')])
    put(P, 2, 'thousand', [vid(G06, IN['thousand'], frame='crt', label='December 2006', sub='A thousand places to visit', labAt=['th', -.5])])
    # ---- chapter 3
    put(P, 3, 'stop', [vid(RET, IN['stop.a'], frame='lcd', out=['large', -.75], label='2008', sub='Roblox stops routinely making its own games', labAt=.4),
                       vid(WWB, IN['stop.b'], at=['large', -.8], label='The community makes them', sub='Shown here: a Roblox advert from 2012', labAt=['large', -.4])])
    put(P, 3, 'quiet', els(P, 3, 'quiet') + [vid(BA11, IN['quiet'], frame='lcd', out=['lk', -1.8], label='Steady, and mostly unnoticed', sub='Roblox in 2011')])
    put(P, 3, 'ipad', [vid(IOS, IN['ipad'], frame='card', label='2012', sub='Roblox arrives on the iPad', labAt=['ip', -.6])])
    put(P, 3, 'mobile', [vid(IOS, IN['mobile'], frame='card', label='One world', sub='Mobile players on the same servers as desktops', labAt=['same', -.6])])
    # ---- chapter 4
    o = els(P, 4, 'pay')[0]; put(P, 4, 'pay', [vid(ANT, IN['pay'], b=.7), over(o)])
    put(P, 4, 'xbox', [vid(XBX, IN['xbox'], label='Xbox One', sub='Early 2016', labAt=['x', -.5])])
    put(P, 4, 'nine', [vid(XBX, IN['nine'], label='About 9 million', sub='players a month, February 2016', labAt=['n', -.5])])
    put(P, 4, 'hundred', els(P, 4, 'hundred') + [vid(T19, IN['hundred'], out=['n100', -1.0], label='90 million', sub='monthly users, April 2019', labAt=['n90', -.5])])
    d = els(P, 4, 'dau')
    put(P, 4, 'dau', [d[0], vid(ANT, IN['dau4'], at=['c', -.55], b=.6), HUD(at=['c', -.5], bar=False, board={'title': 'Hours played', 'col': '', 'w': 900, 's': 52, 'vs': 76, 'pad': 28, 'rows': [{'name': '2018', 'to': 9.4, 'dec': 1, 'unit': 'B', 'at': ['c', -.3], 'dur': .8}, {'name': '2019', 'to': 13.7, 'dec': 1, 'unit': 'B', 'at': ['d', -.4], 'dur': .8, 'hot': True}]})])
    e = els(P, 4, 'earn'); put(P, 4, 'earn', [vid(JLB, IN['earn'], b=.5)] + e[1:])
    # ---- chapter 5
    o = els(P, 5, 'march')[0]; put(P, 5, 'march', [vid(T20, IN['march'], b=.66), over(o)])
    o = els(P, 5, 'book')[0]; put(P, 5, 'book', [vid(T20, IN['book.a'], out=4.1, b=.62), vid(T20, IN['book.b'], at=4.05, b=.62), over(o)])
    put(P, 5, 'dau', [vid(T20, IN['dau5'], b=.6), HUD(bar=False, board={'title': 'Daily users', 'col': 'First nine months', 'w': 1000, 's': 52, 'vs': 76, 'pad': 28, 'rows': [{'name': '2019', 'to': 17.1, 'dec': 1, 'unit': 'M', 'at': ['a', -.5], 'dur': .8}, {'name': '2020', 'to': 31.1, 'dec': 1, 'unit': 'M', 'at': ['b', -.5], 'dur': .9, 'hot': True}]})])
    put(P, 5, 'hours', [vid(LNX, IN['hours'], b=.62), HUD(bar=False, board={'title': 'Hours spent on Roblox', 'col': '', 'w': 1000, 's': 52, 'vs': 76, 'pad': 28, 'rows': [{'name': '2019', 'v': '13.7B', 'at': .4}, {'name': '2020', 'to': 30.6, 'dec': 1, 'unit': 'B', 'at': ['n', -.6], 'dur': .9, 'hot': True}]})])
    o = els(P, 5, 'made')[0]; put(P, 5, 'made', [vid(EGG, IN['made.a'], out=4.1, b=.6), vid(EGG, IN['made.b'], at=4.05, b=.6), over(o)])
    # ---- chapter 6
    o = els(P, 6, 'direct')[0]; put(P, 6, 'direct', [vid(CIN, IN['direct'], b=.55), over(o)])
    put(P, 6, 'dark', els(P, 6, 'dark') + [vid(CIN, IN['dark'], out=['down', -.5], label='Seven months later', sub='October 2021')])
    put(P, 6, 'account', [vid(CIN, IN['account'], label='The full account', sub='Published 20 January 2022, written with HashiCorp', labAt=['acc', -.5])])
    # ---- chapter 7
    put(P, 7, 'oof', els(P, 7, 'oof') + [vid(BB4, IN['oof'], out=['L_p7_02', -.4])])
    put(P, 7, 'back', [vid(CLS, IN['back7'], label='July 2025', sub='The old sound comes back, in a surprise update', labAt=['b', -.3])])
    # ---- chapter 8: Roblox's own explainers for the age checks and the parental controls
    put(P, 8, 'age1', [vid(AGE, IN['age1.a'], out=4.7, label='Age checks', sub='Announced 19 November 2025', labAt=['check', -.2]), vid(AGE, IN['age1.b'], at=4.65, label='Required for chat', sub='A facial age check', labAt=['face', -.5])])
    put(P, 8, 'groups', [vid(AGC, IN['groups'], label='Six age groups', sub='Chat only with people in similar ones', labAt=['six', -.5], subAt=['sim', -.9])])
    put(P, 8, 'vendor', [vid(AGE, IN['vendor'], label='Processed by an outside vendor', sub='and deleted immediately afterwards, Roblox said', labAt=['v', -.4], subAt=['d', -.4])])
    put(P, 8, 'global', [vid(AGU, IN['global'], label='January 2026', sub='The checks roll out around the world', labAt=['j', -.2])])
    put(P, 8, 'fortyfive', [vid(REP, IN['fortyfive'], b=.5), HUD(bar=False, big={'at': .2, 'text': '45%', 'top': 'End of January 2026', 'sub': 'of daily users had done an age check', 'subAt': ['n', .3], 'y': 380, 's': 230, 'c': '#fff'})])
    put(P, 8, 'checked', [vid(PAR, IN['checked'], b=.5), HUD(bar=False, big={'at': .2, 'text': '64%', 'top': 'Autumn 2026', 'sub': 'of daily users had been age-checked', 'subAt': ['n', .3], 'y': 380, 's': 230, 'c': '#fff'})])
    # ---- chapter 9
    put(P, 9, 'biggest', [vid(WEL, IN['biggest'], label='2025', sub='The biggest year in its history', labAt=['b', -.5])])
    put(P, 9, 'gag', [vid(GAG, IN['gag.a'], out=['m', -.5], label='Grow a Garden', sub='Launched 25 March 2025', labAt=['g', -.2]),
                      vid(GAG, IN['gag.b'], at=['m', -.55], out=['june', -.4], label='Top by spending', sub='Within a month, faster than any game before it', labAt=['m', -.1]),
                      vid(GAG, IN['gag.c'], at=['june', -.45], out=['n', -1.9], label='June 2025', sub='What Roblox called a world record for players at once', labAt=['june', .1]),
                      vid(GAG, IN['gag.d'], at=['n', -1.95], b=.6), HUD(at=['n', -1.6], bar=False, big={'at': ['n', -1.6], 'runAt': ['n', -.6], 'to': 22, 'unit': 'M', 'dur': 1.2, 'top': 'July 2025', 'sub': 'Nearly 22 million players at once', 'y': 380, 'c': '#fff'})], bg=None)
    o = els(P, 9, 'p45')[0]; put(P, 9, 'p45', [vid(WEL, IN['p45'], b=.6), over(o)])
    o = els(P, 9, 'yt')[0]; put(P, 9, 'yt', [vid(DRL, IN['yt'], b=.6), over(o)])
    o = els(P, 9, 'rev')[0]; put(P, 9, 'rev', [vid(N99, IN['rev'], b=.6), over(o)])
    o = els(P, 9, 'q3loss')[0]; put(P, 9, 'q3loss', [vid(P26, IN['q3loss'], b=.5), over(o)])
    put(P, 9, 'ai', [vid(CUB, IN['ai.a'], out=4.9, b=.62), vid(NGG, IN['ai.b'], at=4.85, b=.62), HUD(bar=False, big={'at': .3, 'text': '80%+', 'top': 'Its top 100 games', 'sub': 'had used AI tools to speed up creation', 'subAt': ['ai', -.3], 'y': 380, 's': 230, 'c': '#fff'})])
    put(P, 9, 'today', [vid(NGG, IN['today'], b=.6), HUD(bar=False, big={'at': .2, 'runAt': ['n', -.9], 'to': 138, 'unit': 'M', 'dur': 1.4, 'top': 'Today', 'sub': 'people a day, in worlds they built for each other', 'subAt': ['w', -.6], 'y': 380, 'c': '#fff'})])
    put(P, 9, 'safe', [vid(P26, IN['safe'], label='The next twenty years', labAt=['s', .6])])

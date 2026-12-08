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
      'stop.a': 18.5, 'stop.b': 13.5, 'quiet': 3, 'ipad': 3, 'mobile': 17.5, 'pay': 8, 'xbox': 2.2, 'nine': 24.5, 'hundred': 59.0, 'dau4': 40, 'earn': 3.0, 'march': 4, 'book.a': 25, 'book.b': 40, 'dau5': 58, 'hours': 12.6,
      'made.a': 3.0, 'made.b': 11.0, 'direct': 34, 'dark': 46, 'account': 65, 'oof': 0.5, 'back7': 11.2, 'age1.a': 4.0, 'age1.b': 9.1, 'groups': 16.5, 'vendor': 29.2, 'global': 16.0, 'fortyfive': 6, 'checked': 5,
      'biggest': 36.5, 'gag.a': 1.0, 'gag.b': 6.3, 'gag.c': 13.2, 'gag.d': 19.7, 'p45': 44.5, 'yt': 2, 'rev': 3, 'q3loss': 22, 'ai.a': 14.3, 'ai.b': 36, 'today': 7.6, 'safe': 32}
def under(P, part, name, v, frm, out=None, keep=False):
    """Keep the mix (Gio, 28 Nov): a moving shot of the game replaces only the still game picture behind a scene's capture, quote, card or prompt; everything on top stays"""
    s = sc(P, part, name); bg = s['props'].get('bg'); b = bg.get('b', .5) if isinstance(bg, dict) else .5
    kw = {'out': out} if out is not None else {}
    s['props']['els'] = [vid(v, frm, b=max(b, .42), **kw)] + s['props']['els']
    if not keep: s['props'].pop('bg', None)
def apply(P):
    # ---- cold open
    o = els(P, 1, 'year')[0]
    put(P, 1, 'year', [vid(WEL, IN['year.a'], out=['L_co04', -.3], b=.66), vid(WEL, IN['year.b'], at=['L_co04', -.35], b=.66), over(o)])
    put(P, 1, 'users', [vid(WEL, IN['users'], label='Its users did', sub='Roblox did not make these games', labAt=['its', -.05])])
    # duty: the 3D world board with 1,850 accounts stays (Keep the mix)
    # ---- chapter 1: the physics program itself, as its publisher shows it
    put(P, 1, 'ip', els(P, 1, 'ip') + [vid(IPA, IN['ip'], out=3.0, label='Interactive Physics', sub='The program, as its publisher shows it today')])   # footage first, then the archived page
    # millions: the tiles device stays
    put(P, 1, 'chaos', els(P, 1, 'chaos') + [vid(CARJ, 0, frame='card', dw=1280, out=['car', -1.0], label='Not the lesson', sub='A car jump built in Interactive Physics', labAt=['not', -.2])])
    # ---- chapter 2: Roblox as it was filmed in 2006
    put(P, 2, 'testers', els(P, 2, 'testers') + [vid(G06, IN['testers'], at=['float', -.4], frame='crt', label='Stiff, like ghosts', sub='Roblox, filmed in 2006', labAt=['float', .2])])
    put(P, 2, 'hire', els(P, 2, 'hire') + [vid(G06, IN['hire'], frame='crt', out=['two', -.3], label='Mid-2006', labAt=.3)])   # footage, then the world board with 2 and #261
    put(P, 2, 'aug06', els(P, 2, 'aug06') + [vid(CRS, IN['aug06.c'], at=['L_p2_09', -.35], frame='lcd', dw=1160, label='Crossroads, on a good day', sub='Five people in the game', labAt=['five', -.2])])   # board (1,850, 1 map, Crossroads), then the map itself
    st = els(P, 2, 'studio')
    put(P, 2, 'studio', [vid(STU, IN['studio'], out=['bm', -.4], label='Roblox Studio', sub='Launched in September 2006. Shown here in 2016.', labAt=['studio', -.2])] + st[1:])
    put(P, 2, 'surprise', els(P, 2, 'surprise') + [vid(G06, IN['surprise'], frame='crt', out=['way', -.5], label='What the players built', sub='Roblox, filmed in 2006')])
    # thousand: the brick stack stays
    # ---- chapter 3
    o = els(P, 3, 'stop')[0]; put(P, 3, 'stop', [vid(WWB, IN['stop.b'], out=['large', -.8], b=.55), vid(BB4, 16.5, at=['large', -.85], b=.55), over(o)])   # the 'who makes the games' board over footage
    put(P, 3, 'quiet', els(P, 3, 'quiet') + [vid(BA11, IN['quiet'], frame='lcd', out=['lk', -1.8], label='Steady, and mostly unnoticed', sub='Roblox in 2011')])
    put(P, 3, 'ipad', [vid(IOS, IN['ipad'], frame='card', label='2012', sub='Roblox arrives on the iPad', labAt=['ip', -.6])])
    put(P, 3, 'mobile', [vid(IOS, IN['mobile'], frame='card', label='One world', sub='Mobile players on the same servers as desktops', labAt=['same', -.6])])
    # ---- chapter 4
    o = els(P, 4, 'pay')[0]; put(P, 4, 'pay', [vid(ANT, IN['pay'], b=.7), over(o)])
    x = els(P, 4, 'xbox'); put(P, 4, 'xbox', x + [vid(XBX, IN['xbox'], out=['x', -.6])])   # footage, then the photograph of the console
    # nine: the bars stay
    put(P, 4, 'hundred', els(P, 4, 'hundred') + [vid(T20, IN['hundred'], out=['n100', -1.0], label='90 million', sub='monthly users, April 2019', labAt=['n90', -.5])])
    # dau (2018, 2019): the bars stay
    e = els(P, 4, 'earn'); put(P, 4, 'earn', [vid(JLB, IN['earn'], b=.5)] + e[1:])
    # ---- chapter 5
    o = els(P, 5, 'march')[0]; put(P, 5, 'march', [vid(T20, IN['march'], b=.66), over(o)])
    o = els(P, 5, 'book')[0]; put(P, 5, 'book', [vid(T20, IN['book.a'], out=4.1, b=.62), vid(T20, IN['book.b'], at=4.05, b=.62), over(o)])
    # dau 2019/2020: the bars stay
    # hours: the bars stay
    o = els(P, 5, 'made')[0]; put(P, 5, 'made', [vid(EGG, IN['made.a'], out=3.6, b=.6), vid(EGG, IN['made.b'], at=3.55, b=.6), over(o)])
    # ---- chapter 6
    # direct: the board over the NYSE photograph stays
    put(P, 6, 'dark', els(P, 6, 'dark') + [vid(CIN, IN['dark'], out=['down', -.5], label='Seven months later', sub='October 2021')])
    # account: the servers photograph stays
    # ---- chapter 7
    put(P, 7, 'oof', els(P, 7, 'oof') + [vid(BB4, IN['oof'], out=['L_p7_02', -.4])])
    put(P, 7, 'back', els(P, 7, 'back') + [vid(CLS, IN['back7'], out=['b', -.3])])   # footage, then the oof device brings it back
    # ---- chapter 8: Roblox's own explainers for the age checks and the parental controls
    put(P, 8, 'age1', els(P, 8, 'age1') + [vid(AGE, IN['age1.a'], out=4.7, label='Age checks', sub='Announced 19 November 2025', labAt=['check', -.2])])   # footage, then the age check device
    # groups: the six age groups device stays
    o = els(P, 8, 'vendor')[0]; put(P, 8, 'vendor', [vid(AGE, IN['vendor'], b=.5), over(o)])   # the chat lines over Roblox's own explainer
    # global: the checkpoint platforms stay
    # fortyfive: the brick stack stays
    # checked: the brick stack stays
    # ---- chapter 9
    put(P, 9, 'biggest', [vid(WEL, IN['biggest'], label='2025', sub='The biggest year in its history', labAt=['b', -.5])])
    put(P, 9, 'gag', els(P, 9, 'gag') + [vid(GAG, IN['gag.a'], out=['m', -.5], label='Grow a Garden', sub='Launched 25 March 2025', labAt=['g', -.2]),
                                         vid(GAG, IN['gag.b'], at=['m', -.55], out=['june', -.4], label='Top by spending', sub='Within a month, faster than any game before it', labAt=['m', -.1])])   # footage, then the experience page with 22 million
    o = els(P, 9, 'p45')[0]; put(P, 9, 'p45', [vid(WEL, IN['p45'], b=.6), over(o)])
    o = els(P, 9, 'yt')[0]; put(P, 9, 'yt', [vid(DRL, IN['yt'], b=.6), over(o)])
    o = els(P, 9, 'rev')[0]; put(P, 9, 'rev', [vid(N99, IN['rev'], b=.6), over(o)])
    # q3loss: the world board stays
    a = els(P, 9, 'ai'); a[0]['runAt'] = 5.1; put(P, 9, 'ai', a + [vid(CUB, IN['ai.a'], out=4.9, b=.62)])   # footage, then the 80% brick stack
    # today: the 138 million brick stack stays
    put(P, 9, 'safe', [vid(P26, IN['safe'], label='The next twenty years', labAt=['s', .6])])
    # ---- Keep the mix: moving game footage in place of the still game pictures behind captures, quotes, cards and prompts
    under(P, 1, 'fun', STU, 0.3); under(P, 2, 'debate', N99, 9.0); under(P, 2, 'levels', P26, 38.2); under(P, 2, 'graph', P26, 19.5)
    under(P, 2, 'release', STU, 24.5); under(P, 2, 'bc', BLX, 33.6); under(P, 2, 'kidsafe', P26, 8.0); under(P, 3, 'script', CUB, 29.5)
    under(P, 3, 'apparel', BLX, 16.9); under(P, 4, 'devex', P26, 46.6); under(P, 4, 'rules', JLB, 10.1); under(P, 4, 'premium', DRL, 7.8)
    under(P, 5, 'party', CUB, 20.4); under(P, 5, 'verge', TPT, 8.4, out=5.6, keep=True); under(P, 7, 'kotaku', BB4, 23.5, out=5.0, keep=True); under(P, 8, 'first', CLS, 18.0, out=3.3, keep=True)
    under(P, 9, 'each', GAG, 13.5); under(P, 9, 'rate', T19, 20.9); under(P, 9, 'twoyr', EGG, 21.0, out=3.6, keep=True); under(P, 9, 'plus', TPT, 17.2, out=5.4, keep=True)

"""Real game footage for the film (27 Nov 2026: 'find anything like ANYTHING').  Data only: the clips (CLIPS), where each one plays (PLACE), and apply(), which build.py calls.
The narration, the sound and every timing stay as they were: a clip is one more picture element (zvid, rm/src/ed.jsx) laid into an existing scene. Clips are cut by h1/clips.py.
CLIPS  name: (source, start s, length s, mode[, crop])   mode full = fills the frame; phone / frame = sharp inside a phone body or a plain frame over a blurred copy of itself.
PLACE  (part, scene, clip, at s, out s or None = to the end of the scene, options)   options: after=<photo it replaces> (else it goes on top of everything), label, sub, ls, fade."""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
YT = 'https://www.youtube.com/watch?v='
# every source is Supercell's own: the official Clash Royale YouTube channel, the Clash Royale Esports channel, or the fan kit (fankit.supercell.com). Used under Supercell's Fan Content Policy.
SOURCES = {}
def src(i, title, date, kind='Clash Royale (official YouTube channel)'): SOURCES[i] = dict(title=title, date=date, url=(YT + i) if not i.startswith('fk_') else 'https://fankit.supercell.com (asset %s)' % i[3:], owner='Supercell', channel=kind, licence="Supercell Fan Content Policy (www.supercell.com/fan-content-policy)")
TAB = [810, 1080, 555, 0]     # the 2016 first look shows the game as a 3:4 tablet picture in the middle of the frame
CLIPS = {}
PLACE = []
def C(name, source, ss, d, mode='full', crop=None, **kw): CLIPS[name] = dict(src=source, ss=ss, d=d, mode=mode, **({'crop': crop} if crop else {}), **kw)
def P(part, scene, clip, at=0., out=None, **kw): PLACE.append((part, scene, clip, at, out, kw))
FL = '_hNxfiXmeAE'; src(FL, 'Clash Royale: Gameplay First Look', '2016-01-04')
EA = 'HAB6OPF9EhQ'; src(EA, 'Clash Royale: Enter the Arena', '2016-01-07')
GL = 'G6iursoHQ1k'; src(GL, 'Clash Royale: Global Launch Announcement', '2016-02-08')
LS = 'TJryIc0Cwy4'; src(LS, 'Clash Royale: The Last Second (Official Commercial)', '2016-12-22')
EW = '2j4EhkQPL9o'; src(EW, 'Clash Royale: Welcome to the Arena, Electro Wizard! (New Card!)', '2016-12')
TO = 'lBZtlmyKcXI'; src(TO, 'Clash Royale: How To Run Your Own Tournament', '2016-05-19')
MKN = 'rwDhIRdu2QQ'; src(MKN, 'Clash Royale: MEGA KNIGHT! (New Legendary Card!)', '2017')
JU = 'c2OwdpKWuMM'; src(JU, 'Clash Royale: Welcome to the Jungle Arena!', '2017')
BA = 'TPUvHtUq2mc'; src(BA, "Clash Royale: BANDIT'S BATTLE SKILLS! (New Legendary Card!)", '2017')
CC = '1GLcCCzx8Og'; src(CC, 'Who Will Be Crowned the World Champion? - Clash Royale CCGS World Finals', '2017-11-14')
SR = '_6iuFQTXC84'; src(SR, 'SergioRamos:) Becomes the Clash Royale World Champion!! - CCGS World Finals', '2017-12')
# ---- cold open
# dropped 28 Nov 2026 (keep the mix): C('c_match', FL, 100, 7.4, 'phone', TAB)
C('c_title', LS, 30, 5.0);                           P(0, 'title', 'c_title', after='ls_b10', label='The Entire Story of Clash Royale', ls=84, labAt=.6)
# ---- 1
C('c_duel', FL, 27, 6.8);                            P(1, 'duel', 'c_duel', label='A duel in real time', ls=64, labAt=2.0)
C('c_coc', LS, 12, 6.9);                             P(1, 'coc', 'c_coc', 1.4, after='ka_tower5')
C('c_old', FL, 40, 7.9, 'phone', TAB);               P(1, 'old', 'c_old', after='ka_king47')
C('c_phone', FL, 110, 5.0, 'phone', TAB, cx=640);    P(1, 'phone', 'c_phone', 3.9, label='Made for a phone', sub='Held upright, in one hand', lx=1130, ly=470, labAt=4.6)
# ---- 2
C('c_whole', FL, 84.3, 5.4);                           P(2, 'whole', 'c_whole', 0, 4.0)
# dropped 28 Nov 2026 (keep the mix): C('c_elixir', FL, 112, 7.2, 'phone', TAB)
# dropped 28 Nov 2026 (keep the mix): C('c_crown', FL, 222.5, 7.0)
C('c_clock', FL, 196.5, 6.2, 'phone', TAB);          P(2, 'clock', 'c_clock', 5.4)
C('c_chest', EA, 15.3, 4.6);                         P(2, 'chest', 'c_chest', 0, 3.9, after='ls_heist')
# dropped 28 Nov 2026 (keep the mix): C('c_world', GL, 1.0, 9.0)
# ---- 3
C('c_march', LS, 6, 4.3);                            P(3, 'march', 'c_march', 5.0, 8.3)
C('c_bil1', EW, 12.3, 4.2);                            P(3, 'billion', 'c_bil1', 2.6, 5.6)
C('c_bil2', TO, 78, 5.0);                             P(3, 'billion', 'c_bil2', 8.9)
C('c_tencent', FL, 119, 4.4);                        P(3, 'tencent', 'c_tencent', 7.9, 10.9)
C('c_y16a', EW, 6, 6.9);                             P(3, 'y2016', 'c_y16a', 0, 3.2, after='ka_rock')     # the trailer's title card follows: the key art takes over
C('c_y16b', LS, 19, 5.4);                            P(3, 'y2016', 'c_y16b', 8.0, 12.8)
C('c_y17', MKN, 40.5, 5.6);                          P(3, 'y2017', 'c_y17', 13.4)
# dropped 28 Nov 2026 (keep the mix): C('c_sport', CC, 0, 5.0)
# ---- 4
# dropped 28 Nov 2026 (keep the mix): C('c_hel', TO, 3, 5.2)
C('c_open', JU, 12, 4.2);                            P(4, 'open', 'c_open', 4.5, 7.7, after='players2')
C('c_london', SR, 5.5, 4.6);                         P(4, 'london', 'c_london', 4.4, after='copperbox2')

def sec(i, a, title, date, kind='Clash Royale (official YouTube channel)'):
    """a section of a video, fetched as src/<id>_<start>.mp4: clip times are counted from that start"""
    src(i, title, date, kind); SOURCES[f'{i}_{a}'] = dict(SOURCES[i], section_from_s=a); return f'{i}_{a}'
HER = sec('B9OgzpMz8ws', 0, 'TV Royale | The Rise of HEROES!', '2025-12')
KH = sec('XuovA-AdDP8', 76, 'TV Royale | Welcome to K.H.A.O.S', '2026')
WF0 = sec('mkdjRYWBzC8', 0, 'CCGS World Finals Round 1 - Tali vs Amaterasu', '2017-12-04'); WF1 = sec('mkdjRYWBzC8', 96, 'CCGS World Finals Round 1 - Tali vs Amaterasu', '2017-12-04')
CWA = sec('J_n1OnE5h18', 4, 'Clash-A-Rama! How Clan Wars Works!', '2018')
PR = sec('f17BBKtm3Vk', 5, 'Clash Royale: Introducing Pass Royale & Seasons!', '2019-06')
CW2 = sec('u6R4VUqmhXw', 9, 'Clash Royale: Clan Wars 2 Launch Gameplay Trailer!', '2020-08')
HEI = sec('f1ZXfOITCaA', 0, 'SEASON 10 OUT NOW - The Heist', '2020-04')
GOB = sec('KK3U90uuzHw', 13, 'Clash Royale Season 5: Great Goblin Feast! New Arena & More', '2019-11')
CHA = sec('Dgh2y5C_Xf0', 4, 'Clash Royale: The Champions Have Arrived! (Official Launch Trailer!)', '2021-10')
LOS = sec('ajAQ1d6GlWk', 0, 'Update for Losers! (Out Now!)', '2023-03')
MON = sec('uYC4LdznRBU', 10, 'Monk & Phoenix Launch Trailer! (NEW UPDATE) Clash Royale', '2022-10')
EVO = sec('1gusR1iGar8', 2, "It's Time To EVOLVE! (Card Evolution Launch Trailer!)", '2023-06')
EVR = sec('6fo9gJ2nFdU', 4, 'Card Evolution Reveal! (music by Tenacious D!)', '2023-06')
LUC = sec('mgtVaUE2d8s', 16, 'TV Royale | NO MORE CHEST TIMERS?! New Champion, and more!', '2025')
GQA = sec('_VnqcBnWM0k', 2, "Goblin Queen's Takeover | Clash Royale Update Trailer", '2024-06')
GQB = sec('Fh-z_EhbtL4', 34, 'TV ROYALE | New Game Mode! 3 New Cards and more!', '2024-06')
MKE = sec('y9yCNrBhtgk', 4, 'MEGA KNIGHT EVOLUTION Enters the Arena! (Official Trailer)', '2024-09')
SUP = sec('8jW-Br9nrnE', 8, 'CRL World Finals at SuperFest!', '2024', 'Clash Royale Esports (official YouTube channel)')
BOL = sec('NaiRtGN-KP4', 8, 'Barboltian feat. Michael Bolton - How Am I Supposed to Live Without You (Official Music Video)', '2025-02')
FRE = sec('q4IWN6OrGM8', 48, 'EVOLUTION UNLEASHED: 4 Evos for FREE!', '2025')
MT = sec('87hNRmQt6_0', 186, 'TV Royale | NEW GAME MODE?! Trophy Road Rework, New Legendary, and MORE!', '2025-06')
BB = sec('WZtEDwLPyRM', 5, 'New Champion: Boss Bandit!', '2025')
FUR = sec('5FXOdOySfsI', 26, 'The Evolution of Furnace!', '2025')
RUN = sec('DPPcV0-0QWs', 4, 'New Card: Rune Giant!', '2025')
ATL = sec('jdkC_ehZrU8', 5815, 'CRL World Finals | Day 3 | Clash Royale League 2025', '2025', 'Clash Royale Esports (official YouTube channel)')
NML = sec('qfy52AqU214', 3, 'The Revolution Begins: NO MORE LEVELS!', '2026')
HBA = sec('aamoxof1uyQ', 4, 'Fill Them With Fear: Hero Balloon Coming Soon!', '2026')
src('fk_160290', 'Vikings_LoadingScreen', '2026', 'Supercell fan kit'); src('fk_163127', 'Hero Ice Wizard Teaser', '2026', 'Supercell fan kit')
TVR = [1230, 1080, 690, 0]     # TV Royale: a presenter stands on the left third. Only the game picture on the right is used.
WFC = [950, 1080, 0, 0]       # the 2017 broadcast: the match is the left half, the players' cameras the right. Only the match is used.
C('c_july', HER, 20.3, 4.3, 'frame', TVR, h=940);                        P(0, 'july', 'c_july', 0, 3.8, after='ka_evergreen')
C('c_july2', HER, 29.3, 3.5, 'frame', TVR, h=940);                        P(0, 'july', 'c_july2', 6.5)
# ---- 4 (the rest)
C('c_crl', WF1, 22, 5.0, 'frame', WFC, h=1000);                             P(4, 'crl', 'c_crl', 0, 4.4, after='crl', label='The Clash Royale League', labAt=1.3)
# dropped 28 Nov 2026 (keep the mix): C('c_qual', WF1, 4, 4.6, 'frame', WFC, h=1000)
# dropped 28 Nov 2026 (keep the mix): C('c_clubs', WF0, 1, 4.4)
# ---- 5
C('c_adds1', CWA, 10, 3.6);                          P(5, 'adds', 'c_adds1', 0, 3.0, after='ka_heal')
C('c_adds2', PR, 22, 4.2);                         P(5, 'adds', 'c_adds2', 6.4, 10.0)
C('c_cw2', CW2, 5, 4.2);                             P(5, 'cw2', 'c_cw2', 0, 3.6, after='ls_cw2')
# dropped 28 Nov 2026 (keep the mix): C('c_three', HEI, 32, 3.7)
C('c_hard', FL, 214, 6.9);                           P(5, 'hard', 'c_hard', label='Years, or money', ls=64, labAt=4.0)
# ---- 6
C('c_max', CHA, 2, 4.6);                             P(6, 'max', 'c_max', 6.5, 10.5)
C('c_champ', CHA, 44, 3.7);                          P(6, 'champ', 'c_champ', 0, 3.1, after='ls_champions')
C('c_losers', LOS, 1.2, 4.1);                         P(6, 'losers', 'c_losers', 0, 3.5, after='ls_books')
# dropped 28 Nov 2026 (keep the mix): C('c_pass3', LOS, 41.5, 4.6)
C('c_less', LOS, 24, 7.7);                           P(6, 'less', 'c_less', after='ls_pekka', b=.6)
C('c_feb23', LOS, 37.4, 3.7);                         P(6, 'feb23', 'c_feb23', 0, 3.2)
C('c_next1', MON, 56.5, 6.7);                        P(6, 'next', 'c_next1', 0, 6.1, after='ls_bone')
C('c_next2', EVO, 42, 4.1);                          P(6, 'next', 'c_next2', 6.1, after='ls_evo')
# ---- 7
C('c_evo', EVO, 2, 6.6);                             P(7, 'evo', 'c_evo', 0, 6.0, after='ls_evo2')
C('c_rates', EVR, 30, 6.0);                          P(7, 'rates', 'c_rates', after='ls_shock', b=.6)
C('c_double', EVO, 76.5, 4.0);                       P(7, 'double', 'c_double', 0, 3.0, after='ka_exe')
C('c_viral1', FRE, 9.0, 4.7);                         P(7, 'viral', 'c_viral1', 0, 4.1, after='ka_archer')
C('c_viral2', EVO, 81, 5.2);                         P(7, 'viral', 'c_viral2', 4.1, 8.7, after='ka_gbarrel')
C('c_lucky', LUC, 12.8, 5.1, 'frame', TVR, h=940);                         P(7, 'lucky', 'c_lucky', 1.9)
C('c_gqj1', GQA, 23, 5.6);                           P(7, 'gqj', 'c_gqj1', 0, 5.0, after='ka_gqj_day', label="Goblin Queen's Journey, June 2024", sub='Followed by a dip in monthly players')
C('c_gqj2', GQB, 6, 4.4);                            P(7, 'gqj', 'c_gqj2', 5.0, after='ka_gqj_night')
C('c_mk', MKE, 6.2, 7.1);                              P(7, 'mk', 'c_mk', 0, 6.5, after='ka_mk')
# dropped 28 Nov 2026: the SuperFest promo shows a Clash of Clans stage at this point: C('c_hel24', SUP, 1.0, 3.9)
# ---- 8
C('c_song', BOL, .5, 7.9);                           P(8, 'song', 'c_song', 0, 7.4, after='roses2')
C('c_timers', LUC, 20.2, 4.2, 'frame', TVR, h=940);                          P(8, 'timers', 'c_timers', 7.4, 10.6)
C('c_shopgone', FRE, 3.2, 4.6);                      P(8, 'shopgone', 'c_shopgone', 3.2)
C('c_merge', MT, .3, 6.4, 'frame', TVR, h=940);                          P(8, 'merge', 'c_merge', 3.5, after='ka_riders')
C('c_july8', BB, 1, 4.7);                            P(8, 'july', 'c_july8', 9.0)
C('c_sept', FUR, 4, 4.1);                            P(8, 'sept', 'c_sept', 6.9)
# dropped 28 Nov 2026 (keep the mix): C('c_year', RUN, 28.5, 4.6)
C('c_atl', ATL, 0, 4.95);                             P(8, 'atl', 'c_atl', 3.2, 6.2, after='gwcc')
# ---- 9
C('c_top', NML, 1, 6.1);                             P(9, 'top', 'c_top', after='ka_ultima')
C('c_ten1', HBA, 2, 6.5);                          P(9, 'ten', 'c_ten1', 0, 6.0, after='ls_b10')
C('c_ten2', HBA, 30, 3.9);                           P(9, 'ten', 'c_ten2', 8.6, 11.6)
C('c_villains', HER, .2, 3.6);                        P(9, 'villains', 'c_villains', 1.8, 4.8)
C('c_chaos1', KH, 2, 4.4);                           P(9, 'chaos', 'c_chaos1', 0, 3.9, after='ka_hunter')
C('c_chaos2', KH, 27.5, 6.1);                          P(9, 'chaos', 'c_chaos2', 3.9, after='ls_chaos', label='Chaos mode, March 2026', sub='One of the most played temporary modes the game has had')
C('c_s89', 'fk_160290', 2, 5.1, 'phone');            P(9, 's89', 'c_s89', after='ls_comp')
# dropped 28 Nov 2026 (keep the mix): C('c_still', 'fk_163127', 8.0, 8.2, 'phone')

# ---- keep the mix (Gio, 28 Nov 2026: "not JUST game footage like KEEP some stills as well and some drawings"). Clips that hid a real photograph or a number
# the narrator says were dropped or moved (see NOTES.md); these replace only fan-kit stills and drawn filler, or play behind a device.
C('c_know', FL, 228.3, 4.2);                          P(1, 'know', 'c_know', 3.5)
C('c_drop', FL, 140, 8.2, 'phone', TAB);              P(2, 'drop', 'c_drop')
C('c_troph', FL, 223, 4.9);                           P(2, 'troph', 'c_troph')
C('c_meta', FL, 156, 6.9, 'phone', TAB);              P(5, 'meta', 'c_meta', 0.7)
C('c_revolt', LOS, 13.6, 4.6);                        P(0, 'revolt', 'c_revolt', 0, after='ls_treasure')       # behind the emote bubble
C('c_low', LS, 40.5, 4.1);                            P(0, 'low', 'c_low', 0, 3.6, after='ls_shock')
C('c_merge0', MT, 7.0, 3.9, 'frame', TVR, h=940);     P(8, 'merge', 'c_merge0', 0, 3.5, after='ka_merge2')
C('c_around', LS, 36, 3.5);                           P(9, 'around', 'c_around', 0, 3.0, after='ls_classic')
C('c_three22', MON, 20, 4.1);                         P(6, 'three22', 'c_three22', 0, 3.6, after='ka_pancakes')
C('c_left', EVO, 20, 7.5);                            P(9, 'left', 'c_left')
# behind each chapter card, dimmed (CrChapter vid=)
CHV = {}
for n_, (s_, a_) in {1: (FL, 160), 2: (FL, 180), 3: (FL, 205), 4: (WF0, 1), 5: (GOB, 0), 6: (CHA, 10), 7: (EVR, 40), 8: (BB, 15), 9: (HBA, 45)}.items():
    C(f'c_ch{n_}', s_, a_, 8.6); CHV[n_] = f'c_ch{n_}'

# ------------------------------------------------------------------------------------------------------------------------------
def apply(PARTS):
    """lay every clip into its scene; returns the seconds of footage per part"""
    box = json.load(open(f'{ROOT}/h1/clipbox.json')) if os.path.exists(f'{ROOT}/h1/clipbox.json') else {}
    for n_, k_ in CHV.items():
        sc = [s for s in PARTS[n_] if s['name'] == f'part{n_}']; assert len(sc) == 1; sc[0]['props']['vid'] = k_
    for part, scene, clip, at, out, kw in PLACE:
        kw = dict(kw); sc = [s for s in PARTS[part] if s['name'] == scene]; assert len(sc) == 1, (part, scene); els = sc[0]['props']['els']; after = kw.pop('after', None)
        e = dict(k='zvid', src=clip, at=at, len=CLIPS[clip]['d'], fade=.01 if at == 0 else .2, **box.get(clip, {}), **kw)
        if out is not None: e['out'] = out
        if after:
            i = [j for j, x in enumerate(els) if x.get('k') == 'zphoto' and x.get('src') == after]; assert i, (part, scene, after, [x.get('src') for x in els]); els.insert(i[-1] + 1, e)
        else: els.append(e)
def _A(c, v):
    if isinstance(v, (int, float)): return float(v)
    if isinstance(v, list): return c.get(v[0], 0) + v[1]
    return c.get(v, 0.) if v else 0.
def report():
    """after the build: how long each clip is really on screen, and whether each clip is long enough for its slot"""
    tot = {}; bad = []; n = {}
    for part in range(10):
        d = json.load(open(f'{ROOT}/rm/src/rs_p{part}.json'))
        for s in d['scenes']:
            for e in (s.get('props') or {}).get('els', []):
                if e.get('k') != 'zvid': continue
                at = e['at']; end = e.get('out', s['dur']); tot[part] = tot.get(part, 0) + end - at; n[part] = n.get(part, 0) + 1
                need = (e['out'] + .4) if 'out' in e else (s['dur'] + .5)
                if e['len'] < need - at: bad.append((part, s['name'], e['src'], 'clip %.1f s, slot needs %.1f' % (e['len'], need - at)))
                if end - at < 2.95: bad.append((part, s['name'], e['src'], 'on screen only %.1f s' % (end - at)))
    beh = {}; nb = {}; chs = {}      # behind a device: chapter-card backdrops, and clips with an emote bubble or portrait card above them
    for part in range(10):
        d = json.load(open(f'{ROOT}/rm/src/rs_p{part}.json'))
        for s in d['scenes']:
            pr = s.get('props') or {}; els = pr.get('els', [])
            if pr.get('vid'): chs[part] = chs.get(part, 0) + s['dur']; beh[part] = beh.get(part, 0) + s['dur']; nb[part] = nb.get(part, 0) + 1
            for i, e in enumerate(els):
                if e.get('k') == 'zvid' and any(x.get('k') in ('cr_emote', 'zwho', 'zveil') and _A(s.get('cues') or {}, x.get('at')) < e.get('out', s['dur']) for x in els[i + 1:]): beh[part] = beh.get(part, 0) + e.get('out', s['dur']) - e['at']; nb[part] = nb.get(part, 0) + 1
    T = {p: tot.get(p, 0) + chs.get(p, 0) for p in range(10)}; N = {p: n.get(p, 0) + (1 if chs.get(p) else 0) for p in range(10)}
    print('footage: %.1f s in %d clips; full frame alone %.1f s in %d, behind a device %.1f s in %d' % (sum(T.values()), sum(N.values()), sum(T.values()) - sum(beh.values()), sum(N.values()) - sum(nb.values()), sum(beh.values()), sum(nb.values())))
    print('per part (all / behind a device):', ' '.join('p%d %.0fs/%d (%.0fs/%d)' % (p, T[p], N[p], beh.get(p, 0), nb.get(p, 0)) for p in range(10)))
    if bad: print('FOOTAGE PROBLEMS:', bad)
    json.dump(dict(clips={k: dict(v, source=SOURCES.get(v['src'].split('@')[0], {})) for k, v in CLIPS.items()}, places=[list(p[:5]) for p in PLACE]), open(f'{ROOT}/h1/clips.json', 'w'), indent=1)

"""The Entire Story of Clash of Clans: scene specs for the whole film.   H1_VOICE=vincent python3 h1/build.py 0 1 2 3 4 5 6 7 8 9
Part 0 is the cold open, parts 1 to 9 the chapters. Every duration and cue comes from Vincent's own take (tts/ev/vincent).
On screen: real pictures first (free-licence photographs from Wikimedia Commons, Supercell's fan-kit loading screens, sceneries and screenshots), full frame on
their own or full frame behind a device (the REELS table below); and the film's Clash of Clans devices (rm/src/coc.jsx), which are built from the game's own art:
the real in-game scenery as the ground, fan-kit buildings, walls, obstacles, stars, icons and HUD buttons, windows in the game's own look. No character is drawn.
The narration is frozen: h1/scene_times.json holds every scene's length and cue times, and this file must reproduce them exactly."""
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tl import S, build, ROOT
from bk import *
GREEN = '#62b81c'
_B = B
TIMES = json.load(open(f'{ROOT}/h1/scene_times.json'))      # every scene's length and cue times, from the narrator's take (the narration is frozen)
_PART = 0
VEIL = {'cc_popup': .16, 'cc_shop': .16, 'cc_chart': .14, 'cc_league': .3, 'cc_pass': .3, 'cc_result': .34, 'cc_bars': .34}
NREAL = {'alone': 0, 'behind': 0, 'keys': set()}
CLIPS = json.load(open(f'{ROOT}/h1/clips.json')) if os.path.exists(f'{ROOT}/h1/clips.json') else {}
FOOT = {}                            # part -> [(scene, clip, seconds on screen)]
def V(src, at=0, label=None, sub=None, **kw):
    """real moving footage: clip `src` (h1/clips.json) plays muted from `at`; out=, title=, caps=[{at, text, sub}], kind='tv' for a clip smaller than HD"""
    return dict(k='cc_video', src=src, at=at, credit='Supercell', **({'label': label} if label else {}), **({'sub': sub} if sub else {}), **kw)
_INFO = None
def _info():
    global _INFO
    if _INFO is None: _INFO = json.load(open(f'{ROOT}/h1/clip_info.json')) if os.path.exists(f'{ROOT}/h1/clip_info.json') else {}
    return _INFO
def C(**kw): return dict(k='cc_video', at=kw.pop('at', 0), **kw)          # words over footage: title, caps, the big counter
def cap(at, text, sub=None, **kw): return dict(at=at, text=text, **({'sub': sub} if sub else {}), **kw)
def K(els, kind, n=0, **upd):          # the n-th old element of a kind, with changes
    c = [e for e in els if e.get('k') == kind]
    return dict(c[n], **upd)
def _abs(T, v, d=0):
    if v is None: return d
    if isinstance(v, (int, float)): return v
    return T.get('cues', {}).get(v[0], 0) + v[1]
def _p(x): return x if isinstance(x, (list, tuple)) else (x,)
def B(*a, **kw):                      # pacing: the narrator reads fast (about 168 words a minute), so every scene gets a little more air than the kit's default
    kw['post'] = kw.get('post', .45) + .4
    if kw.get('gaps'): kw['gaps'] = [g + .25 for g in kw['gaps']]
    key = f'{_PART}.{a[0]}'; R = dict(REELS.get(key, {})); T = TIMES.get(key, {'dur': 8}); els = list(kw.get('els', ()))
    if key in SC3:                     # version 3: this scene is rebuilt around real footage (the old elements are handed in so a device can be kept)
        els = [e for e in SC3[key](els) if e]; R = {k: v for k, v in R.items() if k == 'reel' and any(e.get('keepreel') for e in els)}; [e.pop('keepreel', None) for e in els]
        if not R: kw.pop('bg', None)
    if R.get('vunder') or R.get('vcuts'):
        R.pop('reel', None); kw.pop('bg', None); els = [e for e in els if not (e.get('k') == 'cc_village' and (not e.get('items') or R.get('nov')))]
        for e in els:
            if e.get('k') in VEIL: e['veil'] = min(e.get('veil', 1), VEIL[e['k']] + .1)
    reel = R.get('reel')
    if reel:                           # real pictures behind the device, bright, one after another through the scene
        reel = [_p(x) for x in reel]; n = len(reel); t0 = R.get('from', 0); t1 = R.get('to', T['dur']); ts = [x[1] if len(x) > 1 else t0 + (t1 - t0) * i / n for i, x in enumerate(reel)]
        kw['bg'] = [BG(x[0], at=max(0, ts[i] - (.25 if i else 0)), fade=.5 if i else .01, b=R.get('b', .84), sat=1.0, zoom=[1.03, 1.12] if i % 2 == 0 else [1.12, 1.03], **({'out': ts[i + 1] - .1} if i < n - 1 else {}), **({'pos': x[2]} if len(x) > 2 else {})) for i, x in enumerate(reel)]
        els = [e for e in els if not (e.get('k') == 'cc_village' and (not e.get('items') or R.get('nov')))]
        for e in els:
            if e.get('k') in VEIL: e['veil'] = min(e.get('veil', 1), VEIL[e['k']])
        NREAL['behind'] += n; NREAL['keys'] |= {x[0] for x in reel}
    for c in R.get('under', ()):       # more real pictures under the device, after the scene's first one
        i = next((i for i, e in enumerate(els) if e.get('k') == 'zphoto'), -1) + 1
        els.insert(i, P(c[0], c[1], label=c[3] if len(c) > 3 else None, sub=c[4] if len(c) > 4 else None, **({'out': c[2]} if c[2] is not None else {})))
    for c in R.get('cuts', ()):        # a real picture cut in on top, between the scene's beats
        els.append(P(c[0], c[1], label=c[3] if len(c) > 3 else None, sub=c[4] if len(c) > 4 else None, **({'out': c[2]} if c[2] is not None else {})))
    for c in R.get('vunder', ()):      # footage under the device: (clip, from, to[, kwargs])
        i = next((i for i, e in enumerate(els) if e.get('k') in ('zphoto', 'cc_video')), -1) + 1
        els.insert(i, V(c[0], c[1], **({'out': c[2]} if c[2] is not None else {}), **(c[3] if len(c) > 3 else {})))
    for c in R.get('vcuts', ()):       # footage cut in on top: (clip, from, to[, kwargs])
        els.append(V(c[0], c[1], **({'out': c[2]} if c[2] is not None else {}), **(c[3] if len(c) > 3 else {})))
    INFO = _info()
    for e in els:
        if e.get('k') == 'cc_video' and e.get('kind') and e.get('src') in INFO: e['ar'] = round(INFO[e['src']]['h'] / INFO[e['src']]['w'], 4)
    for e in els:
        if e.get('k') == 'cc_video' and e.get('src'):
            a0 = _abs(T, e.get('at'), 0); a1 = _abs(T, e.get('out'), T['dur']) + (.35 if e.get('out') is not None else 0); a1 = min(a1, T['dur']); FOOT.setdefault(_PART, []).append((a[0], e['src'], round(a1 - a0, 2), e.get('ss', 0)))
    for e in els:
        if e.get('k') == 'zphoto': NREAL['alone'] += 1; NREAL['keys'].add(e['src'])
        if e.get('k') == 'cc_hud' and e.get('bg'): e['b'] = max(e.get('b', .6), .8); NREAL['behind'] += 1; NREAL['keys'].add(e['bg'])
    kw['els'] = els
    return _B(*a, **kw)

# Real pictures per scene ('part.scene'): reel = full frame behind the device, in order; under = under the device after the scene's first picture; cuts = cut in on top (src, from, to[, label, sub]); nov = drop the drawn village behind a window
REELS = {
  '0.slot': dict(reel=['sbfly']),
 '0.small': dict(reel=['niitty4']),
 '0.free': dict(reel=['ls15', 'ls16h'], nov=True),
 '0.rev': dict(vunder=[('ride_a', 0, None)]),
 '1.kodi': dict(reel=['bridge']),
 '1.dc': dict(reel=['helsinki', 'otaniemi']),
 '1.leave': dict(reel=['helsinki2']),
 '1.found': dict(reel=['espoo', 'niitty3']),
 '1.office': dict(under=[('niitty2', 3.3, None)]),
 '1.room': dict(reel=['niitty4', ('coffee', 5.6)]),
 '1.money': dict(reel=['niitty2', 'tekes', 'helsinki', 'hq2']),
 '1.gun': dict(reel=['otaniemi', 'bridge', 'espoo']),
 '1.accel': dict(reel=['hq4', 'hq2']),
 '1.giveup': dict(reel=['niitty', 'box']),
 '2.magic1': dict(reel=['ipad12', 'applestore', 'ipadevent']),
 '2.kills': dict(reel=['champagne', 'hq5', 'hqlock', 'champagne']),
 '2.hay': dict(reel=['bg9', 'bg6']),
 '2.launch': dict(reel=['ipad2q', 'iphone5q', 'applestore']),
 '2.reviews': dict(reel=['iphone4s2', 'iphone5q']),
 '2.off': dict(reel=['niitty', 'box']),
 '3.nopay': dict(reel=['giftcards', 'phones5', 'gplaybooth'], nov=True),
 '3.sixth': dict(reel=['helsinki', 'hq3']),
 '3.rev': dict(reel=['ls15', 'helsinki2', 'hq4', 'bridge', 'helsinki']),
 '3.japan': dict(reel=['tokyo', 'shiodome'], nov=True),
 '3.deal': dict(reel=['softbank', 'tokyo2', 'shiodome', 'tokyo'], nov=True),
 '3.android': dict(reel=['nexus5', 's4', 'nexus5b'], nov=True, to=6.6),
 '3.annie': dict(vunder=[('ride_c', 0, None)]),
 '4.cw': dict(reel=['ls_war', 'sc_arena'], nov=True),
 '4.ad': dict(under=[('sbfly', 2.2, None)]),
 '4.yt': dict(vunder=[('rev_d', 0, None)]),
 '4.rev15': dict(reel=['hq2', 'hq3', 'softbank']),
 '5.ended': dict(vcuts=[('gowipe_a', ['L_p5_09', -.2], None, dict(cy=80, caps=[dict(at=['farm', -.3], text='Farmed in peace for years'), dict(at=['raid', -.3], text='Suddenly raided', c='#ff9a88')]))]),
 '5.th11': dict(reel=[('ls15x', 8.3)], nov=True),
 '5.furious': dict(reel=['ls_dark', 'ls15x']),
 '5.patch': dict(reel=['ls15x', 'ls16h', 'ls15'], nov=True),
 '5.royale': dict(reel=['crl', 'ls18', 'ls18l', 'crl']),
 '5.sold': dict(under=[('tencent2', 4.6, 12.3), ('tencent3', 12.3, 16.0), ('shenzhen', 16.0, None)]),
 '6.pass1': dict(reel=['ls19a', 'ls19l', 'ls2019']),
 '6.pass2': dict(reel=['giftcards', 'ls19a', 'gplaybooth']),
 '6.pass3': dict(reel=['ls19l', 's4', 'ls2019']),
  '6.nova': dict(reel=['ls_war', 'sc_arena', 'arena']),
 '7.three': dict(reel=['ls_2021apr', 'ls21l', 'ls21h']),
 '7.cancel': dict(reel=['ls22x', 'ls22h', 'ls24d', 'ls24e', 'ls24s']),
 '7.dozen': dict(reel=['champagne', 'hq3', 'hqlock', 'hq5', 'statue']),
 '7.capital': dict(under=[('ls23cc', 6.9, None)]),
 '7.free': dict(reel=['ls22f', 'ls22h'], nov=True),
 '7.ten': dict(under=[('sc_10th', 3.5, None)]),
 '7.phone': dict(cuts=[('phones5', 4.9, 7.4)]),
 '7.pc': dict(reel=['ls23h', 'ls23x']),
 '8.rama': dict(under=[('sc_rama', 4.2, 7.1)]),
 '8.squad': dict(reel=['ls_games', 'ls24w', 'ls24n', 'ls14', 'sp_hj25']),
 '9.results': dict(under=[('hqclarion', 3.0, None)]),
 '9.gradual': dict(under=[('statue', 7.2, 11.5), ('statue2', 11.5, None)]),
 '9.updates': dict(vunder=[('hj26_a', 0, 6.3), ('sc26_b', 6.3, None)], nov=True),
 '9.worlds26': dict(reel=['sc_tt', 'sc_arena']),
 '9.sd': dict(reel=['gaslamp', 'sc_rama']),
 '9.titans': dict(reel=['sc_titans', 'th18puz'], to=6.4),
 '9.outlived': dict(reel=['sp_mash', 'sp_hj25']),
}
def L(i, off=0.): return ['L_' + i, off]
def E(i, off=0.): return ['E_' + i, off]
def P(src, at=0, label=None, sub=None, **kw):
    kw.setdefault('zoom', [1.03, 1.1]); kw.setdefault('b', .96); kw.setdefault('sat', 1.0); kw.setdefault('vig', .4)
    return ph(src, at, label=label, sub=sub, **kw)
def TH(n): return f's_th{n}'
# the home village: Town Hall in the middle, storages, collectors, defences, walls
def VIL(th=8, extra=(), walls=4.5, wat=0, at=0, stag=.0, **kw):
    it = [dict(sp=TH(th), i=0, j=0, w=230, at=at), dict(sp='s_gold_storage', i=-3, j=1, w=120, at=at), dict(sp='s_elixir_storage', i=1, j=-3, w=125, at=at), dict(sp='s_gold_mine', i=-4, j=-2, w=105, at=at),
          dict(sp='s_elixir_col', i=-2, j=-4, w=92, at=at), dict(sp='s_cannon', i=3, j=1, w=100, at=at), dict(sp='s_archer', i=1, j=3, w=78, at=at), dict(sp='s_builder_hut', i=6, j=-5, w=76, at=at), dict(sp='s_clan_castle', i=-3, j=4, w=120, at=at)]
    d = dict(k='cc_village', at=kw.pop('eat', 0), items=it + list(extra), **kw)
    if walls: d['walls'] = {'r': walls, 'at': wat, 'per': .006}
    return d
GRASS = dict(k='cc_village', at=0, items=[])
def Z_(k, **kw): return Z(k, **kw)

# ---- version 3 (27 November 2026): real moving footage. 'part.scene' -> a function of the scene's old elements returning its new ones.
# Clips are cut by h1/clips.py from Supercell's own videos (h1/clips.json, sources in h1/clip_sources.json). REELS 'vunder' puts a clip under a kept device.
YEL = '#ffe45c'
SC3 = {
 '0.sb': lambda e: [P('stadium', 0, label='Super Bowl XLIX', sub='1 February 2015 · Glendale, Arizona', labAt=['sb', -.2], out=['sixty', -.4]), V('rev_a', ['sixty', -.4], label='60 seconds', sub='The most expensive television on Earth', subAt=['sixty', 1.2])],
 '0.slot': lambda e: [V('rev_d', 0, out=['actor', -.1], big={'at': ['cost', -.2], 'text': 'About $9M', 's': 170, 'y': 380, 'top': '60 seconds of television', 'out': ['actor', -.4]}, veil=.25), V('rev_b', ['actor', -.1], label='Liam Neeson', sub='The actor in the advert', labAt=['actor', .3])],
 '0.free': lambda e: [V('free_a', 0, cy=400, caps=[cap(['free', -.1], 'Free', s=150, c=YEL), cap(['con', -.3], 'No console', s=84), cap(['box', -.3], 'No box', s=84), cap(['seq', -.3], 'No sequel', s=84)], veil=.2)],
 '0.check': lambda e: [V('levels_b', 0, title='Fourteen years later', sub='People still open it every day', subAt=['open', -.2])],
 '1.gun': lambda e: [V('gun_a', 0, kind='tv', label='Gunshine', sub="Supercell's first game", labAt=['g', -.1], out=L('p1_11b', -.2)), V('gun_d', L('p1_11b', -.2), kind='tv', label='An online role-playing game with guns', sub='The plan: every device', labAt=['rpg', -.3], subAt=['dev', -.5])],
 '1.giveup': lambda e: [V('gun_b', 0, kind='tv'), K(e, 'cc_popup', veil=.3)],
 '2.village': lambda e: [V('hog_a', 0, out=L('p2_05', -.2)), V('valk_a', L('p2_05', -.2)), C(title='Your village', titleAt=['v', 0], caps=[cap(['gold', -.2], 'Gold', c=YEL), cap(['el', -.4], 'Elixir', c='#f790f2'), cap(['w', -.2], 'Walls'), cap(['c', -.2], 'Cannons'), cap(['a', -.2], 'An army')])],
 '2.raid': lambda e: [V('golem_a', 0, out=L('p2_07', -.2)), V('golem_b', L('p2_07', -.2)), C(caps=[cap(['raid', -.3], "Raid somebody else's village"), cap(['take', -.2], 'Take what they have', c=YEL), cap(['away', 0], 'While you are away'), cap(['same', -.4], 'Somebody does the same to you', c='#ff9a88')])],
 '2.trophies': lambda e: [V('inf_a', 0), K(e, 'cc_result', 0, veil=.3), K(e, 'cc_result', 1, veil=.3)],
 '2.hay': lambda e: [V('hay_a', 0, label='Hay Day', sub='A farming game · App Store, June 2012', labAt=['hay', -.2])],
 '2.launch': lambda e: [K(e, 'cc_frame', 0, out=['real', -.3], keepreel=True), V('free_a', ['real', -.3], label='Clash of Clans', sub='2 August 2012', labAt=L('p2_15', 0), ls=84)],
 '2.off': lambda e: [V('gun_c', 0, kind='tv', label='30 November 2012', sub='The Gunshine servers are switched off', labAt=['d', -.1], subAt=['sw', -.3])],
 '3.perday': lambda e: [V('inf_b', 0, hud=e[0]['hud'], big=e[0]['big'], veil=.2)],
 '3.players': lambda e: [V('hay_b', 0, hud=e[0]['hud'], big=e[0]['big'], veil=.2)],
 '3.name': lambda e: [V('ride_d', 0, label='A problem with its own name', labAt=['prob', -.3], out=L('p3_16', .9)), K(e, 'cc_war')],
 '4.solo': lambda e: [V('cw_f', 0, title='Every attack', sub='One player against one village', subAt=['one', -.2])],
 '4.cw': lambda e: [V('cw_a', 0, label='Clan Wars', sub='9 April 2014', labAt=['cw', -.3], ls=84)],
 '4.war': lambda e: [V('cw_c', 0, out=L('p4_05', -.2), caps=[cap(['m', -.3], 'Two clans are matched'), cap(['prep', -.2], 'Preparation Day'), cap(['bat', -.2], 'Battle Day', c='#ff9a88')]),
                     dict(K(e, 'cc_war', at=L('p4_05', -.2), foot=None, phases=[p for p in K(e, 'cc_war')['phases'][3:]]), out=L('p4_06b', -.2)),
                     V('cw_d', L('p4_06b', -.2), label='Every attack can be watched by the whole clan', ls=48, labAt=['watch', -.8])],
 '4.ad': lambda e: [P('stadium', 0, b=.5), V('rev_a', L('p4_10', -.3), label='Super Bowl XLIX · February 2015', ls=46, sub='60 seconds, about $9M', labAt=['six', -.6], subAt=['n', -.2]), K(e, 'cc_clouds')],
 '4.neeson': lambda e: [V('rev_c', 0, label='Liam Neeson', sub='A parody of his film Taken:\nrevenge on the player who raided his village', subAt=['tak', -.6])],
 '5.shield': lambda e: [V('ride_b', 0, title='The shield', titleAt=['sh', -.3], out=L('p5_02', -.2)), dict(e[0], at=L('p5_02', -.2), titleAt=L('p5_02', -.2))],
 '5.royale': lambda e: [V('cr_a', 0, out=L('p5_13b', -.2)), V('cr_c', L('p5_13b', -.2)), C(caps=[cap(['mar', -.1], 'March 2016', sub='A second game in the same world', subAt=['mar', 2.2]), cap(['cr', -.3], 'Clash Royale', s=120, c=YEL), cap(['three', -.4], 'Card battles', sub='3 minutes'), cap(['d', -.3], 'Worldwide launch', sub='2 March 2016')])],
 '6.old': lambda e: [V('bye_a', 0, title='2017', caps=[cap(['five', -.2], '5 years old', s=100, c=YEL), cap(['old', -.5], 'For a mobile game, that is old')])],
 '6.boat': lambda e: [V('boat_a', 0, label='22 May 2017', sub='A broken boat on the shore of the village', labAt=['d', -.2], subAt=['boat', -.4], out=L('p6_03', -.2)), V('bb_a', L('p6_03', -.2), out=['bb', -.5]), V('bb_b', ['bb', -.5], label='The Builder Base', sub='A second village, across the sea', labAt=['bb', -.2])],
 '6.bb': lambda e: [V('bb_c', 0, title='A game inside the game', titleAt=['g', -.2], out=['live', -.4]), V('bb_d', ['live', -.4], label='Live battles between two players', ls=50)],
 '6.games': lambda e: [V('cg_a', 0, title='December 2017', out=L('p6_05b', -.2), caps=[cap(['cg', -.2], 'Clan Games', c=YEL, sub='A whole clan works through tasks together')]), V('mi_a', L('p6_05b', -.2), out=L('p6_06', -.2), caps=[cap(['mi', -.2], 'Magic Items', c=YEL, sub='Finish a timer at once', subAt=['bk', -.2])]), V('cg_b', L('p6_06', -.2)), K(e, 'cc_chat')],
 '6.cwl': lambda e: [V('cwl_a', 0, out=['m', -.3], label='Clan War Leagues', sub='October 2018', labAt=['cwl', -.3]), V('cwl_c', ['m', -.3], label='A monthly season of wars', ls=50, labAt=['m', -.1]), K(e, 'cc_bars', veil=.5)],
 '6.pass1': lambda e: [V('gp_b', 0, out=L('p6_10', -.3), label='April 2019', sub='Supercell changes how the game makes money', labAt=['apr', -.2]), V('gp_a', L('p6_10', -.3), cy=90, caps=[cap(['gp', -.3], 'Gold Pass', s=120, c=YEL, sub='A monthly ticket', subAt=['tick', -.3]), cap(['pr', -.3], '$4.99', s=140, c=YEL, sub='A long track of rewards', subAt=['track', -.2])])],
 '6.worlds': lambda e: [V('wc_a', 0, out=L('p6_14', -.2), label='The first World Championship', sub='2019', labAt=['first', -.3]), V('wc_b', L('p6_14', -.2), label='Hamburg, October 2019', labAt=['ham', -.3]), K(e, 'cc_bars', veil=.4)],
 '6.nova': lambda e: [V('wc_d', 0, out=L('p6_15', -.2)), dict(K(e, 'cc_result', veil=.2), out=L('p6_15', -.2)), V('wc_c', L('p6_15', -.2), label='A village game on a phone had become an esport', ls=46, labAt=['es', -1.2])],
 '7.three': lambda e: [V('mini_a', 0, out=L('p7_02', -.3), label='April 2021', sub='Three new Clash games, announced at once', subAt=['three', -.3]), V('heroes_a', L('p7_02', -.3), cy=90, caps=[cap(['q', -.2], 'Clash Quest', s=90), cap(['m', -.2], 'Clash Mini', s=90), cap(['h', -.2], 'Clash Heroes', s=90)])],
 '7.cancel': lambda e: [V('quest_b', 0, out=L('p7_05', -.15)), V('minig', L('p7_05', -.15), out=L('p7_06', -.15)), V('heroes_b', L('p7_06', -.15), out=L('p7_07', -.15)), V('quest_a', L('p7_07', -.15)),
                        C(cy=80, caps=[cap(.1, 'Clash Quest', s=84, sub='Cancelled, August 2022', subAt=['c1', -.1]), cap(L('p7_05', 0), 'Clash Mini', s=84, sub='Cancelled, March 2024', subAt=['c2', -.1]), cap(L('p7_06', 0), 'Clash Heroes', s=84, sub='Cancelled, June 2024', subAt=['c3', -.1]), cap(['none', -.2], 'None reached a full worldwide launch', s=54)])],
 '7.dozen': lambda e: [dict(K(e, 'cc_result', rows=[], keepreel=True), out=L('p7_08b', -.2)), V('rw_a', L('p7_08b', -.2), out=['ev', -.4], cy=80, caps=[cap(['rw', -.2], 'Rush Wars', s=90, sub='2019 · about 3 months')]), V('ev_a', ['ev', -.4], cy=80, caps=[cap(['ev', -.2], 'Everdale', s=90, sub='Ended October 2022')])],
 '7.capital': lambda e: [V('cc_a', 0, out=L('p7_10b', -.2), label='Clan Capital', sub='May 2022 · a huge shared base, built by a whole clan', labAt=['cc', -.3], subAt=['base', -.5]), V('cc_c', L('p7_10b', -.2), veil=.2, big={'at': L('p7_10b', 0), 'top': 'Supercell called it', 'text': 'The biggest feature\nthe game had ever received', 's': 84, 'c': '#fff', 'y': 250})],
 '7.ten': lambda e: [P('ls10', 0, label='August 2022', sub='Clash of Clans turns ten', labAt=['aug', -.2], subAt=['ten', -.3], pos='50% 50%', out=L('p7_12b', .3)), V('retro_a', L('p7_12b', .3), kind='tv', label='A playful retrospective', sub='A far longer history, invented for the game', labAt=['retro', -.8], subAt=['hist', -.3])],
 '7.th1516': lambda e: [V('th15_a', 0, label='Town Hall 15', sub='October 2022', labAt=['a', .1], out=['b', -.2]), V('th16_a', ['b', -.2], label='Town Hall 16', sub='December 2023', labAt=['b', 0], out=L('p7_15', -.2)),
                        V('heq_a', L('p7_15', -.2), out=L('p7_15b', -.3), caps=[cap(['he', -.3], 'Hero Equipment', c=YEL, sub='Gear to collect and upgrade', subAt=['gear', -.4])]), V('bb2_a', L('p7_15b', -.3), label='Builder Base 2.0', sub='May 2023 · rebuilt, with a new way of attacking', labAt=['bbase', -.3])],
 '7.pc': lambda e: [V('th15_b', 0, kind='tv', label='Windows computers', sub='October 2023: the game leaves the phone', labAt=['win', -.4])],
 '8.haaland': lambda e: [V('ha_a', 0, label='May 2024', sub='A footballer walks into the village', labAt=['may', -.1], subAt=['walk', -.5], out=['eh', -.3]), K(e, 'zwho', keepreel=True)],
 '8.real': lambda e: [V('ha_d', 0, label='The first real person inside Clash of Clans', ls=52, labAt=['first', -.3], out=['bk', -.8]), V('ha_c', ['bk', -.8], label='In place of the Barbarian King', sub='For a month', ls=52)],
 '8.th17': lambda e: [V('th17_a', 0, label='Town Hall 17', sub='November 2024', labAt=['th', -.3])],
 '8.remove': lambda e: [V('rip_a', 0, label='March 2025', sub='Supercell removes the thing the game had been built on', labAt=['mar', -.2], subAt=['rem', -.4])],
 '8.wait': lambda e: [V('train_a', 0, kind='tv', label='Training an army', sub='Since 2012: you attacked, and then you waited', labAt=['tr', -.4], subAt=['att', -.2]), C(big={'at': ['th', -.3], 'text': '13 years', 's': 150, 'y': 40})],
 '8.gone': lambda e: [dict(K(e, 'cc_timer', sub=None, notes=K(e, 'cc_timer')['notes'][:2]), out=L('p8_08b', -.2)), V('th17_b', L('p8_08b', -.2), cy=90, caps=[cap(['ca', -.4], 'Clash Anytime', s=120, c=YEL), cap(['over', -.5], '"The wait is over"', s=84)])],
 '8.again': lambda e: [V('th14_b', 0, out=L('p8_10', -.3)), K(e, 'cc_result', veil=.15), K(e, 'cc_timer')],
 '8.rama': lambda e: [V('rama_a', 0, label='Clash-A-Rama', sub='A web series on YouTube, from 2016', labAt=['car', -.3], subAt=['yt', -.5], out=L('p8_11', -.2)), K(e, 'zphoto', 1)],
 '8.th18': lambda e: [V('th18_a', 0, label='Town Hall 18', sub='November 2025', labAt=['th', -.3])],
 '8.squad': lambda e: [V('sq_a', 0, out=L('p8_15', -.2), label='Squad Busters', sub='Worldwide launch: May 2024', subAt=['may', -.3]), V('sq_b', L('p8_15', -.2)), K(e, 'cc_result', 1, veil=.3)],
 '9.players': lambda e: [V('th19_a', 0, hud=e[0]['hud'], big=e[0]['big'], veil=.2)],
 '9.stay': lambda e: [V('sc26_a', 0, title='Not the fastest growing game Supercell has', ts=50, sub='The one that does not go away', subAt=['away', -.4])],
 '9.worlds26': lambda e: [V('wc26_a', 0), K(e, 'cc_result', veil=.25)],
 '9.titans': lambda e: [V('th19_b', 0, out=L('p9_09', -.4)), K(e, 'cc_popup', veil=.15), V('th19_c', L('p9_09', -.4), label='Town Hall 19', sub='16 November 2026', labAt=['th', -.3], cy=70, caps=[cap(['def', -.2], 'New defences', s=60, sub='Troops that guard the Town Hall itself', subAt=['tr', -.3])])],
 '9.levels': lambda e: [V('levels_a', 0, title='Town Hall levels', big=dict(K(e, 'cc_th')['big'], y=160))],
 '9.builder': lambda e: [V('bye_b', 0, out=L('p9_17', -.3), label='A builder is finishing an upgrade', ls=50, labAt=['b', -.2]), K(e, 'cc_village')],
}

_PART = 0
COLD = [
 B('sb', ['co01'], pre=.9, post=.5, enter='fade', flat=True, cues={'sb': 'during the Super Bowl', 'sixty': 'sixty seconds'},
   els=[P('stadium', 0, label='Super Bowl XLIX', sub='1 February 2015 · Glendale, Arizona', labAt=['sb', -.2], out=['sixty', -.2]),
        Z('cc_frame', kind='tv', at=['sixty', -.4], src='ls2019', chip='Super Bowl XLIX', timer={'from': 60, 'to': 54, 'dur': 6, 'at': ['sixty', 0]}, label='60 seconds', sub='The most expensive television on Earth', subAt=['sixty', 1.2])]),
 B('slot', ['co02'], post=.6, flat=True, cues={'cost': 'cost about', 'actor': 'The actor'}, bg=BG('stadium', b=.3),
   els=[Z('cc_shop', at=0, title='Super Bowl XLIX', items=[{'name': '60 seconds\nof television', 'big': '0:60', 'qty': '1 February 2015', 'price': 'About $9M', 'at': .2, 'pressAt': ['cost', .9], 'sold': 'Bought'}], out=['actor', -.1]),
        P('p_neeson', ['actor', -.1], what='Liam Neeson, 2008', label='Liam Neeson', sub='The actor in the advert', labAt=['actor', .3], pos='50% 25%')]),
 B('free', ['co03'], post=.6, flat=True, cues={'free': 'was free', 'con': 'no console', 'box': 'no box', 'seq': 'no sequel'},
   els=[VIL(8, dim=.25), Z('cc_popup', at=.1, title='Clash of Clans', w=1000, h=620, left=True, lines=[{'g': True, 'text': 'Free', 's': 96, 'at': ['free', -.1], 'hold': True}, {'text': 'Console', 'at': ['con', -.3], 'strike': ['con', .25], 's': 50}, {'text': 'Box', 'at': ['box', -.3], 'strike': ['box', .2], 's': 50}, {'text': 'Sequel', 'at': ['seq', -.3], 'strike': ['seq', .3], 's': 50}])]),
 B('rev', ['co04'], post=.6, flat=True, cues={'n': '2.3 billion', 'three': 'three games'}, bg=BG('ls10', b=.5),
   els=[Z('cc_bars', at=0, veil=.35, title='The company behind it', rows=[{'k': 'gold', 'sp': 's_gold_storage', 'label': 'Revenue, 2015', 'to': 2.3, 'dec': 1, 'pre': '$', 'unit': 'B', 'at': ['n', -.3], 'show': .4, 'dur': 1.4}], foot='With just three games', footAt=['three', -.3])]),
 B('small', ['co05'], post=.5, flat=True, cues={'three': 'Three years', 'fin': 'Finland', 'thrown': 'thrown'},
   els=[P('helsinki', 0, label='Three years earlier', sub='Helsinki, Finland', labAt=.3, out=['thrown', -.9]),
        Z('cc_browser', at=['thrown', -1.0], urlAt=-5, nameAt=-5, closeAt=['thrown', 0], deadTitle='This game has been shut down', deadSub='Gunshine · Supercell\'s only game')]),
 B('six', ['co06'], post=.6, flat=True, cues={'six': 'about six'},
   els=[Z('cc_timer', at=0, sp='s_th1', w=340, title='What they built next', name='Under construction', steps=[{'at': ['six', -.2], 'text': 'About 6 months', 'frac': .5}])]),
 B('check', ['co07'], post=.6, flat=True, cues={'f': 'Fourteen', 'open': 'still open', 'v': 'a village'},
   els=[VIL(19, wat=.2, title='Fourteen years later', sub='People still open it every day', subAt=['open', -.2], hud={'name': 'Your village', 'lvl': 19, 'battle': True, 'shop': True, 'bars': [{'k': 'gold', 'text': 'Gold'}, {'k': 'elixir', 'text': 'Elixir'}, {'k': 'gem', 'text': 'Gems', 'w': 300}]})]),
 B('title', ['co08'], pre=.5, post=1.0, flat=True, enter='fade', cues={'story': 'entire story'},
   els=[P('ls2019', 0, label='The entire story', labAt=['story', -.1], zoom=[1.02, 1.1], vig=.35)]),
 B('tease', ['co09'], post=.9, flat=True, cues={'room': 'a room', 'six': 'six second-hand'},
   els=[P('niitty', 0, label='Niittykumpu, Espoo, 2010', sub='A room with six second-hand desks', labAt=['room', -.2], subAt=['six', -.2])]),
]
_PART = 1
P1 = [
 CH(1, 'Six Desks', 'How do you start with almost nothing?', photo='ls9'),
 B('sumea', ['p1_01'], pre=.4, post=.6, flat=True, enter='fade', cues={'il': 'Ilkka', 'su': 'Sumea'},
   els=[P('helsinki2', 0, label='Helsinki', sub='The year 2000', out=['il', -.2]),
        P('p_paananen11', ['il', -.3], what='Ilkka Paananen at GDC Europe, 2011', label='Ilkka Paananen', sub='Chief executive of the mobile games studio Sumea, from 2000', labAt=['il', -.1], subAt=['su', -1.2], pos='50% 30%')]),
 B('kodi', ['p1_02'], post=.5, flat=True, cues={'f': 'founders', 'm': 'Mikko'}, bg=BG('helsinki2', b=.4),
   els=[Z('cc_chat', at=0, clan='Sumea', info='Mobile games studio · Helsinki · founded 1999', badge=['#8fd0ff', '#2b7fd6'], msgs=[{'kind': 'join', 'text': 'Ilkka Paananen joined as chief executive, 2000', 'at': .3}, {'name': 'Mikko Kodisoja', 'role': 'Co-founder', 'text': 'Designer', 'at': ['m', -.2]}],
          big={'text': 'Sumea', 'top': 'Helsinki, 1999', 'sub': 'One of its founders: Mikko Kodisoja', 'subAt': ['m', 0], 'at': .4})]),
 B('dc', ['p1_03'], post=.5, flat=True, cues={'y': '2004', 'buys': 'buys', 'stay': 'stay on'}, bg=BG('helsinki2', b=.3),
   els=[Z('cc_shop', at=0, title='2004', items=[{'name': 'Mobile games studio', 'ns': 30, 'big': 'Sumea', 'bs': 84, 'qty': 'Buyer: Digital Chocolate', 'qs': 32, 'price': 'Sold', 'c': 'orange', 'at': ['y', -.2], 'pressAt': ['buys', 0], 'sold': 'Sold'}], w=640, foot='The two of them stay on', footAt=['stay', -.4], h=760)]),
 B('leave', ['p1_04'], post=.5, flat=True, cues={'l': 'leaves', 'f': 'follows'}, bg=BG('helsinki2', b=.4),
   els=[Z('cc_chat', at=0, clan='Digital Chocolate', info='Helsinki studio', badge=['#c9ccd4', '#7c808c'], msgs=[{'kind': 'join', 'c': '#c0392b', 'text': 'Mikko Kodisoja left the clan', 'at': ['l', -.1]}, {'kind': 'join', 'c': '#c0392b', 'text': 'Ilkka Paananen left the clan', 'at': ['f', -.1]}], big={'text': '2010', 'at': .2})]),
 B('found', ['p1_05'], post=.6, flat=True, cues={'d': '14th', 'four': 'four other', 'reg': 'register', 'sc': 'Supercell'},
   els=[GRASS, Z('cc_popup', at=0, title='Create clan', w=1050, h=660, lines=[{'text': '14 May 2010', 'at': ['d', -.2], 's': 46}, {'text': 'Founders: 6', 'at': ['four', -.2], 's': 46}, {'text': 'Clan name', 'at': ['reg', .3], 's': 34, 'c': '#9a8358'}, {'g': True, 'text': 'Supercell', 's': 110, 'at': ['sc', -.15], 'hold': True}],
          btns=[{'text': 'Create', 'at': ['reg', .3], 'pressAt': ['sc', .6]}])]),
 B('office', ['p1_06'], post=.5, flat=True, cues={'n': 'Niittykumpu', 'e': 'Espoo'}, els=[P('niitty', 0, label='Niittykumpu', sub='A district of Espoo, just outside Helsinki', labAt=['n', -.2], subAt=['e', -.4])]),
 B('room', ['p1_07'], post=.5, flat=True, cues={'r': '30 square', 'd': 'six desks', 'c': 'coffee'}, bg=BG('niitty', b=.3),
   els=[Z('cc_popup', at=0, veil=.3, title='First office', left=True, w=1180, h=600, gap=30, lines=[{'text': 'One room', 'badge': '30 m²', 'bc': '#3b93e6', 'at': ['r', -.5], 'badgeAt': ['r', -.1], 's': 52}, {'text': 'Desks, from a recycling centre', 'badge': '6', 'bc': GREEN, 'at': ['d', -.5], 'badgeAt': ['d', -.1], 's': 52}, {'text': 'Coffee maker', 'badge': '1', 'bc': '#f59a1b', 'at': ['c', -.4], 'badgeAt': ['c', 0], 's': 52}])]),
 B('boxdesk', ['p1_08'], post=.6, flat=True, cues={'h': 'hallway', 'b': 'cardboard box'}, els=[P('box', 0, label="The chief executive's desk", sub='A cardboard box, in the hallway', labAt=['h', -.5], subAt=['b', -.3], pos='50% 55%')]),
 B('money', ['p1_09', 'p1_09b'], gaps=[.4], post=.6, flat=True, cues={'a': '250,000', 'b': '400,000', 'c': '750,000'},
   els=[GRASS, Z('cc_bars', at=0, veil=.25, title='Starting money', h=78, gap=48, rows=[{'k': 'gold', 'sp': 's_gold_mine', 'label': 'The two founders', 'to': 250000, 'pre': '€', 'frac': .333, 'at': ['a', -.3], 'show': .4}, {'k': 'gold', 'sp': 's_gold_storage', 'label': 'Loan from a Finnish state agency', 'to': 400000, 'pre': '€', 'frac': .533, 'at': ['b', -.3]},
          {'k': 'elixir', 'sp': 's_elixir_storage', 'label': 'Seed round, October 2010', 'to': 750000, 'pre': '€', 'at': ['c', -.4]}])]),
 B('cells', ['p1_10'], post=.5, flat=True, cues={'big': 'The idea', 'cells': 'cells', 'each': 'each make', 'dec': 'decide'},
   els=[dict(k='cc_village', at=0, title='Small teams, called cells', titleAt=['cells', -.6], sub='Each one decides what happens to its own game', subAt=['dec', -.2], items=[
          {'sp': 's_builder_hut', 'i': -7, 'j': -2, 'w': 100, 'at': .2}, {'sp': 's_builder_hut', 'i': -2, 'j': -2, 'w': 100, 'at': .45}, {'sp': 's_builder_hut', 'i': 3, 'j': -2, 'w': 100, 'at': .7},
          {'sp': 's_th1', 'i': -4, 'j': 2, 'w': 170, 'at': ['each', -.1], 'label': "A cell's game"}, {'sp': 's_th2', 'i': 1, 'j': 2, 'w': 170, 'at': ['each', .2], 'label': 'A game'}, {'sp': 's_th3', 'i': 6, 'j': 2, 'w': 170, 'at': ['each', .5], 'label': 'A game'}])]),
 B('power', ['p1_10b'], post=.5, flat=True, cues={'goal': 'his goal', 'least': 'least powerful'},
   els=[P('p_paananen', 0, what='Ilkka Paananen, 2021', label='Ilkka Paananen', sub='His stated goal: to be the least powerful chief executive in the world', subAt=['least', -.6], pos='50% 25%')]),
 B('gun', ['p1_11', 'p1_11b'], gaps=[.35], post=.5, flat=True, cues={'g': 'Gunshine', 'web': 'web browser', 'rpg': 'role-playing', 'dev': 'every device'},
   els=[GRASS, Z('cc_browser', at=0, urlAt=['web', -.6], nameAt=['g', -.1], rows=[{'text': 'Supercell\'s first game', 'at': ['g', .5]}, {'text': 'An online role-playing game with guns', 'at': ['rpg', -.3]}, {'text': 'The plan: every device', 'at': ['dev', -.5]}])]),
 B('accel', ['p1_12'], post=.5, flat=True, cues={'may': 'May 2011', 'acc': 'Accel', 'n': '8 million'}, bg=BG('hq2', b=.3),
   els=[Z('cc_shop', at=0, title='May 2011', w=640, h=740, items=[{'name': 'Accel Partners\ninvests', 'sp': 's_gold', 'sw': 300, 'price': '€8M', 'at': ['acc', -.3], 'pressAt': ['n', .5], 'sold': '€8M'}])]),
 B('giveup', ['p1_13'], post=.5, flat=True, cues={'nov': 'November 2011', 'gave': 'gave up'},
   els=[GRASS, Z('cc_browser', at=0, urlAt=-5, nameAt=-5, closeAt=['gave', .55], deadTitle='Gunshine: abandoned', deadSub='November 2011'),
        Z('cc_popup', at=['nov', -.4], close=['gave', .5], title='Gunshine', w=980, h=520, veil=.4, lines=[{'text': 'November 2011', 's': 40, 'c': '#9a8358'}, {'text': 'Give up on this game?', 's': 60}], btns=[{'text': 'Cancel', 'c': 'red'}, {'text': 'Okay', 'pressAt': ['gave', .15]}])]),
 B('screen', ['p1_14', 'p1_15'], gaps=[.4], post=.6, flat=True, cues={'stay': 'not staying', 'scr': 'new kind of screen', 'ipad': 'iPad first'},
   els=[P('applestore', 0, out=['scr', -1.0]), P('ipad1', ['scr', -1.0], label='A new kind of screen', labAt=['scr', -.3], out=L('p1_15', -.2)),
        P('ipad2q', L('p1_15', -.2), label='Tablet first', sub='From now on, Supercell builds for the iPad first', labAt=L('p1_15', .2), subAt=['ipad', -.6])]),
 B('champ', ['p1_16', 'p1_17'], gaps=[.45], post=.9, flat=True, cues={'k': 'killed', 'c': 'champagne', 'b': 'quite a few'},
   els=[P('champagne', 0, label='When a game is killed', sub='The team that made it is given champagne', labAt=['k', -.4], subAt=['c', -.5])]),
]
_PART = 2
P2 = [
 CH(2, 'Magic', 'What can a small team build in six months?', photo='ls_summer20'),
 B('magic1', ['p2_01', 'p2_02'], pre=.4, gaps=[.4], post=.5, flat=True, enter='fade', cues={'fb': 'Facebook game', 'm': 'Magic', 'st': 'stayed together', 'kept': 'kept the name'},
   els=[GRASS, Z('cc_browser', at=0, tab='Magic', url='apps.facebook.com', name='MAGIC', urlAt=.3, nameAt=['m', -.2], rows=[{'text': 'A Facebook game. Code name: Magic', 'at': ['m', .2]}], closeAt=E('p2_01', .1), deadTitle='Dropped', deadSub='Supercell moves to tablets and phones'),
        Z('cc_chat', at=L('p2_02', -.2), side='right', w=700, clan='Team Magic', info='A cell at Supercell', msgs=[{'kind': 'join', 'text': 'The team stayed together', 'at': ['st', -.3]}, {'kind': 'join', 'text': 'The code name stayed too', 'at': ['kept', -.2]}])]),
 B('finger', ['p2_03'], post=.5, flat=True, cues={'new': 'new Magic', 'str': 'strategy', 'f': 'finger'},
   els=[P('ipadevent', 0, label='A strategy game', sub='Made to be played with a finger', labAt=['str', -.2], subAt=['f', -.6])]),
 B('village', ['p2_04', 'p2_05'], gaps=[.35], post=.5, flat=True, cues={'v': 'a village', 'gold': 'dig for gold', 'el': 'elixir', 'w': 'walls', 'c': 'cannons', 'a': 'an army'},
   els=[dict(k='cc_village', at=0, walls={'r': 5, 'at': ['w', -.2], 'per': .012}, hud={'at': ['v', 0], 'name': 'Your village', 'lvl': 1, 'battle': False, 'shop': False, 'bars': [{'k': 'gold', 'text': 'Gold', 'to': 1, 'at': ['gold', 0], 'dur': 1.6, 'frac': .6, 'show': ['gold', -.4]}, {'k': 'elixir', 'text': 'Elixir', 'to': 1, 'at': ['el', -.3], 'dur': 1.4, 'frac': .6, 'show': ['el', -.6]}]},
          items=[{'sp': 's_th1', 'i': 0, 'j': 0, 'w': 230, 'at': ['v', -.1], 'label': 'Town Hall'}, {'sp': 's_gold_mine', 'i': -4, 'j': -2, 'w': 110, 'at': ['gold', -.2], 'label': 'Gold Mine', 'gain': {'at': ['gold', .5], 'text': '+ Gold'}}, {'sp': 's_elixir_col', 'i': -2, 'j': -4, 'w': 96, 'at': ['el', -.5], 'label': 'Elixir Collector', 'gain': {'at': ['el', .2], 'text': '+ Elixir', 'c': '#f790f2'}},
                 {'sp': 's_cannon', 'i': 3, 'j': 1, 'w': 110, 'at': ['c', -.2], 'label': 'Cannon'}, {'sp': 's_camp', 'i': 0, 'j': 3, 'w': 190, 'at': ['a', -.2], 'label': 'Army Camp'}, {'sp': 's_barracks', 'i': -3, 'j': 2, 'w': 110, 'at': ['a', .2], 'label': 'Barracks'}])]),
 B('raid', ['p2_06', 'p2_07'], gaps=[.4], post=.6, flat=True, cues={'send': 'send that army', 'raid': 'raid', 'take': 'take what', 'away': 'While you are away', 'same': 'the same to you'},
   els=[VIL(3, title="Somebody else's village", titleAt=['raid', .3], extra=[], walls=4, wat=-2, at=-2, hud={'at': ['take', -.2], 'battle': False, 'shop': False, 'bars': [{'k': 'gold', 'text': '+ Gold', 'label': 'Loot'}, {'k': 'elixir', 'text': '+ Elixir'}]}),
        Z('cc_clouds', at=0, text='Searching for opponents', dots=True, close=.05, open=['raid', -.1]),
        Z('cc_popup', at=['away', .2], title='Village attacked', w=1000, h=560, lines=[{'text': 'While you were away', 's': 44, 'c': '#9a8358'}, {'text': 'Somebody did the same to you', 's': 52, 'at': ['same', -.4]}], btns=[{'text': 'Revenge', 'c': 'red', 'at': ['same', .2]}, {'text': 'Okay', 'at': ['same', .2]}])]),
 B('trophies', ['p2_07b'], post=.5, flat=True, cues={'win': 'Win a raid', 'tr': 'trophies', 'lose': 'Lose a defence', 'back': 'give some back'},
   els=[VIL(3, dim=.2, at=-2, wat=-2, walls=4),
        Z('cc_result', at=.05, title='Victory', stars=[['win', .3], ['win', .55], ['win', .8]], rows=[{'label': 'Loot', 'k': 'gold', 'text': '+ Gold and Elixir', 'at': ['tr', -.6]}, {'label': 'Trophies', 'k': 'blue', 'text': '+ Trophies', 'at': ['tr', -.1]}], out=['lose', -.15]),
        Z('cc_result', at=['lose', -.15], bad=True, title='Defeat', stars=[], rows=[{'label': 'Trophies', 'k': 'red', 'text': 'Some given back', 'at': ['back', -.4]}])]),
 B('time', ['p2_08'], post=.5, flat=True, cues={'e': 'Everything', 'm': 'minutes', 'h': 'hours', 'd': 'days'},
   els=[Z('cc_timer', at=0, sp='s_cannon', w=300, title='Everything takes time', titleAt=['e', 0], name='Upgrading', steps=[{'at': ['m', -.15], 'text': 'Minutes', 'frac': .7}, {'at': ['h', -.15], 'text': 'Hours', 'frac': .35}, {'at': ['d', -.15], 'text': 'Days', 'frac': .08}], hud={'builders': '0/2', 'battle': False, 'shop': False})]),
 B('gems', ['p2_09', 'p2_09b'], gaps=[.4], post=.6, flat=True, cues={'third': 'third currency', 'g': 'green gems', 'dis': 'disappear', 'real': 'real money', 'bought': 'has to be bought', 'hur': 'hurried'},
   els=[Z('cc_timer', at=0, sp='s_cannon', w=300, name='Upgrading', steps=[{'at': 0, 'text': 'Days', 'frac': .08}], gem={'at': ['g', -.2], 'cost': 'Gems', 'pressAt': ['dis', -.1]}, hud={'battle': False, 'shop': False, 'bars': [{'k': 'gem', 'text': 'Gems', 'w': 320, 'show': ['third', 0]}]}),
        Z('cc_shop', at=['real', -.5], title='Shop', h=720, items=[{'name': 'Pile of Gems', 'sp': 's_gems2', 'price': '$', 'at': ['real', -.3]}, {'name': 'Bag of Gems', 'sp': 's_gems3', 'price': '$$', 'at': ['real', -.15]}, {'name': 'Box of Gems', 'sp': 's_gems5', 'price': '$$$', 'at': ['real', 0]}, {'name': 'Chest of Gems', 'sp': 's_gems6', 'price': '$$$$', 'at': ['real', .15], 'hot': True}],
          foot='Nothing has to be bought. Almost everything can be hurried.', footAt=['bought', -.6])]),
 B('clans', ['p2_09c'], post=.5, flat=True, cues={'band': 'band together', 'cl': 'clans', 'chat': 'to chat', 'tr': 'troops'},
   els=[VIL(4, at=-2, wat=-2, walls=4), Z('cc_chat', at=['band', -.2], clan='Your clan', info='Players banding together', msgs=[{'kind': 'join', 'text': 'You joined the clan', 'at': ['cl', -.2]}, {'name': 'Clan mate', 'role': 'Member', 'text': 'Requesting troops', 'kind': 'req', 'to': 10, 'of': 10, 'at': ['chat', .2], 'fillAt': ['tr', -.3]}],
          big={'text': 'Clans', 'top': 'Groups of players', 'at': ['cl', -.3]})]),
 B('sixm', ['p2_10'], post=.5, flat=True, cues={'dev': 'developers', 'six': 'about six'},
   els=[Z('cc_timer', at=0, sp='s_th8', w=340, title='Time to make the game', sub='According to one of its developers', name='Clash of Clans', steps=[{'at': ['six', -.2], 'text': 'About 6 months', 'frac': .55}])]),
 B('kills', ['p2_11', 'p2_12'], gaps=[.4], post=.5, flat=True, cues={'pets': 'Pets versus Orcs', 'month': 'a little over', 'bb': 'Battle Buddies', 'money': 'not making money'}, bg=BG('champagne', b=.3),
   els=[Z('cc_result', at=.1, bad=True, veil=.45, title='Pets vs Orcs', ts=76, sub='2012', stars=[], rows=[{'label': 'Pulled after', 'k': 'red', 'text': 'A little over a month', 'at': ['month', -.3]}], out=L('p2_12', -.2)),
        Z('cc_result', at=L('p2_12', -.15), bad=True, veil=.45, title='Battle Buddies', ts=76, sub='Cancelled, 2012', stars=[], rows=[{'label': 'Reason', 'k': 'red', 'text': 'Not making money', 'at': ['money', -.4]}])]),
 B('hay', ['p2_13'], post=.5, flat=True, cues={'june': 'June 2012', 'hay': 'Hay Day', 'w': 'It worked'}, bg=BG('bg_village', b=.55),
   els=[Z('cc_result', at=0, veil=.25, title='Hay Day', sub='A farming game · App Store, June 2012', subAt=['hay', .2], stars=[['w', -.1], ['w', .12], ['w', .34]])]),
 B('launch', ['p2_14', 'p2_15'], gaps=[.5], post=.6, flat=True, cues={'d': '2nd of August', 'm': 'Magic', 'ip': 'iPhone and iPad', 'real': 'real name'}, bg=BG('hq2', b=.25),
   els=[Z('cc_frame', at=0, kind='ipad', w=980, dy=-20, src='l12', b=.4, over='Magic', over2='Code name', chip='2 August 2012', chipAt=['d', -.2], label='Released for iPhone and iPad', labAt=['ip', -.4], out=L('p2_15', -.25)),
        Z('cc_frame', at=L('p2_15', -.25), kind='ipad', w=980, dy=-20, src='l12b', chip='2 August 2012', chipAt=0, label='Clash of Clans', ls=70, labAt=L('p2_15', 0))]),
 B('reviews', ['p2_15b'], post=.5, flat=True, cues={'a': '148Apps', 'g': 'Gamezebo'}, bg=BG('ls2019', b=.4),
   els=[Z('cc_popup', at=0, veil=.2, title='First reviews', left=True, w=1050, h=520, gap=34, lines=[{'text': '148Apps', 'badge': '3 August 2012', 'bc': '#3b93e6', 'at': ['a', -.3], 's': 56}, {'text': 'Gamezebo', 'badge': '7 August 2012', 'bc': '#3b93e6', 'at': ['g', -.3], 's': 56}])]),
 B('th8', ['p2_16'], post=.6, flat=True, cues={'launch': 'At launch', 'far': 'as far as', 'th': 'Town Hall level 8'},
   els=[Z('cc_th', at=0, title='At launch, August 2012', items=[{'sp': TH(n), 'label': f'Town Hall {n}', **({'sub': 'The highest level at launch'} if n == 8 else {})} for n in range(1, 9)], f0=0, cam=[{'at': ['far', -.3], 'i': 7}], travel=1.6)]),
 B('top5', ['p2_17'], post=.5, flat=True, cues={'dec': 'December 2012', 'five': 'five most'},
   els=[P('iphone5q', 0, out=['five', -1.0]), P('iphone4s', ['five', -1.0], b=.5),
        Z('cc_hud', at=['five', -.5], hud={'battle': False, 'shop': False}, big={'at': ['five', -.4], 'top': 'Most downloaded apps', 'ts': 54, 'text': 'Top 5', 's': 220, 'y': 300, 'sub': 'December 2012 to May 2013', 'ss': 50})]),
 B('off', ['p2_18'], post=.9, flat=True, cues={'d': '30th of November', 'sw': 'switched off'},
   els=[GRASS, Z('cc_browser', at=0, urlAt=-5, nameAt=-5, closeAt=['sw', -.1], deadTitle='Servers switched off', deadSub='Gunshine · 30 November 2012')]),
]
_PART = 3
P3 = [
 CH(3, '2.4 Million a Day', 'How does a free game make money?', photo='ls10', pos='50% 50%'),
 B('forbes', ['p3_01'], pre=.4, post=.5, flat=True, enter='fade', cues={'apr': 'April 2013', 'f': 'Forbes'},
   els=[P('p_paananen11', 0, what='Ilkka Paananen at GDC Europe, 2011', label='April 2013', sub='Ilkka Paananen gives Forbes a number', subAt=['f', -.8], pos='50% 30%')]),
 B('perday', ['p3_02'], post=.6, flat=True, cues={'two': 'two games', 'n': '2.4 million', 'ev': 'Every day'},
   els=[Z('cc_hud', at=0, bg='ls9', b=.5, credit='Clash of Clans · Supercell', hud={'name': 'Supercell', 'lvl': 2, 'battle': False, 'shop': False, 'bars': [{'k': 'gold', 'label': 'Hay Day', 'text': 'Game 1', 'show': ['two', -.2]}, {'k': 'elixir', 'label': 'Clash of Clans', 'text': 'Game 2', 'show': ['two', .1]}]},
          big={'at': ['n', -.5], 'runAt': ['n', -.3], 'to': 2.4, 'dec': 1, 'pre': '$', 'unit': 'M', 's': 230, 'y': 330, 'top': 'Two games, together', 'sub': 'Every day', 'ss': 70, 'subAt': ['ev', -.1]})]),
 B('players', ['p3_03'], post=.5, flat=True, cues={'n': 'eight and a half'},
   els=[Z('cc_hud', at=0, bg='ls2017', b=.5, credit='Clash of Clans · Supercell', hud={'name': 'Supercell', 'lvl': 2, 'battle': False, 'shop': False}, big={'at': ['n', -.4], 'to': 8.5, 'dec': 1, 'unit': 'M', 's': 230, 'y': 330, 'top': 'People playing every day', 'sub': 'April 2013, about'})]),
 B('nopay', ['p3_04', 'p3_05'], gaps=[.4], post=.6, flat=True, cues={'most': 'Most of them', 'small': 'small share', 'gems': 'bought gems', 'en': 'that was enough'},
   els=[VIL(8, dim=.3, at=-2, wat=-2), Z('cc_shop', at=0, title='Shop', h=720, w=1100, items=[{'name': 'Most players', 'big': 'Free', 'qty': 'Never pay anything', 'qs': 34, 'price': '$0', 'c': 'blue', 'at': ['most', -.2]}, {'name': 'A small share', 'sp': 's_gems5', 'qty': 'Buy gems, skip timers', 'qs': 34, 'price': 'Real money', 'ps': 36, 'hot': True, 'at': ['small', -.3], 'pressAt': ['gems', 0], 'sold': 'Bought'}],
        foot='And that was enough', footAt=['en', -.4])]),
 B('sixth', ['p3_06'], post=.5, flat=True, cues={'sp': 'That spring', 'six': 'a sixth', 'n': '100 million'}, bg=BG('hq2', b=.3),
   els=[Z('cc_shop', at=0, title='Spring 2013', w=680, h=760, items=[{'name': 'Supercell shares', 'big': '1/6', 'qty': 'About a sixth', 'price': '€100M', 'at': ['six', -.4], 'pressAt': ['n', .4], 'sold': 'Sold'}])]),
 B('rev', ['p3_07', 'p3_08', 'p3_09', 'p3_09b'], gaps=[.4, .4, .4], post=.6, flat=True, cues={'a': '101 million', 'b': '892', 'c': '464', 'd': '345'},
   els=[GRASS, Z('cc_bars', at=0, veil=.3, title='Supercell, by the year', h=70, gap=34, ts=54, rows=[{'k': 'gold', 'sp': 's_gold_mine', 'label': 'Revenue, 2012', 'to': 101, 'pre': '$', 'unit': 'M', 'frac': .113, 'at': ['a', -.3], 'show': .3}, {'k': 'gold', 'sp': 's_gold_storage', 'label': 'Revenue, 2013', 'to': 892, 'pre': '$', 'unit': 'M', 'at': ['b', -.3], 'dur': 1.5},
          {'k': 'elixir', 'sp': 's_elixir_storage', 'label': 'Profit before tax, 2013', 'to': 464, 'pre': '$', 'unit': 'M', 'frac': .52, 'at': ['c', -.3]}, {'k': 'dark', 'sp': 's_th8', 'label': 'Tax paid, 2013', 'to': 345, 'pre': '$', 'unit': 'M', 'frac': .387, 'at': ['d', -.3]}])]),
 B('japan', ['p3_10'], post=.5, flat=True, cues={'oct': 'October 2013', 'two': 'two Japanese', 'sb': 'SoftBank', 'gh': 'GungHo'},
   els=[VIL(9, at=-2, wat=-2, dim=.15), Z('cc_chat', at=['two', -.4], clan='Supercell', info='Helsinki · founded 2010', msgs=[{'kind': 'join', 'text': 'SoftBank joined the clan', 'at': ['sb', -.1]}, {'kind': 'join', 'text': 'GungHo joined the clan', 'at': ['gh', -.3]}], big={'text': 'October 2013', 's': 96, 'top': 'Two Japanese companies arrive', 'at': ['two', -.2]}),
        Z('cc_clouds', at=0, text='October 2013', close=.05, open=['two', -.6])]),
 B('deal', ['p3_11', 'p3_12'], gaps=[.45], post=.6, flat=True, cues={'p': '51 percent', 'n': '1.53 billion', 'v': '3 billion', 'old': 'three years old'},
   els=[VIL(9, at=-2, wat=-2, dim=.3), Z('cc_shop', at=0, title='October 2013', w=700, h=800, items=[{'name': 'Share of Supercell', 'big': '51%', 'bs': 120, 'qty': 'SoftBank and GungHo', 'qs': 34, 'price': '$1.53B', 'at': ['p', -.3], 'pressAt': ['n', .9], 'sold': 'Sold'}], foot='Whole company: $3B', footAt=['v', -.5])]),
 B('android', ['p3_13', 'p3_13b'], gaps=[.4], post=.5, flat=True, cues={'d': '7th of October', 'and': 'Android', 'f': 'fourteen months', 'ap': 'Apple devices'},
   els=[VIL(9, at=-2, wat=-2, dim=.3, out=L('p3_13b', -.2)), Z('cc_popup', at=0, close=L('p3_13b', -.25), title='Google Play', sp='s_th9', sw=250, w=1150, h=540, lines=[{'text': '7 October 2013', 's': 46}, {'g': True, 'text': 'Android', 's': 120, 'at': ['and', -.2], 'hold': True}, {'text': 'Clash of Clans finally arrives', 's': 40, 'at': ['and', .1], 'hold': True}]),
        Z('cc_timer', at=L('p3_13b', -.2), sp='s_th9', w=320, title='Apple devices only', name='Before Android', steps=[{'at': L('p3_13b', -.1), 'text': '14 months', 'frac': .92}])]),
 B('annie', ['p3_14'], post=.6, flat=True, cues={'aa': 'App Annie', 'a': 'in 2013', 'b': 'again in 2014'}, bg=BG('ls9', b=.4),
   els=[Z('cc_league', at=0, veil=.35, title='The most profitable mobile game in the world', sub='According to App Annie', stops=[{'x': .955, 'y': .12, 'label': '2013', 'sub': 'Number one', 'at': ['a', -.2]}, {'x': .955, 'y': .12, 'label': '2014', 'sub': 'Number one again', 'at': ['b', -.1]}])]),
 B('name', ['p3_15', 'p3_16'], gaps=[.5], post=.9, flat=True, cues={'prob': 'problem', 'called': 'It was called', 'not': 'could not clash'},
   els=[P('ls2019', 0, label='A problem with its own name', labAt=['prob', -.3], out=L('p3_16', .9)),
        Z('cc_war', at=L('p3_16', .9), a={'name': 'Clan'}, b={'name': 'Clan'}, n=5, phases=[{'at': ['not', -.3], 'text': 'Clan against clan: not in the game', 'c': '#ff9a88'}])]),
]
_PART = 4
P4 = [
 CH(4, 'Clan Wars', 'What happens when the clans can finally clash?', photo='ls_war'),
 B('clan', ['p4_01'], pre=.4, post=.5, flat=True, enter='fade', cues={'j': 'join a clan', 'chat': 'chat', 'don': 'donate'},
   els=[VIL(8, at=-2, wat=-2), Z('cc_chat', at=0, clan='Your clan', info='Before April 2014', msgs=[{'kind': 'join', 'text': 'You joined the clan', 'at': ['j', -.1]}, {'name': 'Clan mate', 'role': 'Elder', 'text': 'Requesting troops', 'kind': 'req', 'to': 10, 'of': 10, 'at': ['chat', -.1], 'fillAt': ['don', -.1]}])]),
 B('solo', ['p4_02'], post=.5, flat=True, cues={'one': 'one player', 'v': 'one village'},
   els=[VIL(7, at=-2, wat=-2, walls=4, title='Every attack', sub='One player against one village', subAt=['one', -.2], hud={'battle': False, 'shop': False, 'bars': [{'k': 'gold', 'text': 'Loot'}, {'k': 'elixir', 'text': 'Loot'}]})]),
 B('cw', ['p4_03'], post=.5, flat=True, cues={'d': '9th of April', 'ch': 'changed', 'cw': 'Clan Wars'},
   els=[VIL(8, at=-2, wat=-2, dim=.3), Z('cc_popup', at=0, title='Update', sp='s_clan_castle', sw=230, w=1100, h=560, lines=[{'text': '9 April 2014', 's': 46, 'at': ['d', -.2]}, {'g': True, 'text': 'Clan Wars', 's': 110, 'at': ['cw', -.2], 'hold': True}], btns=[{'text': 'Okay', 'at': ['cw', .2], 'pressAt': ['cw', .9]}])]),
 B('war', ['p4_04', 'p4_05', 'p4_05b', 'p4_06', 'p4_06b'], gaps=[.4, .4, .4, .4], post=.6, flat=True, cues={'m': 'matched', 'prep': 'day to prepare', 'bat': 'day of battle', 'two': 'two attacks', 'three': 'up to three', 'dest': 'completely destroyed', 'most': 'most stars', 'loot': 'bonus loot', 'watch': 'watch every'},
   els=[Z('cc_war', at=0, a={'name': 'Your clan'}, b={'name': 'Enemy clan'}, n=5, phases=[{'at': ['m', -.3], 'text': 'Two clans matched'}, {'at': ['prep', -.2], 'text': 'Preparation Day', 'timer': '1 day'}, {'at': ['bat', -.2], 'text': 'Battle Day', 'timer': '1 day', 'c': '#ff9a88'}, {'at': ['two', -.3], 'text': 'Two attacks each', 'c': '#ffe45c'}, {'at': ['most', -.3], 'text': 'Most stars wins', 'c': '#ffe45c'}],
          hits=[{'side': 0, 'row': 0, 'stars': 2, 'at': ['two', .4]}, {'side': 1, 'row': 1, 'stars': 1, 'at': ['two', 1.1]}, {'side': 0, 'row': 1, 'stars': 3, 'at': ['three', 0]}, {'side': 1, 'row': 0, 'stars': 2, 'at': ['three', 1.0]}, {'side': 0, 'row': 2, 'stars': 3, 'at': ['dest', -.3]}, {'side': 1, 'row': 3, 'stars': 2, 'at': ['dest', .8]},
                {'side': 0, 'row': 3, 'stars': 3, 'at': ['most', -.6]}, {'side': 0, 'row': 4, 'stars': 3, 'at': ['most', .2]}, {'side': 1, 'row': 4, 'stars': 1, 'at': ['loot', 0]}], foot='Every attack can be watched by the whole clan', footAt=['watch', -.8])]),
 B('rough', ['p4_07'], post=.5, flat=True, cues={'r': 'rough', 'w': 'long waits'},
   els=[Z('cc_clouds', at=0, text='Searching for opponents', dots=True, close=.05, top='Launch day', sub='Players complained of long waits and glitches', subAt=['w', -.6])]),
 B('team', ['p4_08'], post=.6, flat=True, cues={'solo': 'solo habit', 'team': 'team sport', 'n': 'forty-nine'},
   els=[VIL(8, at=-2, wat=-2), Z('cc_chat', at=0, clan='Your clan', info='War day', msgs=[{'kind': 'join', 'text': 'War day: every member has two attacks', 'at': ['team', -.3]}], big={'text': '49', 's': 240, 'top': 'Other people counting on your attack', 'at': ['n', -.3]})]),
 B('ad', ['p4_09', 'p4_10'], gaps=[.6], post=.6, flat=True, cues={'ad': 'the advert', 'sb': 'Super Bowl', 'six': 'Sixty seconds', 'n': '9 million'},
   els=[P('stadium', 0, b=.5), Z('cc_frame', at=L('p4_10', -.3), kind='tv', src='ls2019', chip='Super Bowl XLIX · February 2015', timer={'from': 60, 'to': 55, 'dur': 5, 'at': ['six', 0]}, label='60 seconds', labAt=['six', -.1], sub='About $9M', subAt=['n', -.2]),
        Z('cc_clouds', at=0, text='Then came the advert', close=.05, open=L('p4_10', -.5))]),
 B('neeson', ['p4_11'], post=.5, flat=True, cues={'ln': 'Liam Neeson', 'tak': 'Taken', 'rev': 'revenge'},
   els=[P('p_neeson', 0, what='Liam Neeson, 2008', label='Liam Neeson', sub='A parody of his film Taken:\nrevenge on the player who raided his village', subAt=['tak', -.6], pos='50% 25%')]),
 B('yt', ['p4_12', 'p4_12b'], gaps=[.4], post=.5, flat=True, cues={'mv': 'most viewed', 'vote': 'vote', 'sec': 'came second'}, bg=BG('ls2019', b=.35),
   els=[Z('cc_result', at=0, veil=.4, title='Most viewed', sub='Super Bowl adverts on YouTube, 2015', stars=[['mv', -.1], ['mv', .15], ['mv', .4]], rows=[{'label': "Viewers' vote for favourite", 'k': 'blue', 'text': '2nd place', 'at': ['sec', -.4], 'lw': 640}])]),
 B('top', ['p4_13'], post=.5, flat=True, cues={'y': 'In 2015', 'tg': 'top grossing', 'n': '1.5 million'},
   els=[P('s4b', 0, out=['tg', -.6]), P('gplaybooth', ['tg', -.6], label='Top grossing', sub='App Store and Google Play, 2015', labAt=['tg', -.3], out=['n', -.7]), P('phones5', ['n', -.7], b=.7),
        Z('cc_hud', at=['n', -.5], hud={'battle': False, 'shop': False}, big={'at': ['n', -.4], 'text': '$1.5M', 's': 220, 'y': 330, 'sub': 'a day, about', 'ss': 60})]),
 B('rev15', ['p4_14', 'p4_15'], gaps=[.4], post=.5, flat=True, cues={'n': '2.3 billion', 'p': '73 percent'},
   els=[GRASS, Z('cc_bars', at=0, veil=.25, title='2015', rows=[{'k': 'gold', 'sp': 's_gold_storage', 'label': "Supercell's revenue", 'to': 2.3, 'dec': 1, 'pre': '$', 'unit': 'B', 'at': ['n', -.3], 'show': .3, 'dur': 1.4}, {'k': 'blue', 'sp': 's_th10', 'label': "SoftBank's stake, from June", 'to': 73, 'unit': '%', 'frac': .73, 'at': ['p', -.3]}])]),
 B('rule', ['p4_16'], post=1.0, flat=True, cues={'up': 'going up', 'then': 'And then', 'rule': 'one rule'},
   els=[VIL(10, at=-2, wat=-2, title='Everything was going up', sub='Then the game changed one rule', subAt=['then', 0], shield={'at': ['rule', -.4], 'i': 0, 'j': 0, 'rx': 520, 'ry': 330})]),
]
OUTTH = dict(sp=TH(10), i=0, j=0, w=210, at=-2)
def VTH(th_extra, **kw):
    it = [dict(sp='s_gold_storage', i=-2, j=1, w=120, at=-2, **kw.pop('gs', {})), dict(sp='s_elixir_storage', i=1, j=-2, w=125, at=-2, **kw.pop('es', {})), dict(sp='s_gold_mine', i=-3, j=-2, w=105, at=-2), dict(sp='s_cannon', i=2, j=2, w=100, at=-2), dict(sp='s_archer', i=-1, j=3, w=78, at=-2), dict(sp='s_clan_castle', i=1, j=0, w=110, at=-2)]
    return dict(k='cc_village', at=0, items=it + [th_extra], walls={'r': 4, 'at': -3}, **kw)
_PART = 5
P5 = [
 CH(5, 'The Shield', 'Why did one rule make players furious?', photo='ls_dark'),
 B('shield', ['p5_01', 'p5_02'], pre=.4, gaps=[.4], post=.5, flat=True, enter='fade', cues={'sh': 'the shield', 'att': 'attacked', 'get': 'you get a shield', 'hours': 'For hours'},
   els=[VIL(9, at=-2, wat=-2, title='The shield', titleAt=['sh', -.3], sub='For hours, nobody else can attack you', subAt=['hours', -.2], shield={'at': ['get', .2], 'i': 0, 'j': 0, 'rx': 540, 'ry': 340}, hud={'battle': False, 'shop': False, 'shield': {'at': ['get', .2], 'text': 'Shield active'}})]),
 B('trick', ['p5_03', 'p5_04'], gaps=[.4], post=.5, flat=True, cues={'tr': 'a trick', 'out': 'outside the walls', 'left': 'on purpose'},
   els=[VTH(dict(sp=TH(9), i=-1, j=-1, w=190, at=-2, to=[6, -2], moveAt=['out', -.6], moveDur=1.1, label='Town Hall', sub='Left outside, on purpose', labAt=['left', -.6]), title='The trick', titleAt=['tr', -.2])]),
 B('trick2', ['p5_05'], post=.6, flat=True, cues={'des': 'destroy it', 'tro': 'easy trophies', 'free': 'free shield', 'kept': 'kept all'},
   els=[VTH(dict(sp=TH(9), i=6, j=-2, w=190, at=-2, dimAt=['des', .2], gain={'at': ['tro', -.1], 'text': '+ Trophies for the attacker', 'c': '#8fd0ff'}), shield={'at': ['free', -.1], 'i': 0, 'j': 0, 'rx': 400, 'ry': 260}, hud={'battle': False, 'shop': False, 'shield': {'at': ['free', -.1], 'text': 'Free shield'}},
            gs={'glow': ['kept', 0], 'label': 'Gold: kept', 'labAt': ['kept', 0]}, es={'glow': ['kept', .2], 'label': 'Elixir: kept', 'labAt': ['kept', .2]})]),
 B('th11', ['p5_06', 'p5_07'], gaps=[.4], post=.5, flat=True, cues={'d': '10th of December', 'th': 'Town Hall 11', 'big': 'biggest', 'lvl': 'new level', 'hero': 'new hero', 'map': 'larger map'},
   els=[Z('cc_th', at=0, title='10 December 2015', sub='Described as the biggest update the game had ever had', subAt=['big', -.6], items=[{'sp': TH(n), 'label': f'Town Hall {n}', **({'sub': 'New'} if n == 11 else {})} for n in range(8, 12)], f0=1, cam=[{'at': ['th', -.5], 'i': 3}], travel=1.2, out=L('p5_07', -.1)),
        VIL(11, eat=L('p5_07', -.3), at=-2, wat=-2, dim=.3), Z('cc_popup', at=L('p5_07', -.1), title="What's new", left=True, w=1000, h=560, gap=30, lines=[{'text': 'A new level: Town Hall 11', 'at': ['lvl', -.3], 's': 50}, {'text': 'A new hero', 'at': ['hero', -.3], 's': 50}, {'text': 'A larger map', 'at': ['map', -.3], 's': 50}])]),
 B('ended', ['p5_08', 'p5_09'], gaps=[.4], post=.5, flat=True, cues={'end': 'ended the trick', 'no': 'no longer', 'farm': 'farmed in peace', 'raid': 'being raided'},
   els=[VTH(dict(sp=TH(9), i=6, j=-2, w=190, at=-2, dimAt=['no', -.3], label='Town Hall destroyed', labAt=['no', -.3]), title='After the update', shield={'at': -1, 'breakAt': ['no', .2], 'i': 0, 'j': 0, 'rx': 400, 'ry': 260}, hud={'battle': False, 'shop': False, 'shield': {'at': ['no', .3], 'text': 'No shield', 'c': '#ff9a88'}},
            gs={'gain': {'at': ['raid', -.2], 'text': 'Raided', 'c': '#ff9a88'}, 'dimAt': ['raid', -.2]}, es={'gain': {'at': ['raid', .1], 'text': 'Raided', 'c': '#ff9a88'}, 'dimAt': ['raid', .1]})]),
 B('furious', ['p5_10'], post=.6, flat=True, cues={'fur': 'furious', 'fin': 'Finnish media', 'most': 'most controversial'}, bg=BG('ls_dark', b=.4),
   els=[Z('cc_result', at=0, bad=True, veil=.45, title='Town Hall 11 update', ts=70, sub='The reaction was furious', subAt=['fur', -.3], stars=[], rows=[{'label': 'Finnish media', 'k': 'red', 'text': 'Most controversial update ever', 'w': 760, 'lw': 300, 'at': ['most', -.6]}])]),
 B('patch', ['p5_11', 'p5_12'], gaps=[.4], post=.6, flat=True, cues={'d': '17th of December', 'patch': 'patched', 'prot': 'more protection', 'rule': 'rule itself stayed', 'in': 'inside the walls'},
   els=[VIL(11, at=-2, wat=-2, dim=.3), Z('cc_popup', at=0, title='Update', left=True, w=1240, h=600, gap=34, lines=[{'text': '17 December 2015', 's': 42, 'c': '#9a8358', 'at': ['d', -.2]}, {'text': 'More protection for players', 'badge': 'Patched', 'bc': GREEN, 'at': ['prot', -.4], 's': 50}, {'text': 'Town Hall outside the walls: free shield', 's': 44, 'at': ['rule', -.5], 'strike': ['rule', .3], 'badge': 'Still gone', 'badgeAt': ['in', -.3]}])]),
 B('royale', ['p5_13', 'p5_13b'], gaps=[.4], post=.5, flat=True, cues={'mar': 'March 2016', 'cr': 'Clash Royale', 'three': 'three-minute', 'd': '2nd of March'}, bg=BG('ls9', b=.4),
   els=[Z('cc_result', at=0, veil=.4, title='Clash Royale', sub='A second game in the same world', subAt=['cr', .2], stars=[['cr', -.1], ['cr', .1], ['cr', .3]], rows=[{'label': 'Card battles', 'k': 'blue', 'text': '3 minutes', 'at': ['three', -.3]}, {'label': 'Worldwide launch', 'k': 'gold', 'text': '2 March 2016', 'at': ['d', -.3]}])]),
 B('sold', ['p5_14', 'p5_15', 'p5_16', 'p5_16b'], gaps=[.4, .4, .4], post=.5, flat=True, cues={'june': 'that June', 'ten': 'Tencent', 'p': '84.3 percent', 'n': '8.6 billion', 'v': '10.2 billion', 'sb': 'SoftBank', 'sold': 'sold everything'},
   els=[P('tencent', 0, label='June 2016', sub='Tencent, Shenzhen', labAt=['june', -.2], subAt=['ten', -.2], b=.8, pos='50% 40%'),
        Z('cc_shop', at=['p', -.6], title='June 2016', x=260, w=700, h=820, veil=.45, items=[{'name': 'Share of Supercell', 'big': '84.3%', 'bs': 104, 'qty': 'Up to · Tencent and partners', 'qs': 28, 'price': '$8.6B', 'at': ['p', -.3], 'pressAt': ['n', 1.0], 'sold': 'Agreed'}], foot='Whole company: $10.2B', footAt=['v', -.6]),
        Z('cc_chat', at=L('p5_16b', -.2), side='right', w=700, clan='Supercell', info='June 2016', msgs=[{'kind': 'join', 'text': 'Tencent joined the clan', 'at': L('p5_16b', 0)}, {'kind': 'join', 'c': '#c0392b', 'text': 'SoftBank left the clan', 'at': ['sold', -.3]}])]),
 B('room6', ['p5_17'], post=.9, flat=True, cues={'six': 'Six years', 'room': 'one room'}, els=[P('niitty', 0, label='Six years earlier', sub='One room and a coffee maker', subAt=['room', -.3], zoom=[1.12, 1.04])]),
]
_PART = 6
P6 = [
 CH(6, 'The Second Village', 'How do you keep a game alive after five years?', photo='ls2017'),
 B('old', ['p6_01'], pre=.4, post=.5, flat=True, enter='fade', cues={'y': 'By 2017', 'five': 'five years old', 'old': 'that is old'},
   els=[Z('cc_timer', at=0, sp='s_th11', w=340, title='2017', sub='For a mobile game, that is old', subAt=['old', -.5], name='Clash of Clans', steps=[{'at': ['five', -.2], 'text': '5 years old', 'frac': .8}])]),
 B('boat', ['p6_02', 'p6_03'], gaps=[.4], post=.5, flat=True, cues={'d': '22nd of May', 'boat': 'broken boat', 'rep': 'Repair it', 'bb': 'The Builder Base'},
   els=[P('ls2017', 0, label='22 May 2017', sub='A broken boat on the shore of the village', labAt=['d', -.2], subAt=['boat', -.4], out=['bb', -.5]), P('ls_bb2', ['bb', -.5], label='The Builder Base', sub='A second village, across the sea', labAt=['bb', -.2])]),
 B('bb', ['p6_04'], post=.5, flat=True, cues={'g': 'game inside', 'b': 'own buildings', 't': 'own troops', 'live': 'live battles'},
   els=[dict(k='cc_village', at=0, night=True, title='A game inside the game', titleAt=['g', -.2], sub='Live battles between two players', subAt=['live', -.3], walls={'r': 4, 'at': ['b', 0], 'per': .012}, items=[{'sp': 's_bh', 'i': 0, 'j': 0, 'w': 250, 'at': 0, 'label': 'Builder Hall'}, {'sp': 's_cannon', 'i': 3, 'j': 0, 'w': 100, 'at': ['b', -.2]}, {'sp': 's_archer', 'i': 0, 'j': 3, 'w': 80, 'at': ['b', 0]}, {'sp': 's_gold_mine', 'i': -3, 'j': 0, 'w': 100, 'at': ['b', .2]},
          {'sp': 's_camp', 'i': -4, 'j': -4, 'w': 170, 'at': ['t', -.2], 'label': 'Its own troops'}])]),
 B('games', ['p6_05', 'p6_05b', 'p6_06'], gaps=[.4, .4], post=.5, flat=True, cues={'dec': 'December 2017', 'cg': 'Clan Games', 'mi': 'Magic Items', 'bk': 'books and potions', 'only': 'only programmer'},
   els=[dict(k='cc_village', at=0, cx=640, cy=560, sc=1.15, title='December 2017', items=[{'sp': TH(11), 'i': 2, 'j': -7, 'w': 200, 'at': -2}, {'sp': 's_clan_games', 'i': -3, 'j': -1, 'w': 430, 'at': .3, 'labAt': ['cg', -.2], 'label': 'Clan Games', 'sub': 'A whole clan works through tasks together', 'ls': 40}, {'sp': 's_magic', 'i': 4, 'j': 1, 'w': 150, 'at': ['mi', -.2], 'label': 'Magic Items', 'sub': 'Finish a timer at once', 'ls': 36}], dim=0),
        Z('cc_chat', at=L('p6_06', -.2), side='right', w=640, clan='Clan Games', info='December 2017', msgs=[{'kind': 'join', 'text': 'One of its developers, later', 'at': L('p6_06', 0)}, {'name': 'Developer', 'role': 'Clash of Clans team', 'text': '"Pretty much the only programmer"', 's': 40, 'at': ['only', -.9]}])]),
 B('cwl', ['p6_07', 'p6_08'], gaps=[.4], post=.5, flat=True, cues={'oct': 'October 2018', 'cwl': 'Clan War Leagues', 'm': 'monthly', 'n': '500 million'},
   els=[Z('cc_war', at=0, a={'name': 'Your clan', 'base': 12}, b={'name': 'Clan 2 of 8', 'base': 11}, n=5, phases=[{'at': ['cwl', -.3], 'text': 'Clan War Leagues', 'timer': 'October 2018'}, {'at': ['m', -.2], 'text': 'A monthly season of wars', 'c': '#ffe45c'}], hits=[{'side': 0, 'row': 0, 'stars': 3, 'at': ['cwl', .4]}, {'side': 1, 'row': 1, 'stars': 2, 'at': ['m', 0]}, {'side': 0, 'row': 2, 'stars': 2, 'at': ['m', .6]}]),
        Z('cc_bars', at=L('p6_08', -.2), veil=.72, rows=[{'k': 'gem', 'sp': 's_th12', 'label': 'Downloads on Google Play alone', 'to': 500, 'unit': 'M+', 'at': ['n', -.4], 'dur': 1.4}])]),
 B('pass1', ['p6_09', 'p6_10'], gaps=[.4], post=.5, flat=True, cues={'apr': 'April 2019', 'gp': 'Gold Pass', 'tick': 'monthly ticket', 'pr': '4 dollars 99', 'track': 'long track'}, bg=BG('ls_th15', b=.3),
   els=[Z('cc_pass', at=L('p6_10', -.3), veil=.35, title='Gold Pass', sub='April 2019 · a monthly ticket', subAt=['tick', -.3], price='$4.99', priceAt=['pr', -.3], pressAt=['pr', .9], n=6, items=[{'sp': 's_magic', 'label': '', 's': 10, 'sub': 'Magic Items', 'node': 1, 'at': ['track', -.2]}, {'sp': 's_gold', 'sw': 180, 'label': '', 's': 10, 'sub': 'Resources', 'node': 3, 'at': ['track', .5]}, {'sp': 's_gems3', 'sw': 170, 'label': '', 's': 10, 'sub': 'Gems', 'node': 5, 'at': ['track', 1.2]}]),
        Z('cc_popup', at=0, close=L('p6_10', -.3), veil=.3, title='April 2019', w=1000, h=420, lines=[{'text': 'Supercell changes how the game makes money', 's': 44}])]),
 B('pass2', ['p6_11', 'p6_12'], gaps=[.4], post=.5, flat=True, cues={'small': 'small number', 'large': 'large number', 'little': 'a little'}, bg=BG('ls_th15', b=.3),
   els=[Z('cc_shop', at=0, veil=.35, title='Who pays', w=1150, h=760, items=[{'name': 'Before', 'sp': 's_gems6', 'qty': 'A small number of people\nbuying gems', 'qs': 30, 'price': 'A lot each', 'ps': 38, 'c': 'blue', 'at': ['small', -.4]}, {'name': 'With the Gold Pass', 'ns': 32, 'sp': 's_goldpass', 'sw': 200, 'qty': 'A large number of people,\nevery month', 'qs': 30, 'price': 'A little each', 'ps': 38, 'hot': True, 'at': ['large', -.4]}])]),
 B('pass3', ['p6_12b', 'p6_12c'], gaps=[.4], post=.5, flat=True, cues={'w': 'first week', 'a': '27 million', 'st': 'Sensor Tower', 'b': '71 million'}, bg=BG('ls_th15', b=.3),
   els=[Z('cc_pass', at=0, veil=.35, title='Gold Pass', sub='April 2019', n=5, items=[{'label': '$27M', 'sub': 'First week,\nby one estimate', 'node': 1, 'at': ['a', -.2]}, {'label': '$71M+', 'sub': 'April 2019 as a whole,\nSensor Tower estimate', 'node': 4, 'at': ['b', -.2]}])]),
 B('worlds', ['p6_13', 'p6_14'], gaps=[.4], post=.5, flat=True, cues={'first': 'first World Championship', 'ham': 'Hamburg', 'n': '1 million'},
   els=[P('arena', 0, label='Hamburg, October 2019', sub='The first Clash of Clans World Championship', labAt=['ham', -.3], b=.85), Z('cc_bars', at=['n', -1.2], veil=.5, dy=-60, rows=[{'k': 'gold', 'sp': 's_cup', 'sw': 110, 'label': 'Prize pool', 'to': 1, 'pre': '$', 'unit': 'M', 'at': ['n', -.3]}])]),
 B('nova', ['p6_14b', 'p6_15'], gaps=[.4], post=.9, flat=True, cues={'nova': 'Nova Esports', 'won': 'won', 'n': '250,000', 'es': 'an esport'}, bg=BG('ls_war', b=.4),
   els=[Z('cc_result', at=0, veil=.4, title='Nova Esports', sub='World champions, 2019', stars=[['won', -.1], ['won', .12], ['won', .34]], rows=[{'label': 'Winners take home', 'k': 'gold', 'to': 250000, 'pre': '$', 'at': ['n', -.4]}])]),
]
_PART = 7
P7 = [
 CH(7, 'The Spinoffs', 'Why does Supercell keep killing its own games?', photo='ls_cc'),
 B('three', ['p7_01', 'p7_02'], pre=.4, gaps=[.4], post=.5, flat=True, enter='fade', cues={'apr': 'April 2021', 'three': 'three new games', 'q': 'Clash Quest', 'm': 'Clash Mini', 'h': 'Clash Heroes'}, bg=BG('ls_2021apr', b=.4),
   els=[Z('cc_shop', at=0, veil=.35, title='April 2021', h=700, items=[{'name': 'Clash Quest', 'big': '1', 'price': 'New', 'at': ['q', -.2]}, {'name': 'Clash Mini', 'big': '2', 'price': 'New', 'at': ['m', -.2]}, {'name': 'Clash Heroes', 'big': '3', 'price': 'New', 'at': ['h', -.2]}], foot='Three new Clash games, announced at once', footAt=['three', -.3])]),
 B('champ2', ['p7_03'], post=.6, flat=True, els=[P('champagne', 0, label='Remember the champagne', labAt=.1, zoom=[1.1, 1.18])]),
 B('cancel', ['p7_04', 'p7_05', 'p7_06', 'p7_07'], gaps=[.35, .35, .45], post=.6, flat=True, cues={'none': 'None of the three', 'c1': ('p7_04', 'cancelled'), 'd1': ('p7_04', 'August'), 'c2': ('p7_05', 'cancelled'), 'd2': ('p7_05', 'March'), 'c3': ('p7_06', 'cancelled'), 'd3': ('p7_06', 'June')}, bg=BG('ls_2021apr', b=.3),
   els=[Z('cc_popup', at=0, veil=.35, title='Clash games', left=True, w=1240, h=640, gap=30, lines=[{'text': 'Clash Quest', 's': 58, 'at': .1, 'strike': ['c1', 0], 'badge': 'August 2022', 'badgeAt': ['d1', -.1]}, {'text': 'Clash Mini', 's': 58, 'at': .2, 'strike': ['c2', 0], 'badge': 'March 2024', 'badgeAt': ['d2', -.1]},
          {'text': 'Clash Heroes', 's': 58, 'at': .3, 'strike': ['c3', 0], 'badge': 'June 2024', 'badgeAt': ['d3', -.1]}, {'text': 'None reached a full worldwide launch', 's': 40, 'c': '#9a8358', 'at': ['none', -.2]}])]),
 B('dozen', ['p7_08', 'p7_08b'], gaps=[.4], post=.5, flat=True, cues={'good': 'good', 'great': 'not great', 'doz': 'more than a dozen', 'rw': 'Rush Wars', 'ev': 'Everdale'}, bg=BG('champagne', b=.3),
   els=[Z('cc_result', at=0, bad=True, veil=.45, title='Cancelled', sub='Good, but not great: more than a dozen times', subAt=['doz', -.5], stars=[['good', 0]], rows=[{'label': 'Rush Wars, 2019', 'k': 'red', 'text': 'About 3 months', 'at': ['rw', -.2]}, {'label': 'Everdale', 'k': 'red', 'text': 'Ended October 2022', 'at': ['ev', -.2]}])]),
 B('bigger', ['p7_09'], post=.5, flat=True, cues={'orig': 'The original', 'big': 'getting bigger'},
   els=[Z('cc_th', at=0, title='The original was treated differently', sub='It kept getting bigger', subAt=['big', -.4], items=[{'sp': TH(n), 'label': f'Town Hall {n}'} for n in range(10, 15)], f0=0, cam=[{'at': ['orig', .3], 'i': 4}], travel=2.4)]),
 B('capital', ['p7_10', 'p7_10b'], gaps=[.4], post=.5, flat=True, cues={'may': 'May 2022', 'cc': 'Clan Capital', 'base': 'shared base', 'big': 'biggest feature'},
   els=[P('ls_cc', 0, label='Clan Capital', sub='May 2022 · a huge shared base, built by a whole clan', labAt=['cc', -.3], subAt=['base', -.5]),
        Z('cc_hud', at=L('p7_10b', -.2), hud={'battle': False, 'shop': False}, big={'at': L('p7_10b', 0), 'top': 'Supercell called it', 'text': 'The biggest feature\nthe game had ever received', 's': 84, 'c': '#fff', 'y': 250})]),
 B('free', ['p7_11'], post=.5, flat=True, cues={'july': 'That July', 'free': 'became free', 'el': 'only for building'},
   els=[VIL(14, at=-2, wat=-2, dim=.3), Z('cc_popup', at=0, title='July 2022', left=True, w=1160, h=540, gap=36, lines=[{'sp': 's_elixir', 'text': 'Training troops', 'badge': 'Free', 'bc': GREEN, 'at': ['free', -.5], 'badgeAt': ['free', -.1], 's': 54}, {'sp': 's_elixir_storage', 'sw': 80, 'text': 'Elixir: now only for building', 'at': ['el', -.6], 's': 46}])]),
 B('ten', ['p7_12', 'p7_12b'], gaps=[.4], post=.5, flat=True, cues={'aug': 'August 2022', 'ten': 'turned ten', 'retro': 'retrospective', 'hist': 'far longer history'},
   els=[P('ls10', 0, label='August 2022', sub='Clash of Clans turns ten', labAt=['aug', -.2], subAt=['ten', -.3], pos='50% 50%'),
        Z('cc_hud', at=L('p7_12b', .3), hud={'battle': False, 'shop': False}, big={'at': ['retro', -.8], 'top': 'A playful retrospective', 'text': 'A far longer history,\ninvented for the game', 's': 80, 'c': '#fff', 'y': 180, 'ts': 40})]),
 B('phone', ['p7_13'], post=.5, flat=True, cues={'ten': 'In ten years', 'nov': 'novelty', 'every': 'almost everybody', 'whole': 'whole time'},
   els=[Z('cc_th', at=0, title='2012 to 2022', sub='On the phone nearly the whole time', subAt=['whole', -1.2], items=[{'sp': TH(n), 'label': f'Town Hall {n}', **({'sub': '2012'} if n == 8 else {'sub': '2022'} if n == 15 else {})} for n in range(8, 16)], f0=0, cam=[{'at': ['nov', -.3], 'i': 7}], travel=4.2)]),
 B('th1516', ['p7_14', 'p7_15', 'p7_15b'], gaps=[.4, .4], post=.5, flat=True, cues={'a': 'Town Hall 15', 'oct': 'that October', 'b': 'Town Hall 16', 'he': 'Hero Equipment', 'gear': 'gear to collect', 'may': 'That May', 'bbase': 'Builder Base'},
   els=[P('ls_th15', 0, label='Town Hall 15', sub='October 2022', labAt=['a', -.2], out=['b', -.4]), P('ls_th16', ['b', -.4], label='Town Hall 16', sub='December 2023', labAt=['b', -.2], out=L('p7_15b', -.3)),
        Z('cc_popup', at=L('p7_15', -.1), close=L('p7_15b', -.4), veil=.4, title="What's new", left=True, w=1000, h=480, gap=30, lines=[{'text': 'Hero Equipment', 'badge': 'New', 'bc': GREEN, 'at': ['he', -.3], 's': 60}, {'text': 'Gear to collect and upgrade', 's': 44, 'at': ['gear', -.4]}]),
        P('ls_bb2', L('p7_15b', -.3), label='Builder Base 2.0', sub='May 2023 · rebuilt, with a new way of attacking', labAt=['bbase', -.3], pos='50% 40%')]),
 B('pc', ['p7_16'], post=.9, flat=True, cues={'oct': 'October 2023', 'left': 'left the phone', 'win': 'Windows'}, bg=BG('hq2', b=.25),
   els=[Z('cc_frame', at=0, kind='tv', w=1240, src='sc_frost', pos='40% 60%', chip='October 2023', chipAt=['oct', -.2], label='Windows computers', sub='The game leaves the phone', labAt=['win', -.4], subAt=['left', -.2])]),
]
_PART = 8
P8 = [
 CH(8, 'No More Waiting', 'What happens when you take away the wait?', photo='ls_hjam', pos='50% 30%'),
 B('haaland', ['p8_01', 'p8_02'], pre=.4, gaps=[.4], post=.5, flat=True, enter='fade', cues={'may': 'May 2024', 'walk': 'walked into', 'eh': 'Erling', 'mc': 'Manchester City'}, bg=BG('etihad', b=.28),
   els=[P('etihad', 0, label='May 2024', sub='A footballer walks into the village', labAt=['may', -.1], subAt=['walk', -.5], out=['eh', -.3]),
        Z('zwho', name='Erling Haaland', role='Manchester City striker,\nand a Clash player himself', at=['eh', -.3], photo='p_haaland', pos='50% 30%', pw=560, ph=700, tw=820, note='Jacek Stanislawek · CC BY-SA 4.0')]),
 B('real', ['p8_03', 'p8_03b'], gaps=[.4], post=.5, flat=True, cues={'first': 'first time', 'bk': 'Barbarian King'},
   els=[P('ls_haaland', 0, zoom=[1.0, 1.08], label='The first real person inside Clash of Clans', ls=52, sub='In place of the Barbarian King, for a month', labAt=['first', -.3], subAt=['bk', -.6], pos='50% 35%')]),
 B('th17', ['p8_04'], post=.5, flat=True, cues={'th': 'Town Hall 17'}, els=[P('ls_th17', 0, label='Town Hall 17', sub='November 2024', labAt=['th', -.3])]),
 B('remove', ['p8_05'], post=.5, flat=True, cues={'mar': 'March 2025', 'rem': 'removed'}, els=[P('ls_hjam', 0, label='March 2025', sub='Supercell removes the thing the game had been built on', labAt=['mar', -.2], subAt=['rem', -.4], pos='50% 30%')]),
 B('wait', ['p8_06', 'p8_07'], gaps=[.4], post=.5, flat=True, cues={'since': 'Since 2012', 'tr': 'training an army', 'att': 'You attacked', 'wait': 'you waited', 'th': 'thirteen years'},
   els=[Z('cc_timer', at=0, sp='s_barracks', w=280, title='Training an army', titleAt=['tr', -.4], name='Training', steps=[{'at': ['tr', 0], 'text': 'Waiting...', 'frac': .3}], notes=[{'text': 'Since 2012', 'at': ['since', -.1], 'x': 170, 'y': 470}, {'text': '13 years', 'at': ['th', -.3], 'x': 170, 'y': 580, 'c': '#ffe45c', 's': 80}], hud={'battle': False, 'shop': False})]),
 B('gone', ['p8_08', 'p8_08b'], gaps=[.4], post=.5, flat=True, cues={'gone': 'were gone', 'heal': 'heroes to heal', 'ca': 'Clash Anytime', 'over': 'wait was over'},
   els=[Z('cc_timer', at=0, sp='s_barracks', w=280, title='March 2025', sub='The update is called Clash Anytime', subAt=['ca', -.4], name='Training', steps=[{'at': 0, 'text': 'Waiting...', 'frac': .3}], strike=['gone', -.2], notes=[{'text': 'Training times: gone', 'at': ['gone', 0], 'x': 150, 'y': 430, 's': 50}, {'text': 'Hero healing: gone', 'at': ['heal', -.2], 'x': 150, 'y': 520, 's': 50}, {'text': '"The wait is over"', 'at': ['over', -.5], 'x': 150, 'y': 640, 's': 54, 'c': '#ffe45c'}], hud={'battle': False, 'shop': False})]),
 B('again', ['p8_09', 'p8_10'], gaps=[.4], post=.5, flat=True, cues={'att': 'now attack', 'again': 'attack again', 'tim': 'timers on buildings', 'old': 'oldest wait'},
   els=[Z('cc_timer', at=L('p8_10', -.3), sp='s_th17', w=340, title='Building timers stay', titleAt=['tim', -.3], sub='But the oldest wait in the game is over', subAt=['old', -.5], name='Upgrading', steps=[{'at': L('p8_10', 0), 'text': 'Days', 'frac': .2}]),
        dict(VIL(17, at=-2, wat=-2, dim=.3), out=L('p8_10', -.3)), Z('cc_result', at=.05, title='Victory', veil=.3, stars=[['att', 0], ['att', .2], ['att', .4]], btn='Attack again', btnAt=['again', -.5], pressAt=['again', .1], bw=420, out=L('p8_10', -.3))]),
 B('rama', ['p8_10b', 'p8_11'], gaps=[.4], post=.5, flat=True, cues={'car': 'Clash-A-Rama', 'yt': 'YouTube', 'd': '20th of May', 'nf': 'Netflix'},
   els=[P('rama', 0, label='Clash-A-Rama', sub='A web series on YouTube, from 2016', labAt=['car', -.3], subAt=['yt', -.5], out=L('p8_11', -.2)), P('netflix', L('p8_11', -.2), label='Netflix', sub='20 May 2025: an animated Clash series is announced', labAt=['nf', -.3], subAt=['nf', .3])]),
 B('th18', ['p8_12'], post=.5, flat=True, cues={'th': 'Town Hall 18'}, els=[P('sc_th18', 0, label='Town Hall 18', sub='November 2025', labAt=['th', -.3])]),
 B('fall', ['p8_13'], post=.5, flat=True, cues={'old': 'old game', 'new': 'newer ones'},
   els=[dict(k='cc_village', at=0, title='Around the old game', sub='The newer ones kept falling', subAt=['new', -.3], items=[{'sp': TH(18), 'i': 0, 'j': 0, 'w': 250, 'at': -2, 'label': 'Clash of Clans', 'glow': ['old', 0]}, {'sp': 's_th3', 'i': -6, 'j': 0, 'w': 150, 'at': -2, 'dimAt': ['new', 0]}, {'sp': 's_th4', 'i': 0, 'j': -6, 'w': 150, 'at': -2, 'dimAt': ['new', .2]}, {'sp': 's_th2', 'i': 6, 'j': 0, 'w': 150, 'at': -2, 'dimAt': ['new', .4]}, {'sp': 's_th5', 'i': 0, 'j': 6, 'w': 150, 'at': -2, 'dimAt': ['new', .6]}])]),
 B('squad', ['p8_14', 'p8_15', 'p8_16'], gaps=[.4, .4], post=.9, flat=True, cues={'sq': 'Squad Busters', 'may': 'May 2024', 'd': '30th of October', 'shut': 'shut down', 'n': 'seventeen months', 'f': 'fourteenth year'}, bg=BG('ls14', b=.35),
   els=[Z('cc_result', at=0, veil=.4, title='Squad Busters', sub='Worldwide launch: May 2024', subAt=['may', -.3], stars=[['may', 0]], out=L('p8_15', -.2)),
        Z('cc_result', at=L('p8_15', -.15), bad=True, veil=.45, title='Squad Busters', sub='Shutdown announced: 30 October 2025', subAt=['d', -.2], stars=[], rows=[{'label': 'It lasted', 'k': 'red', 'text': '17 months', 'at': ['n', -.3]}, {'label': 'Clash of Clans', 'k': 'gold', 'text': 'Year 14', 'at': ['f', -.3]}])]),
]
ALLTH = [{'sp': TH(n), 'label': f'Town Hall {n}', **({'sub': 'At launch, 2012'} if n == 8 else {'sub': '2026'} if n == 19 else {})} for n in range(1, 20)]
_PART = 9
P9 = [
 CH(9, 'Town Hall 19', 'How long can one village last?', photo='ls14'),
 B('results', ['p9_01', 'p9_02'], pre=.4, gaps=[.4], post=.5, flat=True, enter='fade', cues={'feb': 'February 2026', 'n': '2.65 billion', 'down': 'down 4', 'up': 'Profit was up'},
   els=[P('hq', 0, label='February 2026', sub="Supercell publishes its results for 2025", labAt=['feb', -.2], b=.85),
        Z('cc_bars', at=L('p9_02', -.3), veil=.55, rows=[{'k': 'gold', 'sp': 's_gold_storage', 'label': 'Revenue, 2025', 'to': 2.65, 'dec': 2, 'pre': '€', 'unit': 'B', 'at': ['n', -.3], 'sub': 'Down 4%', 'subAt': ['down', -.2]}, {'k': 'elixir', 'sp': 's_elixir_storage', 'label': 'Profit', 'text': 'Up', 'frac': .36, 'at': ['up', -.2]}])]),
 B('players', ['p9_03'], post=.5, flat=True, cues={'n': '290 million', 'st': '890 staff'},
   els=[Z('cc_hud', at=0, bg='ls14', b=.45, credit='Clash of Clans · Supercell', hud={'name': 'Supercell', 'lvl': 16, 'battle': False, 'shop': False, 'bars': [{'k': 'blue', 'label': 'Staff', 'to': 890, 'at': ['st', -.3], 'show': ['st', -.6], 'frac': .5}]},
          big={'at': ['n', -.5], 'runAt': ['n', -.3], 'to': 290, 'unit': 'M', 's': 230, 'y': 330, 'top': 'People a month playing its games', 'sub': 'About'})]),
 B('gradual', ['p9_04', 'p9_04b'], gaps=[.4], post=.5, flat=True, cues={'grad': 'gradually', 'diz': 'dizzying', 'dbl': 'doubled', 'again': 'double it again'},
   els=[P('p_paananen', 0, what='Ilkka Paananen, 2021', label='Ilkka Paananen', sub='Clash of Clans now moves gradually,\nwithout the dizzying ups and downs of the newer games', subAt=['grad', -.8], pos='50% 25%'),
        Z('cc_bars', at=L('p9_04b', -.2), veil=.6, title='Spending on new games', rows=[{'k': 'gem', 'label': '2025', 'text': 'Doubled', 'frac': .5, 'at': ['dbl', -.3]}, {'k': 'gem', 'label': '2026, planned', 'text': 'Doubled again', 'frac': 1, 'at': ['again', -.3]}])]),
 B('stay', ['p9_05'], post=.5, flat=True, cues={'fast': 'fastest growing', 'away': 'does not go away'},
   els=[VIL(18, at=-2, wat=-2, title='Not the fastest growing game Supercell has', ts=50, sub='The one that does not go away', subAt=['away', -.4], hud={'name': 'Clash of Clans', 'lvl': 14, 'battle': True, 'shop': True})]),
 B('updates', ['p9_05b', 'p9_05c'], gaps=[.4], post=.5, flat=True, cues={'feb': 'February', 'may': 'May', 'june': 'June', 'apr': 'In April', 'bb': 'Boom Beach'},
   els=[VIL(18, at=-2, wat=-2, dim=.3), Z('cc_popup', at=0, title='2026', left=True, w=1200, h=660, gap=26, lines=[{'text': 'February', 'badge': 'Update', 'bc': GREEN, 'at': ['feb', -.2], 's': 54}, {'text': 'May', 'badge': 'Update', 'bc': GREEN, 'at': ['may', -.2], 's': 54}, {'text': 'June', 'badge': 'Update', 'bc': GREEN, 'at': ['june', -.2], 's': 54},
          {'text': 'April: Boom Beach handed to an outside studio', 's': 38, 'c': '#9a8358', 'at': ['bb', -.8]}])]),
 B('worlds26', ['p9_06'], post=.5, flat=True, cues={'wc': 'World Championship', 'n': '1 million'}, bg=BG('ls_war', b=.4),
   els=[Z('cc_result', at=0, veil=.4, title='World Championship', ts=72, sub='2026', stars=[['wc', -.2], ['wc', 0], ['wc', .2]], rows=[{'label': 'Prize pool', 'k': 'gold', 'to': 1, 'pre': '$', 'unit': 'M', 'at': ['n', -.4]}])]),
 B('sd', ['p9_07'], post=.5, flat=True, cues={'pop': 'pop-up', 'sd': 'San Diego', 'jul': 'July to September'}, bg=BG('rama', b=.45),
   els=[Z('cc_popup', at=0, veil=.25, title='Summer 2026', sp='s_clan_games', sw=330, w=1240, h=520, lines=[{'text': 'A Clash popup event', 's': 46, 'at': ['pop', -.3]}, {'g': True, 'text': 'San Diego', 's': 100, 'at': ['sd', -.2], 'hold': True}, {'text': 'July to September', 's': 46, 'at': ['jul', -.3]}])]),
 B('titans', ['p9_08', 'p9_09', 'p9_09b'], gaps=[.4, .4], post=.6, flat=True, cues={'d': '16th of November', 'cot': 'The Clash of Titans', 'th': 'Town Hall 19', 'def': 'new defences', 'tr': 'troops that fight'},
   els=[Z('cc_th', at=L('p9_09', -.4), items=[{'sp': TH(n), 'label': f'Town Hall {n}', **({'sub': '16 November 2026', 'note': 'New defences · troops that guard the Town Hall itself', 'noteAt': ['def', -.2]} if n == 19 else {})} for n in range(15, 20)], f0=1, cam=[{'at': ['th', -.6], 'i': 4}], travel=1.3),
        Z('cc_popup', at=0, close=L('p9_09', -.4), veil=.3, title='Update', w=1150, h=540, lines=[{'text': '16 November 2026', 's': 46, 'at': ['d', -.2]}, {'g': True, 'text': 'The Clash of Titans', 's': 92, 'at': ['cot', -.2], 'hold': True}], btns=[{'text': 'Okay', 'at': ['cot', .3], 'pressAt': L('p9_09', -.55)}])]),
 B('levels', ['p9_10'], post=.6, flat=True, cues={'launch': 'At launch', 'eight': 'eight levels', 'now': 'now nineteen'},
   els=[Z('cc_th', at=0, title='Town Hall levels', items=ALLTH, f0=7, gap=400, cam=[{'at': ['now', -1.6], 'i': 18}], travel=2.2, big={'at': ['eight', -.2], 'runAt': ['now', -1.2], 'from': 8, 'to': 19, 'dur': 1.8, 's': 150, 'y': 150})]),
 B('still', ['p9_11', 'p9_12'], gaps=[.4], post=.5, flat=True, cues={'v': 'still there', 'gm': 'gold mines', 'el': 'the elixir', 'gems': 'green gems', 'idea': 'the idea', 'team': 'small team'},
   els=[VIL(19, at=-2, wat=-2, title='The village is still there', hud={'name': 'Your village', 'lvl': 19, 'battle': True, 'shop': True, 'bars': [{'k': 'gold', 'text': 'Gold', 'show': ['gm', -.2]}, {'k': 'elixir', 'text': 'Elixir', 'show': ['el', -.2]}, {'k': 'gem', 'text': 'Gems', 'w': 300, 'show': ['gems', -.2]}]},
        extra=[{'sp': 's_builder_hut', 'i': 6, 'j': 5, 'w': 100, 'at': ['idea', 0], 'label': 'A small team decides', 'labAt': ['team', -.3], 'glow': ['team', -.3]}])]),
 B('began', ['p9_13', 'p9_14'], gaps=[.4], post=.5, flat=True, cues={'room': 'a room', 'magic': 'Magic', 'six': 'about six'},
   els=[P('niitty', 0, label='2010', sub='A room with six second-hand desks', labAt=.2, subAt=['room', -.2], out=L('p9_14', -.2)),
        Z('cc_timer', at=L('p9_14', -.2), sp='s_th8', w=340, title='Code name: Magic', name='Clash of Clans', steps=[{'at': ['six', -.2], 'text': 'About 6 months', 'frac': .55}])]),
 B('outlived', ['p9_15'], post=.6, flat=True, cues={'bef': 'came before', 'aft': 'came after'}, bg=BG('ls14', b=.3),
   els=[Z('cc_popup', at=0, veil=.35, title='Supercell games', left=True, w=1100, h=760, gap=16, lines=[{'text': 'Gunshine', 's': 48, 'at': .1, 'strike': ['bef', -.2]}, {'text': 'Clash Quest', 's': 48, 'at': .15, 'strike': ['aft', -.5]}, {'text': 'Clash Mini', 's': 48, 'at': .2, 'strike': ['aft', -.3]}, {'text': 'Clash Heroes', 's': 48, 'at': .25, 'strike': ['aft', -.1]}, {'text': 'Squad Busters', 's': 48, 'at': .3, 'strike': ['aft', .1]},
          {'text': 'Clash of Clans', 's': 58, 'at': .35, 'badge': 'Still here', 'bc': GREEN, 'badgeAt': ['aft', .5]}])]),
 B('builder', ['p9_16', 'p9_17'], gaps=[.5], post=.8, flat=True, cues={'b': 'a builder', 'fin': 'finishing', 'open': 'opening the game', 'check': 'check on'},
   els=[VIL(19, at=L('p9_17', -.3), wat=L('p9_17', -.3), title='Just to check on their village', titleAt=['check', -.6], hud={'at': L('p9_17', -.1), 'name': 'Your village', 'lvl': 19, 'battle': True, 'shop': True, 'bars': [{'k': 'gold', 'text': 'Gold'}, {'k': 'elixir', 'text': 'Elixir'}, {'k': 'gem', 'text': 'Gems', 'w': 300}]}),
        dict(Z('cc_timer', at=0, sp='s_th19', w=340, name='Upgrading', steps=[{'at': 0, 'text': 'Almost done', 'frac': .93}], gem={'at': 99, 'cost': '', 'pressAt': ['fin', .5], 'done': 'Upgrade complete!'}, hud={'builders': '0/6', 'battle': False, 'shop': False}), out=L('p9_17', -.3))]),
 B('cta', ['p9_18'], pre=.4, post=4.0, flat=True, cues={'sub': 'subscribe', 'w': 'which one'},
   els=[P('ls2019', 0, label='TropicGames', sub='Subscribe, and tell us which game is next', labAt=['sub', -.4], subAt=['w', -.6], zoom=[1.02, 1.1], vig=.45),
        Z('zwords', at=1.5, text='', by='This material is unofficial and is not endorsed by Supercell. See Supercell\'s Fan Content Policy: supercell.com/fan-content-policy', dy=470, byAt=1.5)]),
]
PARTS = {0: COLD, 1: P1, 2: P2, 3: P3, 4: P4, 5: P5, 6: P6, 7: P7, 8: P8, 9: P9}
def parts_js():
    have_ = sorted((f[4:-5] for f in os.listdir(f'{ROOT}/rm/src') if f.startswith('rs_p') and f.endswith('.json')), key=lambda s: (len(s), s)); t0 = 0.
    for n in have_:
        p = f'{ROOT}/rm/src/rs_p{n}.json'; d = json.load(open(p)); d['t0'] = round(t0, 3); json.dump(d, open(p, 'w'), indent=1); t0 += d['total']
    open(f'{ROOT}/rm/src/parts.js', 'w').write(''.join(f"import p{n} from './rs_p{n}.json';\n" for n in have_) + 'export const PARTS = {' + ', '.join(f"'{n}': p{n}" for n in have_) + '};\n')
    print('film total %.1f s = %d:%02d' % (t0, t0 // 60, t0 % 60))
def check_assets():
    """every picture a scene names must exist; full-frame photographs must be at least 1400 px wide"""
    from PIL import Image
    Image.MAX_IMAGE_PIXELS = None; bad = []
    def walk(o):
        if isinstance(o, dict):
            if o.get('k') == 'zphoto' or (o.get('k') in ('cc_hud', 'cc_frame') and (o.get('src') or o.get('bg'))) or o.get('k') == 'zwho':
                s = o.get('src') or o.get('bg') or o.get('photo'); f = f'{ROOT}/rm/public/a/photos/{s}.jpg'
                if not os.path.exists(f): bad.append(('missing photo', s))
                elif os.path.getsize(f) < 20000: bad.append(('broken photo', s))
                elif Image.open(f).size[0] < (1400 if o.get('k') not in ('zwho', 'cc_frame') else 500): bad.append(('narrow', s, Image.open(f).size))
            if o.get('sp') and not os.path.exists(f"{ROOT}/rm/public/a/sp/{o['sp']}.png"): bad.append(('missing sprite', o['sp']))
            for v in o.values(): walk(v)
        elif isinstance(o, (list, tuple)):
            for v in o: walk(v)
    for n, sc in PARTS.items():
        for s in sc:
            walk(s['props']); b = s['props'].get('bg')
            for g in ([b] if isinstance(b, dict) else b or []):
                if not os.path.exists(f"{ROOT}/rm/public/a/photos/{g['src']}.jpg"): bad.append(('missing bg', g['src']))
            if s['comp'] == 'cc_chapter' and not os.path.exists(f"{ROOT}/rm/public/a/photos/{s['props'].get('photo', 'ls2019')}.jpg"): bad.append(('missing chapter photo', s['props'].get('photo')))
    info = json.load(open(f'{ROOT}/h1/clip_info.json')) if os.path.exists(f'{ROOT}/h1/clip_info.json') else {}
    for n, L_ in FOOT.items():
        for sc, k, d, ss in L_:
            if k not in CLIPS: bad.append(('unknown clip', n, sc, k))
            elif not os.path.exists(f'{ROOT}/rm/public/a/vid/{k}.mp4'): bad.append(('clip not cut', k))
            elif k in info and info[k]['frames'] / 30 < d + ss - .05: bad.append(('clip too short', n, sc, k, round(info[k]['frames'] / 30, 1), 'needs', d + ss))
            if d < 2.5: bad.append(('clip under 2.5 s', n, sc, k, d))
    print('asset check:', bad or 'ok')
    tot = sum(d for L_ in FOOT.values() for _, _, d, _ in L_); nc = sum(len(L_) for L_ in FOOT.values())
    print('footage: %d clips, %.0f s = %d:%02d; by part: %s' % (nc, tot, tot // 60, tot % 60, ', '.join('%s: %d clips %.0f s' % (n, len(L_), sum(x[2] for x in L_)) for n, L_ in sorted(FOOT.items()))))
if __name__ == '__main__':
    used = [l for sc in PARTS.values() for s in sc for l in s['vo']]; allv = [l for _, l, _ in json.load(open(f'{ROOT}/tts/vo.json'))]
    assert used == allv, ('lines out of order or missing', [l for l in allv if l not in used], [l for l in used if used.count(l) > 1], next(((a, b) for a, b in zip(used, allv) if a != b), None))
    for a in sys.argv[1:]: build(PARTS[int(a)], f'rs_p{a}')
    parts_js(); check_assets()
    print('real pictures: %d full frame on their own, %d full frame behind a device or the game furniture, %d in all, %d different pictures' % (NREAL['alone'], NREAL['behind'], NREAL['alone'] + NREAL['behind'], len(NREAL['keys'])))

"""Version 2: real footage and more real photographs laid over the scenes of version 1. Narration, timings and sound are untouched; this file only changes what is on screen.
Gio, 28 Nov 2026: "not JUST game footage like KEEP some stills as well and some drawings idk unless they were obviously JUST replacements." So footage is added, not a takeover:
every real photograph of version 1 stays, every device that shows a number the narrator says stays (footage goes behind it, or before or after it),
and footage replaces only game stills of the same thing and drawn stand-ins for the game. On top, about 25 more full-frame real photographs (Commons, Steam store).
REP = the whole scene becomes footage; OVER = elements added on top (with at/out); PRE = an element shown first, the scene's own elements from a cue on;
SWAP = a game still becomes a clip; BGV = footage behind a HUD."""
import bk
def _find(P, name): return next(s for s in P if s['name'] == name)
def _set(sc, els, cues=None):
    if cues: sc['cues'].update(cues)
    sc['props']['els'] = els; sc['snd'] = bk.auto_snd([e for e in els if e['k'] != 'zvid'])
def apply(PARTS, V, PH):
    def REP(p, name, *els, cues=None): _set(_find(PARTS[p], name), list(els), cues)
    def OVER(p, name, *els, cues=None): sc = _find(PARTS[p], name); _set(sc, sc['props']['els'] + list(els), cues)
    def PRE(p, name, el, until, cues=None):
        """el fills the frame from the start until the cue `until`; the scene's own elements start at that cue (their inner timings are kept)"""
        sc = _find(PARTS[p], name); el = dict(el, out=until); own = []
        for e in sc['props']['els']:
            e = dict(e)
            if not e.get('out'): e['at'] = until
            own.append(e)
        _set(sc, [el] + own, cues)
    def SWAP(p, name, src, ss, cues=None, **kw):
        sc = _find(PARTS[p], name); els = sc['props']['els']; i = next(i for i, e in enumerate(els) if e['k'] == 'zphoto'); o = els[i]
        els[i] = V(src, ss, **{**{k: o[k] for k in ('at', 'out', 'label', 'sub', 'labAt') if k in o}, **kw}); _set(sc, els, cues)
    def BGV(p, name, src, ss, b=.6, **kw):
        sc = _find(PARTS[p], name); e = next(e for e in sc['props']['els'] if e['k'] == 'rl_hud'); e.pop('bg', None); e.pop('credit', None); e.update(bgv=dict(vsrc=src, ss=ss), b=b, **kw)
    ST = lambda k, at=0, **kw: PH(k, at, **{'zoom': [1.02, 1.08], 'b': 1.0, 'sat': 1.0, 'vig': .3, **kw})   # a Steam store screenshot

    # ---- cold open
    PRE(1, 'free', V('f2p', 3), ['v_fy', -.2], cues={'v_fy': 'five-year-old'})             # the store device keeps the date, the age and the price flip
    BGV(1, 'cost', 'e3', 27)
    OVER(1, 'fifty', V('lyon2', 27.5, at=['es', -.3], out=['v_pz', -.3]), cues={'v_pz': 'millions of dollars'})   # the RLCS photo of v1 comes back on "prizes"
    REP(1, 'title', V('f2p', 68.2, label='The entire story', labAt=['story', -.1]))
    REP(1, 'dream', PH('c64', 0, zoom=[1.0, 1.08], b=.9))
    # ---- 1 the mod
    OVER(1, 'mod', V('ut2004', 219.5, at=['v_w', -.3], label='The experiment', sub='Vehicles in Unreal Tournament'), cues={'v_w': 'After a few weeks'})
    OVER(1, 'gdc', PH('sjcc', ['demo', -.3], label='San Jose Convention Center', sub='Where the conference was held in 2003', out=['then', -.3]))
    OVER(1, 'crunch', PH('epic_03', ['sh', -.3], label='Epic Games', sub='North Carolina, January 2003', out=['sig', -.35]))
    REP(1, 'ons', V('ut2004', 240, label='Onslaught', sub='Unreal Tournament 2004', labAt=['v_o', -.2]), cues={'v_o': 'Onslaught'})
    REP(1, 'drive', V('ut2004hd', 2, label='Psyonix', sub='Now a company that made things drive', labAt=['v_d', -.2]), cues={'v_d': 'Psyonix was now'})
    # ---- 2 battle-cars
    OVER(2, 'team', PH('ncstate', ['int', -.3], label='Raleigh', sub='Interns from nearby universities', out=['v_ct', -.3]), PH('gears3', ['g', -.4], label='Gears of War', sub='Contract work for Epic'), cues={'v_ct': 'contract work'})
    REP(2, 'ms', PH('x360', 0, label='Xbox 360', sub='Microsoft agreed to release it', zoom=[1.0, 1.06]))
    REP(2, 'track', V('pitch', 27, label='The prototype, 2006', sub='Cars on platform courses, racing the clock', labAt=['v_t', -.2]), cues={'v_t': 'Track Addict'})
    OVER(2, 'ball', V('sarp2', 3, at=['v_r', -.3]), cues={'v_r': 'rebuilt the whole game'})
    REP(2, 'part', PH('msft92', 0, label='Microsoft', sub='The two companies parted ways', labAt=['p', -.3]))
    REP(2, 'rocket', V('sarp1', 12, label='Rocket boost', sub='With the physics engine, the cars could fly', subAt=['v_f', -.6]), cues={'v_f': 'could fly'})
    SWAP(2, 'ps3', 'sarp2', 44)
    OVER(2, 'long', V('sarp_robo', 30.3, at=['v_s', -.25]), cues={'v_s': 'Supersonic Acrobatic'})
    OVER(2, 'two', V('sarp2', 45, at=['cut', -.4], label='Not considered a success', labAt=['not', -.1]))                                         # the store keeps the 2M downloads and the reviews
    BGV(2, 'even', 'sarp2', 30, b=.5)
    # ---- 3 the sequel
    OVER(3, 'fifty', V('bullet', 60, at=['v_b', -.2], out=['v_h', -.15], label='Bulletstorm', sub='Contract work'), cues={'v_b': 'Bulletstorm', 'v_h': 'Homefront'})
    OVER(3, 'hand', V('sarp1', 19, at=['v_fan', -.3], label='Battle-Cars', sub='A small fan base would not let go'), cues={'v_fan': 'The game had'})
    REP(3, 'ea', PH('ea11', 0, label='Electronic Arts', sub='Redwood City, photographed in 2011', labAt=['ea', -.2]))
    OVER(3, 'dev', V('ps_ann', 34, at=['paid', -.3]))                                       # the kickoff keeps 2013
    REP(3, 'hard', V('ps_ann', 43, label='A slower pace', sub='New players had been crushed by skilled ones', labAt=['v_s', -.3]), cues={'v_s': 'So the pace'})
    REP(3, 'season', V('omg', 27, out=['v_so', -.3], label='Battle-Cars', sub='Very few players had ever gone online'), V('omg', 38.4, at=['v_so', -.3], label='A single-player season', sub='Built to push people towards real opponents'), cues={'v_so': 'So the sequel'})
    SWAP(3, 'scale', 'omg', 9, label='Scale', sub='Full-sized cars, not radio-controlled toys')
    OVER(3, 'rl', V('teaser14', 0, at=['v_rl', -.5], sync=('v_rl', 29.6)), cues={'v_rl': 'Rocket League'})
    # ---- 4 kickoff
    OVER(4, 'date', V('ps_ann', 57, out=['v_m', -.25], label='November 2014', sub='The planned release'), cues={'v_m': 'It missed'})
    BGV(4, 'mkt', 'omg', 66)
    OVER(4, 'launch', V('e3', 66, at=['ps', -.4], label='7 July 2015', sub='PlayStation 4 and Windows', labAt=0))   # the countdown runs to GO first
    REP(4, 'net', PH('racks', 0, label='The network code', sub='Rewritten while the game was live', labAt=['live', -.5]))
    PRE(4, 'steam', PH('valve', 0, label='Valve', sub='The company behind Steam'), ['n', -.6])
    BGV(4, 'six', 'fury', 36)
    REP(4, 'upd', V('fury', 54, out=['v_h', -.3], label='Free updates'), V('mut', 61.5, at=['v_h', -.3], out=['v_bb', -.3], label='A hockey mode, on ice', labAt=['v_h', -.1]), V('hoops', 21, at=['v_bb', -.3], label='Basketball', labAt=['v_bb', -.1]), cues={'v_h': 'A hockey mode', 'v_bb': 'basketball'})
    BGV(4, 'year', 'revenge', 51)
    OVER(4, 'seventy', PH('sdsky', ['fl', -.3], label='San Diego', sub='Two floors of a tower'))
    # ---- 5 cross-play
    SWAP(5, 'wall', 'revenge', 72)
    OVER(5, 'xbox', V('xb_ann', 12, at=['x', 2.0], out=['but', -.3]))                        # the Xbox One photo of v1 opens the scene again
    REP(5, 'one', V('xb_launch', 31.0, out=['every', -.3], label='One player base', labAt=['one', -.2]), V('fury', 42, at=['every', -.3], label='One player base', sub='Every platform, in the same match', labAt=0, subAt=['every', -.1]))   # the matchmaking drawing carried no number
    OVER(5, 'msft', V('fury', 60, at=['v_may', -.3], label='May 2016', sub='Xbox and Windows players share a pitch'), cues={'v_may': 'By May'})
    OVER(5, 'hours', PH('ps4c', ['few', -.6], label='PlayStation 4', sub='Cross-play: a few hours of work away', zoom=[1.0, 1.05]))
    PRE(5, 'noyes', PH('sie2', 0, label='Sony Interactive Entertainment', sub='San Mateo, California'), ['L_p5_07b', -.3])
    OVER(5, 'nin', PH('ninhq', ['day', -.4], label='Nintendo', sub='Agreed on the day it was asked', out=['ms', -.3]))
    OVER(5, 'fort', V('fortnite', 6, at=['ch', -.4]))                                       # the Fortnite booth photo of v1 first
    OVER(5, 'all', V('rp4', 48, at=['v_meet', -.3], label='February 2019', sub='Every platform, in one match'), cues={'v_meet': 'could finally'})
    # ---- 6 the series
    BGV(6, 'watch', 's5final', 60, b=.55)
    OVER(6, 'rlcs', V('rlcs_teaser', 20.5, at=['v_pro', -.3], label='Rocket League Championship Series', sub='Announced March 2016', ls=52), cues={'v_pro': 'a professional league'})
    OVER(6, 's23', PH('dh06', ['a', 1.6], b=1.15, out=['b', -.4]))
    OVER(6, 'xg', PH('usbank2', ['x', -.3], label='Summer X Games', sub='Minneapolis, July 2017', out=['nbc', -.3]))
    BGV(6, 'gf', 's5final', 96, b=.5)
    REP(6, 'late', V('s5final', 0, sync=('v_sc', 210.4), label='Dignitas score', sub='Seconds from the title', labAt=['v_sc', .5]), cues={'v_sc': 'scored'})
    REP(6, 'zero', V('s5final', 0, sync=('v_net', 246.5), label='NRG score, after time had expired', labAt=['v_net', .4]), cues={'v_net': 'in the net'})
    REP(6, 'replay', V('s5final', 253.6, label='The goal at zero seconds'))
    BGV(6, 'madrid', 's8final', 60, b=.5)
    OVER(6, 'six', PH('rlcs4', ['can', 1.5], label='2021', sub='The series returns in full', out=['n', -.6]))
    # ---- 7 crates
    REP(7, 'looks', V('omg', 44, label='Looks only', sub='Nothing you could buy would make you better', labAt=['pro', -.2], subAt=['bet', -.8]))
    PRE(7, 'rarity', ST('st2', 0, label='Cosmetic items'), ['d', -.2])
    OVER(7, 'trade', ST('st6', ['pw', -.3], label='Painted wheels and rare decals'))
    PRE(7, 'fund', PH('dh08', 0, label='Esports', b=1.15), ['n', -.5])
    OVER(7, 'seventy', V('anniv2', 9, out=['v_70', -.4], label='March 2017', sub='More than 10.5 million copies sold', subAt=['v_c', -.5]), cues={'v_70': 'and an estimated', 'v_c': '10.5 million'})
    REP(7, 'lic', V('bttf', 0, out=['v_s', -.3], label='Licensed cars', sub='Paid extras', labAt=.4), V('dc', 29.5, at=['v_s', -.3], out=['v_t', -.3], b=1.25), V('hotw', 24, at=['v_t', -.3]), cues={'v_s': "A superhero", 'v_t': 'A famous brand'})
    PRE(7, 'pass', V('rp1', 9.6, label='Rocket Pass'), ['t', -.3])                          # the pass track keeps September 2018
    BGV(7, 'sums', 'rp5', 39)
    # ---- 8 epic
    OVER(8, 'epic', V('ut2004', 244, at=['v_v', -.3], out=['six', -.5], label='Onslaught, 2003'), cues={'v_v': 'put vehicles'})
    PRE(8, 'emp', PH('sweeney', 0, label='Tim Sweeney', sub='Founder of Epic Games, photographed in 2016', pos='50% 30%'), ['n', -.5])
    PRE(8, 'rev', PH('ue_booth', 0, label='Epic Games', sub='It also ran its own store'), ['steam', .4])
    OVER(8, 'f2p', V('s1', 18, at=['free', .9]))                                           # the kickoff keeps 23 September 2020
    REP(8, 'subs', V('s1', 72, label='No subscription needed', sub='to play online on console', labAt=['no', -.2]))
    OVER(8, 'side', V('side', 30, at=['nov', 1.4], label='Rocket League Sideswipe', sub='A mobile spin-off'))
    OVER(8, 'why', PH('fortnite', ['not', -1.2], label='Fortnite', sub="In Epic's games, items are not tradable"))
    OVER(8, 'race', V('rr', 8.5, at=['rr', -.3], out=['cross', -.4], label='Rocket Racing', sub='Made by Psyonix, inside Fortnite'))
    # ---- 9 overtime
    els = _find(PARTS[9], 'lyon')['props']['els']; els[1]['bgv'] = dict(vsrc='lyon2', ss=33); els[1]['b'] = .5; els[1].pop('dim', None)
    OVER(9, 'rr', V('rr', 40, out=['v_shut', -.3], label='Rocket Racing', sub='March 2026: to be discontinued', subAt=['v_dis', -.6]), cues={'v_shut': 'It shut down', 'v_dis': 'discontinued'})
    OVER(9, 'paris', V('paris', 86, at=['home', -.4]))                                      # the bracket keeps Karmine Corp and May 2026
    OVER(9, 'ue6', V('ue6', 7.0, at=['ue', .5]))
    OVER(9, 'eleven', V('s9', 30, at=['v_job', -.3]), cues={'v_job': 'Moving them'})
    PRE(9, 'wc', V('wc26', 8.5, label='June 2026'), ['c', -.7])
    BGV(9, 'sweep', 'wclte', 8, b=.5)
    REP(9, 'began', V('sarp2', 9, label='A ball', sub='in a level full of cars', labAt=['v_b', -.3]), cues={'v_b': 'dropped a ball'})
    SWAP(9, 'subs', 's24', 9, notice='Portions of the materials used are trademarks and/or copyrighted works of Epic Games, Inc. All rights reserved by Epic.\nThis material is not official and is not endorsed by Epic.')
    # ---- no source lines on screen: credits for photographs and footage go in the description only
    for P in PARTS.values():
        for sc in P:
            for e in (sc.get('props') or {}).get('els', []):
                if 'credit' in e: e['credit'] = ''
                if e.get('k') == 'zwho' and 'photo:' in e.get('role', ''): e['role'] = e['role'].split(' · photo:')[0]

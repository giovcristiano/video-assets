"""Version 2: real footage laid over the scenes of version 1. Narration, timings and the devices that stay are untouched; this file only changes what is on screen.
REP = the whole scene becomes footage; OVER = footage on top for part of the scene (then the device underneath shows); SWAP = a still becomes a clip; BGV = footage behind a HUD."""
import bk
def _find(P, name): return next(s for s in P if s['name'] == name)
def _set(sc, els, cues=None):
    if cues: sc['cues'].update(cues)
    sc['props']['els'] = els; sc['snd'] = bk.auto_snd([e for e in els if e['k'] != 'zvid'])
def apply(PARTS, V):
    def REP(p, name, *els, cues=None): _set(_find(PARTS[p], name), list(els), cues)
    def OVER(p, name, *els, cues=None): sc = _find(PARTS[p], name); _set(sc, sc['props']['els'] + list(els), cues)
    def SWAP(p, name, src, ss, cues=None, **kw):
        sc = _find(PARTS[p], name); els = sc['props']['els']; i = next(i for i, e in enumerate(els) if e['k'] == 'zphoto'); o = els[i]
        els[i] = V(src, ss, **{**{k: o[k] for k in ('at', 'out', 'label', 'sub', 'labAt') if k in o}, **kw}); _set(sc, els, cues)
    def BGV(p, name, src, ss, b=.6, **kw):
        sc = _find(PARTS[p], name); e = next(e for e in sc['props']['els'] if e['k'] == 'rl_hud'); e.pop('bg', None); e.pop('credit', None); e.update(bgv=dict(vsrc=src, ss=ss), b=b, **kw)
    # ---- cold open
    REP(1, 'free', V('f2p', 3, label='Free to play', sub='23 September 2020', labAt=['free', -.1]))
    BGV(1, 'cost', 'e3', 27)
    SWAP(1, 'first', 'sarp2', 9)
    SWAP(1, 'fifty', 'lyon2', 27.5)
    REP(1, 'title', V('f2p', 68.2, label='The entire story', labAt=['story', -.1]))
    # ---- 1 the mod
    OVER(1, 'mod', V('ut2004', 219.5, at=['v_w', -.3], label='The experiment', sub='Vehicles in Unreal Tournament'), cues={'v_w': 'After a few weeks'})
    REP(1, 'ons', V('ut2004', 240, label='Onslaught', sub='Unreal Tournament 2004', labAt=['v_o', -.2]), cues={'v_o': 'Onslaught'})
    REP(1, 'drive', V('ut2004hd', 2, label='Psyonix', sub='Now a company that made things drive', labAt=['v_d', -.2]), cues={'v_d': 'Psyonix was now'})
    # ---- 2 battle-cars
    REP(2, 'track', V('pitch', 27, label='The prototype, 2006', sub='Cars on platform courses, racing the clock', labAt=['v_t', -.2]), cues={'v_t': 'Track Addict'})
    OVER(2, 'ball', V('sarp2', 3, at=['v_r', -.3]), cues={'v_r': 'rebuilt the whole game'})
    REP(2, 'rocket', V('sarp1', 12, label='Rocket boost', sub='With the physics engine, the cars could fly', subAt=['v_f', -.6]), cues={'v_f': 'could fly'})
    SWAP(2, 'ps3', 'sarp2', 44)
    OVER(2, 'long', V('sarp_robo', 30.3, at=['v_s', -.25]), cues={'v_s': 'Supersonic Acrobatic'})
    REP(2, 'two', V('sarp1', 28, out=['v_cut', -.6], label='More than 2 million downloads', sub='Reviews were mixed', subAt=['v_m', -.2]), V('sarp2', 45, at=['v_cut', -.6], label='Not considered a success'), cues={'v_m': 'Reviews were mixed', 'v_cut': 'Even after'})
    BGV(2, 'even', 'sarp2', 30, b=.5)
    # ---- 3 the sequel
    OVER(3, 'fifty', V('bullet', 60, at=['v_b', -.2], out=['v_h', -.15], label='Bulletstorm', sub='Contract work'), cues={'v_b': 'Bulletstorm', 'v_h': 'Homefront'})
    OVER(3, 'hand', V('sarp1', 19, at=['v_fan', -.3], label='Battle-Cars', sub='A small fan base would not let go'), cues={'v_fan': 'The game had'})
    REP(3, 'dev', V('ps_ann', 34, label='2013', sub='Full development begins', labAt=['v_y', -.2]), cues={'v_y': '2013'})
    REP(3, 'hard', V('ps_ann', 43, label='A slower pace', sub='New players had been crushed by skilled ones', labAt=['v_s', -.3]), cues={'v_s': 'So the pace'})
    REP(3, 'season', V('omg', 27, out=['v_so', -.3], label='Battle-Cars', sub='Very few players had ever gone online'), V('omg', 38.4, at=['v_so', -.3], label='A single-player season', sub='Built to push people towards real opponents'), cues={'v_so': 'So the sequel'})
    SWAP(3, 'scale', 'omg', 9, label='Scale', sub='Full-sized cars, not radio-controlled toys')
    OVER(3, 'rl', V('teaser14', 0, at=['v_rl', -.5], sync=('v_rl', 29.6)), cues={'v_rl': 'Rocket League'})
    # ---- 4 kickoff
    OVER(4, 'date', V('ps_ann', 57, out=['v_m', -.25], label='November 2014', sub='The planned release'), cues={'v_m': 'It missed'})
    BGV(4, 'mkt', 'omg', 66)
    REP(4, 'launch', V('e3', 9, out=['v_ps', -.4], label='7 July 2015', labAt=['v_j', -.2]), V('e3', 66, at=['v_ps', -.4], label='7 July 2015', sub='PlayStation 4 and Windows', labAt=0), cues={'v_j': '7th of July', 'v_ps': 'on PlayStation 4'})
    BGV(4, 'six', 'fury', 36)
    REP(4, 'upd', V('fury', 54, out=['v_h', -.3], label='Free updates'), V('mut', 61.5, at=['v_h', -.3], out=['v_bb', -.3], label='A hockey mode, on ice', labAt=['v_h', -.1]), V('hoops', 21, at=['v_bb', -.3], label='Basketball', labAt=['v_bb', -.1]), cues={'v_h': 'A hockey mode', 'v_bb': 'basketball'})
    BGV(4, 'year', 'revenge', 51)
    # ---- 5 cross-play
    SWAP(5, 'wall', 'revenge', 72)
    SWAP(5, 'xbox', 'xb_ann', 12)
    OVER(5, 'msft', V('fury', 60, at=['v_may', -.3], label='May 2016', sub='Xbox and Windows players share a pitch'), cues={'v_may': 'By May'})
    SWAP(5, 'nin', 'switch', 40)
    SWAP(5, 'fort', 'fortnite', 6)
    OVER(5, 'all', V('rp4', 48, at=['v_meet', -.3], label='February 2019', sub='Every platform, in one match'), cues={'v_meet': 'could finally'})
    # ---- 6 the series
    SWAP(6, 's1', 's1final', 61, b=.5)
    BGV(6, 'watch', 's5final', 60, b=.55)
    OVER(6, 'rlcs', V('rlcs_teaser', 20.5, at=['v_pro', -.3], label='Rocket League Championship Series', sub='Announced March 2016', ls=52), cues={'v_pro': 'a professional league'})
    REP(6, 'gf', V('s5final', 96, label='Dignitas against NRG', sub='The final goes to a seventh game', subAt=['v_7', -.3]), cues={'v_7': 'seventh game'})
    REP(6, 'late', V('s5final', 0, sync=('v_sc', 210.4), label='Dignitas score', sub='Seconds from the title', labAt=['v_sc', .5]), cues={'v_sc': 'scored'})
    REP(6, 'rule', V('s5final', 229.6, label='The clock reaches 0:00', sub='The match ends when the ball touches the ground', labAt=['v_z', -.2], subAt=['v_g', -.6]), cues={'v_z': 'reaches zero', 'v_g': 'touches the ground'})
    REP(6, 'zero', V('s5final', 0, sync=('v_net', 246.5), label='NRG score, after time had expired', labAt=['v_net', .4]), cues={'v_net': 'in the net'})
    REP(6, 'ot', V('s5final', 0, sync=('v_won', 288.0), label='Dignitas win it in overtime', sub='First prize: $100,000', labAt=['v_won', .4], subAt=['v_p', -.4]), cues={'v_won': 'Dignitas won', 'v_p': '100,000'})
    REP(6, 'replay', V('s5final', 253.6, label='The goal at zero seconds'))
    REP(6, 'madrid', V('rlcs_intro', 36, out=['v_nrg', -.4], label='December 2019', sub='Madrid'), V('s8final', 60, at=['v_nrg', -.4], label='NRG, world champions', sub='The title they had missed by one overtime', labAt=['v_nrg', 0], subAt=['v_miss', -.3]), cues={'v_nrg': 'NRG and', 'v_miss': 'they had missed'})
    # ---- 7 crates
    REP(7, 'looks', V('omg', 44, label='Looks only', sub='Nothing you could buy would make you better', labAt=['pro', -.2], subAt=['bet', -.8]))
    OVER(7, 'seventy', V('anniv2', 9, out=['v_70', -.4], label='March 2017', sub='More than 10.5 million copies sold', subAt=['v_c', -.5]), cues={'v_70': 'and an estimated', 'v_c': '10.5 million'})
    REP(7, 'lic', V('bttf', 0, out=['v_s', -.3], label='Licensed cars', sub='Paid extras', labAt=.4), V('dc', 29.5, at=['v_s', -.3], out=['v_t', -.3], b=1.25), V('hotw', 24, at=['v_t', -.3]), cues={'v_s': "A superhero", 'v_t': 'A famous brand'})
    REP(7, 'pass', V('rp1', 9.6, label='Rocket Pass', sub='September 2018', labAt=['v_rp', -.2]), cues={'v_rp': 'Rocket Pass'})
    BGV(7, 'sums', 'rp5', 39)
    # ---- 8 epic
    OVER(8, 'epic', V('ut2004', 244, at=['v_v', -.3], out=['six', -.5], label='Onslaught, 2003'), cues={'v_v': 'put vehicles'})
    REP(8, 'f2p', V('s1', 3, out=['v_free', -.3], label='23 September 2020', labAt=['v_d', -.2]), V('s1', 18, at=['v_free', -.3], label='Free to play', sub='on every platform', labAt=['v_free', -.1], subAt=['v_ev', -.2]), cues={'v_d': '23rd of September', 'v_free': 'went free', 'v_ev': 'every platform'})
    REP(8, 'subs', V('s1', 72, label='No subscription needed', sub='to play online on console', labAt=['no', -.2]))
    REP(8, 'side', V('side', 30, label='Rocket League Sideswipe', sub='November 2021, on mobile', labAt=['v_m', -.2]), cues={'v_m': 'mobile'})
    REP(8, 'race', V('rr', 8.5, out=['cross', -.4], label='Rocket Racing', sub='8 December 2023, inside Fortnite', labAt=['rr', -.2], subAt=['fn', -.3]), V('rr', 36, at=['cross', -.4], label='One garage', sub='Cars cross between the two games', labAt=['cross', -.1]))
    # ---- 9 overtime
    els = _find(PARTS[9], 'lyon')['props']['els']; els[1]['bgv'] = dict(vsrc='lyon2', ss=33); els[1]['b'] = .5; els[1].pop('dim', None)
    OVER(9, 'rr', V('rr', 40, out=['v_shut', -.3], label='Rocket Racing', sub='March 2026: to be discontinued', subAt=['v_dis', -.6]), cues={'v_shut': 'It shut down', 'v_dis': 'discontinued'})
    REP(9, 'paris', V('paris_hype', 0, out=['v_kc', -.3], label='May 2026', sub='The Paris Major'), V('paris', 86, at=['v_kc', -.3], label='Karmine Corp', sub='Paris Major, May 2026', labAt=['v_kc', 0]), cues={'v_kc': 'Karmine Corp'})
    REP(9, 'ue6', V('ue6', 2.6, label='Rocket League', sub='Rebuilt on Unreal Engine 6', labAt=['v_rl', -.2], subAt=['v_ue', -.4]), cues={'v_rl': 'Rocket League, rebuilt', 'v_ue': 'Unreal Engine 6'})
    REP(9, 'ue3', V('fury', 42, label='Unreal Engine 3, since 2015', sub='No release date for the new version', subAt=['v_no', -.2]), cues={'v_no': 'No release date'})
    REP(9, 'wc', V('wc26', 8.5, label='June 2026', sub='Players compete for their countries on a live leaderboard', subAt=['v_c', -.3]), cues={'v_c': 'compete for'})
    REP(9, 'began', V('sarp2', 9, label='A ball', sub='in a level full of cars', labAt=['v_b', -.3]), cues={'v_b': 'dropped a ball'})
    SWAP(9, 'subs', 's24', 9)

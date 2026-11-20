"""The real-material pass: photographs and first-party page captures laid into the scenes written in p<N>.py.
One place for it, so the look of each scene (p<N>.py) and what is real in it (here) can be changed apart.
  r(part, scene, bg=<backdrop>, add=[elements], drop=[kinds to remove])
Every photograph says what it shows and whose it is (credits from h1/photos.json); every capture has its source line (URLs and capture times in h1/caps_log.json).
Rules kept here: no photograph whose subject is a person; a photo from another year or flight is captioned with its own date, never passed off as the moment being told."""
from bk import *
SXC = 'spacex.com · captured 20 November 2026'
R = {}
def r(n, name, bg=None, add=(), drop=()): R[(n, name)] = dict(bg=bg, add=list(add), drop=tuple(drop))

# ---- cold open + 1 The Spreadsheet
# (the route-home paragraph of SpaceX's 7 November post is too small to read at any card size that fits the cold open: left out)
r(1, 'mass', bg=BG('limb_sunset', 'Sunset from the Space Station, 2010', b=.5, pos='50% 42%'))
r(1, 'catch', bg=BG('sxs_arms', "Before the flight: a Starship in the tower's arms", rect=[0, 0, 640, 1080], mask='r', b=.72, pos='62% 50%', capL=True))
r(1, 'oasis', bg=BG('mars_clouds', 'Mars at dusk, seen by the Curiosity rover, 2021', b=.42))
r(1, 'call', add=[cap('hustle', at=6.5, x=560, y=806, w=1000, cap='The Hustle, 1 October 2024')])
r(1, 'moscow', bg=BG('moscow_night', 'Moscow at night, from the Space Station, 2021', b=.95, over=True, at=7.2, fade=1.4))
r(1, 'home', add=[photo('la_night', at=3.4, x=90, y=80, w=600, h=340, cap='Los Angeles at night, from the Space Station (2014)', capS=24)])
r(1, 'price', bg=BG('f1_launch', 'Falcon 1 lifting off, 2008', rect=[1040, 0, 880, 1080], mask='l', b=.8, capX=1040))
# ---- 2 The Island
r(2, 'worst', add=[cap('cbs_head', at=.9, marks=[('worst', 1.6)], x=660, y=640, w=1040, cap='CBS News · 60 Minutes, 30 March 2014')])
# ---- 3 One Number
r(3, 'engine', add=[cap('space_timing', at=5.2, marks=[('t', 6.0)], x=930, y=700, w=860, cap='Space.com, August 2008')])
r(3, 'count', bg=BG('f1_launch', 'Falcon 1, flight four, 28 September 2008', b=.42))
r(3, 'orbit', add=[cap('space_f1', at=1.8, x=1010, y=700, w=800, cap='Space.com, 28 September 2008')])
r(3, 'never', add=[photo('slc40_2009', at=3.0, x=1110, y=520, w=660, h=400, cap='Its launch pad at Cape Canaveral, 2009')])
# ---- 4 The Customer
r(4, 'f9first', bg=BG('f9_hangar', "A Falcon 9 first stage in SpaceX's hangar at Cape Canaveral, 2012", b=.36))
r(4, 'heroes', bg=BG('full_moon', 'The Moon, from the Space Station, 2006', b=.62, pos='50% 40%'))
r(4, 'tv', add=[cap('space_60', at=1.0, x=840, y=110, w=920, cap='Space.com, March 2012')])
r(4, 'hold', drop=['veh'], add=[photo('dragon_release', at=1.2, x=1180, y=190, w=620, h=420, cap='The same Dragon at the Station, 31 May 2012', capS=24)])
r(4, 'has3', bg=BG('f9_pad', 'Falcon 9 and Dragon at Cape Canaveral, October 2012', b=.28))
# ---- 5 The Monopoly
r(5, 'one', bg=BG('atlas5', "An Atlas V, United Launch Alliance's workhorse, Cape Canaveral, 2014", b=.5))
r(5, 'cores', bg=BG('delta_core', 'A Delta IV rocket core, Cape Canaveral, 2017', b=.36))
r(5, 'eleven', add=[cap('sx_launches', at=3.2, x=1060, y=806, w=700, top=600, crop=560, cap='spacex.com/launches · 20 November 2026')])
r(5, 'incumbent', bg=BG('fh_psyche', 'Falcon Heavy, October 2023', b=.34))
# ---- 6 The Landing
r(6, 'once', bg=BG('soyuz', 'The Soyuz launch pad, Baikonur, 2018', b=.36))
r(6, 'amos', bg=BG('f9_2012', 'A Falcon 9 on the same pad, Launch Complex 40, May 2012', b=.3))
r(6, 'dec21', add=[cap('space_land', at=6.0, x=1020, y=800, w=780, cap='Space.com, 21 December 2015')])
r(6, 'n530', add=[cap('sx_f9_count', at=6.5, x=160, y=640, w=900, cap="spacex.com · the company's own counter on 20 November 2026")])
r(6, 'fleet', bg=BG('f9_hangar', "A Falcon 9 first stage in SpaceX's hangar at Cape Canaveral, 2012", b=.34))
r(6, 'log', bg=BG('demo1_liftoff', 'A Falcon 9 lifts off, 2 March 2019', rect=[1100, 0, 820, 1080], mask='l', b=.5, pos='50% 60%'))
r(6, 'rate', bg=BG('f9_tess', 'A Falcon 9 lifts off, April 2018', b=.32, pos='50% 45%'))
r(6, 'people', drop=['veh'], add=[cap('sx_dr_c', at=.5, x=360, y=220, w=1200, top=445, crop=905, cap='spacex.com · the seats inside Dragon')])
# ---- 7 Crew
r(7, 'pick', add=[cap('nasa_crew', at=2.2, x=800, y=50, w=800, top=40, crop=450, cap='NASA news release, 16 September 2014')])
r(7, 'seat', bg=BG('soyuz_boosters', 'A Russian Soyuz rocket, Baikonur, 2011', b=.36))
r(7, 'era', bg=BG('demo2_liftoff', 'Demo-2 lifts off, 30 May 2020', b=.32, pos='50% 38%'))
r(7, 'stay', add=[photo('starliner_leaves', at=5.0, x=1290, y=70, w=540, h=280, cap='Starliner leaves without them, 6 Sept 2024', capS=24)])
r(7, 'n19', add=[photo('endeavour_app', at=2.0, x=1220, y=40, w=620, h=230, pos='28% 52%', cap='Crew Dragon Endeavour arriving at the Station, April 2021', capS=22)])
r(7, 'oneway', bg=BG('chutes', 'Crew Dragon under its parachutes, 8 March 2019', b=.36, pos='50% 40%'))
r(7, 'money', bg=BG('dm2_dock', 'Crew Dragon at the Space Station, 31 May 2020', b=.42))
# ---- 8 Starlink
r(8, 'small', bg=BG('fh_liftoff', "Falcon Heavy's first launch, 6 February 2018", b=.36))
r(8, 'swarm0', add=[cap('sx_starlink', at=3.4, x=1010, y=640, w=600, cap='starlink.com · 20 November 2026')])
r(8, 'sixty', add=[cap('sl_tech', at=2.6, x=1400, y=640, w=440, cap='starlink.com · 20 November 2026')])
r(8, 'own', bg=BG('three_pads', 'A Falcon 9 carries Starlink satellites up, 21 April 2022', b=.42, pos='50% 10%'))
r(8, 'subs', bg=BG('la_night', 'City lights from the Space Station (Los Angeles, 2014)', b=.4))
# (starlink.com/map renders as a near-black map in a capture: left out)
r(8, 'shield', drop=['t'], add=[cap('sx_starshield', at=.5, x=250, y=110, w=760, cap='spacex.com/starshield · 20 November 2026')])
r(8, 'phone', add=[cap('sl_d2c', at=5.6, x=1090, y=706, w=480, cap='starlink.com · 20 November 2026')])
r(8, 'business', bg=BG('europe_night', 'Italy at night, from the Space Station, 2010', b=.42, pos='50% 40%'))
r(8, 'ukraine', add=[cap('cbs_ukraine', at=15.5, x=120, y=770, w=640, cap='CBS News, February 2022')])
r(8, 'crimea', add=[photo('crimea', at=2.4, x=1450, y=110, w=390, h=560, cap="Crimea's lagoons, from the Space Station (2018)", capS=22)])
# ---- 9 Starship
r(9, 'promise', bg=BG('mars_clouds', 'Mars at dusk, seen by the Curiosity rover, 2021', b=.4))
r(9, 'starship', bg=BG('sxs_v3', 'Starship on the pad at Starbase', rect=[0, 0, 980, 1080], mask='r', b=.5, capL=True, capY=74))
r(9, 'starbase', bg=BG('starship_plume', "Starship's sixth launch from Starbase, seen from the Space Station, 19 November 2024", b=.86, over=True, at=1.3, fade=1.2, shade=False), add=[m('STARBASE · THE TEXAS COAST, FROM ORBIT', 110, at=2.0, s=28, x=150, c='text')])
r(9, 'hls', bg=BG('moon_limb', "The Moon's far side, photographed by Artemis II, April 2026", b=.34), add=[cap('nasa_hls_head', at=2.0, marks=[('pick', 2.9)], x=760, y=50, w=640, cap='NASA news release, 16 April 2021'), cap('nasa_hls_amt', at=5.0, marks=[('amt', 5.8)], x=1040, y=770, w=780)])
r(9, 'f234', bg=BG('texas_coast', 'The Texas coast from the Space Shuttle, 1984', b=.34, zoom=[1.2, 1.12]))
r(9, 'catch5', add=[cap('sx_ss_c', at=8.5, x=150, y=700, w=640, top=575, crop=775, cap=SXC)])
r(9, 'y2025', add=[photo('turks', at=3.0, x=1430, y=70, w=400, h=400, cap='Turks and Caicos, from the Space Station (2014)', capS=22)])
r(9, 'bill', add=[cap('sx_starship', at=1.6, x=1080, y=100, w=740, cap=SXC)])
r(9, 'slip9', bg=BG('mars_surface', 'Jezero crater, Mars, seen by the Perseverance rover', rect=[0, 542, 1920, 538], mask='t', b=.62))
r(9, 'y28', bg=BG('earth_over_moon', "Earth over the Moon's far side, Artemis II, 6 April 2026", b=.6), add=[cap('un_moon', at=2.6, x=190, y=800, w=860, top=1235, crop=190, cap='spacex.com/updates')])
r(9, 'two', add=[cap('nasa_blue', at=2.2, marks=[('second', 3.0), ('blue', 3.3)], x=420, y=680, w=900, cap='NASA news release, 19 May 2023')])
r(9, 'x20', add=[cap('un_v3', at=3.0, x=220, y=800, w=860, top=1490, crop=190, cap='spacex.com/updates')])
# ---- 10 The Merger
r(10, 'colossus', add=[photo('memphis', at=1.2, x=60, y=60, w=640, h=380, cap='Memphis, from the Space Station (2019)')])
r(10, 'buys', add=[cap('un_xai', at=1.6, x=1070, y=70, w=780, top=1250, crop=660, cap="spacex.com/updates · SpaceX's own announcement")])
r(10, 'why', add=[cap('un_xai', at=3.2, x=620, y=640, w=1200, top=2166, crop=120, cap='spacex.com/updates, 2 February 2026')])
r(10, 'est', bg=BG('limb_sunset', 'Sunset from the Space Station, 2010', b=.5, pos='50% 42%'))
r(10, 'capex3', add=[cap('spaceq_q3', at=1.2, marks=[('ai', 2.2)], x=250, y=640, w=1300, cap='SpaceQ, 26 October 2026')])
r(10, 'tesla', add=[cap('un_terafab', at=5.0, x=780, y=36, w=900, top=1235, crop=440, cap='spacex.com/updates, 6 August 2026')])
# ---- 11 The Price
r(11, 'classes', add=[cap('s1_votes', at=6.5, marks=[('one', 7.2), ('ten', 8.6)], x=180, y=790, w=1560, cap="SpaceX's prospectus (Form S-1)")])
r(11, 'texas', add=[cap('s1_inc', at=1.8, marks=[('texas', 2.8)], x=260, y=780, w=1400, cap="SpaceX's prospectus (Form S-1)")])
r(11, 'f15', drop=['veh'], add=[cap('sx_f15', at=1.0, x=1160, y=40, w=660, cap='spacex.com · 20 November 2026'), cap('un_catch', at=3.6, x=170, y=745, w=700, top=1235, crop=400, cap='spacex.com/updates, 7 November 2026')])
r(11, 'both11', bg=BG('sxs_arms', "A Starship in the tower's arms", rect=[1240, 0, 680, 1080], mask='l', b=.75))

# ---- dated headlines for the launches and contracts (Space.com archive; headline only, as with every news site)
def hd(n, name, cname, at, x, y, w, when, **kw):
    if not hc(cname): return
    e = cap(cname, at=at, x=x, y=y, w=w, cap=f'Space.com, {when}' if when else None, **kw); k = (n, name)
    if k in R: R[k]['add'].append(e)
    else: r(n, name, add=[e])
hd(2, 'flight1', 'sp_f1a', 6.8, 1240, 250, 600, None)
hd(2, 'flight1', 'sp_f1b', 9.4, 1240, 392, 600, 'March 2006')
hd(2, 'flight2', 'sp_f2', 5.6, 70, 330, 760, 'March 2007')
hd(2, 'flight3', 'sp_f3', 9.2, 136, 790, 720, 'August 2008')
hd(3, 'rival', 'sp_crs', 2.6, 930, 640, 800, 'December 2008')
hd(4, 'cots', 'sp_cots', 3.0, 1020, 110, 800, 'August 2006')
hd(4, 'attached', 'sp_dragon', 1.6, 900, 680, 820, 'May 2012')
hd(5, 'sues', 'sp_suit', 3.4, 860, 130, 900, 'April 2014')
hd(6, 'crs7', 'sp_crs7', 6.4, 1120, 520, 700, 'June 2015')
hd(6, 'amos', 'sp_amos', 5.0, 1110, 770, 720, 'September 2016')
hd(6, 'helium', 'sp_helium', 1.4, 1100, 690, 720, 'September 2016')
hd(6, 'ocisly', 'sp_sea', 3.2, 140, 780, 800, 'April 2016')
hd(6, 'reflight', 'sp_reuse', 4.6, 900, 140, 880, 'March 2017')
hd(8, 'sixty', 'sp_60', 3.4, 170, 720, 780, 'May 2019')
hd(8, 'tintin', 'sp_tintin', 2.6, 960, 90, 860, 'February 2018')
hd(9, 'f1s', 'sp_ss1', 4.2, 1120, 420, 700, 'April 2023')

# ---- 20 Nov, afternoon: "you NEED real pictures ... different photos" (Gio). Three rules for this pass:
#   1. no photograph is used twice in the film;  2. a drawn rocket or drawn swarm gives way to a real picture wherever one exists;
#   3. the black data scenes of the thin chapters (2, 5, 10, 11) get a real photograph or a first-party page behind or beside them.
def ra(n, name, bg=0, add=(), drop=(), rm=(), swap=None, move=None, unset=(), faces=None):
    """amend an entry (or make one). bg=0 leaves the backdrop alone, bg=None takes away one set above; rm = srcs of earlier adds to take out;
    swap = {photo set in p<N>.py: (new photo, new caption)}"""
    x = R.setdefault((n, name), dict(bg=None, add=[], drop=()))
    if bg != 0: x['bg'] = bg
    x['add'] = [e for e in x['add'] if e.get('src') not in rm] + list(add); x['drop'] = tuple(x['drop']) + tuple(drop)
    if swap: x['swap'] = dict(x.get('swap') or {}, **swap)
    if move: x['move'] = dict(x.get('move') or {}, **move)     # {element kind: {x, y, ...}} re-places elements set in p<N>.py
    if faces: x['faces'] = dict(x.get('faces') or {}, **faces)  # {person: (photo supplied by Gio, note)}: which of that person's photographs this scene shows
    if unset: x['unset'] = tuple(unset)                        # scene props to take away (a drawn limb, when a photograph of the real one goes in)
SXD = '20 November 2026'
# cold open: the first thing on screen is the real horizon, not a drawn one
ra(1, 'fall', unset=['limb'], bg=BG('moonset', "Earth's horizon from the Space Station, December 2022", rect=[0, 500, 1920, 580], mask='t', b=.62, pos='50% 78%', capL=True, capY=545))
# chapter 1
if have('f1_om09b'): ra(1, 'price', bg=BG('f1_om09b', 'Falcon 1 lifting off from Omelek, July 2009', rect=[1040, 0, 880, 1080], mask='l', b=.8, capX=1040))
# chapter 2: the island had no photographs at all
ra(2, 'omelek', add=[photo('taongi', at=9.6, x=90, y=90, w=480, h=320, cap='A Marshall Islands atoll from the Space Station (Taongi, 2022)', capS=22)])
ra(2, 'flight2', unset=['limb'], bg=BG('limb_sunrise', 'An orbital sunrise from the Space Station, January 2020', rect=[0, 560, 1920, 520], mask='t', b=1.0, pos='50% 67%', zoom=[1.0, 1.0], capY=1010))
if have('f1_pre05'): ra(2, 'late', add=[photo('f1_pre05', at=.6, x=1490, y=70, w=220, h=330, cap='Falcon 1 on Omelek, 2005', capS=20)])
if have('f1_om09'):
    ra(2, 'three', bg=BG('f1_om09', 'The same pad on Omelek, at a later launch, July 2009', b=.42))
# chapter 3
if have('f1_f4b'): ra(3, 'sep4', swap={'f1_launch': ('f1_f4b', 'Falcon 1, flight four, off the pad, 28 September 2008')})
# chapter 5
ra(5, 'ula', bg=BG('d4h_pad', "A Delta IV Heavy, the Alliance's biggest rocket, 2014", b=.42))
ra(5, 'cars', drop=['veh'], add=[photo('crs1_liftoff', at=0, x=110, y=210, w=800, h=533, cap='A Falcon 9 rolls out at Cape Canaveral, October 2012')])
ra(5, 'google', bg=BG('dscovr', 'A Falcon 9 climbs out of Cape Canaveral, 11 February 2015', b=.62))
ra(5, 'nssl', bg=BG('f9_vandy', 'A Falcon 9 at Vandenberg, California, November 2021', b=.5, pos='50% 30%'))
# chapter 6
if have('crs8_ship'): ra(6, 'ocisly', drop=['veh'], add=[photo('crs8_ship', at=2.0, x=1090, y=290, w=600, h=400, cap='The booster on the drone ship, 8 April 2016', capS=22)])
if have('lz1_two'): ra(6, 'dec21', swap={'lz1': ('lz1_two', 'The booster on its landing pad, Cape Canaveral, December 2015')})
ra(6, 'amos', drop=['veh'])
ra(6, 'n530', drop=['veh'], move={'dial': dict(x=1090, y=590, s=360)}, bg=BG('booster_lz', 'A Falcon 9 booster comes in to land, 28 September 2024', rect=[1240, 0, 680, 1080], mask='l', b=.8, pos='58% 50%'))
ra(6, 'fleet', bg=BG('pad39a_air', "SpaceX's pad 39A at Kennedy Space Center, January 2021", b=.46))
if have('crs9_streak'): ra(6, 'rev', bg=BG('crs9_streak', 'Launch and landing in one long exposure, July 2016', rect=[1100, 0, 820, 1080], mask='l', b=.6))
# chapter 7
ra(7, 'n50', swap={'iss': ('iss_fly', 'The Space Station, photographed from a Crew Dragon, November 2021')})
ra(7, 'stay', drop=['veh'], add=[photo('go_searcher', at=6.5, x=1310, y=450, w=500, h=300, cap='A Dragon recovery ship (2019 photo)', capS=22)])
ra(7, 'afternoon', drop=['veh'], add=[cap('sx_dragon', at=.1, x=110, y=250, w=640, cap=f'spacex.com/vehicles/dragon · {SXD}')])
# chapter 8
ra(8, 'idea', swap={'mars': ('olympus', 'Olympus Mons, the biggest volcano on Mars')})
ra(8, 'subs', bg=BG('texas_night', 'Texas at night, from the Space Station, 2015', b=.46))
# chapter 9
ra(9, 'means', drop=['photo'], add=[cap('sx_mars', at=5.4, x=1250, y=420, w=580, cap='spacex.com · the Mars page')])
ra(9, 'promise', bg=BG('mars_rays', 'Sunset rays over Mars, seen by the Curiosity rover, 2 February 2023', rect=[0, 565, 1920, 515], mask='t', b=.82))
# chapter 10
ra(10, 'million', drop=['swarm'], add=[cap('sx_starmind', at=0, x=90, y=170, w=840, cap="spacex.com/spacexai/starmind · the company's own animation of the plan")])
ra(10, 'est', bg=BG('sun', "The Sun, 10 September 2025", rect=[900, 0, 1020, 1080], mask='l', b=.6, zoom=[1.2, 1.12]))
# chapter 11
ra(11, 'ticker', bg=BG('nasdaq_tower', 'The Nasdaq tower, Times Square (photographed 7 June 2019)', rect=[1380, 0, 540, 1080], mask='l', b=.9, pos='50% 40%'))
ra(11, 'marsclause', bg=BG('mars_pano', 'Jezero crater, Mars, seen by the Perseverance rover, February 2021', rect=[0, 571, 1920, 509], mask='t', b=.8, capL=True))
ra(11, 'home', unset=['limb'], bg=BG('limb_rays', "Sunrise on the Earth's limb, from the Space Station, April 2019", rect=[0, 560, 1920, 520], mask='t', b=1.0, pos='50% 52%', zoom=[1.0, 1.0], capL=True, capY=1010))
ra(11, 'tw', drop=['swarm'], add=[photo('rosa', at=0, x=70, y=250, w=660, h=440, cap="Solar arrays in orbit: the Space Station's, March 2026", capS=22)])
ra(11, 'bet', drop=['photo'], add=[cap('sx_mars_b', at=4.5, x=1200, y=250, w=660, cap='spacex.com · the Mars page')])
ra(11, 'sentence', drop=['veh'], bg=BGS('sx_ss_a', f'spacex.com/vehicles/starship · {SXD}', rect=[1500, 0, 420, 1080], mask='l', b=.92, pos='62% 50%'))
if hc('sx_ss_b_stack'): ra(11, 'both11', bg=None, add=[cap('sx_ss_b_stack', at=.3, x=1370, y=230, w=480, cap=f'spacex.com/vehicles/starship · {SXD}')])
# ---- people: the photographs Gio supplied on 20 Nov (provenance in h1/photos.json). Each scene gets the one nearest its own year; a photo from another year says so.
EM, GS, HK = 'Elon Musk', 'Gwynne Shotwell', 'Hans Koenigsmann'
for _n, _s, _ph, _note in [(1, 'kaput', 'p_musk_14', 'photo: 2014'), (1, 'musk01', 'p_musk_14w', 'photo: 2014'), (2, 'worst', 'p_musk_14', None), (4, 'right', 'p_musk_14w', 'photo: 2014'), (6, 'rev', 'p_musk_14', 'photo: 2014'),
                           (7, 'oneway', 'p_musk_19', 'photo: 2019'), (7, 'feud', 'p_musk_18', 'photo: 2018'), (10, 'why', 'p_musk_19', 'photo: 2019'), (11, 'trillion', 'p_musk_18', 'photo: 2018'), (11, 'remove', 'p_musk_19', 'photo: 2019')]: ra(_n, _s, faces={EM: (_ph, _note)})
for _n, _s, _ph, _note in [(1, 'shotwell', 'p_shotwell_13', 'photo: 2013'), (3, 'pres', 'p_shotwell_a', None), (4, 'sure', 'p_shotwell_13', 'photo: 2013'), (8, 'carrier', 'p_shotwell_a', None)]: ra(_n, _s, faces={GS: (_ph, _note)})
for _n, _s, _ph in [(1, 'seven', 'p_koenigsmann_a'), (2, 'heart', 'p_koenigsmann_b'), (4, 'step', 'p_koenigsmann_a')]: ra(_n, _s, faces={HK: (_ph, None)})
# ---- fourth pass (20 Nov, night): "more real pictures", and bigger. Each of these is a photograph not used anywhere else in the film; a drawn diagram gives way where the real thing was photographed.
ra(4, 'grab', drop=['arm'], move={'comm': dict(x=1030, y=360, w=830, s=62)}, bg=BG('dragon_namib', 'Dragon closes on the station over the Namib Desert, 25 May 2012', rect=[0, 0, 1080, 1080], mask='r', b=.9, capL=True))
ra(5, 'eleven', bg=BG('fh_stp2', 'A Falcon Heavy climbs out on a Defense Department mission, 25 June 2019', rect=[1020, 0, 900, 1080], mask='l', b=1.0, pos='96% 50%', zoom=[1.3, 1.2]))
ra(6, 'people', move={'shot': dict(x=930, y=270, w=900)}, bg=BG('demo1_approach', 'A Crew Dragon, without a crew, approaches the Space Station, 3 March 2019', rect=[0, 0, 1040, 1080], mask='r', b=.95, capL=True))
ra(7, 'firsts', bg=BG('demo2_launch', 'Liftoff from pad 39A, 30 May 2020', rect=[1200, 0, 720, 1080], mask='l', b=.9))
ra(7, 'jun5', move={'clock': dict(cx=False, x=130, y=400, s=200)}, bg=BG('dragon_milky', 'A Crew Dragon docked to the Space Station, June 2024', b=.8, pos='0% 50%', zoom=[1.0, 1.06]))
ra(7, 'overrun', drop=['deal'], bg=BG('starliner_iss', "Boeing's Starliner docked to the Space Station, July 2024", rect=[960, 0, 960, 1080], mask='l', b=.9, pos='50% 30%'))
ra(7, 'n19', rm=['endeavour_app'], drop=['photo'], add=[photo('two_dragons', at=2.0, x=1330, y=30, w=440, h=320, pos='50% 40%', cap='Two Dragons docked to the station at once, June 2023', capS=22)])
ra(7, 'n50', move={'photo': dict(y=60, h=400)}, add=[photo('crew1_splash', at=['more', -.2], x=1180, y=600, w=620, h=300, cap='The recovery ship at a night splashdown, 2 May 2021', capS=22)])
ra(7, 'afternoon', rm=['sx_dragon'], add=[photo('demo2_pad', at=.1, x=170, y=110, w=520, h=760, pos='50% 40%', cap='Falcon 9 and Crew Dragon on pad 39A, May 2020', capS=22)])
ra(8, 'n9600', bg=BG('night_bosporus', 'City lights where Europe meets Asia, from the Space Station, March 2020', rect=[860, 0, 1060, 1080], mask='l', b=.85))
ra(8, 'seventy', bg=BG('seattle', 'Seattle, from the Space Station, June 2026', b=.42))
ra(8, 'phone', bg=BG('airglow_lights', 'City lights of the eastern United States, from the Space Station, October 2025', b=.45))
ra(8, 'deadline', bg=BG('f9_night14', 'A Falcon 9 climbs out of Cape Canaveral at night, September 2014', b=.7, pos='50% 100%', zoom=[1.0, 1.0]))
ra(9, 'refuel', move={'t': dict(x=1000, y=70), 'flag': dict(x=1010, y=880)}, bg=BG('orion_moon', "The far side of the Moon from NASA's Orion capsule, November 2022", rect=[900, 0, 1020, 1080], mask='l', b=.8, pos='100% 50%'))
ra(9, 'windows', bg=BG('jezero_delta', 'Jezero crater, Mars, seen by the Perseverance rover', rect=[0, 760, 1920, 320], mask='t', b=.85, pos='50% 0%', zoom=[1.0, 1.0], capL=True, capY=20))
ra(6, 'sea', bg=BG('cape_orbit', 'Cape Canaveral and the Atlantic, from the Space Station, August 2023', b=.36))
# one Falcon 1 liftoff photograph exists in the pack: it is shown once, at the liftoff it shows (3:sep4), and nowhere else
ra(1, 'price', bg=None)
ra(3, 'count', bg=None)
ra(11, 'booster', bg=BG('gulf_glint', 'The Gulf of Mexico, from the Space Station, January 2019', b=.42))
# the darkest full-frame backdrops come up a little, so each reads as a photograph and not as a tint
for _x in R.values():
    _b = _x.get('bg')
    if isinstance(_b, dict) and not _b.get('rect') and not _b.get('over') and (_b.get('b') or .46) < .44: _b['b'] = round(min(.46, _b.get('b', .46) + .1), 2)

R[(6, 'once')]['bg']['b'] = .4      # the label top left sits on the pad's steelwork: this one stays a touch darker
R[(7, 'oneway')]['bg']['b'] = .36   # a bright sky: at .46 it turned the whole frame to haze

EDK = ('zveil', 'zpair', 'zphoto', 'zdate', 'znum', 'zshot', 'zwho', 'zline', 'zwords', 'zlist')
def apply(PARTS):
    seen = set()
    for n, scs in PARTS.items():
        for sc in scs:
            k = (n, sc['name'])
            if k not in R or k in seen: continue
            if any(e['k'] in EDK for e in sc['props'].get('els', [])): seen.add(k); continue      # a scene already written in the editorial grammar carries its own real material
            seen.add(k); x = R[k]; p = sc['props']
            if x['drop']: p['els'] = [e for e in p['els'] if e['k'] not in x['drop']]
            for i, e in enumerate(p['els']):
                if e['k'] == 'photo' and e['src'] in (x.get('swap') or {}):
                    new, what = x['swap'][e['src']]; keep = {q: e[q] for q in ('at', 'capS', 'pos', 'fit', 'brackets', 'zoom') if q in e}
                    p['els'][i] = photo(new, x=e['x'], y=e['y'], w=e['w'], h=e['h'], cap=what, **keep)
            for e in p['els']:
                if e['k'] in (x.get('move') or {}): e.update(x['move'][e['k']])
            for q in x.get('unset') or (): p.pop(q, None)
            for e in p['els']:
                if e['k'] in ('face', 'badge') and e.get('name') in (x.get('faces') or {}):
                    ph, note = x['faces'][e['name']]
                    if have(ph): e.pop('ini', None); e.update(photo=ph, pos='50% 30%', **({'note': note} if note else {}))
            if x['bg'] is not None:
                p['bg'] = g = dict(x['bg'])
                if g.get('cap') and p.get('src') and not g.get('capY'):      # a photo caption that would run into the source line sits one line higher
                    capw, srcw = len(g['cap']) * 13.2, len(p['src']) * 11.9
                    if (g.get('capX', 60) < 90 + srcw) if (g.get('capX') is not None or g.get('capL')) else (90 + srcw > 1860 - capw): g['capY'] = 74
            p['els'] = list(p['els']) + x['add']; sc['snd'] = list(sc['snd']) + auto_snd(x['add'])
    miss = set(R) - seen; assert not miss, f'real.py names scenes that do not exist: {miss}'

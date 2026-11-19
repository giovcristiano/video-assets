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

def apply(PARTS):
    seen = set()
    for n, scs in PARTS.items():
        for sc in scs:
            k = (n, sc['name'])
            if k not in R or k in seen: continue
            seen.add(k); x = R[k]; p = sc['props']
            if x['drop']: p['els'] = [e for e in p['els'] if e['k'] not in x['drop']]
            if x['bg'] is not None: p['bg'] = x['bg']
            p['els'] = list(p['els']) + x['add']; sc['snd'] = list(sc['snd']) + auto_snd(x['add'])
    miss = set(R) - seen; assert not miss, f'real.py names scenes that do not exist: {miss}'

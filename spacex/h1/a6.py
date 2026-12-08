"""Sixth pass (21 Nov 2026, after Gio watched the editorial cut): "we pushed to the other extreme, it's just quotes and words on a screen. The animations
UNIQUE to SpaceX weren't bad: the rocket breaking, the snap, the 165 kg, the Falcon ones. The bad was five pictures at once and the AI-looking buttons."
So the film's own animations are back, each one alone in the frame, with quiet labels: the rockets as line drawings, the flight arcs, the stages
separating, the strut snapping, the engines, the cores, the tower catching the booster. Nothing generic comes back: no stamps, no tiles, no gauges
round the frame, no logo cards, no checklist, no webcast strip. The specs are last night's (h1/old_anim.json), re-placed so each stands alone."""
import json, os, copy
from ed5 import *
O = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'old_anim.json')))
NOH = 'NASA oral history, 15 January 2013'
def old(key, k, i=0, **over):
    e = copy.deepcopy([x for x in O[key] if x['k'] == k][i]); e.update(over); return e

# ---- chapter 1
e(1, 'sats', [old('1:sats', 'swarm', x=150, y=130, size=820),
  Z('znum', dx=440, cap='about', text='3 {{in}} 4', s=230, at=['three', -.25], sub='of the active, steerable satellites\nin orbit are its own', subAt=['own', -1.4])], flat=False)
e(1, 'three', [Z('zdate', top='Eighteen years earlier', text='2008', s=230, at=.2, out=['three', -.8]),
  t('Falcon 1: three rockets launched', 140, at=['three', -.6], s=44, c='sub'),
  old('1:three', 'tries', x=340, y=250, items=[dict(label='Flight 1', sub='March 2006', at=['three', -.5], d=1.0, hgt=.42), dict(label='Flight 2', sub='March 2007', at=['three', .1], d=1.1, hgt=.8), dict(label='Flight 3', sub='August 2008', at=['three', .8], d=1.1, hgt=.66)]),
  t('all three lost', 900, at=['lost', .1], s=56)], flat=False)
e(1, 'oasis', [ph('mars_clouds', 0, 'The first plan', 'one small robotic greenhouse, one plant', what="Mars, photographed by NASA's Curiosity rover, 2021", pos='50% 62%', zoom=[1.04, 1.12], labAt=['green', -.5], b=.55),
  old('1:oasis', 'oasis', x=560, y=110, w=800)])
e(1, 'mueller', [old('1:mueller', 'engines', x=250, y=250, size=580, label=None),
  Z('zwho', dx=330, top='the engine: Merlin, designed in-house', name='Tom Mueller', role='propulsion · formerly an engineer at TRW', at=['tom', -.4])], flat=False)
e(1, 'price', [old('1:price', 'veh', x=330, y=130, h=820),
  t('Falcon 1', 330, at=['f1', -.1], x=560, s=150, w=700, out=['six', -.75]), t('21 metres, two stages, one small satellite', 530, at=['prom', -.2], x=566, s=38, c='sub', out=['six', -.75]),
  Z('znum', dx=250, cap='the promised price of a launch', text='$6.9[[M]]', s=250, at=['six', -.4], sub='the competition: about $30M', subAt=['thirty', -.4], bar={'frac': .23, 'at': ['six', 0], 'd': 1.0, 'label': 'Falcon 1', 'rest': 'the competition', 'w': 760})], flat=False)

# ---- chapter 2
e(2, 'flight1', [Z('zdate', top='Falcon 1, flight one', text='March [[24]] 2006', at=.15, out=['f1', .5]),
  old('2:flight1', 'profile', x=420, y=200, out=['falls', 1.5], clockAt=None, tfail=None, ev=[dict(u=0., at=['f1', .9], label='Omelek', side='below'), dict(u=.42, at=['fire', .3], label='Fire above the engine', sub='about 25 seconds after liftoff', c='red', side='left', dy=-78)]),
  zc('sp_f1a', ['falls', 1.7], w=1380, cap='Space.com, March 2006')], flat=False, fit=[1.2, 170, 10])
e(2, 'flight3', [Z('zdate', top='Falcon 1, flight three', text='August [[2]] 2008', at=.15, out=['job', -.45]),
  old('2:flight3', 'staging', x=800, y=110)], flat=False, fit=1.12)

# ---- chapter 3
e(3, 'engine', [zc('space_timing', .3, marks=[('t', ['re', -1.2])], w=1380, cap='Space.com, August 2008', out=['re', -.6]),
  old('3:engine', 'engines', x=670, y=170, size=580), t('a new engine: still pushing after shutdown', 850, at=['push', -.2], s=46, c='sub')], flat=False)
e(3, 'gap', [old('3:gap', 'gap', x=250, y=210, moveAt=['fix', .2], out=['words', -.55]),
  t('“a second or two more”', 800, at=['two', -.5], s=64, out=['words', -.55]), t('what would have saved the rocket, Musk tells reporters', 892, at=['two', .6], s=32, c='sub', out=['words', -.55]),
  zc('koe_number', ['words', -.35], marks=[('one', ['num', -.3])], w=1700, cap='Hans Koenigsmann, ' + NOH)], flat=False, fit=[1.14, 0, 30])
e(3, 'crumple', [old('3:crumple', 'crumple', x=330, y=330, out=['weeks', -.95]),
  Z('znum', cap='repaired on the island in about', text='2 [[weeks]]', s=240, capAt=['weeks', -.75], at=['weeks', -.5])], flat=False, fit=1.3)
e(3, 'ratsat', [old('3:ratsat', 'veh', x=520, y=110, h=840),
  Z('znum', dx=320, cap='no customer on board this time, just', to=165, unit=' kg', s=240, capAt=.3, at=['kg', -.5], dur=.9, sub='of dead weight · the team calls it [[Ratsat]]', subAt=['dead', -.2])], flat=False)
e(3, 'sep4', [ph('f1_launch', 0, 'Falcon 1, flight four', 'Omelek Island, 28 September 2008', what='Falcon 1 lifts off from Omelek Island', pos='50% 30%', org='72% 30%', zoom=[1.04, 1.2], labAt=.3, out=['burn', -.6]),
  old('3:sep4', 'staging', x=800, y=110, at=['burn', -.45])])
e(3, 'orbit', [old('3:orbit', 'orbit', x=560, y=70, size=800), t('the first privately built liquid-fuelled rocket to reach orbit', 950, at=['first', -.3], s=40, c='sub')], flat=False)
e(3, 'never', [old('3:never', 'lineup', x=440, y=90), t('the rocket NASA has just hired', 420, at=['hired', -.3], x=1060, s=46, c='sub'), t('has never flown', 490, at=['flown', -.5], x=1060, s=84, w=700)], flat=False)

# ---- chapter 4
e(4, 'f9first', [ph('f9_hangar', 0, 'June 2010', 'Falcon 9 flies for the first time', what="A Falcon 9 first stage in SpaceX's hangar at Cape Canaveral, 2012", zoom=[1.03, 1.12], labAt=.25, subAt=['flies', -.3], out=['flies', .5]),
  old('4:f9first', 'engines', x=640, y=150, size=640, at=['flies', .7], lit=['works', -.6]), t('nine Merlin engines', 870, at=['flies', 1.0], s=44, c='sub')])

# ---- chapter 5
import e5 as _e5; SXC = _e5.SXC
e(5, 'cores', [ph('delta_core', 0, year='2013', yearAt=.3, what='A Delta IV rocket core, Cape Canaveral, 2017', zoom=[1.03, 1.12], out=['n', -.8]),
  old('5:cores', 'cores', x=170, y=300), t('36 rocket cores, one deal', 800, at=['n', -.2], s=60), t('nobody else is invited to bid', 890, at=['bid', -.4], s=38, c='sub')])
e(5, 'inhouse', [old('5:inhouse', 'exploded', x=700, y=80, out=['again', -.45]), t('made in its own factory', 480, at=['makes', .9], x=1130, s=46, c='sub', out=['again', -.45]),
  zc('koe_parts', ['again', -.2], marks=[('parts', ['build', -.2])], w=1700, cap='Hans Koenigsmann, ' + NOH)], flat=False)
e(5, 'eleven', [ph('fh_stp2', 0, year='2025', yearAt=['y', -.3], what='A Falcon Heavy climbs out on a Defense Department mission, 25 June 2019', pos='96% 50%', zoom=[1.02, 1.1], out=['n', -1.0]),
  old('5:eleven', 'cores', x=192, y=300), t('11 of 12 missions', 800, at=['n', -.1], s=60), t("in the Pentagon's main launch programme", 890, at=['pent', -.4], s=38, c='sub')])
e(5, 'after', [Z('zdate', top='back in', text='2015', s=240, at=.2, out=['bold', -.95]), old('5:after', 'profile', x=385, y=190)], flat=False)

# ---- chapter 6
e(6, 'sea', [old('6:sea', 'profile', x=250, y=200)], flat=False)
e(6, 'plan', [old('6:plan', 'profile', x=250, y=200)], flat=False)
e(6, 'crs7', [Z('zdate', text='June [[28]] 2015', at=['date', -.3], out=['cargo', -1.05]), old('6:crs7', 'profile', x=420, y=170, ev=[dict(u=.62, at=['breaks', .2], label='Breaks apart', sub='less than three minutes in', c='#ff5b4d', side='left', dy=-74)])], flat=False, fit=1.2)
e(6, 'strut', [t('the likely cause: a single faulty steel strut', 152, at=.3, s=38, c='sub', out=['six', -.95]), old('6:strut', 'strut', x=410, y=200, out=['six', -.95]),
  Z('znum', cap='the next Falcon 9 does not fly for', text='6 [[months]]', s=240, capAt=['six', -.75], at=['six', -.4])], flat=False, fit=[1.2, 0, 30])
e(6, 'bezos', [t('New Shepard', 150, at=['blue', -.2], x=250, s=60, w=700), t('Blue Origin, November 2015 · straight up and down', 232, at=['month', -.2], x=252, s=28, c='sub'), old('6:bezos', 'profile', 0, x=250, y=330, ev=[dict(u=1, at=['up', .1], label='space, briefly', side='left')]),
  t('Falcon 9', 150, at=['this', -.2], x=1010, s=60, w=700), t('SpaceX, December 2015 · on its way to orbit', 232, at=['this', .2], x=1012, s=28, c='sub'), old('6:bezos', 'profile', 1, x=1010, y=330)], flat=False)
e(6, 'helium', [old('6:helium', 'strut', x=390, y=160)], flat=False, fit=1.15)

# ---- chapter 8
e(8, 'swarm0', [old('8:swarm0', 'swarm', x=150, y=120, size=840), t('thousands of small satellites', 400, at=['thou', -.2], x=1070, s=50), t('in low orbit', 480, at=['low', -.2], x=1070, s=42, c='sub'), t('internet, anywhere on Earth', 540, at=['net', -.2], x=1070, s=42, c='sub')], flat=False)
e(8, 'tintin', [Z('zdate', text='February [[2018]]', sub='two test satellites', at=.15, subAt=['two', -.2], out=['a', -1.0]),
  old('8:tintin', 'sat', 0, x=250, y=400), old('8:tintin', 'sat', 1, x=1110, y=400)], flat=False)
e(8, 'sixty', [Z('zdate', text='May [[2019]]', at=['may', -.3], out=['one', -.6]), old('8:sixty', 'stack', x=760, y=100)], flat=False)
e(8, 'n9600', [old('8:n9600', 'swarm', x=120, y=90, size=900), Z('znum', dx=450, cap='Starlink satellites in orbit: roughly', to=9600, s=230, capAt=.2, at=['n', -.35], dur=1.0)], flat=False)

# ---- chapter 9
e(9, 'starship', [ph('sxs_v3', 0, 'Starship', what='Starship on the pad at Starbase', zoom=[1.02, 1.12], labAt=['name', -.3], out=['tall', -.6]),
  old('9:starship', 'lineup', x=560, y=70, out=['both', -.55]), t('122 metres tall', 380, at=['tall', -.2], x=1150, s=70, w=700, out=['both', -.55]), t('the largest rocket ever flown', 480, at=['big', -.3], x=1152, s=40, c='sub', out=['both', -.55]),
  page('sx_ss_d', ['both', -.45], SXC, zoom=[1.0, 1.06], vig=.4)])
e(9, 'refuel', [ph('orion_moon', 0, 'The catch', what="The far side of the Moon from NASA's Orion capsule, November 2022", zoom=[1.03, 1.12], labAt=['catch', .3], out=['ref', -.75]),
  old('9:refuel', 'refuel', x=560, y=150), t('Starship has to be refuelled in orbit, ship to ship', 860, at=['ref', -.2], s=42), t('no vehicle has ever demonstrated it', 930, at=['never', -.3], s=36, c='sub')], fit=[1.08, 0, -20])
e(9, 'f1s', [Z('zdate', top='Starship, flight one', text='April [[20]] 2023', at=.15, out=['lift', -.9]), old('9:f1s', 'profile', x=420, y=170, ev=[dict(u=.5, at=['exp', .2], label='Lost', sub='minutes after liftoff', c='#ff5b4d', side='left', dy=-74)])], flat=False, fit=[1.2, 150, 0])
e(9, 'catch5', [Z('zdate', top='Starship, flight five', text='October [[13]] 2024', at=['five', -.3], out=['seven', -.45]),
  old('9:catch5', 'catch', x=780, y=70, label=None), t('seven minutes after liftoff', 420, at=['seven', .2], x=1180, s=40, c='sub'), t('70 metres of booster', 480, at=['m', -.3], x=1180, s=64, w=700), t('caught by the tower', 570, at=['catch', .4], x=1180, s=48)], flat=False)
e(9, 'magic', [page('sx_ss_c', 0, SXC, zoom=[1.86, 1.98], org='50% 100%', vig=.45, out=['kid', -.6]),
  Z('zwords', top="on SpaceX's own broadcast", text='“Are you kidding me? … That looked like [[magic]].”', s=84, at=['kid', -.45], by='Dan Huot, 13 October 2024', byAt=['magic', .5])])
e(9, 'windows', [t('his reasoning: orbital mechanics', 200, at=['mech', -.3], s=44, c='sub'), old('9:windows', 'windows', x=250, y=340)], note="Musk's figures.", flat=False)

# ---- chapter 11
e(11, 'booster', [old('11:booster', 'profile', x=250, y=220), t('its computers abort the catch', 540, at=['abort', -.3], x=470, wd=780, align='center', s=46), t('the booster goes out to sea, and explodes', 614, at=['sea', -.2], x=470, wd=780, align='center', s=32, c='sub')], flat=False)

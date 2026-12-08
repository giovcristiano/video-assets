"""Chapter 3, One Number, in the editorial kinds."""
from ed5 import *
NOH = 'NASA oral history, 15 January 2013'
e(3, 'engine', [zc('space_timing', .3, marks=[('t', ['push', -.3])], w=1380, cap='Space.com, August 2008')], flat=False)
e(3, 'gap', [Z('znum', cap='between engine shutdown and stage separation', text='1.5 [[seconds]]', s=230, capAt=.3, at=['half', -.6], sub='not long enough', subAt=['long', -.3], out=['two', -.9]),
  Z('zwords', text='“a second or two more”', s=110, at=['two', -.7], by='what would have saved the rocket, Musk tells reporters', byAt=['two', .9], out=['words', -.5]),
  zc('koe_number', ['words', -.35], marks=[('one', ['num', -.3])], w=1700, cap='Hans Koenigsmann, ' + NOH)], flat=False)
e(3, 'c17', [], map=KEEP)
e(3, 'crumple', [Z('znum', cap='damaged on the way by the change in air pressure · repaired on the island in about', text='2 [[weeks]]', s=240, capAt=.3, at=['weeks', -.5])], flat=False)
e(3, 'ratsat', [Z('znum', cap='no customer on board this time, just', to=165, unit=' kg', s=270, capAt=.3, at=['kg', -.5], dur=.9, sub='of dead weight · the team calls it [[Ratsat]]', subAt=['dead', -.2])], flat=False)
e(3, 'count', [Z('zdate', top='Falcon 1, flight four', text='September [[28]] 2008', at=.15, sub='the smoothest countdown of them all, Musk will say', subAt=['smooth', -.3])], flat=False)
e(3, 'sep4', [ph('f1_launch', 0, 'Falcon 1, flight four', 'Omelek Island, 28 September 2008', what='Falcon 1 lifts off from Omelek Island', pos='50% 30%', org='72% 30%', zoom=[1.04, 1.2], labAt=.3)], enter='fade')
e(3, 'orbit', [zc('space_f1', .2, w=1400, cap='Space.com, 28 September 2008')], flat=False)
e(3, 'charm', [Z('zwords', text='“As the saying goes, the fourth time’s the [[charm]].”', s=80, at=['tells', .5], by='Elon Musk, to his employees', byAt=['charm', .5], out=['best', -.9]),
  Z('zwords', text='“This is one of the [[best days]] of my life.”', s=88, at=['best', -.7], by='Elon Musk, to his employees')], flat=False)
e(3, 'kimbal', [Z('zwho', top='mission control, 28 September 2008', name='Kimbal Musk', role="Elon's brother", quote='“Everyone burst into [[tears]].”', at=.15, quoteAt=['tears', -.5])], flat=False)
e(3, 'alive', [Z('zlist', title='SpaceX, autumn 2008', w=900, s=50, at=.25, items=[dict(text='Orbit', note='reached', at=.4), dict(text='A customer big enough', note='none yet', at=['cust', -.2])])], flat=False)
e(3, 'crs', [Z('zdate', text='December [[23]] 2008', at=['date', -.1], out=['nasa', -.5]),
  ph('iss', ['nasa', -.4], 'The International Space Station', 'twelve cargo flights, awarded by NASA', what='The International Space Station, 2021', zoom=[1.02, 1.1], labAt=['twelve', -.3], out=['worth', -.6]),
  Z('znum', cap='a contract worth up to', pre='$', to=1.6, dec=1, unit='B', at=['worth', -.3], dur=1.1, sub='Commercial Resupply Services')])
e(3, 'rival', [Z('zlist', title='the rival bid: the PlanetSpace team', w=900, s=54, at=.2, items=[dict(text='Boeing', at=['boe', -.15]), dict(text='Lockheed Martin', at=['lock', -.1])], out=['lost', -.45]),
  zc('sp_crs', ['lost', -.35], w=1400, cap='Space.com, December 2008')], flat=False)
e(3, 'loveyou', [Z('zwords', top='when NASA called', text='“I [[love]] you guys.”', s=128, wt=700, at=.3, textAt=['love', -.5], by='Elon Musk, as he told CBS in 2014', byAt=['love', .6])], flat=False)
e(3, 'xmas', [Z('zdate', top='the next day', text='December [[24]] 2008', at=.15, sub="Tesla's funding round closes, with hours to spare", subAt=['round', -.2])], flat=False)
e(3, 'pres', [Z('zwho', photo='p_shotwell_a', pos='50% 20%', name='Gwynne Shotwell', role='president of SpaceX', at=.1, nameAt=['pres', -.5])], flat=False)
e(3, 'never', [ph('slc40_2009', 0, 'Falcon 9', 'the rocket NASA has just hired has never flown', what='Its launch pad at Cape Canaveral, 2009', zoom=[1.03, 1.12], labAt=['f9', -.3], subAt=['flown', -.5])], enter='fade')

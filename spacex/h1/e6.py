"""Chapter 6, The Landing, in the editorial kinds."""
from ed5 import *
SXC = 'spacex.com, November 2026'; S1 = "SpaceX's own prospectus, May 2026"
e(6, 'once', [ph('soyuz', 0, 'For nearly sixty years', 'almost every rocket that reached orbit was used exactly once', what='The Soyuz launch pad, Baikonur, 2018', zoom=[1.03, 1.12], labAt=['sixty', -.4], subAt=['orbit', -.3])], enter='fade')
e(6, 'sea', [ph('cape_orbit', 0, 'The first stage', 'burns for a few minutes, then falls into the sea', what='Cape Canaveral and the Atlantic, from the Space Station, August 2023', zoom=[1.1, 1.02], labAt=['first', -.3], subAt=['burn', -.2])])
e(6, 'airliner', [], map=KEEP)
e(6, 'plan', [ph('booster_lz', 0, 'The plan', 'fly the first stage back, and land it standing up', what='A Falcon 9 booster comes in to land, 28 September 2024', zoom=[1.03, 1.14], labAt=['plan', -.3], subAt=['back', -.2])], enter='fade')
e(6, 'crs7', [Z('zdate', text='June [[28]] 2015', at=['date', -.3], out=['cargo', -.4]), zc('sp_crs7', ['cargo', -.25], w=1400, cap='Space.com, June 2015')], flat=False)
e(6, 'strut', [Z('znum', cap='the likely cause: one faulty steel strut · the next Falcon 9 does not fly for', text='6 [[months]]', s=240, capAt=.3, at=['six', -.4])], flat=False)
e(6, 'dec21', [Z('zdate', text='December [[21]] 2015', sub='eleven satellites delivered', at=.15, subAt=['sat', -.2], out=['turn', -.35]),
  ph('lz1', ['turn', -.25], 'Landed', 'upright, at Cape Canaveral', what='A Falcon 9 booster coming down at Landing Zone 1 (a later flight, 2024)', zoom=[1.02, 1.12], labAt=['lands', -.2], subAt=['cape', -.3])])
e(6, 'rev', [zc('space_land', .15, w=1400, cap='Space.com, 21 December 2015', out=['noone', -.55]),
  Z('zwords', text='“No one has ever brought an orbital class booster back [[intact]].”', s=80, at=['noone', -.4], by='Elon Musk, 21 December 2015', byAt=['intact', .4])], flat=False)
e(6, 'bezos', [Z('zline', w=900, ls=66, ss=30, at=.2, items=[dict(label='New Shepard', sub='Blue Origin, November 2015 · straight up and down', at=['blue', -.2]), dict(label='Falcon 9', sub='SpaceX, December 2015 · on its way to orbit', at=['this', -.2])])], flat=False)
e(6, 'ocisly', [Z('zdate', text='April [[2016]]', at=.15, out=['ship', -.45]), zc('sp_sea', ['ship', -.3], w=1400, cap='Space.com, April 2016', out=['name', -.8]),
  Z('zwords', top='the ship: a robotic barge called', text='Of Course I Still Love You', s=100, at=['name', -.65])], flat=False)
e(6, 'amos', [ph('f9_2012', 0, 'September 2016', 'a Falcon 9 explodes on the pad during a routine fuelling test', what='A Falcon 9 on the same pad, Launch Complex 40, May 2012', zoom=[1.03, 1.12], labAt=['sep', -.3], subAt=['exp', -.3], out=['sat', -.3]),
  zc('sp_amos', ['fuel', .3], w=1400, veil=.6, cap='Space.com, September 2016', out=['sat', -.3]),
  Z('znum', cap='it takes with it a satellite worth', pre='$', to=300, unit='M', at=['sat', .2], dur=1.0, sub='one that Facebook had planned to use to bring internet to Africa', subAt=['fb', -.3])])
e(6, 'helium', [zc('sp_helium', .15, w=1400, cap='Space.com, September 2016')], flat=False)
e(6, 'reflight', [Z('zdate', text='March [[30]] 2017', at=.15, out=['boost', -.3]), zc('sp_reuse', ['boost', -.15], w=1400, cap='Space.com, March 2017')], flat=False)
e(6, 'heavy', [page('sx_fh', 0, SXC, zoom=[1.0, 1.07], vig=.4, out=['road', -.4]),
  ph('fh_landing', ['road', -.5], 'Falcon Heavy, 6 February 2018', 'test payload: a Tesla Roadster, with a dummy called Starman at the wheel', what='Two Falcon Heavy boosters coming home together, 6 February 2018', pos='50% 45%', zoom=[1.02, 1.12], labAt=['road', -.1], subAt=['road', .3])], enter='fade')
e(6, 'n530', [Z('zdate', top='what reuse did', text='March [[2026]]', at=['mar', -.5], out=['n', -.8]),
  Z('znum', cap='booster landings', to=530, unit='+', at=['n', -.6], dur=1.4, sub='one of them has flown [[34]] missions', subAt=['m', -.6])], flat=False)
e(6, 'fleet', [ph('pad39a_air', 0, '24 boosters', 'each cleared to fly 40 times', what="SpaceX's pad 39A at Kennedy Space Center, January 2021", zoom=[1.03, 1.12], labAt=['fleet', -.3], subAt=['forty', -.6])], enter='fade')
e(6, 'log', [Z('znum', cap='of roughly 650 launches, more than', to=540, unit='+', capAt=.2, at=['re', -.5], dur=1.2, sub='were on a rocket that had flown before', subAt=['flown', -.6], bar={'frac': .83, 'at': ['re', -.2], 'd': 1.2})], flat=False)
e(6, 'rate', [ph('f9_tess', 0, what='A Falcon 9 lifts off, April 2018', b=.36, vig=.8, pos='50% 34%', zoom=[1.02, 1.1]),
  Z('znum', cap="the whole world's commercial launches in a year, before Falcon 9", text='25–35', s=250, capAt=['world', -.4], at=['old', -.4], out=['y', -.5]),
  Z('znum', cap='SpaceX alone, 2025', to=165, s=300, capAt=['y', -.3], at=['new', -.5], dur=1.0)])
e(6, 'c85', [zc('s1_85', .2, marks=[('pct', ['pct', -.3])], w=1640, cap=S1)], flat=False)
e(6, 'people', [page('sx_dr_c', 0, SXC + ': the seats inside Dragon', zoom=[2.2, 2.3], org='50% 86%', vig=.5)], enter='fade')

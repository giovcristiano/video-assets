"""Chapter 9, Starship, in the editorial kinds."""
from ed5 import *
SXC = 'spacex.com, November 2026'; S1 = "SpaceX's own prospectus, May 2026"
e(9, 'means', [page('sx_mars', 0, SXC, zoom=[1.0, 1.07], vig=.4)], enter='fade')
e(9, 'promise', [Z('znum', cap='in 2016, Musk says the first people could land on Mars as early as', text='2024', s=280, capAt=.3, at=['by', -.1])], flat=False)
e(9, 'starship', [ph('sxs_v3', 0, 'Starship', '122 metres tall · the largest rocket ever flown', what='Starship on the pad at Starbase', zoom=[1.02, 1.12], labAt=['name', -.3], subAt=['tall', -.3], out=['both', -.5]),
  page('sx_ss_d', ['both', -.6], SXC, zoom=[1.0, 1.06], vig=.4)], enter='fade')
e(9, 'starbase', [ph('starship_plume', 0, 'Starbase, Texas', 'where SpaceX builds it', what="Starship's sixth launch from Starbase, seen from the Space Station, 19 November 2024", zoom=[1.1, 1.02], labAt=['tex', -.4], subAt=['sb', -.3])])
e(9, 'hls', [ph('moon_limb', 0, what="The Moon's far side, photographed by Artemis II, April 2026", b=.42, vig=.8, zoom=[1.02, 1.1]),
  zc('nasa_hls_head', .25, marks=[('pick', ['pick', -.2])], w=1400, cap='NASA news release, 16 April 2021', out=['amt', -.95]),
  Z('znum', cap='the contract', pre='$', to=2.9, dec=1, unit='B', at=['amt', -.5], dur=1.0)], enter='fade')
e(9, 'refuel', [ph('orion_moon', 0, 'The catch', 'Starship has to be refuelled in orbit, ship to ship · no vehicle has ever demonstrated it', what="The far side of the Moon from NASA's Orion capsule, November 2022", zoom=[1.03, 1.12], labAt=['catch', .3], subAt=['ref', -.3])], enter='fade')
e(9, 'protest', [zc('gao_protest', .2, w=1500, cap='US Government Accountability Office, 30 July 2021')], flat=False)
e(9, 'f1s', [Z('zdate', text='April [[20]] 2023', at=.15, out=['lift', -.35]), zc('sp_ss1', ['lift', -.2], w=1400, cap='Space.com, April 2023')], flat=False)
e(9, 'method', [zc('s1_fail', .3, marks=[('a', ['no', -.2]), ('b', ['fail', -.4])], w=1640, cap=S1)], flat=False)
e(9, 'f234', [Z('zline', w=1240, ls=60, ss=29, cap='Starship test flights', at=.15, items=[dict(label='Flight 2', sub='', at=.25, badAt=.6, bad='lost in space'), dict(label='Flight 3', sub='', at=['three', -.3], badAt=['three', .2], bad='breaks up on re-entry'),
  dict(label='Flight 4', sub='splashes down in the Indian Ocean', at=['four', -.3])])], flat=False)
e(9, 'catch5', [Z('zdate', top='Starship, flight five', text='October [[13]] 2024', at=['five', -.3], out=['seven', -.45]),
  page('sx_ss_c', ['seven', -.35], SXC, zoom=[1.86, 1.98], org='50% 100%', vig=.45, label='The tower catches the booster', sub='70 metres of it, seven minutes after liftoff', labAt=['tower', -.2], subAt=['m', -.3])])
e(9, 'magic', [Z('zwords', top="on SpaceX's own broadcast", text='“Are you kidding me? … That looked like [[magic]].”', s=84, at=.3, textAt=['kid', -.3], by='Dan Huot, 13 October 2024', byAt=['magic', .5])], flat=False)
e(9, 'y2025', [ph('turks', ['turks', -.3], 'Turks and Caicos Islands', 'debris from flight seven falls here', what='Turks and Caicos, from the Space Station, 2014', pos='50% 50%', zoom=[1.02, 1.1], labAt=['turks', 0], out=['eight', -.4]),
  Z('zwords', veil=.84, text='“a minor setback”', s=110, at=['minor', -.3], by='Elon Musk, after flight eight', byAt=['minor', .5], out=['nine', -.4])], map=KEEP)
e(9, 'bill', [page('sx_starship', 0, SXC, zoom=[1.0, 1.07], vig=.4, out=['amt', -.95]),
  Z('znum', cap="put into Starship so far, by SpaceX's own count: more than", pre='$', to=15, unit='B', at=['amt', -.55], dur=1.1, sub='[[$3B]] of it in 2025 alone', subAt=['three', -.3], bar={'frac': .2, 'at': ['three', -.2], 'd': 1.0, 'label': '2025'})], enter='fade')
e(9, 'injuries', [zc('ij_injuries', ['cost', .5], w=1500, cap='Reuters investigation, as carried by Insurance Journal, 13 November 2023', out=['n', -.95]),
  Z('zlist', title='injuries to SpaceX workers since 2014, documented by Reuters', w=1100, s=46, at=['n', -.8], items=[dict(text='at least 600 injuries', at=['n', -.3]), dict(text='17 crushed hands or fingers', at=['hands', -.2]), dict(text='8 amputations', at=['amp', -.2]), dict(text='1 death, in 2014', at=['death', -.2])])], flat=False)
e(9, 'six', [Z('zline', w=900, ls=120, ss=30, cap='injuries per 100 workers, 2022', at=.2, items=[dict(label='0.8', sub='the space industry average', at=['rate', -.3]), dict(label='4.8', sub="SpaceX's Starship site, Brownsville", at=['six', -.4], badAt=['six', -.4], bad='about six times')])], flat=False)
e(9, 'reply9', [Z('zlist', title="SpaceX's response", w=1240, s=48, at=.2, items=[dict(text="To Reuters' questions", note='no answer', at=['ans', -.1]), dict(text='To regulators, in writing', note='defended its safety practices', at=['def', -.3])])], flat=False)
e(9, 'union', [Z('znum', cap='people work at SpaceX: more than', to=22000, at=['n', -.6], dur=1.1, out=['none', -.85]),
  zc('s1_union', ['none', -.7], marks=[('emp', ['none', -.4]), ('none', ['none', 0]), ('cba', ['un', -.2])], w=1640, cap=S1)], flat=False)
e(9, 'slip9', [Z('zline', w=1240, ls=90, ss=30, cap='first people on Mars: the date keeps moving', at=.2, items=[dict(label='2024', sub='', at=['a', -.3]), dict(label='2026', sub='', at=['b', -.3]), dict(label='2029', sub='', at=['c', -.3]), dict(label='2031', sub='', at=['d', -.3])])], flat=False)
e(9, 'pivot', [Z('zwords', top='Elon Musk, public post, January 2025', text='“No, we’re going straight to Mars. The Moon is a [[distraction]].”', s=78, w=1300, at=.3, textAt=['str', -.6], out=['thir', 2.0]),
  zc('time_moon', ['thir', 2.2], marks=[('m', ['city', -.5])], w=1300, cap='TIME, 9 February 2026')], flat=False)
e(9, 'windows', [Z('zline', w=1000, ls=58, ss=30, cap='his reasoning: orbital mechanics', at=['mech', -.3], items=[dict(label='every 26 months', sub='a launch window to Mars', at=['tw', -.5]), dict(label='every 10 days', sub='to the Moon, he says', at=['ten', -.5])])], note="Musk's figures.", flat=False)
e(9, 'y28', [ph('earth_over_moon', 0, "NASA's Moon landing", 'the one Starship was hired for · now planned for 2028', what="Earth over the Moon's far side, Artemis II, 6 April 2026", zoom=[1.03, 1.12], labAt=['own', -.3], subAt=['y', -.7])], enter='fade')
e(9, 'artemis2', [ph('artemis2', 0, 'April 2026', 'four astronauts fly around the Moon and back · the landing is waiting on the landers', what='The Earth setting behind the Moon, seen from Orion, 6 April 2026', zoom=[1.1, 1.02], labAt=.3, subAt=['four', -.2])])
e(9, 'two', [zc('nasa_blue', .2, marks=[('blue', ['blue', -.3]), ('second', ['blue', .1])], w=1400, cap='NASA news release, 19 May 2023')], flat=False)
e(9, 'v3', [zc('q3_head', .3, marks=[('ship', ['orbit', -.3]), ('sats', ['n', -.3])], w=1500, cap="SpaceX's third-quarter 2026 results")], flat=False)
e(9, 'x20', [Z('znum', cap='one Starship launch: up to 60 of the newest Starlink satellites, about', text='20[[×]]', s=300, capAt=.3, at=['tw', -.4], sub='the capacity of one Falcon 9 load', subAt=['f9', -.4])], flat=False)
e(9, 'prove', [page('upd_v3', 0, 'spacex.com/updates, 2026', pos='50% 88%', zoom=[1.0, 1.07], vig=.45, label='One thing left to prove', sub='bringing the ship back', labAt=['one', -.2], subAt=['ship', -.3])], enter='fade')

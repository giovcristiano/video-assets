"""Chapter 8, Starlink, in the editorial kinds."""
from ed5 import *
SLC = 'starlink.com, November 2026'; S1 = "SpaceX's own prospectus, May 2026"
e(8, 'small', [ph('fh_liftoff', 0, 'Launching for other people', 'a surprisingly small business', what="Falcon Heavy's first launch, 6 February 2018", zoom=[1.03, 1.12], labAt=.4, subAt=['small', -.4], out=['four', -1.3]),
  Z('znum', cap="SpaceX's rocket and spacecraft division, 2025: about", pre='$', to=4, unit='B', capAt=['y', -.2], at=['four', -.5], dur=.8, sub='and an operating loss of [[$657M]]', subAt=['lost', -.3])], enter='fade')
e(8, 'idea', [ph('olympus', 0, 'Mars', 'a destination that costs far more than that', what='Olympus Mons, the biggest volcano on Mars', zoom=[1.02, 1.12], labAt=['dest', -.3], subAt=['far', -.2]),
  Z('zwords', veil=.72, text='“There had to be a much [[bigger idea]] for generating cash to basically realize the Mars plans.”', s=64, w=1300, at=['emp', -.2], by='a SpaceX employee, to Reuters, 2018', byAt=['idea', 1.6])])
e(8, 'swarm0', [page('sx_starlink', 0, SLC, zoom=[1.0, 1.07], vig=.4)], enter='fade')
e(8, 'seed', [Z('znum', cap='the investment from Google and Fidelity', pre='$', to=1, unit='B', at=.2, dur=.6, sub='helps to get it started')], flat=False)
e(8, 'tintin', [Z('zdate', text='February [[2018]]', sub='two test satellites: Tintin A and Tintin B', at=.15, subAt=['two', -.2], out=['a', -1.3]), zc('sp_tintin', ['a', -1.15], w=1400, cap='Space.com, February 2018')], flat=False)
e(8, 'fired', [Z('zveil', at=['reut', -.5], o=.95), Z('znum', cap='according to Reuters, within hours of landing, he has fired at least', text='7', s=320, capAt=['reut', -.3], at=['fired', -.5], sub='of its senior managers · June 2018', subAt=['fired', .3])], map=KEEP)
e(8, 'argue', [Z('zlist', title='the argument, as one source told Reuters', w=1240, s=44, at=.25, items=[dict(text='the team: more rounds of testing', at=['team', -.2]), dict(text='Musk: cheaper, simpler satellites, sooner', at=['musk', -.2])], out=['sx', -.45]),
  Z('zwords', top="SpaceX's account", text='a reorganisation, to apply what the test satellites had taught it', s=62, w=1300, at=['sx', -.3])], note='Both positions paraphrased.', flat=False)
e(8, 'deadline', [ph('f9_night14', 0, what='A Falcon 9 climbs out of Cape Canaveral at night, September 2014', b=.5, vig=.8, zoom=[1.02, 1.1]),
  Z('znum', cap='one instruction for the new managers: launch by the middle of', text='2019', s=270, capAt=.3, at=['mid', -.2])], enter='fade')
e(8, 'sixty', [page('sl_tech', 0, SLC, zoom=[1.0, 1.06], vig=.4), zc('sp_60', ['one', .2], w=1300, veil=.55, cap='Space.com, May 2019')], enter='fade')
e(8, 'own', [ph('three_pads', 0, 'Its own biggest customer', "the reusable rocket launches SpaceX's own satellites", what='A Falcon 9 carries Starlink satellites up, 21 April 2022', pos='50% 45%', zoom=[1.02, 1.12], labAt=['own', -.6], subAt=['own', -.2])], enter='fade')
e(8, 'seventy', [ph('seattle', 0, 'About 70 satellites a week', 'from its factory near Seattle, by 2026', what='Seattle, from the Space Station, June 2026', zoom=[1.1, 1.02], labAt=['n', -.5], subAt=['n', -.1])])
e(8, 'n9600', [ph('night_bosporus', 0, what='City lights where Europe meets Asia, from the Space Station, March 2020', b=.42, vig=.8, zoom=[1.03, 1.1]),
  Z('znum', cap='Starlink satellites in orbit: roughly', to=9600, s=290, capAt=.2, at=['n', -.35], dur=1.0)])
e(8, 'subs', [Z('zline', w=1200, ls=104, ss=30, cap='Starlink subscribers', at=.25, items=[dict(label='5M', sub='early 2025', at=['five', -.3]), dict(label='10M+', sub='early 2026', at=['ten', -.3]), dict(label='13.6M', sub='September 2026', at=['thirteen', -.3])])], flat=False)
e(8, 'c160', [t('[[160+]] countries and territories', 880, at=['n', -.3], s=72)], map=KEEP, note='The map lights every country as an illustration; it is not a coverage map.')
e(8, 'shield', [page('sx_starshield', 0, 'spacex.com/starshield, November 2026', zoom=[1.0, 1.07], vig=.4)], enter='fade')
e(8, 'seg', [Z('znum', cap='Starlink revenue, 2025', pre='$', to=11.4, dec=1, unit='B', at=['rev', -.4], dur=1.2, sub='and [[$4.4B]] in operating profit', subAt=['prof', -.3], bar={'frac': .386, 'at': ['prof', -.2], 'd': 1.0, 'label': 'operating profit'})], flat=False)
e(8, 'logos3', [Z('zlist', title='signed up for Starlink', w=900, s=54, at=.2, items=[dict(text='United', note='airline', at=['u', -.15]), dict(text='Carnival', note='cruise line', at=['c', -.15]), dict(text='Maersk', note='shipping', at=['m', -.15])])], flat=False)
e(8, 'phone', [page('sl_d2c', 0, SLC, zoom=[1.0, 1.07], vig=.4, out=['n', -.9]),
  Z('znum', cap='people using it each month, by September 2026: more than', to=22, unit='M', capAt=['sep', .9], at=['n', -.4], dur=.9)], enter='fade')
e(8, 'carrier', [Z('zwho', photo='p_shotwell_13', pos='50% 20%', name='Gwynne Shotwell', role='what Starlink could become, she told investors', note='photographed in 2013', quote='“a major [[mobile carrier]] in the U.S.”', qs=50, at=.15, quoteAt=['car', -.5])], flat=False)
e(8, 'business', [ph('europe_night', 0, 'Starlink', "$11.4B of SpaceX's $18.7B revenue in 2025", what='Italy at night, from the Space Station, 2010', zoom=[1.03, 1.12], labAt=['sat', -.4], subAt=['bus', -.2])], enter='fade')
e(8, 'ukraine', [Z('zveil', at=['date', -.5]), Z('zdate', text='February [[26]] 2022', sub="two days into Russia's invasion", at=['date', -.35], subAt=['inv', -1.2], out=['mars', -1.2]),
  Z('zwords', top="Mykhailo Fedorov, Ukraine's digital minister, in a public post to Musk", text='“@elonmusk, while you try to colonize Mars — Russia try to occupy [[Ukraine]]!”', s=68, w=1320, at=['mars', -1.0], out=['rep', -.4]),
  Z('zwords', top='Elon Musk, the same day', text='“Starlink service is now [[active]] in Ukraine. More terminals en route.”', s=72, w=1320, at=['rep', -.2], textAt=['active', -1.6], out=['truck', -.6]),
  Z('zwords', top='two days later', text='“Starlink — here. Thanks, @elonmusk”', s=80, at=['truck', -.45], by='Mykhailo Fedorov')], map=KEEP)
e(8, 'crimea', [t('September 2022: Musk [[refuses]]', 900, at=['ref', -.2], s=60)],
  map={'keys': [[0, 180, 350, 7], [8, 178, 362, 9]], 'hl': {'Ukraine': 0}, 'pins': [{'p': 'sevastopol', 'at': ['cri', 0], 'label': 'Sevastopol, Crimea', 'sub': "Russia's fleet"}]})
e(8, 'war', [zc('cbs_crimea', .2, w=1400, cap='CBS News, September 2023')], flat=False)
e(8, 'bio', [Z('zlist', title='three versions', w=1240, s=48, at=.2, items=[dict(text='The biography, at first', note='switched off', at=['off', -.3]), dict(text='Musk', note='never switched on there', at=['on', -.4]), dict(text='The biography, later', note='account corrected', at=['am', -.3])])], flat=False)
e(8, 'who', [Z('zwords', top='who made the call', text='Not a government. [[The chief executive of one company.]]', s=76, w=1300, at=['who', -.3], textAt=['gov', -.2])], flat=False)

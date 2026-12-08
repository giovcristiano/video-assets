"""Chapter 7, Crew, in the editorial kinds."""
from ed5 import *
SXC = 'spacex.com, November 2026'
e(7, 'pick', [Z('zdate', text='September [[2014]]', sub='NASA picks two companies to fly its astronauts', at=.2, subAt=['two', -.3], out=['boe', -.75]),
  zc('nasa_crew', ['boe', -.6], marks=[('b', ['boe', .5]), ('s', ['sx', .5])], top=1800, crop=210, w=1700, cap='NASA news release, 16 September 2014')], flat=False)
e(7, 'seat', [ph('soyuz_boosters', 0, what='A Russian Soyuz rocket, Baikonur, 2011', b=.42, vig=.8, zoom=[1.03, 1.1]),
  Z('znum', cap='what NASA is paying Russia for one seat on a Soyuz: more than', pre='$', to=80, unit='M', capAt=.3, at=['amt', -.35], dur=.8)], enter='fade')
e(7, 'y2017', [Z('zline', w=760, ls=66, ss=30, cap='both due to be flying by 2017', at=.2, items=[dict(label='Boeing', sub='', at=.4, badAt=['no', -.1], bad='not flying'), dict(label='SpaceX', sub='', at=.6, badAt=['no', .15], bad='not flying')])], flat=False)
e(7, 'demo2', [Z('zdate', text='May [[30]] 2020', sub='3:22 in the afternoon · Kennedy Space Center, Florida', at=.15, subAt=['time', -.2], out=['bob', -.55]),
  ph('demo2', ['bob', -.45], 'Bob Behnken and Doug Hurley', 'lift off from Florida in a SpaceX Dragon', what='Liftoff from Kennedy Space Center, 30 May 2020', pos='50% 42%', zoom=[1.02, 1.12], labAt=['bob', -.1], subAt=['lift', -.2])])
e(7, 'firsts', [zc('nasa_demo2', .2, marks=[('am', ['soil', -.5])], crop=392, w=1400, cap='NASA news release, 30 May 2020', out=['priv', -2.4]),
  ph('demo2_launch', ['priv', -2.3], 'Crew Dragon, 30 May 2020', 'the first crewed spacecraft built and operated by a private company', what='Liftoff from pad 39A, 30 May 2020', pos='50% 40%', zoom=[1.02, 1.12], labAt=['priv', -1.8], subAt=['priv', -.8])])
e(7, 'era', [ph('demo2_liftoff', 0, what='Demo-2 lifts off, 30 May 2020', b=.45, vig=.8, pos='50% 40%', zoom=[1.02, 1.1]),
  Z('zwords', text='“a dream come true”', s=110, at=['dream', -.4], by='Elon Musk', byAt=['dream', .5], out=['admin', -.3]),
  zc('nasa_demo2', ['admin', -.15], marks=[('era', ['era', -.3])], top=2040, crop=150, w=1640, cap="NASA's administrator, in NASA's news release, 30 May 2020")], enter='fade')
e(7, 'starliner', [ph('starliner', 0, 'Starliner', "Boeing's capsule carries no astronauts until 2024", what='Starliner at the station, June 2024', pos='50% 40%', zoom=[1.02, 1.1], labAt=['cap', -.3], subAt=['y', -.5]),
  Z('zlist', veil=.74, title="Starliner's first crewed flight, 2024", w=1180, s=44, at=['thr', -.45], items=[dict(text='its thrusters fail on the way to the station', at=['thr', -.2]), dict(text='NASA: not safe enough to bring the crew home', at=['safe', -.2]), dict(text='Starliner lands empty', at=['empty', -.2])])], enter='fade')
e(7, 'stay', [ph('starliner_leaves', 0, what='Starliner leaves without them, 6 September 2024', b=.42, vig=.8, zoom=[1.02, 1.1]),
  Z('znum', cap='Butch Wilmore and Suni Williams wait', to=286, unit=' days', s=250, capAt=['butch', -.3], at=['wait', -.7], dur=1.6, sub='for a ride home, on a SpaceX Dragon · 5 June 2024 to 18 March 2025', subAt=['dragon', -.5])])
e(7, 'overrun', [ph('starliner_iss', 0, what="Boeing's Starliner docked to the Space Station, July 2024", b=.42, vig=.8, pos='50% 40%', zoom=[1.02, 1.1]),
  Z('znum', cap="Boeing's overruns on a fixed-price contract, by early 2025", pre='$', to=2, unit='B', capAt=.3, at=['two', -.4], dur=.8)], enter='fade')
e(7, 'y2028', [zc('spol_starliner', .15, w=1500, cap='SpacePolicyOnline, 28 September 2026')], flat=False)
e(7, 'n19', [ph('two_dragons', 0, '19 crewed missions', 'by the end of 2025, without losing one', what='Two Dragons docked to the station at once, June 2023', pos='50% 50%', zoom=[1.02, 1.1], labAt=['n', -.4], subAt=['none', -.4])], enter='fade')
e(7, 'n50', [ph('iss_fly', 0, 'More than 50 visits to the station', 'and more crew flights ordered by NASA, through 2028', what='The Space Station, photographed from a Crew Dragon, November 2021', zoom=[1.1, 1.02], labAt=['n', -.4], subAt=['more', -.3])])
e(7, 'oneway', [ph('chutes', 0, what='Crew Dragon under its parachutes, 8 March 2019', pos='50% 30%', zoom=[1.02, 1.1], b=.8),
  Z('zlist', veil=.6, title='US crew vehicles', w=900, s=52, at=['one', -.6], items=[dict(text='Dragon', note='flying', at=['one', -.4]), dict(text='Starliner', note='grounded', at=['one', .1])])], enter='fade')
e(7, 'jun5', [ph('dragon_milky', 0, what='A Crew Dragon docked to the Space Station, June 2024', b=.4, vig=.8, zoom=[1.02, 1.08]), Z('zdate', text='June [[5]] 2025', at=['d', -.3])], enter='fade')
e(7, 'feud', [Z('zwho', photo='p_trump', pos='50% 20%', name='Donald Trump', role='President of the United States', quote="threatens to cut the government's contracts with Musk's companies", qs=42, tw=820, at=['trump', -.5], quoteAt=['cut', -.2], out=['ans', -.5]),
  Z('zwho', photo='p_musk_18', pos='50% 20%', name='Elon Musk', role='the same day', note='photographed in 2018', quote='“… SpaceX will begin [[decommissioning]] its Dragon spacecraft immediately”', qs=44, tw=840, at=['ans', -.35], quoteAt=['decom', -.9], out=['hours', -.35]),
  zc('pbs_dragon', ['hours', -.2], marks=[('back', ['back', -.2])], w=1300, cap='AP via PBS NewsHour, 6 June 2025')], note="Trump's position is paraphrased; Musk's words are as posted.", flat=False)
e(7, 'afternoon', [ph('demo2_pad', 0, what='Falcon 9 and Crew Dragon on pad 39A, May 2020', pos='50% 40%', zoom=[1.02, 1.1], b=.8),
  Z('zlist', veil=.66, title="America's only crew vehicle, 5 June 2025", w=1000, s=50, at=.3, items=[dict(text='Morning', note='flying', at=.5), dict(text='Afternoon', note='to be decommissioned', at=['one', .3]), dict(text='That evening', note='flying', at=['line', .6])])], enter='fade')
e(7, 'money', [Z('znum', cap="SpaceX's revenue, 2025", text='$18.7[[B]]', s=250, at=.25, bar={'frac': .22, 'at': ['astro', -.2], 'd': 1.0, 'label': 'rockets and spacecraft: $4.1B', 'rest': 'everything else: $14.6B'})], flat=False)

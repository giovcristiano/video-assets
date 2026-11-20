"""Chapter 10, The Merger, in the editorial kinds."""
from ed5 import *
SXC = 'spacex.com, November 2026'; S1 = "SpaceX's own prospectus, May 2026"; Q3 = "SpaceX's third-quarter 2026 results"
e(10, 'xai', [Z('zline', w=900, ls=110, ss=30, cap="Musk's other company", at=['another', -.2], items=[dict(label='xAI', sub='makes the chatbot Grok', at=['xai', -.3]), dict(label='X', sub='the social network that used to be Twitter', at=['own', .2])], foot='one company since 2025', footAt=['own', -.3])], flat=False)
e(10, 'loss6', [Z('znum', cap='the AI business, operating result, 2025', pre='−$', to=6.4, dec=1, unit='B', capAt=.2, at=['lost', -.3], dur=.9)], flat=False)
e(10, 'colossus', [ph('memphis', 0, 'Colossus, Memphis', 'its first supercomputer: online in 122 days', what='Memphis, from the Space Station, 2019', zoom=[1.03, 1.12], labAt=['col', -.3], subAt=['days', -.7])], enter='fade')
e(10, 'buys', [Z('zdate', text='February [[2]] 2026', at=['date', -.1], out=['ann', -.45]), page('upd_xai_b', ['ann', -.35], 'spacex.com/updates, 2 February 2026', pos='50% 0%', zoom=[1.0, 1.05], vig=.4)])
e(10, 'tn', [Z('znum', cap='the combined company is reported to be worth', pre='$', to=1.25, dec=2, unit='T', capAt=.3, at=['amt', -.3], dur=1.1, sub='“the biggest merger of all time” · CNBC', subAt=['big', -.4])], flat=False)
e(10, 'both', [Z('zlist', w=1000, s=52, at=.2, items=[dict(text='The buyer: SpaceX', note='controlled by Musk', at=['buyer', -.4]), dict(text='The seller: xAI', note='controlled by Musk', at=['seller', -.4])])], flat=False)
e(10, 'books', [Z('zlist', title='SpaceX, operating income for 2023, as it now reads · $ millions', w=1200, s=44, at=.2, items=[dict(text='Space', note='(1)', at=.5), dict(text='Connectivity', note='469', at=.8),
  dict(text='AI: xAI and X, written back in', note='(3,973)', at=['red', -.2]), dict(text='SpaceX, 2023', note='(3,505)', at=['one', -.4])])], flat=False)
e(10, 'brand', [zc('s1_brand', .3, marks=[('brand', ['amt', -.2])], w=1640, cap=S1)], flat=False)
e(10, 'why', [Z('zwho', photo='p_musk_19', pos='50% 20%', name='Elon Musk', role='2 February 2026', note='photographed in 2019', quote='“In the long term, space-based AI is obviously the only way to [[scale]].”', qs=46, tw=840, at=.15, quoteAt=['long', -.5])], flat=False)
e(10, 'million', [page('sx_starmind', 0, SXC + ": the company's own picture of the plan", zoom=[1.0, 1.07], vig=.4), zc('s1_sats', ['mil', -.8], marks=[('mil', ['mil', -.1])], w=1640, veil=.66, cap=S1)], enter='fade')
e(10, 'est', [ph('sun', 0, what='The Sun, 10 September 2025', b=.42, vig=.8, zoom=[1.2, 1.3]),
  Z('znum', cap="Musk's estimate", text='2 to 3 [[years]]', s=210, capAt=.3, at=['yrs', -.4], sub='until space is the cheapest place to run AI', subAt=['cheap', -.4])], enter='fade')
e(10, 'careful', [zc('s1_orbit', .3, marks=[('none', ['no', -.2]), ('b', ['op', -.2])], w=1640, cap=S1)], flat=False)
e(10, 'numbers', [Z('zline', w=900, ls=110, ss=30, cap='operating profit and loss, 2025', at=['look', -.3], items=[dict(label='+$4.4B', sub='Starlink', at=['star', .4]), dict(label='−$6.4B', sub='the AI business', at=['ai', .4], badAt=['ai', .4], bad='')], out=['add', -.3]),
  Z('znum', cap='the whole company, 2025: a net loss of', pre='−$', to=4.9, dec=1, unit='B', capAt=['add', -.1], at=['net', -.5], dur=.9)], flat=False)
e(10, 'capex', [Z('znum', cap='spent on equipment, 2025', text='$20.7[[B]]', s=250, capAt=.2, at=['spent', -.3], sub='the profit from the satellites was going into chips', subAt=['chips', -.6], bar={'frac': .61, 'at': ['ai', -.5], 'd': 1.1, 'label': 'for AI: $12.7B', 'rest': 'Starlink $4.2B · rockets $3.8B'})], flat=False)
e(10, 'rent', [Z('zwords', text='Spare computing, for rent', s=92, at=['rent', -.4], out=['pros', -.6]), zc('s1_anth', ['pros', -.45], marks=[('amt', ['amt', -.2])], w=1640, cap=S1)], flat=False)
e(10, 'cursor', [Z('zdate', text='August [[2026]]', sub='SpaceX buys Cursor, a maker of AI tools for programmers', at=.15, subAt=['cur', -.3], out=['amt', -.85]), Z('znum', cap='at a valuation of', pre='$', to=60, unit='B', at=['amt', -.5], dur=.9)], flat=False)
e(10, 'q3', [zc('q3_seg', .3, marks=[('sp', ['r', .6]), ('co', ['s', .6]), ('si', ['n', -.2])], w=1500, cap=Q3 + ' · SI = “Super Intelligence”, the renamed AI segment')], flat=False)
e(10, 'profit', [Z('znum', cap='net income, one quarter', pre='$', to=4.4, dec=1, unit='B', capAt=.2, at=['amt', -.35], dur=.9)], flat=False)
e(10, 'capex3', [Z('znum', cap='spent on equipment in those three months', text='$19.6[[B]]', s=250, capAt=.2, at=['spend', -.3], bar={'frac': .84, 'at': ['ai', -.4], 'd': 1.1, 'label': 'for AI: $16.4B', 'rest': 'everything else: $3.2B'})], flat=False)
e(10, 'gw', [zc('q3_gw', .2, marks=[('gw', ['gw', -.2]), ('now', ['gw', .4]), ('then', ['then', -.2])], w=1500, cap=Q3)], flat=False)
e(10, 'tesla', [Z('zdate', text='October [[2026]]', sub='committees of directors at SpaceX and Tesla discuss a possible deal', at=['oct', -.2], subAt=['com', -.3], out=['terms', -1.7]),
  Z('zwords', text='“The special committees have not reached agreement on the terms of any transaction”', s=64, w=1300, at=['terms', -1.5], by='Elon Musk, on the results call, as reported by SpaceQ', byAt=['terms', .6])], flat=False)
e(10, 'loop', [Z('zlist', title='how supporters see it: one machine', w=1000, s=48, at=.3, items=[dict(text='Rockets', note='launch the satellites', at=['r', -.2]), dict(text='Satellites', note='pay for the chips', at=['s', -.2]), dict(text='Chips', note='rented out, for now', at=['c', -.2]), dict(text='Orbit', note='one day', at=['o', -.4])])], flat=False)
e(10, 'funds', [zc('nyc_letter', .3, w=1400, cap='Letter to SpaceX from three public pension funds, 13 May 2026', out=['no', -.7]),
  Z('zwords', top="the funds' warning, paraphrased", text='no assurance that deals between Musk’s own companies will be [[independently reviewed]]', s=62, w=1300, at=['no', -.5])], flat=False)
e(10, 'offer', [Z('zdate', top='Nasdaq', text='SPCX', s=220, at=['offer', -.4])], flat=False)

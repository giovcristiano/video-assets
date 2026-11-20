"""Chapter 1, The Spreadsheet: the scenes after the phone call, in the editorial kinds."""
from ed5 import *
e(1, 'moscow', [ph('moscow_night', ['icbm', -.7], 'Moscow, October 2001', 'on the shopping list: one refurbished intercontinental missile', what='Moscow at night, from the Space Station, 2021', pos='50% 50%', zoom=[1.04, 1.14], labAt=['icbm', -.3])],
  map={'keys': [[0, 330, 300, 2.3], [5.5, 250, 290, 3.4], [16, 215, 284, 5.2]], 'hl': {'Russia': 'rus'}, 'pins': [{'p': 'moscow', 'at': ['oct', -.2], 'label': 'Moscow', 'sub': 'late October 2001'}]})
e(1, 'griffin', [Z('zdate', top='Moscow, the second trip', text='February [[2002]]', at=['feb', -.1], out=['mike', -.5]),
  Z('zwho', name='Mike Griffin', role='travelling with them', quote='three years later: [[Administrator of NASA]]', qs=44, at=['mike', -.4], quoteAt=['three', -.2])], flat=False)
e(1, 'tags', [Z('zline', w=820, ls=110, ss=30, cap="according to Musk's biographer", at=['bio', -.3], items=[dict(label='$8M', sub='the asking price, for one missile', at=['quote', -.3]), dict(label='$8M', sub="Musk's offer, for two", at=['offer', -.2])])],
  note='Another account of the trip gives different figures.', flat=False)
e(1, 'reply', [Z('zwords', text='“Young boy... [[no.]]”', s=128, wt=700, at=['young', -.2], by="the reply, as Musk's biographer tells it", byAt=['young', 1.4])], flat=False)
e(1, 'sheet', [ph('limb_sunset', 0, what='Sunset from the Space Station, 2010', b=.5, vig=.75, pos='50% 42%', zoom=[1.1, 1.02]),
  Z('zwords', top='on the flight home from Moscow, over a spreadsheet', text='“I think we can build this rocket [[ourselves]].”', s=84, at=['flight', 0], textAt=['says', .5], by='Elon Musk', byAt=['build', .8])],
  note='The spreadsheet itself has never been published.')
e(1, 'inc', [Z('zdate', text='March [[14]] 2002', at=['date', -.1], out=['name', -.9]), zc('s1_inc', ['name', -.75], marks=[('date', ['name', -.2])], w=1560, cap="SpaceX's own prospectus, filed 2026")], flat=False)
e(1, 'home', [Z('znum', pre='$', to=100, unit='M', cap='of his own money', at=['hund', -.25], dur=1.0, out=['ware', -.6]),
  ph('la_night', ['ware', -.5], 'El Segundo, California', 'the first home: an old warehouse', what='Los Angeles at night, from the Space Station, 2014', zoom=[1.04, 1.13], labAt=['seg', -.3])])
e(1, 'mueller', [Z('zwho', top='the engines', name='Tom Mueller', role='propulsion · formerly an engineer at TRW', at=['tom', -.4])], flat=False)
e(1, 'seven', [Z('zwho', photo='p_koenigsmann_a', pos='50% 20%', name='Hans Koenigsmann', role='avionics and launch', at=['hans', -.5], out=['count', -.35]),
  zc('koe_seven', ['count', -.3], marks=[('seven', ['seven', -.2])], w=1700, cap='NASA oral history, 15 January 2013')], flat=False)
e(1, 'shotwell', [Z('zwho', photo='p_shotwell_13', pos='50% 20%', name='Gwynne Shotwell', role='vice president, business development', note='photographed in 2013', at=.2, nameAt=['gw', -.3])], flat=False)
e(1, 'price', [Z('zdate', text='Falcon 1', sub='21 metres, two stages, one small satellite', at=['f1', -.3], subAt=['prom', -.2], out=['six', -.75]),
  Z('znum', cap='the promised price of a launch', text='$6.9[[M]]', s=270, at=['six', -.4], sub='the competition: about $30M', subAt=['thirty', -.4], bar={'frac': .23, 'at': ['six', 0], 'd': 1.0, 'label': 'Falcon 1', 'rest': 'the competition'})], flat=False)
e(1, 'slip', [Z('zdate', top="Musk's target for the first flight", text='November [[2003]]', at=['nov', -.5], out=['no3', -.55]),
  Z('zline', at=['no3', -.4], w=1000, items=[dict(label='2003', sub='', at=['no3', -.3], badAt=['no3', .3], bad='no flight'), dict(label='2004', sub='', at=['no4', -.2], badAt=['no4', .3], bad='no flight'), dict(label='2005', sub='', at=['no5', -.2], badAt=['no5', .3], bad='no flight')])], flat=False)

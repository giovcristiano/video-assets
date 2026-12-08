"""Chapter 11, The Price, and the outro, in the editorial kinds."""
from ed5 import *
SXC = 'spacex.com, November 2026'; S1 = "SpaceX's own prospectus, May 2026"
e(11, 'cover', [Z('zdate', text='May [[20]] 2026', at=['date', -.1], out=['pub', -.45]), zc('s1_cover', ['pub', -.3], marks=[('form', ['pub', .5]), ('name', ['first', -.2])], w=1500, cap='SEC EDGAR, 20 May 2026')], flat=False)
e(11, 'price', [Z('zdate', text='June [[11]] 2026', at=['date', -.1], out=['n', -.65]), Z('znum', cap='shares sold: more than', to=555.6, dec=1, unit='M', at=['n', -.5], dur=1.2, sub='at [[$135]] each', subAt=['p', -.4])], flat=False)
e(11, 'ticker', [ph('nasdaq_tower', 0, 'SPCX', 'the ticker · the exchange is Nasdaq', what='The Nasdaq tower, Times Square (photographed 7 June 2019)', pos='50% 97%', zoom=[1.02, 1.08], ls=110, lw=700, labAt=['s', -.3], subAt=['ex', -.3])], enter='fade')
e(11, 'raise', [zc('star_ipo', .2, marks=[('amt', ['amt', .3])], w=1400, cap='Reuters, 12 June 2026', out=['more', -.95]),
  Z('znum', cap='raised on the night: $75B · the over-allotment, days later', text='+$10.7[[B]]', s=250, at=['more', -.5])], flat=False)
e(11, 'largest', [zc('bl_ipo', .2, marks=[('big', ['big', -.1])], w=1500, cap='Bloomberg, 11 June 2026', out=['val', -.95]), Z('znum', cap='the company is valued at about', pre='$', to=1.75, dec=2, unit='T', at=['val', -.5], dur=1.1)], flat=False)
e(11, 'four', [Z('znum', cap='all that money buys about', text='4[[%]]', s=300, capAt=.2, at=['four', -.35], sub='of the company')], note='Arithmetic: $75B of about $1.75T.', flat=False)
e(11, 'trillion', [Z('znum', cap='first day of trading, 12 June 2026', pre='+', to=19, unit='%', capAt=.2, at=['up', -.45], dur=.8, out=['musk', -.5]),
  Z('zwho', photo='p_musk_18', pos='50% 20%', name='Elon Musk', role='on paper, the first person ever worth [[$1 trillion]]', note='photographed in 2018', quote='within two weeks, he isn’t', qs=44, at=['musk', -.35], roleAt=['tn', -.6], quoteAt=['isnt', -.4])], flat=False)
e(11, 'tape', [Z('zline', w=1260, ls=76, ss=29, cap='SPCX share price', at=.2, items=[dict(label='$135', sub='the offer price', at=.35), dict(label='$160.60', sub='day one: +19%', at=.8), dict(label='above $200', sub='over the summer', at=['two', -.3]), dict(label='below $135', sub='', at=['below', -.3], badAt=['below', -.3], bad='by the autumn')])],
  note='Levels as reported, summer to autumn 2026.', flat=False)
e(11, 'classes', [Z('zwords', text='What did the buyers actually buy?', s=84, at=['int', -.3], out=['a', -.75]), zc('s1_votes', ['a', -.6], marks=[('one', ['one', -.2]), ('ten', ['ten', -.2])], w=1700, cap=S1)], flat=False)
e(11, 'votes', [Z('znum', cap='before the offering, Musk controlled', to=85.1, dec=1, unit='%', capAt=.2, at=['pct', -.5], dur=.9, sub='of the votes')], flat=False)
e(11, 'controlled', [zc('s1_control', .2, marks=[('cc', ['cc', -.2])], w=1640, cap=S1)], flat=False)
e(11, 'texas', [], map=KEEP)
e(11, 'remove', [zc('s1_remove', .3, marks=[('rem', ['rem', -.2]), ('b', ['b', -.2])], w=1640, cap=S1)], flat=False)
e(11, 'unfire', [Z('zwords', top='pension funds managing more than $1 trillion, in a letter to SpaceX, 13 May 2026', text='“essentially making him [[unfireable]] without his own consent.”', s=78, w=1300, at=['pen', -.2], textAt=['unf', -1.3])], flat=False)
e(11, 'osov', [Z('zwords', top='what they asked for', text='One share, one vote', s=110, wt=700, at=.2, by='they did not get it', byAt=['no', -.2])], flat=False)
e(11, 'cii', [zc('cii_single', .3, marks=[('single', ['single', -.3])], w=1640, cap='Council of Institutional Investors, letter to SpaceX, 9 June 2026')], flat=False)
e(11, 'salary', [Z('znum', cap='his salary, a year', pre='$', to=54080, s=270, capAt=['pay', -.2], at=['sal', -.4], dur=1.1)], flat=False)
e(11, 'ladder', [Z('zdate', text='January [[2026]]', sub='the board grants him one billion shares, to be earned in stages', at=['jan', -.1], subAt=['bn', -.4], out=['first', -.5]),
  Z('zline', w=900, ls=120, ss=30, cap='what SpaceX has to be worth', at=['first', -.35], items=[dict(label='$500B', sub='for the first stage', at=['five', -.3]), dict(label='$7.5T', sub='for the last of fifteen', at=['seven', -.3])])], flat=False)
e(11, 'marsclause', [zc('s1_mars', .4, marks=[('mars', ['col', -.2])], crop=182, w=1620, cap=S1)], flat=False)
e(11, 'tw', [ph('rosa', 0, what="Solar arrays in orbit: the Space Station's, March 2026", b=.62, vig=.7, zoom=[1.03, 1.1]), zc('s1_tw', .5, marks=[('dc', ['dc', -.2]), ('tw', ['tw', -.2])], w=1640, veil=.5, cap=S1)], enter='fade')
e(11, 'use', [Z('znum', cap='what is it for?', pre='$', to=75, unit='B', at=.3, dur=.8, out=['says', -.45]), zc('s1_use', ['says', -.3], marks=[('use', ['grow', -.2]), ('ai', ['ai', -.2]), ('c', ['ai', .2])], w=1640, cap=S1)], flat=False)
e(11, 'cash', [Z('zline', w=860, ls=130, ss=32, cap='SpaceX, September 2026', at=.2, items=[dict(label='$51B', sub='in cash', at=['cash', -.3]), dict(label='$39B', sub='in debt', at=['debt', -.3])])], flat=False)
e(11, 'sentence', [page('sx_ss_a', 0, SXC, zoom=[1.0, 1.06], vig=.4), zc('s1_reuse', ['ai', -.8], marks=[('pre', ['ai', -.1]), ('need', ['need', -.2])], w=1640, veil=.62, cap=S1)], enter='fade')
e(11, 'f15', [page('sx_f15', 0, SXC, zoom=[1.0, 1.06], pos='50% 0%', org='52% 36%', vig=.4),
  Z('zwords', veil=.88, top='Elon Musk, public post', text='“The epic day has arrived, thanks to the incredibly talented team at SpaceX.”', s=66, w=1300, at=['post', -.3], textAt=['epic', -.6])], enter='fade')
e(11, 'home', [ph('limb_rays', 0, 'Flight 15', 'orbit · 26 satellites released · about 14 laps of the Earth', what="Sunrise on the Earth's limb, from the Space Station, April 2019", zoom=[1.03, 1.1], labAt=.3, subAt=['orbit', .2], out=['home', -.3]),
  ph('sxs_arms', ['home', -.5], 'Home to the tower', what="A Starship held in the launch tower's arms at Starbase", org='52% 44%', zoom=[1.0, 1.1], labAt=['home', 0])])
e(11, 'booster', [ph('gulf_glint', 0, 'The booster', 'its computers abort the landing and send it out to sea, where it explodes', what='The Gulf of Mexico, from the Space Station, January 2019', zoom=[1.03, 1.12], labAt=['not', .2], subAt=['abort', -.3])], enter='fade')
e(11, 'both11', [Z('zlist', title='Starship: caught by the tower', w=1000, s=50, at=.2, items=[dict(text='The booster', note='flight 5, 2024', at=.4), dict(text='The ship', note='flight 15, 2026', at=.8), dict(text='Both on the same flight', note='not yet', at=['never', -.3])])], flat=False)
e(11, 'question', [Z('zdate', text='2008', s=220, sub='the question: can SpaceX survive one more launch?', at=.15, subAt=['one', -1.6], out=['y26', -.45]),
  Z('zdate', text='2026', s=220, sub='should one company, and one man, control this much of the way off the planet?', at=['y26', -.3], subAt=['co', -.4])], flat=False)
e(11, 'bet', [page('sx_mars_b', 0, SXC, zoom=[1.0, 1.06], vig=.4), zc('s1_mars', ['fil', -.4], marks=[('mars', ['mil', -.2])], crop=182, w=1620, veil=.6, cap=S1)], enter='fade')
e(11, 'outro', [t('Tycoon Media', 360, at=.4, s=120, w=700), t('subscribe for the next one', 540, at=['sub', -.2], s=50, c='sub'), t('which company should it be?', 620, at=['next', -1.0], s=50, c='sub')], flat=True)

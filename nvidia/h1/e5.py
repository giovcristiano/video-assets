"""Chapter 5, in the editorial kinds."""
from ed5 import *
e(5, 'mining', [ph('mining', 0, 'Mining cryptocurrency', 'a home mining rig, built from gaming cards · as prices climb, miners buy them up', what='A home crypto-mining rig', zoom=[1.03, 1.13], labAt=['mine', -.2], subAt=['climb', -.3])], enter='fade')
e(5, 'high', [Z('zdate', text='October 2018', sub='the stock is at an all-time high', at=.2, subAt=['high', -.3], out=['thousand', -.65]),
  Z('znum', cap='the shares, in three years', pre='+', to=1067, unit='%', capAt=['thousand', -.5], at=['thousand', -.35], dur=1.2)], flat=False)
e(5, 'fall', [ph('mining', 0, 'The miners stop buying', what='A home crypto-mining rig', b=.5, sat=.5, zoom=[1.13, 1.05], labAt=['stop', -.3], out=['nov', -.55]),
  Z('zdate', text='November [[15]] 2018', sub='Nvidia tells investors what it expects for the next quarter', at=['nov', -.3], subAt=['nov', 1.2], out=['twenty', -2.3]),
  Z('zline', w=820, ls=100, ss=30, cap='revenue forecast for the next quarter', at=['twenty', -2.1], items=[dict(label='$3.40B', sub='Wall Street expected', at=['twenty', -1.7]), dict(label='$2.70B', sub='Nvidia said', at=['twenty', -1.0])], foot='[[20%]] below', footAt=['twenty', -.2])])
e(5, 'hangover', [zs('fortune_crypto', .15, w=1400, crop=320, boxes=[((266, 133, 665, 82), ['crypto', 0]), ((12, 133, 136, 82), ['nineteen', -2.2])], cap='Fortune, 15 November 2018', out=['nineteen', -.85]),
  Z('znum', cap='the stock, in one day: as much as', pre='−', to=19, unit='%', capAt=['nineteen', -.6], at=['nineteen', -.35], dur=.8, out=['worst', -.7]),
  Z('znum', text='the [[worst]] performer', s=130, cap='over that quarter, in the entire S&P 500', capAt=['worst', -.5], at=['worst', -.35])], flat=False)
e(5, 'sec', [zs('sec_crypto', .2, w=1180, boxes=[((222, 182, 895, 65), ['failed', -.1]), ((676, 262, 522, 68), ['failed', .5])], cap='U.S. Securities and Exchange Commission, 6 May 2022', out=['pays', -.75]),
  Z('znum', cap='Nvidia pays', pre='$', to=5.5, dec=1, unit='M', capAt=['pays', -.6], at=['pays', -.35], dur=1.0, sub='without admitting or denying it', subAt=['deny', -.3])], flat=False)
e(5, 'arm', [Z('znum', cap='the biggest deal so far: Mellanox, 2019', text='$6.9[[B]]', s=200, at=.3, out=['sep', -.55]),
  Z('zdate', text='September 2020', at=['sep', -.3], out=['arm', -1.0]),
  zc('pr_arm_head', ['arm', -.8], marks=[('amt', ['forty', -.2])], w=1680, cap='Nvidia newsroom, 13 September 2020')], flat=False)
e(5, 'regs', [Z('zlist', title='investigations opened', w=900, s=62, at=.15, items=[dict(text='Britain', at=.3), dict(text='The European Union', at=1.3)], out=['feb', -.55]),
  zc('pr_armterm_head', ['feb', -.35], marks=[('term', ['walks', -.1])], w=1680, cap='Nvidia newsroom, 7 February 2022', out=['off', -.75]),
  Z('znum', cap='written off', pre='$', to=1.35, dec=2, unit='B', capAt=['off', -.5], at=['off', -.35], dur=1.0)], flat=False)
e(5, 'floor', [Z('zline', w=860, ls=110, ss=30, cap='crypto', at=.2, items=[dict(label='2018', sub='prices fall · miners stop buying', at=.5), dict(label='2022', sub='a second crash · gamers stop buying', at=['second', -.3])], out=['aug', -.6]),
  Z('znum', cap='August 2022 · gaming revenue for the quarter', pre='$', to=2.04, dec=2, unit='B', capAt=['aug', -.4], at=['aug', -.2], dur=.9, sub='down [[a third]] in a year', subAt=['third', -.3], out=['charges', -.7]),
  Z('znum', cap='charges, mostly for chips it cannot sell', pre='$', to=1.32, dec=2, unit='B', capAt=['charges', -.5], at=['charges', -.35], dur=1.0)], flat=False)
e(5, 'china0', [zc('bis_head', .15, marks=[('date', .6), ('controls', ['blocks', -.1]), ('china', ['blocks', .8])], w=1560, cap='U.S. Department of Commerce · Bureau of Industry and Security', out=['remember', -.55]),
  Z('zwords', text='Remember that. [[It comes back.]]', s=86, at=['remember', -.3])], flat=False)
e(5, 'end22', [Z('znum', cap='the end of 2022 · Nvidia is worth', pre='$', to=359, unit='B', capAt=.25, at=['worth', -.35], dur=1.2, sub='more than [[half]] of its value gone since the peak', subAt=['half', -.3])], flat=False)
e(5, 'waves', [Z('zline', w=1100, ls=60, ss=28, cap='thirty years in: a company that keeps catching waves', at=.15, items=[dict(label='graphics', sub='', at=1.0), dict(label='crypto', sub='', at=['catch', -.3]), dict(label='crypto, again', sub='', at=['catch', .6])], foot='and keeps getting [[dumped]] by them', footAt=['dump', -.3])], flat=False)
e(5, 'chatgpt', [ph('openai_hq', 0, 'San Francisco, November 2022', "a research lab puts a chatbot on the internet · pictured: OpenAI's headquarters today", what="OpenAI's headquarters, San Francisco", zoom=[1.03, 1.1], labAt=['lab', -.7], subAt=['lab', .3], out=['chat', -.35]),
  zc('openai_chatgpt', ['chat', -.2], marks=[('date', ['chat', .1]), ('chatgpt', ['chat', .4])], w=1300, cap="OpenAI's own announcement", out=['same', -.5]),
  zs('top500_dgx', ['same', -.3], w=1560, crop=170, boxes=[((1358, 104, 190, 58), ['same', .4])], cap='Six years earlier · TOP500 news, 15 August 2016')])

"""Chapter 6, in the editorial kinds."""
from ed5 import *
R26 = 'Nvidia results for fiscal 2026 · filed with the SEC, 25 February 2026'
e(6, 'runs', [zc('openai_chatgpt', .15, marks=[('chatgpt', .7)], w=1300, cap="OpenAI's own announcement, 30 November 2022", out=['runs', -1.2]),
  ph('dc_racks', ['runs', -1.0], 'What it runs on', 'pictured: an aisle of server racks in a data centre', what='A data centre aisle', zoom=[1.03, 1.12], labAt=['runs', -.3], out=['ten', -1.55]),
  Z('znum', cap='reportedly built on about', to=10000, capAt=['ten', -1.35], at=['ten', -.35], dur=1.2, sub='Nvidia chips')])
e(6, 'want', [ph('google_campus', 0, 'Every big technology company wants one', "a ChatGPT of its own · pictured: Google's campus in Mountain View", what="Google's campus, Mountain View", zoom=[1.03, 1.1], labAt=['every', -.1], out=['alpha', -.85]),
  Z('zlist', title='everyone wants a ChatGPT of their own', w=1100, s=60, at=['alpha', -.65], items=[dict(text='Alphabet', note="Google's parent", at=['alpha', -.2]), dict(text='Meta', at=['meta', -.2]), dict(text='A wave of startups', note='heavily funded', at=['wave', -.2])], out=['same', -.5]),
  Z('znum', cap='they all need the same thing · one company has about', to=80, unit='%', capAt=['same', -.3], at=['eighty', -.35], dur=1.0, sub='of that market', bar=dict(frac=.8, label='Nvidia', rest='everyone else'))])
e(6, 'h100', [zs('nv_h100_page', .25, w=1300, cap="nvidia.com: Nvidia's own page for the H100", out=['cost', -1.3]),
  Z('zline', w=900, ls=56, ss=28, cap='the H100', at=['cost', -1.1], items=[dict(label='$3,320', sub='to make · Raymond James estimate', at=['cost', -.3]), dict(label='$25,000–30,000', sub='sells for', at=['sells', -.3])])], flat=False)
e(6, 'may24', [Z('zdate', top='the moment the rest of the world finds out', text='May [[24]] 2023', at=['may', -.4], out=['rev', -1.3]),
  zs('q1fy24', ['rev', -1.1], w=1680, crop=100, boxes=[((290, 13, 979, 26), ['rev', -.6]), ((332, 63, 137, 25), ['rev', 0])], cap='Nvidia results, 24 May 2023 · filed with the SEC')], flat=False)
e(6, 'eleven', [zs('q1fy24', .15, w=1680, crop=200, boxes=[((100, 163, 655, 25), ['eleven', -.3])], cap='The same release: the outlook for the next quarter', out=['half', -1.2]),
  Z('zline', w=820, ls=100, ss=30, at=['half', -1.0], items=[dict(label='$7.19B', sub='this quarter', at=['half', -.9]), dict(label='$11B', sub='the forecast', at=['half', -.5])], foot='up by more than [[half]] in ninety days', footAt=['half', -.1])], flat=False)
e(6, 'jump', [Z('znum', cap='the next day, the stock rises', pre='+', to=24, unit='%', capAt=.15, at=['pct', -.35], dur=.9, sub='[[+$184B]] of value in a single session', subAt=['adds', -.3], out=['adds', 2.5]),
  zc('star_1t', ['adds', 2.7], marks=[('tril', ['adds', 3.4])], w=1500, cap='Reuters, as published by The Star, 25 May 2023', out=['tril', -.6]),
  Z('znum', cap='before the month is over', pre='$', to=1, unit='T', capAt=['tril', -.45], at=['tril', -.35], dur=.6)], flat=False)
e(6, 'y2023', [Z('znum', cap='the stock, in 2023', pre='+', to=237, unit='%', capAt=.3, at=['up', -.35], dur=1.2, out=['nine', -.55]),
  Z('znum', cap='profit in the first nine months: more than', to=6, unit='×', capAt=['nine', -.3], at=['six', -.35], dur=.8, sub='what it was the year before')], flat=False)
e(6, 'ladder', [Z('zline', w=1000, ls=110, ss=30, cap="Nvidia's market value", at=.1, items=[dict(label='$1T', sub='May 2023', at=.2), dict(label='$2T', sub='March 2024', at=1.1), dict(label='$3.3T', sub='June 2024', at=['jun', 1.1])], out=['most', -.95]),
  zc('cnbc_mostval', ['most', -.8], marks=[('most', ['most', -.1])], w=1400, cap='CNBC, 18 June 2024')], flat=False)
e(6, 'blackwell', [zc('pr_blackwell_head', .15, marks=[('date', .6), ('bw', ['bw', -.2])], w=1400, cap='Nvidia newsroom', out=['cost', -.6]),
  Z('znum', cap='price per chip, Huang says', text='$30,000[[–]]40,000', s=170, capAt=['cost', -.4], at=['cost', -.3], out=['ten', -.65]),
  Z('znum', cap='spent developing it: about', pre='$', to=10, unit='B', capAt=['ten', -.5], at=['ten', -.35], dur=.8)], flat=False)
e(6, 'dow', [zc('spdji_head', .15, marks=[('nvidia', .5), ('djia', ['dow', -.1])], w=1680, cap='S&P Dow Jones Indices, press release, 1 November 2024', out=['rep', -.55]),
  Z('zlist', title='the Dow Jones Industrial Average, November 2024', w=1100, s=68, at=['rep', -.4], items=[dict(text='Nvidia', note='joins', at=['rep', -.2]), dict(text='Intel', note='is replaced', at=['intel', -.1])])], flat=False)
e(6, 'cuda5', [zc('nv_tl_2006', .15, marks=[('cuda', .7)], w=560, cap="Nvidia's own history page", out=['five', -1.0]),
  Z('znum', cap='developers writing software for CUDA: an estimated', to=5, unit='M', capAt=['five', -.8], at=['five', -.35], dur=1.0, sub='a rival can build a chip · moving them is a different problem', subAt=['moving', -.3])], flat=False)
e(6, 'fy', [zs('fy26_table', .15, w=1680, boxes=[((1209, 116, 101, 26), ['r25', -.2])], cap=R26, out=['later', -.6]),
  Z('zline', w=900, ls=96, ss=28, at=['later', -.4], items=[dict(label='$130.5B', sub='revenue, year to January 2025', at=['later', -.3]), dict(label='$215.9B', sub='revenue, year to January 2026', at=['r26', -.2])], foot='with a profit of [[$120B]]', footAt=['profit', -.3])], flat=False)
e(6, 'split', [zc('fy26_gaming', ['where', -.2], marks=[('head', ['gaming', -1.2]), ('amt', ['gaming', -.2])], w=1680, cap=R26, out=['dc', -1.5]),
  Z('znum', cap='the data centre business', pre='$', to=193.7, dec=1, unit='B', s=250, capAt=['dc', -1.3], at=['dc', -.4], dur=1.1, bar=dict(frac=.897, label='data centre', rest='everything else', at=['dc', .3]))], flat=False)
e(6, 'margin', [Z('znum', text='75[[¢]]', cap='of every dollar Nvidia takes in, about', capAt=.3, at=['cents', -.35], sub='is gross profit · 2026', subAt=['gross', -.3], segs=dict(n=4, fill=3))], flat=False)
e(6, 'money', [Z('znum', cap='not long before, worth less than', text='$10[[B]]', s=260, capAt=.4, at=['ten', -.35], sub='in total', out=['q', -.5]),
  Z('zwords', top='the start of 2025 · one question follows it everywhere', text='Where is all this money actually [[coming from?]]', s=88, w=1300, at=['q', -.2], type=1.7, typeAt=['where', -.25])], flat=False)

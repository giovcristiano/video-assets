"""Chapter 10, in the editorial kinds. Allegations are labelled as allegations; every party's reply is on screen; the private individual in the reports is not named."""
from ed5 import *
e(10, 'rule', [Z('zdate', text='October [[7]] 2022', at=.15, out=['restricts', -.95]),
  zc('bis_head', ['restricts', -.75], marks=[('controls', ['restricts', -.1]), ('china', ['china', -.1])], w=1560, cap='U.S. Department of Commerce · Bureau of Industry and Security', out=['sec', -.75]),
  ph('commerce', ['sec', -.6], 'National security', "Washington's argument · pictured: the Department of Commerce", what='The Herbert C. Hoover Building, Washington', zoom=[1.03, 1.08], labAt=['sec', -.2])])
e(10, 'limit', [Z('zline', w=1200, ls=84, ss=28, cap='the chips Nvidia may sell to China', at=.25, items=[dict(label='top chips', sub='', at=.5, badAt=1.0, bad='restricted, 2022'),
  dict(label='A800', sub='slower, built to fit under the limit', at=['a800', -.3], badAt=['caught', -.1], bad='caught by the tighter limit, 2023'), dict(label='H20', sub='slower again, built for China', at=['h20', -.3])])], flat=False)
e(10, 'worth', [Z('znum', cap='China is worth to Nvidia, a year, about', pre='$', to=17, unit='B', capAt=.3, at=['sev', -.35], dur=1.0, sub='[[13%]] of everything it sells', subAt=['pct', -.3], bar=dict(frac=.13, label='China', rest='everything else', at=['pct', -.1]))], flat=False)
e(10, 'h20lic', [Z('zdate', text='April 2025', at=.15, out=['lic', -2.7]),
  zs('k8_h20', ['lic', -2.5], w=1780, boxes=[((1154, 72, 389, 26), ['lic', -.2])], cap='Nvidia filing with the SEC, 15 April 2025: the H20 now needs a licence', out=['charge', -.8]),
  Z('znum', cap='Nvidia takes a charge of', pre='$', to=4.5, dec=1, unit='B', capAt=['charge', -.6], at=['charge', -.35], dur=1.0)], flat=False)
e(10, 'deal15', [ph('whitehouse', 0, 'August 2025: a deal', 'Nvidia can sell the H20 in China again · the White House, pictured in 2024', what='The White House', zoom=[1.03, 1.1], labAt=.3, subAt=['again', -.3], out=['fifteen', -1.4]),
  zc('bbc_15', ['fifteen', -1.2], marks=[('pct', ['fifteen', -.2])], w=1400, crop=212, cap='BBC News, 11 August 2025', out=['own', -.6]),
  Z('zwords', text='A company paying its own government a [[share of its sales]], in exchange for permission to export', s=66, w=1300, at=['own', -.35])])
e(10, 'beijing', [Z('zveil', at=['summ', -.7], o=.95),
  zc('cac_h20', ['summ', -.5], marks=[('summon', ['summ', -.1]), ('date', ['summ', .6]), ('backdoor', ['back', -.2])], w=1500, cap="Cyberspace Administration of China, 31 July 2025 · the title says it summoned Nvidia over 'backdoor' security risks in the H20", out=['blog', -.6]),
  zs('nv_backdoors', ['blog', -.4], w=1640, crop=95, cap="Nvidia's own blog, 5 August 2025")], map=KEEP)
e(10, 'sixty', [ph('dc_china', 0, 'Beijing restricts the sales', 'pictured: a data centre in China', what='A data centre in China (CNPC)', zoom=[1.03, 1.1], b=.85, labAt=['help', 1.3], out=['sixty', -.85]),
  Z('znum', cap='the H20 deal brings in about', pre='$', to=60, unit='M', capAt=['sixty', -.65], at=['sixty', -.35], dur=1.0, sub='China, before: about [[$17B]] a year', subAt=['sixty', .9], out=['reg', -.65]),
  zc('samr_law', ['reg', -.45], marks=[('viol', ['law', -.6]), ('further', ['law', .3]), ('law', ['law', .9])], w=1100, cap="China's market regulator, 15 September 2025 · the title says Nvidia violated the Anti-Monopoly Law and faces further investigation")])
e(10, 'zero', [zc('toms_95', .3, marks=[('95', ['q', .9]), ('zero', ['zero', -.1])], w=1300, cap="Tom's Hardware, 19 October 2025", out=['both', -.6]),
  Z('zline', w=900, ls=76, ss=30, cap='squeezed from both sides', at=['both', -.35], items=[dict(label='Washington', sub='limits what he can sell', at=['both', 1.7]), dict(label='Beijing', sub='limits what its companies can buy', at=['both', 3.8])])], flat=False)
e(10, 'h200', [Z('zdate', text='December 2025', sub='another deal', at=.15, subAt=1.2, out=['trump', -.65]),
  Z('zwho', photo='trump', pos='50% 18%', pw=400, ph=500, name='Donald Trump', role='President of the United States · official portrait', at=['trump', -.5], out=['h200', -1.3]),
  zc('truth_h200', ['h200', -1.1], marks=[('h200', ['h200', -.1]), ('approved', ['h200', .9]), ('pct', ['share', -.3])], w=940, cap='Donald Trump on Truth Social, 8 December 2025')], flat=False)
e(10, 'council', [Z('zveil', at=0, d=.01, o=.96, out=['may', -.5]),
  zc('wh_pcast_head', .2, marks=[('council', ['mar', .8])], w=1300, cap='The White House, 25 March 2026', out=['mar', 2.9]),
  zc('wh_pcast_list', ['mar', 3.1], marks=[('huang', ['mar', 3.6])], w=520, cap='the same release: the members', out=['may', -.6]),
  Z('zveil', at=['summer', -.45], o=.95),
  zc('q10_h200', ['summer', -.25], marks=[('h200', ['summer', .2]), ('restricted', ['restr', -.2])], w=1780, cap="Nvidia's quarterly report, filed with the SEC, 26 August 2026")], map=KEEP)
e(10, 'smuggle', [Z('zveil', at=0, d=.01, o=.97, out=['else', -.6]),
  Z('zwords', top='a second problem · the one that matters for this story', text='Smuggling', s=170, at=['second', -.3], textAt=['smug', -.2], out=['else', -.75])], map=KEEP)
e(10, 'megaspeed', [Z('zwords', top='October 2025 · The New York Times reports', text='the Commerce Department is investigating a customer of Nvidia’s called [[Megaspeed]]', s=64, w=1300, at=['nyt', -.5], textAt=['nyt', 1.4], out=['sg', -.85]),
  ph('sg_port', ['sg', -.7], 'Megaspeed', 'a cloud company based in Singapore · pictured: the port of Singapore', what='The port of Singapore', zoom=[1.03, 1.1], labAt=['sg', -.2], out=['inc', -1.3]),
  Z('zline', w=900, ls=110, ss=28, cap='Megaspeed', at=['inc', -1.1], items=[dict(label='2015', sub='incorporated, as part of a Chinese gaming company', at=['inc', -.3]), dict(label='2023', sub='takes its new name', at=['name', -.3])])])
e(10, 'shipments', [Z('znum', cap='shipments of restricted Nvidia technology to it in one year: more than', to=200, capAt=.3, at=['two', -.35], dur=1.1, sub='counted by The New York Times', out=['seven', -2.7]),
  zs('fortune_megaspeed', ['seven', -2.5], w=1250, top=95, crop=400, boxes=[((13, 299, 961, 86), ['seven', -.1])], cap='Fortune, 11 November 2026 · reported, not confirmed by Nvidia')], flat=False)
e(10, 'denies', [zc('megaspeed_stmt', .15, marks=[('seriously', .9), ('cooperated', 1.5)], w=900, cap="Megaspeed's own statement, released 12 November 2026", out=['nv', -.55]),
  Z('zlist', title='the replies · paraphrased', w=1300, s=50, at=['nv', -.4], items=[dict(text='Megaspeed denies doing anything wrong', at=['nv', -.4]), dict(text='Nvidia: no evidence that chips were diverted', at=['nv', -.2]), dict(text='Singapore: investigating the company under its own laws', at=['sg', -.2])])], flat=False)
e(10, 'culper', [zc('culper_listing', .25, marks=[('date', .8), ('title', 1.4)], w=1400, cap="culperresearch.com: the short seller's own listing of its report", out=['fifth', -.65]),
  Z('znum', cap="Culper's claim: of Nvidia's AI chip revenue, really driven by China through diverted chips", text='more than [[a fifth]]', s=150, capAt=['fifth', -.5], at=['fifth', -.35], sub='that is an [[allegation]] too', subAt=['alleg', -.3])], flat=False)
e(10, 'report', [Z('zdate', text='October [[29]] 2026', sub='The New York Times publishes another report', at=['oct', -.4], subAt=['oct', 1.6], out=['asset', -2.7]),
  Z('zwords', top='the report says American officials believe', text='a former Megaspeed executive is an [[asset of Chinese intelligence]]', s=68, w=1300, at=['asset', -2.5], textAt=['asset', -1.3], out=['close', -1.5]),
  Z('zwords', text='and that this person had been [[close to Jensen Huang]]', s=72, w=1300, at=['close', -1.3], out=['alleg', -.5]),
  Z('zwords', text='An allegation. [[No charges]] have been announced.', s=84, w=1300, at=['alleg', -.3])], flat=False)
e(10, 'replies', [Z('zlist', title='Nvidia says · paraphrased', w=1300, s=48, at=.15, items=[dict(text='The smuggling claims were investigated and debunked', at=.4), dict(text='Huang’s contact with the executive was nothing unusual', at=['contact', -.3])], out=['china', -.55]),
  zc('star_groundless', ['china', -.35], marks=[('groundless', ['ground', -.1])], w=1200, cap="The Star, 30 October 2026 · the ministry's own English transcript says 'unsubstantiated'")], flat=False)
e(10, 'ten', [Z('zdate', top='ten days later', text='November [[8]] 2026', at=.2)], flat=False)

"""Chapter 7, in the editorial kinds. The web of deals is told with the real announcements and plain lists: no drawn network."""
from ed5 import *
e(7, 'deepseek', [Z('zdate', text='January [[27]] 2025', at=.15, out=['ds', -.6]),
  Z('znum', cap='DeepSeek, a Chinese startup, says it trained its model for under', pre='$', to=6, unit='M', capAt=['ds', -.35], at=['six', -.35], dur=.8, sub="on Nvidia's lower-grade chips", subAt=['lower', -.3], out=['maybe', -.6]),
  Z('zwords', top="if that's true", text='maybe the world needs [[far fewer chips]]', s=96, at=['maybe', -.4], textAt=['maybe', -.1])], flat=False)
e(7, 'loss', [Z('znum', cap="Nvidia's shares, in one day: almost", pre='−', to=17, unit='%', capAt=.3, at=['fall', -.35], dur=.8, sub='[[$593B]] of value disappears', subAt=['bn', -.3], out=['big', -1.1]),
  zs('reuters_deepseek', ['big', -.9], w=1500, boxes=[((211, 184, 709, 64), ['big', -.1])], cap='Reuters, 27 January 2025')], flat=False)
e(7, 'orders', [Z('zline', w=1440, ls=84, ss=27, cap='and then the orders keep coming anyway', at=.15, items=[dict(label='$1T', sub='May 2023', at=.5), dict(label='$2T', sub='March 2024', at=.8), dict(label='$3.3T', sub='June 2024', at=1.1),
  dict(label='$4T', sub='July 2025 · the first company ever', at=['four', -.3]), dict(label='$5T', sub='October 2025', at=['five', -.3])])], flat=False)
e(7, 'who', [Z('zwords', text='Look at who is buying, and where [[their money]] comes from', s=76, w=1200, at=['look', -.2], out=['sep', -.6]),
  Z('zdate', text='September [[22]] 2025', at=['sep', -.3], out=['hund', -1.9]),
  zc('pr_openai_head', ['hund', -1.7], marks=[('gw', ['gw', -.2])], w=1680, dy=-70, cap='Nvidia newsroom, 22 September 2025'),
  zc('pr_openai_100b', ['hund', -1.0], marks=[('amt', ['hund', -.2])], w=1680, dy=92)], flat=False)
e(7, 'anth', [zs('anth_ms_nv', .15, w=1180, boxes=[((70, 556, 800, 44), ['ten', -.2]), ((70, 452, 725, 44), ['buy', -.2])], cap='anthropic.com, 18 November 2025')], flat=False)
e(7, 'more', [zc('pr_intel_para', .15, marks=[('amt', ['five', -.1])], w=1700, cap='Nvidia newsroom, 18 September 2025', out=['xai', -.6]),
  Z('zlist', title='it also invests in', w=800, s=62, at=['xai', -.45], items=[dict(text='xAI', at=['xai', -.2]), dict(text='CoreWeave', at=['core', -.2]), dict(text='Nebius', at=['neb', -.2])])], flat=False)
e(7, 'circular', [zs('yahoo_circular', .2, w=1300, boxes=[((779, 110, 252, 64), ['circ', -.1]), ((25, 184, 308, 64), ['circ', .25])], cap='Yahoo Finance, 29 November 2025', out=['hands', -1.3]),
  Z('zlist', title="the critics' argument · Nvidia disputes it", w=1240, s=56, at=['hands', -1.1], items=[dict(text='Nvidia hands a customer money', at=['hands', -.2]), dict(text='The customer hands it back, for chips', at=['back', -.2]), dict(text='Nvidia counts it as revenue', at=['rev', -.2])])], flat=False)
e(7, 'critics', [Z('zwords', text='“suspicious revenue recognition”', s=92, at=['burry', -.2], textAt=['susp', -.2], by='Michael Burry, investor', byAt=['burry', 0], out=['chanos', -.6]),
  Z('zwords', text='Nvidia is putting money into [[money-losing companies]] so that they can order its chips.', s=66, w=1300, at=['chanos', -.3], textAt=['chanos', .9], by='Jim Chanos, short seller · paraphrased', byAt=['chanos', -.1])], flat=False)
e(7, 'memo', [Z('znum', text='7 [[pages]]', s=230, cap="Nvidia's answer: a memo to Wall Street analysts", capAt=.3, at=['memo', -.3], out=['lend', -.8]),
  Z('zlist', title='the memo says · paraphrased', w=1240, s=56, at=['lend', -.6], items=[dict(text='Growth does not rely on lending to customers', at=['lend', -.2]), dict(text='Customers pay within 53 days', at=['days', -.2])], out=['fraud', -.9]),
  Z('zwords', text='“NVIDIA does not resemble historical [[accounting frauds]]”', s=80, w=1300, at=['fraud', -.7], by="Nvidia's memo, in its words", byAt=['fraud', -.3])], flat=False)
e(7, 'exit', [Z('znum', text='SoftBank', s=200, cap='one of the biggest technology investors in the world', capAt=['soft', .7], at=['soft', -.3], sub='sells its [[entire]] Nvidia stake', subAt=['sells', -.3], out=['exit', -3.7]),
  ph('openai_hq', ['exit', -3.5], "Nvidia's customers look for an exit", "they have noticed how much they are paying · pictured: OpenAI's headquarters, San Francisco", what="OpenAI's headquarters, San Francisco", pos='50% 40%', zoom=[1.12, 1.04], b=.8, labAt=['exit', -1.8], out=['amd', -1.5]),
  Z('zlist', title='OpenAI signs chip deals with', w=820, s=62, at=['amd', -1.3], items=[dict(text='AMD', at=['amd', -.2]), dict(text='Broadcom', at=['bro', -.2]), dict(text='Cerebras', note='a startup', at=['cer', -.2])])])
e(7, 'tpu', [zs('reg_tpu', .25, w=1640, crop=205, cap='The Register, 25 November 2025', out=['gen', -2.7]),
  Z('zwords', top="Nvidia's response, posted on X", text='“Nvidia is [[a generation ahead]] of the industry.”', s=88, w=1300, at=['gen', -2.5], textAt=['gen', -.7], by='Nvidia Newsroom', byAt=['gen', .6])], flat=False)
e(7, 'groq', [Z('znum', cap='a month later, Nvidia agrees to pay', pre='$', to=20, unit='B', capAt=.25, at=['twenty', -.35], dur=1.0, sub='the reported price', out=['grok', -.95]),
  zs('groq_head', ['grok', -.8], w=1180, cap="Groq's own announcement, December 2025")], flat=False)
e(7, 'doubts', [Z('zwords', top='The Wall Street Journal reports, early 2026 · paraphrased', text='people inside Nvidia have [[doubts]] about the OpenAI deal', s=72, w=1300, at=['wsj', -.4], textAt=['wsj', 1.5], out=['non', -.9]),
  Z('zwords', top='Huang calls the report', text='“nonsense”', s=190, at=['non', -.7], textAt=['non', -.2])], flat=False)
e(7, 'trillion', [Z('zwho', photo='jensen2', pos='50% 20%', pw=420, ph=520, name='Jensen Huang', role='March 2026', note='photographed in April 2026', at=.3, roleAt=['mar', -.2], out=['tril', -.9]),
  Z('znum', cap='orders Nvidia expects for its two newest generations of chips', pre='$', to=1, unit='T', capAt=['tril', -.7], at=['tril', -.35], dur=.8)], flat=False)
e(7, 'peak', [Z('zdate', text='October [[6]] 2026', sub='Nvidia closes at the highest price in its history', at=.15, subAt=2.3, out=['worth', -.75]),
  Z('znum', cap='the company is worth about', pre='$', to=5.78, dec=2, unit='T', capAt=['worth', -.4], at=['worth', -.3], dur=1.0, out=['slide', -.45]),
  ph('dc_racks', ['slide', -.25], 'Then it starts to slide', 'investors grow nervous about the debt behind AI data centres · pictured: a data centre', what='A data centre aisle', pos='50% 30%', zoom=[1.16, 1.06], b=.6, sat=.6, labAt=['slide', -.1], subAt=['debt', -.9], out=['fifth', -1.0]),
  Z('znum', cap='by early November, the stock has lost about', pre='−', to=20, unit='%', capAt=['fifth', -.8], at=['fifth', -.35], dur=.8, sub='of its value')])
e(7, 'two', [zs('pr_ceo', .15, w=1500, crop=212, boxes=[((109, 96, 255, 24), .9)], cap='Nvidia press release, 12 November 2026', out=['two', -1.0]),
  Z('zwords', text='Two things about how Nvidia is [[built]]', s=96, w=1300, at=['two', -.8], type=1.5)], flat=False)

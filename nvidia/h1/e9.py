"""Chapter 9, in the editorial kinds."""
from ed5 import *
e(9, 'fabless', [zs('k10_fabless', .3, w=1780, boxes=[((116, 43, 448, 19), ['make', -.1])], cap="Nvidia's annual report · filed with the SEC", out=['designs', -.55]),
  Z('zline', w=900, ls=62, ss=32, at=['designs', -.4], items=[dict(label='Nvidia', sub='designs the chips', at=['designs', -.25]), dict(label='someone else', sub='manufactures them', at=['else', -.3])])], flat=False)
e(9, 'y1997', [ph('riva_card', 0, what='A RIVA 128 card (Diamond Viper V330)', b=.62, zoom=[1.12, 1.04], out=['y97', -.55]),
  Z('zdate', text='1997', s=220, sub='Nvidia has 50 to 60 employees · and needs a factory willing to build its next chip', at=['y97', -.3], subAt=['emp', -.3])])
e(9, 'tsmc', [ph('tsmc', 0, 'Taiwan Semiconductor Manufacturing Company', 'TSMC · pictured: one of its fabs in Taiwan, photographed in 2025', what='A TSMC fab, Taiwan', zoom=[1.03, 1.11], ls=54, labAt=['taiwan', 1.0], subAt=['tsmc', -.2], out=['sj', -.5]),
  Z('zwords', top='Huang contacts its office in San Jose', text='no reply', s=160, at=['sj', -.3], textAt=['nobody', -.2])])
e(9, 'letter', [Z('zwho', photo='p_chang', pos='50% 20%', pw=420, ph=520, top='a letter, addressed to the founder', name='Morris Chang', role='founder of TSMC · as he told the Acquired podcast', at=['letter', .2], nameAt=['chang', -.2], roleAt=['mail', -.2],
  quote='The letter made him [[curious]], and irritated him a little.', quoteAt=['curious', -.3], qs=46, tw=820)], flat=False)
e(9, 'call', [Z('zwords', top='Chang is due in America the following week', text='He dials the number on the letterhead', s=74, w=1200, at=['due', -.4], textAt=['dials', -.5], out=['ans', -.5]),
  Z('zwords', top='Huang answers · there is noise in the background', text='“Quiet! [[Morris Chang]] is calling me!”', s=96, w=1300, at=['ans', -.2], textAt=['quiet', -.2], by='Jensen Huang, as Chang remembers it', byAt=['quiet', 1.2])], flat=False)
e(9, 'bold', [Z('zwords', top='they meet · Huang tells him', text='This chip will save Nvidia, and make it one of TSMC’s [[major customers]].', s=70, w=1300, at=.2, textAt=['save', -.7], by='paraphrased', byAt=['major', .8], out=['fifty', -1.9]),
  Z('znum', cap='back then, a major customer meant about', pre='$', to=50, unit='M', capAt=['fifty', -1.6], at=['fifty', -.35], dur=.9, sub='a year · “quite a bold statement”, says Chang', subAt=['boldq', -.3])], flat=False)
e(9, 'top', [Z('znum', cap="within two to three years, Nvidia is in TSMC's", text='top [[5]]', s=260, capAt=.3, at=['five', -.35], out=['pays', -3.0]),
  Z('znum', cap="2023 · by one analyst's estimate, Nvidia pays TSMC", pre='$', to=7.7, dec=1, unit='B', capAt=['pays', -2.7], at=['pays', -.35], dur=.9, out=['pod', -1.5]),
  zs('eweek_tsmc', ['pod', -1.3], w=1700, boxes=[((997, 36, 547, 57), ['pod', .5])], cap='eWeek, 23 January 2026', out=['largest', -3.8]),
  Z('zwho', photo='jensen1', pos='40% 20%', pw=420, ph=520, name='Jensen Huang', role='on a podcast, January 2026', note='photographed in April 2026', at=['largest', -3.7], quote='“Morris will be happy to know Nvidia is TSMC’s [[largest customer]] now.”', quoteAt=['largest', -3.3], qs=48, tw=840)], flat=False)
e(9, 'circle', [Z('zveil', at=['itself', -.5], o=.96),
  zs('k10_taiwan', ['itself', -.3], w=1780, boxes=[((19, 65, 662, 22), ['geo', -.1])], cap="Nvidia's annual report · risk factors", out=['geo', 1.5]),
  Z('zwords', top='among the risks Nvidia lists for investors', text='“geopolitical tensions, such as those involving [[Taiwan and China]]”', s=70, w=1300, at=['geo', 1.7])], map=KEEP)
e(9, 'arizona', [Z('zdate', top='so it starts to hedge', text='October 2025', at=['oct', -.3], out=['phx', -.95]),
  ph('tsmc_az', ['phx', -.8], 'Phoenix, Arizona', "Huang stands inside a TSMC factory · pictured: the site under construction, 2023", what="TSMC's site in Phoenix, Arizona", zoom=[1.03, 1.1], labAt=['phx', -.2], out=['soil', -1.5]),
  zc('blog_tsmc_head', ['soil', -1.3], marks=[('first', ['soil', -.7]), ('us', ['soil', -.1])], w=1500, cap="Nvidia's own blog, 17 October 2025", out=['mil', -2.0]),
  Z('zwords', top='how many has Nvidia ordered?', text='“We’ve ordered in [[the millions]].”', s=100, at=['mil', -1.8], textAt=['mil', -.5], by='Jensen Huang', byAt=['mil', .6])])
e(9, 'pledges', [Z('znum', cap="TSMC's Arizona site, eventually", pre='$', to=165, unit='B', capAt=.3, at=['az', -.35], dur=1.0, sub='and [[six]] factories', subAt=['six', -.3], out=['nv', -1.5]),
  Z('znum', cap="Nvidia's pledge: AI infrastructure in the United States", pre='$', to=500, unit='B', capAt=['nv', -1.3], at=['nv', -.35], dur=1.1)], flat=False)
e(9, 'between', [], map=KEEP)

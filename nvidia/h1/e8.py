"""Chapter 8, in the editorial kinds. People are the photographs the channel owner supplied; the rest is type and real pages."""
from ed5 import *
e(8, 'man', [ph('jensen2', 0, 'Jensen Huang', 'chief executive since 1993 · photographed in 2026', what='Jensen Huang at Stanford, 30 April 2026', pos='50% 16%', zoom=[1.02, 1.07], labAt=['man', -.5])], enter='fade')
e(8, 'reports', [Z('zline', w=900, ls=130, ss=32, cap='people reporting directly to the chief executive', at=.15, items=[dict(label='5 to 7', sub='most chief executives', at=['five', -.3]), dict(label='60', sub='Jensen Huang, roughly', at=['sixty', -.4])])], flat=False)
e(8, 'oneonone', [zs('ent_oneonone', .15, w=1300, top=70, crop=330, cap='Entrepreneur, 30 March 2026', out=['q1', -.7]),
  Z('zwords', text='“I don’t have one-on-ones with them because it’s [[impossible]].”', s=74, w=1280, at=['q1', -.4], by='Jensen Huang · Lex Fridman Podcast, 2026', byAt=['q1', .5], out=['front', -.5]),
  Z('zwords', top='problems get solved in front of everyone', text='“We present a problem, and all of us [[attack it]].”', s=78, w=1280, at=['front', -.3], textAt=['q2', -.2], by='Jensen Huang', byAt=['q2', .8])], flat=False)
e(8, 'office', [ph('nv_hq', 0, 'No fixed office', "pictured: Nvidia's headquarters, Santa Clara", what="Nvidia's headquarters, Santa Clara", pos='30% 60%', zoom=[1.14, 1.05], labAt=['office', -.2], out=['seven', -.65]),
  Z('znum', text='7 [[days a week]]', s=190, at=['seven', -.35], sub='working, or thinking about work, every waking moment', subAt=['awake', -.3])])
e(8, 'haas', [Z('zwords', text='A boss known for reaching down into [[different layers]] of the organization.', s=70, w=1300, at=.3, textAt=['layers', -1.2], by='Rene Haas, chief executive of Arm, formerly at Nvidia · paraphrased', byAt=.4)], flat=False)
e(8, 'still', [ph('riva128', 0, 'Three decades after the RIVA 128', what='A RIVA 128 chip', zoom=[1.1, 1.03], b=.8, labAt=['three', .2], out=['dec', -.55]),
  Z('znum', text='30 [[days]]', s=250, cap='December 2025 · the feeling of being', capAt=['dec', -.3], at=['thirty', -.35], sub='from going out of business: it [[doesn’t leave]]', subAt=['leave', -.3], out=['vp', -.5]),
  Z('zwords', text='Working at Nvidia feels [[existential]] every day.', s=80, w=1300, at=['vp', -.2], textAt=['exist', -.8], by='an Nvidia vice president · paraphrased', byAt=['vp', -.1])])
e(8, 'stay', [Z('znum', to=7, s=300, cap='and yet people stay · by 2023, of his direct reports', capAt=['stay', -.2], at=['seven', -.35], dur=.6, sub='had been at Nvidia for more than [[20 years]]', subAt=['twenty', -.3])], flat=False)
e(8, 'family', [Z('zwho', photo='p_lori2', pos='50% 24%', pw=420, ph=520, name='Lori Huang', role='his wife · once his lab partner', at=['wife', -.4], quote='Both of their children work at Nvidia.', quoteAt=['kids', -.2], qs=40, tw=760, out=['amd', -.6]),
  Z('zwords', text='the chief executive of AMD, Nvidia’s main rival in graphics chips?', s=62, w=1200, at=['amd', -.3], out=['su', -.55]),
  Z('zwho', photo='p_su', pos='50% 26%', pw=420, ph=520, name='Lisa Su', role='chief executive of AMD', at=['su', -.4], quote='His [[cousin]].', quoteAt=['cousin', -.15], qs=64, tw=700)], flat=False)
e(8, 'priem', [zs('s1_officers', .2, w=1500, boxes=[((13, 212, 882, 27), ['priem', -.1])], cap="Nvidia's IPO prospectus, 1999: the officers", out=['ret', -1.0]),
  Z('zwho', photo='p_priem', pos='50% 22%', pw=420, ph=520, name='Curtis Priem', role='co-founder · retired in 2003', at=['ret', -.65], roleAt=['ret', -.2], quote='By 2006 he had sold [[every share]] he owned.', quoteAt=['sold', -.3], qs=44, tw=780)], flat=False)
e(8, 'seventy', [Z('znum', cap="Priem's share of Nvidia at the IPO", to=12.8, dec=1, unit='%', capAt=.3, at=['ipo', -.35], dur=.9, out=['forbes', -.6]),
  zc('forbes_priem', ['forbes', -.4], marks=[('amt', ['seventy', -.2])], w=1300, cap='Forbes, 26 November 2023', out=['gave', -.75]),
  Z('znum', cap='given to his old university instead', pre='$', to=275, unit='M', capAt=['gave', -.55], at=['gave', -.35], dur=1.0)], flat=False)
e(8, 'never', [Z('zwho', photo='jensen1', pos='40% 20%', pw=420, ph=520, name='Jensen Huang', role='never left', note='photographed in 2026', at=.15, roleAt=['never', -.1], out=['forbes', -.3]),
  Z('znum', cap='his fortune · Forbes, 2026 · above', pre='$', to=200, unit='B', capAt=['forbes', -.1], at=['two', -.35], dur=1.0, sub='he owns about [[3.6%]] of Nvidia · more than any other individual', subAt=['own', -.3])], flat=False)
e(8, 'fine', [zs('k10_succession', .3, w=1780, boxes=[((205, 168, 637, 19), ['dep', -.1]), ((853, 168, 433, 19), ['succ', -.1])], cap="Nvidia's annual report for fiscal 2026 · risk factors · filed with the SEC", out=['dep', 1.9]),
  Z('zwords', text='“highly dependent on the services of our [[longstanding executive team]]”', s=72, w=1300, at=['dep', 2.1], by="Nvidia's annual report, fiscal 2026", out=['list', -.5]),
  Z('zwords', top='and in its list of things that could go wrong', text='“Failure to ensure effective [[succession planning]]”', s=78, w=1300, at=['list', -.3], textAt=['succ', -.3], by="Nvidia's annual report, fiscal 2026", byAt=['succ', .9])], flat=False)
e(8, 'nochair', [Z('zline', w=860, ls=210, ss=34, y=600, cap='Nvidia, 1993 to 2026', at=.2, items=[dict(label='1', sub='chief executive', at=['never', -.3]), dict(label='0', sub='chairmen of the board', at=['chair', -.3])])], flat=False)
e(8, 'island', [Z('zwords', top='the first thing', text='One man.', s=150, at=['one', -.35], out=['island', -.75]),
  ph('taipei', ['island', -.6], 'One island', what='Taipei, Taiwan', zoom=[1.03, 1.1], labAt=['island', -.15])])

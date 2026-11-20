"""Chapter 4, The Customer, in the editorial kinds."""
from ed5 import *
NOH = 'NASA oral history, 15 January 2013'
e(4, 'back', [Z('zdate', top='two years earlier', text='2006', s=240, at=['back', -.5])], flat=False)
e(4, 'shuttle', [ph('shuttle', 0, 'The Space Shuttle', 'heading for retirement · the last one will fly in 2011', what='Atlantis, the final Shuttle launch, 8 July 2011', pos='50% 38%', zoom=[1.02, 1.12], labAt=['ret', -.7], subAt=['last', -.2])], enter='fade')
e(4, 'cots', [Z('zdate', text='August [[2006]]', at=['aug', -.4], out=['signs', -.5]), zc('sp_cots', ['signs', -.35], w=1400, cap='Space.com, August 2006')], flat=False)
e(4, 'd278', [Z('znum', cap='the deal', pre='$', to=278, unit='M', at=['worth', -.2], dur=1.1, sub='Commercial Orbital Transportation Services, 2006', out=['many', -.8]),
  zc('sho_278', ['many', -.65], marks=[('big', ['many', .1])], w=1700, cap='Gwynne Shotwell, ' + NOH)], flat=False)
e(4, 'deal', [Z('zlist', title='cost-plus: how most government space contracts work', w=1000, s=46, at=['plus', -.4], items=[dict(text='the government covers the costs', at=['covers', -.2]), dict(text='then adds a profit on top', at=['profit', -.2])], out=['sum', -.35]),
  zc('sho_cost', ['sum', -.2], marks=[('cost', ['min', -.3]), ('effort', ['max', -.3])], w=1700, cap='Gwynne Shotwell, ' + NOH, out=['fixed', -.6]),
  Z('zlist', title='this deal', w=1000, s=46, at=['fixed', -.45], items=[dict(text='the price is fixed', at=['fixed', -.2]), dict(text="over budget is SpaceX's problem", at=['over', -.2])])], flat=False)
e(4, 'step', [zc('koe_step', .2, marks=[('step', ['step', -.2])], w=1700, cap='Hans Koenigsmann, ' + NOH)], flat=False)
e(4, 'f9first', [ph('f9_hangar', 0, 'June 2010', 'Falcon 9 flies for the first time', what="A Falcon 9 first stage in SpaceX's hangar at Cape Canaveral, 2012", zoom=[1.03, 1.12], labAt=.25, subAt=['flies', -.3])], enter='fade')
e(4, 'heroes', [ph('full_moon', 0, what='The Moon, from the Space Station, 2006', b=.55, vig=.75, pos='50% 40%', zoom=[1.08, 1.0]),
  Z('zline', w=820, ls=60, ss=30, at=['neil', -.4], items=[dict(label='Neil Armstrong', sub='the first man on the Moon', at=['neil', -.2]), dict(label='Gene Cernan', sub='the last', at=['gene', -.2])],
    foot='testify to Congress against relying on private companies', footAt=['test', -.2])])
e(4, 'tv', [zc('space_60', .2, w=1400, cap='Space.com, March 2012', out=['heroes', -.75]),
  Z('zwords', text='“Those guys are [[heroes]] of mine, so it’s really tough.”', s=82, at=['heroes', -.6], by='Elon Musk, to CBS 60 Minutes, March 2012', byAt=['heroes', .9], out=['visit', -.75]),
  Z('zwords', text='“I wish they would come and visit.”', s=88, at=['visit', -.6], by='Elon Musk, to CBS 60 Minutes, March 2012', byAt=['visit', .2])], flat=False)
e(4, 'dragon', [ph('dragon_app', 0, 'May 2012', 'Dragon, on its way to the International Space Station', what='Dragon on its way in to the station, 25 May 2012', zoom=[1.03, 1.12], labAt=.25, subAt=['sends', -.2])], enter='fade')
e(4, 'hold', [ph('dragon_release', 0, 'The approach', "Dragon's sensors disagree · it backs away for a software update", what='The same Dragon at the Station, 31 May 2012', zoom=[1.12, 1.02], labAt=['smooth', -.4], subAt=['sens', -.3])])
e(4, 'sure', [zc('sho_sure', .15, marks=[('sure', ['sure', -.3])], w=1700, cap='Gwynne Shotwell, ' + NOH)], flat=False)
e(4, 'grab', [ph('dragon_grapple', 0, 'May 25, 2012', "astronaut Don Pettit reaches out with the station's arm", what="Dragon on the end of the station's arm, 25 May 2012", pos='50% 45%', zoom=[1.02, 1.12], labAt=.3, subAt=['don', -.2]),
  Z('zwords', veil=.62, text='“We’ve got us a Dragon by the [[tail]].”', s=88, at=['radio', -.2], by='Don Pettit, station to Houston', byAt=['tail', .3])])
e(4, 'attached', [zc('sp_dragon', .15, w=1400, cap='Space.com, May 2012')], flat=False)
e(4, 'right', [Z('zwho', photo='p_musk_14w', pos='50% 16%', name='Elon Musk', role='25 May 2012', note='photographed in 2014', quote='“There’s so much that could have gone wrong, and it went [[right]].”', qs=46, tw=820, at=.15, quoteAt=['says', .7])], flat=False)
e(4, 'has3', [ph('f9_pad', 0, 'October 2012', 'a rocket, a spaceship, and NASA as a customer', what='Falcon 9 and Dragon at Cape Canaveral, October 2012', zoom=[1.03, 1.12], labAt=['rocket', -.6], subAt=['rocket', -.2])], enter='fade')
e(4, 'next', [], map=KEEP)

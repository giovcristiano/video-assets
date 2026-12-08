# Nimitz 2004: focus points, quote cards (exact wording from facts.md S10, S1, S4, S5) and real-photo prints.
IMG = {}
for k in ['il_n_carrier_night', 'il_n_cic', 'il_n_scope_dots', 'il_n_two_jets', 'il_n_whitewater', 'il_n_descent', 'il_n_mirror', 'il_n_gone',
          'il_n_ready_room', 'il_n_flir_cockpit', 'il_n_tape', 'il_n_internet', 'il_n_hearing', 'il_n_horizon']:
    IMG[k + '.png'] = {'foci': [(.5, .5), (.42, .45), (.58, .5)]}
IMG['hearing23.png'] = {'foci': [(.9, .55), (.88, .5), (.92, .58)]}

ES = 'AATIP "Executive Summary" on the 2004 Nimitz encounter (c. 2009; published 2018)'
M60 = 'CBS 60 Minutes, 16 May 2021'
FRA = 'Cmdr. David Fravor (ret.)'
DIE = 'Lt. Cmdr. Alex Dietrich (ret.)'
CARDS = {
    'ballistic': dict(html='"...from approximately 60,000 feet down to approximately 50 feet <u>in a matter of seconds</u>"', src='A USS Princeton senior chief, as recorded in the ' + ES, side='R', top=280, rot=1.0, dur=7.5, sm=True),
    'whiteboard': dict(html='"It looked like it had <u>a white candy-coated shell</u>, almost like a white board."', src="Fravor's weapons systems officer, as recorded in the " + ES, side='L', top=290, rot=-1.0, dur=7.5, sm=True),
    'aware': dict(html='"Yeah, <u>it was aware we were there</u>."', src=FRA + ', ' + M60, side='R', top=340, rot=1.1, dur=6),
    'four_of_us': dict(html='"There was four of us in the airplanes literally watching this thing for <u>roughly about five minutes</u>."', src=FRA + ', ' + M60, side='L', top=260, rot=-1.0, dur=8, sm=True),
    'cap': dict(html='"You\'re not going to believe this, <u>its at your CAP</u>"', src='USS Princeton ("Poison") to the Fast Eagle flight, as recorded in the ' + ES + '. Spelling as in the original', side='R', top=300, rot=1.1, dur=7, sm=True),
    'hack': dict(html='"There were no jamming cues ... It \'just appeared as if <u>the radar couldn\'t hack it</u>.\'"', src='The second jet\'s weapons systems officer, as recorded in the ' + ES, side='R', top=280, rot=1.0, dur=8, sm=True),
    'stationary': dict(html='"There was <u>no discernable movement</u> from the object with the only closure being a result of the aircraft\'s movement."', src=ES + ', on the infrared recording. Spelling as in the original', side='L', top=250, rot=-1.0, dur=8.5, sm=True),
    'terminated': dict(html='"Reporting terminated at 3rd Fleet, <u>there was no process to share the reporting</u>."', src='U.S. Navy briefing slide on the 14 November 2004 incident, released January 2023', side='R', top=290, rot=1.0, dur=8, sm=True),
    'nothing_done': dict(html='"No one came. That captain was aware. The admiral was aware. <u>Nothing was done</u>."', src=FRA + ', sworn testimony, House Oversight subcommittee, 26 July 2023', side='L', top=280, rot=-1.1, dur=7.5, sm=True),
    'not_world': dict(html='"I can tell you, I think it was <u>not from this world</u>."', src=FRA + ', ABC News, 18 December 2017', side='R', top=320, rot=1.0, dur=7),
    'fly_it': dict(html='"I just know it was really impressive, really fast, and <u>I would like to fly it</u>."', src=FRA + ', ABC News, 18 December 2017', side='L', top=290, rot=-1.0, dur=7.5, sm=True),
    'nerds': dict(html='"I\'ll let the nerds, like, do the math on what it was likely to be. <u>I just happened to be the person that brought back the video</u>."', src='Chad Underwood, former Navy weapons systems officer, New York magazine, 19 December 2019', side='R', top=240, rot=1.0, dur=9, sm=True),
    'incursions': dict(html='"The three videos (one from 2004 and two from 2015) show <u>incursions into our military training ranges</u> by unidentified aerial phenomena."', src='Joseph Gradisher, U.S. Navy spokesman, to NBC News, 19 September 2019', side='R', top=250, rot=1.0, dur=8.5, sm=True),
    'unidentified': dict(html='"The aerial phenomena observed in the videos <u>remain characterized as \'unidentified.\'</u>"', src='U.S. Department of Defense statement, 27 April 2020', side='L', top=300, rot=-1.0, dur=7.5, sm=True),
    'limited': dict(html='"<u>Limited data and inconsistency in reporting</u> are key challenges to evaluating UAP."', src='Office of the Director of National Intelligence, Preliminary Assessment: Unidentified Aerial Phenomena, 25 June 2021', side='R', top=290, rot=1.1, dur=7.5, sm=True),
    'solo': dict(html='"\'Hey man, if I saw this solo, I don\'t know that I would have come back and said anything,\' because <u>it sounds so crazy</u> when I say it."', src=DIE + ', ' + M60, side='L', top=240, rot=-1.0, dur=9, sm=True),
    'better': dict(html='"I don\'t know who\'s building it, who\'s got the technology, who\'s got the brains. But there\'s, there\'s <u>something out there that was better than our airplane</u>."', src=FRA + ', ' + M60, side='R', top=220, rot=1.0, dur=9, sm=True),
    'weird': dict(html='"We don\'t know what it was ... But the point was that <u>it was weird, and we couldn\'t recognize it</u>."', src=DIE + ', to Reuters, 25 June 2021', side='L', top=280, rot=-1.0, dur=8, sm=True),
    'revelation': dict(html='"Releasing files is <u>a process and not a revelation</u>."', src=DIE + ', CBS News, February 2026', side='R', top=320, rot=1.1, dur=7),
}

def P(img, cap, side='R', w=600, h=420, rot=1.2, fx=.5, fy=.5, z=1.0, dur=6, flt=None, top=None):
    d = dict(img=img, x=(1160 if side == 'R' else 150), y=(top if top is not None else 150), w=w, h=h, rot=rot if side == 'R' else -rot, fx=fx, fy=fy, z=z, cap=cap, dur=dur)
    if flt: d['flt'] = flt
    return d

FLT = 'contrast(1.1) brightness(.95)'
INS = {
    'preflight_p': P('preflight.jpg', 'Super Hornet crews before a flight, 2004'),
    'lox14_p': P('lox14.jpg', 'Aboard USS Nimitz, 14 November 2004', side='L', top=320),
    'aegis_ant_p': P('spy_erie.jpg', 'An Aegis SPY-1 radar array'),
    'cic_cg47_p': P('cic_cg47.png', 'Combat information center of an Aegis cruiser', side='L', top=320),
    'cic_cg57_p': P('cic_cg57.jpg', 'Radar watch on an Aegis cruiser'),
    'sci_p': P('sci.jpg', 'San Clemente Island, off southern California', side='L', top=320),
    'e2_brief_p': P('e2_brief.jpg', 'Hawkeye crews briefing aboard Nimitz, 2003', side='L', top=320),
    'cic_capest_p': P('cic_capest.jpg', 'A console in a cruiser\'s combat information center'),
    'iss_baja_p': P('iss_baja.jpg', 'Southern California and Baja California from orbit', side='L', top=320),
    'f18_land_p': P('f18_land03.jpg', 'A Black Aces Super Hornet'),
    'dolly13_p': P('dolly13.jpg', 'Hangar bay, USS Nimitz, 13 November 2004', side='L', top=320),
    'atflir_iwa_p': P('atflir_iwa1.jpg', 'An ATFLIR targeting pod on a Super Hornet', side='L', top=320),
    'shotline_p': P('shotline.jpg', 'Flight deck, USS Nimitz, December 2004'),
    'gilman_p': P('gilman.jpg', 'Capt. Robert J. Gilman, commanding officer of Nimitz in 2004', side='L', top=140, w=440, h=520),
    'e2_approach_p': P('e2_approach.jpg', 'A Hawkeye returning to Nimitz', side='L', top=320),
    'flir_p': P('flir/f0300.jpg', 'A frame of the Nimitz infrared video', flt=FLT),
    'flir_p2': P('flir/f0520.jpg', 'The video titled FLIR, released 27 April 2020', side='L', top=320, flt=FLT),
    'reid_p': P('reid.jpg', 'Senator Harry Reid', side='L', top=140, w=440, h=520, fy=.3),
    'prin_unrep_p': P('prin_unrep.jpg', 'USS Princeton alongside USS Nimitz, 2005'),
    'nasa_uap_p': P('nasa_uap.jpg', 'NASA\'s public meeting on UAP, May 2023', side='L', top=320),
    'grusch_p': P('grusch23.png', 'The hearing, 26 July 2023', side='L', top=320),
    'kirk_slide_p': P('kirk_slide.png', 'An AARO slide shown to NASA, May 2023'),
    'atflir_rust_p': P('atflir_rust.jpg', 'Fitting an ATFLIR pod', side='L', top=320),
    'mellon_p': P('mellon.jpg', 'Christopher Mellon, former Pentagon intelligence official', side='L', top=140, w=440, h=520, fy=.35),
    'vmfa_dir_p': P('vmfa_dir.jpg', 'A Red Devils Hornet, VMFA-232'),
}

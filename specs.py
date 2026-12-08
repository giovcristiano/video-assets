# Phoenix Lights 1997: focus points, quote cards (exact wording from facts.md S10) and real-photo prints.
IMG = {k + '.png': {'foci': f} for k, f in {
    'il_p_street_vee': [(.5, .45), (.5, .3)], 'il_p_highway_north': [(.5, .5), (.55, .4)], 'il_p_telescope': [(.5, .45), (.45, .4)],
    'il_p_peak': [(.5, .4), (.5, .5)], 'il_p_estrella': [(.5, .55), (.45, .5)], 'il_p_camcorder': [(.45, .45), (.55, .5)],
    'il_p_a10_flares': [(.5, .5), (.5, .4)], 'il_p_tower': [(.5, .45), (.55, .5)], 'il_p_pressconf': [(.55, .45), (.45, .5)],
    'il_p_council': [(.5, .45), (.45, .5)], 'il_p_comet': [(.55, .4), (.5, .5)], 'il_p_archive': [(.5, .5), (.45, .45)]}.items()}
IMG['symington1.jpg'] = {'foci': [(.62, .3), (.6, .35)]}
IMG['mccain_1990s.jpg'] = {'foci': [(.6, .3)]}

CNN = 'CNN, 19 June 1997'
USAT = 'USA Today, 18 June 1997'
CARDS = {
    'antsy': dict(html='"When it finally got here and we realized <u>this thing was coming right over us</u>, we really started getting antsy."', src='Tim Ley, north Phoenix. ' + CNN, side='R', top=260, rot=1.0, dur=8, sm=True),
    'threatening': dict(html='"It didn\'t seem <u>threatening</u>."', src='Bobbi Ley. ' + CNN, side='L', top=330, rot=-1.1, dur=5.5),
    'greiner': dict(html='"I may be just a dumb truck driver, but <u>I\'ve seen something that don\'t belong here</u>."', src='Bill Greiner, cement truck driver. ' + USAT + '. Grammar as printed', side='R', top=270, rot=1.0, dur=8, sm=True),
    'greiner2': dict(html='"Before this, if anybody\'d told me they saw a UFO, I would\'ve said, \'Yeah, and <u>I believe in the tooth fairy</u>.\'"', src='Bill Greiner. ' + USAT, side='L', top=260, rot=-1.0, dur=8, sm=True),
    'stares': dict(html='"I asked if anybody knew what this object was and could we check into it. <u>I was met by a whole bunch of stares</u>."', src='Frances Emma Barwood, Phoenix City Council, recalling the meeting. Fox 10 Phoenix, 13 March 2017', side='R', top=250, rot=1.0, dur=8.5, sm=True),
    'ifo': dict(html='"We\'re going to find out whether it was a UFO or whether it was an IFO: <u>an identified flying object</u>."', src='Gov. Fife Symington, morning of 19 June 1997. Deseret News (AP), 20 June 1997', side='L', top=270, rot=-1.0, dur=7.5, sm=True),
    'serious': dict(html='"This just goes to show you guys are <u>entirely too serious</u>."', src='Gov. Fife Symington, press conference, 19 June 1997. Deseret News (AP), 20 June 1997', side='R', top=300, rot=1.1, dur=7),
    'lightshow': dict(html='"<u>One hell of a light show.</u>"', src='An A-10 pilot\'s words, relayed by Capt. Drew Sullins, Maryland Air National Guard. AP, 25 July 1997', side='L', top=330, rot=-1.1, dur=6.5),
    'reenact': dict(html='The Air Force should do "<u>a re-enactment</u> so people can say that\'s what they saw or not what they saw."', src='Councilwoman Frances Emma Barwood. AP, 26 July 1997 (opening words are the AP\'s summary)', side='R', top=280, rot=1.0, dur=6.5, sm=True),
    'faraway': dict(html='"The lights actually were <u>quite far away</u>, much farther than the witnesses and the initial UFO investigators had believed."', src='Dr. Bruce Maccabee, MUFON UFO Journal, February 1999', side='L', top=250, rot=-1.0, dur=8.5, sm=True),
    'planes': dict(html='"<u>They were planes.</u> There\'s no way I could have mistaken that."', src='Mitch Stanley, amateur astronomer, Scottsdale. Phoenix New Times, 5 March 1998', side='R', top=300, rot=1.1, dur=7),
    'pilot': dict(html='"I\'m a pilot, and I know just about every machine that flies. <u>It was bigger than anything that I\'ve ever seen</u>."', src='Fife Symington, former governor of Arizona. Arizona Daily Star and AP, March 2007', side='L', top=260, rot=-1.0, dur=8.5, sm=True),
    'formation': dict(html='"And it was certainly not high-altitude flares because <u>flares don\'t fly in formation</u>."', src='Fife Symington, CNN.com, 9 November 2007', side='R', top=280, rot=1.0, dur=7.5, sm=True),
    'noidea': dict(html='"<u>I have no idea</u> what they were."', src='Dr. Lynne Kitei. Fox 10 Phoenix, 13 March 2017', side='L', top=330, rot=-1.1, dur=6),
}

def P(img, cap, side='R', w=600, h=420, rot=1.2, fx=.5, fy=.5, z=1.0, dur=5.5, flt=None, top=None):
    d = dict(img=img, x=(1160 if side == 'R' else 150), y=(top if top is not None else 150), w=w, h=h, rot=rot if side == 'R' else -rot, fx=fx, fy=fy, z=z, cap=cap, dur=dur)
    if flt: d['flt'] = flt
    return d

INS = {
    'stack_p': P('skyharbor_t3.jpg', 'Sky Harbor Airport, with downtown Phoenix beyond'),
    'halebopp_dv_p': P('halebopp_mar14hbs.jpg', 'Comet Hale-Bopp, 14 March 1997, the night after the lights', side='L', top=320),
    'luke_gate_p': P('luke_sign_1995.jpg', 'Luke Air Force Base, 1995'),
    'a10_formation_p': P('a10_kc135_night.jpg', 'An A-10 Thunderbolt II at night (recent photo)', side='L', top=320),
    'a10_bdu33_p': P('a10_bdu33_bmgr.jpg', 'An A-10 over the Goldwater Range, 2019'),
    'henderson2_p': P('henderson_night2.jpg', 'Henderson, Nevada, at night', side='L', top=320),
    'paulden1_p': P('paulden1.jpg', 'Big Chino Road, Paulden, Arizona'),
    'i17_p': P('paulden_chino.jpg', 'The high desert north of Prescott, from the air', side='L', top=320),
    'skyline_p': P('sky_desert_dusk.jpg', 'The lights of Phoenix at dusk', side='L', top=320),
    'luke_sign_p': P('luke_gate_1995.jpg', 'Luke Air Force Base, Glendale, 1995'),
    'artcc_p': P('skyharbor_t4_air.jpg', 'Terminal 4, Phoenix Sky Harbor (2008)', side='L', top=320),
    'estrella_p': P('estrella1.jpg', 'The Sierra Estrella, south-west of Phoenix'),
    'tower1_p': P('skyharbor_tower1.jpg', 'Sky Harbor\'s control towers, old and new (2010)', side='L', top=320),
    'luke_f16_308_p': P('luke_f16_308.jpg', 'An F-16 from Luke over the Arizona desert, 2001'),
    'capitol_p': P('capitol1.jpg', 'The Arizona State Capitol, Phoenix', side='L', top=320),
    'a10_pair_p': P('a10_104fs_pair.jpg', 'A-10s of Maryland\'s 104th Fighter Squadron (2007)'),
    'flare_c130_p': P('flare_c130_36as.jpg', 'Illumination flares released over a range', side='L', top=320),
    'cityhall_p': P('cityhall_chambers.jpg', 'Phoenix City Council chambers'),
    'flare_cg_p': P('phx_metro_iss.jpg', 'Metropolitan Phoenix at night, from orbit', side='L', top=320),
    'dm_a10s_p': P('a10_formation.jpg', 'A-10s over Tucson, 2006'),
    'luke_sign2_p': P('luke_sign_night_1995.jpg', 'Luke Air Force Base, 1995', side='L', top=320),
    'mccain_p': P('mccain_1990s.jpg', 'Senator John McCain, 1990s', w=440, h=520, top=140, fy=.35),
}

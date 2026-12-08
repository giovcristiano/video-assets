"""Footage for v3: sources (h1/fn_sources.txt: key | YouTube id | who published it | section fetched) and the clips cut from them.
CL: clip -> (source, start s, length s, label, small line[, options])   options: mode 'tv' (small or old footage inside a television), pos, crop.
Starts are seconds into the file on the box (for sources fetched as a section, seconds into that section)."""
import os
EPIC = "Epic Games, used under Epic's Fan Content Policy"
_src = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'fn_sources.txt')
SRC = {}
for l in open(_src):
    if '|' in l: p = l.strip().split('|'); SRC[p[0]] = (p[1], p[2], EPIC if ('Epic' in p[2] or 'Fortnite' in p[2]) and 'no commentary' not in p[2] else ('Publisher trailer' if 'no commentary' not in p[2] and 'Events' not in p[2] else 'Gameplay recording of an Epic event, no commentary'))
for k in ('creative', 'uefn', 'ue5'): SRC[k + '_hd'] = SRC[k]
TV = {'mode': 'tv'}
CL = {
 # Save the World
 'stw_a': ('stw_launch', 2, 8.5, 'Build a fort. Survive the night.', None), 'stw_b': ('stw_launch', 20, 8, 'Save the World', 'Four players, a storm, a fort'), 'stw_c': ('stw_launch', 29.5, 9, 'Save the World', 'Official trailer, 2017'), 'stw_d': ('stw_launch', 38.5, 8.5, 'Fortnite', '25 July 2017 · paid early access'),
 'e3a': ('stw_e3', 20, 9, 'Fortnite', 'Official gameplay trailer, 2017'), 'e3b': ('stw_e3', 50, 9, 'Fortnite', 'Official gameplay trailer, 2017'), 'e3c': ('stw_e3', 80, 9, 'Save the World', 'Made free in April 2026'),
 # the 2011 reveal
 'vga_a': ('vga11', 2, 9.5, 'The reveal', 'December 2011', TV), 'vga_b': ('vga11', 14, 9.5, 'The 2011 trailer', None, TV), 'vga_c': ('vga11', 30, 9.5, 'The 2011 trailer', None, TV), 'vga_d': ('vga11', 51, 5.5, 'Fortnite', 'The 2011 trailer', TV),
 # Battle Royale, 2017 and 2018
 'br_a': ('br17', 4, 8, 'Battle Royale', 'Official trailer, September 2017'), 'br_b': ('br17', 14, 8, 'Battle Royale', 'Official trailer, September 2017'), 'br_c': ('br17', 24, 8, 'One island', None), 'br_d': ('br17', 34, 8, 'Battle Royale', 'September 2017'),
 'br_e': ('br17', 44, 9, 'Fortnite Battle Royale', '26 September 2017 · free'), 'br_f': ('br17', 54, 6, 'Battle Royale', '2017'), 'br_g': ('br17', 62, 8, 'The building', 'Expert players used it constantly'), 'br_h': ('br17', 72, 8, 'Battle Royale', 'Official trailer'),
 'bp_a': ('bp3', 3, 8, 'Battle Pass', 'Official trailer, 2018'), 'bp_b': ('bp3', 12, 9, 'Battle Pass', 'Official trailer, 2018'),
 's4_a': ('s4', 3, 9, 'Season 4', 'Official trailer, 2018'), 's4_b': ('s4', 14, 10, 'Season 4', 'Official trailer, 2018'),
 'mobile_a': ('mobile', 3, 9, 'Fortnite on phones', 'Official trailer, 2018', {'pad': 1}), 'mobile_b': ('mobile', 12, 9.5, 'Fortnite on phones', None, {'pad': 1}), 'switch_a': ('switch', 5, 9, 'Nintendo Switch, June 2018', 'Two million downloads in a day'),
 # other games
 'pubg_a': ('pubg', 9, 8, "PlayerUnknown's Battlegrounds", 'Early access, March 2017'), 'pubg_b': ('pubg', 20, 9, "PlayerUnknown's Battlegrounds", 'A hundred players, one island'), 'pubg_c': ('pubg', 35, 7, "PlayerUnknown's Battlegrounds", None), 'pubg_d': ('pubg', 50, 8, "PlayerUnknown's Battlegrounds", None),
 'par_a': ('paragon', 68, 8, 'Paragon', 'Epic’s first free-to-play game, 2016'), 'par_b': ('paragon', 60, 8, 'Paragon', 'Shut down in 2018'),
 # events
 'mello_a': ('mello', 20, 9.5, 'February 2019', '10.7M people attended'), 'mello_b': ('mello', 60, 9, 'A concert inside the game', 'February 2019'),
 'end_b': ('theend', 110, 9, 'More than a day', 'One of the biggest games in the world could not be played'),
 'travis_a': ('travis', 33, 9, 'April 2020', '12.3M at the first show'), 'travis_b': ('travis', 50, 8.5, 'Five showings', '27.7M different players'),
 'n84_a': ('n84', 4, 8.5, 'Nineteen Eighty-Fortnite', 'Epic’s video, 13 August 2020', {'mode': 'tv', 'crop': 'crop=1440:1080'}), 'n84_b': ('n84', 14, 10.5, 'Nineteen Eighty-Fortnite', None, {'mode': 'tv', 'crop': 'crop=1440:1080'}),
 # chapters
 'ch2_hole': ('ch2', 4, 6.5, None, None), 'ch2_a': ('ch2', 22, 8, 'Chapter 2', 'Official trailer, October 2019'), 'ch2_b': ('ch2', 48, 9.5, 'Chapter 2', '15 October 2019 · a new island'), 'ch2_c': ('ch2', 72.6, 8.5, 'A place they went', None), 'ch2_d': ('ch2', 80.5, 9, 'Fortnite', 'Official trailer, 2019'),
 'c3_a': ('c3', 3, 7, 'Chapter 3', 'December 2021 · now on Unreal Engine 5'), 'c3_b': ('c3', 9, 9, 'Chapter 3', 'Official trailer'), 'c3_c': ('c3', 60, 9, 'Chapter 3', 'Official trailer, 2021'),
 'zb_a': ('zb', 3.5, 7, 'No building', 'March 2022'), 'zb_b': ('zb', 12, 8, 'Zero Build', 'Official trailer, 2022'), 'zb_c': ('zb', 20.5, 9, 'Zero Build', 'Within weeks, a permanent choice'), 'zb_d': ('zb', 30, 8, 'Zero Build', None), 'zb_e': ('zb', 48, 9, 'Zero Build', None),
 'og_a': ('og', 4, 7, 'Fortnite', 'The original island'), 'og_b': ('og', 11, 9, 'The original map', 'November 2023'), 'og_c': ('og', 20, 9, '44M+ people played', 'One day in November 2023'), 'og_d': ('og', 33, 6.5, 'Fortnite', None),
 'c7_a': ('c7', 3.5, 7, 'Chapter 7', 'November 2025'), 'c7_b': ('c7', 11, 9, '7 chapters. 42 seasons.', 'November 2026'), 'c7_c': ('c7', 39, 9, 'Fortnite', 'Chapter 7'),
 # creative and the other games inside Fortnite
 'cr_a': ('creative_hd', 24.45, 3.9, 'Creative', 'December 2018'), 'cr_b': ('creative_hd', 33.2, 5.5, 'Creative', 'Islands made by players'), 'cr_d': ('creative_hd', 58.2, 4.6, 'Creative', None),
 'uefn_a': ('uefn_hd', 0, 5.5, 'Unreal Editor for Fortnite', 'March 2023', {'mode': 'tv', 'crop': 'crop=1920:936:0:0'}), 'uefn_b': ('uefn_hd', 12, 10, 'Unreal Editor for Fortnite', 'Epic’s own tools, in players’ hands', {'mode': 'tv', 'crop': 'crop=1920:936:0:0'}),
 'ue5_a': ('ue5_hd', 5, 9, 'Fortnite', 'Unreal Engine 5'), 'ue5_b': ('ue5_hd', 24, 9, 'Fortnite', 'Unreal Engine 5'),
 'lego_a': ('lego', 9, 9, 'A survival game', 'Made with Lego'), 'lego_b': ('lego', 24, 9, 'Lego Fortnite', '2.4M players at once'), 'lego_c': ('lego', 33, 9, 'Lego Fortnite', None),
 'rr_a': ('rr', 8, 9, 'A racing game', 'From the makers of Rocket League'), 'rr_b': ('rr', 33, 9, 'Rocket Racing', 'Removed in October 2026'), 'fest_a': ('fest', 3, 9, 'A music game', 'From the studio behind Rock Band'),
 'ch2_e': ('ch2', 60, 9, 'Fortnite', 'Official trailer, 2019'), 'zb_f': ('zb', 38, 8, 'Fortnite', 'Official trailer, 2022'), 'c3_e': ('c3', 12, 8, 'Fortnite', 'Official trailer, 2021'), 'lego_d': ('lego', 84, 9, 'Lego Fortnite', None),
 'bal_a': ('ballistic', 15, 9, 'Ballistic', 'Removed in April 2026'), 'bal_b': ('ballistic', 39, 9, 'Ballistic', 'The tactical shooter'),
}

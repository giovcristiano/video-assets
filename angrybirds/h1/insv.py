"""Real moving footage cut into the scenes (27 Nov 2026, Gio: "find anything like ANYTHING ... add it everywhere"). Applied after h1/ins.py: an entry here replaces that scene's entry there.
  ('vlead', source, start, out, label, sub)       footage from the first frame until `out`, then the device or picture under it
  ('vtail', source, start, at, label, sub)        footage from `at` to the end of the scene (several = a sequence)
  ('vmid',  source, start, at, out, label, sub)
  ('vonly', [vtails...])                          the whole scene is footage
  plain ('lead' | 'tail' | 'mid' | 'only') rows from h1/ins.py may be mixed in.
`source` is a key of h1/clips.json (the fetched video), `start` the second inside it. h1/cut.py cuts each clip to the exact length the timeline needs."""
RV = 'Official art · Rovio'
INSV = {
 # cold open
 'how': [('vonly', [('vtail', 'hoax', 5.5, 0, None, None)])],
 'five': [('vlead', 'cine', 6.2, ['five', -.25], 'Angry Birds', 'The first trailer, 2010')],
 'g52': [('vtail', 'ingame', 24.5, ['one', .5], 'Game number 52', None)],
 # 1
 'march': [('lead', 'keil1', ['work', -.4], 'Espoo, March 2009', None), ('vtail', 'ingame', 36.2, ['work', .7], 'The new game', 'As it looked at launch')],
 # 2
 'around': [('lead', 'iisalo2', ['built', .2], 'The designers', 'Rovio at Game Design Expo, 2011'), ('vtail', 'ingame', 24.2, ['built', .2], 'A game, built around the picture', None)],
 'enemy': [('vtail', 'cine', 12.5, ['green', -.3], 'The green pigs', 'From the first trailer, 2010')],
 'rules': [('vtail', 'hoax', 26.0, ['pull', -.3], None, None)],
 'clear': [('vonly', [('vtail', 'hoax', 19.2, 0, None, None)])],
 'chill': [('vlead', 'ingame', .3, ['pol', -.5], 'Chillingo', 'Its Clickgamer label opens the launch trailer')],
 'price': [('vlead', 'ingame', 45.2, ['c', -.5], 'December 2009', 'The game as it launched')],
 # 3
 'slow': [('vonly', [('vtail', 'ingame', 12.3, 0, 'December 2009', 'Not at the top yet')])],
 'hoax': [('vonly', [('vtail', 'hoax', 11.5, 0, 'Mighty Hoax', '11 February 2010 · the first new episode')])],
 'more3': [('lead', 'ipadmm', ['apr', -.9], 'Spring 2010', None), ('vtail', 'fuse', 14.6, ['apr', -.9], 'New levels, 2010', 'April, May, June, July')],
 'sep': [('lead', 'desire2', 1.5, 'September 2010', None), ('vmid', 'fuse', 93.5, 1.5, ['paid', -.7], None, None)],
 'ign': [('vlead', 'cine', 36.2, ['f', -.3], None, None)],
 # 4
 'eagle': [('vonly', [('vtail', 'eagle', 84.2, 0, 'The Mighty Eagle', '23 December 2010 · bought once, inside the game')])],
 'three': [('vonly', [('vtail', 'hallow', 6.2, 0, 'Angry Birds Seasons', 'The second game, October 2010'), ('vtail', 'rio', 9.5, ['rio', -.3], 'Angry Birds Rio', 'The third game, March 2011')])],
 'half': [('vlead', 'hallow', 21.2, ['half', -.4], 'November 2011', None)],
 'space': [('vlead', 'nasa', 3.2, ['ten', -.3], 'Angry Birds Space', 'March 2012 · announced with NASA, from the International Space Station')],
 'bil': [('vlead', 'nasa', 78.5, ['n', -1.1], 'In orbit', 'NASA astronaut Don Pettit, International Space Station, 2012')],
 # 6
 'ab2': [('vonly', [('vtail', 'ab2gp', 9.2, 0, 'Angry Birds 2', '30 July 2015'), ('vtail', 'ab2gp', 30.2, ['free', -.4], 'Free to download', 'With purchases inside')])],
 'fiftym': [('vtail', 'ab2gp', 51.2, ['n', 1.7], 'About 50 million downloads', 'In its first month')],
 # 9
 'plan': [('vonly', [('vtail', 'ab2gp', 39.2, 0, 'Sega’s plan', 'New games, and Angry Birds 2 in mainland China')])],
 # second pass
 'gone': [('vlead', 'classics', 62.6, ['y', 1.3], 'The original', None)],
 'uk': [('vlead', 'ingame', 30.2, ['top', -.5], 'February 2010', None)],
 'imga': [('vonly', [('vtail', 'cine', 48.2, 0, 'Best Casual Game', 'Nominated, International Mobile Gaming Awards, February 2010')])],
 'us': [('lead', 'i3gmbp', ['six', -.4], 'Summer 2010', 'United States'), ('vtail', 'hoax', 33.0, ['stay', -.2], 'Number one in the United States', 'Until October 2010')],
 'webby': [('lead', 'gdc11a', ['w', .6], '2011', 'Game Developers Conference, San Francisco'), ('vtail', 'eagle', 12.2, ['w', .6], 'A Webby Award, 2011', 'Best game on a handheld device')],
 'mins': [('vlead', 'spacegp', 21.2, ['p', -.5], 'May 2012', None)],
 'toons': [('vonly', [('vtail', 'toons', 2.6, 0, 'Angry Birds Toons', 'A cartoon series, March 2013')])],
 'back22': [('vlead', 'classics', 43.6, ['rc', -.3], '31 March 2022', 'The original comes back'), ('vmid', 'classics', 50.6, ['re', -.3], ['c', -.4], 'Rovio Classics: Angry Birds', 'Rebuilt from scratch in a new engine')],
 'red': [('vlead', 'classics', 20.6, ['gone', -.3], '23 February 2023', None)],
 'five2': [('vlead', 'cine', 27.2, ['n', -.4], 'Angry Birds', None)],
 'f2p': [('vonly', [('vtail', 'ab2gp', 64.2, 0, 'Angry Birds 2', 'Free to download'), ('vtail', 'friends', 14.2, ['b', -.3], 'Angry Birds Friends', 'Free to download'), ('vtail', 'dream', 8.6, ['c', -.6], 'Angry Birds Dream Blast', 'A puzzle game, free to download')])],
 # third pass
 'more': [('vonly', [('tail', 'market3', 0, 'A toy line', 'A market stall in Hong Kong, 2012'), ('tail', 'abl2', ['park', -.15], 'A theme park', 'Angry Birds Land, Särkänniemi, Finland'), ('vtail', 'toons', 5.2, ['toon', -.15], 'A cartoon', None), ('vtail', 'movie1', 15.2, ['film', -.15], 'A film', 'It took $352M at the box office')])],
 'fb': [('vlead', 'friends', .3, ['ren', -.4], 'February 2012', 'The game arrives on Facebook')],
 'buy': [('vlead', 'movie1', 39.2, ['anim', -.3], 'June 2011', 'A Hollywood producer is hired to make a film')],
 'tri': [('vonly', [('vtail', 'trilogy', 3.2, 0, 'Angry Birds Trilogy', 'Three games on consoles, September 2012'), ('vtail', 'trilogy', 38.6, ['tri', -1.6], 'Angry Birds Trilogy', 'Three games on consoles, September 2012')])],
 'games': [('vonly', [('vtail', 'piggies', 23.6, 0, 'Bad Piggies', 'September 2012'), ('vtail', 'swars', 15.0, ['sw', -.5], 'Angry Birds Star Wars', 'November 2012'), ('vtail', 'go', 2.6, ['race', -.3], 'A racing game', 'Angry Birds Go!, 2013'), ('vtail', 'epic', 12.2, ['rpg', -.3], 'A role-playing game', 'Angry Birds Epic, 2014')])],
 'riding': [('lead', 'sony1', ['film', -.6], 'Sony Pictures Studios', 'Culver City, California'), ('vtail', 'movie1', 24.2, ['film', -.6], 'Riding on a film', None)],
 'movie': [('vonly', [('vtail', 'movie1', 18.2, 0, 'The Angry Birds Movie', '20 May 2016 · released by Sony Pictures')])],
 'box': [('vlead', 'movie1', 27.2, ['took', -.9], 'The Angry Birds Movie', 'It cost $73M to make')],
 'sonic': [('vonly', [('vtail', 'sonic', 36.2, 0, 'March 2024', 'Sonic the Hedgehog, inside the Angry Birds games for a week')])],
 'done': [('vlead', 'sonic', 6.2, ['d', 3.2], '18 August 2023', 'The deal is completed'), ('tail', 'sega', ['d', 3.0], 'Sega Sammy', 'Osaki Garden Tower, Tokyo: its head office')],
 'y24': [('vonly', [('vtail', 'movie3', 27.2, 0, 'June 2024', 'A third film is announced · pictured: its 2026 trailer'), ('tail', 'para3', ['film', 1.2], 'Paramount Pictures', 'Hollywood'), ('vtail', 'mystery', 2.6, ['mi', -.3], 'Angry Birds Mystery Island', 'Amazon Prime Video, May 2024'), ('vtail', 'blockq', 22.2, ['bq', -.2], 'Angry Birds Block Quest', 'Soft-launched in 2024, criticised over its artwork')])],
 'm3': [('vlead', 'movie3', 42.2, ['jan', -.4], 'The Angry Birds Movie 3', 'Due in cinemas on 23 December 2026, from Paramount')],
 'y21': [('vtail', 'summer', 6.0, ['nf', -.4], 'Angry Birds: Summer Madness', 'On Netflix, January 2022')],
 # fourth pass
 'land': [('vonly', [('vtail', 'land', .3, 0, 'Angry Birds Land', 'Särkänniemi amusement park, Finland · opened April 2012'), ('tail', 'abl3', ['land', .9], 'Angry Birds Land', 'Särkänniemi, Finland'), ('vtail', 'land', 33.2, ['land', 2.6], 'Angry Birds Land', 'Särkänniemi, Finland')])],
 'xmas': [('vlead', 'wreck', 4.4, ['n', -.25], 'Christmas Day, 2011', None)],
 'y11': [('vlead', 'easter', 6.2, ['top', -.6], '2011', None)],
 'm2': [('lead', 'sony3', 2.2, 'August 2019', 'The Angry Birds Movie 2 · Sony Pictures Studios'), ('vmid', 'movie2', 5.2, 2.2, ['cost', -.5], 'The Angry Birds Movie 2', None)],
 'lay2': [('vlead', 'ab2t1', 9.2, ['n', -.5], 'August 2015', None)],
 'mkt': [('vtail', 'ab2gp', 44.4, ['in', .7], 'Paid for inside the game', 'A little at a time')],
 'back': [('vlead', 'movie1', 33.2, ['prof', -.4], 'Spring 2017', None)],
 'cost': [('lead', 'gplay1', ['find', -.4], 'Marketing', 'A Google Play stand at a games show'), ('vtail', 'ab2launch', 6.2, ['find', -.4], 'An Angry Birds 2 advert', '2015')],
 'gone19': [('vlead', 'hoax', 36.0, ['warn', -.2], 'The original Angry Birds', '2019')],
 'five8': [('vlead', 'classics', 54.2, ['n', -.2], 'April 2022', None)],
 # fifth pass (28 Nov 2026, Gio: "KEEP some stills as well and some drawings"): photos and number devices restored above; footage added only over filler
 'ent': [('vtail', 'rio', 1.0, ['ent', -.3], None, None)],
 'beta': [('lead', 'i3gw', ['mis', -.5], 'The beta', 'On the iPhone, 2009'), ('vtail', 'ingame', 44.0, ['touch', -.2], None, None)],
 'peak': [('vlead', 'epic', 20.2, ['two', -.3], 'January 2014', None)],
 'search': [('vtail', 'ab2gp', 20.2, ['free', -.2], 'Free to download', None)],
 'lic': [('lead', 'abs13', ['mer', -.6], 'Licensing', 'Angry Birds Land, Finland'), ('vtail', 'sonic', 14.2, ['mer', -.6], 'Sega', 'Angry Birds licensing merged into Sega’s own, January 2026')],
 'began': [('vtail', 'ingame', 56.0, ['one', -.3], None, None)],
 'sub': [('vlead', 'classics', 22.2, ['sub', -.3], None, None)],
}

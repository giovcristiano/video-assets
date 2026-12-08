"""Real pictures cut into the device scenes (27 Nov 2026, Gio: "5X the amount of real photos"). h1/build.py applies this table to every scene by name.
  ('lead', key, out, label, sub)        the photograph fills the frame from the first frame until `out`, then the device is revealed
  ('tail', key, at, label, sub)         the photograph comes in at `at` and stays (several tails = a sequence)
  ('mid',  key, at, out, label, sub)    in at `at`, out at `out`
  ('only', [tails...])                  the scene becomes a sequence of photographs
Times are seconds into the scene or [cue name, offset]. Keys are in h1/photos.json; a key that is not in rm/public/a/photos is skipped."""
RV = 'Official art · Rovio'
INS = {
 # cold open
 'five': [('vlead', 'cine', 6.2, ['five', -.25], 'Angry Birds', 'The first trailer, 2010')],
 'more': [('only', [('tail', 'market3', 0, 'A toy line', 'A market stall in Hong Kong, 2012'), ('tail', 'abl2', ['park', -.15], 'A theme park', 'Angry Birds Land, Särkänniemi, Finland'), ('tail', 'k_gang', ['toon', -.15], 'A cartoon', RV), ('tail', 'sony2', ['film', -.15], 'A film', 'It took $352M at the box office')])],
 'gone': [('lead', 'gplay2', ['y', 1.3], 'Google Play', None)],
 'g52': [('tail', 'keil2', ['one', .5], 'Espoo, Finland', 'Where Rovio is based')],
 'tease': [('tail', 'asm08', ['party', .9], 'Assembly', 'Pictured in 2008')],
 # 1
 'tkk': [('tail', 'tkk3', ['comp', -2.0], 'Otaniemi, Espoo', 'The main building of the university')],
 'relude': [('lead', 'otan87', ['call', .1], 'Otaniemi', 'The campus, pictured in 1987')],
 'g51': [('lead', 'hel6', ['some', -.2], 'Helsinki', '2005 to 2009')],
 'store': [('mid', 'i3gbox', ['one', -.3], ['touch', -.2], 'The iPhone 3G', '2008')],
 'march': [('lead', 'keil1', ['work', -.4], 'Espoo, March 2009', None)],
 'one': [('lead', 'hel5', ['only', -.5], 'Helsinki, 2009', None)],
 # 2
 'around': [('lead', 'iisalo2', ['built', -.5], 'The designers', 'Rovio at Game Design Expo, 2011')],
 'beta': [('lead', 'i3gw', ['mis', -.5], 'The beta', 'On the iPhone, 2009')],
 'chill': [('lead', 'i3gs', ['pol', -.5], 'The App Store, 2009', 'An iPhone 3GS')],
 'dec': [('only', [('tail', 'helair', 0, '1 December 2009', 'On sale in Finland'), ('tail', 'i3gsmkt', ['ten', -.1], '11 December 2009', 'The rest of the world · iPhones on sale in Taipei that month')])],
 'price': [('vlead', 'ingame', 12.5, ['c', -.5], 'December 2009', 'The game as it launched')],
 # 3
 'more3': [('lead', 'ipadmm', ['apr', -.4], 'Spring 2010', None)],
 'us': [('lead', 'i3gmbp', ['six', -.4], 'Summer 2010', 'United States')],
 'scr': [('lead', 'ipadiph', ['palm', -.5], 'The iPad', 'April 2010')],
 'sep': [('lead', 'desire2', ['paid', -.7], 'September 2010', None)],
 'webby': [('lead', 'gdc11a', ['w', -.3], '2011', 'Game Developers Conference, San Francisco')],
 'zero': [('lead', 'desire', ['and', -.3], 'October 2010', 'An Android phone of that year')],
 # 4
 'and': [('lead', 'nexus', ['free', -.3], '15 October 2010', 'Angry Birds arrives on Android')],
 'day': [('lead', 'nexus2', ['m', -.4], 'Android', 'The first 24 hours')],
 'inv': [('lead', 'gdcrovio', ['m', -.3], 'March 2011', 'Rovio on stage at the Game Developers Conference')],
 'three': [('lead', 'k_ablogo', ['sea', -.3], None, None)],
 'y11': [('lead', 'iph4', ['top', -.6], '2011', 'The iPhone 4')],
 'half': [('lead', 'cos2', ['half', -.4], 'November 2011', 'A mascot at a summer resort, 2012')],
 'fb': [('lead', 'fbphone', ['ren', -.4], 'February 2012', 'The game arrives on Facebook')],
 'bil': [('lead', 'bay', ['n', -1.1], 'May 2012', 'Runners in costume, San Francisco, 2011')],
 'mins': [('lead', 'market', ['p', -.5], '2012', 'A market stall in Hong Kong')],
 # 5
 'shop': [('tail', 'kamppi', ['shop', -.4], 'Helsinki', 'The first official Angry Birds shop opens')],
 'toys': [('mid', 'market2', 1.3, ['n', -.5], 'Merchandise', 'Hong Kong, 2012')],
 'land': [('tail', 'abl3', ['land', 1.0], 'Angry Birds Land', 'Särkänniemi, Finland'), ('tail', 'abs11', ['land', 2.6], 'Angry Birds Land', 'Särkänniemi, Finland')],
 'ksc': [('only', [('tail', 'nasa1', 0, 'Angry Birds Space Encounter', 'Kennedy Space Center, Florida · opened March 2013'), ('tail', 'nasa4', ['k', .2], 'Opening day', 'NASA astronaut Don Pettit launches a plush toy'), ('tail', 'nasa3', ['k', 2.0], 'Opening day', 'Kennedy Space Center Visitor Complex')])],
 'lands': [('only', [('tail', 'abl4', 0, 'Finland, 2012', 'Angry Birds Land, Särkänniemi'), ('tail', 'ap1', ['my', -.2], 'Malaysia, 2014', 'Johor Bahru · pictured in 2018'), ('tail', 'thorpe1', ['tp', -.2], 'Thorpe Park, England', 'The park entrance, pictured in 2024')])],
 'toons': [('lead', 'k_gang', ['t', -.3], 'The characters', RV)],
 'merch': [('lead', 'market3', ['n', -.5], '2012', 'Merchandise in Hong Kong')],
 'rev': [('lead', 'cos1', ['n', -.4], 'Everywhere', 'San Diego Comic-Con, 2011')],
 # 6
 'nsa': [('tail', 'nsa2', ['spy', -.3], 'Fort Meade, Maryland', 'The National Security Agency'), ('tail', 'nsa3', ['data', -.5], 'Fort Meade, Maryland', 'The National Security Agency')],
 'profit': [('lead', 'hq', ['halved', -.9], 'Rovio', 'Espoo, Finland')],
 'toy43': [('lead', 'market2', ['n', -1.7], 'Toys and merchandise', '2014')],
 'rev14': [('lead', 'ap2', ['a', -.7], '2014', 'An Angry Birds Activity Park')],
 'lay1': [('tail', 'tampere4', ['tam', 1.4], 'Tampere, Finland', None)],
 'ab2': [('only', [('tail', 'k_key1', 0, 'Angry Birds 2', '30 July 2015 · official key art, Rovio'), ('tail', 'k_s1', ['free', -.4], 'Free to download', 'With purchases inside · official screenshot, Rovio')])],
 'fiftym': [('tail', 'k_s2', ['n', 1.7], 'About 50 million downloads', 'In its first month · official screenshot, Rovio')],
 'lay2': [('lead', 'espoo2', ['n', -.5], 'Espoo, August 2015', None)],
 'riding': [('lead', 'sony1', ['film', -.8], 'Sony Pictures Studios', 'Culver City, California')],
 # 7
 'movie': [('only', [('tail', 'sony2', 0, 'The Angry Birds Movie', '20 May 2016 · released by Sony Pictures')])],
 'back': [('lead', 'keil1', ['prof', -.4], 'Espoo, spring 2017', None)],
 'ipo': [('tail', 'porssi2', ['pub', -.3], 'The Helsinki stock exchange', 'Inside the exchange building')],
 'priced': [('lead', 'porssi3', ['p', -.4], 'September 2017', 'The Helsinki stock exchange')],
 'warn': [('lead', 'hq1', ['warn', -.3], '22 February 2018', 'Rovio, Espoo')],
 'cost': [('lead', 'gplay1', ['mk', -.3], 'Marketing', 'A Google Play stand at a games show')],
 # 8
 'm2': [('lead', 'sony3', ['cost', -.5], 'August 2019', 'The Angry Birds Movie 2 · Sony Pictures Studios')],
 'f2p': [('tail', 'k_s3', ['a', -.3], 'Angry Birds 2', 'Free · official screenshot, Rovio'), ('tail', 'k_dream', ['c', -.6], 'Angry Birds Dream Blast', 'Free · official key art, Rovio')],
 'nm': [('lead', 'nm1', ['al', -.3], 'Santa Fe, New Mexico', 'The state capitol')],
 'back22': [('lead', 'k_ablogo', ['back', -.4], '31 March 2022', None)],
 'ann': [('lead', 'gplay2', ['un', -.5], '21 February 2023', 'Google Play')],
 # 9
 'sega': [('lead', 'segash', ['p', -.4], 'Sega', 'A Sega shop in Shanghai')],
 'close': [('only', [('tail', 'mtl', 0, 'Montreal', 'Rovio closes its studio here, December 2023'), ('tail', 'thorpe2', ['tp', -.3], 'Thorpe Park, England', 'Its Angry Birds Land closes after the 2023 season')])],
 'y24': [('lead', 'para3', ['mi', -.4], 'June 2024', 'A third film is announced · the Paramount gate, Hollywood')],
 'lic': [('lead', 'abs13', ['mer', -.6], 'Licensing', 'Angry Birds Land, Finland')],
 'cph': [('lead', 'nyhavn', ['can', -1.3], 'Copenhagen', 'Summer 2026')],
 'hof2': [('tail', 'strong4', ['h', .6], 'The Strong National Museum of Play', 'Rochester, New York'), ('tail', 'strong2', ['h', 2.2], 'The Strong National Museum of Play', 'Rochester, New York')],
 'm3': [('lead', 'para2', ['t', -.3], 'Paramount Pictures', 'Hollywood')],
 'plan': [('lead', 'k_s5', ['new', -.3], 'Angry Birds 2', 'Official screenshot · Rovio')],
 'five2': [('lead', 'k_key3', ['n', -.4], 'Angry Birds', 'Official key art, Angry Birds 2 · Rovio')],
 'shelf': [('lead', 'strong3', ['h', -.3], 'Rochester, New York', 'The Strong National Museum of Play')],
}

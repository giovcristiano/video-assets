"""Tycoon Media upload kit: every field for the three films, captions, and the data the kit page reads.
Run: python3 content.py   ->  kit_data.json, captions/*.srt, text/*.txt (plain copies of every field)
Chapter times come from the final timelines (frame-rounded part lengths), so they match the masters on hd-master.
"""
import json, os, re, glob

HERE = os.path.dirname(os.path.abspath(__file__))
os.makedirs(f'{HERE}/captions', exist_ok=True); os.makedirs(f'{HERE}/text', exist_ok=True)
RAW = 'https://github.com/giovcristiano/video-assets/raw/hd-master/'

def mmss(t):
    t = int(t); return f'{t // 60}:{t % 60:02d}'

def parts(pat, rng):
    """[(part, timeline, offset_seconds)] with each part's length rounded to whole frames, as rendered."""
    out, off = [], 0.0
    for n in rng:
        tl = json.load(open(pat % n)); out.append((n, tl, off)); off += round(tl['total'] * 30) / 30
    return out, off

# ---------------------------------------------------------------- shared text
BUCKLEY = 'Music by Scott Buckley – released under CC-BY 4.0. www.scottbuckley.com.au'
MACLEOD = 'Music by Kevin MacLeod (incompetech.com). Licensed under Creative Commons: By Attribution 4.0 License, http://creativecommons.org/licenses/by/4.0/'
ABOUT = ('ABOUT TYCOON MEDIA\n'
         'One company, start to finish: the bets, the fights, the near misses, and the call that changed everything. '
         'Built from filings, the companies\' own words and published reporting. If something is only reported, the film says so.\n'
         'Narrated with an AI voice. Researched, written and produced with Claude, an AI model made by Anthropic. {disc}\n'
         'DISCLAIMER: Tycoon Media is an independent channel. We are not affiliated with, sponsored or endorsed by {co} or any other company in this film. '
         'Company names and logos belong to their owners and are used only to identify the companies the film is about. This video is for information and entertainment, not financial advice.\n'
         'Subscribe for the next one, and tell me in the comments which company I should break down next.')

SETTINGS = [
    ('Audience', 'No, it\'s not made for kids'),
    ('Age restriction', 'No, don\'t restrict my video to viewers over 18'),
    ('Paid promotion', 'Leave unticked (nobody paid for this video)'),
    ('Altered content', 'Yes. The narrator is a realistic AI voice (a licensed voice-actor clone). YouTube asks creators to disclose realistic synthetic content, and ticking it is the safe choice. It adds an "altered or synthetic content" label to the video. No faces or footage were generated.'),
    ('Automatic chapters', 'Leave on. The chapters in the description are used.'),
    ('Featured places / automatic concepts', 'Leave as they are'),
    ('Language and captions certification', 'Video language: English. Caption certification: "This content has never aired on television in the U.S."'),
    ('Title and description language', 'English'),
    ('Recording date and location', 'Leave empty'),
    ('Licence', 'Standard YouTube Licence. Allow embedding: on. Publish to subscriptions feed and notify subscribers: on.'),
    ('Shorts remixing', 'Allow video and audio remixing (lets people make Shorts that link back to the film)'),
    ('Category', 'Education'),
    ('Comments and ratings', 'Comments on, "Hold potentially inappropriate comments for review". Sort by: Top. Show how many viewers like this video: on.'),
]

# ---------------------------------------------------------------- the three films
FILMS = {}

# ---- Nvidia
nv_parts, nv_len = parts('/home/claude/nvidia/rm/src/nv_p%d.json', range(1, 12))
nv_chap_names = ['1. The Booth', '2. Thirty Days', '3. The Bet Nobody Wanted', '4. The Big Bang', '5. Boom and Bust', '6. The Gold Rush',
                 '7. The Circle', '8. The Jensen Way', '9. The Island', '10. The Chip War', '11. The Week']
nv_src = open('/home/claude/nvidia/DESCRIPTION.md').read().split('## Sources', 1)[1].strip()
FILMS['nvidia'] = dict(
    name='Nvidia', file='Nvidia_full_1080p.mp4', bytes=1223758453, length=nv_len,
    timelines=nv_parts, cold='Thirty days', chapters=nv_chap_names, ch1_card=70.48,
    titles=[('A', 'How a Denny\'s Dishwasher Built the First $5 Trillion Company',
             'Jensen Huang washed dishes at Denny\'s from 15; Nvidia was the first company to reach $5T (29 Oct 2025). Pairs with N06.'),
            ('B', 'Nvidia: 30 Days From Death to $5 Trillion',
             'The motto "thirty days from going out of business"; in 1997 it had one month of payroll left. Pairs with N01.'),
            ('C', 'Jensen Huang Built Nvidia for 33 Years. It Ended in 13 Days.',
             'Founded 1993; from the first New York Times report to his resignation took 13 days (the film\'s last chapter).')],
    spares=['The Story of Nvidia', 'How Nvidia Became the Most Valuable Company on Earth'],
    hook=('For 33 years, Jensen Huang told his employees that Nvidia was thirty days from going out of business. In 1997 it was true: '
          'the company had one month of payroll left. It went on to become the first company in history worth $5 trillion. '
          'Then, in November 2026, he resigned. Effective immediately.\n\n'
          'This is the story of Nvidia: a dishwasher from Denny\'s, a chip bet nobody wanted, the AI boom, the fight over China, '
          'and the thirteen days that ended it for him.'),
    music=('Scott Buckley', ['Borealis', 'Cirrus', 'Filaments', 'Incantation', 'In Search Of Solitude', 'Horizons', 'Goliath',
                             'Call To Adventure', 'Golden Hour', 'Anabasis I', 'Hymn To The Dawn', 'Beautiful Oblivion']),
    macleod=[],
    disc='Nvidia is an investor in Anthropic (chapter 7).',
    hashtags='#Nvidia #JensenHuang #BusinessDocumentary',
    tags=['nvidia', 'nvidia documentary', 'jensen huang', 'jensen huang resigns', 'nvidia history', 'nvidia story', 'how nvidia started',
          'nvidia ceo', 'gpu', 'ai chips', 'cuda', 'nvidia stock', '5 trillion dollar company', 'dennys', 'business documentary',
          'company documentary', 'tech history', 'semiconductors', 'tsmc', 'chip war', 'ai boom', 'tycoon media'],
    pinned='Is Nvidia the same company without Jensen Huang? Yes or no, and why?\n\nAnd tell me which company I should break down next.',
    reply='Sources (full list with links):\n' + nv_src,
    voice_names='Huang, Priem, Malachowsky, CUDA, RIVA 128, GeForce, Irimajiri, Wachtell, Groq',
)
# description body for Nvidia: reuse the checked credits from the film's own description file
nv_desc_old = open('/home/claude/nvidia/DESCRIPTION_youtube.txt').read()
nv_photos = re.search(r'PHOTOS \(Wikimedia Commons; licence after each name\)\n(.+?)\n\nPORTRAITS', nv_desc_old, re.S).group(1).strip()
nv_photos = nv_photos.replace(' (as stated on the Royal Society picture library page for this portrait; the supplied file was matched to it by its file name)', '')
FILMS['nvidia']['photos'] = ('PHOTOS (Wikimedia Commons; licence after each name)\n' + nv_photos + '\n'
                             'Lori Huang (two photos), Curtis Priem, Chris Malachowsky, Shoichiro Irimajiri, Lisa Su, Morris Chang: photos supplied by the channel.')
FILMS['nvidia']['sources'] = ('SOURCES\nNvidia\'s filings with the SEC (sec.gov) and its newsroom (nvidianews.nvidia.com); the White House, the Commerce Department, '
                              'China\'s cyberspace and market regulators and foreign ministry, as shown on screen; reporting by Reuters, CNBC, Fortune, Forbes, the BBC, '
                              'Yahoo Finance, The Register, Tom\'s Hardware and others, credited on screen where they are used. '
                              'Full source list with links: in the pinned comment thread.')

# ---- SpaceX
sx_parts, sx_len = parts('/home/claude/spacex/rm/src/sx_p%d.json', range(1, 12))
sx_desc_old = open('/home/claude/spacex/DESCRIPTION_youtube.txt').read()
sx_main = re.search(r'MAIN SOURCES\n(.+?)\n\nThis video', sx_desc_old, re.S).group(1).strip()
sx_music = re.search(r'CC BY 4\.0: (.+)\n', sx_desc_old.split('MUSIC', 1)[1]).group(1)
sx_tracks = [t.strip().strip('"') for t in sx_music.split(',')]
sx_photo_tail = re.search(r'Also: (.+?) Full list with image IDs', sx_desc_old, re.S).group(1).strip()
sx_nasa_people = re.search(r'photographers and teams: (.+?)\)\. Also:', sx_desc_old, re.S).group(1).strip()
FILMS['spacex'] = dict(
    name='SpaceX', file='SpaceX_full_1080p.mp4', bytes=1371767593, length=sx_len,
    timelines=sx_parts, cold='A ship comes home',
    chapters=['1. The Spreadsheet', '2. The Island', '3. One Number', '4. The Customer', '5. The Monopoly', '6. The Landing', '7. Crew',
              '8. Starlink', '9. Starship', '10. The Merger', '11. The Price'], ch1_card=72.28,
    titles=[('A', 'SpaceX: From 3 Failed Rockets to a Trillion-Dollar IPO',
             'Falcon 1 failed in 2006, 2007 and 2008; the June 2026 IPO valued SpaceX at about $1.75 trillion. Pairs with S10 / S08.'),
            ('B', 'Musk\'s Biggest Payday Depends on a Million People on Mars',
             'His January 2026 award vests only with "a permanent human colony on Mars with at least one million inhabitants" (S-1). Pairs with S06.'),
            ('C', 'SpaceX Had One Rocket Left. Now It Owns the Road to Orbit.',
             'A fourth failure would have ended it (Musk); in 2025 it launched over 80% of everything sent to orbit. Pairs with S02.')],
    spares=['The Story of SpaceX', 'How SpaceX Went From 0 for 3 to the Biggest IPO of Its Time'],
    hook=('The story of SpaceX: from three failed rockets to the biggest stock-market debut on record at the time, '
          'and a pay deal that depends on a million people living on Mars.\n\n'
          'In November 2026, a steel ship fell out of orbit and was caught in mid-air by the tower it launched from. '
          'Eighteen years earlier, the same company had launched three rockets and lost all three.'),
    music=('Scott Buckley', sx_tracks), macleod=[],
    disc='Anthropic is a SpaceX customer, per SpaceX\'s prospectus.',
    hashtags='#SpaceX #ElonMusk #BusinessDocumentary',
    tags=['spacex', 'spacex documentary', 'elon musk', 'spacex ipo', 'spacex story', 'how spacex started', 'starship', 'starship catch',
          'falcon 9', 'falcon 1', 'starlink', 'rocket landing', 'gwynne shotwell', 'musk mars', 'business documentary', 'company documentary',
          'space industry', 'tech history', 'tycoon media'],
    pinned='In 2026 the question is whether one company, and one man, should control this much of the way off the planet. Should they? Yes or no?\n\nAnd tell me which company I should break down next.',
    reply='NASA photographers and teams credited in this film: ' + sx_nasa_people + '.',
    voice_names='Omelek, Kwajalein, Ratsat, Koenigsmann, Shotwell, Cantrell, Maersk',
)
FILMS['spacex']['photos'] = (
    'PHOTOS\n69 photographs from NASA\'s image library (credit: NASA; photographers listed in the pinned comment thread). '
    'Falcon 1 Flight 4 launch: SpaceX, CC0 (Wikimedia Commons). Official Presidential Portrait of President Donald J. Trump (2025): Daniel Torok, public domain (Wikimedia Commons). '
    'Starship V3 on the pad at Starbase, and a Starship in the launch tower\'s arms: SpaceX (spacex.com). '
    'Portrait of Elon Musk, Royal Society Admissions Day, July 2018: Debbie Rowe/The Royal Society, CC BY-SA 3.0. '
    'Elon Musk visits N&NC and AFSPC, April 2019: US Air Force. '
    'Elon Musk (2014, two crops), Gwynne Shotwell (two photos) and Hans Koenigsmann: photos supplied by the channel.')
FILMS['spacex']['sources'] = 'MAIN SOURCES\n' + sx_main

# ---- Anthropic (parts 1-9 are the master; part 10, the closing timeline scene, is a separate file)
an_parts, an_len = parts('/home/claude/anthropic_v2/rm/src/h1_p%d.json', range(1, 10))
FILMS['anthropic'] = dict(
    name='Anthropic', file='Anthropic_Vincent_full_1080p.mp4', bytes=1476256954, length=an_len,
    timelines=an_parts, cold='Blacklisted',
    chapters=['1. The Walkout', '2. The Crypto King', '3. Catch-Up', '4. The Breakthrough', '5. The Weapon', '6. The Bill', '7. The Standoff',
              '8. The Explosion', '9. The IPO'], ch1_card=55.22,
    titles=[('A', 'How Anthropic Went From Blacklisted to an $81 Billion IPO',
             'Ordered out of every federal agency and labelled a supply chain risk (Feb-Mar 2026); the IPO sold 980M shares at $83 on 18 Nov 2026. Pairs with A06 / A05.'),
            ('B', 'They Quit OpenAI. Then Raised $81 Billion in One Night.',
             'Its co-founders left OpenAI to start it in 2021; $81B is the pricing-night total (AP: "raised $81 billion"). Pairs with A01.'),
            ('C', 'Blacklisted by the Pentagon. Then Worth $965 Billion.',
             'The designation came in March 2026; the Series H valued it at $965B on 28 May 2026. Pairs with A04 / A10.')],
    spares=['The Story of Anthropic', 'The AI Company Founded Out of Fear of AI'],
    hook=('In February 2026, the President ordered every federal agency to stop using one AI company\'s technology, and the Pentagon labelled it '
          'a supply chain risk, a tag usually kept for firms tied to America\'s adversaries. Less than three months later, investors valued '
          'that same company at $965 billion. In November, it raised $81 billion in a single night.\n\n'
          'This is the story of Anthropic: the people who walked out of OpenAI because they were scared of what AI could do, the crypto king '
          'who bet $500 million on them, Claude, the standoff with the Pentagon, and the IPO.'),
    music=('Scott Buckley', ['Adrift Among Infinite Stars', 'Affirmations', 'Age of Wonder', 'Aurora', 'Catalyst', 'Celestial', 'Discovery',
                             'Electric Dreams', 'Emergent', 'Escape Velocity', 'I Walk With Ghosts', 'Inbound']),
    macleod=['Anxiety', 'Black Vortex', 'Deep Noise', 'Echoes of Time v2', 'Floating Cities', 'Spacial Harvest', 'Stay the Course',
             'Tempting Secrets', 'Thunderbird'],
    disc='Anthropic is the company this film is about.',
    hashtags='#Anthropic #Claude #BusinessDocumentary',
    tags=['anthropic', 'anthropic documentary', 'claude ai', 'claude', 'dario amodei', 'anthropic ipo', 'anthropic pentagon', 'supply chain risk',
          'openai', 'ai documentary', 'ai company', 'sam bankman fried', 'business documentary', 'company documentary', 'tech documentary',
          'silicon valley', 'biggest ipo', 'tycoon media'],
    pinned='The greatest bet in business history, or the top of the biggest bubble we\'ve ever seen? Pick one and tell me why.\n\nAnd tell me which company I should break down next.',
    reply='',
    voice_names='Amodei, Bankman-Fried, Hegseth, Jaan Tallinn, Cowork, SaaSpocalypse, Glasswing, Mythos',
)
FILMS['anthropic']['photos'] = (
    'PHOTOS (Wikimedia Commons; licence after each name)\n'
    'Dario Amodei at TechCrunch Disrupt 2023, two photos: TechCrunch, CC BY 2.0; Dario Amodei in 2023: UK Prime Minister, CC BY 2.0; '
    'Sam Bankman-Fried: Cointelegraph, CC BY 3.0; MIT Bitcoin Expo 2022, Sam Bankman-Fried: MIT Bitcoin Club, CC BY 3.0; '
    'Sam Altman: TechCrunch, CC BY 2.0; Pete Hegseth official portrait: U.S. Department of Defense, public domain; '
    'The Pentagon, Headquarters of the US Department of Defense: Touch Of Light, CC BY-SA 4.0; The White House June 2024: DJTechYT, CC BY-SA 4.0; '
    'Nasdaq MarketSite: ajay_suresh, CC BY 2.0; Pioneer Building, San Francisco (2019): HaeB, CC BY-SA 4.0; '
    'Golden Gate Bridge and San Francisco skyline from Hawk Hill: Daniel L. Lu, CC BY-SA 4.0; Capitol at Dusk 2: Martin Falbisoner, CC BY-SA 3.0; '
    'Racks, Amravati Data Center: PiDatacenters, CC BY-SA 4.0.\n'
    'Daniela Amodei, and the opening bell at the Nasdaq on 19 Nov 2026: photos supplied by the channel.')
FILMS['anthropic']['sources'] = (
    'SOURCES\n'
    'Anthropic, "Anthropic prices initial public offering", 18 Nov 2026 https://www.anthropic.com/news/anthropic-prices-initial-public-offering\n'
    'Anthropic\'s amended S-1, summarised by Kadoa, 10 Nov 2026 https://www.kadoa.com/companies/ipos/anthropic\n'
    'The Associated Press via Yahoo Finance, 19 Nov 2026 https://ca.finance.yahoo.com/news/anthropic-pulled-off-biggest-ipo-212850934.html\n'
    'Reuters via Yahoo Finance UK, 17 Nov 2026 https://uk.finance.yahoo.com/news/anthropic-set-price-ipo-key-030309156.html\n'
    'ABC News, 25 Sep 2026 https://abcnews.com/Business/anthropic-appeals-court-declines-block-pentagon-blacklisting/story?id=136755690\n'
    'Breaking Defense, 27 Feb 2026 https://breakingdefense.com/2026/02/trump-orders-government-dod-to-immediately-cease-use-of-anthropics-tech-amid-ai-fight/\n'
    'Fortune, 2 Mar 2026 https://fortune.com/2026/03/02/anthropic-claude-dario-amodei-number-one-app-store-openai-chatgpt-sam-altman-department-war/\n'
    'NPR, 26 Feb 2026 https://www.npr.org/2026/02/26/nx-s1-5727847/anthropic-defense-hegseth-ai-weapons-surveillance\n'
    'CNBC headlines, 2 Nov and 17 Nov 2026\n'
    'Simon Willison, 29 May 2026 https://simonwillison.net/2026/may/29/anthropic/\n'
    'The Batch (DeepLearning.AI) on Cowork plugins and the SaaS sell-off https://www.deeplearning.ai/the-batch/claude-cowork-plugins-trigger-a-saas-stock-selloff-but-partnerships-lead-to-slight-rebound\n'
    'Anthropic, Project Glasswing https://www.anthropic.com/glasswing and statement of 12 Jun 2026 https://www.anthropic.com/news/fable-mythos-access\n'
    'Background: Wikipedia, "Anthropic" and "Dario Amodei".')


# ---- Rockstar (parts 1-12: cold open + chapter 1, chapters 2-11, the outro)
import re as _re
rs_parts, rs_len = parts('/home/claude/rockstar/rm/src/rs_p%d.json', range(1, 13))
rs_card1 = [x for x in rs_parts[0][1]['scenes'] if x['name'] == 'part1'][0]['start']
_rsf = open('/home/claude/rockstar/script/facts.md').read(); rs_src = []
for _m in _re.finditer(r'^- \*\*(S\d+b?)\*\* (.+)$', _rsf, _re.M):
    _u = _re.search(r'https?://\S+', _m.group(2))
    if not _u or _m.group(1).endswith('b'): continue
    _t = _re.split(r':\s|;\s', _m.group(2)[:_u.start()].strip().rstrip('.:;,'))[0] if not _re.search(r'"[^"]+"', _m.group(2)[:_u.start()]) else _m.group(2)[:_u.start()].strip().rstrip('.:;,')
    _t = _re.sub(r'\s+', ' ', _t)
    _t = _re.sub(r':\s.*$', '', _t) if len(_t) > 150 else _t
    _t = _re.sub(r'\s*\((?:with|quoted|before|EA)[^)]*\)', '', _re.sub(r',?:?\s*"[^"]*"', '', _t)).strip().rstrip(',:;')   # outlet and date; the link carries the rest (a YouTube comment holds 10,000 characters)
    rs_src.append(f'{_t} {_u.group(0).rstrip(".,);}")}')
FILMS['rockstar'] = dict(
    name='Rockstar', co='Rockstar Games, Take-Two Interactive', file='Rockstar_full_1080p.mp4', bytes=os.path.getsize('/home/claude/rockstar/Rockstar_full_1080p.mp4') if os.path.exists('/home/claude/rockstar/Rockstar_full_1080p.mp4') else 0, length=rs_len,
    timelines=rs_parts, cold='$3.79 billion in a day',
    chapters=['1. Dundee', '2. Outrage', '3. New York', '4. Liberty City', '5. Hot Coffee', '6. The Takeover', '7. A Billion Dollars',
              '8. 100-Hour Weeks', '9. Room M15', '10. Slipping', '11. Day One'], ch1_card=rs_card1,
    titles=[('A', 'How GTA Went From a £1 Studio to $3.79 Billion in One Day',
             'Take-Two bought DMA Design, the studio that made Grand Theft Auto, for £1 plus about $12.3M of its debt in Sept 1999 (its 10-K); GTA VI\'s day-one retail sales were $3.79B (Take-Two\'s estimate, 20 Nov 2026).'),
            ('B', 'They Hired a Publicist to Make People Angry. It Made GTA Famous.',
             'BMG hired Max Clifford for the 1997 launch; "He designed all the outcry" (Mike Dailly, DMA programmer, in Grand Thieves & Tomb Raiders).'),
            ('C', 'The Teenager Who Leaked GTA 6 From a Hotel Room',
             'Room M15 of a Travelodge in Bicester, September 2022, while on bail (Bloomberg, from the trial). He was found unfit to stand trial; a jury found that he did it. He is not named in the film.')],
    spares=['The Story of Rockstar Games', 'Rockstar Games: From Dundee to GTA VI'],
    hook=('On 19 November 2026, Grand Theft Auto VI went on sale. By the end of the day, Take-Two estimates, it had sold $3.79 billion worth, '
          'which it calls a record for entertainment across any medium. Twenty-seven years earlier, Take-Two had bought the studio that made '
          'Grand Theft Auto for one pound, plus its debts.\n\n'
          'This is the story of Rockstar Games: a studio in Scotland that went from lemmings to stealing cars, a publicist who designed the outcry, '
          'two brothers from London, hidden scenes on a disc, a shareholder revolt and a hostile bid, 100-hour weeks, a leak from a hotel room, '
          'and a launch Take-Two calls the biggest in entertainment history.'),
    music=('original', []), macleod=[],
    disc='',
    hashtags='#RockstarGames #GTA6 #BusinessDocumentary',
    tags=['rockstar games', 'rockstar games documentary', 'gta 6', 'gta vi', 'grand theft auto', 'grand theft auto 6', 'gta history',
          'sam houser', 'dan houser', 'take-two', 'gta 6 leak', 'hot coffee', 'gta san andreas', 'gta 5', 'red dead redemption 2',
          'dma design', 'business documentary', 'company documentary', 'gaming documentary', 'tycoon media'],
    pinned='GTA V came out in 2013. GTA VI came out in 2026. Was it worth the 13-year wait? Yes or no, and why?\n\nAnd tell me which company I should break down next.',
    reply='Sources (full list with links):\n' + '\n'.join(rs_src),
    voice_names='Houser, Dailly, Bicester, Avebury, Croy, Benzies, Zelnick, Leonida, Lapsus$, Garbut, Parnes, Infogrames',
)
FILMS['rockstar']['photos'] = (
    'IMAGES\nGrand Theft Auto, Grand Theft Auto 2, Grand Theft Auto III, Vice City, San Andreas, Grand Theft Auto IV, Grand Theft Auto V and GTA Online, '
    'Grand Theft Auto VI, Bully, Manhunt 2 and Red Dead Redemption 2 art and screenshots: Rockstar Games (rockstargames.com). Rockstar Games logo: the official vector (Simple Icons).\n'
    'Wikimedia Commons (licence after each name): Commodore Amiga 1000: Rama & Musée Bolo, CC BY-SA 2.0 FR; Amazon Fire TV Stick: ubahnverleih, CC0; '
    'Lemmings sculpture, Dundee: Graham Hogg, CC BY-SA 2.0; Tay Road Bridge, Dundee: Lucas Kendall, CC BY-SA 4.0; RRS Discovery and the V&A Dundee, and the '
    'V&A Dundee and the Tay Road Bridge: Richard Szwejkowski, CC BY-SA 2.0; New York skyline: Billie Grace Ward, CC BY 2.0; The Apex Building (Federal Trade '
    'Commission), Washington: Carol M. Highsmith, public domain; Florida Supreme Court: Bruin79, CC0; Electronic Arts, Redwood City: King of Hearts, CC BY-SA 3.0; '
    'Rockstar North, Edinburgh: Discott, CC0.\n'
    'Sam Houser, Dan Houser, David Jones, Max Clifford, Leslie Benzies, Strauss Zelnick, Terry Donovan: photos supplied by the channel. '
    'Jack Thompson: photo supplied by the channel (AP / Jason Getz).\n'
    'Pages shown: Hansard (UK Parliament, Open Parliament Licence), the ESRB, Uber, Take-Two Interactive, and headlines from Game Developer, Kotaku, '
    'Engadget, Game Informer, Gematsu, Guinness World Records, PC Gamer, VGC, The Register, JURIST, TechSpot, NME and Bloomberg (via Insurance Journal). '
    'Map data: Natural Earth (public domain).')
FILMS['rockstar']['sources'] = (
    'SOURCES\nTake-Two Interactive\'s filings with the SEC and its press releases; Rockstar Games\' own pages; Hansard (UK Parliament); the ESRB; the '
    'Federal Trade Commission; the SEC; the BBFC; Uber; Grand Thieves & Tomb Raiders by Magnus Anderson and Rebecca Levene (via Time Extension); reporting by '
    'Bloomberg, Kotaku, Game Developer, Game Informer, GameSpot, GamesRadar+, Engadget, The Register, PC Gamer, VGC, TechCrunch, CNBC, Guinness World Records, '
    'JURIST and the ABA Journal, credited on screen where used. Full source list with links: in the pinned comment thread.')

# ---- Palantir (parts 1-10: cold open + chapter 1, chapters 2-9, the recap and outro)
pl_parts, pl_len = parts('/home/claude/palantir/rm/src/rs_p%d.json', range(1, 11))
pl_card1 = [x for x in pl_parts[0][1]['scenes'] if x['name'] == 'part1'][0]['start']
_plf = open('/home/claude/palantir/script/facts.md').read(); pl_src = []
for _m in re.finditer(r'^- (S\d+) (.+?):? (https?://\S+)', _plf, re.M):
    _t = re.sub(r',?\s*"[^"]*"', '', _m.group(2)); _t = re.sub(r'\s*\((?:confirmed|reported|on record|critic)[^)]*\)', '', _t).strip().rstrip(',:;')
    pl_src.append(f'{_t} {_m.group(3)}')
_plp = json.load(open('/home/claude/palantir/h1/photos.json')) if os.path.exists('/home/claude/palantir/h1/photos.json') else {}
_plused = set()
for _n, _tl, _o in pl_parts:
    for _sc in _tl['scenes']:
        _pr = _sc['props']; _bg = _pr.get('bg'); _bgs = _bg if isinstance(_bg, list) else ([_bg] if _bg else [])
        for _b in _bgs: _plused.add(_b.get('src'))
        if _pr.get('photo'): _plused.add(_pr['photo'])
        for _e in _pr.get('els', []):
            if _e.get('k') == 'zphoto': _plused.add(_e.get('src'))
            for _q in [_e] + list(_e.get('nodes', [])) + list(_e.get('items', [])):
                if isinstance(_q, dict) and _q.get('photo'): _plused.add(_q['photo'])
PL_WHAT = {'court': 'U.S. Court of Federal Claims, Washington', 'court2': 'Howard T. Markey National Courts Building', 'pentagon': 'The Pentagon', 'pentagon2': 'The Pentagon',
           'stanford': 'Stanford University', 'stanford2': 'Stanford University', 'sv': 'Silicon Valley', 'sv2': 'Silicon Valley', 'denver': 'Denver Union Station',
           'nyse': 'New York Stock Exchange', 'nyse_sign': 'New York Stock Exchange', 'kyiv': 'Mariinskyi Palace, Kyiv', 'kyiv2': 'Mariinskyi Palace, Kyiv', 'nato': 'NATO headquarters, Brussels',
           'nyt': 'The New York Times Building', 'wallst': 'Wall Street', 'cia': 'CIA headquarters'}
pl_photo_list = '; '.join(f"{PL_WHAT.get(k, _plp[k].get('what', k))}: {_plp[k]['credit'].replace(' · ', ', ')}" for k in sorted(_plused) if k in _plp)
FILMS['palantir'] = dict(
    name='Palantir', co='Palantir Technologies', file='Palantir_full_1080p.mp4', bytes=os.path.getsize('/home/claude/palantir/Palantir_full_1080p.mp4') if os.path.exists('/home/claude/palantir/Palantir_full_1080p.mp4') else 0, length=pl_len,
    timelines=pl_parts, cold='Palantir v. the US Army',
    chapters=['1. Seeing Stones', '2. The Leak', '3. Palantir v. United States', '4. Leaving the Valley', '5. The Digital Frontline', '6. AIP', '7. ImmigrationOS',
              '8. Ten Billion', '9. Sovereign AI'], ch1_card=pl_card1,
    titles=[('A', 'Palantir Sued the US Army. Nine Years Later: A Deal Worth Up to $10B',
             'Palantir sued in 2016 and the Court of Federal Claims found the Army acted "in an arbitrary and capricious manner"; on 31 July 2025 the Army announced an enterprise agreement worth up to $10B over up to ten years (army.mil; a ceiling, not money committed). Pairs with P01 / P02.'),
            ('B', 'How a CIA-Backed Startup Became Palantir',
             'Its early investors included In-Q-Tel, the CIA\'s venture capital arm, with $2M (BuzzFeed News); the CIA became a signature client. Pairs with P03 / P06.'),
            ('C', 'Palantir: The Company That Chose Sides',
             '"We have chosen sides, and we know that our partners value our commitment." (Alex Karp, letter in the S-1, 2020). Pairs with P04.')],
    spares=['The Story of Palantir', 'Palantir: From the CIA to Wall Street'],
    hook=('In 2016, a software company from Silicon Valley sued the United States Army, and a federal judge found the Army had acted "in an arbitrary and capricious manner". '
          'Nine years later, the same Army signed an agreement with the same company worth up to $10 billion. And in November 2026, for the first time, '
          'more of its American revenue came from businesses than from the government.\n\n'
          'This is the story of Palantir: fraud software from PayPal and a cheque from the CIA\'s venture fund, the leaked plan against WikiLeaks and the apology, '
          'the lawsuit against the Army, the move to Denver and the direct listing, Ukraine and NATO, AIP and the boot camps, ICE and ImmigrationOS, the Army deal worth up to $10 billion, '
          'Michael Burry\'s bet against it, and the record quarter the shares fell after.'),
    music=('original', []), macleod=[],
    disc='Anthropic announced a partnership with Palantir and AWS in November 2024 to offer Claude to U.S. defense and intelligence agencies (TechCrunch, 7 Nov 2024); the film does not cover it.',
    hashtags='#Palantir #PLTR #BusinessDocumentary',
    tags=['palantir', 'palantir documentary', 'palantir technologies', 'pltr', 'palantir stock', 'alex karp', 'peter thiel', 'palantir army lawsuit',
          'palantir ice', 'immigrationos', 'palantir aip', 'palantir ukraine', 'maven smart system', 'in-q-tel', 'cia', 'michael burry palantir',
          'business documentary', 'company documentary', 'tech documentary', 'tycoon media'],
    pinned='Palantir says it has "chosen sides". Is a company like this what keeps democracies safe, or something they should worry about? Pick one and tell me why.\n\nAnd tell me which company I should break down next.',
    reply='Sources (full list with links):\n' + '\n'.join(pl_src),
    voice_names='Palantir (spoken pal-an-TEER), Thiel (Teel), In-Q-Tel, Lonsdale, Gettings, Goethe, HBGary, Berico, Greenwald, Raytheon, Zelensky, Fedorov, Garciga, Mabrey, Zapata, Burry, Scion',
)
FILMS['palantir']['photos'] = (
    'IMAGES\nPhotographs (licence after each name): ' + pl_photo_list + '.\n'
    'Palantir logo: the official vector (Simple Icons). Interface elements drawn in the style of Blueprint, Palantir\'s open-source UI toolkit (Apache-2.0), with its icon set.\n'
    'Pages shown: army.mil (U.S. Army), Penguin Random House, and headlines from Defense News, Quartz, InfoWorld, NPR, The Register, TechCrunch, Meduza, Business Insider (via Yahoo), '
    'Investing.com (via Yahoo Finance) and Business Wire (via Finviz).')
FILMS['palantir']['sources'] = (
    'SOURCES\nPalantir\'s filings with the SEC (the 2020 S-1 and its quarterly results), its documentation; the U.S. Court of Federal Claims (Palantir USG, Inc. v. United States, No. 16-784C); '
    'the U.S. Army; the NATO Communications and Information Agency; S&P Dow Jones Indices; reporting by Defense News, Reuters, Fortune, BuzzFeed News, Quartz, InfoWorld, NPR, Techdirt, '
    'The Register, TechCrunch, Israel Hayom, Business Insider, Axios, Meduza, Investing.com and 24/7 Wall St., credited on screen where used. '
    'Full source list with links: in the pinned comment thread.')

# ---- OpenAI (parts 1-10: cold open + chapter 1, chapters 2-9, the recap and outro)
oa_parts, oa_len = parts('/home/claude/openai/rm/src/rs_p%d.json', range(1, 11))
oa_card1 = [x for x in oa_parts[0][1]['scenes'] if x['name'] == 'part1'][0]['start']
_oaf = open('/home/claude/openai/script/facts.md').read(); oa_src = []
for _m in re.finditer(r'^\*\*(S\d+)\*\* (.+?) — (https?://\S+)', _oaf, re.M):
    oa_src.append(f'{_m.group(2).strip()} {_m.group(3)}')
_oap = json.load(open('/home/claude/openai/h1/photos.json')) if os.path.exists('/home/claude/openai/h1/photos.json') else {}
_oaused = set()
for _n, _tl, _o in oa_parts:
    for _sc in _tl['scenes']:
        _pr = _sc['props']; _bg = _pr.get('bg'); _bgs = _bg if isinstance(_bg, list) else ([_bg] if _bg else [])
        for _b in _bgs: _oaused.add(_b.get('src'))
        if _pr.get('photo'): _oaused.add(_pr['photo'])
        for _e in _pr.get('els', []):
            if _e.get('k') == 'zphoto': _oaused.add(_e.get('src'))
            for _q in [_e] + list(_e.get('nodes', [])) + list(_e.get('items', [])):
                if isinstance(_q, dict) and _q.get('photo'): _oaused.add(_q['photo'])
oa_photo_list = '; '.join(f"{_oap[k].get('what', k)}: {_oap[k]['credit'].replace(' · ', ', ')}" for k in sorted(_oaused) if k in _oap)
FILMS['openai'] = dict(
    name='OpenAI', co='OpenAI', file='OpenAI_full_1080p.mp4', bytes=os.path.getsize('/home/claude/openai/OpenAI_full_1080p.mp4') if os.path.exists('/home/claude/openai/OpenAI_full_1080p.mp4') else 0, length=oa_len,
    timelines=oa_parts, cold='Fired, and back within five days',
    chapters=['1. The Non-Profit', '2. The Split', '3. Capped', '4. ChatGPT', '5. Five Days', '6. Shiny Products', '7. Stargate', '8. The Trial', '9. Going Public'], ch1_card=oa_card1,
    titles=[('A', 'OpenAI Fired Sam Altman. Five Days Later He Was Back.',
             'The board said on 17 Nov 2023 that he "was not consistently candid"; late on 21 Nov OpenAI announced an agreement in principle for his return with a new board (AP). Pairs with O01 / O03.'),
            ('B', 'OpenAI: From Non-Profit to a Reported $1.25 Trillion',
             'Founded in Dec 2015 as "a non-profit artificial intelligence research company"; Bloomberg reported on 6 Nov 2026 that it had raised $11B at a $1.25T valuation (unconfirmed by OpenAI, so the title says "reported"). Pairs with O02.'),
            ('C', 'Elon Musk Sued OpenAI. He Lost Because He Waited Too Long.',
             'The advisory jury found his claims beyond the statute of limitations and the judge dismissed them (NPR, AP, 18 May 2026); he says he will appeal. Pairs with O06.')],
    spares=['The Story of OpenAI', 'OpenAI: The Fight Over Who Controls It'],
    hook=('On 17 November 2023, the board of the company behind ChatGPT said Sam Altman "was not consistently candid in his communications with the board" and removed him as chief executive. '
          'Within five days he was back, and most of that board was gone. OpenAI started in 2015 as a non-profit, "unconstrained by a need to generate financial return". '
          'In November 2026 it was reported to be raising money at a valuation of $1.25 trillion, and it has filed, in confidence, to go public.\n\n'
          'This is the story of OpenAI: the non-profit and the billion-dollar announcement, the split with Elon Musk, GPT-2 and the capped-profit company, Microsoft\'s money, '
          'ChatGPT, the five days in November 2023, the safety researchers who left, Stargate and the recapitalization, Musk\'s lawsuit and the verdict, '
          'and the road to going public, with the losses and the lawsuit that came with it.'),
    music=('original', []), macleod=[],
    disc=('Anthropic, which makes Claude, is a direct competitor of OpenAI and was founded by people who left OpenAI (chapter 3). '
          'The film holds OpenAI to the same standard as every other company: its own posts, court records and named reporting, with both sides of every dispute.'),
    hashtags='#OpenAI #ChatGPT #BusinessDocumentary',
    tags=['openai', 'openai documentary', 'sam altman', 'sam altman fired', 'chatgpt', 'openai board', 'elon musk openai lawsuit', 'musk v altman', 'openai ipo',
          'openai valuation', 'stargate project', 'openai nonprofit', 'ilya sutskever', 'microsoft openai', 'business documentary', 'company documentary', 'tech documentary', 'tycoon media'],
    pinned=('OpenAI started as a non-profit, "unconstrained by a need to generate financial return". Should it be allowed to go public, or should the non-profit stay firmly in charge? '
            'Pick one and tell me why.\n\nAnd tell me which company I should break down next.'),
    reply='Sources (full list with links):\n' + '\n'.join(oa_src),
    voice_names=('Sutskever (1:48), Thiel, said Teel (1:54), Infosys (1:54), Amodei, said Amoday (5:46), D\'Angelo (7:41), McCauley and Toner (7:47), Murati (7:57), '
                 'Emmett Shear (8:03), Nadella (9:03), WilmerHale (9:13), Jan Leike, said Yahn Lyka (10:18), Masayoshi Son (11:25), MGX (11:42), Gonzalez Rogers (13:42), '
                 'Toberoff (14:20), Savitt (14:25), Bonta and Hugging Face (16:14)'),
)
FILMS['openai']['photos'] = (
    'IMAGES\nPhotographs (licence after each name): ' + oa_photo_list + '.\n'
    'OpenAI logo: the official vector (Simple Icons). Interface elements are original designs in the style of ChatGPT\'s dark mode; no OpenAI screens are copied.\n'
    'Pages shown: openai.com (OpenAI\'s own posts), Microsoft\'s blog, the California Attorney General, and headlines from The Register, ABC7 (AP) and Bloomberg Law.')
FILMS['openai']['sources'] = (
    'SOURCES\nOpenAI\'s own posts (2015-2026); Microsoft; the California Attorney General; reporting by AP (via PBS NewsHour, ABC7 and Fortune), NPR (via KPBS and GPB), Reuters, Bloomberg, '
    'Bloomberg Law, The Wall Street Journal (via Silicon UK), Fortune, Axios, The Register, CNN, CBS News, TechCrunch, The Next Web, SiliconANGLE and AFP, credited on screen where used. '
    'Full source list with links: in the pinned comment thread.')

# ---- FTX (parts 1-10: cold open + chapter 1, chapters 2-9, the recap and outro)
fx_parts, fx_len = parts('/home/claude/ftx/rm/src/rs_p%d.json', range(1, 11))
fx_card1 = [x for x in fx_parts[0][1]['scenes'] if x['name'] == 'part1'][0]['start']
_fxf = open('/home/claude/ftx/script/facts.md').read(); fx_src = []
for _m in re.finditer(r'^\*\*(F\d+)\*\* (.+?) — (https?://\S+)', _fxf, re.M):
    fx_src.append(f'{_m.group(2).strip()} {_m.group(3)}')
_fxp = json.load(open('/home/claude/ftx/h1/photos.json'))
_fxused = set()
for _n, _tl, _o in fx_parts:
    for _sc in _tl['scenes']:
        _pr = _sc['props']; _bg = _pr.get('bg'); _bgs = _bg if isinstance(_bg, list) else ([_bg] if _bg else [])
        for _b in _bgs: _fxused.add(_b.get('src'))
        if _pr.get('photo'): _fxused.add(_pr['photo'])
        for _e in _pr.get('els', []) or []:
            if _e.get('k') == 'zphoto': _fxused.add(_e.get('src'))
            for _q in [_e] + list(_e.get('nodes', [])) + list(_e.get('items', [])):
                if isinstance(_q, dict) and _q.get('photo'): _fxused.add(_q['photo'])
fx_photo_list = '; '.join(f"{_fxp[k].get('what', k)}: {_fxp[k]['credit'].replace(' · ', ', ')}" for k in sorted(_fxused) if k in _fxp)
FILMS['ftx'] = dict(
    name='FTX', co='FTX', file='FTX_full_1080p.mp4', bytes=os.path.getsize('/home/claude/ftx/FTX_full_1080p.mp4') if os.path.exists('/home/claude/ftx/FTX_full_1080p.mp4') else 0, length=fx_len,
    timelines=fx_parts, cold='Bankrupt: "FTX is fine. Assets are fine."',
    chapters=['1. The Trader', '2. The Exchange', '3. The Brand', '4. The Back Door', '5. Nine Days', '6. The Cleanup', '7. The Trial', '8. Twenty-Five Years', '9. The Money'], ch1_card=fx_card1,
    titles=[('A', 'FTX Was Worth $32 Billion. Nine Days Later It Was Bankrupt.',
             'Valued at $32B in January 2022 (Reuters, CNBC); CoinDesk\'s report on Alameda\'s balance sheet ran on 2 Nov 2022 and FTX filed for bankruptcy on 11 Nov. "Nine days" is from that report to the filing, which is how the film counts it. Pairs with X01.'),
            ('B', '"FTX Is Fine. Assets Are Fine." Four Days Later It Was Bankrupt.',
             'Bankman-Fried posted it on 7 Nov 2022 and later deleted it (Blockworks, AP); the bankruptcy was 11 Nov. Pairs with X02.'),
            ('C', 'Where Did $8 Billion of FTX Customers\' Money Go?',
             'U.S. Attorney: he stole "over $8 billion of his customers\' money"; the film follows it into Alameda and back out through the bankruptcy. Pairs with X03.')],
    spares=['The Story of FTX', 'FTX: The Back Door'],
    hook=('On 11 November 2022, one of the biggest crypto exchanges in the world filed for bankruptcy. Ten months earlier, investors had valued FTX at $32 billion. '
          'Four days earlier, its founder had told the world: "FTX is fine. Assets are fine." The man brought in to clean up wrote that he had never seen '
          '"such a complete failure of corporate controls".\n\n'
          'This is the story of FTX: the trader and the trading firm, the exchange and its token, the arena and the Super Bowl ad, the back door to Alameda, '
          'the nine days from one news report to bankruptcy, what was found inside, the trial and the 25-year sentence, and whether the customers ever got their money back.'),
    music=('original', []), macleod=[],
    disc=('FTX was an early investor in Anthropic, and its bankruptcy estate sold that stake in 2024; the film does not cover it. '
          'Sam Bankman-Fried was convicted by a jury and his appeal was rejected; he maintains his innocence, and the film says so.'),
    hashtags='#FTX #Crypto #BusinessDocumentary',
    tags=['ftx', 'ftx documentary', 'ftx collapse', 'sam bankman-fried', 'sbf', 'alameda research', 'ftx bankruptcy', 'caroline ellison', 'crypto fraud', 'ftx explained',
          'binance ftx', 'sbf trial', 'sbf sentence', 'crypto documentary', 'business documentary', 'company documentary', 'finance documentary', 'tycoon media'],
    pinned=('Most FTX customers were paid back about 118% of what their accounts were worth in November 2022, in dollars. Bitcoin was around $16,000 then. '
            'Is that being made whole, or not? Pick one and tell me why.\n\nAnd tell me which company I should break down next.'),
    reply='Sources (full list with links):\n' + '\n'.join(fx_src),
    voice_names=('Bankman-Fried (throughout), Jane Street (1:03), Gary Wang (1:13), Alameda Research (1:20), BlockFi, said Block-Fye (4:00), Voyager (4:07), Caroline Ellison (5:29), CoinDesk (6:18), Changpeng Zhao, said Chang-pung Jow (6:44), Binance (6:56), Judge Lewis Kaplan (10:52), Adam Yedidia, said Yeh-DID-ee-ah (11:02), Danielle Sassoon (11:21), Damian Williams (11:40), Merrick Garland (11:46), John Dorsey (14:21), Second Circuit (14:58), Cynthia Lummis (15:39)'),
)
FILMS['ftx']['photos'] = (
    'IMAGES\nPhotographs (licence after each name): ' + fx_photo_list + '.\n'
    'Interface elements are original designs in the style of a trading screen; no FTX screens are copied and no FTX logo is used. Posts are set in an original card, with the text as the cited sources give it. '
    'The chat in chapter 6 and the withdrawal queue in chapter 5 are illustrations and are labelled as such.\n'
    'Pages shown: justice.gov (the U.S. Attorney\'s Office, Southern District of New York).')
FILMS['ftx']['sources'] = (
    'SOURCES\nThe U.S. Attorney\'s Office for the Southern District of New York; the Securities and Exchange Commission; John J. Ray III\'s declaration to the bankruptcy court '
    '(as quoted by Axios and CNBC); the U.S. Senate (S.Res.772); reporting by CoinDesk, Reuters, AP (via PBS NewsHour), NPR, CNBC, Fortune, Quartz, Blockworks, Axios, ABC News, '
    'Fox Business and Crypto Briefing, credited on screen where used. Full source list with links: in the pinned comment thread.')

# ---- WeWork (parts 1-10: cold open + chapter 1, chapters 2-9, the recap and outro)
ww_parts, ww_len = parts('/home/claude/wework/rm/src/rs_p%d.json', range(1, 11))
ww_card1 = [x for x in ww_parts[0][1]['scenes'] if x['name'] == 'part1'][0]['start']
_wwf = open('/home/claude/wework/script/facts.md').read(); ww_src = []
for _m in re.finditer(r'^\*\*(W\d+)\*\* (.+?) — (https?://\S+)', _wwf, re.M):
    ww_src.append(f'{_m.group(2).strip()} {_m.group(3)}')
_wwp = json.load(open('/home/claude/wework/h1/photos.json'))
_wwused = set()
for _n, _tl, _o in ww_parts:
    for _sc in _tl['scenes']:
        _pr = _sc['props']; _bg = _pr.get('bg'); _bgs = _bg if isinstance(_bg, list) else ([_bg] if _bg else [])
        for _b in _bgs: _wwused.add(_b.get('src'))
        for _e in _pr.get('els', []) or []:
            if _e.get('k') == 'zphoto': _wwused.add(_e.get('src'))
            for _q in [_e] + list(_e.get('nodes', [])) + list(_e.get('items', [])):
                if isinstance(_q, dict) and _q.get('photo'): _wwused.add(_q['photo'])
        if _pr.get('photo'): _wwused.add(_pr['photo'])
ww_photo_list = '; '.join(f"{_wwp[k].get('what', k)}: {_wwp[k]['credit'].replace(' · ', ', ')}" for k in sorted(_wwused) if k in _wwp)
def _wwt(pat):
    for _n, _tl, _o in ww_parts:
        for _ln in _tl['lines']:
            if re.search(pat, _ln['text']): return mmss(_o + _ln['start'])
    raise SystemExit('wework line not found: ' + pat)
FILMS['wework'] = dict(
    name='WeWork', co='WeWork', file='WeWork_full_1080p.mp4', bytes=os.path.getsize('/home/claude/wework/WeWork_full_1080p.mp4') if os.path.exists('/home/claude/wework/WeWork_full_1080p.mp4') else 0, length=ww_len,
    timelines=ww_parts, cold='14 August 2019: "elevate the world\'s consciousness"',
    chapters=['1. The Desk', '2. The Car Ride', '3. The We Company', '4. The Filing', '5. The Founder', '6. Forty-Seven Days', '7. The Rescue', '8. Second Try', '9. After'], ch1_card=ww_card1,
    titles=[('A', 'WeWork Was Worth $47 Billion. Nine Months Later: Under $8 Billion.',
             'SoftBank invested at a $47B valuation in January 2019 (Fortune, CNBC); its October 2019 rescue valued WeWork at less than $8B (Bloomberg). Pairs with W01.'),
            ('B', 'WeWork Filed to Go Public. 47 Days Later, the IPO Was Off.',
             'The filing is dated 14 Aug 2019; the company said it would postpone the IPO on 30 Sep 2019 (CNBC). 47 days, which is how the film counts it. Pairs with W02.'),
            ('C', 'WeWork Owed Its Landlords $47 Billion. Its Investor Said It Was Worth $47 Billion.',
             'The filing: $47.2B of future lease payments as of 30 June 2019; the valuation was SoftBank\'s, from January 2019. Pairs with W03.')],
    spares=['The Story of WeWork', 'WeWork: The Price Was Never Real'],
    hook=('On 14 August 2019, a company that rented out desks filed to sell its shares to the public. Its biggest investor had valued it at $47 billion. '
          'The filing opened with a mission, "to elevate the world\'s consciousness", and showed a loss of $1.9 billion the year before. '
          'Forty-seven days later the offering was off and the founder was out as chief executive.\n\n'
          'This is the story of WeWork: one rented floor, a car ride with Masayoshi Son, "community adjusted EBITDA", the filing and what was in it, '
          'the founder\'s twenty votes a share, the SoftBank rescue, the second try at the stock market, the bankruptcy, and what is left today.'),
    music=('original', []), macleod=[],
    disc=('Adam Neumann has given his own account of these events, most recently in 2026; where the film relies on it, it says so.'),
    hashtags='#WeWork #AdamNeumann #BusinessDocumentary',
    tags=['wework', 'wework documentary', 'wework collapse', 'adam neumann', 'wework ipo', 'softbank', 'masayoshi son', 'wework bankruptcy', 'wework explained', 'the we company',
          'community adjusted ebitda', 'wecrashed', 'flow adam neumann', 'coworking', 'startup collapse', 'business documentary', 'company documentary', 'tycoon media'],
    pinned=('WeWork signed leases for about 15 years and rented the desks out by the month. Was that a real business with the wrong price on it, or was it never going to work? '
            'Pick one and tell me why.\n\nAnd tell me which company I should break down next.'),
    reply='Sources (full list with links):\n' + '\n'.join(ww_src),
    voice_names=(f"Adam Neumann, said Noy-man ({_wwt('Adam Neumann and Miguel')}), Miguel McKelvey ({_wwt('Miguel McKelvey')}), Masayoshi Son ({_wwt('Masayoshi Son, the founder')}), "
                 f"EBITDA, said ee-bit-dah ({_wwt('community adjusted EBITDA')}), WeLive and WeGrow ({_wwt('WeLive')}), Sandeep Mathrani, said Mah-trah-nee ({_wwt('Sandeep Mathrani')}), "
                 f"David Tolley ({_wwt('David Tolley')}), Yardi ({_wwt('Yardi')}), Andreessen Horowitz ({_wwt('Andreessen Horowitz')}), Marc Andreessen ({_wwt('Marc Andreessen')})"),
)
FILMS['wework']['photos'] = (
    'IMAGES\nPhotographs (licence after each name): ' + ww_photo_list + '.\n'
    'Diagrams (the office floor, the lease bars, the towers, the vote squares) are original illustrations. No WeWork screens are copied and no WeWork logo is used. '
    'The pages headed "Form S-1" show words of the filing set in type; they are not captures of the document.')
FILMS['wework']['sources'] = (
    'SOURCES\nThe We Company\'s Form S-1 (U.S. Securities and Exchange Commission, 14 August 2019); reporting by CNBC, Fortune, Bloomberg, NPR, AP (via PBS NewsHour and NY1), Axios and Quartz, '
    'credited on screen where used; Adam Neumann\'s 2026 interview on The Diary of a CEO, as reported by Fortune. Full source list with links: in the pinned comment thread.')

# ---- Red Bull and Twitter to X (the long cuts, parts 1-14 each: cold open + chapter 1, chapters 2-13, the recap and outro)
def _newfilm(tree, pre):
    P, L = parts(f'/home/claude/{tree}/rm/src/rs_p%d.json', range(1, 15))
    card1 = [x for x in P[0][1]['scenes'] if x['name'] == 'part1'][0]['start']
    src = [m.group(2).strip() for m in re.finditer(r'^- ([RT]\d+) (.+)$', open(f'/home/claude/{tree}/script/facts.md').read(), re.M)]
    ph = json.load(open(f'/home/claude/{tree}/h1/photos.json'))
    blob = ''.join(json.dumps(tl) for _, tl, _ in P)
    used = [k for k in ph if re.search(r'\b' + k + r'\b', blob)]
    full = '; '.join(f"{ph[k].get('what', k)}: {ph[k]['credit'].replace(' · ', ', ')}" for k in sorted(used))
    by = {}
    for k in sorted(used):
        a, l = ph[k]['credit'].rsplit(' · ', 1); by.setdefault(l, [])
        if a not in by[l]: by[l].append(a)
    plist = f'{len(used)} photographs, credited one by one in the pinned comment thread. By licence: ' + '; '.join(f"{l}: {', '.join(v)}" for l, v in sorted(by.items()))
    src = src + ['', 'Photographs (what each shows, who made it, licence): ' + full + '.']
    def at(pat):
        for _n, _tl, _o in P:
            for _ln in _tl['lines']:
                if re.search(pat, _ln['text']): return mmss(_o + _ln['start'])
        raise SystemExit(f'{tree} line not found: ' + pat)
    mp4 = f'/home/claude/{tree}/' + {'redbull': 'RedBull', 'twitter': 'Twitter'}[tree] + '_full_1080p.mp4'
    return P, L, card1, src, plist, at, (os.path.getsize(mp4) if os.path.exists(mp4) else 0)

rb_parts, rb_len, rb_card1, rb_src, rb_photo_list, _rbt, _rbb = _newfilm('redbull', 'rb')
FILMS['redbull'] = dict(
    name='Red Bull', co='Red Bull', file='RedBull_full_1080p.mp4', bytes=_rbb, length=rb_len,
    timelines=rb_parts, cold='14 October 2012: a jump from 128,100 feet, paid for by a soft drink',
    chapters=['1. The Tonic', '2. The Jet Lag', '3. The Can', '4. The Spread', '5. The Rumour', '6. The Teams', '7. The Fall', '8. The Clubs', '9. The Jump', '10. The Wings', '11. The Yeti', '12. The Heir', '13. After'], ch1_card=rb_card1,
    titles=[('A', 'Red Bull\'s Founder Said Taste Was "of No Importance". It Sells Nearly 14 Billion Cans a Year.',
             'The quote is Dietrich Mateschitz to Bloomberg Businessweek (2011): "Taste is of no importance whatsoever." Red Bull says it sold nearly 14 billion cans in 2025. Pairs with B01 or B04.'),
            ('B', 'A Soft Drink Paid for a Jump From 128,100 Feet. Here Is Why.',
             'Red Bull Stratos, 14 Oct 2012: 128,100 ft is Red Bull\'s own figure; YouTube counted more than 8 million concurrent streams. Pairs with B02 or B06.'),
            ('C', 'Red Bull Bought an F1 Team for a Reported $1. It Has Won 6 Constructors\' Titles.',
             'Mateschitz confirmed the Jaguar purchase in Nov 2004; the price was never published and is reported as a nominal $1 (the film says "reported"). 6 constructors\' championships: formula1.com. Pairs with B03.')],
    spares=['The Story of Red Bull', 'Red Bull: The Drink Was Only Half the Product'],
    hook=('On 14 October 2012, a man stepped off a capsule 128,100 feet above New Mexico, with more than 8 million live streams watching on YouTube. '
          'It was not paid for by a space agency. It was paid for by a soft drink, whose co-founder once said its taste was "of no importance whatsoever".\n\n'
          'This is the story of Red Bull: a Thai tonic for labourers, an Austrian toothpaste salesman with jet lag, a small can at about $2, how it spread from Austrian ski bars to 178 countries, '
          'the rumour the company let run, the French ban, two Formula One teams and what happened to the one that kept winning, the football clubs, the jump, the "gives you wings" lawsuit, '
          'the hit-and-run case that carries the family name, and nearly 14 billion cans a year.'),
    music=('original', []), macleod=[],
    disc=('Chapter 12 covers a criminal case against a member of the family that co-owns Red Bull; the case is against him, not the company, and he has not stood trial.'),
    hashtags='#RedBull #Formula1 #BusinessDocumentary',
    tags=['red bull', 'red bull documentary', 'red bull story', 'dietrich mateschitz', 'red bull gives you wings', 'red bull stratos', 'felix baumgartner', 'red bull racing',
          'red bull f1', 'krating daeng', 'chaleo yoovidhya', 'red bull marketing', 'red bull lawsuit', 'how red bull started', 'energy drink', 'max verstappen',
          'business documentary', 'company documentary', 'tycoon media'],
    pinned=('Red Bull\'s founder said taste was "of no importance whatsoever" and charged about $2 a can anyway. Is Red Bull a drinks company, or an advertising company that happens to sell a drink? '
            'Pick one and tell me why.\n\nAnd tell me which company I should break down next.'),
    reply='Sources:\n' + '\n'.join(rb_src),
    voice_names=(f"Chaleo Yoovidhya, said Chah-lay-oh Yoo-wit-ta-ya ({_rbt('Chaleo Yoovidhya developed')}), Krating Daeng, said Kra-ting Dang ({_rbt('He called it Krating')}), "
                 f"Dietrich Mateschitz ({_rbt('His name was Dietrich')}), Styria ({_rbt('Styria')}), Blendax ({_rbt('Blendax')}), Johannes Kastner ({_rbt('Johannes Kastner')}), "
                 f"Ibiza and taurine ({_rbt('around Ibiza')}), Minardi ({_rbt('Minardi')}), RB Leipzig and Bundesliga ({_rbt('RB Leipzig')}), Sebastian Vettel and Max Verstappen ({_rbt('Sebastian Vettel won')}), "
                 f"Felix Baumgartner ({_rbt('Felix Baumgartner')}), Vorayuth Yoovidhya ({_rbt('Vorayuth Yoovidhya')}), "
                 f"and in the long cut: Hainan ({_rbt('Hainan')}), Lipovitan ({_rbt('Lipovitan')}), Gerhard Berger ({_rbt('Gerhard Berger')}), Sauber ({_rbt('Sauber')}), Adrian Newey ({_rbt('Adrian Newey')}), "
                 f"Oliver Mintzlaff ({_rbt('Mintzlaff')}), Laurent Mekies ({_rbt('Mekies')}), Daniel Ricciardo ({_rbt('Ricciardo')}), UEFA Cup, said you-AY-fa ({_rbt('UEFA Cup')}), SSV Markranstädt ({_rbt('Markranst')}), "
                 f"RasenBallsport ({_rbt('RasenBallsport')}), Franz Beckenbauer ({_rbt('Beckenbauer')}), Giovanni Trapattoni and Lothar Matthäus ({_rbt('Trapattoni')}), Ralf Rangnick ({_rbt('Rangnick')}), "
                 f"Joseph Kittinger ({_rbt('Kittinger')}), Alan Eustace ({_rbt('Eustace')}), Chuck Yeager ({_rbt('Yeager')}), Thierry Henry ({_rbt('Thierry Henry')})"),
)
FILMS['redbull']['photos'] = (
    'IMAGES\n' + rb_photo_list + '.\n'
    'Diagrams (the altitude scale, the ownership bar, the cans, the price tags) are original illustrations. Logos are the companies\' own marks, used only to identify them.')
FILMS['redbull']['sources'] = (
    'SOURCES\nRed Bull\'s own company profile and its Stratos pages; the YouTube Official Blog; formula1.com; Bloomberg Businessweek (2011, as carried by NBC News) for Dietrich Mateschitz\'s quotes; '
    'reporting by Reuters, AP (via Fortune), NPR, NBC News, Bloomberg, Fortune, the Irish Times, grandprix.com and The Nation (Thailand), and the other outlets in the full list, credited on screen where used. Full source list: in the pinned comment thread.')

tw_parts, tw_len, tw_card1, tw_src, tw_photo_list, _twt, _twb = _newfilm('twitter', 'tw')
FILMS['twitter'] = dict(
    name='Twitter', co='Twitter, X Corp., xAI, SpaceX', file='Twitter_full_1080p.mp4', bytes=_twb, length=tw_len,
    timelines=tw_parts, cold='26 October 2022: "Let that sink in"',
    chapters=['1. The Side Project', '2. The Problem', '3. The Stake', '4. The Offer', '5. On Hold', '6. The Lawsuit', '7. The Keys', '8. The Cuts', '9. The Polls', '10. The X', '11. The Fallout', '12. The Merger', '13. The Bill'], ch1_card=tw_card1,
    titles=[('A', 'Elon Musk Paid $44 Billion for Twitter. Within a Year, the Name Was Gone.',
             'About $44B: Twitter\'s own release of 25 Apr 2022. The deal closed 27 Oct 2022 and the rebrand to X was July 2023, so "within a year" holds. Pairs with T02 or T01.'),
            ('B', 'He Called $54.20 His "Best and Final Offer". Then He Spent a Summer Trying Not to Pay It.',
             'The offer letter of 13 Apr 2022; the termination letter of 8 July and the Delaware case until he reversed in early October. Pairs with T04.'),
            ('C', 'Twitter Had About 7,500 Employees. A Week After Musk Bought It, 3,700 Were Cut.',
             'Roughly 7,500 staff and about 3,700 cut on 4 Nov 2022 (CBS News, Bloomberg). Keep "about". Pairs with T03.')],
    spares=['How Twitter Became X', 'Twitter: The $44 Billion Bird'],
    hook=('On 26 October 2022, a man walked into Twitter\'s headquarters carrying a sink. One day later he owned the company, for about $44 billion: '
          'a price he had offered himself, and then spent a summer in court trying not to pay. Within a year, the name Twitter was gone.\n\n'
          'This is the story of how Twitter became X: the side project of 2006, the company that could never make it pay, the quiet 9% stake, the private texts filed in court, '
          'the "best and final offer" of $54.20 a share, the deal put "on hold", the lawsuit in Delaware and the whistleblower, the day the keys changed hands, about 3,700 jobs cut in a week, '
          'the $8 check mark and the fake Eli Lilly post, the polls, the Twitter Files, the rebrand, the advertisers, Brazil, the banks left holding $13 billion of loans, the sale to xAI and then to SpaceX, and the SEC case that closed in 2026.'),
    music=('original', []), macleod=[],
    disc=('xAI, which appears in chapter 12, competes with Anthropic; the film holds it to the same sources as everyone else. Posts are shown as words quoted in the cited sources, not as captures.'),
    hashtags='#Twitter #ElonMusk #BusinessDocumentary',
    tags=['twitter', 'twitter documentary', 'elon musk twitter', 'twitter to x', 'how twitter became x', 'elon musk', 'twitter takeover', 'x corp', 'twitter layoffs',
          'parag agrawal', 'linda yaccarino', 'twitter v musk', 'xai', 'twitter blue', 'twitter explained', 'business documentary', 'company documentary', 'tycoon media'],
    pinned=('Musk paid about $44 billion for Twitter, and by his own figures the xAI deal valued it at $33 billion. Was buying it a mistake, or was the price never the point? '
            'Pick one and tell me why.\n\nAnd tell me which company I should break down next.'),
    reply='Sources:\n' + '\n'.join(tw_src),
    voice_names=(f"Parag Agrawal, said Puh-rahg Ag-ra-wahl ({_twt('Parag Agrawal')}), Bret Taylor ({_twt('Bret Taylor')}), Court of Chancery ({_twt('Court of Chancery')}), "
                 f"hellscape ({_twt('hellscape')}), Macy's and Chipotle ({_twt('Chipotle')}), Linda Yaccarino, said Yak-uh-REE-no ({_twt('His new chief executive')}), "
                 f"xAI, said ex-A-I ({_twt('xAI, had acquired X')}), SEC ({_twt('the SEC sued')}), "
                 f"and in the long cut: Odeo ({_twt('Odeo')}), \"twttr\" ({_twt('twttr')}), Dick Costolo ({_twt('Costolo')}), Peiter Zatko ({_twt('Peiter Zatko')}), Mathias Döpfner ({_twt('Döpfner')}), "
                 f"Reid Hoffman ({_twt('Reid Hoffman')}), Sam Bankman-Fried ({_twt('Bankman-Fried')}), Eli Lilly ({_twt('Eli Lilly')}), Matt Taibbi ({_twt('Taibbi')}), Mastodon ({_twt('Mastodon')}), Fidelity ({_twt('Fidelity')})"),
)
FILMS['twitter']['photos'] = (
    'IMAGES\n' + tw_photo_list + '.\n'
    'Posts are set in an original card with the words as the cited sources quote them; they are not captures of the posts. No Twitter bird is drawn. '
    'The text messages are set in type from the words quoted in court filings, as reported; they are not captures. The crowd of dots in chapter 8 and the other diagrams are original illustrations. Logos are the companies\' own marks, used only to identify them.')
FILMS['twitter']['sources'] = (
    'SOURCES\nTwitter\'s press release of 25 April 2022 (filed with the SEC); the complaint in Twitter v. Musk (Delaware Court of Chancery, 12 July 2022); '
    'the SEC and the European Commission; reporting by NPR, AP, Bloomberg, Reuters, CNBC, TechCrunch, Fortune, AFP, Axios, CBS News, NBC News, Al Jazeera, Fox Business, the Columbia Journalism Review and The Guardian, credited on screen where used. Full source list: in the pinned comment thread.')

# ---------------------------------------------------------------- derived fields
def chapters(f):
    rows = [('0:00', f['cold']), (mmss(f['ch1_card']), f['chapters'][0])]
    for (n, tl, off), nm in zip(f['timelines'][1:], f['chapters'][1:]):
        rows.append((mmss(off), nm))
    return rows

def music_block(f):
    who, tr = f['music']
    if who == 'original': return 'MUSIC\nOriginal music, made for this film with ElevenLabs Music (instrumental). No library tracks.'
    s = 'MUSIC\n' + BUCKLEY + ': ' + ', '.join(tr) + '.'
    if f['macleod']:
        s += '\n' + MACLEOD + ': ' + ', '.join(f'"{t}"' for t in f['macleod']) + '.'
    return s

def tag_len(tags):
    return sum(len(t) + (2 if ' ' in t else 0) for t in tags) + len(tags) - 1

def find_line(f, pat):
    for n, tl, off in f['timelines']:
        for ln in tl['lines']:
            if re.search(pat, ln['text'], re.I): return off + ln['start']
    raise SystemExit(f'line not found: {pat}')

for k, f in FILMS.items():
    f['chapter_rows'] = chapters(f)
    ch = 'CHAPTERS\n' + '\n'.join(f'{t} {nm}' for t, nm in f['chapter_rows'])
    f['description'] = '\n\n'.join([f['hook'], ch, f['sources'], music_block(f), f['photos'], ABOUT.format(disc=f['disc'], co=f.get('co', f['name'])).replace('Anthropic. \n', 'Anthropic.\n'), f['hashtags']])
    assert len(f['description']) <= 5000, (k, len(f['description']))
    assert tag_len(f['tags']) <= 500, (k, tag_len(f['tags']))
    for _, t, _ in f['titles']: assert len(t) <= 100
    # outro: where the end screen goes
    out = [(off + ln['start']) for n, tl, off in f['timelines'] for ln in tl['lines'] if ln['id'] in ('out1', 'out01')][0]
    f['endscreen'] = dict(start=mmss(out), seconds=int(f['length'] - out), at=out)

# cards: only where the narration names another film's company
FILMS['anthropic']['cards'] = [(mmss(find_line(FILMS['anthropic'], r'^Microsoft and Nvidia')), 'Nvidia film', 'Microsoft and Nvidia agree to invest up to $15 billion'),
                               (mmss(find_line(FILMS['anthropic'], r'SpaceX raised')), 'SpaceX film', 'SpaceX\'s own pricing night, $75 billion')]
FILMS['nvidia']['cards'] = [(mmss(find_line(FILMS['nvidia'], r'Elon Musk, is there for the photo')), 'SpaceX film', 'Elon Musk at the first DGX-1 delivery'),
                            (mmss(find_line(FILMS['nvidia'], r'commits up to ten billion to Anthropic')), 'Anthropic film', 'Nvidia commits up to $10 billion to Anthropic')]
FILMS['spacex']['cards'] = [(mmss(find_line(FILMS['spacex'], r'^Musk has another company')), 'Nvidia film', 'xAI enters the story: the race for AI computing'),
                            (mmss(find_line(FILMS['spacex'], r'largest stock-market debut in history')), 'Anthropic film', '"At the time" the largest debut: Anthropic\'s IPO raised more in November')]
FILMS['rockstar']['cards'] = [(mmss(find_line(FILMS['rockstar'], r'already on bail, over a hack on Nvidia')), 'Nvidia film', 'Nvidia comes up: he was already on bail over a hack on Nvidia (the line says exactly that)')]
FILMS['palantir']['cards'] = [(mmss(find_line(FILMS['palantir'], r'^Nvidia\. And Palantir')), 'Nvidia film', 'Michael Burry bets against Nvidia and Palantir (the line names both)')]
FILMS['ftx']['cards'] = []
FILMS['wework']['cards'] = []
FILMS['redbull']['cards'] = []
FILMS['twitter']['cards'] = [(mmss(find_line(FILMS['twitter'], r'SpaceX acquired xAI')), 'SpaceX film', 'SpaceX acquires xAI, and X with it')]
FILMS['openai']['cards'] = [(mmss(find_line(FILMS['openai'], r'launched a rival: Anthropic')), 'Anthropic film', 'Anthropic: the rival started by people who left OpenAI'), (mmss(find_line(FILMS['openai'], r"ahead of Elon Musk's SpaceX")), 'SpaceX film', 'SpaceX comes up: OpenAI passed it as the largest startup (Bloomberg)')]

# ---------------------------------------------------------------- captions (.srt) from the timelines
RESPELL = {'anthropic': [('Amoday', 'Amodei'), ('Bankman-Freed', 'Bankman-Fried'), ('Yahn', 'Jaan'), ('Co-work', 'Cowork'),
                         ('sass-pocalypse', 'SaaSpocalypse'), ('A-N-T', 'ANT')]}
an_el = json.load(open('/home/claude/anthropic_v2/tts/ev/el_text.json'))
an_k20 = {}
for ch in json.load(open('/home/claude/anthropic_v2/tts/ev/vincent/chunks.json')):
    if ch['id'] == 'k20':
        for lid, para in zip(ch['lines'], [p for p in ch['text'].split('\n\n') if p.strip()]): an_k20[lid] = para.strip()
script = {p: {ln['id']: ln['text'] for ln in json.load(open(f'/home/claude/{p}/script/script.json'))} for p in ('nvidia', 'spacex')}

def display_text(k, ln):
    if k == 'anthropic':
        t = an_k20.get(ln['id']) or an_el.get(ln['id']) or ln['text']
        for a, b in RESPELL['anthropic']: t = t.replace(a, b)
        return t
    if k in ('rockstar', 'palantir', 'openai', 'ftx', 'wework', 'redbull', 'twitter'): return ln['text']        # tts/vo.json display text (take edits applied)
    return script[k].get(ln['id'], ln['text'])

def srt_time(t):
    ms = int(round(t * 1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f'{h:02d}:{m:02d}:{s:02d},{ms:03d}'

def split_cue(text, maxc=84):
    """Split one narration line into caption cues of at most maxc characters, as even as possible, preferring breaks after punctuation."""
    if len(text) <= maxc: return [text]
    words = text.split(); n = len(words)
    import math
    best = None
    for k in range(math.ceil(len(text) / maxc), math.ceil(len(text) / maxc) + 2):
        if best is not None: break
        target = len(text) / k
        # dp[i][j]: best cost splitting words[:i] into j cues
        INF = float('inf'); dp = [[(INF, None)] * (k + 1) for _ in range(n + 1)]; dp[0][0] = (0, None)
        for i in range(1, n + 1):
            for j in range(1, k + 1):
                for s0 in range(i - 1, -1, -1):
                    seg = ' '.join(words[s0:i])
                    if len(seg) > maxc: break
                    if dp[s0][j - 1][0] == INF: continue
                    c = dp[s0][j - 1][0] + (len(seg) - target) ** 2 - (200 if seg[-1] in ',.;:?!' and i < n else 0)
                    if c < dp[i][j][0]: dp[i][j] = (c, s0)
        if dp[n][k][0] < INF and (best is None or dp[n][k][0] < best[0]):
            cuts, i, j = [], n, k
            while j > 0:
                s0 = dp[i][j][1]; cuts.append(' '.join(words[s0:i])); i, j = s0, j - 1
            best = (dp[n][k][0], cuts[::-1])
    return best[1]

def two_lines(c, maxl=42):
    if len(c) <= maxl: return c
    best = None
    for i, ch in enumerate(c):
        if ch == ' ':
            a, b = c[:i], c[i + 1:]
            score = max(len(a), len(b)) - (6 if a[-1:] in ',.;:?!' else 0)
            if best is None or score < best[0]: best = (score, a, b)
    return best[1] + '\n' + best[2]

for k, f in FILMS.items():
    rows, n = [], 0
    for _, tl, off in f['timelines']:
        for ln in tl['lines']:
            txt = re.sub(r'\s+', ' ', display_text(k, ln)).strip()
            cues = split_cue(txt); tot = sum(len(c) for c in cues)
            t0 = off + ln['start']; dur = ln['dur']; t = t0
            for c in cues:
                d = dur * len(c) / tot
                n += 1; rows.append(f'{n}\n{srt_time(t)} --> {srt_time(t + d - 0.04)}\n{two_lines(c)}\n')
                t += d
    open(f'{HERE}/captions/TycoonMedia_{f["name"].replace(" ", "")}_EN.srt', 'w').write('\n'.join(rows))
    f['srt'] = f'captions/TycoonMedia_{f["name"].replace(" ", "")}_EN.srt'; f['srt_cues'] = n

# ---------------------------------------------------------------- thumbnails (every one made so far)
WORDS = {}
for fn, setn in (('make.py', 1), ('make2.py', 2), ('make_rs.py', 2), ('make_pl.py', 2), ('make_oa.py', 2), ('make_fx.py', 2), ('make_ww.py', 2), ('make_rb.py', 2), ('make_tw.py', 2)):
    src = open(f'/home/claude/video-assets/thumbnails/{fn}').read()
    for m in re.finditer(r"^(?:S|N|AN|R)\['([ANSRPOXWBT]\d\d)'\] = (.*?)(?=^\w+\[|^\w+ = |^def |^for |^if |\Z)", src, re.S | re.M):
        body = m.group(2)
        ws = [re.sub(r'<[^>]+>', '', w).replace('\\n', ' ') for w in re.findall(r"(?:W|lab|txt|T|big|line)\('([^']+)'", body)]
        WORDS[(setn, m.group(1))] = ' / '.join(ws)
thumbs = []
for setn, folder in ((1, 'out'), (2, 'out2'), (2, 'out_rs'), (2, 'out_pl'), (2, 'out_oa'), (2, 'out_fx'), (2, 'out_ww'), (2, 'out_rb'), (2, 'out_tw')):
    for p in sorted(glob.glob(f'/home/claude/video-assets/thumbnails/{folder}/[ANSRPOXWBT][0-9][0-9].jpg')):
        tid = os.path.basename(p)[:-4]
        film = {'A': 'anthropic', 'N': 'nvidia', 'S': 'spacex', 'R': 'rockstar', 'P': 'palantir', 'O': 'openai', 'X': 'ftx', 'W': 'wework', 'B': 'redbull', 'T': 'twitter'}[tid[0]]
        thumbs.append(dict(id=f'{tid}-{setn}', code=tid, set=setn, film=film, src=f'thumbs/set{setn}/{tid}.jpg', path=p,
                           words=WORDS.get((setn, tid), '')))
assert len(thumbs) == 106, len(thumbs)

# ---------------------------------------------------------------- write
kit = dict(channel='Tycoon Media', built='26 Nov 2026', films={}, thumbs=[{k: v for k, v in t.items() if k != 'path'} for t in thumbs],
           settings=SETTINGS)
for k in ('nvidia', 'anthropic', 'spacex', 'rockstar', 'palantir', 'openai', 'ftx', 'wework', 'redbull', 'twitter'):
    f = FILMS[k]
    kit['films'][k] = dict(name=f['name'], file=f['file'], url=RAW + f['file'], bytes=f['bytes'], length=mmss(f['length']),
                           titles=f['titles'], spares=f['spares'], description=f['description'], tags=', '.join(f['tags']),
                           tag_chars=tag_len(f['tags']), chapters=f['chapter_rows'], pinned=f['pinned'], reply=f['reply'],
                           endscreen=f['endscreen'], cards=f['cards'], srt=f['srt'], srt_cues=f['srt_cues'], voice_names=f['voice_names'],
                           music=dict(buckley=f['music'][1], macleod=f['macleod'], original=f['music'][0] == 'original'))
    open(f'{HERE}/text/{k}_description.txt', 'w').write(f['description'])
    open(f'{HERE}/text/{k}_tags.txt', 'w').write(', '.join(f['tags']))
    open(f'{HERE}/text/{k}_titles.txt', 'w').write('\n'.join(f'{a}: {t}' for a, t, _ in f['titles']) + '\nSpares: ' + ' | '.join(f['spares']))
    open(f'{HERE}/text/{k}_pinned_comment.txt', 'w').write(f['pinned'] + ('\n\n--- reply under it ---\n' + f['reply'] if f['reply'] else ''))
json.dump(dict(kit=kit, thumb_paths={t['src']: t['path'] for t in thumbs}), open(f'{HERE}/kit_data.json', 'w'), indent=1, ensure_ascii=False)
for k, f in kit['films'].items():
    print(f"{k:10s} {f['length']}  desc {len(f['description'])}  tags {f['tag_chars']}  srt cues {f['srt_cues']}  end screen {f['endscreen']}")
    print('   chapters', f['chapters'])
    print('   cards', f['cards'])
    for a, t, _ in f['titles']: print(f'   {a} {len(t):3d} {t}')

"""Words for the upload kit of "The Economics of Owning a Casino" (NomicsTube). Edit here, then run the kit builder."""
import json
import re

KEY = 'casino'
NAME = 'The Economics of Owning a Casino'
TAB = 'Casino film'
MASTER_NAME = 'The-Economics-of-Owning-a-Casino_1080p.mp4'
SRT_NAME = 'NomicsTube_Casino_EN.srt'
ROOT = '/tmp/nteco'

TITLES = [
    ('A', "Las Vegas Casinos Took In $21 Billion. They Kept $154 Million.",
     "The film's opening numbers: the 51 biggest Strip casinos, and less than a cent of every dollar left."),
    ('B', "The Economics of Owning a Casino",
     "The series format, matching the McDonald's, Chick-fil-A, 7-Eleven, Hampton Inn and Subway films."),
    ('C', "How Casinos Really Make Money: Only a Quarter Is Gambling",
     "The film's first surprise, for people searching how casinos make money: rooms now earn more than the casino floor."),
]
SPARES = ["Why Most Las Vegas Casinos Don't Own Their Buildings", "What a Slot Machine Really Earns in Las Vegas"]

HOOK = """Last year, the 51 biggest casinos on the Las Vegas Strip took in $21 billion. When every bill was paid, they had $154 million left: less than one cent of every dollar. Only about a quarter of their money came from gambling, and most of the famous casinos on the Strip don't own their own buildings.

This film opens the books: the house edge and what the tables really keep, slot machines that win about $385 each a day, hotel rooms that now earn more than the casino floor, the comps, the landlord VICI and its billion-dollar rents, the cost of a new tower and the interest on it, the 78 days the Strip went dark, sports betting on a phone, high rollers playing on credit, loyalty cards and resort fees, the Sphere and Formula 1, Macau, the closures in Atlantic City and at the Mirage, and what it takes to get and keep a Nevada gaming license.

Every figure comes from the Nevada Gaming Control Board, company filings (MGM Resorts, VICI Properties, Sphere Entertainment), UNLV's Center for Gaming Research, the Las Vegas Convention and Visitors Authority, Macau's published figures as reported, or named reporting. Where a number is our own arithmetic, the film says so on screen."""

CHAPTERS = [   # (first line id or seconds, title); chapters d and e (comps) share one row to stay within 18
    (0, 'Billions in, a cent left'),
    ('b01', 'The house edge'),
    ('c01', 'The slot machines'),
    ('d01', 'Rooms, food and comps'),
    ('f01', 'The landlord behind the casino'),
    ('g01', 'The cost of a tower'),
    ('h01', 'The state and the staff'),
    ('i01', 'The 78 days it closed'),
    ('j01', 'Phones, tribes and 6 to 5'),
    ('k01', 'To be fair to the house'),
    ('l01', 'Inside a slot machine'),
    ('m01', 'The high rollers'),
    ('n01', 'Loyalty cards and resort fees'),
    ('o01', 'The Sphere, F1 and stadiums'),
    ('p01', 'Macau'),
    ('q01', 'Atlantic City and the Mirage'),
    ('r01', 'The gaming license'),
    ('v01', 'So what does it take?'),
]

SOURCES_PROSE = """The Nevada Gaming Control Board (the Gaming Abstract for 2025, monthly revenue reports, Regulation 14 and the license fee schedule), annual reports and filings by MGM Resorts, VICI Properties and Sphere Entertainment, UNLV's Center for Gaming Research, the Las Vegas Convention and Visitors Authority, the Las Vegas Stadium Authority, Apollo, and Robert Hannum's guide to casino mathematics; and reporting by CDC Gaming Reports, the Associated Press, The Nevada Independent, Casino.org and Vital Vegas, Las Vegas Advisor, Fortune, AGBrief, NBC News, CNBC, CBS News, KTNV, News 3 Las Vegas, ABC7, WHYY, The Bond Buyer, Hospitality Net, Frommer's, iGaming Business, Indian Gaming and Tribal Gaming. The full list with links is in the pinned comment."""

DISCLAIMER = """DISCLAIMER: NomicsTube is an independent channel. It is not affiliated with, sponsored or endorsed by MGM Resorts, Caesars Entertainment, VICI Properties, Las Vegas Sands, Wynn Resorts, Resorts World, Fontainebleau, Hard Rock, Station Casinos, Light & Wonder, Aristocrat, IGT, Everi, Apollo, Sphere Entertainment, Formula 1, the Las Vegas Raiders, the Athletics, the Nevada Gaming Control Board or any other company or body named. Names and logos belong to their owners. Figures are the latest published when the film was made (November 2026). Our own arithmetic, marked on screen: about $385 won per Strip slot machine a day and its price back in under two months, half a million dollars a day for Fontainebleau's 1,300 machines, payroll at about a third of revenue, a payback of almost 93%, the machine maker's share of more than one dollar in ten, a resort fee of 20% on a $250 room, Macau at about three and a half times the Strip, Macau's tax at about 38%, and Atlantic City at a little over half of its 2006 win. This video is for information and entertainment, not financial or gambling advice."""

HASHTAGS = '#casino #lasvegas #business'

TAGS = ["casino economics", "how casinos make money", "owning a casino", "las vegas strip", "casino business model",
        "house edge", "slot machines", "casino comps", "vici properties", "mgm resorts", "resort fees", "macau casinos",
        "atlantic city casinos", "gaming revenue", "business explained", "economics explained", "nomicstube"]

PINNED = """Would you own a casino? Three or four billion dollars to build one, or a rent bill of more than a billion a year, a floor of machines that win about $385 each a day, and on the Strip less than a cent of every dollar left at the end. Yes or no, and why?

And tell me which business I should break down next."""


ARITH = ("Less than a cent: $154.2 million / $21.08 billion = 0.73%. Slots: $4.95 billion / 35,232 / 365 = about $385 a day; $18,000 / $385 = about 47 days. "
         "1,300 x $385 = about $500,000 a day. $413.3 million / 365 = over $1 million a day. Payroll: the Abstract's payroll lines, about $6.73 billion, 32%. "
         "Sports: $17 billion / $166.9 billion = about 10 cents; Nevada $15.8 / $78.7 billion = about a fifth; Nevada $1.70 / $30.82 billion = about 5.5 cents. "
         "6 to 5 on $10: $12 not $15. Payback 100 - 7.13 = almost 93%. Maker: $47 / $385 = 12% (a hypothetical). Resort fee $50 / $250 = 20%. "
         "Macau $30.84 / $8.815 billion = 3.5; tax 94.86 / 247.4 = 38%. Atlantic City $2.894 / $5.218 billion = 55%.")

SHORT = []

LABELS = ['Strip: 51 casinos, $21.08B in, $154.2M net income',
    'Strip revenue split; $413.3M a casino; rooms; interest',
    'Gaming 50.25% of Strip revenue in 1998, 48.08% in 1999',
    'MGM: over half of Strip revenue is non-gaming',
    'House edges: roulette, blackjack, craps, baccarat',
    'Nevada 2025: table holds; slots $10.71B, 7.13%; penny vs dollar',
    'Strip 2025: 35,232 slots, $4.95B; tables; baccarat; total win',
    'Slot machine price, one estimate',
    '6 to 5 blackjack; triple-zero wheels',
    '6 to 5 adds about 1.4 points',
    'Triple-zero edge 7.69%',
    'Comps 38.89% of Strip gaming revenue; free rooms $1.7B', "Gaming's share with and without comps", 'VICI: its casinos, rents from Caesars and MGM, 74%',
    'Venetian real estate, $4.0B, rent $250M',
    'Bellagio sale-leaseback, $4.25B',
    'Cosmopolitan, $1.625B, rent $200M',
    'MGM: triple net leases, rent expense $2.3B',
    'Fontainebleau $3.7B; Resorts World $4.3B',
    'Nevada tax rate 6.75%; about 10% with fees',
    'Pennsylvania slot tax 54%',
    'Strip casinos employ 92,130',
    'Culinary contract: 40,000 workers, 32%',
    '2020: the 78-day shutdown and the fall',
    'Nevada record $15.8B in 2025',
    'Las Vegas visitors 2025',
    '81% gambled, budget $848.95',
    'US commercial gaming; sports betting',
    'Online casinos, seven states',
    'Tribal gaming $46.2B',
    'Nevada: 305 casinos, $30.82B, $1.70B',
    'Phil Satre, Wynn Resorts board chair',
    'Par sheets',
    'Nevada minimum payback 75%',
    'Hold changes need no GCB approval',
    'Participation (leased) machines',
    'Light & Wonder: 48,326 machines, $47 a day',
    'Aristocrat profit',
    'Apollo buys IGT gaming and Everi',
    'Strip baccarat, September 2025',
    'MGM markers, receivables and reserve',
    'Loss-discount schedule (reported)',
    'Caesars Rewards; the $1.5M tier',
    'MGM Rewards 50 million (MGM results release)',
    'Theoretical loss and comps',
    'History of resort fees',
    'MGM $50 resort fee, 2024',
    'Paid parking on the Strip',
    'FTC fees rule, May 2025',
    'Sphere: cost, seats, U2',
    'Sphere 2025 operating loss',
    'F1 economic impact', "F1's $500M land and pit building", 'Allegiant Stadium funding',
    'Tropicana implosion', "A's ballpark", 'Macau 2025 win',
    'Macau 2013 peak',
    'Macau junkets',
    'Macau gaming tax',
    'Sands sells its Las Vegas business',
    'Atlantic City win, 2006 to 2025',
    'Atlantic City closures, 2014',
    'Revel cost, closing and sale',
    'Trump Taj Mahal closing',
    'The Mirage: sale, closing, return',
    'Nevada license fees and investigation costs',
    'License timing (law-firm guides)',
    'Wynn Resorts record fine',
    'Resorts World and MGM fines']

# documents cited many times: listed once at the top, then referred to by letter
DOCS = [
    ('A', 'NGCB Gaming Abstract 2025', 'https://gaming.nv.gov/siteassets/content/about/abstract/abstract-fy-2025.pdf'),
    ('B', 'NGCB Gaming Abstract 2025, press release', 'https://gaming.nv.gov/siteassets/content/about/abstract/nevada-gaming-abstract-2025-press-release.pdf'),
    ('C', 'NGCB December 2025 revenue report', 'https://gaming.nv.gov/siteassets/content/about/gaming-revenue/december-2025-monthly-revenue-report.pdf'),
    ('D', 'MGM Resorts 10-K for 2025', 'https://sec.gov/Archives/edgar/data/789570/000078957026000018/mgm-20251231.htm'),
    ('E', 'UNLV, Nevada historic departmental report', 'https://library.unlv.edu/sites/default/files/2026-06/NV_departments_historic.pdf'),
]


def _sources():
    md = open(f'{ROOT}/docs/sources_cas.md').read()
    out = ['Sources, with links:', '', 'Main documents'] + [f'[{k}] {t} {u}' for k, t, u in DOCS]
    ref = {u: k for k, t, u in DOCS}
    n = 0
    for l in md.split('\n')[4:]:
        l = l.replace('`', '')
        if l.startswith('## '):
            h = l[3:]
            if h.startswith('Our own arithmetic'):
                out += ['', 'Our own arithmetic and assumptions, marked on screen', ARITH]
                break                                     # the long form stays in docs/sources_cas.md
            out += ['', h]
        elif l.startswith('- '):
            # compact form for the comment's 10,000-character limit: a short label, then one or two links (all links are in docs/sources_cas.md)
            urls = [u.rstrip('.,;)') for u in re.findall(r'https?://\S+', l)][:2]
            urls = [f'[{ref[u]}]' if u in ref else u for u in urls]
            out.append(LABELS[n] + (' ' + ' '.join(urls) if urls else ''))
            n += 1
        elif l.strip():
            out.append(l)
    assert n == len(LABELS), (n, len(LABELS))
    return '\n'.join(out).strip()


SOURCES_FULL = _sources()

# what each picture shows (from cas/ph/notes.tsv and notes2.tsv); place only where the notes give one
LV = ', Las Vegas'
WHAT = {
    'a02': 'The Strip at night from the Eiffel Tower replica', 'b02': 'A roulette wheel', 'a01': 'The Las Vegas Strip from the air at dusk',
    'v03': 'Light trails on the Strip at night', 'b01': 'An American roulette wheel', 'j13': 'Ace and king on chips',
    'b05': 'A blackjack table, Del Lago Resort and Casino', 'b10': 'Chips, cards and dice', 'b12': 'Cards and chips on felt',
    'b03': 'A roulette wheel, ball in the track', 'k01': 'Casino floor, Silver Legacy, Reno', 'j12': 'A spinning roulette wheel',
    'f11': 'Casino bar, the Cosmopolitan' + LV, 'c02': 'Slot machines, the Venetian' + LV, 'c01': 'Slot machines, Monte Carlo' + LV,
    'b09': 'Stacks of chips', 'c08': 'Wheel of Fortune slots, McCarran Airport' + LV, 'k02': 'Slot machines, Atlantis, Reno',
    'c12': 'A quarter slot machine', 'c10': 'Quarter slots, Tropicana' + LV, 'c03': 'Three-reel slot machine',
    'd11': 'Shopping arcade, Wynn' + LV, 'f13': 'Cosmopolitan, Bellagio and Caesars Palace at night', 'd06': 'Buffet, Bellagio' + LV,
    'f02': 'MGM Grand by day' + LV, 'd08': 'Hotel corridor, Bellagio' + LV, 'f14': 'Lobby, Bellagio' + LV,
    'e06': 'Hotel suite, Hard Rock Hotel' + LV, 'd07': 'Carnival World Buffet, the Rio' + LV, 'd12': 'Restaurant lounge, ARIA' + LV,
    'd01': 'Hotel room, Waldorf Astoria' + LV, 'v07': 'The Strip from the Stratosphere at dusk', 'f01': 'MGM Grand at night' + LV,
    'f04': 'Entrance, Caesars Palace' + LV, 'f12': 'Gondolas, the Venetian' + LV, 'f09': 'Bellagio fountain at night' + LV,
    'f08': 'Bellagio at blue hour' + LV, 'f05': 'The Venetian tower' + LV, 'f03': 'Caesars Palace towers' + LV,
    'f10': 'Cosmopolitan and Bellagio at night' + LV, 'f15': 'Caesars Palace and Harrah’s' + LV, 'g09': 'Resorts World under construction' + LV,
    'g02': 'Resorts World at sunset' + LV, 'g06': 'Fontainebleau at night' + LV, 'g07': 'Fontainebleau’s unfinished base' + LV,
    'v05': 'Taxis by Treasure Island and the Mirage' + LV, 'h01': 'Nevada State Capitol, Carson City', 'g08': 'Casino floor, Fontainebleau' + LV,
    'd09': 'Hotel corridor, the D' + LV, 'g05': 'Slot machines, Fontainebleau' + LV, 'g04': 'Fontainebleau tower at night' + LV,
    'i01': '"We will be back soon" sign, El Cortez' + LV, 'i02': 'Empty Fremont Street' + LV, 'v01': 'Welcome to Fabulous Las Vegas sign',
    'i08': 'Las Vegas skyline over Sahara Avenue', 'i06': 'Las Vegas Convention Center', 'j03': 'Sports book, MGM Grand' + LV,
    'b11': 'Single-zero roulette wheel, Spielbank Wiesbaden', 'j14': 'Atlantic City Boardwalk', 'j01': 'Sportsbook, Wynn' + LV,
    'j07': 'Foxwoods, Mashantucket', 'j08': 'Mohegan Sun, Uncasville', 'v04': 'Paris Las Vegas behind the Bellagio fountains',
    'e03': 'Lobby to a buffet, ARIA' + LV, 'v06': 'Las Vegas at sunset', 'c05': 'Casino floor, Wynn' + LV,
    'k07': 'Motel and shop signs, 1970s Las Vegas', 'f06': 'Indoor Piazza San Marco, the Venetian' + LV, 'f07': 'Bellagio at night' + LV,
    'l01': 'Slot machine reels', 'c09': 'Antique slot machines, Main Street Station' + LV, 'l03': 'Video slots, Reno-Tahoe Airport',
    'l04': 'IGT offices, Reno', 'b13': 'Slot machines, Bellagio' + LV, 'l05': 'IGT sign' + LV,
    'l06': 'IGT entrance, Reno', 'm01': 'Stacks of chips', 'm02': 'A row of chips',
    'm05': 'Casino floor, Ocean Resort, Atlantic City', 'm04': 'Poker marker and chips', 'r05': 'MGM Grand lit green' + LV,
    'p12': 'Macau skyline', 'n01': 'Lobby, Fontainebleau' + LV, 'm03': 'Three poker chips',
    'j06': 'Odds boards in a sports book' + LV, 'h07': 'Mohegan Poconos casino, Pennsylvania', 'n02': 'Lobby, Trump International Hotel' + LV,
    'j04': 'Sportsbook, Fontainebleau' + LV, 'h06': 'Live! Casino Pittsburgh, Pennsylvania', 'e04': 'Bathroom of a hotel suite',
    'i04': 'Las Vegas Convention Center at night', 'd13': 'Gondolas, the Venetian' + LV, 'o15': 'Entrance, Tropicana' + LV,
    'n05': 'Casino hotel with parking deck' + LV, 'j10': 'Pechanga Resort and Casino, California', 'h03': 'Parx Casino, Pennsylvania',
    'a03': 'The Strip at night from a high floor', 'o02': 'Sphere by day' + LV, 'o05': 'Sphere at night' + LV,
    'o08': 'Allegiant Stadium under construction' + LV, 'o10': 'Allegiant Stadium' + LV, 'o12': 'Tropicana tower' + LV,
    'o16': 'Old Tropicana sign, Neon Museum' + LV, 'o04': 'Sphere from the plaza' + LV, 'p01': 'Cotai Strip, Macau',
    'p07': 'Grand Lisboa, Macau', 'p08': 'Galaxy Macau at night', 'p16': 'Grand Lisboa and Casino Lisboa, Macau',
    'p10': 'Wynn Palace, Macau', 'p15': 'Venetian and Palazzo at night' + LV, 'p04': 'Grand canal hall, the Venetian Macao',
    'p03': 'The Venetian Macao at dusk', 'q12': 'Atlantic City skyline', 'q09': 'Trump Plaza sign, Atlantic City',
    'q10': 'Former Trump Plaza site, Atlantic City', 'q07': 'Revel, Atlantic City', 'q03': 'Trump Taj Mahal sign, Atlantic City',
    'q04': 'Trump Taj Mahal, Atlantic City', 'q08': 'Ocean Resort, former Revel, Atlantic City', 'q14': 'The Mirage at night' + LV,
    'q16': 'The Mirage from above' + LV, 'q15': 'Entrance, the Mirage' + LV, 'q13': 'The Mirage volcano' + LV,
    'r04': 'Cosmopolitan and Bellagio at night' + LV, 'h02': 'Nevada State Capitol, Carson City', 'h05': 'Hollywood Casino and car park',
    'o13': 'Tropicana at night' + LV, 'r06': 'Wynn Las Vegas', 'r07': 'Wynn sign, Las Vegas',
    'g01': 'Hotel room, Conrad, Resorts World' + LV, 'v02': 'Welcome to Fabulous Las Vegas sign at dusk', 'c07': 'Slot players, OYO Casino' + LV,
    'd05': 'Buffet entrance, ARIA' + LV, 'd04': 'Hotel room, the Venetian' + LV, 'a05': 'Las Vegas from the air',
    'v08': 'The Strip at night, Bally’s and Paris',
}

AUTHOR_FIX = {'f03': 'Adam Kliczek', 'd09': 'Stanistani', 'q04': 'Andrew Borysowski', 'c07': 'Marek Ślusarczyk (Tupungato)',
              'v01': 'Thomas Wolf'}


def _credits():
    import subprocess
    lst = subprocess.run(['/Users/giovanni/nt_work/venv/bin/python', f'{ROOT}/engine/cas.py', 'list'], capture_output=True, text=True,
                         cwd=f'{ROOT}/engine').stdout.split('\n')
    order = []
    for l in lst:
        p = l.split()
        if len(p) < 3:
            continue
        n = None
        if p[2].startswith(('PH:', 'PHC:')):
            n = p[2].split(':', 1)[1]
        elif p[2] == 'title':
            n = 'v03'          # cas.py MAP['title']
        elif p[2] == 'final':
            n = 'v08'          # cas.py MAP['final']
        if n and n not in order:
            order.append(n)
    M = json.load(open(f'{ROOT}/cas/ph/meta.json'))
    missing = [n for n in order if n not in WHAT or n not in M]
    assert order and not missing, missing
    return [(WHAT[n], f"{AUTHOR_FIX.get(n, M[n]['author'])}, {M[n]['licence']}") for n in order]


CREDITS = _credits()

THUMBS = []
THUMB_NOTE = ''

END_SCREEN = "The last shot (the Strip at night, Bally's and Paris, with the film's title) holds for about 9 seconds after the last word. Add the end screen over those seconds: the Hampton Inn film as the video, and Subscribe, kept clear of the title."
CARDS = "One card at about 15:56 (\"Then the football. Allegiant Stadium, home of the Raiders\"), pointing to the NFL Team film."

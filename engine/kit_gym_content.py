"""Words for the upload kit of "The Economics of Owning a Planet Fitness" (NomicsTube, key `gym`). Edit here, then run engine/kit5.py."""
import re
import json

KEY = 'planetfitness'
NAME = 'The Economics of Owning a Planet Fitness'
TAB = 'Planet Fitness film'
MASTER_NAME = 'The-Economics-of-Owning-a-Planet-Fitness_1080p.mp4'
SRT_NAME = 'NomicsTube_PlanetFitness_EN.srt'
ROOT = '/tmp/nteco'

TITLES = [
    ('A', "Planet Fitness Has 7,000 Members for a Room That Holds 300",
     "The film's opening puzzle, in its own numbers: more than 7,000 members a club, room for about 300."),
    ('B', "The Economics of Owning a Planet Fitness",
     "The series format, matching the McDonald's, Subway, Hampton Inn and other NomicsTube films."),
    ('C', "How Does a $10 Gym Make Money? And Who Keeps It?",
     "The two questions the film asks in its first minute, and answers line by line."),
]
SPARES = ["Paying Not to Go to the Gym: How Planet Fitness Makes Money",
          "Planet Fitness Franchise Cost: What an Owner Really Keeps"]

HOOK = """A Planet Fitness is about 20,000 square feet. By one reporter's count, it can hold about 300 people at a time, and the average club has more than 7,000 members. For 26 years the basic membership cost 10 dollars a month, and in 2025 the clubs took in 5.3 billion dollars.

This film opens the books: the 1.3 to 5.4 million dollars it costs to open a club, the 7 percent royalty and the advertising funds, the treadmills a franchisee must buy from Planet Fitness and replace every five to nine years, and one club's costs line by line, from the rent to what is left. Then it follows the money further: one failing gym in Dover, New Hampshire, the 86 groups that own the franchised clubs, 2020, cancelling, the economists who wrote "Paying Not to Go to the Gym", free summers for teenagers, the 2.5 billion dollars of debt, and what a club sells for.

Every figure comes from Planet Fitness's own filings and results, its 2026 franchise disclosure document as reported by named sources, its earnings calls, a peer-reviewed economics paper, industry data, or named reporting. Where a number is our own arithmetic, the film says so on screen."""

CHAPTERS = [   # (first line id or seconds, title)
    (0, 'Room for 300, 7,000 members'),
    ('b01', '26 years at 10 dollars'),
    ('c01', 'The members who stay home'),
    ('d01', "One club, the owner's side"),
    ('e01', 'What Planet Fitness collects'),
    ('f01', 'Who owns the clubs'),
    ('g01', 'Dover, New Hampshire, 1992'),
    ('h01', '2020: every club closed'),
    ('i01', 'Cancelling, and the slowdown'),
    ('k01', 'One club, line by line'),
    ('l01', 'The bill before opening day'),
    ('m01', 'The landlords'),
    ('n01', "January and New Year's Eve"),
    ('o01', 'Paying not to go'),
    ('p01', 'Free teens and GLP-1'),
    ('q01', 'The debt and the old owners'),
    ('r01', 'What a club sells for'),
    ('v01', 'So what does it take?'),
]

SOURCES_PROSE = """Planet Fitness's annual reports (Form 10-K for 2020 and 2025, read on SEC EDGAR), its quarterly results releases and earnings calls, its 2026 franchise disclosure document (read through Franchise Chatter and 1851 Franchise), and its own press releases; the Health & Fitness Association; the paper "Paying Not to Go to the Gym" by Stefano DellaVigna and Ulrike Malmendier (American Economic Review, 2006); releases from Leonard Green and Life Time; and reporting by NPR, Fortune, CBS News, CNBC, NBC, Scripps, Club Solutions Magazine, Athletech News and Franchising.com. The full list with links is in the pinned comment."""

DISCLAIMER = """DISCLAIMER: NomicsTube is an independent channel. It is not affiliated with, sponsored or endorsed by Planet Fitness, TSG Consumer Partners, Sunshine Fitness, Be-Fit, Blink Fitness, Equinox, PureGym, Crunch Fitness, Leonard Green, Life Time, Gold's Gym, 24 Hour Fitness, CoStar, the Health & Fitness Association or any other company named. Names and logos belong to their owners. Figures are the latest published when the film was made (November 2026). Our own arithmetic, marked on screen: members per club, sales per club and per member, the Black Card year, the fees and the 660,000 on a 1.9 million dollar club, the share of equipment revenue, clubs per owner group, the cost per square foot, staff per club, the club's total fees, advertising per member, the annual-fee total, the teens converted, and the price per club in each deal. This video is for information and entertainment, not financial advice."""

HASHTAGS = '#planetfitness #franchise #business'

TAGS = ["planet fitness franchise", "owning a planet fitness", "planet fitness franchise cost", "how does planet fitness make money",
        "planet fitness business model", "planet fitness black card", "10 dollar gym", "gym membership economics",
        "paying not to go to the gym", "gym franchise", "franchise fees", "franchise economics",
        "franchise disclosure document", "business explained", "economics explained", "nomicstube"]

PINNED = """Would you open a Planet Fitness? Somewhere between 1.3 and 5.4 million dollars, 7 percent to the brand, about nine more for advertising, new treadmills every five to nine years, and about 35 cents of every dollar left at the end. Yes or no, and why?

And tell me which business I should break down next."""


ARITH = ("Black Card year: $24.99 x 12 + $49 = about $349. $5.3bn / 2,896 clubs = about $1.8m a club; / 20.8m members / 12 = about $21 a month. "
         "20.8m / 2,896 = about 7,200 a club; 6,500 / 300 = over 20 times. Typical club = middle third, $1,873,231: 7% = about $130,000; "
         "2% + 7% = about $170,000; 35.3% = about $660,000. $310.1m / $1,324.1m = almost a quarter. 2,604 / 86 = about 30. "
         "14.4m to 13.5m = one in sixteen. $363,277 / 20,000 sq ft = about $18. 4,020 / 292 = almost 14. Fees $140,450 + $37,966 + $122,983 = $301,399. "
         "Top vs bottom third: costs 1.49x, profit 3.93x. $360m / 20.8m = over $17. 20.8m x $49 = over $1bn, about 19% of $5.3bn. "
         "8.3% x 3.7m = about 307,000. $800m / 114 = about $7m; $21.6m / 8 = $2.7m. $5.3bn / 20.8m = about $255.")

_ID = r'[a-z]\d\d[a-z]?'
_IDS = r'\s*\(' + _ID + r'(?: to ' + _ID + r')?(?:,\s*' + _ID + r'(?: to ' + _ID + r')?)*\)'


KEYDOCS = [   # documents cited many times: their link is given once, at the top, and each fact names them in brackets
    ('10-K 2025', 'https://www.sec.gov/Archives/edgar/data/1637207/000163720726000011/plnt-20251231.htm'),
    ('10-K 2020', 'https://www.sec.gov/Archives/edgar/data/1637207/000163720721000009/plnt-20201231.htm'),
    ('Q4 2025 call', 'https://www.fool.com/earnings/call-transcripts/2026/02/24/planet-fitness-plnt-q4-2025-earnings-transcript'),
    ('Q4 2025 results', 'https://www.sec.gov/Archives/edgar/data/1637207/000163720726000009/plntq42025pressreleaseex991.htm'),
    ('Q1 2026 results', 'https://www.sec.gov/Archives/edgar/data/1637207/000163720726000028/plntq12026pressreleaseex991.htm'),
    ('Q3 2026 results', 'https://www.sec.gov/Archives/edgar/data/0001637207/000163720726000047/plntq32026pressreleaseex991.htm'),
    ('2026 FDD', 'https://www.franchisechatter.com/2026/09/21/planet-fitness-franchise-review-2026-costs-fees-news-average-revenues-and-or-profits/'),
    ('Fortune 2013', 'https://fortune.com/2013/11/21/the-southwest-airlines-of-the-gym-business/'),
]


def _sources():
    md = open(f'{ROOT}/docs/sources_gym.md').read()
    kd = dict((u, k) for k, u in KEYDOCS)
    out = ['Sources, with links:', '', 'Key documents'] + [f'[{k}] {u}' for k, u in KEYDOCS]
    for l in md.split('\n')[4:]:
        l = l.replace('`', '')
        if l.startswith('## '):
            h = re.sub(r'\s*\([a-z]\)$', '', l[3:])
            if h.startswith('Our own arithmetic'):
                out += ['', 'Our own arithmetic and assumptions, marked on screen', ARITH]
                break                                     # the long form stays in docs/sources_gym.md
            out += ['', h]
        elif l.startswith('- '):
            l = re.sub(_IDS, '', l[2:])                       # drop our line ids
            urls = [u.rstrip('.,;)') for u in re.findall(r'https?://\S+', l)][:2]   # two links a fact at most; all are in docs/sources_gym.md
            urls = [f'[{kd[u]}]' if u in kd else u for u in urls if not u.startswith('https://www.npr.org/')]   # the NPR original timed out; the member-station copy is kept
            m = re.search(r'https?://', l)
            txt = l[:l[:m.start()].rfind(': ')] if m and ': ' in l[:m.start()] else re.sub(r'\s*https?://\S+', '', l)   # the fact, without the last outlet name
            txt = re.sub(r'\s*;\s*(;\s*)*', '; ', txt).strip(' ;,.:')
            if len(txt) > 74:
                txt = txt[:74].rsplit(' ', 1)[0].rstrip(',;:(') + '...'
            out.append(txt + (': ' + ' '.join(urls) if urls else ''))
        elif l.strip():
            out.append(l)
    return '\n'.join(out).strip()


SOURCES_FULL = _sources()

# what each picture shows (from gym/ph/notes.tsv and notes2.tsv); author and licence from gym/ph/meta.json
WHAT = {
    'd01': 'Planet Fitness in a former Bed Bath & Beyond, Melbourne, Florida', 'a03': 'Planet Fitness, Moline, Illinois',
    'e04': 'Planet Fitness, Cross Creek Square, Tallahassee, Florida', 'j05': 'Planet Fitness door, Manteca, California',
    'h02': 'Closed-gyms advert on an empty street, 2020', 'b03': 'A Planet Fitness floor from above, Cincinnati',
    'j06': 'Planet Fitness, Gran Plaza Mazatlán, Mexico', 'c01': 'Planet Fitness sign, Olympia, Washington',
    'a07': 'Planet Fitness sign over a strip mall', 'h06': "Gold's Gym, Ballston, Arlington, Virginia",
    'a01': 'Planet Fitness, Ypsilanti Township, Michigan', 'c04': 'Cardio room, Barksdale Air Force Base',
    'e06': 'Planet Fitness, Dayville, Connecticut', 'c10': 'Pizza in open boxes', 'c12': 'Pizza by the Slice neon sign',
    'c11': 'A plain bagel', 'e03': 'Planet Fitness, Cranston, Rhode Island', 'd03': 'Strip shopping center, Aspen Hill, Maryland',
    'e01': 'Planet Fitness, Hampshire Mall, Hadley, Massachusetts', 'b05': 'Planet Fitness, Waycross Mall, Georgia',
    'e02': 'Planet Fitness, Rhode Island Mall', 'd09': 'A dumbbell rack', 'd06': 'Pin-loaded weight machines',
    'd08': 'Arc trainers with the Planet Fitness logo', 'v03': 'Planet Fitness, Valdosta, Georgia',
    'b06': 'Planet Fitness, Silver Spring, Maryland, 2023', 'g07': 'New York Stock Exchange', 'b02': 'A row of treadmills',
    'g06': 'New York Stock Exchange with flags', 'v05': 'Planet Fitness, Thomasville, Georgia', 'b01': 'Planet Fitness, Dutch Square Mall',
    'd04': 'Strip mall, Millburn, New Jersey', 'f04': 'Lower Manhattan from Brooklyn Bridge Park', 'f01': 'Financial District, New York',
    'g03': 'Cocheco Mill, Dover, New Hampshire', 'g02': 'Downtown Dover, New Hampshire', 'g01': 'Mill buildings, downtown Dover, New Hampshire',
    'g04': 'Strafford Banks Building, Dover, New Hampshire', 'g08': 'New York Stock Exchange with a giant flag',
    'h09': 'Weight machine in an abandoned gym', 'h04': 'Gym closure notice, Geneva, 2020', 'v02': 'Planet Fitness, Griffin, Georgia',
    'h05': "Faded Gold's Gym lettering, Los Angeles", 'h10': '24 Hour Fitness, Portland, Oregon', 'h08': 'Blink Fitness at night, New York, 2018',
    'i06': 'A mailbox at night, Hawaii', 'i05': 'M&T Bank branch, Shelburne, Vermont', 'f02': 'Lower Manhattan at dusk, from Jersey City',
    'j01': 'Anytime Fitness, Knoxville, Tennessee', 'j02': 'LA Fitness, Wheaton, Maryland', 'v04': 'Planet Fitness, Tifton, Georgia',
    'b07': 'Planet Fitness, Downtown Crossing, Boston', 'a08': 'Planet Fitness, Penn Hills, Pennsylvania', 'e07': 'Planet Fitness at night',
    'd05': 'Shopping center sign, Hillandale, Maryland', 'v01': 'Planet Fitness, North Monroe Street, Tallahassee, Florida',
    'd02': 'Mall corridor, Orlando Fashion Square, Florida', 'c02': 'Rows of arc trainers', 'c06': 'A living room with a blue sofa',
    'a06': 'Planet Fitness, Manitowoc, Wisconsin', 'a04': 'Planet Fitness at night, Revere, Massachusetts',
    'k06': 'Planet Fitness, Ontario, Ohio', 'k09': 'Planet Fitness, St. Augustine, Florida', 'k03': 'Cardio room by large windows',
    'k05': 'Retail space for lease sign', 'k02': 'Cable and rowing machines in an empty gym', 'l11': 'Denich Gym after renovation, U.S. Army',
    'k12': 'A smart electricity meter', 'k01': 'Treadmills on red carpet in a gym', 'k13': 'Weight room, Turner Hall, Milwaukee',
    'l01': 'Excavator at a gym extension, Bellingham, Washington', 'l05': 'A tanning bed', 'l13': 'A building shell under construction',
    'l09': 'A rack of dumbbells', 'l10': 'Locker room under renovation, RAF Fairford', 'm12': 'Vacant Montgomery Ward, Huntington Beach, California',
    'm15': 'Shuttered stores, Taylor Square, Perry, Florida', 'm14': 'Empty corridor, Merritt Square Mall, Florida',
    'k08': 'Planet Fitness in a former Kmart, Winston-Salem, North Carolina', 'm04': 'Bed Bath & Beyond sign on a closed store, Boardman, Ohio',
    'm01': 'Former Toys R Us, Canton, Ohio', 'n09': 'A wall calendar', 'n11': "The New Year's Eve ball, One Times Square, 2026",
    'n05': 'Times Square from above at night', 'n12': 'Times Square billboards, January 2024', 'o02': 'Evans Hall, UC Berkeley',
    'o05': 'Old gymnasium, Twelfth Street YMCA, Washington, D.C.', 'o03': 'UC Berkeley hillside with Evans Hall',
    'o01': 'UC Berkeley campus toward Evans Hall', 'o04': 'UC Berkeley and the city from the hills',
    'k07': 'Planet Fitness with a $10 a month banner, Edison, New Jersey', 'p01': 'Old school gymnasium, Redfield, Arkansas',
    'p04': 'CVS pharmacy, St. Petersburg, Florida', 'p03': 'A semaglutide injection pen', 'k14': 'Weight room, Marucci Performance Center, Baton Rouge',
    'p05': 'Duane Reade pharmacy, New York City', 'q03': 'Federal Reserve Bank of New York', 'q02': 'Former post office and courthouse, Wilmington, Delaware',
    'v07': 'New York Stock Exchange sign', 'f05': 'Federal Reserve building, Detroit', 'q04': 'Leonard L. Williams Justice Center, Wilmington, Delaware',
    'f03': 'Boston skyline over the harbor', 'k10': 'Planet Fitness, Lake City, Florida', 'r06': 'Old naval arsenal, Lisbon',
    'j03': 'Crunch Fitness, Tallahassee, Florida', 'j04': 'Inside a Crunch gym', 'r05': 'Life Time Fitness, Alpharetta, Georgia',
    'm10': 'Former Kmart, Euclid, Ohio',
}

TITLE_PHOTO, FINAL_PHOTO = 'e04', 'a04'     # the title and final scenes show these photographs (SLOT in gym.py)


def _credits():
    import subprocess
    py = '/Users/giovanni/nt_work/venv/bin/python'
    lst = subprocess.run([py, 'gym.py', 'list'], cwd=f'{ROOT}/engine', capture_output=True, text=True).stdout.split('\n')
    order = []
    for l in lst:
        p = l.split()
        if len(p) < 3:
            continue
        n = p[2].split(':', 1)[1] if p[2].startswith(('PH:', 'PHC:')) else TITLE_PHOTO if p[2] == 'title' else FINAL_PHOTO if p[2] == 'final' else None
        if n and n not in order:
            order.append(n)
    meta = json.load(open(f'{ROOT}/gym/ph/meta.json'))
    missing = [n for n in order if n not in WHAT or n not in meta]
    assert not missing, ('photo without a credit entry', missing)
    return [(WHAT[n], f"{meta[n]['author']}, {meta[n]['licence']}") for n in order]


CREDITS = _credits()

THUMBS = []
THUMB_NOTE = ''

END_SCREEN = "The last shot (a Planet Fitness at night in Revere, Massachusetts, with the film's title under it) holds for about 9 seconds after the last word. Add the end screen over those seconds, kept clear of the sign and the title."
CARDS = "One card at about 3:45 (\"A royalty. 7 percent of every dollar of dues.\"), pointing to the Subway film: another franchise whose owners pay the brand first."

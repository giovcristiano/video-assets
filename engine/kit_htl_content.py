"""Words for the upload kit of "The Economics of Owning a Hampton Inn" (NomicsTube). Edit here, then run engine/kit5.py."""
import re

KEY = 'hamptoninn'
NAME = 'The Economics of Owning a Hampton Inn'
TAB = 'Hampton Inn film'
MASTER_NAME = 'The-Economics-of-Owning-a-Hampton-Inn_1080p.mp4'
SRT_NAME = 'NomicsTube_HamptonInn_EN.srt'
ROOT = '/home/claude/eco'

TITLES = [
    ('A', "Hilton Owns or Leases Just 46 of Its 9,158 Hotels. Who Owns the Rest?",
     "The surprise most viewers do not know, from Hilton's own annual report. Pairs best with H01 or H03."),
    ('B', "The Economics of Owning a Hampton Inn",
     "The series format, matching the McDonald's, Chick-fil-A and 7-Eleven films. Pairs with any of the three thumbnails."),
    ('C', "Who Really Makes Money From a Hampton Inn?",
     "The film's own question, asked in the first minute. Pairs with H02 or H03, so title and picture do not say the same thing."),
]
SPARES = ["The Hotel Company That Owns Almost No Hotels", "$15 Million to Build a Hotel With Someone Else's Name on It"]

HOOK = """Hilton had 9,158 hotels in its system at the end of 2025, and owned or leased just 46 of them. The Hampton Inn you sleep in belongs to someone else: very often a family you have never heard of, who paid between $15.2 and $26 million to build it, and who pays Hilton a share of every room it sells for 22 years.

This film follows one room dollar: the royalty, the program fee, the loyalty charge, the staff and the bank. It works through a 100-room hotel on paper, then goes back to a 40-room hotel in Cisco, Texas in 1919, the first Hampton Inn in Memphis in 1984, the Blackstone buyout, and April 2020, when American hotels were 21 percent full.

Every figure comes from Hilton's own filings and pages, the franchise disclosure document as summarised by named sources, industry data from CoStar, CBRE, Colliers, HotStats, HVS and STR, or named reporting. Where a number is our own arithmetic or assumption, the film says so on screen."""

CHAPTERS = [   # (first line id or seconds, title)
    (0, 'Who owns a Hampton Inn?'),
    ('b01', 'The price of the door'),
    ('c01', 'A hotel sells one thing: a night'),
    ('d01', 'The fees'),
    ('q01', 'Three people, one building'),
    ('e01', 'The rest of the dollar'),
    ('f01', 'One hotel, worked through'),
    ('g01', 'Cisco, Texas, 1919'),
    ('h01', 'Memphis, 1984'),
    ('i01', 'The guarantee'),
    ('j01', 'Promus, Blackstone and the split'),
    ('k01', 'Hilton now'),
    ('l01', 'Who owns the buildings'),
    ('m01', 'April 2020'),
    ('n01', 'What can go wrong'),
    ('o01', 'To be fair to Hilton'),
    ('p01', 'Where the money is made'),
    ('v01', 'So what does it take?'),
]

SOURCES_PROSE = """Hilton's 2025 annual report (Form 10-K), its 2025 results, annual report letter, history pages and investor presentation (read through a Quartr summary); the 2026 Hampton franchise disclosure document, read through Franchise Direct and Entrepreneur summaries; the Promus Hotel Corporation (1998); CoStar, CBRE Hotels, Colliers, HotStats, HVS and STR; the Asian American Hotel Owners Association; Blackstone; the Texas Historical Commission; and reporting by Time, Bloomberg, CoStar News, The Real Deal, Hotel Business, Lodging Magazine and The Dallas Morning News. The full list with links is in the reply under the pinned comment."""

DISCLAIMER = """DISCLAIMER: NomicsTube is an independent channel. It is not affiliated with, sponsored or endorsed by Hilton, Hampton by Hilton, Blackstone, the Asian American Hotel Owners Association or any other company named. Names and logos belong to their owners. Figures are the latest published when the film was made (November 2026). The 100-room hotel, its $18 million cost, the 60% loan at 7% and the 30% margin are our assumptions, and Hilton's 13% share is our estimate, as the film says. This video is for information and entertainment, not financial advice."""

HASHTAGS = '#hamptoninn #hilton #franchise'

TAGS = ["hampton inn franchise", "owning a hampton inn", "hampton inn franchise cost", "how much do hotel owners make", "hilton business model",
        "hotel franchise fees", "hotel economics", "revpar explained", "hilton honors", "conrad hilton", "mobley hotel", "blackstone hilton",
        "hotel owners", "franchise economics", "franchise disclosure document", "business explained", "economics explained", "nomicstube"]

PINNED = """Would you build a Hampton Inn? Somewhere between $15 and $26 million, a 22-year contract, about 13 cents of every room dollar to Hilton, and the loan in your name. Yes or no, and why?

And tell me which business I should break down next."""


ARITH = ("One night: about $137 (Colliers, $136.62). Hilton's share: 6% + 4% + 4.9% on about 2 of every 3 nights = about 13% of room revenue (our estimate). "
         "The dollar: Hilton 13 cents, staff 35 (CoStar), left before the loan 23 (CBRE, 22.8%), everything else 29. "
         "Our 100-room hotel: 100 x 365 x 66% x $136.62 = $3.29 million; Hilton about $437,000; kept before the loan about $750,000 at 22.8%, $987,000 at 30% (assumed). "
         "Cost $18 million (assumed, inside $15.2 to $26.0 million); a 60% loan of $10.8 million at 7% over 25 years costs about $916,000 a year: "
         "minus $166,000 at the average, plus $71,000 (about 1% on $7.2 million) at 30%. Per night sold (about 24,090 a year): the bank $38, the hotel $31. "
         "A 15% brand premium: $3.29 million / 1.15 = $2.86 million, so the brand adds about $429,000. Left on the loan after 22 years: about $2.47 million.")


SHORT = [(' (1,336,064 rooms)', ''), (', 15,287 rooms', ''), (', 1,351,351 rooms, 143 countries', ''), ('. These are Hilton\'s own claims, read through a summary.', ''),
         ('Bloomberg, "Blackstone Exits Hilton, Earning $14 Billion After 11 Years" (May 2018), quoting', 'Bloomberg (May 2018), quoting'),
         (' (the building in the film\'s photograph)', ''), (' (via Hotel-Online / Hospitality Net)', ''),
         ('Roadside America and Austin Chronicle: the Mobley is now a community centre and chamber of commerce office, with two rooms kept as they were in 1919 and a small museum.',
          'Roadside America and Austin Chronicle: the Mobley today, a community centre and small museum with two rooms kept as in 1919.'),
         ('came to buy a bank, owner raised the price at the last minute; the hotel averaged 300% occupancy because oil workers rented rooms in eight-hour shifts',
          'came to buy a bank, the price was raised at the last minute; 300% occupancy, from rooms rented in eight-hour shifts'),
         ('median $213,000 per room across six product types; ', ''),
         ('; No. 1 lodging franchise on Entrepreneur\'s list 17 years running', ''), ('Hilton Q4 and full-year 2025 results', 'Hilton 2025 results')]


def _sources():
    md = open(f'{ROOT}/docs/sources_hampton.md').read()
    out = ['Sources, with links:']
    for l in md.split('\n')[4:]:
        l = re.sub(r'\s*\[[a-z0-9, to-]+\]', '', l).replace('`', '')
        if l.startswith('## '):
            h = l[3:]
            h = {'Primary (company, regulator, court, the franchise document)': 'Company documents',
                 'Industry data': 'Industry data', 'Reporting and history': 'Reporting and history', 'Secondary or reported': 'Read through a summary'}.get(h, h)
            if h.startswith('The 2026 Hampton franchise disclosure'):
                h = 'The 2026 Hampton franchise disclosure document, read through summaries (not read directly)'
            if h.startswith('Our own arithmetic'):
                out += ['', 'Our own arithmetic and assumptions, marked on screen', ARITH]
                break                                     # the long form stays in docs/sources_hampton.md
            out += ['', h]
        elif l.startswith('- '):
            l = l[2:]
            if l.startswith(('Not used', 'The 2026 Hampton franchise disclosure document was not read directly', 'FranchiseOverview')):
                continue                                  # notes for us, not for the comment
            l = re.sub(r', quoting Jonathan Gray: ".*?" (http)', r', quoting Jonathan Gray on "buy it, fix it, sell it". \1', l)
            for a, b in SHORT:
                l = l.replace(a, b)
            out.append(l)
        elif l.strip():
            out.append(l)
    return '\n'.join(out).strip()


SOURCES_FULL = _sources()

# what each picture shows; listed in order of first appearance (htl.py's scene list); author and licence from docs/photo_credits_hampton.tsv
WHAT = {
    'woodlands': 'Hampton Inn sign at night', 'mtlaurel7': 'Front desk, Hampton Inn, Mount Laurel, New Jersey', 'brooklynroom': 'Room at the Hampton Inn Brooklyn Downtown',
    'miamibreak': 'Breakfast at the Hampton Inn Miami Dadeland', 'mtlaurel2': 'Hampton Inn, Mount Laurel, New Jersey', 'gulfshores': 'Hampton Inn, Gulf Shores',
    'lakecity': 'Hampton Inn, Lake City', 'downey': 'Hampton Inn at dusk', 'hillsboro': 'Hampton Inn, Hillsboro, Oregon', 'blueridge2': 'Hampton Inn, Blue Ridge, Georgia',
    'greatfalls': 'Hampton Inn, Great Falls, Montana', 'clewiston': 'Hampton Inn under construction, Clewiston, Florida', 'ng1': 'Hampton Inn under construction, Northgate',
    'owensboro': 'Hampton Inn and Suites, Owensboro', 'tallahassee': 'Hampton Inn and Suites, Tallahassee, Florida', 'mtlaurel8': 'Lobby, Hampton Inn, Mount Laurel, New Jersey',
    'hillsboro_side': 'Hampton Inn, Hillsboro, Oregon', 'mtlaurel1': 'Front desk, Hampton Inn, Mount Laurel, New Jersey', 'ng4': 'Hampton Inn under construction, Northgate',
    'nola3': 'Hampton Inn, St. Charles Avenue, New Orleans', 'mtlaurel3': 'Hampton Inn, Mount Laurel, New Jersey', 'ng3': 'Hampton Inn under construction, Northgate',
    'macon': 'Hampton Inn, Macon', 'es_orlando': 'Embassy Suites by Hilton, Orlando', 'ng2': 'Hampton Inn under construction, Northgate',
    'columbus': 'Hampton Inn, Columbus, Georgia', 'mobley_loc': 'The old Mobley Hotel, Cisco, Texas', 'mobley_6403': 'The Mobley Hotel, Cisco, Texas',
    'mobley_1of1': 'The Mobley Hotel, Cisco, Texas', 'mtlaurel14': 'Room, Hampton Inn, Mount Laurel, New Jersey', 'dallas_indigo': 'The 1925 Dallas Hilton, today Hotel Indigo Dallas Downtown',
    'mobley_caps': 'The Mobley Hotel, Cisco, Texas', 'mobley_room': 'A room kept in the old Mobley Hotel, Cisco, Texas', 'pennyan': 'Breakfast room, Hampton Inn, Penn Yan, New York',
    'scottsboro': 'Hampton Inn and Suites, Scottsboro, Alabama', 'panoramio': 'Hampton Inn and Suites', 'hilton_hq': "Hilton's headquarters, Virginia",
    'hgi_ridgefield': 'Hilton Garden Inn, Ridgefield Park, New Jersey', 'hb_fence': 'Hotel under construction, Hillsboro, Oregon', 'hgi_cheek': 'Hilton Garden Inn, Cheektowaga, New York',
    'bowlinggreen': 'Hampton Inn, Bowling Green, Ohio', 'moline': 'Hampton Inn and Suites, Moline, Illinois', 'wixom': 'Hampton Inn and Suites, Wixom, Michigan',
    'melbourne': 'Hampton Inn, Melbourne', 'prescott': 'Hampton Inn and Suites, Prescott Valley, Arizona', 'ng5': 'Hampton Inn under construction, Northgate',
    'sanjose': 'Hampton Inn, San Jose', 'motel_alpine': 'Alpine Motel sign, Route 66, Flagstaff, Arizona', 'cambridge': 'Hampton Inn, Cambridge, Massachusetts',
    'glenwood': 'Hampton Inn and Suites, Glenwood South', 'hb_pan': 'Hotels under construction, Hillsboro, Oregon', 'blueridge3': 'Hampton Inn, Blue Ridge, Georgia',
    'miami': 'Hampton Inn Miami Dadeland, Glenvar Heights, Florida', 'ng7': 'Hampton Inn construction site, Northgate', 'tulsa': 'Hampton Inn, Tulsa, Oklahoma',
}


def _credits():
    import subprocess
    lst = subprocess.run(['python3', f'{ROOT}/engine/htl.py', 'list'], capture_output=True, text=True).stdout.split('\n')
    order = []
    for l in lst:
        if 'PH' in l:
            n = l.split(':', 1)[1].split('+')[0].strip()
            if n not in order:
                order.append(n)
        elif 'title' in l and 'blueridge2' not in order:
            order.append('blueridge2')
    for n in ('woodlands',):
        if n not in order:
            order.append(n)
    T = {}
    for l in open(f'{ROOT}/docs/photo_credits_hampton.tsv'):
        n, au, lic = l.rstrip('\n').split('\t')
        T[n] = (au, lic)
    assert set(order) == set(T), (set(order) ^ set(T))
    return [(WHAT[n], f'{T[n][0]}, {T[n][1]}') for n in order]


CREDITS = _credits()

THUMBS = [
    ("H01", "Who owns a Hampton Inn?", "A Hampton Inn at dusk, the question in white and yellow. The whole film in five words."),
    ("H02", "9,158 hotels. Hilton owns or leases 46.", "The squares from the film: 199 squares of 46 hotels, one of them in yellow. The cleanest at small sizes."),
    ("H03", "$15 million to build it. Hilton's name on top.", "A Hampton going up behind scaffolding. Both figures are in the film: the low end of Hilton's own estimate, and the brand on the sign."),
]
THUMB_NOTE = "Start with H01. If you use Studio's \"Test and compare\", run all three: a photograph with a question, a number, and a photograph with a claim. Never pair a thumbnail with the title that says the same thing."

END_SCREEN = "The last shot (a Hampton Inn sign at night, with the film's title under it) holds for about 9 seconds after the last word. Add the end screen over those seconds: the 7-Eleven film as the video, and Subscribe, kept clear of the sign and the title."
CARDS = "One card at about 12:42 (\"Here's Hilton now\"), pointing to the McDonald's film: another company that lets other people run the business and gets paid first. On the 7-Eleven film, add a card or end screen pointing here."

"""Words for the upload kit of "The Economics of Owning a Subway" (NomicsTube). Edit here, then run engine/kit5.py."""
import re

KEY = 'subway'
NAME = 'The Economics of Owning a Subway'
TAB = 'Subway film'
MASTER_NAME = 'The-Economics-of-Owning-a-Subway_1080p.mp4'
SRT_NAME = 'NomicsTube_Subway_EN.srt'
ROOT = '/home/claude/eco'

TITLES = [
    ('A', "Subway Closed 729 Stores Last Year. Its Profit Went Up. Here's How.",
     "The film's opening puzzle: fewer shops, far more profit. Pairs best with S03 or S01."),
    ('B', "The Economics of Owning a Subway",
     "The series format, matching the McDonald's, Chick-fil-A, 7-Eleven and Hampton Inn films. Pairs with any of the three thumbnails."),
    ('C', "Who Really Makes Money From a Subway?",
     "The question the film asks in its first minute. Pairs with S02 or S03, so title and picture do not say the same thing."),
]
SPARES = ["Why Subway Is the Cheapest Big Franchise to Open", "The Owner Keeps About an Inch of the Footlong"]

HOOK = """There are more Subways in America than any other restaurant brand: 18,773 at the end of 2025. The average one takes in about $500,000 a year, and every year there are fewer of them. In 2025 a net 729 closed. And yet the company behind them made about $690 million that year, up from $15 million two years earlier.

This film follows one dollar through an average Subway: the 8% royalty and 4.5% advertising fee drawn from the owner's bank account every week, the food, the staff, the rent, and what is left. Then it goes back to a 17-year-old Fred DeLuca and $1,000 from Peter Buck in 1965, the development agents who built the chain, the $5 footlong, the remodels, the Irish court that ruled Subway's bread is not bread, and the 2024 sale to Roark Capital.

Every figure comes from Subway's franchise disclosure document (as reported by named sources), Subway's own pages, court rulings, industry data from Circana and Technomic, or named reporting. Where a number is our own arithmetic or assumption, the film says so on screen."""

CHAPTERS = [   # (first line id or seconds, title)
    (0, 'Fewer shops, far more profit'),
    ('b01', 'The price of a Subway'),
    ('c01', 'Every week, Subway takes its cut'),
    ('d01', 'One dollar through a Subway'),
    ('q01', 'Who buys the food'),
    ('e01', '1965: Pete’s Super Submarines'),
    ('f01', 'The development agents'),
    ('g01', 'The $5 footlong'),
    ('h01', 'A price that never moves'),
    ('i01', 'A crowded map'),
    ('j01', 'The remodels'),
    ('k01', 'The bread and the inch'),
    ('l01', 'The sale to Roark'),
    ('m01', 'The company’s side'),
    ('n01', 'Abroad: master franchises'),
    ('o01', 'To be fair to Subway'),
    ('v01', 'So what does it take?'),
]

SOURCES_PROSE = """Subway's franchise disclosure documents (2026 and earlier, read through Restaurant Dive, Restaurant Business, VettedBiz and other named summaries), Subway's own franchise and history pages and announcements, the Supreme Court of Ireland (2020), the Independent Purchasing Cooperative, Circana, Technomic and NPD; and reporting by Restaurant Business, Restaurant Dive, Nation's Restaurant News, CNN, NBC News, NPR, CBS News, FOX Business, the Washington Post, The Mercury News, the Wall Street Journal, Bloomberg Businessweek, Quartz, RetailWire and The Independent. The full list with links is in the reply under the pinned comment."""

DISCLAIMER = """DISCLAIMER: NomicsTube is an independent channel. It is not affiliated with, sponsored or endorsed by Subway, Roark Capital, the Independent Purchasing Cooperative, the North American Association of Subway Franchisees or any other company named. Names and logos belong to their owners. Figures are the latest published when the film was made (November 2026). The worked shop (sales of $500,000; food and paper 30%, wages 27%, rent 10%, other costs 10%) is our assumption inside reported ranges, as the film says. Headlines shown on screen are typeset quotations of real headlines, with their outlet and date. This video is for information and entertainment, not financial advice."""

HASHTAGS = '#subway #franchise #business'

TAGS = ["subway franchise", "owning a subway", "subway franchise cost", "how much do subway owners make", "subway business model",
        "subway royalty", "5 dollar footlong", "fred deluca", "roark capital subway", "franchise fees", "franchise economics",
        "franchise disclosure document", "fast food economics", "business explained", "economics explained", "nomicstube"]

PINNED = """Would you open a Subway? Somewhere between $263,000 and $630,000, a 20-year agreement, 12.5 cents of every dollar to Subway every week, and about an inch of the footlong for you. Yes or no, and why?

And tell me which business I should break down next."""


ARITH = ("The worked shop: sales of $500,000 a year (Circana's estimate, rounded). Subway 12.5% = $62,500 (8% royalty + 4.5% advertising). "
         "Food and paper 30%, wages 27%, rent 10%, everything else 10%: our assumptions inside reported ranges. Left before any loan: about 10.5%, about $50,000. "
         "On a 12-inch footlong: Subway 1.5 inches, food 3.6, wages 3.24, rent 1.2, other 1.2, the owner about 1.26. "
         "27,100 shops in 2015 minus 18,773 in 2025 = 8,327, \"more than 8,000 fewer\". $4 million / $500,000 = about 8 times.")

SHORT = [(" (our McDonald's film, engine/script3.py w03 and its sources)", ' (as sourced in our McDonald\u2019s film)'),
         (' (our McDonald\'s film, a08 of script3.py)', ' (as sourced in our McDonald\u2019s film)'),
         ('; on screen without the typo is not allowed, so the screen shows the part after "pay for"', ''),
         ('franchsiee [sic]', 'franchisee')]


def _sources():
    md = open(f'{ROOT}/docs/sources_subway.md').read()
    out = ['Sources, with links:']
    for l in md.split('\n')[4:]:
        l = re.sub(r'\s*\([a-z]\d\d[a-z]?(?:,\s*[a-z]\d\d[a-z]?)*\)', '', l).replace('`', '')   # drop our line ids
        if l.startswith('## '):
            h = l[3:]
            if h.startswith('Our own arithmetic'):
                out += ['', 'Our own arithmetic and assumptions, marked on screen', ARITH]
                break                                     # the long form stays in docs/sources_subway.md
            out += ['', h]
        elif l.startswith('- '):
            # compact form for the comment's 10,000-character limit: the first clause of the fact, then its links
            l = re.sub(r'\s*\([a-z]\d\d[a-z]?(?: to [a-z]\d\d[a-z]?)?(?:,\s*[a-z]\d\d[a-z]?(?: to [a-z]\d\d[a-z]?)?)*\)', '', l[2:])
            for a, b in SHORT:
                l = l.replace(a, b)
            urls = [u.rstrip('.,;)') for u in re.findall(r'https?://\S+', l)][:2]     # two links a fact at most; all are in docs/sources_subway.md
            txt = re.sub(r'\s*https?://\S+', '', l)
            txt = re.sub(r'\s*;\s*(;\s*)*', '; ', txt).strip(' ;,.')
            if len(txt) > 84:
                txt = txt[:84].rsplit(' ', 1)[0].rstrip(',;:(') + '...'
            out.append(txt + (' ' + ' '.join(urls) if urls else ''))
        elif l.strip():
            out.append(l)
    return '\n'.join(out).strip()


SOURCES_FULL = _sources()

# what each picture shows; listed in order of first appearance (sub.py's scene list); author and licence from docs/photo_credits_subway.tsv
WHAT = {
    'u88': 'Subway in a strip mall, Golden Valley, Minnesota', 'u83': 'A closed Subway, downtown Miami, 2022', 'u71': 'Subway and Dunkin’, Huntington',
    'p01': 'A black forest ham footlong', 'u08': 'Subway at night, Elko, Nevada', 'u03': 'Subway in a strip mall, Franklin, North Carolina',
    'x17': 'A Subway being fitted out, Mishicot, Wisconsin', 'u65': 'Subway, Brickell, Miami, 2026', 'p08': 'A footlong tuna sandwich',
    'i12': 'Subway, Plovdiv, Bulgaria', 'i25': 'A Subway kiosk', 'u21': 'Subway in a Masonic temple, Inverness, Florida',
    'u34': 'Subway inside a Walmart, Crawfordville, Florida', 'u27': 'Love’s travel stop, Utica, Illinois', 'u20': 'Gas station with a Subway, Ebro, Florida',
    'u48': 'Subway in the Exchange food court, Fort Hood, Texas', 'u57': 'Subway, Northampton Shopping Center, Tallahassee', 'u16': 'Subway, Miami',
    'u90': 'Food sign on Interstate 55', 'u23': 'Subway, Loehmann’s Plaza, Rockville, Maryland', 'u12': 'Subway, Salida, California',
    'p02': 'A footlong', 'p05': 'A Subway sandwich, opened', 'u30': 'Inside a Subway, Groveton, Virginia', 'u81': 'Subway, Honolulu',
    'u67': 'Food court with a Subway', 'x02': 'Downtown Bridgeport, Connecticut', 'x03': 'State Street, Bridgeport, at night',
    'x05': 'Wallingford, Connecticut', 'u18': 'Subway, Newport, Vermont', 'u75': 'Subway entrance, Foggy Bottom, Washington',
    'u07': 'Subway, Cedar Rapids, Iowa', 'u05': 'Subway, Cross City, Florida', 'u32': 'Subway, Little Havana, Miami',
    'x07': 'Jackson Memorial Hospital, Miami, from the air', 'u62': 'Dollar Tree and Subway, Durham, North Carolina, November 2008',
    'p07': 'A turkey sub', 'u29': 'Subway drive-thru menu, Valdosta, Georgia', 'u45': 'Subway Cafe', 'u85': 'Subway, Pittsfield Township, Michigan',
    'u73': 'Mask signs at a Subway, Bethesda, Maryland, 2021', 'u38': 'Subway, Ripon, California', 'u02': 'Subway sign, Glenville, New York',
    'u13': 'Dollar General and Subway, Sand Hill, Georgia', 'u36': 'A closed Subway, downtown Miami, July 2023', 'u09': 'Subway, Fort Valley, Georgia',
    'u35': 'The new style of Subway decor', 'u59': 'Subway, Brickell, Miami, 2026', 'u56': 'Subway, North Abington, Massachusetts',
    'u50': 'Subway, Springville, Utah', 'p03': 'A footlong Spicy Italian', 'u69': 'A footlong in its wrapper', 'p14': 'A Spicy Italian sub',
    'x08': 'The Four Courts and the River Liffey, Dublin', 'x10': 'The Four Courts, Dublin', 'u22': 'Service plaza, Milford, Connecticut',
    'x13': 'Arby’s sign, Birmingham, Alabama', 'x15': 'Jimmy John’s, Tallahassee, Florida', 'u58': 'Subway and Dunkin’ Donuts, Denton, Maryland',
    'x11': 'The Federal Trade Commission building, Washington', 'u84': 'Subway, Miles City, Montana', 'u64': 'A Subway shopfront',
    'u86': 'Subway, Georgetown Square, Bethesda, Maryland', 'i08': 'Subway, Central Piers, Hong Kong', 'p09': 'Subway food in China',
    'i05': 'Subway, Shenzhen North Station', 'i02': 'Subway in China', 'i10': 'Subway, Bogotá', 'i07': 'Subway, Akita, Japan',
    'i15': 'Subway, Porto, Portugal', 'i18': 'Subway, Elland Road, Leeds', 'u15': 'Drinks station in a new-style Subway',
    'u43': 'Subway slicing sign, Miami', 'u54': 'A meat slicer in a Subway, Miami', 'u47': 'Subway and a Chevron station, Cle Elum, Washington',
    'u24': 'A new Subway at Barksdale Air Force Base', 'u49': 'Subway, Mayo, Florida', 'u63': 'Subway, West Tennessee Street, Tallahassee',
    'u25': 'Subway, Lowndes County, Georgia', 'x01': 'Old buildings, downtown Bridgeport, Connecticut', 'u42': 'A Subway drive-thru at night',
}


def _credits():
    import subprocess
    lst = subprocess.run(['python3', f'{ROOT}/engine/sub.py', 'list'], capture_output=True, text=True).stdout.split('\n')
    order = []
    for l in lst:
        p = l.split()
        if len(p) >= 3 and p[2].startswith(('PH:', 'PHC:')):
            n = p[2].split(':', 1)[1]
            if n not in order:
                order.append(n)
        elif len(p) >= 3 and p[2] == 'title' and 'u08' not in order:
            order.append('u08')
        elif len(p) >= 3 and p[2] == 'final' and 'u42' not in order:
            order.append('u42')
    T = {}
    for l in open(f'{ROOT}/docs/photo_credits_subway.tsv'):
        n, au, lic = l.rstrip('\n').split('\t')
        T[n] = (au, lic)
    assert set(order) == set(T), (set(order) ^ set(T))
    return [(WHAT[n], f'{T[n][0]}, {T[n][1]}') for n in order]


CREDITS = _credits()

THUMBS = [
    ("S01", "Who makes money from a Subway?", "A Subway drive-thru at night, the question in white and yellow. The whole film in six words."),
    ("S02", "The owner keeps about an inch.", "The footlong from the film: Subway's inch and a half in green at one end, the owner's last inch in yellow at the other. The cleanest at small sizes."),
    ("S03", "Fewer shops. Far more profit.", "A closed Subway in Miami, chairs on the tables. The film's own line about 2025: a net 729 closed while profit rose to about $690 million."),
]
THUMB_NOTE = "Start with S01. If you use Studio's \"Test and compare\", run all three: a photograph with a question, a drawing with a claim, and a photograph with a contrast. Never pair a thumbnail with the title that says the same thing."

END_SCREEN = "The last shot (a Subway drive-thru at night, with the film's title under it) holds for about 9 seconds after the last word. Add the end screen over those seconds: the McDonald's film as the video, and Subscribe, kept clear of the sign and the title."
CARDS = "One card at about 1:22 (\"A McDonald's can cost a million and a half or more\"), pointing to the McDonald's film. On the Hampton Inn film, add a card or end screen pointing here."

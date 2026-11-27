"""Words for the upload kit of "The Economics of Owning a Movie Theater" (NomicsTube, key `cin`). Edit here, then run engine/kit5.py."""
import json
import re
import subprocess

KEY = 'movietheater'
NAME = 'The Economics of Owning a Movie Theater'
TAB = 'Movie Theater film'
MASTER_NAME = 'The-Economics-of-Owning-a-Movie-Theater_1080p.mp4'
SRT_NAME = 'NomicsTube_MovieTheater_EN.srt'
ROOT = '/tmp/nteco'

TITLES = [
    ('A', "A Movie Ticket Costs $12. The Theater Keeps About Half.",
     "The film's first two lines, from AMC's own 2025 numbers: the surprise most viewers have never thought about."),
    ('B', "The Economics of Owning a Movie Theater",
     "The series format, matching the McDonald's, Chick-fil-A, 7-Eleven, Hampton Inn and Subway films."),
    ('C', "How Do Movie Theaters Actually Make Money?",
     "The question the film asks at the end of its cold open, in the words people type into search."),
]
SPARES = ["Popcorn Costs 90 Cents to Make. It Sells for $8.", "Half the Audience of 2002. So How Does a Theater Make Money?"]

HOOK = """The ticket costs 12 dollars, and the theater that sold it keeps about half. The other half goes back to Hollywood. Then a tub of popcorn that cost about 90 cents to make sells for 8 dollars. In 2002, Americans bought 1.57 billion movie tickets. Last year, about 780 million.

This film opens the books of a movie theater: the studio's share of every ticket, the counter, one screen's day, the rent and the debt. Then it follows how the theaters got here: the 1948 Supreme Court case and its end in 2020, the year AMC shut every theater, the 17-day window, the ads before the film, MoviePass, the meme stock, recliners and IMAX, the people who work there, and the small towns and drive-ins.

Every figure comes from the companies' own annual reports and results (AMC, Cinemark, IMAX, National CineMedia), court rulings, government data, industry counts, or named reporting. Where a number is our own arithmetic, the film says so on screen."""

CHAPTERS = [   # (first line id or seconds, title)
    (0, 'Half the ticket goes back'),
    ('b01', 'The ticket and the studio'),
    ('c01', 'What the counter earns'),
    ('d01', 'One screen, one day'),
    ('e01', 'When studios owned the screens'),
    ('f01', 'Fewer tickets, higher prices'),
    ('g01', '2020: no audience at all'),
    ('h01', 'Rent, debt and projectors'),
    ('i01', 'Selling more than a seat'),       # chapter j (small theaters, 38 s) runs on under this title: 18 rows at most
    ('k01', 'How a film gets booked'),
    ('l01', 'The ads before the film'),
    ('m01', 'MoviePass and A-List'),
    ('n01', 'AMC, the meme stock'),
    ('o01', 'Streaming on the same day'),
    ('p01', 'Recliners and bigger screens'),
    ('q01', 'The people who work there'),
    ('r01', 'Digital projectors and drive-ins'),
    ('v01', 'So what does it take?'),
]

SOURCES_PROSE = """AMC's and Cinemark's 2025 annual reports and results, AMC's earlier filings (2016, 2020 and 2021, including its June 2021 share prospectus), the annual reports of IMAX, National CineMedia and Carmike Cinemas, the Universal and AMC announcement of 2020, Box Office Mojo, Comscore and Entelligence figures (via Screen Daily), Cinema United and the Cinema Foundation, the U.S. Bureau of Labor Statistics, Digital Cinema Implementation Partners, and a 2005 study in Economic Inquiry; and reporting by Variety, Fortune, CNBC, CBS News, NBC News, the Associated Press, The Wall Street Journal (via Fox Business), Fox Business, Slate, The Hustle, IndieWire, TheWrap, TechCrunch, Slashfilm, Celluloid Junkie, Al Jazeera and CNN. The full list with links is in the pinned comment."""

DISCLAIMER = """DISCLAIMER: NomicsTube is an independent channel. It is not affiliated with, sponsored or endorsed by AMC Entertainment, Cinemark, Regal, Cineworld, Disney, Warner Bros., Universal, Sony, Paramount, Netflix, Alamo Drafthouse, IMAX, Dolby, National CineMedia, MoviePass, Cinema United or any other company named. Names and logos belong to their owners. Figures are the latest published when the film was made (November 2026). Our own arithmetic, marked on screen: the average AMC visit (about $22), what a ticket and a trip to the counter leave the theater, one screen's day and a whole theater's (about $8,700), rent per theater, the 2025 average ticket (about $11.40), AMC's loss per customer, National CineMedia's take per person, AMC's share count, staff per theater and Cinemark's wages per customer. Quotes are word for word from the named source. This video is for information and entertainment, not financial advice."""

HASHTAGS = '#movietheater #amc #business'

TAGS = ["movie theater business", "owning a movie theater", "how do movie theaters make money", "movie theater economics",
        "why is popcorn so expensive", "amc theatres", "cinemark", "box office", "movie ticket prices", "moviepass",
        "amc stock", "paramount decrees", "imax", "drive-in theater", "business explained", "economics explained", "nomicstube"]

PINNED = """Would you own a movie theater? Rent due whether anyone comes or not, about half of every ticket back to the studio, an audience half the size it was in 2002, and about 80 cents of every counter dollar to keep. Yes or no, and why?

And tell me which business I should break down next."""


ARITH = ("AMC 2025: $4,848.9m / 219.4m = about $22 a visit. Ticket $12.09 less 48.1% = about $6.27; counter $7.62 less 19.6% = about $6.13. "
         "One screen: 219.4m / 9,640 / 365 = about 62 tickets a day, about $750; $390 kept plus $380 from the counter; about 11 screens a theater, about $8,700 a day. "
         "Rent $887.3m / 855 = about $1m a theater, $2,800 a day. Loss $632.4m / 219.4m = almost $3 a customer. Other revenue $524.8m = about 11%. "
         "2025 ticket: $8.87bn / 780m = about $11.40. 2020: loss / revenue = more than 3.5. "
         "NCM per person: 68 cents (2019), 61 cents and 30 cents in fees (2025). AMC shares 513.3m / 172.6m = almost 3x. "
         "Staff: 2,931 of 33,311 full-time; 39 a theater. Cinemark wages $411.1m / 193.0m = $2.13 a customer.")


# facts with no direct link in the research: who reported them
NOLINK = {'About three months exclusive': 'reported by Fortune and The Hollywood Reporter',
          '130 of 196 members': 'Cinema United letter, 18 Aug 2026, on cinemaunited.org',
          "Warner's 45 days": 'reported by TheWrap and Screen Daily',
          'Strikes of 148': 'reported by NPR and Axios'}


def _sources():
    md = open(f'{ROOT}/docs/sources_cin.md').read()
    out = ['Sources, with links:']
    sec = {}                                              # within a heading, facts from the same page share one line

    def flush():
        for url, heads in sec.items():
            out.append('; '.join(heads) + (' ' + url if url.startswith('http') else ''))
        sec.clear()

    for l in md.split('\n')[4:]:
        if l.startswith('## '):
            flush()
            h = l[3:]
            if h.startswith('Our own arithmetic'):
                out += ['', 'Our own arithmetic, marked on screen', ARITH]
                break                                     # the long form stays in docs/sources_cin.md
            out += ['', h]
        elif l.startswith('- '):
            l = l[2:]
            if 'background only' in l:
                continue                                  # not narrated
            head, _, rest = l.partition(' — ')
            head = head.replace('QUOTE ', 'Quote: ')
            urls = [u.rstrip('.,;)') for u in re.findall(r'https?://\S+', rest)][:1]   # one link a fact in the comment; all links are in docs/sources_cin.md
            if not urls:
                head += ' (' + next((v for k, v in NOLINK.items() if head.startswith(k)), 'no link') + ')'
            sec.setdefault(urls[0] if urls else f'none{len(sec)}', []).append(head)
    flush()
    return '\n'.join(out).strip()


SOURCES_FULL = _sources()

# what each picture shows (from cin/ph/notes.tsv and notes2.tsv); credits listed in order of first appearance in cin.py's scene list
WHAT = {
    'a01': 'AMC concession counter and menu boards', 'a02': 'AMC multiplex at night, Tampa, Florida', 'a03': 'A lit popcorn machine',
    'a05': 'Empty concession counter, Hiawassee, Georgia', 'a06': 'Empty red recliners in an auditorium', 'a07': 'Self-serve soda fountains at an AMC',
    'b01': 'AMC Empire 25, Times Square, Manhattan, New York', 'b02': 'AMC sign on an old theater front', 'b03': 'AMC Kips Bay 15',
    'b04': 'AMC and IMAX entrance on a city street', 'b06': 'Cinemark multiplex, Dallas', 'b07': 'Cinemark Luxury Loungers sign, Texas',
    'b08': 'Century Theatres sign', 'b09': 'Regal multiplex at dusk, Irvine', 'b10': 'Westgate Cinemas (Regal), Austin, Texas',
    'b11': 'Regal cinema with a tall sign', 'b12': 'Walt Disney Co. studio gate', 'b13': 'Walt Disney Studios entrance sign',
    'b14': 'GRAND theater marquee, Harlem, Montana', 'c03': 'Old popcorn machine, HOT FRESH sign', 'c05': 'Small concession counter, Oxford, England',
    'c06': 'Old-style concession bar, Hamilton, Ontario, Canada', 'c07': 'Cinemark Movies 12 and an empty car park', 'c08': 'Caramel popcorn',
    'c09': 'Concession stand with popcorn warmers', 'c10': 'STRAND theater, Mason City, Iowa', 'c12': 'AMC Dine-In Theatres sign',
    'c14': 'Cinemark with art deco towers, Illinois', 'd01': 'Cinema corridor with auditorium numbers', 'd03': 'Empty auditorium with red seats',
    'd04': 'Red leather recliners with cup holders', 'd07': 'Rows of black cinema seats', 'd08': 'WARREN neon lobby sign and showtime screens',
    'e01': 'US Supreme Court columns', 'e03': 'US Supreme Court at dusk', 'e05': 'Thurgood Marshall courthouse', 'e06': 'Courthouse tower and columns',
    'e07': 'Paris Theatre entrance and marquee', 'e08': 'Paramount Pictures gate, Hollywood, Los Angeles, California', 'e09': 'Paramount studio gate with palm trees',
    'e10': 'Alamo Drafthouse mural, Brooklyn', 'e11': 'Alamo Drafthouse, Austin, Texas', 'e12': 'Alamo Drafthouse, Raleigh',
    'f01': 'Closed cinema lobby, San Francisco', 'f03': 'Lansing Mall Cinema', 'f04': 'Closed cinema behind a locked gate',
    'f05': 'Abandoned theater, Big Spring, Texas', 'f06': 'Abandoned Robinson Grand theater, Clarksburg, West Virginia', 'f08': 'Fenced-off disused cinema',
    'f09': 'Regal lobby and box office, Taunton, Massachusetts', 'f10': 'PARKWAY theater neon sign', 'g01': 'Cinema entrance at night',
    'g03': 'AMC building and empty car park', 'g04': 'Edwards marquee: TEMPORARILY CLOSED', 'g07': 'Universal Studios Hollywood entrance',
    'g08': 'The Hollywood sign', 'g09': 'Regal theater with pink signs at dusk', 'g10': 'Empty AMC Kips Bay lobby',
    'g11': 'Empty cinema lobby, San Francisco', 'h01': 'Old film projector in a booth', 'h03': 'Projection room with a film platter',
    'h04': 'Vintage film projector on display', 'h05': 'Digital cinema projectors in a booth', 'h06': 'Old projector in a derelict room',
    'h08': 'IMAX logo on a blue wall', 'h09': 'Film platter and reels on a projector', 'i01': 'PACCAR IMAX Theatre',
    'i03': 'Tombaugh IMAX dome, Alamogordo, New Mexico', 'i04': 'Recliners in a premium auditorium', 'i05': 'Cineplex lobby with ticket kiosks',
    'i06': 'Regal Cinemas 18 IMAX entrance', 'j02': 'ROSEVILLE THEATRE marquee, Roseville, Michigan', 'j03': 'STRAND theater, Paw Paw, Michigan',
    'j04': 'MURRAY theater, Slayton, Minnesota', 'j05': 'Single-screen theater, Brunswick, Missouri', 'j06': 'HEART theater, Hartford, Michigan',
    'j07': 'MICHIGAN theater marquee, South Haven, Michigan', 'j08': 'RITZ theater, Council Grove, Kansas', 'j09': 'CRIM theater, Kilgore, Texas',
    'j10': 'FOX theater, McCook, Nebraska', 'j11': 'TRACE theater, Port Gibson, Mississippi', 'j12': 'CHEHALIS theater marquee, Chehalis, Washington',
    'v01': 'TEXAS theatre sign, San Angelo, Texas', 'v02': 'FREMONT theater sign, San Luis Obispo, California', 'v04': 'Living room with a large television',
    'v05': 'Street with the Hollywood sign far off', 'v06': 'FOX theater marquee, Spokane, Washington', 'v07': 'GENEVA theater marquee, Geneva, Illinois',
    'k01': 'Warner Bros. water tower, Burbank, California', 'k03': 'Warner Bros. water tower and gate, Burbank, California',
    'k04': 'Warner Bros. water tower by a street, Burbank, California', 'k06': 'Sony Pictures arch, Culver City, California',
    'k07': 'Universal Studios gate 2, Universal City, California', 'k08': 'Disney studio buildings, Burbank, California',
    'k10': 'Gothic Theater marquee, Denver, Colorado', 'k12': 'Ritz Theater side wall, Natchez, Mississippi', 'l01': 'Auditorium with a lit blank screen',
    'l04': 'AMC with IMAX, Universal CityWalk, California', 'l06': 'Fox Theater, Trinidad, Colorado', 'm01': 'AMC entrance, Alexandria, Virginia',
    'm03': 'AMC Dine-In, Progress Ridge, Oregon', 'm04': 'AMC headquarters, Leawood, Kansas', 'n03': 'New York Stock Exchange with a flag, New York City',
    'n04': 'Broad Street by the Stock Exchange, New York City', 'n05': 'New York Stock Exchange lettering, New York City',
    'n06': 'New York Stock Exchange, Wall Street sign, New York City', 'n08': 'Federal Hall and Wall Street, New York City',
    'o01': 'Warner Bros. water tower and offices, Burbank, California', 'o02': 'Warner Bros. water tower over studio buildings, Burbank, California',
    'o04': 'Warner Bros. water tower at dusk, Burbank, California', 'o06': 'SAG-AFTRA building, Los Angeles, California',
    'o13': '1950s living room with a television, Columbus, Ohio', 'p01': 'AMC Dine-In, Disney Springs, Florida', 'p02': 'IMAX at AMC auditorium entrance',
    'p03': 'Dolby Cinema entrance', 'p04': 'Cinema lobby and counter, Lahore, Pakistan', 'p06': 'IMAX lobby, Lahore, Pakistan',
    'p07': 'IMAX theater lobby, Winston-Salem area', 'p09': 'Studio Movie Grill at night, Seminole, Florida', 'p10': 'NEC digital cinema projector',
    'p11': 'IMAX 70 mm projector and reel', 'q01': "Hull's Drive-In concession building", 'q02': 'Drive-in concession building at dusk',
    'q04': 'Drive-in canteen and projection house, Joy-Lan area, Florida', 'r02': 'Digital cinema server panel', 'r03': 'Two 35 mm projectors on display',
    'r06': 'Film reels and cans', 'r07': 'Projector through a booth window, New Orleans, Louisiana', 'r09': 'Derelict Twin Hi-Way drive-in, McKees Rocks, Pennsylvania',
    'r15': 'Drive-in screen at sunset, Barstow, California', 'r22': 'Rubidoux Drive-In, Rubidoux, California', 'r27': 'Trail Drive-In, Amarillo, Texas',
    'r35': 'Clarion Theater, Clarion, Iowa', 'r36': 'Royal Theater, Le Mars, Iowa', 'r37': 'Opera House theater, Brooklyn, Iowa',
}

TITLE_PHOTO, FINAL_PHOTO = 'd03', 'a03'       # cin.py SLOT 'title' and 'final' (cin_b.py): photos behind the title and the last shot


def _author(a):
    a = re.sub(r'^Photo(?:graph)?(?: by|:)\s*', '', a.strip())
    a = re.sub(r'\s*\((?:talk|www\.[^)]*)\)', '', a).strip().rstrip('.')
    return re.sub(r'^Mr\. ', '', a)


def _credits():
    lst = subprocess.run(['/Users/giovanni/nt_work/venv/bin/python', f'{ROOT}/engine/cin.py', 'list'], capture_output=True, text=True,
                         cwd=f'{ROOT}/engine').stdout.split('\n')
    order = []
    for l in lst:
        p = l.split()
        if len(p) < 3:
            continue
        n = p[2].split(':', 1)[1] if p[2].startswith(('PH:', 'PHC:')) else TITLE_PHOTO if p[2] == 'title' else FINAL_PHOTO if p[2] == 'final' else None
        if n and n not in order:
            order.append(n)
    assert len(order) > 100, 'scene list did not load'
    missing = [n for n in order if n not in WHAT]
    assert not missing, ('no WHAT entry', missing)
    meta = json.load(open(f'{ROOT}/cin/ph/meta.json'))
    return [(WHAT[n], f"{_author(meta[n]['author'])}, {meta[n]['licence']}") for n in order]


CREDITS = _credits()

THUMBS = []
THUMB_NOTE = ''

END_SCREEN = "The last shot (a lit popcorn machine in the dark, with the film's title) holds for about 9 seconds after the last word (\"The popcorn pays for the building.\" ends at 23:03; the film ends at 23:12). Add the end screen over those seconds, kept clear of the title."
CARDS = "One card at about 13:17 (\"Then someone tried selling the movies by the month.\"), pointing to the Planet Fitness film: another business built on members who pay by the month."

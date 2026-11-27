"""Words for the upload kit of "The Economics of Owning an NFL Team" (NomicsTube, film 10, key `nfl`). Edit here, then build the kit page."""
import re
import json

KEY = 'nflteam'
NAME = 'The Economics of Owning an NFL Team'
TAB = 'NFL Team film'
MASTER_NAME = 'The-Economics-of-Owning-an-NFL-Team_1080p.mp4'
SRT_NAME = 'NomicsTube_NFLTeam_EN.srt'
ROOT = '/tmp/nteco'

TITLES = [
    ('A', "Why Would Anyone Pay $9.6 Billion for an NFL Team?",
     "The film's opening question, asked right after the Packers' books show football breaking even."),
    ('B', "The Economics of Owning an NFL Team",
     "The series format, matching the McDonald's, Chick-fil-A, 7-Eleven, Hampton Inn and Subway films."),
    ('C', "Every NFL Team Gets the Same $453 Million Check",
     "The film's central fact, from its first chapter: the shared television money, the same for Green Bay as for New York."),
]
SPARES = ["The Green Bay Packers Showed Us Their Books", "How NFL Teams Went From $140 Million to $17 Billion"]

HOOK = """Only one team in the NFL has to show its books. Last season the Green Bay Packers took in $753 million and spent $754 million: on football, they lost money. That same summer the Seattle Seahawks sold for $9.6 billion.

This film follows the money through an NFL team: the $453 million check every team gets from the league's shared television deals, the 1961 law behind it, the 48 percent owed to the players, the local money behind a Cowboys team Forbes values at $17 billion, the stadiums the public helps to build, the tax write-off, and the roughly 539,000 shareholders who own the Packers. Then the labor fights, dead money, the concussion settlement, betting and naming rights, the teams that moved, what economists say the public gets back, and who the league lets buy in.

Every figure comes from the Packers' published annual results, the NFL and the players' union, the collective bargaining agreement, Forbes, ProPublica, the concussion settlement's claims administrator, a survey in the Journal of Economic Surveys, or named reporting. Where a number is our own arithmetic, the film says so on screen."""

CHAPTERS = [   # (first line id or seconds, title); chapter i (the tax, 34 s) is folded into h
    (0, 'One team shows its books'),
    ('b01', 'The check every team gets'),
    ('c01', 'A 1961 law and the TV deals'),
    ('d01', 'The players and the cap'),
    ('e01', 'The money a team keeps'),
    ('f01', 'Who pays for the stadium'),
    ('g01', 'From $140 million to $17 billion'),
    ('h01', 'Who gets in, and the tax'),
    ('j01', 'The team with 539,000 owners'),
    ('k01', 'Strikes, lawsuits and a lockout'),
    ('l01', 'How the cap really works'),
    ('m01', 'The concussion bill'),
    ('n01', 'Sponsors, betting and abroad'),
    ('o01', 'Tickets and names on buildings'),
    ('p01', 'The threat to move'),
    ('q01', 'What the public gets back'),
    ('r01', 'Who is allowed to buy'),
    ('v01', 'So what does it take?'),
]

SOURCES_PROSE = """The Green Bay Packers' annual financial results (fiscal 2026 and earlier, through packers.com, FOX 11, Front Office Sports, Sports Illustrated and theScore), NFL.com and NFL Football Operations, the NFL Players Association and the collective bargaining agreement (through Over The Cap), Forbes's 2026 team valuations, ProPublica, the concussion settlement's claims administrator BrownGreer, the US House of Representatives history blog, the Pro Football Hall of Fame, team sites of the Cowboys, Colts and Patriots, and a survey by the economists Bradbury, Coates and Humphreys in the Journal of Economic Surveys; and reporting by ESPN, ProFootballTalk, NBC News, CBS News, PBS Frontline, CNBC, Fortune, Al Jazeera, the Associated Press, Yahoo Sports, Bleacher Report, The Post-Journal, Casino.org, Reason, Pro Football Rumors, SponsorUnited, Norton Rose Fulbright and Law360. The full list with links is in the pinned comment."""

DISCLAIMER = """DISCLAIMER: NomicsTube is an independent channel. It is not affiliated with, sponsored or endorsed by the National Football League, the NFL Players Association, the Green Bay Packers or any other team, Amazon, CBS, ESPN, Fox, NBC, YouTube, DraftKings, FanDuel, Fanatics, Caesars, SoFi, Forbes or any other company named. Names and logos belong to their owners. Figures are the latest published when the film was made (November 2026). Our own arithmetic, marked on screen: the check per game, the 1962 share, the Cowboys' value as a multiple of the 1989 price, the league's total value, the yearly write-off on a $9.6 billion team, the bonus example, the concussion payouts per team, the Superdome deal per year, the public spending per year and the private equity limits; other ratios (shares, "doubled", "27 times") are simple sums on the published figures. Quotations on screen are typeset from the named source. This video is for information and entertainment, not financial advice."""

HASHTAGS = '#nfl #football #business'

TAGS = ["nfl team owner", "owning an nfl team", "nfl economics", "how nfl teams make money", "nfl tv deal", "nfl revenue sharing",
        "salary cap", "green bay packers finances", "nfl team valuations", "dallas cowboys value", "nfl private equity",
        "stadium subsidies", "sports business", "business explained", "economics explained", "nomicstube"]

PINNED = """Would you buy an NFL team? Several billion dollars, at least 30 percent of it your own, a $453 million check a year, the same as every other owner's, and a payroll that rises as fast as the check does. Yes or no, and why?

And tell me which business I should break down next."""


ARITH = ("$453.2M / 17 = about $27M a game. $4.65M / 14 = about $330,000 a team in 1962; today's check, more than 1,300 times. "
         "$17B / $140M = 121. 32 x $9.5B = about $300B. 90% of $9.6B / 15 years = over $570M a year. $301.2M / $34.6M = almost 9. "
         "Illustrative: a $50M bonus over 5 years = $10M a year; $30M left after 2. $1.55B / 32 = about $48M, about a tenth of one check. "
         "$138M / 20 = $6.9M. $33B / 50 = about $660M a year. 1942 to 2015 = 73 years. $9.6B / $1.4B = almost 7. 7.5% x 10% = 0.75%.")

# one short clause per fact of docs/sources_nfl.md, in its order (the long form, with every link, stays there); '+' = keep two links
CLAUSES = [
    'Packers 2026: $453.2M national revenue; reserve fund', 'Packers 2026: local revenue $299.8M',
    'Packers 2026: total revenue $753M, operating loss $1.1M', 'Packers 2026: expenses $754.1M; $14.5B shared; Ed Policy',
    'Packers 2021: national $309.2M; local revenue down to $61.8M', 'Packers ten years earlier: national revenue $222.6M',
    'Packers: 538,967 shareholders, no dividends, no trading', 'Packers exempt from the ownership rules',
    'Forbes: league revenue over $22B', 'Sports Broadcasting Act, 1961', 'CBS, 1962: $4.65M a year',
    'TV deals with Amazon, CBS, ESPN, Fox and NBC, 2023 to 2033', 'About $110B over 11 years', 'YouTube TV, Sunday Ticket, about $2B a year',
    "The NFL's 10% stake in ESPN, 2026", "Goodell's $25B goal for 2027",
    'Salary cap: $301.2M in 2026, $155.27M in 2016', "+Players' 48% minimum; 90% cash spending", 'Head coach reported at $20M a year',
    'Forbes: Cowboys $677M operating income, Vikings $25M', 'Bills and Titans stadiums: costs and public money',
    'Las Vegas: $750M from a hotel room tax', 'Raiders seat licenses, $549M', 'Relocation fees: $645M and $378M',
    'Jerry Jones bought the Cowboys for $140M, 1989', 'Forbes 2026: Cowboys $17B; average $9.5B, up 34%', 'Broncos sold, 2022, $4.65B',
    'Commanders sold, 2023, $6.05B', 'Seahawks sold, 2026, $9.6B', 'Dolphins: 1% at a $12.5B valuation',
    '30% rule, 25 owners, $700M debt limit', 'Private equity up to 10%; approved funds; Goodell', 'Fund rules: 3% minimum, six years, sovereign funds 7.5%',
    'Panthers $2.275B, 2018; Bills $1.4B, 2014', 'ProPublica: about 90% written off over 15 years',
    '1987 strike, 1992 verdict, 1993 deal, 2008 opt-out', 'Before free agency; first cap $34.6M, 1994', '2011 lockout and the 47% deal',
    '2020 deal: 1,019 to 959; 48%; a 17th game', 'Signing bonuses spread over up to five seasons', 'Dead money: bonuses accelerate on release',
    'Russell Wilson: $242.6M deal, $85M dead money', 'Franchise tag values, 2026', 'Bradford 2010 and Newton 2011 rookie deals', 'Cam Ward, 2025: $48M',
    'Concussion deal approved, 2015; awards', 'Claims administrator: $1.55B paid, $1.62B owed', "Law360 headline: 4% to lawyers' fees",
    'Team sponsorship $2.7B, up 8%', 'First sportsbook deals, 2021, just under $1B', 'New betting partners, 2026', "The league's $320M in Fanatics, at $27B",
    '32 Equity, $256M invested', 'Games abroad, 2005 to 2026', 'Global Markets Program, all 32 teams',
    'Average ticket $136.38, up 12.2%', 'SoFi naming deal, 20 years; stadium near $5B', 'Caesars Superdome, $138M over 20 years',
    'Jaguars practice facility, $120M', 'Broncos headquarters, $175M, privately paid', "Colts' move, March 1984; Maryland's plan",
    "Browns' move announced 1995; new team 1999", 'Rams: $790M settlement with St. Louis', 'Bradbury, Coates and Humphreys survey, 2023',
    '$33B public money, 1970 to 2020; 73% median share', 'League office gives up its tax exemption, 2015; Goodell',
]

_IDS = r'\s*\((?:[a-z]\d\d[a-z]?(?: to [a-z]\d\d[a-z]?)?)(?:,\s*[a-z]\d\d[a-z]?(?: to [a-z]\d\d[a-z]?)?)*\)'


def _sources():
    md = open(f'{ROOT}/docs/sources_nfl.md').read()
    out = ['Sources, with links:']
    k = 0
    for l in md.split('\n')[4:]:
        l = re.sub(_IDS, '', l).replace('`', '')        # drop our line ids
        if l.startswith('## '):
            h = l[3:]
            if h.startswith('Our own arithmetic'):
                out += ['', 'Our own arithmetic and assumptions, marked on screen', ARITH]
                break
            out += ['', h]
        elif l.startswith('- '):
            urls = [u.rstrip('.,;)') for u in re.findall(r'https?://\S+', l)]
            if not urls:
                continue                                  # snippet-only fact: no link to give
            c = CLAUSES[k]
            k += 1
            two = c.startswith('+')
            out.append(c.lstrip('+') + ' ' + ' '.join(urls[:2 if two else 1]))
    assert k == len(CLAUSES), (k, len(CLAUSES))
    return '\n'.join(out).strip()


SOURCES_FULL = _sources()

# what each picture shows (from nfl/ph/notes.tsv and notes2.tsv); listed in order of first appearance (nfl.py's scene list)
WHAT = {
    'a01': 'Lambeau Field, Green Bay', 'a03': 'Lumen Field at dusk, Seattle', 'a04': 'Fans outside Lumen Field, Seattle',
    'a05': 'A full Lambeau Field', 'b07': 'Lambeau Field Atrium at night', 'h07': 'MetLife Stadium from the air',
    'c11': 'Broadcast trucks, Raymond James Stadium, Tampa', 'b02': 'The Fox River, Green Bay, at dusk', 'b06': 'Rockefeller Center, New York',
    'd04': 'A game at MetLife Stadium', 'b08': 'Raymond James Stadium and Tampa from the air', 'd12': 'Arrowhead Stadium from the air',
    'd03': 'Soldier Field and Chicago from the air', 'c01': 'The US Capitol', 'c13': 'A 1950s living room with a television, Ohio History Center',
    'c12': 'NBC News control room', 'c04': 'CBS Broadcast Center, New York', 'c07': 'Fox Studios entrance',
    'c05': 'Rockefeller Center from below', 'c06': 'ESPN headquarters, Bristol, from the air', 'd07': "Levi's Stadium before Super Bowl 50",
    'd05': 'Fireworks at Arrowhead Stadium', 'd02': 'Lincoln Financial Field, Philadelphia, from the air', 'd09': 'MetLife Stadium with Super Bowl XLVIII lettering',
    'g06': 'FedExField from the air', 'v08': 'Inside SoFi Stadium', 'd01': 'Lambeau Field across a field',
    'd11': 'Lambeau Field with flowers, Green Bay', 'f11': 'SoFi Stadium concourse', 'e03': 'Inside AT&T Stadium',
    'e01': 'AT&T Stadium, Arlington', 'e05': 'U.S. Bank Stadium and Minneapolis from above', 'e04': 'AT&T Stadium video board',
    'b04': 'A full parking lot, Green Bay', 'f02': 'The new Bills stadium being built, Orchard Park', 'f04': 'The new Nissan Stadium being built, Nashville',
    'f06': 'Allegiant Stadium being built', 'f05': 'Nissan Stadium, Nashville, from the air', 'g05': 'An empty FedExField',
    'f08': 'Allegiant Stadium steel frame going up', 'f14': 'An empty Highmark Stadium', 'f12': 'The Las Vegas Strip at night',
    'd10': 'Fireworks over Lambeau Field', 'g12': 'Cowboys Stadium, Arlington', 'g07': 'Lumen Field, Seattle',
    'g10': 'A game at Hard Rock Stadium, Miami', 'g03': 'Empower Field at Mile High, Denver', 'g02': 'Empower Field at Mile High, Denver',
    'h08': 'Las Vegas Strip casinos at night, from the air', 'h02': 'Wall Street sign', 'h03': 'Flag on the New York Stock Exchange',
    'i02': 'Internal Revenue Service building, Washington', 'h05': 'MetLife Stadium name sign', 'i04': 'The US Capitol dome',
    'v03': 'Lambeau Field brick exterior, Green Bay', 'b01': 'Lambeau Field and Titletown, Green Bay', 'j10': 'Lambeau Field at dusk, Green Bay',
    'i05': 'New York Stock Exchange lettering', 'j12': 'Lambeau Field clock tower', 'j02': 'Packers Pro Shop corner, Green Bay',
    'k10': 'Veterans Stadium, Philadelphia', 'k06': 'The Kingdome, Seattle, about 1985', 'k03': 'Federal courthouse, Minneapolis',
    'k09': 'Giants Stadium, East Rutherford, from the air', 'k08': 'Stadium seats from above, Olympiastadion, Munich', 'j06': 'Lambeau Field Atrium entrance',
    'o01': 'SoFi Stadium bowl, Los Angeles', 'k02': 'The Metrodome at dusk, Minneapolis', 'e08': 'U.S. Bank Stadium glass wall, Minneapolis',
    'l05': 'Sports Authority Field at Mile High entrance, Denver', 'l01': 'Football helmets on a locker shelf', 'b05': 'Downtown Green Bay at night',
    'k01': 'The Metrodome, Minneapolis', 'j07': 'Lambeau Field tower with G logos', 'm01': 'Fountain at the federal courthouse, Philadelphia',
    'm02': 'A federal courtroom, Philadelphia', 'm04': 'Sculpture in the federal courthouse lobby, Philadelphia', 'm03': 'Federal courthouse lobby, Philadelphia',
    'a06': 'Lambeau Field Atrium entrance', 'c14': 'A flat-screen television', 'j01': 'Inside the Lambeau Field Atrium',
    'n14': 'Sportsbook, MGM Grand, Las Vegas', 'n12': 'NFL jerseys on racks', 'r06': 'Park Avenue towers, New York',
    'r07': 'Park Avenue towers, New York', 'n06': 'Estadio Azteca, Mexico City, from the air', 'n02': 'Tottenham Hotspur Stadium, London, from the air',
    'n05': 'Allianz Arena at night, Munich', 'r02': 'Bank of America Stadium, Charlotte', 'o03': 'A full SoFi Stadium, Los Angeles',
    'o04': 'Caesars Superdome, New Orleans', 'o06': 'Superdome lettering, New Orleans', 'l03': 'An indoor practice facility, University of Nebraska',
    'l06': 'Jaguars gate, EverBank Field, Jacksonville', 'f09': 'SoFi Stadium site from a plane, Los Angeles', 'g11': 'Hard Rock Stadium entrance at night',
    'p02': 'Memorial Stadium, Baltimore, after it closed', 'p13': 'A game at Memorial Stadium, Baltimore', 'p05': 'Cleveland Stadium, full, from the air',
    'p08': 'Edward Jones Dome, St. Louis', 'f10': 'Stadium construction, Hollywood Park, Los Angeles', 'p11': 'Downtown St. Louis and the Old Courthouse',
    'o02': 'SoFi Stadium 50-yard line, Los Angeles', 'p10': 'The Gateway Arch, St. Louis', 'q03': 'Buffalo City Hall',
    'q07': 'Old and new Giants Stadiums, East Rutherford', 'q06': 'Heinz Field, Pittsburgh, from the air', 'p14': 'Texas Stadium, Irving, from the air',
    'c02': 'The US Capitol at dusk', 'q02': 'Internal Revenue Service building, Washington', 'f03': 'The new Highmark Stadium at dusk',
    'r04': 'Lower Manhattan across the East River', 'r01': 'Bank of America Stadium, Charlotte', 'g08': 'CenturyLink Field roof, Seattle',
    'h01': 'The New York Stock Exchange', 'i03': 'New York Stock Exchange trading floor', 'r05': 'Lower Manhattan from a ferry',
    'e06': 'U.S. Bank Stadium, Minneapolis', 'v02': 'SoFi Stadium roof across a lake', 'v05': 'Highmark Stadium bowl',
    'v04': 'Lambeau Field gate', 'j05': 'Lambeau Field and Titletown on a snowy night', 'a02': 'Lambeau Field at night',
}

# meta.json author fields that need a short, correct form
AUTHOR_FIX = {
    'n06': 'ProtoplasmaKid',                                    # meta has 'Own work' in author and the name in credit
    'a05': 'Lordmontu (English Wikipedia)',
    'k01': 'Micahmn (English Wikipedia)',
    'h08': 'EconomicOldenburger',
    'p02': 'Historic American Buildings Survey',
    'k09': 'dsearls (Flickr)',
}


def _author(n, m):
    if n in AUTHOR_FIX:
        return AUTHOR_FIX[n]
    return re.sub(r' from [A-Z].*$', '', m['author']).strip()      # Flickr's "Name from Town, Country" -> "Name"


def _credits():
    import subprocess
    py = '/Users/giovanni/nt_work/venv/bin/python'
    run = lambda a: subprocess.run([py, f'{ROOT}/engine/nfl.py', a], capture_output=True, text=True, cwd=f'{ROOT}/engine').stdout
    order = []
    for l in run('list').split('\n'):
        p = l.split()
        if len(p) < 3:
            continue
        n = None
        if p[2].startswith(('PH:', 'PHC:')):
            n = p[2].split(':', 1)[1]
        elif p[2] == 'title':
            n = 'h07'                                     # nfl.py PM['title']
        elif p[2] == 'final':
            n = 'a02'                                     # nfl.py PM['final']
        if n and n not in order:
            order.append(n)
    used = run('photos').strip().split('\n')[-1].split()[1:]   # every photo nfl.py registers
    assert set(order) == set(used), set(order) ^ set(used)
    M = json.load(open(f'{ROOT}/nfl/ph/meta.json'))
    missing = [n for n in order if n not in WHAT or n not in M]
    assert not missing, missing
    return [(WHAT[n], f'{_author(n, M[n])}, {M[n]["licence"]}') for n in order]


CREDITS = _credits()

THUMBS = []
THUMB_NOTE = ''

END_SCREEN = "The last shot (Lambeau Field at night, with the film's title) holds for about 9.5 seconds after the last word (21:29.7 to 21:39.2). Add the end screen over those seconds: the Casino film or the Airline film as the video, and Subscribe, kept clear of the title."
CARDS = "One card at about 14:07 (\"There's betting. In 2021, the league signed its first sportsbook partners. Caesars, DraftKings and FanDuel.\"), pointing to the Casino film."

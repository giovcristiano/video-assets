"""Words for the upload kit of "The Economics of Owning a 7-Eleven" (NomicsTube). Edit here, then run engine/kit5.py."""
import re

KEY = 'seveneleven'
NAME = 'The Economics of Owning a 7-Eleven'
TAB = '7-Eleven film'
MASTER_NAME = 'The-Economics-of-Owning-a-7-Eleven_1080p.mp4'
SRT_NAME = 'NomicsTube_SevenEleven_EN.srt'
ROOT = '/home/claude/eco'

TITLES = [
    ('A', "Why a 7-Eleven Owner Doesn't Own the Store",
     "The surprise most viewers do not know. Pairs best with S02 or S03, so title and picture do not say the same thing."),
    ('B', "The Economics of Owning a 7-Eleven",
     "The series format, matching the McDonald's and Chick-fil-A films. Pairs with any of the three thumbnails."),
    ('C', "7-Eleven Takes Half Your Gross Profit Before You Pay a Wage",
     "States the deal up front. The film says about half, and explains the sliding scale. Pairs with S01 or S03."),
]
SPARES = ["The Shop That Can Never Close: Inside the 7-Eleven Deal", "$0 to Get In, 8,760 Hours a Year: The 7-Eleven Contract"]

HOOK = """A 7-Eleven never closes: 24 hours a day, 8,760 hours a year. The average American store sells about $2.09 million a year inside, before fuel. And the person behind the counter doesn't own the building, the land, or even the coffee machine.

They own the stock on the shelves and a 15-year contract. 7-Eleven pays the rent and the power, and takes about half of the gross profit before a single wage is paid. This film follows the money through a real store's numbers, the contract, a Dallas ice dock in 1927, the Japanese company that bought its own teacher, and the fights over hours in Japan, Australia and America.

Every figure comes from 7-Eleven's own pages, its parent's results, the franchise disclosure document as summarised by named sources, court and regulator records, or named reporting. Where a number is our own arithmetic or assumption, the film says so on screen."""

CHAPTERS = [   # (first line id or seconds, title)
    (0, 'A shop that never closes'),
    ('b01', 'The price of the door'),
    ('c01', 'The split: gross profit, not sales'),
    ('c10', 'One store, worked through'),
    ('d01', 'What your share has to pay for'),
    ('p01', 'Nobody runs the middle store'),
    ('e01', 'The contract'),
    ('f01', 'An ice dock in Dallas, 1927'),
    ('g01', 'The student buys the school'),
    ('h01', 'The machine today'),
    ('q01', 'What actually sells inside'),
    ('i01', 'Japan and the 24 hours'),
    ('j01', 'Australia'),
    ('k01', 'America, 2018'),
    ('l01', 'What can go wrong'),
    ('r01', 'The other side of the table'),
    ('m01', 'Three deals, side by side'),
    ('v01', 'So what do you own?'),
]

SOURCES_PROSE = """7-Eleven's franchise pages; Seven & i Holdings' results for the year to February 2026 and its corporate outline; the 2026 franchise disclosure document, read through Franchise Evidence's page-cited summary and Franchise Direct; SEC filings of The Southland Corporation; the US District Court for New Jersey; Virginia's Department of Labor and Industry; Australia's Fair Work Ombudsman; NACS; and reporting by The New York Times, The Japan Times, China Daily, C-Store Dive, Franchise Times, Reuters, the ABC and The Guardian. The full list with links is in the reply under the pinned comment."""

DISCLAIMER = """DISCLAIMER: NomicsTube is an independent channel. It is not affiliated with, sponsored or endorsed by 7-Eleven, Seven & i Holdings, McDonald's, Chick-fil-A or any other company named. Names and logos belong to their owners. Figures are the latest published when the film was made (November 2026); the 52% and 50% charge rates in the worked examples are our assumptions, as the film says. This video is for information and entertainment, not financial advice."""

HASHTAGS = '#7eleven #franchise #economics'

TAGS = ["7-eleven franchise", "owning a 7-eleven", "7-eleven franchise cost", "how much do 7-eleven owners make", "7-eleven business model",
        "7-eleven gross profit split", "7-eleven japan", "seven and i holdings", "7-eleven 24 hours", "convenience store business",
        "franchise economics", "franchise disclosure document", "7-eleven vs mcdonalds", "business explained", "economics explained", "nomicstube"]

PINNED = """Would you take the 7-Eleven deal? Little or nothing down, no rent and no power bill, about half the gross profit gone before wages, and a shop that can't close. Yes or no, and why?

And tell me which business I should break down next."""


def _sources():
    md = open(f'{ROOT}/docs/sources_7eleven.md').read()
    md = md.split('## Secondary or inferred')[0]
    out = ['Sources (full list with links):']
    for l in md.split('\n')[4:]:
        l = re.sub(r'\s*\[[a-z0-9, to]+\]', '', l).replace('`', '').replace('OUR ASSUMPTION', 'our assumption')
        if l.startswith('## '):
            h = l[3:]
            h = {'Primary': "Company, court and government documents", 'Reporting': 'Reporting'}.get(h, h)
            if h.startswith('2026 franchise disclosure'):
                h = 'The 2026 franchise disclosure document, read through summaries (not read directly)'
            if h.startswith('Our own arithmetic'):
                h = 'Our own arithmetic and assumptions, marked on screen'
            out += ['', h]
        elif l.startswith('- '):
            out.append(l[2:])
        elif l.strip():
            out.append(l.replace('The Wisconsin registry copy (file 641227) needed an approval nobody was there to give. ', ''))
    return '\n'.join(out).strip()


SOURCES_FULL = _sources()

# what each picture shows, in order of appearance; author and licence are read from the Commons listings kept in docs/
SHOWS = [
    ('va_snow', '7-Eleven in the snow at night, Virginia'), ('ny_inside', 'Inside a 7-Eleven, Buffalo, New York'), ('va_coolers', 'Coolers in a 7-Eleven, Virginia'),
    ('ma_webster', '7-Eleven, Webster, Massachusetts'), ('md_gas', '7-Eleven fuel canopy, Beltsville, Maryland'), ('va_fairfax', '7-Eleven, Fairfax Drive, Virginia'), ('ca_santacruz', '7-Eleven, Santa Cruz, California'),
    ('ca_manteca', '7-Eleven, Manteca, California'), ('va_hollin', '7-Eleven, Hollin Hall, Virginia'), ('md_fairland', '7-Eleven, Fairland, Maryland'),
    ('arch_hq', "McDonald's sign"), ('va_beulah', '7-Eleven, Beulah Street, Virginia'), ('md_balt', '7-Eleven, Baltimore, Maryland'),
    ('ca_sangabriel', '7-Eleven, South San Gabriel, California'), ('ut_jordan', '7-Eleven, South Jordan, Utah'), ('ca_modesto', '7-Eleven, Modesto, California'),
    ('md_city', '7-Eleven, Maryland City, Maryland'), ('calgary', 'Closed 7-Eleven, Calgary, Alberta'), ('pa_middletown', '7-Eleven, Middletown, Pennsylvania'),
    ('pa_phil', '7-Eleven, Roxborough, Philadelphia'), ('dal_dusk', 'Dallas skyline at dusk'), ('ice_bryan', 'Ice house, Bryan, Texas'),
    ('postcard', 'Postcard of Oak Cliff, Dallas'), ('slurpee_machine', 'Slurpee machine, Taipei'), ('slurpees', 'Slurpee cups'),
    ('jp_toyosu', '7-Eleven, Toyosu, Tokyo'), ('jp_riceballs', 'Rice balls in a 7-Eleven, Japan'), ('dal_reunion', 'Reunion Tower and the Dallas skyline'),
    ('iy_musashi', 'Ito-Yokado, Musashi-Sakai, Tokyo'), ('jp_niigata', '7-Eleven, Niigata station'), ('jp_c', '7-Eleven, Japan'), ('jp_bike', '7-Eleven delivery bicycle, Tokyo'),
    ('sw_night', 'Speedway at night'), ('exxon', 'Exxon and 7-Eleven'), ('va_penny', 'Take-a-penny tray, Virginia'), ('jp_gifu', '7-Eleven, Gifu, Japan'),
    ('fl_hotfood', 'Hot food case, Miami, Florida'), ('fl_brickell', '7-Eleven, Brickell, Miami'), ('jp_bento', 'Nori bento from 7-Eleven, Japan'),
    ('md_beltsville', '7-Eleven, Beltsville, Maryland'), ('jp_onigiri', 'Rice balls on a shelf, Japan'), ('jp_otsu', '7-Eleven, Otsu, Japan'),
    ('jp_a', '7-Eleven parking sign, Japan'), ('jp_sa', '7-Eleven at a motorway rest area, Japan'), ('au_anzac', '7-Eleven, Anzac station, Melbourne'),
    ('au_gosford', '7-Eleven, Gosford, New South Wales'), ('ny_hylan1', '7-Eleven, Staten Island, New York'), ('ny_30th', '7-Eleven, Astoria, New York'),
    ('pa_pitt', '7-Eleven, Pittsburgh, Pennsylvania'), ('ck_knox', 'Circle K, Knoxville, Tennessee'), ('ut_park', '7-Eleven, Park City, Utah'),
    ('md_georgia', '7-Eleven, Georgia Avenue, Maryland'), ('or_eugene', '7-Eleven, Eugene, Oregon'), ('ny_elmwood', '7-Eleven at night, Buffalo, New York'),
    ('fl_diamond', '7-Eleven canopy, Florida'), ('fl_merritt', '7-Eleven, Merritt Island, Florida'), ('ca_martinez', '7-Eleven at night, Martinez, California'),
    ('front', '7-Eleven store front at night'),
]
FIX = {'va_hollin': 'Ser Amantio di Nicolao', 'ny_elmwood': 'Andre Carrotflower', 'ck_knox': 'Harrison Keely', 'md_balt': None, 'postcard': 'unknown photographer'}


def _credits():
    T = dict(l.rstrip('\n').split('\t') for l in open(f'{ROOT}/docs/photo_titles_7eleven.tsv'))
    L = []
    for f in ('7eleven_commons_sev1.txt', '7eleven_commons_sev2.txt', '7eleven_commons_sev3.txt'):
        L += open(f'{ROOT}/docs/{f}').read().split('\n')
    out = []
    for n, what in SHOWS:
        if n == 'arch_hq':
            out.append((what, 'from our McDonald\'s film (credit in that film\'s list)'))
            continue
        l = next(x for x in L if T[n][:40] in x).split(' | ')
        lic, au = l[2].strip(), (l[3].strip() if len(l) > 3 else '')
        au = re.sub(r'\s+from\s.*$', '', au)
        au = re.sub(r'\s+at English Wikip.*$', '', au)
        if n in FIX:
            au = FIX[n]
        out.append((what, f'{au}, {lic}' if au else lic))
    return out


CREDITS = _credits()

THUMBS = [
    ("S01", "It never closes. You never own it.", "A store alone at night. The whole film in seven words."),
    ("S02", "Head office takes half.", "The canopy under a heavy sky. It is about half of the gross profit, on a sliding scale, as the film explains."),
    ("S03", "8,760 hours a year. No days off.", "The hours grid from the film in the channel's yellow. The cleanest at small sizes."),
]
THUMB_NOTE = "Start with S01. If you use Studio's \"Test and compare\", run all three: a photograph with a sentence, a photograph with a claim, and a number. Never pair a thumbnail with the title that says the same thing."

END_SCREEN = "The last shot (a store at night, with the film's title under it) holds for about 9 seconds after the last word. Add the end screen over those seconds: the Chick-fil-A film as the video, and Subscribe, kept clear of the store sign and the title."
CARDS = "Two cards at about 18:45 (\"So put the 3 deals side by side\"): one to the McDonald's film, one to the Chick-fil-A film. On each of those films, add a card pointing here near their own closing comparison."

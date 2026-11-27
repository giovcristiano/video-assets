"""Words for the upload kit of "The Economics of Owning a Costco" (NomicsTube). Edit here, then run engine/kit5.py."""
import json

KEY = 'costco'
NAME = 'The Economics of Owning a Costco'
TAB = 'Costco film'
MASTER_NAME = 'The-Economics-of-Owning-a-Costco_1080p.mp4'
SRT_NAME = 'NomicsTube_Costco_EN.srt'
ROOT = '/tmp/nteco'

TITLES = [
    ('A', "Costco Makes Almost Nothing on Its Goods. Here's Where It Makes Money",
     "The film's opening puzzle: an 11-cent margin, less than 2 cents of profit on the goods, and the card that makes up the rest."),
    ('B', "The Economics of Owning a Costco",
     "The series format, matching the McDonald's, Subway, Planet Fitness and other films."),
    ('C', "Why Costco's Hot Dog Has Cost $1.50 Since 1985",
     "The cold open and the hot dog chapter: 245 million a year, unchanged for 41 years, and why nobody is allowed to touch it."),
]
SPARES = ["84 Million People Pay Costco Just to Walk In", "Costco Doesn't Make Its Money Selling You Things"]

HOOK = """Last year Costco sold 297 billion dollars of goods and made less than 2 cents on the dollar from them. Its 84 million paying members paid 5.9 billion dollars in fees just to be allowed in: half of its operating profit.

This film opens the books: the 11-cent margin, fewer than 4,000 items, suppliers paid after the pallet is empty, the $1.50 hot dog and the $4.99 chicken, Kirkland Signature, the wages, and Sol Price's warehouse in 1976 and the first Costco in Seattle in 1983. Then it works through one warehouse, the treasure hunt from gold bars to cars, the Coca-Cola standoff and the tariff refunds, the executive card, five-dollar fee rises, Shanghai's opening day, the people at the top, and Sam's Club and BJ's.

Every figure comes from Costco's own annual report and filings, the filings of Walmart, Target, Kroger and BJ's, industry data, or named reporting. Where a number is our own arithmetic, the film says so."""

CHAPTERS = [   # (first line id or seconds, title)
    (0, 'A $1.50 hot dog since 1985'),
    ('b01', 'An 11-cent margin'),
    ('c01', 'The membership card'),
    ('d01', 'Fewer than 4,000 items'),
    ('e01', 'Hot dogs, chicken and gas'),
    ('f01', 'Kirkland Signature'),
    ('g01', 'The wages'),
    ('h01', 'The buildings and Price Club'),
    ('i01', 'Adding it all up'),
    ('j01', 'One warehouse'),
    ('k01', 'The treasure hunt'),
    ('l01', 'Suppliers and tariffs'),
    ('m01', 'The executive card, worked through'),
    ('n01', 'Five dollars at a time'),
    ('o01', 'Costco abroad'),
    ('p01', 'Who runs Costco'),
    ('q01', 'The rivals and the risks'),
    ('v01', 'So what does it take?'),
]

SOURCES_PROSE = """Costco's Form 10-K for the year to August 2026, its results release, annual meeting slides, proxy statement, 8-K filings and its own history page; the filings of Walmart, Target, Kroger and BJ's Wholesale; a Texas building filing; FMI, Numerator and the National Hot Dog and Sausage Council; and reporting by Fortune, CBS News, CNBC, NBC News, ABC News, UPI, the New York Times, Supermarket News, The Motley Fool, Moneywise, WATTPoultry, Mashed, Money Digest, Tasting Table, Chowhound and The Takeout. The full list with links is in the pinned comment."""

DISCLAIMER = """DISCLAIMER: NomicsTube is an independent channel. It is not affiliated with, sponsored or endorsed by Costco Wholesale, Kirkland Signature, Walmart, Sam's Club, BJ's Wholesale Club, Kroger, Target, Coca-Cola, the Teamsters, Wells Fargo, Numerator or any other company named. Names and logos belong to their owners. Figures are the latest published when the film was made (November 2026). Our own arithmetic, as the film says: the profit on goods (about $5.8 billion), the fee shares of profit, the hot dog takings, Kirkland's share, the staff per warehouse, the executive card break-even, the $5 fee rise, the foreign warehouse count and margins, the sales per Sam's Club and BJ's club, and the price-to-earnings multiple. The 14% and 15% markup caps are long-reported practice, not a Costco disclosure. This video is for information and entertainment, not financial advice."""

HASHTAGS = '#costco #retail #business'

TAGS = ["costco", "costco business model", "how costco makes money", "costco membership", "costco executive membership",
        "costco hot dog", "costco rotisserie chicken", "kirkland signature", "jim sinegal", "price club", "sams club vs costco",
        "warehouse club", "retail economics", "business explained", "economics explained", "nomicstube"]

PINNED = """Is a Costco card worth it to you? 65 dollars a year to shop at a store that makes almost nothing on the goods, or 130 for the executive card, which only pays back its extra cost if you spend 3,250 dollars a year. Yes or no, and why?

And tell me which business I should break down next."""

K = 'https://www.sec.gov/Archives/edgar/data/909832/000090983226000093/cost-20260830.htm'
AGM = 'https://s201.q4cdn.com/287523651/files/doc_events/2026/Jan/15/2026-Annual-Shareholders-Meeting-IR-Site.pdf'

ARITH = ("Profit on goods: $297.2B sales - $264.3B goods - $27.2B running costs = about $5.8B, 1.94%. "
         "Fees $5.9B: 1.95% of revenue, 50.6% of operating income, 64% of net income. Kept: $9.2B / $303.2B = 3.04%. "
         "$292M / 365 = about $800,000 a day; 365 / 13 turns = about four weeks. 245.1M x $1.50 = about $370M. Kirkland $90B / $269.9B = about a third. "
         "Non-food $77.4B = 26%. 355,000 staff / 939 = almost 380. Executive card: $65 / 2% = $3,250 a year ($62.50 a week); $1,250 cap at $62,500; "
         "rewards $3.38B = 57% of fees; 42.3M - 35.4M = 6.9M upgrades. $5 x 84.1M = about $420M. 939 - 647 = 292 warehouses abroad. "
         "Operating margin outside the US and Canada 4.51%, US 3.48%. Sam's $93.0B / 601 = about $155M a club; BJ's $20.96B / 263 = about $80M. "
         "$1,066 / $20.76 = 51 times earnings.")

SOURCES_FULL = f"""Sources, with links:

Costco's own filings
Costco FY2026 annual report (Form 10-K): sales, costs, profit, members, renewal, warehouses, wages, property, inventory and payables, gas, online, segments, tariffs, rewards, risks {K}
Annual meeting slides, Jan 2026: hot dogs, chickens, fuel, Kirkland, sales per square foot, inventory turns, turnover {AGM}
FY2026 results release https://finviz.com/news/395411/costco-wholesale-corporation-reports-fourth-quarter-and-fiscal-year-2026-operating-results
$30 special dividend, about $13.3B https://www.sec.gov/Archives/edgar/data/0000909832/000090983226000134/costex9918-k111026.htm
Ron Vachris CEO from Jan 2024 https://www.sec.gov/Archives/edgar/data/909832/000090983223000047/cost-20231018.htm
CEO pay and the 283:1 ratio https://www.sec.gov/Archives/edgar/data/909832/000090983225000159/cost-20251204.htm
Price Club 1976, the 1993 merger, $3B in under six years https://www.costco.com/about.html

The margin
Kroger gross margin 22.9% https://finviz.com/news/330463/kroger-reports-fourth-quarter-and-full-year-2025-results-andannounces-guidance-for-2026
Walmart sales and cost of sales; Sam's Club https://www.sec.gov/Archives/edgar/data/104169/000010416926000055/wmt-20260131.htm
Target gross margin 27.9% https://corporate.target.com/investors/annual/2025-annual-report/10-k-report/10-k-part-ii/item-7-management-s-discussion-and-analysis-of-financial-condition-and-results-of-operations
14% / 15% markup cap (reported practice) https://www.nytimes.com/2005/07/17/business/yourmoney/how-costco-became-the-antiwalmart.html https://finance.yahoo.com/markets/stocks/articles/business-equivalent-taking-heroin-why-120000693.html

The card
$65 and $130 fees, the 2024 rise, the $1,250 cap, door scanners https://www.cbsnews.com/news/costco-membership-cards-warehouse-club-scanner/
Fee history since 1983 https://www.mashed.com/1814591/every-time-costco-raised-membership-prices
Sam's Club fee rise, May 2026 https://www.tastingtable.com/2137988/sams-club-2026-membership-price-increase/
BJ's fee rise, Jan 2025 https://www.cbsnews.com/news/bjs-costco-membership-fees

The store
Supermarkets carry about 33,000 items https://www.fmi.org/our-research/food-industry-facts
No aisle signs, the treasure hunt https://www.chowhound.com/1674657/why-costco-doesnt-label-aisles/
Numerator: 33 trips, $3,213 a year https://www.moneydigest.com/2059406/how-much-money-average-shopper-spends-at-costco
Forney, Texas warehouse, about $18.6M https://www.tdlr.texas.gov/TABS/Search/Print/TABS2025004737

The hot dog, the chicken, the gas
$1.50 since 1985; the "effing hot dog" story; "the $1.50 hot dog price is safe" https://fortune.com/2024/06/01/costco-ceo-hot-dog-price-story/
About 12 times the hot dogs of every MLB ballpark https://www.thetakeout.com/1889899/costco-sells-more-hot-dogs-mlb-stadium/
Chicken $4.99 since 2009 https://www.mashed.com/2096043/costco-hot-dog-soda-combo-sales-2025
"$30 to $40 million a year in gross margin" (2015) https://fortune.com/2015/05/29/costco-chicken-prices/
The $450 million Nebraska chicken plant https://www.wattagnet.com/articles/39904-inside-costcos-new-450-million-chicken-operation

Kirkland, wages, history
Kirkland: 1995, $56B in 2023, bigger than Nike and Coca-Cola https://fortune.com/2024/06/04/costco-kirkland-store-brand-nike-coca-cola/
$20 starting wage, 2025 https://fortune.com/2025/03/11/costco-workers-make-31-an-hour-raises-for-next-two-years/
Sinegal: "lower prices than everybody else" https://www.fool.com/investing/general/2013/07/31/an-interview-with-jim-sinegal-of-costco.aspx
Sinegal's $350,000 salary and "12 times" https://abcnews.com/2020/Business/story?id=1362779
Vachris, forklift driver at Price Club https://fortune.com/2025/06/04/costco-ceo-ron-vachris-fortune-500-success/
Walmart CEO pay 930:1 https://www.sec.gov/Archives/edgar/data/104169/000010416925000055/wmt-20250424.htm
Teamsters strike vote https://www.nbcbayarea.com/news/business/money-report/costco-union-representing-18000-workers-authorize-nationwide-strike/
Tentative deal, 1 Feb 2025 https://www.upi.com/Top_News/US/2025/02/01/Costco-Teamsters-avert-strike/1151738426614/

The treasure hunt and the suppliers
Gold bars, $100M a quarter https://www.cbsnews.com/news/costco-gold-sales
Wells Fargo: $100M to $200M a month https://fortune.com/2024/04/10/costco-200-million-gold-bars/
Costco Auto, 500,000 vehicles a year https://www.nbcnews.com/business/business-news/gm-secret-help-sell-new-evs-costco-rcna156109
Caskets on costco.com https://clark.com/shopping-retail/warehouse-clubs/costco-caskets/
Coca-Cola, November 2009 https://www.supermarketnews.com/center-store/costco-gives-coca-cola-the-boot-over-pricing-dispute
The dispute settled https://www.cnbc.com/2009/12/10/costco-will-resume-carrying-cocacola-products.html

Abroad, rivals, the stock
Shanghai opening day, 2019 https://www.cnbc.com/2019/08/27/first-costco-in-china-shuts-down-early-on-opening-day-amid-crowds.html
BJ's sales and clubs https://www.sec.gov/Archives/edgar/data/1531152/000153115226000003/bj-202601312025x8kex991.htm
Market value, $1,066 a share https://blockonomi.com/costco-cost-stock-gains-on-13-billion-special-dividend/
Earlier special dividends https://www.webull.com/news/15902754902361088

Our own arithmetic and assumptions, marked on screen
{ARITH}"""

# what each picture shows; listed in order of first appearance (cst.py's scene list, plus the title photo b10 and the final photo v02);
# author and licence from cst/ph/meta.json; places from cst/ph/notes.tsv and notes2.tsv
WHAT = {
    'a01': 'Hot dog and soda at a Costco food court', 'a05': 'Costco food court, Queens, New York',
    'd03': 'Inside a Costco, South San Francisco, California', 'v05': 'Costco, Xizhi, Taiwan', 'c03': 'Costco entrance, North Plainfield, New Jersey',
    'b10': 'A Costco at dusk', 'b04': 'A supermarket aisle, Vermont', 'd12': 'Supermarket aisle, New Orleans, Louisiana',
    'b05': 'Checkouts, Costco Neihu, Taipei, Taiwan', 'd01': 'Pallets of cup noodles, South San Francisco, California',
    'g01': 'Costco Neihu, Taipei, Taiwan', 'v01': 'Costco, Plainfield, Illinois', 'a07': 'A Costco at dusk',
    'c01': 'A Costco membership card, Iceland', 'c02': 'Shoppers going into Costco Neihu, Taipei, Taiwan', 'i06': 'Opening morning queue, Costco Perth, Australia',
    'i03': 'Costco, Ajax, Ontario, Canada', 'd08': 'Inside Costco Hiroshima, Japan', 'h06': 'Costco Sangbong, Seoul, Korea',
    'c04': 'Entrance, Costco Neihu, Taipei, Taiwan', 'b06': 'Costco checkouts', 'c06': 'Scooters in a Costco car park, Kaohsiung, Taiwan',
    'v06': 'Costco and tire center, Surrey, British Columbia, Canada', 'h11': 'Costco at dusk, Minnesota', 'd02': 'Racking and water pallets, North Taichung, Taiwan',
    'd11': 'Stocked racking, Kanazawa, Japan', 'd04': 'Produce pallets inside Costco Kaohsiung, Taiwan', 'd06': 'Inside Costco, Sun Prairie, Wisconsin',
    'd09': 'Pallets and department signs, North Taichung, Taiwan', 'd05': 'Inside Costco Perth, Australia', 'a03': 'Costco pizza and hot dog',
    'a02': 'A Costco hot dog, London', 'h02': 'Issaquah, Washington, from the air', 'e02': 'Costco rotisserie chickens',
    'e06': 'Costco gas station, New Orleans, Louisiana', 'h04': 'Costco Kitakyushu, Japan', 'f01': 'Kirkland Signature tequila',
    'f02': 'Kirkland vodka on a pallet, Korea', 'f04': 'A Kirkland Signature pizza', 'g03': 'A Costco at closing time, Canada',
    'h10': 'Costco Thorncliffe Park, Toronto', 'h05': 'Costco Kadoma, Osaka, Japan', 'a04': 'Food court self-service kiosks, Orlando, Florida',
    'i02': 'Costco, Ocean Township, New Jersey, from the air', 'h12': 'Costco, Naples, Florida', 'h03': 'The first Price Club site, San Diego, California',
    'h08': 'Costco, Hunslet, Leeds, UK', 'c07': 'Costco entrance, Federal Way, Washington', 'h01': 'Costco headquarters, Issaquah, Washington',
    'i04': 'Costco, Tallahassee, Florida', 'i05': 'Costco, Southall, London, UK', 'i01': 'Nasdaq MarketSite, New York',
    'h09': 'Costco, Xalapa, Mexico', 'e04': 'Costco gas station, Washington state', 'c08': "Sam's Club, Onalaska, Wisconsin, from above",
    'c05': 'A Costco car park', 'a06': 'Costco hot dog and soda, Taichung, Taiwan', 'j08': 'Costco and car park, Houston, Texas',
    'j05': 'Site of a new Costco, Villebon-sur-Yvette, France', 'j01': 'Costco construction site at dusk, Bend, Oregon',
    'j04': 'New Costco under construction, Moriyama, Nagoya, Japan', 'j02': 'Costco going up, Wasaga Beach, Ontario', 'n02': 'Household goods aisle, Costco Federal Way, Washington',
    'j03': 'Costco in scaffolding, Moriyama, Nagoya, Japan', 'k13': 'Aisle between pallet racks, Costco Waltham, Massachusetts',
    'k01': 'Giant Christmas teddy bear, Costco Kawasaki, Japan', 'k03': 'Gold bars', 'k08': 'Car dealership, Miami area',
    'k10': 'Casket showroom, Billings, Montana', 'k02': 'Christmas toys, Costco Kawasaki, Japan', 'l02': 'Old Coca-Cola bottling plant, Bogalusa, Louisiana',
    'm05': 'Pallets of clothing in a Costco', 'l05': 'Coca-Cola truck, Taiwan', 'l06': 'A Coca-Cola can and glass',
    'l12': 'Container port, Long Beach, California', 'l09': 'US Supreme Court at dusk, Washington, D.C.', 'l17': 'Federal courthouse, Washington, D.C.',
    'l16': 'Container ship Maersk Huacho, Singapore', 'm22': 'Costco entrance at dusk, Irvine, California', 'e09': 'Food court queue, Mountain View, California',
    'j10': 'Pharmacy aisle in a Costco', 'o03': 'Costco North Kaohsiung, Taiwan, at dusk', 'o18': 'Costco at dusk, Edmonton, Alberta',
    'k11': 'Costco Neihu, Taipei, Taiwan', 'j11': 'Inside a Costco warehouse', 'm02': 'Costco at dusk, Taichung, Taiwan',
    'n01': 'Chilled counters, Costco Federal Way, Washington', 'q07': "BJ's Wholesale Club, Waterford, Connecticut", 'g02': 'Car park, Costco Neihu, Taipei, Taiwan',
    'o05': 'Costco Hsinchu, Taiwan', 'o08': 'Costco roof from the air, Docklands, Melbourne', 'o09': 'Costco at night, Brampton, Ontario',
    'o06': 'Costco, Auckland, New Zealand', 'o07': 'Costco, Majura Park, Canberra', 'o13': 'Pudong skyline at dusk, Shanghai',
    'o12': 'Nanjing Road, Shanghai', 'o04': 'Costco, Chiayi, Taiwan', 'j12': 'Costco and its gas station, Kadoma, Osaka, Japan',
    'p02': 'Pallet racking in a warehouse', 'e01': 'A Costco pizza, New York', 'q14': 'Trading room with a stock ticker, Monterrey, Mexico',
    'p01': 'Teamsters union hall, Columbus, Ohio', 'q09': 'Walmart Home Office, Bentonville, Arkansas', 'q01': "Sam's Club, Pittsfield Township, Michigan",
    'q05': "Inside a Sam's Club, Port Charlotte, Florida", 'q17': 'Costco car park, Brentwood, California', 'g04': 'Costco gas pumps, Livermore, California',
    'q13': 'Nasdaq tower, Times Square, New York', 'k12': 'Costco at night, Tokoname, Japan', 'v04': 'Costco, Spanish Fork, Utah',
    'd07': 'Inside Costco, Salt Lake City, Utah', 'd10': 'Trucks at the dock, Costco Neihu, Taipei, Taiwan', 'f06': 'Costco bakery line, South San Francisco, California',
    'h07': 'Costco, Ringwood, Victoria, Australia', 'e07': 'Costco gas station, Tallahassee, Florida', 'v02': 'Costco at dusk, Fredericksburg, Virginia',
}


def _order():
    import subprocess
    lst = subprocess.run(['/Users/giovanni/nt_work/venv/bin/python', f'{ROOT}/engine/cst.py', 'list'], capture_output=True, text=True,
                         cwd=f'{ROOT}/engine').stdout.split('\n')
    order = []
    for l in lst:
        p = l.split()
        if len(p) >= 3 and p[2].startswith(('PH:', 'PHC:')):
            n = p[2].split(':', 1)[1]
            if n not in order:
                order.append(n)
        elif len(p) >= 3 and p[2] == 'title' and 'b10' not in order:     # the title scene shows photo b10
            order.append('b10')
        elif len(p) >= 3 and p[2] == 'final' and 'v02' not in order:     # the final scene shows photo v02
            order.append('v02')
    return order


def _credits():
    order = _order()
    M = json.load(open(f'{ROOT}/cst/ph/meta.json'))
    missing = [n for n in order if n not in WHAT or n not in M]
    assert not missing, missing
    return [(WHAT[n], f"{M[n]['author']}, {M[n]['licence']}") for n in order]


CREDITS = _credits()

THUMBS = []
THUMB_NOTE = ''

END_SCREEN = "The last shot (a Costco at dusk in Fredericksburg, Virginia, with the film's title) holds for about 9.5 seconds after the last word. Add the end screen over those seconds: the Planet Fitness film as the video, and Subscribe, kept clear of the sign and the title."
CARDS = "One card at about 1:55 (\"Because before you buy anything, you've already paid\"), pointing to the Planet Fitness film: another business that earns its money from the membership. On the Planet Fitness film, add a card or end screen pointing here."

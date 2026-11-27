"""Words for the upload kit of "The Economics of Owning an Airline" (NomicsTube, film key `air`). Edit here, then run the kit builder."""
import re
import sys
import json
import subprocess

KEY = 'airline'
NAME = 'The Economics of Owning an Airline'
TAB = 'Airline film'
MASTER_NAME = 'The-Economics-of-Owning-an-Airline_1080p.mp4'
SRT_NAME = 'NomicsTube_Airline_EN.srt'
ROOT = '/tmp/nteco'

TITLES = [
    ('A', "Airlines Keep About $9 of a $387 Ticket. Here's Where the Rest Goes.",
     "The film's opening numbers: the average domestic fare and what the industry keeps of it, then the whole film follows the rest."),
    ('B', "The Economics of Owning an Airline",
     "The series format, matching the McDonald's, Chick-fil-A, 7-Eleven, Hampton Inn and Subway films."),
    ('C', "Why Airline Miles Were Worth More Than the Airline",
     "The film's turn in chapter f: United's and American's loyalty programs were each valued above the whole airline on the stock market in 2020."),
]
SPARES = ["Why Airlines Keep Going Bankrupt", "The Credit Card Carries the Airline"]

HOOK = """The average ticket for a flight inside America costs $387. Out of that, the airline keeps about $9. Last year America's passenger airlines took in $252.6 billion and made a profit of $6 billion, less than the $7.4 billion they collected in bag fees.

This film opens the books: the 38 cents of every dollar that goes to the payroll, fuel at a price no airline sets, a 737 that rents for about $400,000 a month, and a seat that is worth nothing once the door closes. Then the $15 bag fee of 2008, the $8.2 billion American Express paid Delta last year, deregulation in 1978 and 214 bankruptcy filings since, Warren Buffett's Kitty Hawk line, 2020, the end of Spirit, one average Southwest flight worked through line by line, the taxes inside a ticket, Southwest's fuel hedges and Delta's refinery, slots at LaGuardia, the 737 MAX and the engine flaw, the pilot shortage, and United's pensions.

Every figure comes from the Bureau of Transportation Statistics, the airlines' own earnings releases and SEC filings, IATA, the GAO, the PBGC, federal rules, or named reporting. Where a number is our own arithmetic, the film says so on screen."""

CHAPTERS = [   # (first line id or seconds, title)
    (0, 'About $9 of a $387 ticket'),
    ('b01', 'Where the fare goes'),
    ('c01', 'The plane and the seat'),
    ('e01', 'The $15 bag fee'),
    ('f01', 'Miles sold to a bank'),
    ('g01', '1978 and 214 bankruptcies'),
    ('h01', 'Buffett, then 2020'),
    ('j01', 'Down to four airlines'),
    ('k01', 'The front of the plane'),
    ('l01', 'One Southwest flight'),
    ('m01', 'Fare letters and bumping'),
    ('n01', 'The taxes inside a ticket'),
    ('o01', 'Fuel hedges and a refinery'),
    ('p01', 'Slots and hubs'),
    ('q01', 'Groundings and engines'),
    ('r01', 'The pilot shortage'),
    ('s01', 'Pensions and the cost of capital'),
    ('v01', 'So what does it take?'),
]

SOURCES_PROSE = """The Bureau of Transportation Statistics; the earnings releases and SEC filings of Delta, United, American and Southwest; IATA; the GAO; the Pension Benefit Guaranty Corporation; the Pandemic Response Accountability Committee; Airlines for America; the TSA and federal regulations; Berkshire Hathaway's 2007 letter; the Smithsonian; CAPA, McKinsey and Visual Approach Analytics; and reporting by CNBC, NBC News, the AP, Reuters, PBS, CBS News, Fox News, Fortune, Skift, The Motley Fool, The Points Guy, One Mile at a Time, AirlineGeeks, Oil & Gas Journal, Risk.net, AOPA and HeraldNet. The full list with links is in the pinned comment."""

DISCLAIMER = """DISCLAIMER: NomicsTube is an independent channel. It is not affiliated with, sponsored or endorsed by American Airlines, Delta Air Lines, United Airlines, Southwest Airlines, Spirit Airlines, JetBlue, Alaska Airlines, Piedmont, Mesa, Boeing, Airbus, Pratt & Whitney, RTX, American Express, Berkshire Hathaway, Airlines for America, IATA or any other company named. Names and logos belong to their owners. Figures are the latest published when the film was made (November 2026). Our own arithmetic, marked on screen: about $9 kept of a $387 fare, the $44 billion fuel bill, $13,000 a day of lease, the seat counts, Delta's 13 cents, the average Southwest flight (its 2025 totals divided by its 1,415,822 trips), Delta's refinery saving, the price per slot and the tax comparison. Some photographs show aircraft or airports of the kind described rather than the exact one named. This video is for information and entertainment, not financial advice."""

HASHTAGS = '#airlines #aviation #business'

TAGS = ["airline economics", "owning an airline", "how airlines make money", "airline profit", "airline industry",
        "frequent flyer miles", "airline credit card", "bag fees", "airline bankruptcy", "airline deregulation",
        "warren buffett airlines", "southwest airlines", "spirit airlines", "business explained", "economics explained",
        "nomicstube"]

PINNED = """Would you own an airline? A plane that lists at $121.6 million or rents for $400,000 a month, fuel at a price you don't control, 38 cents of every dollar to the payroll, and about $9 a passenger for you. Yes or no, and why?

And tell me which business I should break down next."""


ARITH = ("$387 x 2.4% = about $9. 18,974 million gallons x $2.33 = about $44 billion. $400,000 a month = about $13,000 a day. "
         "175 seats x 82% = about 143 people, 32 empty; six more seats x 82% = about five fares. $8.2 billion / $63.4 billion = about 13 cents. "
         "Southwest 2025 divided by 1,415,822 trips: revenue $19,821, cost $19,519, payroll $9,156, fuel $3,701, airport $1,538, maintenance $867, "
         "depreciation $1,102, other $3,155, left $302 (118.9 passengers, $2.54 each); two passengers at $166.71 = $333. "
         "4,269 million gallons x 4 cents = about $170 million. $425 million / 69 round trips = more than $6 million each. "
         "$74.79 / 4 flights = $18.70 a passenger a flight, 7.4 times $2.54. 1996 to 2025 = almost 30 years.")


BTS = 'https://pubt.io/view/3E8317FC9AF91F36695936D29BFC0B728BE30B12'
DAL = 'https://ir.delta.com/news/news-details/2026/Delta-Air-Lines-Announces-December-Quarter-and-Full-Year-2025-Financial-Results/default.aspx'
IATA = 'https://www.iata.org/en/pressroom/2026-releases/06-07-middle-east-disruptions-high-fuel-prices-halve-airline-industry-profitability/'
UAL = 'https://last10k.com/sec-filings/ual/0000100517-26-000014.htm'
A4A = 'http://web.archive.org/web/20250203182740/https://www.airlines.org/dataset/u-s-bankruptcies-and-services-cessations/'

# (heading, [(short clause, links)]); compact form of docs/sources_air.md for the comment's 10,000-character limit
SRC = [
    ("The ticket and the industry's books", [
        ("Average domestic fare $387, 2025 (BTS)", ['https://www.pubt.io/view/8D87F08206DB20199CF0D2F91E40AF5DB8EB5108']),
        ("Revenue $252.6bn, costs $241.2bn, profit $6bn, 2.4%; labor 37.8%; fares 74.1%; fuel; bag fees $7.4bn (BTS)", [BTS]),
        ("19 billion gallons at $2.33 (BTS)", ['https://www.transtats.bts.gov/fuel.asp']),
        ("IATA: $9.10 a passenger in 2025, $4.50 forecast; profits, margins, ROIC, cost of capital; Walsh quote", [IATA]),
    ]),
    ("The plane and the seat", [
        ("737 MAX 8 list price $121.6m (2019)", ['https://247wallst.com/military/2019/03/11/how-much-does-a-boeing-737-max-cost-2/']),
        ("53% of airliners leased (CAPA)", ['https://centreforaviation.com/analysis/reports/aircraft-leasing-in-equilibrium-at-just-over-half-the-world-fleet-675212']),
        ("New 737 MAX 8 about $400,000 a month (IBA, via Boltflight)", ['https://boltflight.com/aircraft-dry-lease-rates-an-in-depth-2025-analysis-of-commercial-aviation-leasing-costs/']),
        ("Load factor about 82% (BTS)", ['https://www.transtats.bts.gov/traffic/']),
        ("Southwest 737-800, 175 seats", ['https://support.southwest.com/helpcenter/article/airplane-specifications']),
        ("Pitch from 35 inches to about 31 (Fortune)", ['https://fortune.com/2015/09/12/airline-seats-shrink/']),
        ("Spirit, 28 inches (Fox News)", ['https://www.foxnews.com/travel/does-this-seat-make-my-butt-look-big-airlines-shrink-legroom.amp']),
    ]),
    ("Fees, miles and the card", [
        ("American's $15 first bag, 21 May 2008 (HeraldNet)", ['https://www.heraldnet.com/business/american-airlines-15-for-your-first-checked-bag/']),
        ("Delta 2025: Amex $8.2bn, revenue, main cabin, 60%, labor, fuel, refinery 4 cents", [DAL]),
        ("Delta's $10bn target (Fortune)", ['https://fortune.com/2026/01/13/delta-earnings-guidance-main-cabin-not-growing-wealthy-affluent-k-shaped-economy/']),
        ("United MileagePlus financing, June 2020 (SEC)", ['https://www.sec.gov/Archives/edgar/data/100517/000110465920073190/tm2022354d3_ex99-1.htm']),
        ("AAdvantage $19.5bn to $31.5bn; American under $10bn (Motley Fool)", ['https://www.fool.com/investing/2020/06/17/is-american-airlines-loyalty-program-really-worth.aspx']),
        ("Margins without loyalty money (Visual Approach, via One Mile at a Time)", ['https://onemileatatime.com/news/airlines-operate-loss-leaders-loyalty-programs/']),
    ]),
    ("Deregulation, bankruptcy, Buffett, 2020", [
        ("Deregulation Act, 24 Oct 1978 (Smithsonian)", ['https://airandspace.si.edu/stories/editorial/airline-deregulation-when-everything-changed']),
        ("214 filings; Pan Am, United, Delta, Northwest, American dates (A4A, archived)", [A4A]),
        ("162 filings by 2005 (GAO)", ['https://www.gao.gov/assets/a248035.html']),
        ("Buffett, 2007 letter", ['https://www.berkshirehathaway.com/letters/2007ltr.pdf']),
        ("Buffett sells, May 2020 (CNBC)", ['https://www.cnbc.com/2020/05/02/warren-buffett-says-berkshire-sold-its-entire-position-in-airlines-because-of-the-coronavirus.html']),
        ("923m to 368m passengers (Reuters)", ['https://www.investing.com/news/stock-market-news/us-airline-passenger-traffic-fell-601-in-2020--dot-2420009']),
        ("$35bn loss in 2020 (BTS)", ['https://www.bts.gov/newsroom/us-airlines-2020-net-profit-down-35-billion-2019']),
        ("$54bn payroll support", ['https://www.pandemicoversight.gov/data-interactive-tools/data-stories/63-billion-keep-aviation-workers-employed-here-are-numbers']),
    ]),
    ("Four airlines, Spirit, the front of the plane", [
        ("Mergers 2008 to 2013, the Big Four (GAO)", ['https://www.gao.gov/products/gao-26-107740']),
        ("About 85% of passengers in 2013 (GAO)", ['https://www.gao.gov/products/GAO-14-515']),
        ("JetBlue-Spirit blocked, $3.8bn (NBC News)", ['https://www.nbcnews.com/business/business-news/judge-blocks-jetblue-spirit-merger-major-win-bidens-justice-department-rcna134157']),
        ("Spirit stops flying, 2 May 2026 (PBS)", ['https://www.pbs.org/newshour/economy/spirit-airlines-goes-out-of-business-after-34-years-ceases-operations-immediately']),
        ("United 2025: fuel 21%, labor 32.5%, TRASM and CASM", [UAL]),
        ("American 2025: labor 33%", ['https://s202.q4cdn.com/986123435/files/doc_downloads/4Q25-FY-Financials.pdf']),
        ("Delta pilots, 34% over four years (NBC News)", ['https://www.nbcnews.com/business/travel/delta-pilots-approve-new-contract-34-raises-rcna72911']),
    ]),
    ("One Southwest flight", [
        ("Southwest 2025 results: trips, miles, load factor, fuel, costs, RASM, CASM", ['https://investors.southwest.com/sec-filings/all-sec-filings/content/0000092380-26-000002/er-12312025xerdoc.htm']),
    ]),
    ("The price of a seat and the taxes", [
        ("26 fare letters (The Points Guy)", ['https://thepointsguy.com/airline/airline-fare-classes/']),
        ("Bumping compensation, 14 CFR 250.5", ['https://www.law.cornell.edu/cfr/text/14/250.5']),
        ("Delta zero bumped, American 7,163, first half 2025", ['https://aviationa2z.com/index.php/2025/09/15/delta-bumped-zero-american-worst-for-cancellations-in-h1-2025/']),
        ("Basic economy, 2014 to 2017 (AirlineGeeks)", ['https://airlinegeeks.com/2017/10/11/analysis-how-we-ended-up-with-basic-economy-in-the-u-s/']),
        ("The Peoria ticket and its taxes (A4A)", ['https://www.airlines.org/dataset/government-imposed-taxes-on-air-transportation/']),
        ("Security fee cap (TSA)", ['https://www.tsa.gov/for-industry/security-fees']),
    ]),
    ("Fuel", [
        ("Southwest hedges, 2008 (AP)", ['https://www.nbcnews.com/id/wbna25419436']),
        ("Southwest's first loss in 17 years (NBC News)", ['https://www.nbcnews.com/news/amp/wbna27213286']),
        ("Delta buys Trainer (Oil & Gas Journal)", ['https://www.ogj.com/refining-processing/refining/article/17227283/delta-air-lines-to-buy-trainer-refinery-from-phillips-66']),
        ("American stops hedging, 2014 (Risk.net)", ['https://www.risk.net/commodities/energy/2325644/american-airlines-stop-fuel-hedging-after-merger']),
        ("Southwest ends its hedges, 2025 (SEC 10-Q)", ['https://www.sec.gov/Archives/edgar/data/92380/000009238025000134/luv-20250630.htm']),
    ]),
    ("Slots and hubs", [
        ("JetBlue's $72m slot bid (Fox News)", ['https://www.foxnews.com/travel/jetblue-doubles-presence-at-laguardia-reagan-airports']),
        ("American's $425m slot sale (AP, CBS News)", ['https://www.cbsnews.com/news/government-american-got-425m-for-landing-rights/']),
        ("Oman Air's $75m Heathrow slot", ['https://onemileatatime.com/oman-air-heathrow-slot/']),
        ("Concentrated airports 27% higher (GAO, 1990)", ['https://gao.justia.com/department-of-justice/1990/7/airline-competition-rced-90-102/']),
    ]),
    ("Planes, engines and pilots", [
        ("737 MAX grounding and return (PBS)", ['https://www.pbs.org/newshour/economy/faa-clears-boeing-737-max-to-fly-again']),
        ("Boeing paid Southwest $428m (Motley Fool)", ['https://www.fool.com/investing/2020/07/28/boeing-has-paid-southwest-428-million-in-737-max-d.aspx']),
        ("Boeing paid Alaska $160m (Skift)", ['https://skift.com/2024/04/04/alaska-airlines-receives-160-million-from-boeing/']),
        ("Pratt & Whitney engine charge (CNBC)", ['https://www.cnbc.com/2023/09/11/rtx-to-take-3-billion-charge-on-pratt-whitney-engine-problem.html']),
        ("Spirit's compensation (Skift)", ['https://skift.com/2024/03/29/spirit-airlines-to-receive-compensation-for-pratt-and-whitney-engine-issues']),
        ("ATP Flight School cost", ['https://atpflightschool.com/airline-career-pilot-program/cost/']),
        ("Retirement age 65 (AOPA)", ['https://aopa.org/news-and-media/all-news/2007/december/14/mandatory-pilot-retirement-age-increases']),
        ("Piedmont pay and idle planes (CNBC)", ['https://www.cnbc.com/2022/06/13/american-airlines-regional-pilots-get-big-pay-hikes-as-competition-for-pilots-intensifies-.html']),
        ("Mesa pay (The Points Guy)", ['https://thepointsguy.com/news/mesa-airlines-pilot-pay']),
    ]),
    ("Pensions and capital", [
        ("United's pensions (PBGC, 2005)", ['https://www.pbgc.gov/Documents/txtfiles/2005acttxt/2005execdirector.htm']),
        ("Below the cost of capital since 1996; value creators (McKinsey, IATA)", ['https://www.iata.org/en/about/sp/newsletter/mckinsey-company-which-aviation-subsectors-are-flying-high-and-which-face-turbulence/']),
    ]),
]


def _sources():
    md = open(f'{ROOT}/docs/sources_air.md').read()
    out = ['Sources, with links:']
    for h, facts in SRC:
        out += ['', h]
        for txt, urls in facts:
            assert all(u in md for u in urls), urls       # every link is in docs/sources_air.md (from the research files)
            out.append(txt + ' ' + ' '.join(urls))
    out += ['', 'Our own arithmetic and assumptions, marked on screen', ARITH]
    return '\n'.join(out).strip()


SOURCES_FULL = _sources()

# what each picture shows (from air/ph/notes.tsv and notes2.tsv); author and licence from air/ph/meta.json
WHAT = {
    'a01': 'Delta 737-900ER at a gate, Seattle-Tacoma', 'a02': 'United 737 at a gate, Boston', 'a03': 'American 737-800 landing',
    'a04': 'Southwest 737 on approach at sunset, Boston', 'a05': 'American A321 at a gate, Philadelphia', 'a06': 'The first flight, Kitty Hawk, 1903',
    'b01': 'Delta A321neo from the concourse, Seattle-Tacoma', 'b02': 'Delta 737-900ER at a gate, Seattle-Tacoma', 'b03': 'United jet taxiing, Atlanta',
    'b04': 'United 777 being serviced, Denver', 'b05': 'Fuel truck beside an aircraft, Zurich', 'b06': 'Aviation fuel hose reel on the apron',
    'b07': 'United 737 in a hangar, Orlando', 'b08': 'United jets on the apron at night, Narita', 'b09': 'Delta 757 taxiing, Boston skyline behind',
    'c01': 'Southwest 737 MAX 8 on approach', 'c02': 'Boeing factory, Renton', 'c03': '737 fuselage on a railcar',
    'c04': 'Southwest 737 MAX 8 in retro livery', 'c05': 'A stored 737 MAX 8, Pinal Airpark', 'd01': 'Empty 737 MAX economy cabin',
    'd02': 'Empty economy seat rows', 'd03': 'Southwest 737-800 climbing', 'd04': 'American 737-800 economy cabin',
    'd05': 'Delta 767 economy cabin', 'd06': 'Two United economy seats', 'd07': 'Spirit A321neo taxiing, Indianapolis',
    'd08': 'Spirit A320 pushed back, Atlanta', 'd09': 'Spirit A320 landing, Baltimore-Washington', 'e01': 'Empty baggage carousel, Portland',
    'e02': 'Baggage claim, Washington National', 'e03': 'Southwest 737-800 after take-off, Boston', 'e04': 'Southwest headquarters, Dallas Love Field',
    'e05': 'Baggage carousel, Zurich', 'e06': 'Departure board, Chicago O’Hare', 'f01': 'Card payment terminal',
    'f02': 'Card payment terminals on a counter', 'f03': 'Delta A321 climbing, Boston', 'f04': 'Delta Sky Club, Atlanta',
    'f05': 'United Polaris business suites', 'f06': 'United 777-300ER on approach, Washington Dulles', 'f07': 'American A321 beyond the taxiway, Philadelphia',
    'f08': 'American A321T business seat', 'f09': 'United 737-800 at the gate, San Francisco', 'g01': 'Eastern 727 at the gate, New York JFK, 1970',
    'g02': 'Washington from the Washington Monument, 1975', 'g03': 'Northwest Orient 747, New York JFK, 1970', 'g04': 'Pan Am 747, Munich',
    'g05': 'The former Pan Am Worldport, New York JFK', 'g06': 'Braniff DC-8-62, Rio de Janeiro, 1980', 'g07': 'TWA 707 taking off, Heathrow, 1973',
    'g08': 'Delta MD-88 landing, Washington National, 1995', 'g09': 'Eastern 727 taxiing, 1989', 'g10': 'Pan Am 747, Miami, 1987',
    'h01': 'Wright Brothers National Memorial, Kill Devil Hills', 'h02': 'Wright Brothers National Memorial sign', 'h03': 'Office tower, Omaha',
    'h04': 'Delta 757 at dusk, Boston', 'h05': 'United 737 MAX 8 taxiing, San Francisco', 'i01': 'Stored airliners, Victorville, 2020',
    'i02': 'Rows of stored 737s, Victorville, 2020', 'i03': 'Stored jets, Victorville, 2020', 'i04': 'Deserted check-in hall, San José, Costa Rica, 2020',
    'i05': 'Empty concourse, Reno, 2020', 'i06': 'Empty check-in hall, Gatwick, 2020', 'i07': 'Deserted departure hall, Bremen',
    'i08': 'Stored airliners, Marana', 'j01': 'American 737-800 landing, Baltimore-Washington', 'j02': 'Delta A321 climbing, Boston',
    'j03': 'Southwest 737-800 on approach, Baltimore-Washington', 'j04': 'United 737-800 taxiing, San Francisco', 'j05': 'Moakley Courthouse, Boston',
    'j06': 'Moakley Courthouse from the waterfront, Boston', 'j07': 'JetBlue A320 climbing, Boston', 'j08': 'Parked Spirit A320, Victorville, May 2026',
    'j09': 'Parked Spirit A321, Victorville, May 2026', 'k01': 'Delta A321 climbing, Boston', 'k02': 'Delta 767-300ER at the gates',
    'k03': 'Delta 737-900ER climbing, Atlanta', 'k04': 'Delta 737-900ER at a gate, Atlanta', 'k05': 'Delta MD-88 taxiing, Columbus',
    'k06': 'Delta 737-900ER taxiing', 'k07': 'Delta 737 approaching the runway, Atlanta', 'l01': 'Southwest 737-700 in flight',
    'l02': 'Southwest 737-700 taxiing, Columbus', 'l03': 'Southwest 737-800 at the gate at night, Islip', 'l04': 'Southwest 737-800 landing, Baltimore',
    'l05': 'Southwest 737 MAX 8 on approach', 'l07': 'Southwest jets at Dallas Love Field', 'l08': 'Gate area, Dallas Love Field',
    'l09': 'Southwest 737-300 with air stairs', 'l10': 'Fuel truck at a 737, Seville', 'l11': 'Southwest Arizona One 737, Baltimore',
    'l12': 'Southwest 737 MAX 8 on approach', 'm01': 'Departures board, Dulles', 'm02': 'Departures board, Zurich',
    'm03': 'Check-in hall, Heathrow Terminal 4', 'm04': 'Check-in kiosks, Tokyo Haneda', 'm07': 'Frontier A320neo on approach',
    'm08': 'Spirit A320neo landing, Baltimore', 'n01': 'US Department of Transportation headquarters, Washington', 'n03': 'Empty security checkpoint, Phoenix Sky Harbor',
    'n04': 'Security checkpoint, New Orleans', 'n06': 'Customs gates, Oslo Gardermoen', 'o01': 'Fuel tank farm, Munich Airport',
    'o02': 'Oil refinery, Anacortes, Washington', 'o03': 'Oil refinery, Fawley, Southampton', 'o06': 'Pumpjacks, South Heart, North Dakota',
    'o07': 'Pumpjack, Lake Arrowhead State Park, Texas', 'o08': 'Fuel truck at sunrise', 'p01': 'LaGuardia from the air',
    'p02': 'Jets taxiing, LaGuardia', 'p03': 'Terminal B and tower, LaGuardia', 'p04': 'Terminal concourse, Reagan National',
    'p05': 'Terminals and tower, Reagan National', 'p07': 'The ramp at Heathrow', 'p09': 'JetBlue A320 on approach, Baltimore',
    'p10': 'American 737 MAX 8 landing', 'p11': 'American 737 at the gate, Washington National', 'q01': 'Parked 737 MAX jets, Boeing Field, 2019',
    'q02': 'Grounded 737 MAX jets, Paine Field, 2019', 'q03': 'Stored 737 MAX jets, Moses Lake', 'q05': 'Alaska 737 MAX 9 climbing, Boston',
    'q06': 'Alaska 737 MAX 9 taxiing', 'q07': 'Pratt & Whitney geared turbofan, Toulouse', 'q08': 'A320neo engine, Santiago de Compostela',
    'q09': 'Delta A220 climbing, Boston', 'q10': 'Frontier A320neo on approach, Baltimore', 'r01': 'Embry-Riddle training Cessna 172',
    'r02': 'Cessna 172 trainer', 'r03': 'Piper Archer trainer, Strausberg', 'r04': '737 simulator cockpit, Berlin',
    'r05': 'Piedmont Dash 8, Tweed New Haven', 'r06': 'United Express CRJ-700', 'r07': 'Republic Airways E175 climbing, Boston',
    'r08': 'Mesa CRJ-900 in flight, Los Angeles', 's01': 'Post Office and Bankruptcy Court, Brooklyn', 's02': 'Willis Tower and the Chicago skyline',
    's03': 'Willis Tower from below, Chicago', 's04': 'United 737-300 on approach, Los Angeles, 2003', 's05': 'United 737-300 taxiing, Chicago O’Hare, 2004',
    's06': 'United 757 at a stand, San Francisco', 'v01': 'Southwest 737 MAX 8 climbing, Baltimore-Washington', 'v02': 'Stored airliners, Pinal Air Park',
    'v03': 'Stored ex-Delta airliners, Pinal Air Park',
}

AUTHOR_FIX = {   # Commons author fields that need a readable form
    'Per source. Please credit "Family photos of Infrogmation".': 'Family photos of Infrogmation',
    'No machine-readable author provided. Dbenbenn assumed (based on copyright claims).': 'Dbenbenn (assumed)',
    'Karl Gritschke (1923-1990), uploaded by: Moros': 'Karl Gritschke',
    'Myself (Adrian Pingstone).': 'Adrian Pingstone',
    'Unknown authorUnknown author': 'Unknown author',
    'Walter Siegmund (talk)': 'Walter Siegmund',
    'User:Mattes': 'Mattes',
}


def _author(a):
    a = AUTHOR_FIX.get(a, a)
    return re.sub(r' from [^,]+(?:, [^,]+)*$', '', a)       # Flickr "name from City, Country" -> name


def _credits():
    lst = subprocess.run([sys.executable, f'{ROOT}/engine/air.py', 'list'], capture_output=True, text=True,
                         cwd=f'{ROOT}/engine').stdout.split('\n')
    order, scenes = [], set()
    for l in lst:
        p = l.split()
        if len(p) < 3:
            continue
        if p[2].startswith(('PH:', 'PHC:')):
            n = p[2].split(':', 1)[1]
            scenes.add(n)
            if n not in order:
                order.append(n)
        elif p[2] == 'title' and 'b09' not in order:      # the title sits on b09 (air.py)
            order.append('b09')
        elif p[2] == 'final' and 'h04' not in order:      # the final scene uses h04 (air_b.py)
            order.append('h04')
    meta = json.load(open(f'{ROOT}/air/ph/meta.json'))
    assert len(order) > 100, 'scene list did not load'
    missing = [n for n in order if n not in WHAT or n not in meta]
    assert not missing, missing
    assert scenes <= set(order)
    return [(WHAT[n], f"{_author(meta[n]['author'])}, {meta[n]['licence']}") for n in order]


CREDITS = _credits()

THUMBS = []
THUMB_NOTE = ''

END_SCREEN = "The last shot (a Delta 757 at dusk, with the film's title over it) holds for about 9 seconds after the last word. Add the end screen over those seconds: the Subway film as the video, and Subscribe, kept clear of the plane and the title."
CARDS = "One card at about 4:44 (\"The airline is paid when the card is swiped. Not when anyone flies.\"), pointing to the Costco film: another business whose real money is not the thing it sells. On the Costco film, add a card or end screen pointing here."

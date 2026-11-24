"""Words for the upload kit of "The Economics of Owning a Chick-fil-A" (NomicsTube). Edit here, then run engine/kit5.py."""

KEY = 'chickfila'
NAME = 'The Economics of Owning a Chick-fil-A'
TAB = 'Chick-fil-A film'
MASTER_NAME = 'The-Economics-of-Owning-a-Chick-fil-A_1080p.mp4'
SRT_NAME = 'NomicsTube_ChickfilA_EN.srt'

TITLES = [
    ('A', "Why It Only Costs $10,000 to Run a Chick-fil-A",
     "The question most people already have. Pairs best with a thumbnail that answers a different one (C02, C04 or C05), so title and picture do not repeat each other."),
    ('B', "The Economics of Owning a Chick-fil-A",
     "The series format, matching the McDonald's film. Pairs with C01, C04 or C06."),
    ('C', "You Can't Own a Chick-fil-A. Here's What $10,000 Really Buys",
     "States the film's answer up front. Pairs with C03, C05 or C06."),
]
SPARES = ["Closed Sundays, $9 Million a Year: Inside the Chick-fil-A Deal", "1 in 500 Get a Chick-fil-A. None of Them Own It"]

HOOK = """A free-standing Chick-fil-A sells about $9.16 million a year, more than twice a McDonald's, with every Sunday off. Becoming its operator costs $10,000. So what is the catch?

You never own it. Chick-fil-A buys the land, builds the restaurant and keeps both. The operator pays 15% of sales, then half of what is left. The agreement runs to 31 December and renews one year at a time. We work through one average restaurant, the contract, the 1946 diner the deal came from, why the chain stays shut on Sundays, and what twenty years of it adds up to.

Every figure comes from Chick-fil-A's franchise disclosure documents, its founder's own words, or named reporting. Where a number is our own arithmetic or assumption, the film says so on screen."""

CHAPTERS = [   # (first line id or seconds, title)
    (0, '$10,000 for a $9 million restaurant'),
    ('b01', 'What the $10,000 pays for'),
    ('c01', '15% of sales, then half the profit'),
    ('c11', 'One restaurant, worked through'),
    ('d01', 'The agreement: you never own it'),
    ('e01', 'A diner in Hapeville, 1946'),
    ('f01', 'From shopping malls to the drive-through'),
    ('g01', 'The machine today'),
    ('h01', 'Nobody runs the average restaurant'),
    ('i01', 'Why it stays closed on Sundays'),
    ('j01', 'The family on the other side'),
    ('k01', 'Who gets picked'),
    ('l01', 'What can go wrong'),
    ('m01', 'Two deals, twenty years'),
    ('v01', 'So what does $10,000 buy?'),
]

SOURCES_PROSE = """Chick-fil-A, Inc. franchise disclosure documents: the 2024 document (Items 1, 5, 6, 11, 12, 17 and 20) and the 2026 document (Items 7, 19 and 20) as reported by Franchise Chatter, Restaurant Business and QSR Magazine. Truett Cathy's 1997 interview with QSR magazine. Chick-fil-A's own pages and its December 2025 statement on licensed restaurants. QSR 50 (2026 edition). Fortune, The Atlanta Journal-Constitution, Fox News Digital, Restaurant Dive, Nation's Restaurant News, The Wall Street Journal as reported by Fortune, the New Georgia Encyclopedia and the Georgia Historical Society. The full list with links is in the pinned comment."""

DISCLAIMER = """DISCLAIMER: NomicsTube is an independent channel. It is not affiliated with, sponsored or endorsed by Chick-fil-A, McDonald's or any other company named. Names and logos belong to their owners. Chick-fil-A does not publish what its restaurants or operators earn: the worked example (20 cents of each dollar left after costs) is our assumption, and the figures that follow from it, including the 20-year totals, are our arithmetic. Nothing here is financial or investment advice."""

HASHTAGS = '#chickfila #franchise #economics'

TAGS = ["chick-fil-a franchise", "owning a chick-fil-a", "chick-fil-a operator", "chick-fil-a franchise cost", "how much do chick-fil-a owners make",
        "chick-fil-a business model", "why chick-fil-a is closed on sunday", "chick-fil-a 10000", "truett cathy", "chick-fil-a vs mcdonalds",
        "franchise economics", "franchise disclosure document", "fast food business", "business explained", "economics explained", "nomicstube"]

PINNED = """Would you take the Chick-fil-A deal? $10,000 in, a very good income, every Sunday off, and nothing to sell at the end. Yes or no, and why?

And tell me which business I should break down next."""

SOURCES_FULL = """Sources (full list with links):

Chick-fil-A's own documents
Chick-fil-A, Inc., Franchise Disclosure Document, Operator Program, 2024 (the $10,000 and how it is split; 15% and 50%; advertising at 0% since 1989; equipment rental; training; no territory; the one-year term, 30 days' notice, Sundays and Christmas Day; transfers and restaurants returned)  https://storage.googleapis.com/wefranch-files/media/2519503f-5f8c-45f6-a6ec-b8dbc5238300/fdd_635864_20240404.pdf
Chick-fil-A, Franchise Disclosure Document, 2026 (2025 sales: average, median, highest, lowest, thirds; mall restaurants; restaurant counts; opening stock), read through Franchise Chatter's review of 22 September 2026  https://www.franchisechatter.com/2026/09/22/chick-fil-a-franchise-review-2026-costs-fees-news-average-revenues-and-or-profits/
Chick-fil-A, Franchise Disclosure Document, 2025 (the monthly rent, $2,725 to $96,285), read through Franchise Chatter's review of 28 September 2025  https://www.franchisechatter.com/2025/09/28/chick-fil-a-franchise-review-2025-costs-fees-news-average-revenues-and-or-profits/
Chick-fil-A, "Independently operated" (more than 80% of operators run one restaurant)  https://chick-fil-a.com/our-standards/independently-operated-and-connecting-with-customers
Chick-fil-A press room, 3 December 2025 (licensed restaurants to become operator-led; airports excluded)  https://www.chick-fil-a.com/press-room/chick-fil-a-licensed-restaurant-update
Chick-fil-A, "How Chick-fil-A came to be" (1967 and 1986)  https://www.chick-fil-a.com/stories/2023/10/this-is-how-it-started-how-the-original-chicken-sandwich-came-to-be
Chick-fil-A customer support (closed on Thanksgiving and Christmas)  https://www.chick-fil-a.com/customer-support/who-we-are/our-restaurants/do-chick-fil-a-restaurants-celebrate-observances-and-appreciation-days
Chick-fil-A (each operator hires, trains and schedules the crew)  https://www.chick-fil-a.com/dei
Chick-fil-A press room, 16 September 2021 (Andrew Cathy chief executive from 1 November 2021)  https://www.chick-fil-a.com/press-room/andrew-truett-cathy-third-chief-executive-officer-of-chick-fil-a-inc

The founder, in his own words
QSR Magazine, "Remembering Truett Cathy", reprinting its 1997 interview (the $5,000, the 15%, the 50-50 split, the $30,000 guarantee, the $82,000 average, Sundays, staying private, 757 restaurants)  https://www.qsrmagazine.com/exclusives/remembering-truett-cathy

Reporting
Restaurant Business, April 2026 (sales up 5.2% to $23.9 billion; the average free-standing restaurant down 1.7%; 178 more restaurants; Texas)  https://www.restaurantbusinessonline.com/financing/chick-fil-unit-volumes-hit-ceiling
Restaurant Business, 2026 (13.2% a year over 20 years; 5.4% and 5.2%)  https://restaurantbusinessonline.com/financing/why-has-chick-fil-sales-growth-slowed
The Atlanta Journal-Constitution, 9 April 2026 (Placer.ai visit counts)  https://www.ajc.com/business/2026/04/chick-fil-a-grew-us-sales-to-nearly-24b-last-year
Fortune, 22 October 2026 (Sundays: the 2019 estimate of $1.2 billion, the $4 billion ceiling and its caveat, Andrew Cathy's comments, company revenue above $10.3 billion)  https://fortune.com/2026/10/22/chick-fil-a-ceo-andrew-cathy-sunday-closures-lost-sales/
QSR Magazine, QSR 50, 2026 edition (sales and restaurant counts: McDonald's, Starbucks, Chick-fil-A, Popeyes, Raising Cane's)  https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/
QSR Magazine, 2023 (Chick-fil-A's own US sales figures from its disclosure document, including $12.2 billion in 2019; the $11.3 billion often quoted for 2019 was an earlier outside estimate)  https://www.qsrmagazine.com/fast-food/chick-fil-nearing-19-billion-sales
Nation's Restaurant News, 2026 (Popeyes down 0.5%, KFC down 4.6%)  https://www.nrn.com/top-500-restaurants/the-chicken-category-s-sales-slowed-last-year
Restaurant Dive, December 2025 (licensed campus counters average just under $1.4 million)  https://www.restaurantdive.com/news/chickfila-shifts-licensed-restaurants-owner-operator-model/807014/
Fox News Digital, September 2026 (operator Julian Good on the Founder Talk podcast: applicants, the wait, what happens when an operator retires. Andrew Cathy has since told Fortune about 150,000 apply a year; the film uses the operator's count)  https://www.foxnews.com/food-drink/chick-fil-a-one-americas-toughest-franchises-startup-cost-may-shock-you
Fortune, 4 February 2025, on The Wall Street Journal's reporting (drive-through share of sales, the Film Studies drones, Rockford)  https://fortune.com/2025/02/04/chick-fil-a-drones-game-beat-drive-through-order-record/
Fortune, 10 October 2022 (cars in line: 4.74 at Chick-fil-A)  https://fortune.com/2022/10/10/study-ranks-fast-food-chain-drive-thrus-heres-who-came-out-on-top/
QSR Magazine, Drive-Thru Report 2023 (friendliness: 91%)  https://www.qsrmagazine.com/story/chick-fil-a-has-the-busiest-drive-thru-in-america/
Market Briefs and other summaries of the 2026 filing (revenue up 14% to $10.3 billion; net income $1.05 billion)
Franchise Investor Data (one outside reading of the filing: $4.7 billion in fees and profit share, $1.7 billion in rent; the $200,000 to $300,000 range for operators)  https://franchiseinvestordata.com/news/chick-fil-a-selection-rate-operator-salary/

History
The Atlanta Journal-Constitution, Truett Cathy timeline (1946, the first day's $58.20, 1949, 1951, 1963, 2013)  https://www.ajc.com/business/truett-cathy-through-the-years/z1EU28H93jMh6wfdIcjzbJ/
Fox 5 Atlanta, citing the Georgia Historical Society (10 stools and 4 booths, the Ford plant, 1964, Doris Williams, 1993)  https://www.fox5atlanta.com/news/the-history-of-chick-fil-a-from-small-diner-to-fast-food-giant-closed-on-sunday
New Georgia Encyclopedia (1982, the headquarters, nuggets, 36%, the Astrodome, the cows, scholarships)  https://www.georgiaencyclopedia.org/articles/business-economy/chick-fil-a/
Atlanta History Center (North Druid Hills Road, 1986)

McDonald's figures are those of our McDonald's film: Form 10-K for 2025, the 2026 franchise disclosure document and the QSR 50.

Our own arithmetic and assumptions, marked on screen
1 in 500 (200 out of 100,000). About 310 days open (365, less 52 Sundays, Thanksgiving and Christmas). About $29,500 a day ($9.16M over 311 days) and $11,000 a day for McDonald's. The worked example: 20 cents of each dollar left after costs is our assumption; from it, $1.83M, less 15% of sales ($1.37M), leaves $458,000, or $229,000 each; 2.5 cents; 7 to 1; 1% of sales is $91,600. 43 cents ($10.3B of $23.9B) against 19 cents for McDonald's worldwide. $3.15M of company revenue per restaurant. "Everything else", $4.0B: $10.3B less $4.7B less $1.7B. Twenty years: $183M, $32M and $4.6M."""

# (what the picture shows, author and licence), in order of appearance
CREDITS = [
    ("Chick-fil-A, Fairlawn, Ohio", "Mark Turnauckas, CC BY-SA 3.0"), ("McDonald's, Savannah, Georgia", "Michael Rivera, CC BY-SA 4.0"), ("Closed sign", "Ivan Radic, CC BY 2.0"),
    ("Chick-fil-A interior, Cornelia, Georgia (four views)", "Harrison Keely, CC BY 4.0"), ("Chick-fil-A with red awnings", "Mr. Blue MauMau, CC BY 2.0"),
    ("Chick-fil-A, Cleveland, Tennessee", "Harrison Keely, CC BY 4.0"), ("Chick-fil-A, West St. Paul, Minnesota", "Tony Webster, CC BY 2.0"),
    ("Chick-fil-A, Panama City, Florida", "The Bushranger, CC BY-SA 4.0"), ("Meal on a table", "young shanahan, CC BY 2.0"),
    ("McDonald's sign, Brunswick, Georgia", "Michael Rivera, CC BY-SA 4.0"), ("McDonald's interior, Orlando, Florida", "Mx. Granger, CC0"),
    ("Atlanta skyline from Jackson Street Bridge", "Marc Merlin, CC BY-SA 4.0"), ("Chick-fil-A, Valdosta, Georgia", "Michael Rivera, CC BY-SA 3.0"),
    ("Chick-fil-A wall sign, Virginia", "m01229, CC BY 2.0"), ("Pickup painted with cow spots", "Jay Reed, CC BY-SA 2.0"),
    ("Chick-fil-A, Thomasville, Georgia", "The Bushranger, CC BY-SA 4.0"), ("Chicken nuggets (two photographs)", "Famartin, CC BY-SA 4.0"),
    ("Chick-fil-A, Griffin, Georgia", "Michael Rivera, CC BY-SA 4.0"), ("Signing a contract", "Blogtrepreneur, CC BY 2.0"), ("Atlanta from the air", "WMrapids, CC0"),
    ("Downtown Hapeville, Georgia", "Keizers, CC BY-SA 3.0"), ("The Dwarf House, Hapeville", "Nicolas Henderson, CC BY 2.0"), ("The Dwarf House door, Hapeville", "John Phelan, CC BY 4.0"),
    ("Forest Park, Georgia", "Thomson200, CC0"), ("Chicken sandwich", "J. Reed, CC BY-SA 2.0"), ("The Astrodome, Houston", "Carol M. Highsmith, Library of Congress, public domain"),
    ("Greenbriar Mall, Atlanta", "Clinton Steeds, CC BY 2.0"), ("Chick-fil-A, Valdosta Mall", "Michael Rivera, CC BY-SA 4.0"), ("Christiana Mall food court", "Dough4872, CC BY-SA 4.0"),
    ("Four chicken sandwiches", "Jackdude101, CC BY-SA 4.0"), ("Chick-fil-A headquarters entrance, Atlanta", "Mav, CC BY-SA 3.0"), ("Empty shopping mall", "Jacob, CC BY 2.0"),
    ("Double drive-through lanes", "Michael Rivera, CC BY-SA 4.0"), ("Chick-fil-A lorry", "Mav, CC BY-SA 3.0"), ("Chick-fil-A, Cornelia, Georgia (exterior)", "Harrison Keely, CC BY 4.0"),
    ("Chick-fil-A, Hillsboro, Oregon", "Kingofthedead, CC BY-SA 4.0"), ("Chick-fil-A, Manteca, California", "TaurusEmerald, CC BY-SA 4.0"),
    ("Chick-fil-A, Tallahassee, Florida", "Winnebaggo, CC0"), ("Camera drone", "Josh Sorenson, CC0"), ("Rockford, Illinois", "Alexbaumgarner, CC BY-SA 4.0"),
    ("Chick-fil-A, King of Prussia, Pennsylvania", "Dough4872, CC BY-SA 4.0"), ("Chick-fil-A, Cranberry Township, Pennsylvania", "v343790, CC BY 3.0"),
    ("Chick-fil-A, Shallotte, North Carolina", "DiscoA340, CC BY-SA 4.0"), ("Chick-fil-A, Cleveland County Mall, North Carolina", "Mike Kalasnik, CC BY-SA 2.0"),
    ("Chick-fil-A, Wilson, North Carolina", "DanTD, CC BY-SA 4.0"), ("Chick-fil-A, Yucaipa, California", "EnDeeDoubleYou, CC BY-SA 4.0"),
    ("University food court", "Tony Webster, CC BY 2.0"), ("Airport food court", "Jim.henderson, CC BY-SA 4.0"), ("Atlanta airport from the air", "formulanone, CC BY-SA 2.0"),
    ("Chick-fil-A, MiamiCentral Station, Miami", "Phillip Pessar, CC BY 2.0"), ("Atlanta skyline at night", "Joey Kyber, CC0"),
    ("Historical marker, Hapeville", "John Phelan, CC BY 4.0"), ("Chick-fil-A, Silver Spring, Maryland", "Farragutful, CC BY-SA 4.0"),
    ("Chick-fil-A, The Woodlands, Texas", "Social Woodlands, CC BY 2.0"), ("Chick-fil-A, Lake Park, Georgia", "Michael Rivera, CC BY-SA 4.0"),
    ("Chick-fil-A beside a road", "Corey Coyle, CC BY 3.0"), ("Tustin, California", "Nandaro, CC BY-SA 4.0"),
    ("Raising Cane's, Union Station, Washington, D.C.", "Harrison Keely, CC BY 4.0"), ("Chick-fil-A, Houston, Texas", "WhisperToMe, public domain"),
    ("Chick-fil-A sign, Lake City, Florida", "Michael Rivera, CC BY-SA 4.0"), ("Chick-fil-A, Salt Lake City, Utah", "Saalebaer, CC0"),
    ("Chick-fil-A, Bradenton, Florida", "Winnebaggo, CC BY-SA 4.0"),
]

THUMBS = [
    ("C01", "$10,000 to get in. You never own it.", "The restaurant at dusk. The whole film in eight words."),
    ("C02", "$9M in sales. You keep 2.5¢.", "Two figures side by side. The 2.5 cents is our worked example, as the film says."),
    ("C03", "Closed Sundays. $9M a year.", "The question everybody asks about the chain, next to the number that answers it."),
    ("C04", "You're not buying a business. You're buying a job.", "The sign against the sky. The film's verdict, for viewers who like to be told."),
    ("C05", "They own everything.", "The plot drawing from the film, all in red. The cleanest at small sizes, and a pair with the McDonald's film's M05."),
    ("C06", "1 in 500 gets a Chick-fil-A", "The dots from the film. One big number. It rests on one operator's count, as the film says; the chief executive has since told Fortune about 150,000 apply a year, so if anyone questions it in the comments, the sources reply covers it."),
]
THUMB_NOTE = "Start with C01 or C05. If you use Studio's \"Test and compare\", run C01, C05 and C06 together: a photograph with a sentence, a drawing, and a number. Never pair a thumbnail with the title that says the same words."

END_SCREEN = "The last shot (the restaurant at dusk, with the film's title under it) holds for about 9 seconds after the last word. Add the end screen over those seconds: the McDonald's film as the video on the left half, and the Subscribe button under it. The lit sign sits on the left of the building and the title along the bottom, so keep both elements in the upper two thirds."
CARDS = "One card, pointing to the McDonald's film, at about 18:00 (\"So put the two deals side by side\"). On the McDonald's film, add a card to this one at its Chick-fil-A chapter (14:50)."

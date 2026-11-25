"""NomicsTube (working name: Economics of X; the git branches and the skill keep that name).
Words for the upload kit of "The Economics of Owning a McDonald's" (20-minute cut) and for the channel page.
Edit here, then run engine/kit4.py."""

CHANNEL = 'NomicsTube'
GIT_MASTER = 'https://github.com/giovcristiano/video-assets/tree/economics-of-x-masters'
GIT_KIT = 'https://github.com/giovcristiano/video-assets/tree/economics-of-x-kit'
MASTER_NAME = 'The-Economics-of-Owning-a-McDonalds_1080p.mp4'

TITLES = [
    ('A', "Why Owning a McDonald's Won't Make You Rich",
     "Says the opposite of what most people assume, in plain words. Pairs best with a thumbnail that shows a number (M01, M04 or M06), so title and picture do not repeat each other."),
    ('B', "The Economics of Owning a McDonald's",
     "The series format. Clear, searchable, and it sets up every later film as \"The Economics of ...\". Pairs with M02, M03 or M05."),
    ('C', "McDonald's Makes More From Rent Than From Royalties",
     "The single most surprising fact in the film ($10.4 billion in rent against $6.0 billion in royalties in 2025). Pairs with M02 or M05."),
]
SPARES = ["You Don't Own the Building: Inside a McDonald's Franchise", "McDonald's Is Your Landlord: The Real Franchise Math"]

HOOK = """A McDonald's in America sells about $4 million a year. So why does one restaurant rarely make its owner rich?

We follow a single dollar from the counter to the owner's pocket: food, crew, rent, royalties, the loan, and what is left. Then the parts that never make the brochure. Who owns the land. Who sets the rules. What a $20 minimum wage did in California. Why franchisees first voted against the $5 meal. How Chick-fil-A runs the opposite deal. And what one restaurant sends McDonald's over 20 years.

Every figure comes from McDonald's own filings, its franchise disclosure document, or named reporting. Where a number is our own arithmetic, the film says so on screen."""

CHAPTERS = [   # (first line id or seconds, title)
    (0, 'A $4 million restaurant'),
    (15, 'What it costs to get the keys'),
    (26, 'Royalties, advertising and rent'),
    (48, "McDonald's real business"),
    (70, 'Follow one dollar'),
    (103, "Paying McDonald's"),
    (126, 'What comes out of your share'),
    (153, 'Why franchisees own nine'),
    ('y01', 'Who wrote the rules'),
    ('z01', 'The machine today'),
    ('r01', "One restaurant's rent"),
    ('w01', 'Why owners still sign up'),
    ('a01', 'Getting the keys'),
    ('b01', 'When the rules change'),
    ('c01', 'The top of the ladder'),
    ('e01', 'Nobody owns the average restaurant'),
    ('f01', 'The small print behind the 25 cents'),
    ('g01', 'The loan'),
    ('h01', 'The crew, and the $20 wage'),
    ('i01', "What an owner can't control"),
    ('j01', 'The opposite deal: Chick-fil-A'),
    ('k01', 'Wall Street wanted the land'),
    ('l01', 'A bad year'),
    ('m01', 'Twenty years, added up'),
    ('d01', 'So, is it a good business?'),
]

SOURCES_PROSE = """McDonald's Corporation annual report (Form 10-K) for 2025, and its 2015 and 2020 filings. McDonald's USA franchise disclosure document, 2026 (Items 7, 19 and 20). McDonald's franchising pages and its June 2022 message to franchisees. Arcos Dorados annual report (Form 20-F) for 2025. QSR Magazine's QSR 50. Reporting by Nation's Restaurant News, Restaurant Business, Bloomberg, CNBC, Fortune, CNN, NPR, CBS News, the Associated Press and The Wall Street Journal (as cited by Fortune). John F. Love, "McDonald's: Behind the Arches". The full list, with links, is in the pinned comment."""

ABOUT = """One business per film. Where the money comes from, where it goes, and who keeps it.
Narrated with an AI voice. Researched, written and produced with Claude, an AI model made by Anthropic."""

DISCLAIMER = """DISCLAIMER: NomicsTube is an independent channel. It is not affiliated with, sponsored or endorsed by McDonald's Corporation, Chick-fil-A or any other company named. Names and logos belong to their owners. The loan example and the 20-year totals are simple illustrations at today's averages, not forecasts. This video is for information and entertainment, not financial advice."""

CTA = "Subscribe for the next one, and tell me in the comments which business I should break down next."
HASHTAGS = '#mcdonalds #franchise #economics'

TAGS = ["mcdonalds franchise", "owning a mcdonalds", "mcdonalds franchise cost", "mcdonalds franchise profit", "how much do mcdonalds owners make",
        "mcdonalds business model", "mcdonalds real estate", "mcdonalds rent", "mcdonalds royalties", "franchise economics", "ray kroc", "harry sonneborn",
        "chick-fil-a franchise", "franchise disclosure document", "fast food business", "business explained", "economics explained", "nomicstube"]

PINNED = """After seeing the numbers, would you still buy a McDonald's franchise? Yes or no, and why?

And tell me which business I should break down next."""

SOURCES_FULL = """Sources (full list with links):

McDonald's own documents
McDonald's Corporation, Form 10-K for 2025 (restaurant counts, rent and royalties, land and buildings, company-operated costs, net income)  https://www.sec.gov/Archives/edgar/data/63908/000006390826000035/mcd-20251231.htm
McDonald's USA, franchise disclosure document, 2026: Items 7, 19 and 20 (average, median, highest and lowest sales; the example at $3.4M of sales; what the 25 cents leaves out; effective rent range; 13,062 franchised restaurants), read through Franchise Chatter's review  https://www.franchisechatter.com/2026/10/11/mcdonalds-franchise-review-2026-costs-fees-news-average-revenues-and-or-profits/
McDonald's USA, the cost of franchise ownership  https://www.mcdonalds.com/us/en-us/us-franchising/costs.html
McDonald's Canada, the financials (25% and 40% down, seven years to repay)  https://www.mcdonalds.com/ca/en-ca/about-us/franchising/the-financials.html
McDonald's USA, training (12 to 18 months)  https://mcdonalds.com/us/en-us/about-us/franchising/training-services.html
Joe Erlinger, message to the US system, 23 June 2022 ("earned, not given")  https://corporate.mcdonalds.com/corpmcd/our-stories/article/MCD-Journey.html
McDonald's Form 8-K, November 2015 (refranchising about 4,000 restaurants, 95% franchised goal)  https://www.sec.gov/Archives/edgar/data/0000063908/000006390815000086/form8kmainbody.htm
McDonald's supplemental information, third quarter 2020 (about $1 billion of rent and royalties deferred, and when it was collected)  https://www.sec.gov/Archives/edgar/data/63908/000006390820000074/exhibit992-9302020.htm
McDonald's 2020 letter from the CEO (record average US franchisee cash flow)  https://corporate.mcdonalds.com/content/dam/sites/corp/nfl/pdf/2020%20Letter%20From%20CEO.pdf
McDonald's dividend release, 17 September 2026 (50th consecutive yearly increase)  https://corporate.mcdonalds.com/content/dam/sites/corp/nfl/pdf/MCD%20-%20Q4%2726%20Dividend%20Release.pdf
Arcos Dorados Holdings, Form 20-F for 2025 and press release of 19 March 2026

Reporting
Nation's Restaurant News, November 2018 and 10 January 2019 (remodel costs, the National Owners Association and its email); 22 September 2023 (royalty rise)
Bloomberg, 23 September 2026 (the $8.5 billion franchisee support plan)
QSR Magazine, QSR 50, 2026 edition (sales per restaurant: McDonald's, Wendy's, Burger King, Chick-fil-A)
NPR, 1 April 2024 (California's $20 fast-food wage)  https://npr.org/2024/04/01/1241743207/california-fast-food-workers-20-minimum-wage-april
CBS News, April 2024 (553,000 workers; the $250,000 estimate from the Save Local Restaurants coalition, citing McDonald's owners' data)  https://www.cbsnews.com/news/california-fast-food-20-minimum-wage-law-prices
Yahoo Finance, 2024 (the state council that can raise the wage each year)  https://finance.yahoo.com/news/3-fast-food-restaurants-planning-225827599.html
Restaurant Business, 2021 (the $70 million technology fee dispute; "a rounding error")  https://www.restaurantbusinessonline.com/financing/mcdonalds-ceo-chris-kempczinski-says-company-expects-resolve-franchisee-dispute
CNBC, 2021 ($423 a month)  https://www.nbcnewyork.com/news/business/money-report/mcdonalds-franchisee-fight-over-tech-fees-could-wind-up-in-court/3067469/
Bloomberg, 30 June 2021 (fees cut by 62%)  https://www.bloomberg.com/news/articles/2021-06-30/mcdonald-s-trims-tech-fees-for-u-s-franchisees-calming-strains
Restaurant Business, May 2024 (owners first turned down the $5 meal)  https://www.restaurantbusinessonline.com/financing/mcdonalds-looking-boost-traffic-considers-5-value-meal
Fortune, 16 May 2024, citing The Wall Street Journal (Coca-Cola's $4.6 million)  https://fortune.com/2024/05/16/mcdonalds-value-meal-june-limited-time/
The Hustle (how the Chick-fil-A deal works)  https://thehustle.co/why-it-only-costs-10k-to-own-a-chick-fil-a-franchise
NerdWallet (Chick-fil-A: one restaurant, no sale, no inheritance)  https://www.nerdwallet.com/business/learn/chik-fil-a-franchise
Fox, 14 September 2026 (about 100,000 applicants, roughly 200 chosen)  https://www.fox5dc.com/news/chick-fil-a-is-one-americas-toughest-franchises-startup-cost-may-shock-you
Fortune, 10 November 2015 (rent up 26% from 2009 to 2014; no property spin-off)  https://fortune.com/2015/11/10/mcdonalds-real-estate/
Nation's Restaurant News, 10 November 2015 (why McDonald's kept the land)  https://nrn.com/corporate-news/mcdonald-s-plans-more-cost-cuts-refranchising
Bisnow, November 2015 (Easterbrook's words; Glenview's $20 billion)  https://www.bisnow.com/news/national/retail/mo-mcreit-this-time-mcdonalds-decides-against-reit-spinoff-52253
CNN Money, 10 November 2015 (about 80% franchised at the time)  https://money.cnn.com/2015/11/10/news/companies/mcdonalds-real-estate-reit-investor/index.html
Associated Press, November 2024 (the E. coli outbreak; $100 million, $65 million for franchisees)  https://abcnews.go.com/US/wireStory/mcdonalds-investing-100-million-bring-customers-back-after-115932555
Nation's Restaurant News, 18 November 2024 (104 people ill in 14 states)  https://nrn.com/fast-casual/mcdonald-s-is-spending-100-million-to-recover-from-its-e-coli-crisis
Quartz, November 2024 (Quarter Pounder pulled from about 20% of US restaurants)  https://qz.com/mcdonalds-100-million-e-coli-outbreak-rebuild-marketing-1851700892
CNN, February 2025 (US comparable sales down 1.4% in the fourth quarter of 2024)  https://www.wral.com/archive/21853120/

History
John F. Love, "McDonald's: Behind the Arches" (Sonneborn, Franchise Realty Corporation), through HowStuffWorks; American National Business Hall of Fame; Entrepreneur

Our own arithmetic, marked on screen
$11,000, $56,000 and under $3,000 a day (yearly sales divided by 365). The loan: $1,000,000 over 7 years at an assumed 8% is about $187,000 a year. Advertising: at least 4% of sales at about 13,000 restaurants averaging $4.06M is roughly $2 billion a year. Twenty years at today's numbers: $4M a year is $80M; 14% is about $11M; 4% is about $3M; 11% is about $9M."""

NEW_CREDITS = [   # in order of appearance, after the first 51 of the 10:40 cut
    ("Commerce, Texas", "Michael Barera, CC BY-SA 4.0"), ("Indiana, Pennsylvania", "Bonnachoven, CC0"), ("Brunswick, Georgia (sign)", "Michael Rivera, CC BY-SA 4.0"),
    ("McDouble", "Evan-Amos, CC BY-SA 3.0"), ("Madison Heights, Virginia", "Virginia Retail, CC BY 2.0"), ("Quitman, Georgia", "Michael Rivera, CC BY-SA 4.0"),
    ("Alexandria, Virginia (interior)", "Ser Amantio di Nicolao, CC BY-SA 4.0"), ("Pittsburgh, Pennsylvania (sign)", "Tony Webster, CC BY 2.0"), ("Cheeseburger", "Lombroso, CC0"),
    ("Adel, Georgia", "Michael Rivera, CC BY-SA 3.0"), ("Peru, Illinois", "Corey Coyle, CC BY 3.0"), ("Elko, Nevada (day)", "Famartin, CC BY-SA 4.0"),
    ("Woodmere, Ohio", "Mike Kalasnik, CC BY-SA 2.0"), ("Wildwood, New Jersey", "WhisperToMe, CC0"),
    ("Savannah, Georgia (walk-up window)", "Michael Rivera, CC BY-SA 4.0"), ("Restaurant with drive-thru, Michigan", "ajay_suresh, CC BY 2.0"), ("Blackshear, Georgia", "Michael Rivera, CC BY-SA 3.0"),
    ("Downey, California (arch)", "John Margolies, Library of Congress, public domain"), ("California State Capitol", "Quintin Soloviev, CC BY 4.0"),
    ("San Bernardino, California (museum sign)", "Marykdan, CC BY-SA 4.0"), ("Azusa, California", "John Margolies, Library of Congress, public domain"),
    ("Wells, Nevada", "Roc0ast3r, CC0"), ("Drive-thru menu board", "dankeck, CC0"),
    ("Franklin, North Carolina", "Harrison Keely, CC BY 4.0"), ("Asheville, North Carolina (sign at dusk)", "Sergiy Galyonkin, CC BY-SA 2.0"), ("Delivery truck, New York", "Jim.henderson, CC BY-SA 4.0"),
    ("Card reader", "Brian Katt, CC BY-SA 3.0"), ("Wauwatosa, Wisconsin", "inasweater, CC0"), ("Durham, North Carolina", "Ildar Sagdejev (Specious), CC BY-SA 4.0"),
    ("Bethlehem, Pennsylvania", "Mr. Matté, CC BY 4.0"), ("Restaurant with promotion banner, New York State", "Random Retail, CC BY 2.0"), ("Chicago, Illinois", "Ken Lund, CC BY-SA 2.0"),
    ("Jamestown, New York", "Random Retail, CC BY 2.0"), ("Window sign", "EvanTech10, CC BY-SA 4.0"), ("Roadside sign with offer", "Ewkada, CC0"), ("DeWitt, New York (drive-thru sign)", "Andre Carrotflower, CC BY-SA 4.0"),
    ("Chick-fil-A", "Mr. Blue MauMau, CC BY 2.0"), ("Chick-fil-A, Cornelia, Georgia", "Harrison Keely, CC BY 4.0"), ("Chick-fil-A, Cleveland, Tennessee", "Harrison Keely, CC BY 4.0"),
    ("Chick-fil-A, Cornelia, Georgia (second view)", "Harrison Keely, CC BY 4.0"),
    ("Restaurant across a field, Wisconsin", "Corey Coyle, CC BY 3.0"), ("Wall Street sign", "Alex Proimos, CC BY 2.0"), ("Oak Brook, Illinois, from the air", "Payton Chung, CC BY 2.0"),
    ("Largo, Florida", "Philipp Michel Reichold, CC BY 4.0"), ("New York Stock Exchange (Broad Street front)", "Jakub Hałun, CC BY 4.0"),
    ("Carroll, Ohio", "dankeck, CC0"), ("Quarter Pounder with Cheese", "Evan-Amos, CC0"), ("Pittsfield Township, Michigan", "Dwight Burdette, CC BY 3.0"), ("Elko, Nevada (night)", "Famartin, CC BY-SA 4.0"),
    ("Chantilly, Virginia", "Famartin, CC BY-SA 4.0"), ("Auburn, Washington", "Senapa, CC BY-SA 4.0"), ("Mount Ephraim, New Jersey", "Famartin, CC BY-SA 4.0"),
    ("Ludlow, Massachusetts", "Kenneth C. Zirkel, CC BY-SA 4.0"), ("Table and chairs", "Ser Amantio di Nicolao, CC BY-SA 4.0"), ("Restaurant at night", "Anthony92931, CC BY-SA 3.0"),
]

SETTINGS = [
    ("Audience", "No, it's not made for kids"),
    ("Age restriction", "No, don't restrict my video to viewers over 18"),
    ("Paid promotion", "Leave unticked (nobody paid for this video)"),
    ("Altered content", "No. Nothing real was altered: no real person is shown saying or doing something they did not, and every photograph is real. An AI narrator reading an original script is new content, not altered content."),
    ("Automatic chapters", "Leave on. The chapters in the description are used."),
    ("Featured places / automatic concepts", "Leave as they are"),
    ("Language and captions certification", "Video language: English. Caption certification: \"This content has never aired on television in the U.S.\""),
    ("Title and description language", "English"),
    ("Recording date and location", "Leave empty"),
    ("Licence", "Standard YouTube Licence. Allow embedding: on. Publish to subscriptions feed and notify subscribers: on."),
    ("Shorts remixing", "Allow video and audio remixing (lets people make Shorts that link back to the film)"),
    ("Category", "Education"),
    ("Comments and ratings", "Comments on, \"Hold potentially inappropriate comments for review\". Sort by: Top. Show how many viewers like this video: on."),
]

THUMBS = [
    ("M01", "$4M in sales. 11¢ is yours.", "The arch at night. The whole film in six words."),
    ("M02", "You don't own the building.", "The sign at dusk. The line most viewers have never heard."),
    ("M03", "The landlord always wins.", "The fries. Points at the ending without giving the number away."),
    ("M04", "$4,000,000 in sales. You keep $450,000.", "The oldest McDonald's still open. Two real figures side by side."),
    ("M05", "They own the land.", "The plot drawing from the film. The cleanest at small sizes."),
    ("M06", "11¢ of every dollar is yours", "The carton from minute two. One big number."),
]
THUMB_NOTE = "Start with M01 or M02. If you use Studio's \"Test and compare\", run M01, M02 and M05 together: a number, a sentence and a drawing. Never pair a thumbnail with the title that says the same words."

END_SCREEN = "The last shot (the sign at dusk, with the film's title under it) holds for about 10 seconds. Add the end screen over those 10 seconds: one \"Best for viewer\" video on the left half, and the Subscribe button under it. The sign sits on the right and the title along the bottom, so keep both elements in the upper left."
CARDS = "None for the first film. When a second film is out, add one card to it near 15:40 (the Wall Street chapter)."

CHANNEL_PAGE = dict(
    name='NomicsTube',
    handle='@NomicsTube (or the nearest free handle, such as @NomicsTubeTV)',
    descA="""Every business has a number that explains it.

A McDonald's sells about $4 million a year, and the owner keeps around 11 cents of each dollar. That one number tells you who is really making the money.

That is what NomicsTube does. One business per film. I follow the money from the customer's hand to whoever ends up keeping it: the costs, the fees, the rent, the loan, and what is left.

No guesswork. The figures come from annual reports, franchise documents and named reporting, and every source is listed under the film. If a number is my own arithmetic, I say so.

Subscribe, and tell me in the comments which business you want opened up next.""",
    descB="""One business per film. Where the money comes from, where it goes, and who keeps it.

NomicsTube follows a single dollar through a business you already know: the costs, the fees, the rent, and what is left for the owner. Every figure comes from filings, franchise documents or named reporting, shown on screen.

New films as they are finished. Subscribe, and tell us which business to break down next.""",
    keywords='economics explained, business explained, franchise economics, how businesses make money, business model, unit economics, McDonald\'s franchise, company breakdown, "economics of"',
    defaults="""Photo credits upon request.

ABOUT NOMICSTUBE
One business per film. Where the money comes from, where it goes, and who keeps it.
Narrated with an AI voice. Researched, written and produced with Claude, an AI model made by Anthropic.

DISCLAIMER: NomicsTube is an independent channel, not affiliated with, sponsored or endorsed by any company named. Names and logos belong to their owners. This video is for information and entertainment, not financial advice.

Subscribe for the next one, and tell me in the comments which business I should break down next.""",
    setup=[
        ("Profile picture", "NomicsTube_profile_picture_800.png (the ink N on marker yellow)"),
        ("Banner", "NomicsTube_banner_2560x1440.jpg. The words sit inside the safe area for phones."),
        ("Video watermark", "NomicsTube_watermark_300.png. Display time: entire video."),
        ("Channel description", "Version A (first person) or version B (shorter), below."),
        ("Channel keywords", "Below. Paste as one line."),
        ("Upload defaults", "Category: Education. Language: English. Comments: hold potentially inappropriate. Description: the default block below."),
        ("Country of residence", "Australia"),
    ],
    plan="Five films are finished: McDonald's, Chick-fil-A, 7-Eleven, Hampton Inn and Subway. Publish them in that order, about a week apart: each points to the others with cards and an end screen. Keep the title format so the channel reads as a series: \"The Economics of ...\" a Costco, an airline seat, a cinema, a petrol station, a vending machine. Pick the one with the best single number first.",
)

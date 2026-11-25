# Sources: The Economics of Owning a Subway (film 5, key `sub`)

Researched 25 Nov 2026. Line ids are from `engine/sub_script.py`. "Secondary" = read through a report or summary, not the original document.

## Size, sales, closures
- 18,773 US Subways at the end of 2025; 22,190 at the start of 2021 (FDD data): Restaurant Dive, "Subway closes 3K units since 2021" https://restaurantdive.com/news/subway-closes-3k-units-since-2021/819216/ (a02, i07)
- Net 729 US closures in 2025, steepest since 2021; 499 openings; about 800 temporarily closed at 31 Dec 2025; more than half of openings were previously shuttered units; net income $688M (2025), $397M (2024), $15M (2023): Restaurant Dive via Yahoo https://finance.yahoo.com/markets/stocks/articles/subway-closed-least-729-stores-105300180.html ; FOX Business https://www.foxbusiness.com/lifestyle/subway-us-store-closures-franchise-decline and FOX TV station copies (a06, a08, a09, i09, i10, m04)
- 10th straight year of decline; "rightsizing": The Independent via Yahoo https://finance.yahoo.com/markets/stocks/articles/subway-closed-729-stores-last-160512387.html ; Entrepreneur, 4 May 2026 (still leads US by store count, ahead of Starbucks and McDonald's) https://www.entrepreneur.com/buying-a-franchise/subway-closes-729-more-stores-executives-finding-the-right-locations (a01, a03, a07, i11)
- Average unit volume about $500,000 (Circana estimate): Restaurant Dive / FOX (a04); $490,000 in 2024 (record), $481,000 in 2012, $667,983 if 2012 had kept pace with inflation; lower than all but 19 chains in the Technomic Top 500: Restaurant Business, "Subway closed more restaurants last year" https://www.restaurantbusinessonline.com/financing/subway-closed-more-restaurants-last-year (i03 to i05, o05)
- Peak about 27,100 US restaurants in 2015; 19,502 at end of 2024; Starbucks just under 17,000 at end of 2024: Restaurant Business via FOX TV stations https://www.fox4news.com/news/subway-closed-600-locations-last-year-7600-since-2015-report (f11, i07, i10a)
- Nearly 45,000 locations worldwide at the 2016 peak; contracted about 10% in three years: Entrepreneur, May 2024 https://uk.entrepreneur.com/franchises/roark-capitals-96-billion-subway-acquisition-goes-through/473711 (f11)
- Franchisees close about 4% of US locations a year; revenue $925M (2025) vs $972M (2023); net income $689M (2025) vs $15.4M (2023); royalty revenue down 10% over two years; vendor rebates $44.7M (2021, 5.4% of revenue) and $136.5M (2025, 14.8%); debt $5.7B at end 2025 from two whole business securitizations used in the Roark acquisition; part of the price paid through an earn-out; royalty 8% or 10% depending on the agreement: Restaurant Business, "Subway's corporate profit has taken off under Roark Capital" https://www.restaurantbusinessonline.com/financing/subways-corporate-profit-has-taken-under-roark-capital (a08, c07, i08, l05, l07, l08, m02 to m09)
- Oversaturated markets and low AUV: Restaurant Dive (above) (i02)
- An average McDonald's sells about $4 million a year (our McDonald's film, `engine/script3.py` w03 and its sources) (a05: 4 million / 500,000 = 8, our arithmetic)
- A McDonald's costs "a million and a half dollars, or more" to get into (our McDonald's film, a08 of `script3.py`) (b04)

## Fees and the franchise
- Franchise fee $15,000; royalty 8%; advertising 4.5%; 20-year term: IFPG https://www.ifpg.org/top-franchises/subway ; Subway franchising FAQ ("pay 12.5% every week ... 8% ... royalties and 4.5% ... advertising") https://www.subway.com/en-KN/OwnAFranchise/FranchisingFAQs (b02, c02 to c04, c06a)
- 2026 FDD Item 7 initial investment $263,000 to $630,000 (traditional): secondary, VettedBiz https://www.vettedbiz.com/resources/subway-franchise and L'Express Franchise https://lexpress-franchise.com/en-us/franchise/subway/ (b03, v02). Earlier FDDs: $229,050 to $522,300 (Sharpsheets), $199,135 to $536,745 (2025).
- Weekly drafts: the FDD has franchisees "submit signed forms to allow us to deposit drafts against your bank account for the full amount of the weekly accruals of royalties, advertising fees...": quoted by StartupNation https://startupnation.com/start-your-business/whats-the-average-income-of-a-subway-restaurant-franchise-owner/ (c05)
- Typical royalty 5% among the 100 largest restaurant franchises; Subway 300 bp above average and above every primary competitor except Penn Station East Coast (2021): Restaurant Business https://www.restaurantbusinessonline.com/financing/subways-royalty-fees-place-it-among-countrys-most-expensive-franchises (c06, c07)
- "No fryer. No broiler." Subway franchise page https://swcms-w.subway.com/en-US/OwnAFranchise (b06, on screen)
- Formats from about 400 square feet; no fryers or grills: L'Express Franchise (citing the franchise website); Swoop Funding (b06, b08)
- Bread arrives frozen: The Week, 2016 https://theweek.com/speedreads/609395/after-lawsuit-subway-ensure-footlong-sandwiches-really-are-foot-long ; baked daily in store: Subway spokesman to Business Insider (Yahoo) https://news.yahoo.com/irish-supreme-court-ruled-subways-095036656.html ; cold assembly with a toaster oven: VettedBiz (b07)
- Non-traditional sites in 2011 (church in Buffalo, high school in Detroit, riverboat in Germany): WSJ via Consumerist https://consumerist.com/2011/03/08/subway-bigger-than-mcdonalds/ and NACS https://www.convenience.org/Media/Daily/ND0308111 (b11)

## Worked shop (d) and the co-op (q)
- 8 subs per labour hour is Subway's expectation; Minneapolis $5 turkey footlong: food $1.82, labour $1.99, royalties/ad $0.62, rent about 10% ($0.50), 7 cents left; roast beef food $2.84; typical store about $420,000 pre-pandemic: Restaurant Business, "Why Subway franchisees hate the $5 Footlong" (2020) https://restaurantbusinessonline.com/financing/why-subway-franchisees-hate-5-footlong (d06, h05 to h08)
- Food cost owner reports 26% to 33%, labour 19% to 28%: StartupNation community posts; Sharpsheets (secondary; used only to pick our assumptions) (d04, d07)
- Independent Purchasing Cooperative: franchisee-owned, incorporated 1996, formed with DeLuca, managed more than $5 billion a year (NRN Power List https://www.nrn.com/node/381345 ; Top Workplaces); every franchisee pays the same price per item (QSRweb https://www.qsrweb.com/articles/buying-in-numbers/) (q02 to q05)

## History
- 1965, DeLuca 17, $1,000 from Peter Buck, Pete's Super Submarines, Bridgeport, August 1965, 312 sandwiches at 49 to 69 cents, Subway name 1968, Doctor's Associates (Dr Buck + DeLuca's hope to be a doctor), 16 shops by 1974, first franchise Wallingford 1974: Subway history pages https://www.subway.com/en-us/aboutus/history , https://subway.com/en-ca/aboutus/history , https://www.subway.com/en-gb/aboutus/history/ , https://www.subway.com/en-fi/aboutus/history ; Wikipedia (Peter Buck, Fred DeLuca) (e01 to e10)
- "Pizza Marines", Wallingford about 30 miles from Bridgeport, first international franchise 1984 in Bahrain: Entrepreneur https://entrepreneur.com/article/313130 (e06, e10, e11)
- Development agents: best owners given development rights; fees cut; royalty raised to 8% so agents get part of the fee and one third of royalties: franchising.com excerpt "Subway: How Fred DeLuca Hit a Grand Slam" https://multiunit.franchising.com/articles/subway_how_fred_deluca_hit_a_grand_slam.html ; BDs sold franchises, inspected, trained, took one third of the 8%; Subway bought out more than a third of them: Restaurant Business https://www.restaurantbusinessonline.com/financing/subway-shifting-away-model-fueled-its-growth (f02 to f05, m06)
- Passed McDonald's in US units around 2002 (Salon; AOL, March 2011); 33,749 vs 32,737 at end of 2010: CNN Money https://money.cnn.com/2011/03/07/news/companies/subway_mcdonalds/ (f08, f09)

## The $5 footlong and the fights over price
- Stuart Frankel, two shops at either end of Jackson Memorial, weekend sag, $5 about a buck less, "I like round numbers": Bloomberg, "The Accidental Hero", Nov 2009 https://www.bloomberg.com/news/articles/2009-11-05/the-accidental-hero ; started 2004: FOX Business https://www.foxbusiness.com/features/a-subway-hero-the-creator-of-the-5-footlong (g02 to g05)
- Lines out the door; $3.8 billion in the year to August 2009, top 10 fast-food brand (NPD): NBC/AP https://www.nbcnews.com/id/wbna33724962 (g06, g10)
- National launch 22 March 2008: Tony Pace to NRN https://nrn.com/archive/subway (g07)
- Sales up 17% in 2008: CBS https://www.cbsnews.com/news/why-subways-5-footlong-dominates-fast-food-market (g09)
- 2017 $4.99 offer, franchisee pushback, CEO Greco ousted; 2020 2-for-$10 rescinded; Sub Club late 2025 changed in February: Restaurant Business https://www.restaurantbusinessonline.com/financing/can-subway-finally-strike-right-tone-value (h03, h11, h13, h14)
- Petition signed by almost 900 in 39 states; ingredients about $2, well over $4 a footlong (Keith Miller to the Washington Post): AJC https://www.ajc.com/business/subway-footlong-could-bankrupt-franchises-some-owners-warn/s8r3ZRfcBlFjRx3KdRqeCI ; Denver Post via PressReader (h03, h04)
- 2018: no longer required to run the $5 footlong: Palm Beach Post (USA Today interview with Trevor Haynes) https://pressreader.com/usa/the-palm-beach-post/20180912/281951723714219 (h04a)
- $6.99 any footlong from 26 Aug 2024; NAASF chairman Bill Mathis: "If your franchise agreement allows, DO NOT PARTICIPATE": RetailWire https://retailwire.com/subway-sandwich-deal-franchisees/ (h12)
- Sub Club: free footlong after buying three; now $2 off for every 400 points: Restaurant Dive https://restaurantdive.com/news/subway-closes-3k-units-since-2021/819216/ (h13, h14)

## Remodels
- Fresh Forward 2017 (digital menu boards, kiosks in some); Fresh Forward 2.0; NAASF arbitration backing: Restaurant Dive https://www.restaurantdive.com/news/subway-franchisee-association-pushes-back-remodels/760985/ (j02, j08)
- Keith Miller, July 2017: "How can a franchsiee [sic] pay for a $100,000 remodel when they make $30,000 in EBITDA?": NRN https://www.nrn.com/marketing/subway-unveils-fresh-forward-redesign (j04, j05; on screen without the typo is not allowed, so the screen shows the part after "pay for")
- Fresh Forward cut to $90,000 to $100,000; Fresh Start about $40,000: NRN https://www.nrn.com/quick-service/subway-s-ambitious-plan-calls-for-9-000-store-remodels-a-year (j03)
- CEO Chidsey: remodel or get out of the system; about half of 20,000 US locations remodeled: Restaurant Business https://www.restaurantbusinessonline.com/financing/subway-pushes-its-franchisees-remodel-their-restaurants ; "as of 2023": Restaurant Dive https://www.restaurantdive.com/news/subway-fresh-foward-2-globally-2025/732863/ (j06)
- Fresh Forward 2.0 rolling out globally in 2025: Subway newsroom, 12 Nov 2024 https://newsroom.subway.com/2024-11-12-Subway-Unveils-New-Global-Restaurant-Design (j07)
- At least $100,000 per store without a guaranteed return (NAASF): restaurantassociation.com summary of Restaurant Dive, Sept 2025 (j09); deadlines extended from seven to ten years: 1851 Franchise https://1851franchise.com/subway-franchisees-resist-expensive-remodel-directives-2730349 (j10)

## The bread and the inch
- 2013 Australian teenager, 11-inch footlong; 2016 settlement with measuring tools: CBS https://www.cbsnews.com/news/subway-to-ensure-footlongs-measure-up-after-lawsuit ; NRN https://www.nrn.com/quick-service/subway-gives-an-inch-in-lawsuit-settlement (k02, k03)
- Appeals court threw the settlement out as doing nothing meaningful for consumers: FindLaw https://www.findlaw.com/?p=58428 (k04)
- Irish Supreme Court, 29 Sept 2020, Bookfinders Ltd v Revenue Commissioners: sugar 10% of flour weight vs 2%; not a staple food so not zero-rated: Library of Congress blog https://blogs.loc.gov/law/2020/12/irish-supreme-court-rules-subway-serves-freshly-baked-cake/ ; Jurist https://www.jurist.org/news/2020/10/ireland-supreme-court-subway-sandwich-bread-too-sugary-to-be-bread ; NPR https://www.npr.org/2020/10/01/919189045/for-subway-a-ruling-not-so-sweet-irish-court-says-its-bread-isnt-bread (k05 to k09)

## The sale
- DeLuca 1947 to 2015 (67); Buck 1930 to 2021 (90): Wikipedia; CBS (l01, l02)
- Buck and DeLuca sole shareholders until DeLuca's death; sale process from early 2023: CSP https://www.cspdailynews.com/financing/subway-completes-its-sale-roark-capital (l02, l03)
- Roark completed purchase 30 April 2024; first ownership change since founding; Roark backs Inspire (Arby's, Buffalo Wild Wings, Sonic, Dunkin', Baskin-Robbins, Jimmy John's): NRN https://www.nrn.com/quick-service/roark-capital-completes-its-purchase-of-subway ; Subway newsroom https://newsroom.subway.com/2024-04-30-Subway-R-Sale-to-Roark-is-Complete (l04 to l06)
- About $9.6B reported by the WSJ: Food Business News https://www.foodbusinessnews.net/articles/26004-roark-capital-completes-deal-for-subway ; FTC review delayed it: Entrepreneur https://www.entrepreneur.com/franchises/roark-capitals-96-billion-subway-acquisition-goes-through/473711 ; rival TDR Capital and Sycamore group also bid more than $9B (Reuters): FOX TV stations (l04a, l05)

## Abroad
- June 2023 master franchise with Shanghai Fu-Rui-Shi: nearly 4,000 restaurants in mainland China over 20 years, more than seven times the footprint; 13th agreement in two years, 9,000+ commitments; Asia Pacific from about 3,500 to more than 6,000 in five years: NRN https://www.nrn.com/quick-service/subway-signs-master-franchise-agreement-for-mainland-china ; Subway newsroom (n02, n05, n05a)
- About 500 in mainland China at the time: Quartz https://qz.com/subway-plans-to-open-4-000-new-locations-in-china-1850510291 (n03)
- 1,000th store in China, Shanghai, 2025: Shanghai government site https://english.shanghai.gov.cn/en-BusinessEnvironmentInvestorVoices/20250811/de2a24c81c8544c591823421e73cba79.html (n06)
- About 37,000 restaurants in 100+ countries: Subway / Meat+Poultry 2023 to 2025 (n07)

## The fair side
- Deli slicers in 20,000 US restaurants, one every five minutes over nine months, more than $80M, gifted: Subway newsroom, 5 July 2023 https://newsroom.subway.com/2023-07-05-Subway-R-Elevates-Menu-with-New-Freshly-Sliced-Meats-Highlighted-by-Four-New-Deli-Subs-Piled-High-with-More-Meat-and-Cheese ; $6,000 each (CNN via Entrepreneur) https://entrepreneur.com/business-news/subway-is-introducing-deli-meat-slicers-nixing-pre-sliced/444708 ; franchisee concerns (NAASF chair to Restaurant Business): Yahoo https://www.yahoo.com/lifestyle/subway-franchisees-6-000-meat-045045710.html ; Subway says slicers improve perception and taste: FOX Business (o02 to o04)
- Value menu of 15 items under $5 (2026): The Independent; Restaurant Business (o05)
- Shift to multi-unit operators since 2022: Restaurant Dive (o07)

## Our own arithmetic (marked on screen)
- The worked shop: $500,000 a year (the Circana estimate, rounded); Subway 12.5% = $62,500; food and paper 30%, wages 27%, rent 10%, everything else 10% (our assumptions inside the reported ranges); about 10.5% left, "about 50,000". On a 12-inch footlong: 1.5, 3.6, 3.24, 1.2, 1.2 and about 1.26 inches.
- Line d10a ("That's about 1,370 dollars a day") was voiced but is DROPPED from the film: after d10 it would read as Subway's take (62,500 / 365 is about 171), while 1,370 is the shop's sales. Caught after voicing; the line is simply left out of the timeline.
- 27,100 - 18,773 = 8,327, "more than 8,000 fewer".
- $4 million / $500,000 = 8 (a05).

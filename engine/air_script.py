"""The Economics of Owning an Airline (NomicsTube, film 9, key `air`, photo prefix `al_`), 27 Nov 2026.
(id, text) lines; chapter = first letter. Running this file writes air/vo/take<n>.txt. Sources: docs/sources_air.md."""
S = [
 # a: cold open
 ('a01', "The average ticket for a flight inside America costs 387 dollars."),
 ('a02', "Out of that, the airline keeps about nine."),
 ('a03', "Last year, America's passenger airlines took in more than 250 billion dollars."),
 ('a04', "And kept two and a half cents of each one."),
 ('a05', "Since 1978, American airlines have filed for bankruptcy more than 200 times."),
 ('a06', "And one of the most famous investors in the world once said that somebody should have shot down the Wright brothers."),
 ('a07', "So why does anyone still own one?"),
 ('a08', "Because the biggest airlines found something that pays better than flying."),
 ('a09', "Let's open the books."),
 # b: where the fare goes
 ('b01', "Start with where the money goes."),
 ('b02', "Last year, America's passenger airlines took in 252.6 billion dollars."),
 ('b03', "They spent 241.2 billion of it."),
 ('b03a', "Three quarters of the money came from fares. The rest from fees, cargo, and something we'll come to."),
 ('b04', "The biggest bill isn't fuel. It's people."),
 ('b05', "Pilots, flight attendants, mechanics, gate agents. 91 billion dollars. Almost 38 cents of every dollar."),
 ('b06', "Fuel took almost 17 more."),
 ('b07', "Last year, the airlines burned about 19 billion gallons of it. At about 2 dollars and 33 cents a gallon."),
 ('b07a', "That's about 44 billion dollars. Our arithmetic."),
 ('b08', "And they don't set that price. An oil market does."),
 ('b09', "After the planes, the airports, the maintenance and the tax, the industry's profit was 6 billion dollars."),
 ('b10', "A margin of 2.4 percent."),
 ('b11', "Put that against the average fare. 387 dollars in. About 9 dollars kept. Our arithmetic."),
 ('b12', "Around the world, the airlines' own trade group counts it the same way. About 9 dollars a passenger last year."),
 ('b12a', "For this year, its forecast is half that. 4 dollars and 50 cents."),
 ('b12b', "Less than the price of a sandwich at the airport."),
 # c: the plane
 ('c01', "Now look at the machine."),
 ('c02', "The last time Boeing published a price list, a 737 MAX 8 was 121.6 million dollars."),
 ('c03', "Airlines pay less than list. But nobody pays a little."),
 ('c04', "So a lot of them don't buy the plane at all."),
 ('c05', "About 53 percent of the world's airliners are leased."),
 ('c06', "A new 737 rents for about 400,000 dollars a month."),
 ('c06a', "That's about 13,000 dollars a day."),
 ('c07', "And that rent is due whether the plane is full, empty, or parked."),
 ('c08', "A plane only earns money in the air."),
 ('c08a', "So the airlines fly them as many hours as they can, with as many seats as they can fit."),
 # d: the seat
 ('d01', "So everything comes down to the seat."),
 ('d02', "A seat on a flight that has left can never be sold again."),
 ('d03', "Last year, American airlines filled about 82 percent of them."),
 ('d04', "On a Southwest 737 with 175 seats, that's about 143 people. And 32 empty seats. Our arithmetic."),
 ('d05', "With a margin of two and a half percent, the profit on that flight is the last three or four passengers."),
 ('d06', "Which is why the seats got closer together."),
 ('d07', "The space between rows in economy used to be about 35 inches. Now it's about 31."),
 ('d08', "On Spirit, it was 28."),
 ('d09', "Every inch taken out of a row is a little more room for another one."),
 ('d09a', "Add six seats to a plane that flies 82 percent full, and that's five more fares. On every flight, every day."),
 # e: the fees
 ('e01', "Then the airlines found a second price."),
 ('e02', "May the 21st, 2008. Fuel is at a record. American Airlines announces a fee."),
 ('e03', "15 dollars, for your first checked bag."),
 ('e04', "Its rivals followed."),
 ('e05', "Last year, American airlines collected 7.4 billion dollars in bag fees."),
 ('e06', "That's more than the whole industry's profit."),
 ('e07', "Take the bag fees away, and the profit is gone."),
 ('e05a', "And the bag is only the start. A seat by the window. A place near the front of the line. A carry-on."),
 ('e05b', "About a quarter of what the airlines earn is no longer the fare."),
 ('e08', "For 17 years, one big airline refused. Southwest. Two bags, free, for everyone."),
 ('e09', "In March 2025, it gave in. Since May the 28th of that year, a first bag on Southwest costs 35 dollars."),
 ('e10', "The last holdout couldn't afford to hold out."),
 # f: the card
 ('f01', "But the bags aren't the real business."),
 ('f02', "This is."),
 ('f03', "An airline sells its miles to a bank. The bank hands them to you, every time you use the card."),
 ('f04', "The airline is paid when the card is swiped. Not when anyone flies."),
 ('f05', "Last year, American Express paid Delta 8.2 billion dollars."),
 ('f06', "Delta's target is 10 billion a year."),
 ('f06a', "That's 13 cents of every dollar Delta takes in. For flying nobody."),
 ('f07', "In 2020, United borrowed against its frequent flyer program. The program was valued at almost 22 billion dollars."),
 ('f08', "At the time, the airline itself was worth about 10 billion on the stock market."),
 ('f09', "The miles were worth more than the planes."),
 ('f09a', "American did the same sum. Its own program was valued at between 19 and a half and 31 and a half billion dollars."),
 ('f09b', "The whole airline, on the stock market, was worth less than 10."),
 ('f10', "One analyst worked out what's left without the loyalty money."),
 ('f11', "Delta's margin goes from ten and a half percent, to minus two and a half."),
 ('f12', "United's, from almost 9, to almost minus 2."),
 ('f13', "American's, from under 5, to minus 8."),
 ('f14', "On his numbers, the three biggest airlines in America lose money on flying."),
 # g: deregulation and bankruptcy
 ('g01', "It wasn't built to be like this."),
 ('g02', "Until 1978, the government decided where an airline could fly. And what it could charge."),
 ('g02a', "A federal board set the fares. An airline couldn't start a new route, or cut a price, without permission."),
 ('g02b', "It was hard to get rich. And almost impossible to go broke."),
 ('g03', "On October the 24th, 1978, the Airline Deregulation Act was signed."),
 ('g04', "Anyone could fly any route, at any price."),
 ('g05', "Fares fell. And the airlines started to fail."),
 ('g06', "The industry's own list counts 214 bankruptcy filings since then."),
 ('g06a', "By 2005, a government count had already reached 162."),
 ('g07', "Pan Am, in January 1991."),
 ('g07a', "Once the most famous airline in the world. It never flew again."),
 ('g08', "United, in December 2002."),
 ('g09', "Delta and Northwest. On the same day, in September 2005."),
 ('g10', "American, in November 2011."),
 ('g11', "Every one of the old giants has been through it."),
 # h: Buffett
 ('h01', "Warren Buffett watched all of it. In 2007, he wrote this to his shareholders."),
 ('h02', "If a farsighted capitalist had been present at Kitty Hawk, he would have done his successors a huge favor by shooting Orville down."),
 ('h03', "Then, years later, he bought into the four biggest airlines in America anyway."),
 ('h04', "In the spring of 2020, he sold all of it."),
 ('h04a', "And he said this."),
 ('h04b', "It turned out I was wrong about that business."),
 ('h05', "The world has changed for the airlines."),
 # i: 2020
 ('i01', "It had."),
 ('i02', "In 2019, American airlines carried almost 923 million passengers."),
 ('i03', "In 2020, 368 million."),
 ('i04', "The leases were still due. The planes still had to be maintained. The crews were still on the payroll."),
 ('i05', "The industry lost about 35 billion dollars that year."),
 ('i06', "And the government paid 54 billion dollars to keep airline workers on the payroll."),
 ('i06a', "The planes stayed on the ground. The paychecks kept coming."),
 # j: four airlines
 ('j01', "What came out the other side is a very small club."),
 ('j02', "Between 2008 and 2013, a string of mergers turned the big American airlines into four."),
 ('j03', "American. Delta. United. Southwest."),
 ('j04', "By 2013, those four carried about 85 percent of the country's passengers."),
 ('j04a', "Fewer airlines. Fuller planes."),
 ('j05', "And the club is hard to join."),
 ('j06', "In January 2024, a judge blocked JetBlue from buying Spirit."),
 ('j06a', "The judge found the deal would hurt the travelers who relied on Spirit's low fares."),
 ('j06b', "JetBlue had offered 3.8 billion dollars."),
 ('j07', "Ten months later, Spirit filed for bankruptcy. The next summer, it filed again."),
 ('j08', "On May the 2nd this year, it stopped flying."),
 ('j09', "The cheapest seats in America didn't make it."),
 # k: the front of the plane
 ('k01', "And the airlines that are doing well have stopped relying on those seats."),
 ('k02', "Last year, Delta took in 63 billion dollars."),
 ('k03', "The main cabin, the ordinary economy seat, was 23 billion of it. Barely more than a third."),
 ('k04', "Delta says 60 percent of its revenue now comes from somewhere else. Premium seats. The credit card. Cargo. Repairs for other airlines."),
 ('k04a', "At United, fuel is 21 percent of the costs, and labor 32 and a half. At American, labor is 33."),
 ('k04b', "The planes and the fuel cost every airline about the same. What differs is who's sitting at the front. And whose card is in their wallet."),
 ('k05', "And the people who work there know it. In 2023, Delta's pilots won a raise of 34 percent over four years."),
 ('k05a', "When an airline finally makes money, the people who fly the planes are first in line."),
 ('k06', "Labor is 30 percent of Delta's costs. Fuel is 17."),
 # v: verdict
 ('v01', "So, what does it take to own an airline?"),
 ('v02', "A machine that costs a hundred million dollars. Or 400,000 a month."),
 ('v03', "Fuel at a price you don't control."),
 ('v04', "A payroll that takes 38 cents of every dollar."),
 ('v05', "And a seat that is worth nothing the moment the door closes."),
 ('v06', "For all of that, about 9 dollars a passenger."),
 ('v07', "The ones that survive sell something else. A bag. A wider seat. And miles, to a bank."),
 ('v08', "The planes carry the passengers."),
 ('v09', "The credit card carries the airline."),
]
TAKES = {1: 'abc', 2: 'de', 3: 'fg', 4: 'hij', 5: 'kv'}

# --- extension to 20+ minutes (27 Nov 2026): new chapters go in before the verdict ---
from air_ext import EXT, EXT_TAKES
_iv = [i for i, (x, _) in enumerate(S) if x[0] == 'v'][0]
S[_iv:_iv] = EXT
TAKES.update(EXT_TAKES)

if __name__ == '__main__':
    import os
    out = '/tmp/nteco/air/vo'
    os.makedirs(out, exist_ok=True)
    ids = [i for i, _ in S]
    assert len(ids) == len(set(ids)), 'duplicate ids'
    tot = 0
    for n, chs in TAKES.items():
        lines = [t for i, t in S if i[0] in chs]
        txt = '\n'.join(lines)
        open(f'{out}/take{n}.txt', 'w').write(txt)
        tot += sum(len(t.split()) for t in lines)
        print(f'take {n} [{chs}] {len(lines)} lines {sum(len(t.split()) for t in lines)} words {len(txt)} chars')
    print('total', len(S), 'lines', tot, 'words')

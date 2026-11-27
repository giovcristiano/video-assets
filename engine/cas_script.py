"""The Economics of Owning a Casino (NomicsTube, film 8, key `cas`, photo prefix `cs_`), 27 Nov 2026.
(id, text) lines; chapter = first letter. Running this file writes cas/vo/take<n>.txt. Sources: docs/sources_cas.md."""
S = [
 # a: cold open
 ('a01', "Last year, the 51 biggest casinos on the Las Vegas Strip took in 21 billion dollars."),
 ('a02', "And when every bill was paid, they had 154 million left."),
 ('a03', "That's less than one cent of every dollar."),
 ('a04', "The house always wins."),
 ('a05', "So where did the money go?"),
 ('a06', "Here's the first surprise."),
 ('a07', "Only about a quarter of it came from gambling."),
 ('a08', "And the second."),
 ('a09', "Most of the famous casinos on the Strip don't own their own buildings."),
 ('a10', "Let's open the books."),
 # b: the edge
 ('b01', "Start with the part everyone knows."),
 ('b02', "Every game in the building is built so the house wins a little, every time."),
 ('b02a', "Take roulette. An American wheel has 38 pockets. Pick the right one, and you're paid 35 to 1."),
 ('b02b', "A fair price would be 37 to 1. The missing two are the house's."),
 ('b03', "On a roulette wheel with two zeros, the house keeps 5.26 percent of every bet."),
 ('b04', "On blackjack, played perfectly, about half a percent."),
 ('b05', "On the pass line at craps, 1.41."),
 ('b05a', "On the banker bet at baccarat, 1.06."),
 ('b06', "It sounds like nothing."),
 ('b07', "But nobody bets once."),
 ('b08', "You win, you bet again. You lose, you bet again. And the edge is taken every time."),
 ('b09', "So look at what the tables actually kept. Last year, Nevada's roulette tables held 19 percent of the money players put down."),
 ('b10', "Blackjack, almost 13."),
 ('b10a', "Across every table in Nevada, the house kept more than 14 percent. 5.08 billion dollars."),
 ('b11', "The edge is the price of one bet. The hold is the price of an evening."),
 # c: the machines
 ('c01', "But the tables aren't the real engine."),
 ('c02', "The Strip has about 35,000 slot machines."),
 ('c03', "Last year, they won 4.95 billion dollars. More than every table game put together."),
 ('c03a', "The tables on the Strip won 3.87 billion. And 1.41 billion of that came from a single game. Baccarat."),
 ('c04', "For the machines, that's about 385 dollars each, every single day. Our arithmetic."),
 ('c05', "By one estimate, a new machine costs somewhere between 14 and 18 thousand dollars."),
 ('c06', "So it can win back its own price in under two months."),
 ('c06a', "Across the whole state, it's the same story. 126,000 machines. 10.7 billion dollars. More than twice what the tables won."),
 ('c07', "And here's the part most players never notice."),
 ('c08', "The cheaper the machine, the more it keeps."),
 ('c09', "On the Strip last year, dollar slots held about seven and a half percent."),
 ('c10', "Penny slots held almost 11."),
 ('c10a', "Across Nevada, the gap is just as wide. Dollar machines kept 6.4 percent. Penny machines, 9.1."),
 ('c11', "The smallest bets pay the highest price."),
 # d: only a quarter
 ('d01', "And still, gambling is the smaller part of the business."),
 ('d02', "On the Strip last year, gaming was 26 percent of the revenue."),
 ('d03', "Rooms were 33 and a half."),
 ('d04', "Food, almost 19. Drinks, seven and a half. Everything else, about 14."),
 ('d05', "The rooms now earn more than the casino floor."),
 ('d05a', "Each of those 51 casinos took in an average of 413 million dollars. More than a million dollars a day."),
 ('d05b', "And three quarters of it had nothing to do with a bet."),
 ('d06', "It wasn't always like that. In 1998, gambling was still just over half of the Strip's revenue."),
 ('d07', "The next year, it slipped below. And it never came back."),
 ('d08', "MGM says it in its own annual report."),
 ('d09', "Over half of the net revenue from our Las Vegas Strip Resorts is typically derived from non-gaming operations."),
 ('d10', "The average room on the Strip went for 250 dollars a night. And 89 percent of them were full."),
 ('d11', "A casino today is a hotel, with a casino in the lobby."),
 # e: comps
 ('e01', "And a lot of the gambling money is handed straight back."),
 ('e02', "The free room. The free dinner. The free drinks at the table."),
 ('e03', "Casinos call them comps."),
 ('e04', "On the Strip last year, comps came to almost 39 percent of gaming revenue."),
 ('e05', "1.7 billion dollars of it was free rooms."),
 ('e05a', "That's why the two famous numbers disagree. Count the comps as gambling money, and the casino floor is about a third of the Strip's revenue. Take them out, and it's a quarter."),
 ('e06', "The house wins the money. Then spends a large part of it bringing you back."),
 # f: the landlord
 ('f01', "Now the second surprise."),
 ('f02', "Walk into the MGM Grand. Or Caesars Palace. Or the Venetian. Or the Bellagio."),
 ('f03', "The company running the casino doesn't own the building."),
 ('f04', "Over the last few years, the big operators sold their real estate. And rented it back."),
 ('f05', "In 2019, the Bellagio went for 4.25 billion dollars."),
 ('f06', "In 2022, the land and buildings of the Venetian went for 4 billion."),
 ('f07', "The buyer in that deal is a landlord called VICI. It owns Caesars Palace, the MGM Grand and the Venetian."),
 ('f08', "This year, it expects about 1.3 billion dollars in rent from Caesars. And 1.1 billion from MGM."),
 ('f08a', "Those two tenants are about 74 percent of everything VICI collects."),
 ('f09', "MGM's own filing puts its rent expense at 2.3 billion dollars a year."),
 ('f09a', "The Venetian's lease started at 250 million dollars a year."),
 ('f09b', "When MGM took over the Cosmopolitan, it paid 1.6 billion dollars for the business. And signed up for 200 million a year in rent on the building."),
 ('f10', "And these are triple net leases. The tenant pays the rent. And the taxes. And the insurance. And the repairs."),
 ('f11', "The casino takes the risk. The landlord takes the rent."),
 # g: the cost of a tower
 ('g01', "Why sell the building? Because building one costs a fortune."),
 ('g02', "Resorts World opened in 2021. It cost 4.3 billion dollars."),
 ('g03', "Fontainebleau opened in December 2023. 3.7 billion."),
 ('g04', "For that, it opened with 1,300 slot machines and 128 tables."),
 ('g04a', "At 385 dollars a day, those 1,300 machines would win about half a million dollars a day. Our arithmetic."),
 ('g04b', "Against a building that cost 3.7 billion."),
 ('g05', "And the money to build is borrowed."),
 ('g06', "Last year, the Strip's casinos paid 2.2 billion dollars in interest alone."),
 ('g07', "More than ten cents of every dollar they took in."),
 ('g08', "That is where the profit went."),
 # h: the state and the staff
 ('h01', "Then there's the state."),
 ('h02', "Nevada's top tax on gambling winnings is 6.75 percent."),
 ('h03', "With fees, the casinos paid about 10 percent of their gaming revenue."),
 ('h04', "That's why they're in Nevada. In Pennsylvania, the tax on slot machines is 54."),
 ('h05', "And then there are the people."),
 ('h06', "The Strip's casinos employ about 92,000 of them."),
 ('h06a', "By our arithmetic, payroll takes about a third of everything they earn."),
 ('h07', "In 2023, about 40,000 hotel workers won a 32 percent raise over five years."),
 ('h08', "Dealers, cleaners, cooks, security. A casino never closes."),
 # i: the year it closed
 ('i01', "Except once."),
 ('i02', "March 2020. Every casino in Nevada is ordered shut."),
 ('i03', "For 78 days, the Strip is dark."),
 ('i04', "That year, the Strip's gaming win fell 43 percent. To 3.7 billion dollars."),
 ('i04a', "Across all of Nevada, it fell by more than a third."),
 ('i05', "The rent was still due."),
 ('i05a', "So was the interest."),
 ('i06', "It came back. Last year, Nevada's casinos won a record 15.8 billion dollars."),
 ('i07', "But the visitors are slipping. Las Vegas had 38 and a half million of them last year. Seven and a half percent fewer than the year before."),
 ('i07a', "6 million of them came for a convention."),
 ('i08', "About 81 percent of them gambled. With an average budget of about 850 dollars."),
 # j: you don't have to go
 ('j01', "And you don't have to go to Las Vegas any more."),
 ('j02', "Last year, Americans bet almost 167 billion dollars on sports."),
 ('j03', "The sportsbooks kept about 17 billion of it."),
 ('j03a', "About 10 cents of every dollar bet. On a phone, with no building, no rooms and no free drinks."),
 ('j04', "Online casinos, legal in just seven states, won almost 11 billion more."),
 ('j05', "Tribal casinos won 46 billion. From 545 casinos, in 29 states."),
 ('j06', "The whole American commercial industry won almost 79 billion."),
 ('j07', "Nevada's 15.8 is about a fifth of that now."),
 ('j08', "So the Strip changed the odds."),
 ('j09', "By 2023, more than two thirds of its blackjack tables paid 6 to 5, instead of 3 to 2."),
 ('j09a', "Bet 10 dollars and get a blackjack, and you used to be paid 15. Now it's 12."),
 ('j10', "That one change adds about 1.4 points to the house edge."),
 ('j11', "And roulette wheels with a third zero went from a few in 2016, to 78 by 2022."),
 ('j11a', "A third zero lifts the house's edge from 5.26 percent to 7.69."),
 ('j12', "Fewer players. A bigger cut of each one."),
 # k: the fair version
 ('k01', "To be fair to the house, the Strip is the hard case."),
 ('k02', "Across all of Nevada, 305 casinos took in 30.8 billion dollars last year. And kept 1.7 billion."),
 ('k03', "About five and a half cents on the dollar."),
 ('k04', "And the chairman of one of the biggest Strip companies has a kind word for all of this."),
 ('k05', "This is one of the healthiest evolutions for the industry."),
 ('k05a', "In the 1970s, he said, gambling was about 90 percent of what a casino earned."),
 ('k06', "A casino that depends on hotel rooms, restaurants and shows can survive a bad night at the tables."),
 # v: the verdict
 ('v01', "So, what does it take to own a casino?"),
 ('v02', "Three or four billion dollars to build one. Or a landlord, and a rent bill of more than a billion a year."),
 ('v03', "A floor of machines that win about 385 dollars each, every day."),
 ('v04', "And a business where gambling is only a quarter of the money."),
 ('v05', "The rooms earn more than the tables."),
 ('v06', "The interest, the rent and the free drinks take most of what's won."),
 ('v07', "And of every dollar that came through the door on the Strip last year, less than a cent was left at the end."),
 ('v08', "The house always wins."),
 ('v09', "It just doesn't get to keep it."),
]
TAKES = {1: 'ab', 2: 'cd', 3: 'ef', 4: 'ghi', 5: 'jkv'}

# --- extension to 20+ minutes (27 Nov 2026): new chapters go in before the verdict ---
from cas_ext import EXT, EXT_TAKES
_iv = [i for i, (x, _) in enumerate(S) if x[0] == 'v'][0]
S[_iv:_iv] = EXT
TAKES.update(EXT_TAKES)

if __name__ == '__main__':
    import os
    out = '/tmp/nteco/cas/vo'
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

"""The Economics of Owning a Planet Fitness (NomicsTube, film 11, key `gym`, photo prefix `gy_`), 27 Nov 2026.
(id, text) lines; chapter = first letter. Running this file writes gym/vo/take<n>.txt. Sources: docs/research_gym.md."""
S = [
 # a: cold open
 ('a01', "A Planet Fitness is about 20,000 square feet."),
 ('a02', "By one reporter's count, a gym like that can hold about 300 people at a time."),
 ('a03', "The average Planet Fitness has more than 7,000 members."),
 ('a04', "If they all turned up on the same evening, most of them would never get through the door."),
 ('a05', "They don't turn up."),
 ('a06', "And for 26 years, the price of not turning up was 10 dollars a month."),
 ('a07', "So how does a 10 dollar gym make money?"),
 ('a08', "And who gets to keep it?"),
 ('a09', "Let's open the books."),
 # b: the price
 ('b01', "Start with the price."),
 ('b02', "From 1998 until the summer of 2024, the basic membership cost 10 dollars a month."),
 ('b03', "Twenty-six years. Through three recessions and a pandemic."),
 ('b04', "For new members, it's now 15."),
 ('b05', "But that's not the membership most people have."),
 ('b06', "Two out of three members pay for the Black Card. 24 dollars and 99 cents a month."),
 ('b07', "And everyone pays an annual fee on top. 49 dollars."),
 ('b08', "So a Black Card member pays about 349 dollars a year. Our arithmetic."),
 ('b09', "Last year, Planet Fitness had 20.8 million members. In 2,896 clubs."),
 ('b10', "Between them, those clubs took in 5.3 billion dollars."),
 ('b11', "That's about 1.8 million dollars a club. And about 21 dollars a month from each member."),
 ('b11a', "Less than a phone bill. Less than most people's streaming."),
 ('b12', "No single member matters. The number of them does."),
 # c: the members who don't come
 ('c01', "Now do the division."),
 ('c02', "20.8 million members. 2,896 clubs. About 7,200 members for every club."),
 ('c03', "In 2014, a reporter for NPR put the two numbers side by side. About 6,500 members a gym. Room for about 300."),
 ('c04', "A gym with more than twenty times as many members as it can hold."),
 ('c05', "It only works if most of them stay home."),
 ('c05a', "The same report said most gyms lose about half their members every year."),
 ('c05b', "Planet Fitness says about a third of the people who join have been members before. They leave. And they come back."),
 ('c06', "And Planet Fitness is built for the people who stay home."),
 ('c07', "Its own filings say who it's after. The 80 percent of people who don't belong to a gym at all."),
 ('c08', "First-time or occasional gym users. Those are the company's words."),
 ('c08a', "Almost nine in ten of them now join online, or on the app. Many have never seen the inside of the club."),
 ('c09', "So there's an alarm on the wall, that goes off if somebody grunts or drops a weight. It's called the Lunk Alarm."),
 ('c10', "And for years, on the first Monday of every month, there was free pizza."),
 ('c10a', "It began in 1999, when one club lost its hot water for a day, and the owners bought pizza to say sorry."),
 ('c10b', "On the second Tuesday, there were bagels."),
 ('c11', "More than nine million slices of pizza a year. From a gym."),
 ('c12', "The man who ran the company for a decade explained the customer like this."),
 ('c13', "I compare it to mowing my lawn. I don't want to do it. I know I have to."),
 # d: one club's books
 ('d01', "Now look at one club, from the owner's side."),
 ('d02', "Almost nine out of ten clubs don't belong to Planet Fitness. They belong to franchisees."),
 ('d03', "To open one, the company's own disclosure puts the cost at between 1.3 and 5.4 million dollars."),
 ('d04', "A typical franchised club collects about 1.9 million dollars a year in dues."),
 ('d04a', "The bottom third of clubs collect about 1.3 million. The top third, about 2.7."),
 ('d05', "Then the bills start. And the first ones go to Planet Fitness."),
 ('d06', "A royalty. 7 percent of every dollar of dues."),
 ('d07', "A national advertising fund. 2 percent, going to 3."),
 ('d08', "And the owner has to spend about 7 percent more on local marketing."),
 ('d08a', "On 1.9 million dollars, the royalty is about 130,000 a year. The advertising, about 170,000 more. Our arithmetic."),
 ('d09', "Then the machines."),
 ('d10', "A franchisee buys the treadmills from Planet Fitness. And has to replace them every five to nine years."),
 ('d10a', "The equipment for a single club can cost almost a million dollars."),
 ('d11', "What it doesn't need is many people. A room full of machines, a front desk, and a cleaning crew."),
 ('d12', "The company says its own clubs keep almost 43 cents of every dollar they take in, before head office costs. Take out a 7 percent royalty, and that's about 35."),
 ('d13', "On 1.9 million dollars, that's about 660,000 a year. Our arithmetic."),
 ('d14', "For a business where most of the customers don't show up, it's a very good one."),
 # e: the franchisor
 ('e01', "But the best seat in the building isn't the owner's."),
 ('e02', "Last year, Planet Fitness itself took in 1.3 billion dollars."),
 ('e03', "468 million of it was royalties and fees from franchisees."),
 ('e04', "546 million came from the clubs it runs itself."),
 ('e05', "And 310 million came from selling equipment. To its own franchisees."),
 ('e05a', "Almost a quarter of the company's revenue."),
 ('e06', "The treadmill is a product. And the customer isn't the member. It's the owner of the gym."),
 ('e07', "And the royalty keeps climbing. In 2015, the average club paid a little over 3 percent."),
 ('e08', "Last year, 6.7. Every new agreement is written at 7."),
 ('e09', "The share has more than doubled in ten years."),
 ('e10', "Planet Fitness made 220 million dollars last year. Without lifting most of the weights."),
 ('e11', "It still owns 292 clubs of its own. And this year, it said it is considering selling those to franchisees too."),
 ('e12', "Fewer gyms to run. More royalties to collect."),
 # f: who owns them
 ('f01', "So can you just go and open one?"),
 ('f02', "Not really."),
 ('f03', "The 2,604 franchised clubs belong to just 86 groups."),
 ('f04', "That's about 30 clubs a group. Our arithmetic."),
 ('f05', "The biggest of them owns 208."),
 ('f06', "Five years ago, there were about 130 groups. The big ones have been buying the small ones. And private equity firms have been buying the big ones."),
 ('f07', "The neighborhood gym is owned by an investment fund."),
 # g: where it came from
 ('g01', "It didn't start like that."),
 ('g02', "It started in 1992, with one failing gym in Dover, New Hampshire."),
 ('g03', "The founders tried the usual business first. Then they cut the price to almost nothing, and went after everybody else."),
 ('g04', "They started franchising in 2003."),
 ('g05', "In 2012, a private equity firm bought a majority."),
 ('g06', "In 2015, the company went public. At 16 dollars a share."),
 ('g07', "And in September 2023, the board pushed out the chief executive, who had been with the company for thirty years. The shares fell almost 16 percent in a day."),
 # h: 2020
 ('h01', "Then there's the year a gym is not supposed to survive."),
 ('h02', "March 2020. Every Planet Fitness in the world is closed."),
 ('h03', "The company's revenue fell 41 percent that year. To 407 million dollars."),
 ('h04', "It went into the shutdown with about 14.4 million members. It ended the year with 13 and a half."),
 ('h05', "The gyms were shut for months. And it lost about one member in sixteen."),
 ('h05a', "A year later, it had 15.2 million. More than before the shutdown."),
 ('h06', "Its rivals did worse. Gold's Gym filed for bankruptcy in May 2020. 24 Hour Fitness, in June."),
 ('h07', "In 2024, Blink Fitness followed."),
 ('h07a', "At the top of the market, a membership can cost more than 200 dollars a month."),
 ('h08', "An expensive gym needs its members to feel they're getting their money's worth. A 10 dollar gym just needs them not to cancel."),
 # i: cancelling
 ('i01', "And for a long time, cancelling was the hard part."),
 ('i02', "The dues don't go on a card. Almost 87 percent of payments are pulled straight from a bank account."),
 ('i03', "A card expires. A bank account doesn't."),
 ('i04', "And for years, to stop the payments, you had to walk into your home club. Or send a letter."),
 ('i05', "Last year, that changed. Members across the country can now cancel online."),
 ('i06', "The company told investors what happened next. Cancellations went up."),
 ('i07', "Modestly, in its own words."),
 # j: now
 ('j01', "Which brings it to now."),
 ('j02', "81 million Americans belonged to a gym last year. About one in four."),
 ('j03', "Planet Fitness now has 21 and a half million members."),
 ('j03a', "Last year alone, it added 1.1 million."),
 ('j04', "But this year, growth at its existing clubs slowed to almost nothing. The company cut its forecast, from 4 or 5 percent, to about 1."),
 ('j05', "It had planned to raise the Black Card to 29.99. In May, it paused."),
 ('j06', "Ten dollars worked for 26 years because nobody thought about ten dollars."),
 ('j07', "At 15, and 25, and 30, people start to notice what they're paying for."),
 # v: verdict
 ('v01', "So, what does it take to own a Planet Fitness?"),
 ('v02', "A few million dollars. And usually, about 29 other gyms."),
 ('v03', "A room for 300, sold to 7,000."),
 ('v04', "Seven percent to the brand, nine more for the advertising, and a new set of treadmills when the brand says so."),
 ('v05', "And about 35 cents of every dollar left at the end."),
 ('v05a', "The brand sells you the franchise, the advertising and the machines. And takes its share before you count yours."),
 ('v06', "It's one of the best businesses in fitness. As long as most of the members stay on the couch."),
 ('v07', "Nobody is paying for the gym."),
 ('v08', "They're paying for the plan to go."),
]
TAKES = {1: 'ab', 2: 'c', 3: 'd', 4: 'ef', 5: 'gh', 6: 'ijv'}

# --- extension to 20+ minutes (27 Nov 2026): new chapters go in before the verdict ---
from gym_ext import EXT, EXT_TAKES
_iv = [i for i, (x, _) in enumerate(S) if x[0] == 'v'][0]
S[_iv:_iv] = EXT
TAKES.update(EXT_TAKES)

if __name__ == '__main__':
    import os
    out = '/tmp/nteco/gym/vo'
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

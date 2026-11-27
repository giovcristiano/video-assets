"""The Economics of Owning an NFL Team (NomicsTube, film 10, key `nfl`, photo prefix `nf_`), 27 Nov 2026.
(id, text) lines; chapter = first letter. Running this file writes nfl/vo/take<n>.txt. Sources: docs/sources_nfl.md."""
S = [
 # a: cold open
 ('a01', "Only one team in the NFL has to show you its books."),
 ('a02', "Last season, the Green Bay Packers took in 753 million dollars."),
 ('a03', "And spent 754."),
 ('a04', "On football, they lost money."),
 ('a05', "That same summer, another NFL team was sold."),
 ('a06', "For 9.6 billion dollars."),
 ('a07', "So why would anyone pay almost ten billion dollars for a business that can spend everything it earns?"),
 ('a08', "Because of a check that arrives before a single ticket is sold."),
 ('a09', "Let's open the books."),
 # b: the check
 ('b01', "Start with the check."),
 ('b02', "The NFL sells its television rights as one league. Then it splits the money 32 ways."),
 ('b03', "Every team gets the same share. The best team and the worst. The biggest city and the smallest."),
 ('b03a', "Green Bay is a city of a little over 100,000 people. It gets exactly what New York gets."),
 ('b04', "Last season, each team's share was 453 million dollars."),
 ('b05', "Between them, about 14 and a half billion."),
 ('b05a', "A team plays 17 games in a regular season. That's almost 27 million dollars a game. Our arithmetic."),
 ('b06', "For the Packers, that one check was 60 percent of everything they took in."),
 ('b07', "And look how fast it grows."),
 ('b08', "Ten years ago, the check was 222 million."),
 ('b09', "Five years ago, 309."),
 ('b10', "Now, 453. It has doubled in a decade."),
 ('b11', "No team has to win a game to get it."),
 # c: television
 ('c01', "Where does a check like that come from?"),
 ('c02', "From a law."),
 ('c03', "In 1961, Congress passed the Sports Broadcasting Act. It let a league sell all its teams' television rights together, as one package."),
 ('c04', "The next year, CBS paid 4.65 million dollars a year for the whole league."),
 ('c04a', "Split between the 14 teams of the day, that was about 330,000 dollars each."),
 ('c04b', "Today's check is more than 1,300 times that."),
 ('c05', "Today, five companies share the games. Amazon, CBS, ESPN, Fox and NBC."),
 ('c06', "Their deals run from 2023 to 2033. Together, they're worth about 110 billion dollars."),
 ('c07', "On top of that, YouTube pays about 2 billion a year for the Sunday Ticket package."),
 ('c07a', "Nobody in television can afford not to have it. So every time the deals come up, the price goes up."),
 ('c08', "And this year, the league took a 10 percent stake in ESPN itself."),
 ('c09', "The whole league now takes in more than 22 billion dollars a year."),
 ('c10', "The commissioner's goal, set back in 2010, was 25 billion by 2027."),
 # d: the players
 ('d01', "So where does the money go?"),
 ('d02', "To the players."),
 ('d03', "Under the league's labor deal, the players are owed at least 48 percent of the revenue."),
 ('d04', "That's what sets the salary cap. This season, it's 301.2 million dollars a team."),
 ('d05', "Ten years ago, it was 155."),
 ('d06', "The cap has doubled too. It rises about as fast as the check does."),
 ('d04a', "Put that next to the check. 453 million in. 301 for the players. The television money pays the whole roster, with 150 million to spare."),
 ('d07', "And a team can't simply pocket the difference. Over time, it has to spend about 90 percent of the cap in cash."),
 ('d07a', "And the cap only covers players. The best paid coach in the league is reported to make about 20 million dollars a year."),
 ('d08', "Look at Green Bay. Last season, its player costs rose by almost 132 million dollars."),
 ('d09', "The year before, the Packers made an operating profit of almost 84 million. Last season, a loss of 1.1."),
 ('d09a', "Its expenses were 754 million dollars. Its revenue, 753."),
 ('d10', "The team's president put it like this."),
 ('d11', "The NFL is more competitive and more expensive than ever."),
 # e: local money
 ('e01', "Then there's the money a team doesn't have to share."),
 ('e02', "Tickets. Suites. Sponsors. Parking. Beer."),
 ('e03', "Last season, the Packers made almost 300 million dollars that way."),
 ('e03a', "Two dollars in every five."),
 ('e04', "It's the only part of the business where one team can beat another."),
 ('e05', "And it's the reason the Dallas Cowboys are worth what they are."),
 ('e06', "Forbes puts the Cowboys' operating profit at 677 million dollars. And the lowest in the league, the Vikings, at 25."),
 ('e06a', "Twenty-seven times more. From the same league, with the same check."),
 ('e07', "The difference is everything a team sells for itself."),
 # f: the stadium
 ('f01', "And the stadium is the one thing an owner usually doesn't pay for alone."),
 ('f02', "The Buffalo Bills' new stadium was budgeted at 2.1 billion dollars. 850 million of it is public money."),
 ('f03', "In Nashville, the Titans' new stadium costs about the same. The public share is 1.26 billion."),
 ('f04', "In Las Vegas, 750 million came from a tax on hotel rooms."),
 ('f04a', "And behind every one of those deals is the same worry. That the team might leave."),
 ('f05', "And the fans pay before they ever buy a ticket."),
 ('f06', "The Raiders sold seat licenses. The right to buy a season ticket. They raised 549 million dollars."),
 ('f07', "A team that moves pays the other owners. The Rams and the Chargers paid 645 million each to move to Los Angeles. The Raiders, 378 to move to Las Vegas."),
 ('f08', "The public builds it. The team keeps what's sold inside."),
 # g: the price
 ('g01', "But none of that is the real prize."),
 ('g02', "In 1989, Jerry Jones bought the Dallas Cowboys for 140 million dollars."),
 ('g03', "This year, Forbes valued them at 17 billion."),
 ('g03a', "That's 121 times what he paid."),
 ('g04', "And it isn't just Dallas."),
 ('g05', "In 2022, the Denver Broncos sold for 4.65 billion dollars."),
 ('g06', "In 2023, the Washington Commanders. 6.05 billion."),
 ('g07', "This summer, the Seattle Seahawks. 9.6 billion."),
 ('g08', "The price doubled in four years."),
 ('g09b', "In March, one percent of the Miami Dolphins changed hands. At a price that valued the team at 12 and a half billion."),
 ('g09', "Forbes now puts the average team at nine and a half billion dollars. Up 34 percent in a single year."),
 ('g09a', "32 teams. About 300 billion dollars between them. Our arithmetic."),
 ('g10', "As Forbes puts it,"),
 ('g11', "every NFL franchise is essentially guaranteed to make money."),
 ('g12', "There are only 32 of them. And nobody can start a 33rd."),
 # h: who can own one
 ('h01', "Which is why the league is so careful about who gets in."),
 ('h02', "One person has to lead. And that person has to own at least 30 percent of the team."),
 ('h03', "A team can have no more than 25 owners."),
 ('h04', "And it can carry no more than 700 million dollars of debt."),
 ('h05', "At these prices, almost nobody has that kind of cash."),
 ('h06', "So in August 2024, the owners changed a rule. Private equity funds can now buy up to 10 percent of a team."),
 ('h06a', "A short list of firms was approved. Arctos. Ares. Sixth Street. And a group led by some of the biggest names in private equity."),
 ('h07', "No vote. No say in the football. Just a share of the price going up."),
 ('h08', "The commissioner said it this way."),
 ('h09', "This won't change a thing."),
 # i: the tax
 ('i01', "And then there's the tax."),
 ('i02', "When you buy a team, almost none of what you're paying for is a thing you can touch. It's contracts, rights, a name."),
 ('i03', "ProPublica found that an owner can write off about 90 percent of the purchase price against tax, over fifteen years."),
 ('i03a', "On a 9.6 billion dollar team, that would be a deduction of more than 570 million dollars a year. Our arithmetic."),
 ('i04', "So a team can make money in the real world. And lose it on paper."),
 ('i04a', "The Packers can't do that. Nobody bought them."),
 # j: Green Bay
 ('j01', "Now go back to Green Bay. Because the Packers show what a team is, without an owner."),
 ('j02', "The team belongs to about 539,000 shareholders."),
 ('j03', "Their stock pays no dividend. It can't be traded. Nobody gets rich when the price goes up."),
 ('j03a', "The last time the team sold shares, in 2021, they cost 300 dollars each. The money went into the stadium."),
 ('j03b', "What a shareholder gets is a certificate. And a vote at the annual meeting."),
 ('j04', "So the Packers can't sell a slice to a private equity fund. And they can't be sold."),
 ('j05', "Their president said it this summer."),
 ('j06', "It's like other teams kind of have access to this ATM machine that we just don't have."),
 ('j07', "What they have instead is a savings account. A reserve fund of 701 million dollars."),
 ('j07a', "Last season, the investments in that fund are what kept the team ahead. Counting them, the Packers finished the year 132 million dollars up."),
 ('j08', "And they've needed it before."),
 ('j09', "In the 2020 season, the stadium was almost empty. The Packers' local revenue fell from 211 million dollars to 62."),
 ('j10', "They lost almost 39 million on operations."),
 ('j11', "The national check still came."),
 # v: verdict
 ('v01', "So, what does it take to own an NFL team?"),
 ('v02', "Several billion dollars. At least 30 percent of it your own."),
 ('v03', "A check for 453 million dollars a year, the same as every other owner's."),
 ('v04', "A payroll that rises as fast as the check does."),
 ('v05', "And a stadium the public helps to build."),
 ('v06', "In a year like the Packers just had, the football itself can break even."),
 ('v07', "It doesn't matter."),
 ('v08', "You don't buy an NFL team for what it earns."),
 ('v09', "You buy it for what the next owner will pay."),
]
TAKES = {1: 'ab', 2: 'cd', 3: 'ef', 4: 'ghi', 5: 'jv'}

# --- extension to 20+ minutes (27 Nov 2026): new chapters go in before the verdict ---
from nfl_ext import EXT, EXT_TAKES
_iv = [i for i, (x, _) in enumerate(S) if x[0] == 'v'][0]
S[_iv:_iv] = EXT
TAKES.update(EXT_TAKES)

if __name__ == '__main__':
    import os
    out = '/tmp/nteco/nfl/vo'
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

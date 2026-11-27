"""The Economics of Owning a Movie Theater (NomicsTube, film 7, key `cin`, photo prefix `mv_`), 27 Nov 2026.
(id, text) lines; chapter = first letter. Running this file writes cin/vo/take<n>.txt. Sources: docs/sources_cin.md."""
S = [
 # a: cold open
 ('a01', "The ticket costs 12 dollars."),
 ('a02', "The theater that sold it to you keeps about half."),
 ('a03', "The other half goes straight back to Hollywood."),
 ('a04', "Then you walk past the counter."),
 ('a05', "And a tub of popcorn that cost about 90 cents to make sells for 8 dollars."),
 ('a06', "That isn't a snack."),
 ('a07', "That's the business."),
 ('a08', "In 2002, Americans bought more than one and a half billion movie tickets."),
 ('a09', "Last year, they bought about half as many."),
 ('a10', "So how does a movie theater make any money at all?"),
 ('a11', "Let's open the books."),
 # b: the ticket
 ('b01', "Start with the ticket."),
 ('b02', "At AMC, the biggest chain in America, the average ticket last year was 12 dollars and 9 cents."),
 ('b02a', "Add the popcorn and the drinks, and the average visit brought in about 22 dollars. Our arithmetic."),
 ('b03', "But the theater doesn't own the film."),
 ('b04', "It rents it. And the rent is a share of every ticket sold."),
 ('b05', "Last year, AMC sent about 48 cents of every ticket dollar back to the studios."),
 ('b06', "At Cinemark, film rental and advertising took almost 57."),
 ('b06a', "For an ordinary film, the usual figure reported is about 55."),
 ('b07', "And the bigger the film, the bigger the cut."),
 ('b08', "In 2017, Disney set its terms for a new Star Wars film."),
 ('b09', "About 65 percent of the ticket sales. A new record."),
 ('b10', "The theater's largest screen, for at least four weeks."),
 ('b11', "And a penalty for breaking the rules, that would push Disney's share to 70."),
 ('b11a', "For a small town theater with one screen, that means one film. For a month."),
 ('b12', "So on the biggest film of the year, the theater kept about a third of the ticket."),
 ('b13', "And out of that third, it still has to pay for the building."),
 # c: the counter
 ('c01', "Now look at the counter."),
 ('c02', "Last year, the average AMC customer spent 7 dollars and 62 cents on food and drink."),
 ('c03', "And nobody in Hollywood gets a share of that."),
 ('c04', "The food itself cost AMC less than 20 cents of every dollar it took."),
 ('c05', "The other 80 stays in the building."),
 ('c05a', "Cinemark's numbers say the same. Its food and drink cost it less than 20 cents on the dollar too."),
 ('c06', "One economist put a number on the popcorn. About 90 cents to make. 7 dollars 99 to buy."),
 ('c06a', "A writer who studied the business twenty years ago found the same thing. More than 90 cents of profit on every dollar of popcorn."),
 ('c07', "So put the two side by side. This is our arithmetic, on AMC's own numbers."),
 ('c08', "A 12 dollar ticket leaves the theater about 6 dollars and 27 cents."),
 ('c09', "A 7 dollar 62 trip to the counter leaves about 6 dollars and 13."),
 ('c10', "Almost the same money. From a lot less spending."),
 ('c11', "Food and drink is only about a third of AMC's revenue."),
 ('c12', "But it earns about as much as the tickets do."),
 ('c12a', "At Cinemark, it's even more lopsided. In its American theaters, the average customer spent 8 dollars and 30 cents at the counter."),
 ('c12b', "Concessions were 39 percent of everything Cinemark took in."),
 ('c13', "A man who ran a theater chain once said it out loud."),
 ('c14', "The more people we move past the popcorn, the more money we make."),
 # d: one screen, one day
 ('d01', "Now shrink it down to one screen."),
 ('d02', "AMC has about 9,600 of them. Last year they sold 219 million tickets between them."),
 ('d03', "That works out to about 62 tickets a day, for each screen."),
 ('d04', "62 people. In a room built for hundreds."),
 ('d05', "At 12 dollars and 9 cents, that's about 750 dollars of tickets."),
 ('d06', "The studio takes its share. The theater keeps about 390."),
 ('d07', "Then those 62 people walk past the counter. And leave about 380 dollars more."),
 ('d08', "So one screen brings in less than 800 dollars a day."),
 ('d08a', "AMC has 855 theaters. About 11 screens in each."),
 ('d08b', "So a whole theater, with all its screens running, keeps about 8,700 dollars a day."),
 ('d09', "Before the rent. Before the staff. Before the projector."),
 ('d10', "That's our arithmetic again. But it explains every decision a theater makes."),
 # e: how Hollywood lost the theaters
 ('e01', "It wasn't always the theater's problem."),
 ('e02', "Once, the studios owned the theaters themselves."),
 ('e03', "They made the films. And they owned the screens the films played on."),
 ('e04', "In 1948, the Supreme Court ended it."),
 ('e05', "The studios had illegally monopolized the business. They had to sell their theaters."),
 ('e06', "For more than seventy years, those rules kept the two sides apart."),
 ('e06a', "A studio could not own the screens. And it could not force a theater to take a bundle of films, to get the one it wanted."),
 ('e06b', "The trade had a name for that. Block booking."),
 ('e07', "Then, in August 2020, a federal judge in Manhattan ended them."),
 ('e08', "Studios can own theaters again."),
 ('e08a', "And after a two year wind-down, the ban on bundling films went too."),
 ('e09', "Netflix had already leased the Paris Theatre in New York."),
 ('e10', "And in 2024, Sony bought Alamo Drafthouse. All 35 locations."),
 ('e11', "The people who make the films are buying screens again."),
 # f: the crowd
 ('f01', "And every year, there are fewer people to sell to."),
 ('f02', "2002 was the peak. 1.57 billion tickets."),
 ('f03', "By 2019, it was 1.24 billion."),
 ('f04', "Last year, about 780 million."),
 ('f05', "The money held up better than the crowd. Because the price went up."),
 ('f06', "In 2019, the North American box office was 11.4 billion dollars. Last year, about 8.9."),
 ('f06a', "In 2019, the average ticket cost 9 dollars and 16 cents. Last year, about 11 dollars 40. Our arithmetic."),
 ('f06b', "The price went up by a quarter. The crowd went down by more than a third."),
 ('f07', "Half the audience of 2002. Each of them paying more."),
 ('f08', "And the screens are going with them. Between 2019 and 2022, America lost just over 2,000. About one in twenty."),
 # g: the year with no audience
 ('g01', "Then came the year with no audience at all."),
 ('g02', "March 17th, 2020. AMC shuts every theater it has in America."),
 ('g03', "They stay dark for about five months."),
 ('g04', "The year before, AMC took in almost five and a half billion dollars. In 2020, 1.2 billion."),
 ('g05', "It lost 4.6 billion dollars."),
 ('g05a', "More than three and a half times everything it took in that year."),
 ('g06', "Its own annual report said its cash burn was not sustainable."),
 ('g07', "In January 2021, it raised 917 million dollars. And its chief executive said this."),
 ('g08', "Any talk of an imminent bankruptcy for AMC is completely off the table."),
 ('g09', "Its biggest rival wasn't so lucky. In 2022, the owner of Regal filed for bankruptcy."),
 ('g10', "It came out a year later, with about four and a half billion dollars of debt cut away."),
 ('g11', "And the studios learned something that year."),
 ('g12', "Before 2020, a film usually played only in theaters for about three months."),
 ('g13', "In July 2020, Universal and AMC signed a new deal. 17 days."),
 ('g14', "Three weekends. Then the film can be rented at home."),
 ('g15', "A theater used to have a film to itself for a season. Now it has it for three weekends."),
 # h: the building
 ('h01', "And through all of it, the rent is due."),
 ('h02', "AMC paid 887 million dollars in rent last year."),
 ('h02a', "Spread across its 855 theaters, that's about a million dollars a year for each one. About 2,800 dollars a day. Our arithmetic."),
 ('h02b', "Remember what a theater keeps from its tickets and its counter. About 8,700 a day. A third of it is gone before anyone is paid."),
 ('h03', "AMC still carries about 4 billion dollars of debt."),
 ('h04', "And the equipment keeps changing."),
 ('h05', "The first digital projectors cost as much as 150,000 dollars each."),
 ('h06', "A new laser projector for a standard screen costs about 40,000. For the biggest screens, a hundred thousand or more."),
 ('h07', "Last year, AMC lost 632 million dollars."),
 ('h07a', "Divide that by its 219 million customers. AMC lost almost 3 dollars on every person who walked in."),
 ('h08', "But that isn't the whole industry. Cinemark made 138 million."),
 ('h08a', "On the measure it reports, its margin was 18.6 percent."),
 ('h08b', "Cinemark is smaller. About 5,600 screens, against AMC's 9,600."),
 ('h08c', "Same business. But AMC walks into every year owing 4 billion dollars."),
 ('h09', "Same films. Same popcorn. A very different result."),
 # i: more than a seat
 ('i01', "So theaters stopped selling just a seat."),
 ('i02', "They sell a bigger screen. Last year, IMAX took a record 5.2 percent of the domestic box office."),
 ('i03', "They sell a subscription. AMC's A-List has more than 1.1 million members. About a fifth of its American audience."),
 ('i04', "And a member who has already paid for the ticket has only one thing left to buy."),
 ('i04a', "Then there's everything else. The ads before the film, the booking fees, the rentals. At AMC, that came to 525 million dollars last year. About 11 percent of its revenue."),
 ('i04b', "None of that is shared with a studio either."),
 ('i05', "The founder of a chain of dine-in cinemas put it simply."),
 ('i06', "You can't make it on just the tickets."),
 # j: one screen
 ('j01', "And all of it is harder when you're small."),
 ('j02', "Most theater companies are. In one trade group's count across twelve states, 130 of its 196 members had fewer than ten screens."),
 ('j03', "30 of them had exactly one."),
 ('j04', "They rent the same films, on the studio's terms."),
 ('j04a', "But they can't spread the cost of a new projector across ten thousand screens."),
 ('j04b', "And when a studio demands the biggest screen for four weeks, a theater with one screen has nothing else to sell."),
 ('j05', "One independent owner said it plainly."),
 ('j06', "After the distributor takes its cut, we barely make money on ticket sales."),
 # v: the verdict
 ('v01', "So, what does it take to own a movie theater?"),
 ('v02', "A building you pay rent on, whether anyone comes or not."),
 ('v03', "A film you don't own. And about half of every ticket, sent back to the people who made it."),
 ('v04', "An audience half the size it was twenty years ago."),
 ('v05', "And as little as three weekends before the film leaves for the living room."),
 ('v06', "What's left is the counter."),
 ('v07', "About 80 cents of every dollar spent there stays."),
 ('v08', "The film gets you through the door."),
 ('v09', "The popcorn pays for the building."),
]
TAKES = {1: 'ab', 2: 'cd', 3: 'ef', 4: 'gh', 5: 'ijv'}

# --- extension to 20+ minutes (27 Nov 2026): new chapters go in before the verdict ---
from cin_ext import EXT, EXT_TAKES
_iv = [i for i, (x, _) in enumerate(S) if x[0] == 'v'][0]
S[_iv:_iv] = EXT
TAKES.update(EXT_TAKES)

if __name__ == '__main__':
    import os
    out = '/tmp/nteco/cin/vo'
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

"""The Economics of Owning a Gas Station (NomicsTube, film 6): the first three minutes, made as a style check
(26 Nov 2026). (id, text) lines; chapter = first letter. Two takes (abc, d). Running this file writes gas/vo/take1.txt."""
S = [
 # a: cold open
 ('a01', "The sign out the front says 3 dollars and 10 cents a gallon."),
 ('a02', "It's the biggest number on the street."),
 ('a03', "You can read it from a moving car."),
 ('a04', "And the person who owns that sign keeps only a sliver of it."),
 ('a05', "There are about 122,000 places like this in America."),
 ('a06', "On corners. At highway exits. Out the front of the supermarket."),
 ('a07', "Together, they sell around 80 percent of the country's fuel."),
 ('a08', "And more than half of them belong to someone who owns exactly one."),
 ('a09', "Not an oil company."),
 ('a10', "One owner. One station."),
 ('a11', "Selling a product whose price they barely control."),
 ('a12', "So where does your money actually go?"),
 ('a13', "Let's open the books."),
 # b: one gallon
 ('b01', "Start with one gallon."),
 ('b02', "In 2025, the average gallon of regular cost 3 dollars and 10 cents."),
 ('b03', "And about half of that was spent before the fuel was even fuel."),
 ('b04', "About a dollar 60 for crude oil."),
 ('b05', "That's the oil itself. Finding it, pumping it, shipping it."),
 ('b06', "Then the refinery. 44 cents to turn crude into gasoline."),
 ('b07', "Then the government. 51 cents in tax."),
 ('b08', "About 18 of those go to Washington. The rest goes to your state."),
 ('b09', "That leaves 55 cents."),
 ('b10', "And 55 cents has to cover everything else."),
 ('b11', "The pipeline. The terminal. The truck that brings it in."),
 ('b12', "The brand on the canopy."),
 ('b13', "And last of all, the station."),
 ('b14', "So the owner of that sign doesn't set most of the price."),
 ('b15', "Oil sets it. The refinery sets it. The state sets it."),
 ('b16', "The owner gets what's left at the end of the hose."),
 # c: a day at the pump
 ('c01', "Now stand at the pump for a day."),
 ('c02', "The average station sells about 2,500 gallons."),
 ('c03', "That's close to 8,000 dollars of fuel. Every single day."),
 ('c04', "It sounds like a lot of money."),
 ('c05', "Most of it was never yours."),
 ('c06', "On paper, the station keeps a little over 40 cents a gallon."),
 ('c07', "That's before the wages. Before the rent. Before the lights."),
 ('c08', "And before the card."),
 ('c09', "More than 80 percent of what these stores sell goes on a card. And the card company takes its cut of the whole price. Tax included."),
 ('c10', "Last year, the industry paid 21.3 billion dollars in card fees. A record."),
 ('c11', "4.6 billion of that was fees on tax. Money the station only collected for the government."),
 ('c12', "So here's the strange part."),
 ('c13', "Fuel brings in 65 percent of the money."),
 ('c14', "But only 39 percent of the gross profit."),
 ('c15', "The pumps fill the lot."),
 ('c16', "Something else pays the bills."),
 ('c17', "And it's about thirty steps away."),
 ('c18', "Through the door."),
 # d: through the door (a second short take, so the sample runs the full three minutes)
 ('d01', "Inside, the numbers turn around."),
 ('d02', "Last year, America's convenience stores sold 341 billion dollars of everything that isn't fuel."),
 ('d03', "Coffee. Cold drinks. Hot food."),
 ('d04', "And the food is the star."),
 ('d05', "It's 28 and a half percent of what's sold inside. And almost 39 percent of the gross profit made there."),
 ('d06', "The gallon gets you onto the lot."),
 ('d07', "The coffee keeps the lights on."),
]
TAKES = {1: 'abc', 2: 'd'}

if __name__ == '__main__':
    import os
    out = '/home/claude/eco/gas/vo'
    os.makedirs(out, exist_ok=True)
    ids = [i for i, _ in S]
    assert len(ids) == len(set(ids)), 'duplicate ids'
    for n, chs in TAKES.items():
        lines = [t for i, t in S if i[0] in chs]
        txt = '\n'.join(lines)
        open(f'{out}/take{n}.txt', 'w').write(txt)
        print(f'take {n} [{chs}] {len(lines)} lines {sum(len(t.split()) for t in lines)} words {len(txt)} chars')

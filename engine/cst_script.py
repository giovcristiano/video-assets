"""The Economics of Owning a Costco (NomicsTube, film 12, key `cst`, photo prefix `co_`), 27 Nov 2026.
(id, text) lines; chapter = first letter. Running this file writes cst/vo/take<n>.txt. Sources: docs/research_cst.md.
"Last year" = Costco's financial year to 30 August 2026."""
S = [
 # a: cold open
 ('a01', "A hot dog and a soda at Costco costs a dollar fifty."),
 ('a02', "It cost a dollar fifty in 1985."),
 ('a03', "When the man who would one day run the company wanted to raise it, the founder gave him an answer."),
 ('a04', "If you raise the effing hot dog, I will kill you. Figure it out."),
 ('a05', "Costco sells about 245 million of them a year."),
 ('a06', "It sells almost 300 billion dollars of everything else."),
 ('a07', "And it makes almost nothing on any of it."),
 ('a08', "Because most of what Costco earns comes from something that isn't on a shelf."),
 ('a09', "Let's open the books."),
 # b: the margin
 ('b01', "Start with what a store normally does."),
 ('b02', "It buys something for one price. And sells it for a higher one."),
 ('b03', "At Kroger, that gap is about 23 cents of every dollar. At Walmart, about 24. At Target, almost 28."),
 ('b04', "At Costco, it's 11."),
 ('b05', "Last year, Costco sold 297 billion dollars of goods. Those goods cost it 264 billion."),
 ('b05a', "Of every 100 dollars at the checkout, 89 went straight back out to the people who made the goods."),
 ('b06', "And it's deliberate. By long reported practice, Costco won't mark a branded product up by more than 14 percent. Or its own brand by more than 15."),
 ('b07', "Then it has to run the place. The wages, the buildings, the trucks. That took a little over 9 cents of every dollar."),
 ('b08', "11 cents in. 9 cents out."),
 ('b09', "On 297 billion dollars of goods, Costco made about 5.8 billion. Our arithmetic."),
 ('b10', "Less than 2 cents on the dollar."),
 ('b10a', "Kroger turns the same dollar of sales into more than twice the gross profit."),
 ('b11', "No ordinary store could live on that. Costco isn't an ordinary store."),
 # c: the card
 ('c01', "Because before you buy anything, you've already paid."),
 ('c02', "A membership costs 65 dollars a year. The executive one, 130."),
 ('c03', "Costco has 84 million paying members."),
 ('c03a', "With the cards for their households, 150 million people carry one."),
 ('c04', "Last year, they paid 5.9 billion dollars in fees. Just to be allowed in."),
 ('c05', "That's less than 2 percent of everything Costco took in."),
 ('c06', "And it's half of its operating profit."),
 ('c06a', "Set against what was left after tax, the fees were almost two thirds."),
 ('c07', "A fee has no cost. No truck, no shelf, no checkout. It's almost all profit."),
 ('c08', "So the whole business points at one number. How many members come back."),
 ('c09', "In America and Canada, 92.3 percent of them renew."),
 ('c10', "And the ones who pay double are worth the most. Executive members are about half the membership. And three quarters of the sales."),
 ('c10a', "The executive card pays 2 percent back, up to 1,250 dollars a year. So its holders spend more, to earn it."),
 ('c11', "In 2024, Costco raised the fee by 5 dollars. The first rise in seven years."),
 ('c12', "That same year, it put scanners at the doors. No card, no entry."),
 ('c13', "The goods bring you in. The card is what you're buying."),
 # d: how it runs so cheap
 ('d01', "To sell that cheaply, everything else has to be cheap too."),
 ('d02', "An average American supermarket carries about 33,000 different items."),
 ('d03', "A Costco carries fewer than 4,000."),
 ('d03a', "A Walmart supercenter is reported to carry about 120,000."),
 ('d04', "One ketchup. One size. On the pallet it arrived on."),
 ('d05', "Fewer items means each one sells in enormous volume. And that's what Costco takes to its suppliers."),
 ('d06', "The average warehouse is 148,000 square feet. And last year, it sold 292 million dollars of goods."),
 ('d07', "About 800,000 dollars a day. From one building."),
 ('d07a', "About 1,850 dollars a year, from every square foot of floor."),
 ('d08', "And the goods barely sit still. Costco turns over its whole inventory about 13 times a year."),
 ('d08a', "A pallet arrives. About four weeks later, it's gone."),
 ('d09', "Which leads to a line in its annual report that most businesses could never write."),
 ('d10', "We often sell inventory before we are required to pay for it, even while taking advantage of early payment discounts."),
 ('d11', "At the end of last year, Costco had 19.3 billion dollars of goods on its floors. And owed its suppliers 22.6 billion."),
 ('d12', "The suppliers are paying for the stock. And then some."),
 # e: the things it loses on
 ('e01', "Then there are the things Costco sells on purpose for too little."),
 ('e02', "The hot dog. A dollar fifty, for 41 years."),
 ('e02a', "At a dollar fifty, 245 million of them is about 370 million dollars. Our arithmetic."),
 ('e02b', "By one comparison, Costco sells about twelve times as many hot dogs as every Major League ballpark does in a season."),
 ('e02c', "In 2024, its new finance chief said this to investors."),
 ('e02d', "I also want to confirm the $1.50 hot dog price is safe"),
 ('e03', "The rotisserie chicken. 4 dollars 99, since 2009. It sells 157 million of them a year."),
 ('e04', "In 2015, its finance chief told analysts what that price was costing."),
 ('e05', "we were willing to eat, if you will, 30 to 40 million dollars a year in gross margin by keeping it at 4.99"),
 ('e06', "To keep it there, Costco went into the chicken business. A processing plant in Nebraska, reported to have cost 450 million dollars."),
 ('e07', "And the gas. 774 Costco gas stations. 11 percent of all its sales."),
 ('e07a', "8.2 billion gallons a year. Priced to pull members into the car park."),
 ('e08', "None of it is there for the profit."),
 ('e09', "It's there to make the membership feel like a bargain. Every single visit."),
 # f: Kirkland
 ('f01', "And then there's the brand you can't buy anywhere else."),
 ('f02', "Kirkland Signature was launched in 1995."),
 ('f03', "It's on the batteries. The olive oil. The vodka. The golf balls."),
 ('f04', "By 2023, it was selling 56 billion dollars a year. More than Nike. More than Coca-Cola."),
 ('f05', "The latest figure is about 90 billion. About a third of everything Costco sells."),
 ('f05a', "Costco's own pitch for it is simple. As good as the leading brand. And about 20 percent cheaper."),
 ('f06', "One store's own label, bigger than most of the brands on its shelves."),
 # g: the wages
 ('g01', "You'd expect a company with margins this thin to squeeze its workers."),
 ('g02', "It does the opposite."),
 ('g03', "Costco employs 355,000 people. In America, it raised its starting wage to 20 dollars an hour in 2025."),
 ('g04', "The average is about 33."),
 ('g05', "Its annual report says it in one line."),
 ('g06', "our philosophy is not to seek to minimize their wages and benefits."),
 ('g07', "It isn't charity. Of the staff who've been there a year, about 94 percent stay."),
 ('g07a', "Costco reports a staff turnover of just 9 percent after the first year."),
 ('g08', "A worker who stays doesn't have to be hired, or trained, again."),
 # h: the buildings and the history
 ('h01', "And unlike most retailers, Costco owns the ground it stands on."),
 ('h02', "Of its 939 warehouses, it owns the land and the building at 755. Four out of five."),
 ('h03', "And you can't buy one. There are no franchises. Every Costco belongs to Costco."),
 ('h03a', "647 of them are in the United States. 115 in Canada. 43 in Mexico. 37 in Japan."),
 ('h04', "The idea is older than the company. In 1976, a man named Sol Price opened Price Club, in San Diego. A warehouse you paid to shop in."),
 ('h05', "One of the people who worked for him was Jim Sinegal."),
 ('h06', "In 1983, Sinegal opened the first Costco, in Seattle."),
 ('h07', "Ten years later, the two companies merged. 206 warehouses."),
 ('h07a', "Costco says it was the first company ever to go from nothing to 3 billion dollars in sales in under six years."),
 ('h08', "Sinegal described the whole plan in one sentence."),
 ('h09', "We're just trying to sell stuff for lower prices than everybody else."),
 # i: what it adds up to
 ('i01', "So add it all up."),
 ('i02', "Last year, Costco took in 303 billion dollars. And kept 9.2 billion."),
 ('i03', "About 3 cents of every dollar."),
 ('i04', "It doesn't sound like much. But it arrives every year, from members who almost never leave."),
 ('i05', "The stock market values that at about 470 billion dollars."),
 ('i06', "And this December, Costco is handing its shareholders a special dividend. 30 dollars a share. About 13.3 billion dollars."),
 ('i06a', "It's the sixth time it has done it."),
 ('i07', "The risk is the same number as the prize. The renewal rate."),
 ('i08', "If the store ever stops feeling like a bargain, the card stops feeling worth it."),
 ('i08a', "Sam's Club is right behind it, at 60 dollars a year. And 11 percent of Costco's own sales now happen online, where nobody walks past the chicken."),
 ('i09', "Which is why nobody is allowed to touch the hot dog."),
 # v: verdict
 ('v01', "So, what does it take to own a Costco?"),
 ('v02', "A warehouse the size of two and a half football fields. Fewer than 4,000 things to sell."),
 ('v03', "A markup so small that the goods barely pay for themselves."),
 ('v04', "Suppliers who are paid after the pallet is empty."),
 ('v04a', "Workers paid well enough to stay."),
 ('v05', "And 84 million people who pay to walk through the door."),
 ('v06', "The store breaks even, on purpose."),
 ('v07', "Costco doesn't make its money selling you things."),
 ('v08', "It makes its money letting you in."),
]
TAKES = {1: 'ab', 2: 'c', 3: 'd', 4: 'e', 5: 'fg', 6: 'hiv'}

# --- extension to 20+ minutes (27 Nov 2026): new chapters go in before the verdict ---
from cst_ext import EXT, EXT_TAKES
_iv = [i for i, (x, _) in enumerate(S) if x[0] == 'v'][0]
S[_iv:_iv] = EXT
TAKES.update(EXT_TAKES)

if __name__ == '__main__':
    import os
    out = '/tmp/nteco/cst/vo'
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

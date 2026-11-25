"""The Red Bull film: script lines (display text, what ElevenLabs was given, sources in facts.md), written to the files the kit reads.
python3 script/script.py  ->  tts/vo.json, tts/ev/el_text.json, tts/ev/vincent/chunks.json, tts/ev/vincent/edits.json, script/script.md
(script.py is written by script/gen.py: edit the lines there.)
Spoken forms: Mateschitz -> Mah-teh-shits; Chaleo Yoovidhya -> Chah-lay-oh Yoo-wit-ta-ya; Krating Daeng -> Kra-ting Dang; Baumgartner -> Bowm-gart-ner;
Vorayuth -> Vor-ah-yoot; Leipzig -> Lipe-zig; Vettel -> Fettel; Verstappen -> Ver-stah-pen."""
import json, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PARTS = [  # (chapter, title, the question typed on the can's label)
 (1, 'The Tonic', 'Where did Red Bull [[really]] come from?'),
 (2, 'The Jet Lag', 'What does a toothpaste salesman do at [[38]]?'),
 (3, 'The Can', 'Why charge [[double]] for a soft drink?'),
 (4, 'The Rumour', 'What if the bad press was [[the plan]]?'),
 (5, 'The Teams', 'Why does a drink own [[racing teams]]?'),
 (6, 'The Jump', 'How far would you go for [[one advert]]?'),
 (7, 'The Wings', 'Can you sue over a [[slogan]]?'),
 (8, 'The Heir', 'What is a [[famous name]] worth in court?'),
 (9, 'After', 'Who owns Red Bull [[now]]?'),
]
# (chapter, id, display text, text as sent to ElevenLabs or None if the same, sources)
L = [
 (0, 'co01', 'The 14th of October, 2012.', 'The fourteenth of October, twenty twelve.', 'R5'),
 (0, 'co02', 'A man stood on the step of a capsule, 128,100 feet above New Mexico.', 'A man stood on the step of a capsule, one hundred and twenty-eight thousand, one hundred feet above New Mexico.', 'R5'),
 (0, 'co03', 'More than 8 million live streams were watching on YouTube, all at the same moment.', 'More than eight million live streams were watching on YouTube, all at the same moment.', 'R5'),
 (0, 'co04', 'Then he jumped.', None, 'R5'),
 (0, 'co05', 'He fell for 4 minutes and 19 seconds, and he broke the speed of sound.', 'He fell for four minutes and nineteen seconds, and he broke the speed of sound.', 'R6'),
 (0, 'co06', 'It was not paid for by a space agency. It was paid for by a soft drink.', None, 'R5 R6'),
 (0, 'co07', 'A drink whose own co-founder once said that its taste was "of no importance whatsoever".', None, 'R2'),
 (0, 'co08', 'This is the story of Red Bull.', None, ''),
 (0, 'co09', 'Of a tonic for Thai labourers, an Austrian salesman, and the most ambitious advertising ever built around a can.', None, ''),
 (1, 'p1_01', 'The story does not start in Austria. It starts in Thailand.', None, 'R15'),
 (1, 'p1_02', 'In the 1970s, a businessman named Chaleo Yoovidhya developed an energy tonic.', 'In the nineteen seventies, a businessman named Chah-lay-oh Yoo-wit-ta-ya developed an energy tonic.', 'R15'),
 (1, 'p1_03', 'He had been born into modest circumstances. And his drink was made for people who worked with their hands.', None, 'R15'),
 (1, 'p1_04', 'It was meant to fight fatigue among labourers.', None, 'R15'),
 (1, 'p1_05', 'He called it Krating Daeng.', 'He called it Kra-ting Dang.', 'R3 R15'),
 (1, 'p1_06', 'In English, that means "red bull".', None, 'R3'),
 (1, 'p1_07', 'It was a Thai drink, for Thai workers.', None, 'R15'),
 (1, 'p1_08', 'Then, in 1982, an Austrian on a business trip drank one.', 'Then, in nineteen eighty-two, an Austrian on a business trip drank one.', 'R2 R15'),
 (2, 'p2_01', 'His name was Dietrich Mateschitz.', 'His name was Dietrich Mateschitz.', 'R2 R3'),
 (2, 'p2_02', 'He was born in 1944, in a small town in the Austrian state of Styria.', 'He was born in nineteen forty-four, in a small town in the Austrian state of Styria.', 'R2 R3'),
 (2, 'p2_03', 'He took 10 years to finish a business degree in Vienna.', 'He took ten years to finish a business degree in Vienna.', 'R2'),
 (2, 'p2_04', 'Then he spent another 10 in marketing, at a German toothpaste company called Blendax.', 'Then he spent another ten in marketing, at a German toothpaste company called Blendax.', 'R2 R3'),
 (2, 'p2_05', 'By 38, he was tired of it.', 'By thirty-eight, he was tired of it.', 'R2'),
 (2, 'p2_06', '"All I could see was the same gray airplanes, the same gray suits, the same gray faces."', None, 'R2'),
 (2, 'p2_07', 'On a trip to Thailand in 1982, he tried Krating Daeng.', 'On a trip to Thailand in nineteen eighty-two, he tried Kra-ting Dang.', 'R2'),
 (2, 'p2_08', 'As Bloomberg told it, the drink cured his jet lag.', None, 'R2'),
 (2, 'p2_09', 'And he had an idea. Take the drink, add bubbles, and sell it to the West.', None, 'R2'),
 (2, 'p2_10', 'In 1984, he went to Chaleo with an offer.', 'In nineteen eighty-four, he went to Chah-lay-oh with an offer.', 'R2 R16'),
 (2, 'p2_11', 'Each man would put in $500,000.', 'Each man would put in five hundred thousand dollars.', 'R2 R15'),
 (2, 'p2_12', "Each would own 49% of a new company. The last 2% went to Chaleo's son.", "Each would own forty-nine percent of a new company. The last two percent went to Chah-lay-oh's son.", 'R2 R15'),
 (2, 'p2_13', 'The company would be called Red Bull.', None, 'R2 R16'),
 (3, 'p3_01', 'Mateschitz did not launch for three years.', 'Mateschitz did not launch for three years.', 'R1'),
 (3, 'p3_02', "From 1984 to 1987, by the company's own account, he worked on the formula, the packaging and the marketing.", "From nineteen eighty-four to nineteen eighty-seven, by the company's own account, he worked on the formula, the packaging and the marketing.", 'R1'),
 (3, 'p3_03', 'An agency run by Johannes Kastner produced about 50 designs over a year and a half.', 'An agency run by Johannes Kastner produced about fifty designs over a year and a half.', 'R2'),
 (3, 'p3_04', 'The slogan, Bloomberg later reported, arrived at 3 in the morning.', 'The slogan, Bloomberg later reported, arrived at three in the morning.', 'R2'),
 (3, 'p3_05', '"Red Bull gives you wings."', None, 'R2'),
 (3, 'p3_06', 'On the 1st of April, 1987, the drink went on sale in Austria.', 'On the first of April, nineteen eighty-seven, the drink went on sale in Austria.', 'R1'),
 (3, 'p3_07', 'It cost about $2 a can, far more than other soft drinks.', 'It cost about two dollars a can, far more than other soft drinks.', 'R2'),
 (3, 'p3_08', 'That was deliberate.', None, 'R2'),
 (3, 'p3_09', '"If we\'d only had a 15 percent price premium, we\'d merely be a premium brand among soft drinks."', "If we'd only had a fifteen percent price premium, we'd merely be a premium brand among soft drinks.", 'R2'),
 (3, 'p3_10', 'He did not want the best soft drink. He wanted a new kind of drink, with its own price.', None, 'R2'),
 (3, 'p3_11', 'As for the flavour, he was just as direct.', None, 'R2'),
 (3, 'p3_12', '"Taste is of no importance whatsoever."', None, 'R2'),
 (4, 'p4_01', 'A strange new drink at a high price needed people to talk about it.', None, 'R2'),
 (4, 'p4_02', 'In the early 1990s, they did. A rumour went around Ibiza.', 'In the early nineteen nineties, they did. A rumour went around Ibiza.', 'R2'),
 (4, 'p4_03', 'It said that taurine, one of the ingredients, came from bull testicles.', None, 'R2'),
 (4, 'p4_04', 'Bloomberg reported that the company let the rumour run.', None, 'R2'),
 (4, 'p4_05', 'Mateschitz explained why.', 'Mateschitz explained why.', 'R2'),
 (4, 'p4_06', '"The most dangerous thing for a branded product is low interest."', None, 'R2'),
 (4, 'p4_07', 'He was asked if the controversy had been deliberate.', None, 'R2'),
 (4, 'p4_08', '"Yes. We expected it. It was a part of the strategy from the beginning."', None, 'R2'),
 (4, 'p4_09', 'Regulators were less amused.', None, 'R8'),
 (4, 'p4_10', 'France kept the original recipe off its shelves for 12 years.', 'France kept the original recipe off its shelves for twelve years.', 'R8'),
 (4, 'p4_11', 'Its food safety agency said that "the safety of use was not guaranteed".', None, 'R8'),
 (4, 'p4_12', 'So Red Bull sold the French a version with caffeine, but without taurine.', None, 'R8'),
 (4, 'p4_13', 'In July 2008, the ban ended. Under European rules, France could not block a product sold in other member states without proof of a health risk.', 'In July two thousand and eight, the ban ended. Under European rules, France could not block a product sold in other member states without proof of a health risk.', 'R8'),
 (4, 'p4_14', 'Red Bull agreed to print warnings on the can. And the original went on sale.', None, 'R8'),
 (5, 'p5_01', 'By then, Red Bull had stopped behaving like a drinks company.', None, 'R2'),
 (5, 'p5_02', 'It did not just sponsor sport. It bought it.', None, 'R4'),
 (5, 'p5_03', 'In November 2004, Mateschitz confirmed that he had bought the Jaguar Formula One team from Ford.', 'In November two thousand and four, Mateschitz confirmed that he had bought the Jaguar Formula One team from Ford.', 'R9'),
 (5, 'p5_04', 'The price was never published. It has been reported as a nominal $1.', 'The price was never published. It has been reported as a nominal one dollar.', 'R9'),
 (5, 'p5_05', 'A year later he bought a second team, Minardi.', None, 'R4'),
 (5, 'p5_06', 'He bought a football club in Salzburg. Then a small club in Germany, which became RB Leipzig and reached the Bundesliga in 2016.', 'He bought a football club in Salzburg. Then a small club in Germany, which became R B Leipzig and reached the Bundesliga in twenty sixteen.', 'R4'),
 (5, 'p5_07', 'By 2011, the company was backing more than 500 athletes in 97 sports.', 'By twenty eleven, the company was backing more than five hundred athletes in ninety-seven sports.', 'R2'),
 (5, 'p5_08', 'The two racing teams alone cost about $200 million a year.', 'The two racing teams alone cost about two hundred million dollars a year.', 'R2'),
 (5, 'p5_09', 'Mateschitz admitted that they did not pay for themselves.', 'Mateschitz admitted that they did not pay for themselves.', 'R2'),
 (5, 'p5_10', '"In literal financial terms, our sports teams are not yet profitable, but in value terms, they are."', None, 'R2'),
 (5, 'p5_11', "The value showed up on the track. Red Bull Racing has won 6 constructors' championships.", "The value showed up on the track. Red Bull Racing has won six constructors' championships.", 'R10'),
 (5, 'p5_12', 'Sebastian Vettel won 4 world titles in its cars. Max Verstappen won 4 in a row.', 'Sebastian Vettel won four world titles in its cars. Max Verstappen won four in a row.', 'R10'),
 (5, 'p5_13', 'Every one of them was won in a car painted like a can.', None, 'R10'),
 (6, 'p6_01', 'In 2012, the idea reached its limit.', 'In twenty twelve, the idea reached its limit.', 'R5'),
 (6, 'p6_02', 'An Austrian skydiver named Felix Baumgartner had been working with Red Bull since 1996.', 'An Austrian skydiver named Felix Baumgartner had been working with Red Bull since nineteen ninety-six.', 'R2'),
 (6, 'p6_03', 'The plan was called Stratos. It took 5 years to prepare.', 'The plan was called Stratos. It took five years to prepare.', 'R5 R6'),
 (6, 'p6_04', 'A helium balloon would carry him to the edge of space. Then he would step off.', None, 'R6'),
 (6, 'p6_05', 'On the 14th of October, over Roswell, New Mexico, the balloon rose to about 39 kilometres.', 'On the fourteenth of October, over Roswell, New Mexico, the balloon rose to about thirty-nine kilometres.', 'R5 R6'),
 (6, 'p6_06', 'He fell at more than 1,300 kilometres an hour.', 'He fell at more than thirteen hundred kilometres an hour.', 'R5 R6'),
 (6, 'p6_07', 'Red Bull says he was the first person to break the sound barrier without an engine.', None, 'R6'),
 (6, 'p6_08', 'And he landed safely.', None, 'R5'),
 (6, 'p6_09', 'YouTube counted more than 8 million streams at the same moment.', 'YouTube counted more than eight million streams at the same moment.', 'R5'),
 (6, 'p6_10', 'And for about two hours, they were watching a mission with an energy drink in its name.', None, 'R5'),
 (7, 'p7_01', 'Two years later, the slogan ended up in court.', None, 'R7'),
 (7, 'p7_02', 'A class action in New York accused Red Bull of misleading its customers.', None, 'R7'),
 (7, 'p7_03', 'The version that went around the world was that a man had sued because the drink did not give him wings.', None, 'R7'),
 (7, 'p7_04', 'The core of the complaint was caffeine.', None, 'R7'),
 (7, 'p7_05', 'It said the drink was no more effective than a cup of coffee, despite adverts that promised more performance and concentration.', None, 'R7'),
 (7, 'p7_06', 'In 2014, Red Bull agreed to pay $13 million.', 'In twenty fourteen, Red Bull agreed to pay thirteen million dollars.', 'R7'),
 (7, 'p7_07', 'Anyone in America who had bought a can since 2002 could claim $10 in cash, or $15 of Red Bull.', 'Anyone in America who had bought a can since two thousand and two could claim ten dollars in cash, or fifteen dollars of Red Bull.', 'R7'),
 (7, 'p7_08', 'No receipt was needed.', None, 'R7'),
 (7, 'p7_09', 'Red Bull said it settled to "avoid the cost and distraction of litigation".', None, 'R7'),
 (7, 'p7_10', 'And it said its marketing had "always been truthful and accurate".', None, 'R7'),
 (8, 'p8_01', 'A large share of Red Bull still belonged to the family in Thailand. And in 2012, their name was in the news for another reason.', 'A large share of Red Bull still belonged to the family in Thailand. And in twenty twelve, their name was in the news for another reason.', 'R11 R16'),
 (8, 'p8_02', 'On the 3rd of September, in Bangkok, a Ferrari hit a police officer on a motorcycle. The officer died.', 'On the third of September, in Bangkok, a Ferrari hit a police officer on a motorcycle. The officer died.', 'R11 R12'),
 (8, 'p8_03', 'The driver was Vorayuth Yoovidhya, 27 years old, a grandson of Chaleo.', 'The driver was Vor-ah-yoot Yoo-wit-ta-ya, twenty-seven years old, a grandson of Chah-lay-oh.', 'R11 R12'),
 (8, 'p8_04', 'NPR reported that he first said his chauffeur had been driving, then admitted that he was at the wheel.', 'N P R reported that he first said his chauffeur had been driving, then admitted that he was at the wheel.', 'R11'),
 (8, 'p8_05', 'He was charged, and released on bail.', None, 'R11'),
 (8, 'p8_06', 'He then missed his court dates. In 2017, he left the country.', 'He then missed his court dates. In twenty seventeen, he left the country.', 'R11 R12'),
 (8, 'p8_07', 'In July 2020, the Thai authorities dropped every charge.', 'In July twenty twenty, the Thai authorities dropped every charge.', 'R11'),
 (8, 'p8_08', 'After a public outcry, new charges were filed the following month.', None, 'R12'),
 (8, 'p8_09', 'In April 2025, a Thai court sentenced two former prosecutors to prison, for altering statements to lower the recorded speed of the car. The case went to appeal.', 'In April twenty twenty-five, a Thai court sentenced two former prosecutors to prison, for altering statements to lower the recorded speed of the car. The case went to appeal.', 'R13'),
 (8, 'p8_10', 'Vorayuth himself has not stood trial. At the time of that ruling, he was still a fugitive.', 'Vor-ah-yoot himself has not stood trial. At the time of that ruling, he was still a fugitive.', 'R13'),
 (8, 'p8_11', 'The last charge against him expires on the 3rd of September, 2027.', 'The last charge against him expires on the third of September, twenty twenty-seven.', 'R12 R13'),
 (8, 'p8_12', 'The case is against him, not the company. But it carries the family name.', None, 'R11 R13'),
 (9, 'p9_01', 'Dietrich Mateschitz died on the 22nd of October, 2022. He was 78.', 'Dietrich Mateschitz died on the twenty-second of October, twenty twenty-two. He was seventy-eight.', 'R3 R4'),
 (9, 'p9_02', "The news was announced at the United States Grand Prix. The next day, his team won the constructors' championship.", "The news was announced at the United States Grand Prix. The next day, his team won the constructors' championship.", 'R3 R4'),
 (9, 'p9_03', 'His 49% passed to his son, Mark, who was 30.', 'His forty-nine percent passed to his son, Mark, who was thirty.', 'R14'),
 (9, 'p9_04', 'Mark gave up his job at the company. "I will concentrate on my role as a shareholder."', None, 'R14'),
 (9, 'p9_05', 'The year after, that role paid him a dividend of $615 million.', 'The year after, that role paid him a dividend of six hundred and fifteen million dollars.', 'R14'),
 (9, 'p9_06', 'His father had never sold shares to the public, and he had explained why.', None, 'R2'),
 (9, 'p9_07', '"It\'s not a question of money. It\'s a question of fun."', "It's not a question of money. It's a question of fun.", 'R2'),
 (9, 'p9_08', 'In 2010, Red Bull sold 4.2 billion cans.', 'In twenty ten, Red Bull sold four point two billion cans.', 'R2'),
 (9, 'p9_09', 'In 2025, it sold nearly 14 billion, in 178 countries.', 'In twenty twenty-five, it sold nearly fourteen billion, in one hundred and seventy-eight countries.', 'R1'),
 (9, 'p9_10', 'Its turnover passed 12 billion euros.', 'Its turnover passed twelve billion euros.', 'R1'),
 (9, 'p9_11', 'The drink began as a tonic for labourers in Thailand.', None, 'R15'),
 (9, 'p9_12', 'The can, the price, the teams and the jump were all added later, by a man who used to sell toothpaste.', None, 'R2'),
 (9, 'p9_13', 'He never claimed that taste was the point.', None, 'R2'),
 (9, 'p9_14', 'He made sure you had heard of it.', None, ''),
 (10, 'r1', 'A Thai tonic for labourers.', None, 'R15'),
 (10, 'r2', 'An Austrian salesman with jet lag.', None, 'R2'),
 (10, 'r3', 'A small can at a high price.', None, 'R2'),
 (10, 'r4', 'A rumour the company let run.', None, 'R2'),
 (10, 'r5', 'Two racing teams, and a man falling from the edge of space.', None, 'R4 R5'),
 (10, 'r6', 'And nearly 14 billion cans a year.', 'And nearly fourteen billion cans a year.', 'R1'),
 (10, 'r7', 'The drink was only ever half of the product. The other half was the story.', None, ''),
 (10, 'out01', 'This has been Tycoon Media.', None, ''),
 (10, 'out02', 'If you want more stories like this, subscribe, and tell me in the comments which company I should break down next.', None, ''),
]
EDITS = {}
# chunks: k01 = the cold open; then one ElevenLabs chunk per chapter, split at a line boundary over 1,750 characters
CHUNKS = [('k01', [l[1] for l in L if l[0] == 0])]
_n = 2
for ch in sorted({l[0] for l in L if l[0] > 0}):
    cur, size = [], 0
    for c, i, d, e, s_ in [l for l in L if l[0] == ch]:
        t = len(e or d) + 1
        if cur and size + t > 1820: CHUNKS.append((f'k{_n:02d}', cur)); _n += 1; cur, size = [], 0
        cur.append(i); size += t
    CHUNKS.append((f'k{_n:02d}', cur)); _n += 1

def spoken(i):
    c, i_, d, e, s = next(l for l in L if l[1] == i); return e or d

if __name__ == '__main__':
    os.makedirs(f'{ROOT}/tts/ev/vincent', exist_ok=True)
    assert len({l[1] for l in L}) == len(L), 'duplicate ids'
    json.dump([[c, i, EDITS.get(i, {}).get('text', d)] for c, i, d, e, s in L], open(f'{ROOT}/tts/vo.json', 'w'), indent=0)
    json.dump(EDITS, open(f'{ROOT}/tts/ev/vincent/edits.json', 'w'), indent=1)
    json.dump({i: (e or d) for c, i, d, e, s in L}, open(f'{ROOT}/tts/ev/el_text.json', 'w'), indent=0)
    json.dump([{'id': k, 'lines': ls} for k, ls in CHUNKS], open(f'{ROOT}/tts/ev/vincent/chunks.json', 'w'), indent=1)
    with open(f'{ROOT}/script/script.md', 'w') as f:
        f.write('# The Story of Red Bull: script\n\n')
        for c, i, d, e, s in L:
            f.write(f'- `{i}` {d}' + (f'  _[{s}]_' if s else '') + '\n')
    words = sum(len(d.split()) for c, i, d, e, s in L)
    print(len(L), 'lines,', words, 'words, about', round(words / 135, 1), 'min of speech;', len(CHUNKS), 'chunks:',
          ', '.join(f'{k} {sum(len(spoken(i)) + 1 for i in ls)}' for k, ls in CHUNKS))

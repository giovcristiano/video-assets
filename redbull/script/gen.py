head = '''"""The Red Bull film: script lines (display text, what ElevenLabs was given, sources in facts.md), written to the files the kit reads.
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
'''
M='Mateschitz'; C='Chah-lay-oh Yoo-wit-ta-ya'; CL='Chah-lay-oh'
L = [
 (0,'co01','The 14th of October, 2012.','The fourteenth of October, twenty twelve.','R5'),
 (0,'co02','A man stood on the step of a capsule, 128,100 feet above New Mexico.','A man stood on the step of a capsule, one hundred and twenty-eight thousand, one hundred feet above New Mexico.','R5'),
 (0,'co03','More than 8 million live streams were watching on YouTube, all at the same moment.','More than eight million live streams were watching on YouTube, all at the same moment.','R5'),
 (0,'co04','Then he jumped.',None,'R5'),
 (0,'co05','He fell for 4 minutes and 19 seconds, and he broke the speed of sound.','He fell for four minutes and nineteen seconds, and he broke the speed of sound.','R6'),
 (0,'co06','It was not paid for by a space agency. It was paid for by a soft drink.',None,'R5 R6'),
 (0,'co07','A drink whose own co-founder once said that its taste was "of no importance whatsoever".',None,'R2'),
 (0,'co08','This is the story of Red Bull.',None,''),
 (0,'co09','Of a tonic for Thai labourers, an Austrian salesman, and the most ambitious advertising ever built around a can.',None,''),

 (1,'p1_01','The story does not start in Austria. It starts in Thailand.',None,'R15'),
 (1,'p1_02','In the 1970s, a businessman named Chaleo Yoovidhya developed an energy tonic.',f'In the nineteen seventies, a businessman named {C} developed an energy tonic.','R15'),
 (1,'p1_03','He had been born into modest circumstances. And his drink was made for people who worked with their hands.',None,'R15'),
 (1,'p1_04','It was meant to fight fatigue among labourers.',None,'R15'),
 (1,'p1_05','He called it Krating Daeng.','He called it Kra-ting Dang.','R3 R15'),
 (1,'p1_06','In English, that means "red bull".',None,'R3'),
 (1,'p1_07','It was a Thai drink, for Thai workers.',None,'R15'),
 (1,'p1_08','Then, in 1982, an Austrian on a business trip drank one.','Then, in nineteen eighty-two, an Austrian on a business trip drank one.','R2 R15'),

 (2,'p2_01','His name was Dietrich Mateschitz.',f'His name was Dietrich {M}.','R2 R3'),
 (2,'p2_02','He was born in 1944, in a small town in the Austrian state of Styria.','He was born in nineteen forty-four, in a small town in the Austrian state of Styria.','R2 R3'),
 (2,'p2_03','He took 10 years to finish a business degree in Vienna.','He took ten years to finish a business degree in Vienna.','R2'),
 (2,'p2_04','Then he spent another 10 in marketing, at a German toothpaste company called Blendax.','Then he spent another ten in marketing, at a German toothpaste company called Blendax.','R2 R3'),
 (2,'p2_05','By 38, he was tired of it.','By thirty-eight, he was tired of it.','R2'),
 (2,'p2_06','"All I could see was the same gray airplanes, the same gray suits, the same gray faces."',None,'R2'),
 (2,'p2_07','On a trip to Thailand in 1982, he tried Krating Daeng.','On a trip to Thailand in nineteen eighty-two, he tried Kra-ting Dang.','R2'),
 (2,'p2_08','As Bloomberg told it, the drink cured his jet lag.',None,'R2'),
 (2,'p2_09','And he had an idea. Take the drink, add bubbles, and sell it to the West.',None,'R2'),
 (2,'p2_10','In 1984, he went to Chaleo with an offer.',f'In nineteen eighty-four, he went to {CL} with an offer.','R2 R16'),
 (2,'p2_11','Each man would put in $500,000.','Each man would put in five hundred thousand dollars.','R2 R15'),
 (2,'p2_12','Each would own 49% of a new company. The last 2% went to Chaleo\'s son.',f"Each would own forty-nine percent of a new company. The last two percent went to {CL}'s son.",'R2 R15'),
 (2,'p2_13','The company would be called Red Bull.',None,'R2 R16'),

 (3,'p3_01','Mateschitz did not launch for three years.',f'{M} did not launch for three years.','R1'),
 (3,'p3_02','From 1984 to 1987, by the company\'s own account, he worked on the formula, the packaging and the marketing.',"From nineteen eighty-four to nineteen eighty-seven, by the company's own account, he worked on the formula, the packaging and the marketing.",'R1'),
 (3,'p3_03','An agency run by Johannes Kastner produced about 50 designs over a year and a half.','An agency run by Johannes Kastner produced about fifty designs over a year and a half.','R2'),
 (3,'p3_04','The slogan, Bloomberg later reported, arrived at 3 in the morning.','The slogan, Bloomberg later reported, arrived at three in the morning.','R2'),
 (3,'p3_05','"Red Bull gives you wings."',None,'R2'),
 (3,'p3_06','On the 1st of April, 1987, the drink went on sale in Austria.','On the first of April, nineteen eighty-seven, the drink went on sale in Austria.','R1'),
 (3,'p3_07','It cost about $2 a can, far more than other soft drinks.','It cost about two dollars a can, far more than other soft drinks.','R2'),
 (3,'p3_08','That was deliberate.',None,'R2'),
 (3,'p3_09','"If we\'d only had a 15 percent price premium, we\'d merely be a premium brand among soft drinks."',"If we'd only had a fifteen percent price premium, we'd merely be a premium brand among soft drinks.",'R2'),
 (3,'p3_10','He did not want the best soft drink. He wanted a new kind of drink, with its own price.',None,'R2'),
 (3,'p3_11','As for the flavour, he was just as direct.',None,'R2'),
 (3,'p3_12','"Taste is of no importance whatsoever."',None,'R2'),

 (4,'p4_01','A strange new drink at a high price needed people to talk about it.',None,'R2'),
 (4,'p4_02','In the early 1990s, they did. A rumour went around Ibiza.','In the early nineteen nineties, they did. A rumour went around Ibiza.','R2'),
 (4,'p4_03','It said that taurine, one of the ingredients, came from bull testicles.',None,'R2'),
 (4,'p4_04','Bloomberg reported that the company let the rumour run.',None,'R2'),
 (4,'p4_05','Mateschitz explained why.',f'{M} explained why.','R2'),
 (4,'p4_06','"The most dangerous thing for a branded product is low interest."',None,'R2'),
 (4,'p4_07','He was asked if the controversy had been deliberate.',None,'R2'),
 (4,'p4_08','"Yes. We expected it. It was a part of the strategy from the beginning."',None,'R2'),
 (4,'p4_09','Regulators were less amused.',None,'R8'),
 (4,'p4_10','France kept the original recipe off its shelves for 12 years.','France kept the original recipe off its shelves for twelve years.','R8'),
 (4,'p4_11','Its food safety agency said that "the safety of use was not guaranteed".',None,'R8'),
 (4,'p4_12','So Red Bull sold the French a version with caffeine, but without taurine.',None,'R8'),
 (4,'p4_13','In July 2008, the ban ended. Under European rules, France could not block a product sold in other member states without proof of a health risk.','In July two thousand and eight, the ban ended. Under European rules, France could not block a product sold in other member states without proof of a health risk.','R8'),
 (4,'p4_14','Red Bull agreed to print warnings on the can. And the original went on sale.',None,'R8'),

 (5,'p5_01','By then, Red Bull had stopped behaving like a drinks company.',None,'R2'),
 (5,'p5_02','It did not just sponsor sport. It bought it.',None,'R4'),
 (5,'p5_03','In November 2004, Mateschitz confirmed that he had bought the Jaguar Formula One team from Ford.',f'In November two thousand and four, {M} confirmed that he had bought the Jaguar Formula One team from Ford.','R9'),
 (5,'p5_04','The price was never published. It has been reported as a nominal $1.','The price was never published. It has been reported as a nominal one dollar.','R9'),
 (5,'p5_05','A year later he bought a second team, Minardi.',None,'R4'),
 (5,'p5_06','He bought a football club in Salzburg. Then a small club in Germany, which became RB Leipzig and reached the Bundesliga in 2016.','He bought a football club in Salzburg. Then a small club in Germany, which became R B Leipzig and reached the Bundesliga in twenty sixteen.','R4'),
 (5,'p5_07','By 2011, the company was backing more than 500 athletes in 97 sports.','By twenty eleven, the company was backing more than five hundred athletes in ninety-seven sports.','R2'),
 (5,'p5_08','The two racing teams alone cost about $200 million a year.','The two racing teams alone cost about two hundred million dollars a year.','R2'),
 (5,'p5_09','Mateschitz admitted that they did not pay for themselves.',f'{M} admitted that they did not pay for themselves.','R2'),
 (5,'p5_10','"In literal financial terms, our sports teams are not yet profitable, but in value terms, they are."',None,'R2'),
 (5,'p5_11','The value showed up on the track. Red Bull Racing has won 6 constructors\' championships.',"The value showed up on the track. Red Bull Racing has won six constructors' championships.",'R10'),
 (5,'p5_12','Sebastian Vettel won 4 world titles in its cars. Max Verstappen won 4 in a row.','Sebastian Vettel won four world titles in its cars. Max Verstappen won four in a row.','R10'),
 (5,'p5_13','Every one of them was won in a car painted like a can.',None,'R10'),

 (6,'p6_01','In 2012, the idea reached its limit.','In twenty twelve, the idea reached its limit.','R5'),
 (6,'p6_02','An Austrian skydiver named Felix Baumgartner had been working with Red Bull since 1996.','An Austrian skydiver named Felix Baumgartner had been working with Red Bull since nineteen ninety-six.','R2'),
 (6,'p6_03','The plan was called Stratos. It took 5 years to prepare.','The plan was called Stratos. It took five years to prepare.','R5 R6'),
 (6,'p6_04','A helium balloon would carry him to the edge of space. Then he would step off.',None,'R6'),
 (6,'p6_05','On the 14th of October, over Roswell, New Mexico, the balloon rose to about 39 kilometres.','On the fourteenth of October, over Roswell, New Mexico, the balloon rose to about thirty-nine kilometres.','R5 R6'),
 (6,'p6_06','He fell at more than 1,300 kilometres an hour.','He fell at more than thirteen hundred kilometres an hour.','R5 R6'),
 (6,'p6_07','Red Bull says he was the first person to break the sound barrier without an engine.',None,'R6'),
 (6,'p6_08','And he landed safely.',None,'R5'),
 (6,'p6_09','YouTube counted more than 8 million streams at the same moment.','YouTube counted more than eight million streams at the same moment.','R5'),
 (6,'p6_10','And for about two hours, they were watching a mission with an energy drink in its name.',None,'R5'),

 (7,'p7_01','Two years later, the slogan ended up in court.',None,'R7'),
 (7,'p7_02','A class action in New York accused Red Bull of misleading its customers.',None,'R7'),
 (7,'p7_03','The version that went around the world was that a man had sued because the drink did not give him wings.',None,'R7'),
 (7,'p7_04','The core of the complaint was caffeine.',None,'R7'),
 (7,'p7_05','It said the drink was no more effective than a cup of coffee, despite adverts that promised more performance and concentration.',None,'R7'),
 (7,'p7_06','In 2014, Red Bull agreed to pay $13 million.','In twenty fourteen, Red Bull agreed to pay thirteen million dollars.','R7'),
 (7,'p7_07','Anyone in America who had bought a can since 2002 could claim $10 in cash, or $15 of Red Bull.','Anyone in America who had bought a can since two thousand and two could claim ten dollars in cash, or fifteen dollars of Red Bull.','R7'),
 (7,'p7_08','No receipt was needed.',None,'R7'),
 (7,'p7_09','Red Bull said it settled to "avoid the cost and distraction of litigation".',None,'R7'),
 (7,'p7_10','And it said its marketing had "always been truthful and accurate".',None,'R7'),

 (8,'p8_01','A large share of Red Bull still belonged to the family in Thailand. And in 2012, their name was in the news for another reason.','A large share of Red Bull still belonged to the family in Thailand. And in twenty twelve, their name was in the news for another reason.','R11 R16'),
 (8,'p8_02','On the 3rd of September, in Bangkok, a Ferrari hit a police officer on a motorcycle. The officer died.','On the third of September, in Bangkok, a Ferrari hit a police officer on a motorcycle. The officer died.','R11 R12'),
 (8,'p8_03','The driver was Vorayuth Yoovidhya, 27 years old, a grandson of Chaleo.',f'The driver was Vor-ah-yoot Yoo-wit-ta-ya, twenty-seven years old, a grandson of {CL}.','R11 R12'),
 (8,'p8_04','NPR reported that he first said his chauffeur had been driving, then admitted that he was at the wheel.','N P R reported that he first said his chauffeur had been driving, then admitted that he was at the wheel.','R11'),
 (8,'p8_05','He was charged, and released on bail.',None,'R11'),
 (8,'p8_06','He then missed his court dates. In 2017, he left the country.','He then missed his court dates. In twenty seventeen, he left the country.','R11 R12'),
 (8,'p8_07','In July 2020, the Thai authorities dropped every charge.','In July twenty twenty, the Thai authorities dropped every charge.','R11'),
 (8,'p8_08','After a public outcry, new charges were filed the following month.',None,'R12'),
 (8,'p8_09','In April 2025, a Thai court sentenced two former prosecutors to prison, for altering statements to lower the recorded speed of the car. The case went to appeal.','In April twenty twenty-five, a Thai court sentenced two former prosecutors to prison, for altering statements to lower the recorded speed of the car. The case went to appeal.','R13'),
 (8,'p8_10','Vorayuth himself has not stood trial. At the time of that ruling, he was still a fugitive.','Vor-ah-yoot himself has not stood trial. At the time of that ruling, he was still a fugitive.','R13'),
 (8,'p8_11','The last charge against him expires on the 3rd of September, 2027.','The last charge against him expires on the third of September, twenty twenty-seven.','R12 R13'),
 (8,'p8_12','The case is against him, not the company. But it carries the family name.',None,'R11 R13'),

 (9,'p9_01','Dietrich Mateschitz died on the 22nd of October, 2022. He was 78.',f'Dietrich {M} died on the twenty-second of October, twenty twenty-two. He was seventy-eight.','R3 R4'),
 (9,'p9_02','The news was announced at the United States Grand Prix. The next day, his team won the constructors\' championship.',"The news was announced at the United States Grand Prix. The next day, his team won the constructors' championship.",'R3 R4'),
 (9,'p9_03','His 49% passed to his son, Mark, who was 30.',"His forty-nine percent passed to his son, Mark, who was thirty.",'R14'),
 (9,'p9_04','Mark gave up his job at the company. "I will concentrate on my role as a shareholder."',None,'R14'),
 (9,'p9_05','The year after, that role paid him a dividend of $615 million.','The year after, that role paid him a dividend of six hundred and fifteen million dollars.','R14'),
 (9,'p9_06','His father had never sold shares to the public, and he had explained why.',None,'R2'),
 (9,'p9_07','"It\'s not a question of money. It\'s a question of fun."',"It's not a question of money. It's a question of fun.",'R2'),
 (9,'p9_08','In 2010, Red Bull sold 4.2 billion cans.','In twenty ten, Red Bull sold four point two billion cans.','R2'),
 (9,'p9_09','In 2025, it sold nearly 14 billion, in 178 countries.','In twenty twenty-five, it sold nearly fourteen billion, in one hundred and seventy-eight countries.','R1'),
 (9,'p9_10','Its turnover passed 12 billion euros.','Its turnover passed twelve billion euros.','R1'),
 (9,'p9_11','The drink began as a tonic for labourers in Thailand.',None,'R15'),
 (9,'p9_12','The can, the price, the teams and the jump were all added later, by a man who used to sell toothpaste.',None,'R2'),
 (9,'p9_13','He never claimed that taste was the point.',None,'R2'),
 (9,'p9_14','He made sure you had heard of it.',None,''),
 (10,'r1','A Thai tonic for labourers.',None,'R15'),
 (10,'r2','An Austrian salesman with jet lag.',None,'R2'),
 (10,'r3','A small can at a high price.',None,'R2'),
 (10,'r4','A rumour the company let run.',None,'R2'),
 (10,'r5','Two racing teams, and a man falling from the edge of space.',None,'R4 R5'),
 (10,'r6','And nearly 14 billion cans a year.','And nearly fourteen billion cans a year.','R1'),
 (10,'r7','The drink was only ever half of the product. The other half was the story.',None,''),
 (10,'out01','This has been Tycoon Media.',None,''),
 (10,'out02','If you want more stories like this, subscribe, and tell me in the comments which company I should break down next.',None,''),
]
# ---- the long cut (26 Nov): new lines, inserted after the id given. Old lines keep their recorded takes (chunks k01-k11); new lines are chunked on their own (k12...).
MK='Mark-ran-shtet'
INS = [
 ('p1_02', [
  ('x1_01','His parents were poor immigrants from Hainan, in China. They raised ducks.','His parents were poor immigrants from High-nahn, in China. They raised ducks.','R17'),
  ('x1_02','In the 1950s, in his early twenties, he moved to Bangkok to sell medicine. Then he started a small drug company of his own.','In the nineteen fifties, in his early twenties, he moved to Bangkok to sell medicine. Then he started a small drug company of his own.','R17'),
 ]),
 ('p1_06', [
  ('x1_03','It came in a small amber glass bottle, like medicine. It was sweet, and it had no bubbles.',None,'R17'),
  ('x1_04','A bottle cost about 10 baht. The people who bought it drove trucks, taxis and tuk-tuks, or worked on building sites.','A bottle cost about ten baht. The people who bought it drove trucks, taxis and tuk-tuks, or worked on building sites.','R17'),
  ('x1_05','On the label, two wild bulls charged at each other in front of a yellow sun.',None,'R17'),
  ('x1_06','The company sponsored Thai boxing, and the drink became part of the sport.',None,'R17'),
  ('x1_07','Years later, the man running the family firm admitted how it began. "At first it was not very popular, actually."',None,'R17'),
 ]),
 ('p2_02', [('x2_01','Both of his parents were teachers.',None,'R2')]),
 ('p2_03', [('x2_02','He paid the bills by working as a ski instructor, and he graduated at 28.','He paid the bills by working as a ski instructor, and he graduated at twenty-eight.','R2')]),
 ('p2_08', [('x2_03','Then, in Hong Kong, he read something that stayed with him. The biggest corporate taxpayer in Japan that year was a company that made tonics just like it.',None,'R2')]),
 ('p2_13', [('x2_05','Chaleo stayed in Thailand, as a silent partner. The selling would be done by the Austrian.',f'{CL} stayed in Thailand, as a silent partner. The selling would be done by the Austrian.','R2')]),
 ('p3_02', [('x3_01','One business school account says he also waited three years for a licence to sell it in Austria.',None,'R20')]),
 ('p3_05', [
  ('x3_02','When the drink was tested on consumers in Britain, the research firm\'s verdict was brutal.',None,'R2'),
  ('x3_03','"No other new product has ever failed this convincingly."',None,'R2'),
  ('x3_04','In another survey, half the people who tried it disliked the flavour.',None,'R20'),
  ('x3_05','He launched it anyway.',None,'R1'),
 ]),
 ('p3_06', [('x3_06','In its first year, it sold about a million cans.',None,'R19')]),
 ('p3_12', [
  ('x3_07','He had a different word for what he was selling. "It\'s an efficiency product."',None,'R2'),
  ('x3_08','"I\'m talking about improving endurance, concentration, reaction time."',None,'R2'),
  ('x3_09','A can held 80 milligrams of caffeine. That is about the same as a cup of coffee.','A can held eighty milligrams of caffeine. That is about the same as a cup of coffee.','R2'),
  ('x3_10','Years later, he described the bet in one sentence. "There is no existing market for Red Bull, but Red Bull will create it."',None,'R17'),
  # ---- chapter 4, The Spread
  ('x4_01','For five years, Red Bull was an Austrian curiosity.',None,'R19'),
  ('x4_02','In 1992, it crossed its first borders, into Hungary and Slovenia.','In nineteen ninety-two, it crossed its first borders, into Hungary and Slovenia.','R19'),
  ('x4_03','In March 1994, it arrived in Germany. By June, the Associated Press reported, it had a quarter of the country\'s sports drink market.','In March nineteen ninety-four, it arrived in Germany. By June, the Associated Press reported, it had a quarter of the country\'s sports drink market.','R19'),
  ('x4_04','Britain came the same year. And in 1997, the United States, starting in California, Oregon, Texas and Colorado.','Britain came the same year. And in nineteen ninety-seven, the United States, starting in California, Oregon, Texas and Colorado.','R19'),
  ('x4_05','The can was 8.3 ounces. The price was $2.','The can was eight point three ounces. The price was two dollars.','R19 R18'),
  ('x4_06','The method was the same everywhere, and it did not look like advertising.',None,'R18'),
  ('x4_07','Students were given free cases, and encouraged to throw parties.',None,'R18'),
  ('x4_08','Staff drove around in silver cars with a giant can strapped to the back. Their job was to find people who needed energy, and hand them a free one.',None,'R18'),
  ('x4_09','Red Bull called them consumer educators.',None,'R18'),
  ('x4_10','There were no billboards, and no Super Bowl adverts. The television spots were simple cartoons.',None,'R18 R19'),
  ('x4_11','A brand consultant told Fast Company why it worked. "Cool college students have become Red Bull\'s best ambassadors because they carry the most credibility."',None,'R18'),
  ('x4_12','In bars, it was mixed with vodka. That became a standard order around the world.',None,'R18'),
  ('x4_13','Even its critics helped. Mateschitz said so himself.',f'Even its critics helped. {M} said so himself.','R2'),
  ('x4_14','"In the beginning, the high-school teachers who were against the product were at least as important as the students who were for it."',None,'R2'),
  ('x4_15','In 1998, the company sold 300 million cans. By the end of 1999, it was in more than 50 countries.','In nineteen ninety-eight, the company sold three hundred million cans. By the end of nineteen ninety-nine, it was in more than fifty countries.','R19'),
  ('x4_16','Imitators followed, by the dozen. One was called Whoop Ass. Another, Red Devil.',None,'R18'),
  ('x4_17','By 2004, Red Bull expected to sell one and a half billion cans a year.','By two thousand and four, Red Bull expected to sell one and a half billion cans a year.','R20'),
  ('x4_18','By 2011, more than a billion a year were sold in the United States alone.','By twenty eleven, more than a billion a year were sold in the United States alone.','R2'),
 ]),
 ('p4_14', [
  ('x5_01','France was not alone. Denmark banned the drink for a time as well.',None,'R2'),
  ('x5_02','In 2001, Sweden\'s food agency opened an investigation, after reports that at least three people had died after drinking it.','In two thousand and one, Sweden\'s food agency opened an investigation, after reports that at least three people had died after drinking it.','R21'),
  ('x5_03','It warned the public not to mix Red Bull with alcohol, and not to drink it after exercise.',None,'R21'),
  ('x5_04','Britain\'s food regulator looked at the same reports. It said such drinks were "as safe as any other drinks for adults to consume in moderation".',None,'R21'),
  ('x5_05','Ten years on, Bloomberg went back over the deaths that had been linked to the drink. Investigators, it wrote, had found no connection to Red Bull.',None,'R2'),
  ('x5_06','Mateschitz\'s own answer was shorter. "We have meters and meters of scientific evidence and support."',f'{M}\'s own answer was shorter. "We have meters and meters of scientific evidence and support."','R2'),
  ('x5_07','And every headline, good or bad, carried the name.',None,''),
 ]),
 ('p5_02', [
  ('x6_01','Its first sporting ambassador was an Austrian racing driver, Gerhard Berger.','Its first sporting ambassador was an Austrian racing driver, Gair-hart Bair-ger.','R2'),
  ('x6_02','For a time, it owned most of a Formula One team called Sauber. Then it sold.','For a time, it owned most of a Formula One team called Zow-ber. Then it sold.','R23'),
 ]),
 ('p5_04', [
  ('x6_03','Ford had run Jaguar for five seasons, and wanted out. In its last year, the team scored 9 points.','Ford had run Jaguar for five seasons, and wanted out. In its last year, the team scored nine points.','R23'),
  ('x6_04','Mateschitz put a 31-year-old in charge. His name was Christian Horner.',f'{M} put a thirty-one-year-old in charge. His name was Christian Horner.','R23'),
  ('x6_05','In the first race, in Australia, the cars finished fourth and seventh.',None,'R23'),
  ('x6_06','After two races, Red Bull had more points than Jaguar had scored in the whole of the previous season.',None,'R22'),
 ]),
 ('p5_05', [
  ('x6_07','For 2006, the team signed Adrian Newey, widely considered one of the greatest designers the sport has had.','For two thousand and six, the team signed Adrian New-ee, widely considered one of the greatest designers the sport has had.','R23 R24'),
  ('x6_08','The wins did not come at once. In 2007, at least one of its cars failed to finish in each of the first seven races.','The wins did not come at once. In two thousand and seven, at least one of its cars failed to finish in each of the first seven races.','R22'),
  ('x6_09','Then, in China in 2009, Sebastian Vettel gave the team its first pole position, and its first victory.','Then, in China in two thousand and nine, Sebastian Vettel gave the team its first pole position, and its first victory.','R22'),
  ('x6_10','In 2010, its two drivers collided in Turkey. The team refused to order either one to give way. It won both world championships anyway.','In twenty ten, its two drivers collided in Turkey. The team refused to order either one to give way. It won both world championships anyway.','R22'),
  ('x6_11','Then it won both again, three more times in a row.',None,'R22 R23'),
 ]),
 ('p5_10', [
  ('x6_12','In 2014, with a weaker engine, Red Bull fell behind Mercedes. Vettel left for Ferrari.','In twenty fourteen, with a weaker engine, Red Bull fell behind Mercedes. Vettel left for Ferrari.','R22'),
  ('x6_13','Two years later, the team promoted Max Verstappen. He won on his debut.',None,'R22'),
  ('x6_14','In 2021, he took the drivers\' title, the team\'s first in 8 years.','In twenty twenty-one, he took the drivers\' title, the team\'s first in eight years.','R22'),
  ('x6_15','In 2022, he won 15 races, a record. That year, the team was fined $7 million, for spending more than the sport\'s budget cap allowed in 2021.','In twenty twenty-two, he won fifteen races, a record. That year, the team was fined seven million dollars, for spending more than the sport\'s budget cap allowed in twenty twenty-one.','R22'),
  ('x6_16','And in 2023, Red Bull won 21 of the 22 races.','And in twenty twenty-three, Red Bull won twenty-one of the twenty-two races.','R24 R22'),
 ]),
 ('p5_13', [
  ('x6_17','Then it started to come apart.',None,''),
  ('x6_18','In early 2024, it emerged that a female employee had accused Horner of sexual harassment and controlling behaviour. Red Bull\'s parent company cleared him, twice.','In early twenty twenty-four, it emerged that a female employee had accused Horner of sexual harassment and controlling behaviour. Red Bull\'s parent company cleared him, twice.','R24'),
  ('x6_19','Verstappen\'s father said in public that the team was in danger. "It can\'t go on the way it is. It will explode."',None,'R24'),
  ('x6_20','Adrian Newey left for a rival, Aston Martin.','Adrian New-ee left for a rival, Aston Martin.','R22 R24'),
  ('x6_21','Verstappen still won the title in 2024. But the team finished third.','Verstappen still won the title in twenty twenty-four. But the team finished third.','R22'),
  ('x6_22','On the 9th of July, 2025, after 20 years, Christian Horner was removed. No reason was given in public.','On the ninth of July, twenty twenty-five, after twenty years, Christian Horner was removed. No reason was given in public.','R24'),
  ('x6_23','Months later, a senior Red Bull executive, Oliver Mintzlaff, offered one. "Sometimes you just need a change to shake things up."','Months later, a senior Red Bull executive, Oliver Mints-laff, offered one. "Sometimes you just need a change to shake things up."','R25'),
  ('x6_25','That season, Verstappen won six of the last nine races. It was not enough to keep his title.',None,'R22'),
  ('x6_24','By its 20th anniversary, the team bought for a reported dollar had won 14 world titles, and 130 races.','By its twentieth anniversary, the team bought for a reported dollar had won fourteen world titles, and one hundred and thirty races.','R23'),
  # ---- chapter 7, The Clubs (opens with x7_01, then the old line p5_06)
  ('x7_01','Football turned out to be harder to buy than Formula One.',None,''),
 ]),
]
INS2 = [
 ('p5_06', [
  ('x7_02','The Salzburg club had played in violet and white since 1933.','The Salzburg club had played in violet and white since nineteen thirty-three.','R26'),
  ('x7_03','In April 2005, Red Bull took it over. The name became Red Bull Salzburg. The violet became red, white and blue.','In April two thousand and five, Red Bull took it over. The name became Red Bull Salzburg. The violet became red, white and blue.','R26'),
  ('x7_04','Club officials presented it as a new club, founded in 2005. One of their lines was quoted for years. "There is no tradition, no history, no archive."','Club officials presented it as a new club, founded in two thousand and five. One of their lines was quoted for years. "There is no tradition, no history, no archive."','R26'),
  ('x7_05','Supporters protested. Mateschitz called it "kindergarten stuff".',f'Supporters protested. {M} called it "kindergarten stuff".','R26'),
  ('x7_06','And he explained the colours in one sentence. "The red bull can\'t be violet, or else we couldn\'t call it Red Bull."',None,'R26'),
  ('x7_07','On the 18th of September, 2005, about 1,500 fans walked out of a home match, and did not come back.','On the eighteenth of September, two thousand and five, about fifteen hundred fans walked out of a home match, and did not come back.','R26'),
  ('x7_08','They founded their own club, under the old name, in the old colours. It started in the seventh tier of Austrian football. It won its first match 6-0.','They founded their own club, under the old name, in the old colours. It started in the seventh tier of Austrian football. It won its first match six nil.','R26'),
  ('x7_10','In America, Mateschitz bought the New York MetroStars for more than $100 million, and renamed them as well.',f'In America, {M} bought the New York MetroStars for more than one hundred million dollars, and renamed them as well.','R26'),
  ('x7_11','Germany was harder. The league did not allow a sponsor\'s name in the name of a club. And under a rule known as 50 plus 1, a club\'s members must hold the majority of the votes.','Germany was harder. The league did not allow a sponsor\'s name in the name of a club. And under a rule known as fifty plus one, a club\'s members must hold the majority of the votes.','R27'),
  ('x7_12','Red Bull\'s first target was a club in Leipzig. Protests there ended the bid.',None,'R27'),
  ('x7_13','So it took over a small lower-league club instead, SSV Markranstädt.',f'So it took over a small lower-league club instead, S S V {MK}.','R27 R4'),
  ('x7_14','Someone spread weed killer across its pitch.',None,'R27'),
  ('x7_15','The new club was named RasenBallsport Leipzig. It means lawn ball sports. Everyone shortened it to RB.','The new club was named Rah-zen-ball-shport Leipzig. It means lawn ball sports. Everyone shortened it to R B.','R27'),
  ('x7_16','And the members\' rule? In 2015, one account counted 11 voting members, all of them employees of the drinks company. Each paid 800 euros a year.','And the members\' rule? In twenty fifteen, one account counted eleven voting members, all of them employees of the drinks company. Each paid eight hundred euros a year.','R27'),
  ('x7_17','Borussia Dortmund had more than 100,000.','Borussia Dortmund had more than one hundred thousand.','R27'),
  ('x7_18','Rival fans boycotted matches. The club, the same account said, was stretching the rules. Not breaking them.',None,'R27'),
  ('x7_19','On the pitch, it worked. Leipzig was promoted three times in its first five years.',None,'R27'),
 ]),
 ('p6_02', [
  ('x8_01','He had made his first parachute jump at 16, and served as a parachutist in the Austrian army.','He had made his first parachute jump at sixteen, and served as a parachutist in the Austrian army.','R30'),
  ('x8_02','In 1999, he jumped from the Petronas Towers in Kuala Lumpur. The same year, from the statue of Christ the Redeemer in Rio.','In nineteen ninety-nine, he jumped from the Petronas Towers in Kuala Lumpur. The same year, from the statue of Christ the Redeemer in Rio.','R30'),
  ('x8_03','In 2003, he crossed the English Channel in free fall, wearing a carbon-fibre wing.','In two thousand and three, he crossed the English Channel in free fall, wearing a carbon-fibre wing.','R30'),
 ]),
 ('p6_03', [
  ('x8_04','Guinness World Records put the budget at $20 million.','Guinness World Records put the budget at twenty million dollars.','R28'),
  ('x8_05','The record he was chasing had stood since 1960. It belonged to an American colonel, Joe Kittinger.','The record he was chasing had stood since nineteen sixty. It belonged to an American colonel, Joe Kittinger.','R28 R29'),
  ('x8_06','Kittinger was now 84. Red Bull made him the voice in Baumgartner\'s ear.','Kittinger was now eighty-four. Red Bull made him the voice in Baumgartner\'s ear.','R28'),
  ('x8_18','Fifteen cameras were fixed to the capsule, and five more to his suit.',None,'R28'),
 ]),
 ('p6_04', [
  ('x8_07','Fully inflated, the balloon held about 30 million cubic feet of helium. Guinness lists it as the largest ever to carry a person.','Fully inflated, the balloon held about thirty million cubic feet of helium. Guinness lists it as the largest ever to carry a person.','R28'),
 ]),
 ('p6_05', [
  ('x8_19','The date had a history. On the same day in 1947, Chuck Yeager became the first pilot to break the sound barrier.','The date had a history. On the same day in nineteen forty-seven, Chuck Yay-ger became the first pilot to break the sound barrier.','R28'),
  ('x8_08','The climb took about two hours. On the way up, his visor began to fog.',None,'R28'),
  ('x8_09','At the top, before he stepped off, he said: "I\'m going home now."',None,'R28'),
 ]),
 ('p6_06', [
  ('x8_10','Then he began to spin. He said later that it was "really brutal at times", and that for a few seconds he thought he might pass out.',None,'R28'),
  ('x8_11','He steadied himself. He was supersonic for 30 seconds.','He steadied himself. He was supersonic for thirty seconds.','R28'),
 ]),
 ('p6_10', [
  ('x8_16','The danger in these sports was real. By 2011, Bloomberg counted three athletes backed by Red Bull who had died in accidents.','The danger in these sports was real. By twenty eleven, Bloomberg counted three athletes backed by Red Bull who had died in accidents.','R2'),
  ('x8_17','Mateschitz was asked about the risk. "There are almost no sports within which mortal accidents are not a reality."',f'{M} was asked about the risk. "There are almost no sports within which mortal accidents are not a reality."','R2'),
  ('x8_12','Two years after Stratos, a Google executive named Alan Eustace jumped from even higher, above 41 kilometres.','Two years after Stratos, a Google executive named Alan Yoo-stiss jumped from even higher, above forty-one kilometres.','R28 R29'),
  ('x8_13','He paid for it himself, and kept it out of the spotlight.',None,'R29'),
  ('x8_14','The record was never the point of Stratos. The audience was.',None,''),
  ('x8_15','Felix Baumgartner died on the 17th of July, 2025, in a paragliding accident in Italy. He was 56.','Felix Baumgartner died on the seventeenth of July, twenty twenty-five, in a paragliding accident in Italy. He was fifty-six.','R30'),
 ]),
 ('p7_10', [
  # ---- chapter 10, The Yeti
  ('x10_01','For a man who sold attention, Dietrich Mateschitz avoided it.',f'For a man who sold attention, Dietrich {M} avoided it.','R2'),
  ('x10_02','He rarely gave interviews. His staff had a nickname for him. The Yeti.',None,'R2'),
  ('x10_03','The headquarters were in Fuschl, an Austrian village of 1,500 people.','The headquarters were in Foo-shl, an Austrian village of fifteen hundred people.','R2'),
  ('x10_04','Near Salzburg, he built a glass hangar for his collection of vintage aircraft, the Flying Bulls. Among them, a Corsair fighter from 1945.','Near Salzburg, he built a glass hangar for his collection of vintage aircraft, the Flying Bulls. Among them, a Corsair fighter from nineteen forty-five.','R2'),
  ('x10_05','It had bars, and a restaurant. Of one of the bars, he said: "It wouldn\'t be Red Bull if it didn\'t start harmless and end up as a catastrophe."',None,'R2'),
  ('x10_06','In 2003, he bought an island in Fiji, 3,000 acres of it, for a reported $10 million.','In two thousand and three, he bought an island in Fiji, three thousand acres of it, for a reported ten million dollars.','R2'),
  ('x10_16','At nearly 70, he rode horses, flew planes, and raced off-road motorcycles.','At nearly seventy, he rode horses, flew planes, and raced off-road motorcycles.','R2'),
  ('x10_07','He did not go to society events. "It\'s the most senseless use of time."',None,'R2'),
  ('x10_08','"I don\'t believe in 50 friends. I believe in a smaller number."','"I don\'t believe in fifty friends. I believe in a smaller number."','R2'),
  ('x10_17','Asked why he had never married, he said: "It\'s just that I\'m not old and wise enough to be married yet."',None,'R2'),
  ('x10_09','Meanwhile, the company was turning into something new. In 2007, it launched the Red Bull Media House.','Meanwhile, the company was turning into something new. In two thousand and seven, it launched the Red Bull Media House.','R2'),
  ('x10_10','It made films, television and a magazine. In May 2011, more than 1.2 million copies of that magazine were slipped into American Sunday newspapers.','It made films, television and a magazine. In May twenty eleven, more than one point two million copies of that magazine were slipped into American Sunday newspapers.','R2'),
  ('x10_11','He called media "our most important line extension so far".',None,'R2'),
  ('x10_12','By 2010, the company\'s revenue had passed $5 billion. It employed 7,758 people.','By twenty ten, the company\'s revenue had passed five billion dollars. It employed seven thousand, seven hundred and fifty-eight people.','R2'),
  ('x10_13','There were reports that Coca-Cola had offered to buy it. Nothing came of them.',None,'R2'),
  ('x10_14','He had one child, a son. In 2011, he was asked about him. "My 19-year-old son will join the company after finishing his studies, if he wants to and if the time is right."','He had one child, a son. In twenty eleven, he was asked about him. "My nineteen-year-old son will join the company after finishing his studies, if he wants to and if the time is right."','R2'),
  ('x10_15','Eleven years later, the time came. But first, the other family.',None,''),
  # ---- opens chapter 11, The Heir
  ('x11_01','Chaleo Yoovidhya died in March 2012, at 89. Forbes had put his fortune at $5 billion.',f'{C} died in March twenty twelve, at eighty-nine. Forbes had put his fortune at five billion dollars.','R16 R31'),
 ]),
 ('p9_07', [('x12_01','And he had added: "Can you imagine me in a shareholders\' meeting?"',None,'R2')]),
 ('p9_10', [('x12_02','In Thailand, the original is still sold in its glass bottle, without bubbles. At home, it has been losing ground to local rivals.',None,'R17')]),
]
_ins = {a: ls for a, ls in INS + INS2}
_L = []
for c, i, d, e, s in L:
    _L.append((c, i, d, e, s))
    for (ni, nd, ne, ns) in _ins.get(i, []): _L.append((c, ni, nd, ne, ns))
# the football line now opens the Clubs chapter: it follows x7_01
_k = [l for l in _L if l[1] == 'p5_06'][0]; _L.remove(_k); _L.insert([l[1] for l in _L].index('x7_01') + 1, _k)
_tail = [l for l in _L if l[1] in ('x7_02',)]
# the Salzburg lines were attached to p5_06 before it moved: pull x7_02..x7_19 up behind it
_x7 = [l for l in _L if l[1].startswith('x7_') and l[1] != 'x7_01']
for l in _x7: _L.remove(l)
_at = [l[1] for l in _L].index('p5_06') + 1
_L[_at:_at] = _x7
L = _L

INS3 = [
 ('x1_02', [('x1_08','He would go on to have eleven children.',None,'R17')]),
 ('x1_03', [('x1_09','The idea was not new. In Japan, a tonic called Lipovitan D had been on sale since 1962, and it had reached Thailand first.','The idea was not new. In Japan, a tonic called Lee-po-vee-tan D had been on sale since nineteen sixty-two, and it had reached Thailand first.','R17')]),
 ('x4_09', [('x4_19','The events it paid for were built the same way. Cliff diving in Hawaii. Skateboarding in San Francisco.',None,'R18'),
            ('x4_20','A company spokesman said the aim was "to support a community of athletes and to bring credibility to the sports they compete in".',None,'R18')]),
 ('x4_16', [('x4_21','None of them got close. Red Bull had started the category, and it kept most of it.',None,'R19')]),
 ('x6_11', [('x6_26','In 2011, Vettel and his car took 11 wins and 15 pole positions. Both titles were settled with three races to spare.','In twenty eleven, Vettel and his car took eleven wins and fifteen pole positions. Both titles were settled with three races to spare.','R22')]),
 ('p5_07', [('x6_27','About 100 of them were in the United States. Bloomberg reported that their deals were not written contracts. They were spoken agreements of support.','About one hundred of them were in the United States. Bloomberg reported that their deals were not written contracts. They were spoken agreements of support.','R2'),
            ('x6_28','By then the company owned four football teams, a NASCAR team, and its two teams in Formula One.',None,'R2')]),
 ('x6_13', [('x6_29','In 2019, the team switched to Honda engines. Verstappen won four races that year.','In twenty nineteen, the team switched to Honda engines. Verstappen won four races that year.','R22')]),
 ('x7_03', [('x7_20','The budget was 30 million euros. Franz Beckenbauer was brought in as an adviser. A side that had been fighting relegation became the favourite for the title.','The budget was thirty million euros. Frants Beck-en-bow-er was brought in as an adviser. A side that had been fighting relegation became the favourite for the title.','R26')]),
 ('x7_06', [('x7_21','Before one friendly, fans who turned up in violet and white were refused entry. At the stadium, drums, flags and banners were banned.',None,'R26'),
            ('x7_22','The one concession for the traditionalists was a pair of cardboard glasses, with violet lenses.',None,'R26')]),
 ('x7_15', [('x7_23','After a year, it moved into the stadium Leipzig had rebuilt for the 2006 World Cup. That was renamed the Red Bull Arena.','After a year, it moved into the stadium Leipzig had rebuilt for the two thousand and six World Cup. That was renamed the Red Bull Arena.','R27')]),
 ('x8_08', [('x8_20','Outside the capsule, the temperature fell to about minus 70 degrees.','Outside the capsule, the temperature fell to about minus seventy degrees.','R28')]),
 ('x8_11', [('x8_21','He never heard the sonic boom. "I was so busy just trying to stabilize myself."',None,'R28')]),
 ('p6_09', [('x8_22','Guinness says the number would have been higher, but demand went beyond what YouTube\'s servers could carry.',None,'R28')]),
 ('x8_15', [('x8_23','About two hours before the crash, he had posted three words. "Too much wind."',None,'R30')]),
 ('x10_06', [('x10_18','Its previous owner, the publisher Malcolm Forbes, had paid $1 million for it in 1972.','Its previous owner, the publisher Malcolm Forbes, had paid one million dollars for it in nineteen seventy-two.','R2')]),
 ('x10_12', [('x10_19','Six years earlier, it had employed 2,605.','Six years earlier, it had employed two thousand, six hundred and five.','R2')]),
]
_ins3 = {a: ls for a, ls in INS3}
_L = []
for c, i, d, e, s in L:
    _L.append((c, i, d, e, s))
    for (ni, nd, ne, ns) in _ins3.get(i, []): _L.append((c, ni, nd, ne, ns))
L = _L

INS4 = [
 ('x4_05', [('y4_1','A design critic called that small can Red Bull\'s "anti-Pepsi statement".',None,'R18')]),
 ('x4_21', [('y4_2','In the early 2000s, one industry history gave it 70 percent of the world market for energy drinks.','In the early two thousands, one industry history gave it seventy percent of the world market for energy drinks.','R19')]),
 ('x6_06', [('y6_1','It finished that first season with 34 points.','It finished that first season with thirty-four points.','R23')]),
 ('x6_26', [('y6_2','In 2012, a rule change took away one of its technical advantages. It won both titles again. In 2013, it sealed the fourth pair in India.','In twenty twelve, a rule change took away one of its technical advantages. It won both titles again. In twenty thirteen, it sealed the fourth pair in India.','R22')]),
 ('x6_27', [('y6_7','The names included the footballer Thierry Henry, and the snowboarder Shaun White.','The names included the footballer Tee-air-ee On-ree, and the snowboarder Shaun White.','R2')]),
 ('x6_13', [('y6_3','In 2018, Daniel Ricciardo won for the team in China and in Monaco. It still finished third, behind Mercedes and Ferrari.','In twenty eighteen, Daniel Ri-car-doe won for the team in China and in Monaco. It still finished third, behind Mercedes and Ferrari.','R22')]),
 ('x6_16', [('y6_4','Verstappen won 10 of them in a row. Nobody had done that before.','Verstappen won ten of them in a row. Nobody had done that before.','R24')]),
 ('x6_22', [('y6_5','His replacement was Laurent Mekies, who had been running Red Bull\'s sister team.','His replacement was Lo-ron Meh-keess, who had been running Red Bull\'s sister team.','R24')]),
 ('x6_23', [('y6_6','Verstappen had sounded resigned as early as April. "McLaren are not my rivals right now. I am just taking part in this world championship."',None,'R24')]),
 ('x7_02', [('y7_1','It had reached the final of the UEFA Cup in 1994.','It had reached the final of the you-AY-fa Cup in nineteen ninety-four.','R26')]),
 ('x7_08', [('y7_2','Within months, the new club had 700 members, and crowds of about 900.','Within months, the new club had seven hundred members, and crowds of about nine hundred.','R26'),
            ('y7_3','One of its founders said of Red Bull: "My anger towards them has been replaced almost by indifference."',None,'R26'),
            ('y7_4','Red Bull Salzburg, meanwhile, hired Giovanni Trapattoni and Lothar Matthäus, and raised the budget to 40 million euros.','Red Bull Salzburg, meanwhile, hired Giovanni Trapattoni and Lo-tar Mat-toyce, and raised the budget to forty million euros.','R26'),
            ('y7_5','That summer, it fielded a team without a single Austrian in it. Then it lost to Valencia, and missed the Champions League.',None,'R26')]),
 ('x7_19', [('y7_6','The man overseeing it, Ralf Rangnick, worked for the Salzburg club at the same time.','The man overseeing it, Ralf Rang-nick, worked for the Salzburg club at the same time.','R27')]),
 ('x8_06', [('y8_1','Baumgartner had a line for why he did any of it. "The air is where I am at home."',None,'R28')]),
 ('x8_07', [('y8_2','His rig weighed 27 kilos. It carried three parachutes, and two bottles of oxygen.','His rig weighed twenty-seven kilos. It carried three parachutes, and two bottles of oxygen.','R28')]),
 ('p6_08', [('y8_3','The whole jump, from the step to the ground, lasted about nine minutes.',None,'R28'),
            ('y8_4','Ten years later, the sport\'s governing body noted that two of his records still stood: the speed, and the distance fallen.',None,'R28')]),
 ('x10_18', [('y10_1','Forbes had explained the purchase with a question. "Doesn\'t everybody want their own South Pacific island?"',None,'R2'),
             ('y10_2','Mateschitz answered it decades later. "Well, in my case, he was right. I did."',f'{M} answered it decades later. "Well, in my case, he was right. I did."','R2'),
             ('y10_3','He once described how he would run a country of his own. "The rules would be simple. Nobody tells you what you have to do. Only what you don\'t have to do."',None,'R2')]),
 ('x10_11', [('y10_4','In 2011, its snowboarding film, The Art of Flight, was on its way to American cinemas.','In twenty eleven, its snowboarding film, The Art of Flight, was on its way to American cinemas.','R2')]),
 ('x10_19', [('y10_5','That worked out at about $667,000 of revenue for every employee.','That worked out at about six hundred and sixty-seven thousand dollars of revenue for every employee.','R2'),
             ('y10_6','As early as 2001, Fast Company had called him the richest man in Austria.','As early as two thousand and one, Fast Company had called him the richest man in Austria.','R18')]),
 ('x12_02', [('y12_1','In America, it is a different story. A few years ago, one report gave Red Bull 43 percent of the energy drink market.','In America, it is a different story. A few years ago, one report gave Red Bull forty-three percent of the energy drink market.','R17')]),
]
_ins4 = {a: ls for a, ls in INS4}
_L = []
for c, i, d, e, s in L:
    _L.append((c, i, d, e, s))
    for (ni, nd, ne, ns) in _ins4.get(i, []): _L.append((c, ni, nd, ne, ns))
L = _L

body=''.join(f' ({c}, {i!r}, {d!r}, {e!r}, {s!r}),\n' for c,i,d,e,s in L)
tail=open('/home/claude/wework/script/script.py').read().split('\n]\n')[-1].replace('The Story of WeWork','The Story of Red Bull')
open('/home/claude/redbull/script/script.py','w').write(head+body+']\n'+tail)

# fixed chunks: the eleven recorded ones, then the new lines in film order, split under 1,800 characters
import json as _j
_old = [(c['id'], c['lines']) for c in _j.load(open('/home/claude/redbull/tts/ev/vincent/chunks_v1.json'))]
_new = [l for l in L if l[1].startswith('x')]; _ch = []; cur = []; size = 0
for c, i, d, e, s_ in _new:
    t = len(e or d) + 2
    if cur and size + t > 1800: _ch.append(cur); cur, size = [], 0
    cur.append(i); size += t
_ch.append(cur)
_all = _old + [(f'k{12 + n:02d}', ls) for n, ls in enumerate(_ch)]
_new = [l for l in L if l[1].startswith('y')]; _ch = []; cur = []; size = 0
for c, i, d, e, s_ in _new:
    t = len(e or d) + 2
    if cur and size + t > 1800: _ch.append(cur); cur, size = [], 0
    cur.append(i); size += t
_ch.append(cur)
_all = _all + [(f'k{21 + n:02d}', ls) for n, ls in enumerate(_ch)]
sp = open('/home/claude/redbull/script/script.py').read()
a = sp.index("CHUNKS = [('k01'"); b = sp.index('def spoken(i)')
sp = sp[:a] + 'CHUNKS = ' + repr(_all) + '\n\n' + sp[b:]
open('/home/claude/redbull/script/script.py', 'w').write(sp)

"""The Entire Story of Fortnite: script lines (display text, what ElevenLabs is given, sources in script/facts.md).
python3 script/script.py  ->  tts/vo.json, tts/ev/el_text.json, tts/ev/vincent/chunks.json, tts/ev/vincent/k*.txt, script/script.md
Cold open (co) and nine chapters (p1..p9). Chunk 99 = lines added after the main recording (their own chunk)."""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# (chunk, id, display text, text for the narrator or None, sources)
L = [
 (0, 'co01', 'On the 1st of December 2020, 15.3 million people were inside one video game at the same moment.', 'On the first of December, 2020, fifteen point three million people were inside one video game at the same moment.', 'S14'),
 (0, 'co02', 'They had not come to win a match. They had come to watch something happen once, live, that would never be shown again.', None, 'S2 S14'),
 (0, 'co03', 'By then, Fortnite had more than 350 million registered players, and had brought in more than nine billion dollars.', 'By then, Fortnite had more than three hundred and fifty million registered players, and had brought in more than nine billion dollars.', 'S1 S2'),
 (0, 'co04', 'The mode they were all playing had been built in about two months, as an extra, for a game that took almost six years to make.', None, 'S2 S3'),
 (0, 'co05', 'And a little over five years later, the company behind it would lay off more than a thousand people, and tell them it was spending significantly more than it was making.', None, 'S13'),
 (0, 'co06', 'This is the entire story of Fortnite.', None, ''),
 (0, 'co07', 'And it starts with a different game. One about building a fort, and surviving the night.', None, 'S3'),
 # ---- chapter 1: The Game Jam (1991-2011)
 (1, 'p1_01', "Potomac, Maryland, 1991. A student named Tim Sweeney starts a software company in his parents' house.", None, 'S5 S8'),
 (1, 'p1_01b', 'As a child he had taken a lawnmower apart, and later built his own go-kart. Now he was writing games at night and at weekends, around his college work.', None, 'S8'),
 (1, 'p1_02', 'Its first game, ZZT, grows out of a text editor he wrote himself. He sells it as shareware.', 'Its first game, Z Z T, grows out of a text editor he wrote himself. He sells it as shareware.', 'S8 S5'),
 (1, 'p1_03', 'The company becomes Epic MegaGames, and later just Epic Games. In 1998 it releases a shooter called Unreal, and the engine built for it becomes a business of its own.', 'The company becomes Epic Mega Games, and later just Epic Games. In 1998 it releases a shooter called Unreal, and the engine built for it becomes a business of its own.', 'S5 S20'),
 (1, 'p1_03b', 'One early hire was a seventeen-year-old called Cliff Bleszinski, who had sent Sweeney a game he made himself.', 'One early hire was a seventeen-year-old called Cliff Blezinski, who had sent Sweeney a game he made himself.', 'S5'),
 (1, 'p1_04', 'In 1999, Epic moves to Cary, North Carolina. It goes on to make Gears of War: dark, heavy, and very successful.', None, 'S5'),
 (1, 'p1_05', 'By 2011, the third Gears of War was finished. And the studio held an internal game jam, a chance to try something small and different.', None, 'S3 S1'),
 (1, 'p1_06', 'One idea mixed two things. The building of Minecraft, and the monsters of Left 4 Dead.', 'One idea mixed two things. The building of Minecraft, and the monsters of Left Four Dead.', 'S2 S3'),
 (1, 'p1_07', 'In December 2011, at the Spike Video Game Awards, the designer Cliff Bleszinski walked on stage and showed a trailer.', 'In December 2011, at the Spike Video Game Awards, the designer Cliff Blezinski walked on stage and showed a trailer.', 'S3'),
 (1, 'p1_08', 'Epic, he said, wanted to switch things up a little, and do something different and fun.', None, 'S3'),
 (1, 'p1_09', '"A world where you explore, you scavenge, you build, and ultimately, you survive."', 'A world where you explore, you scavenge, you build, and ultimately, you survive.', 'S3'),
 (1, 'p1_10', 'The game was called Fortnite.', None, 'S3'),
 (1, 'p1_11', 'Years later, its creative lead, Donald Mustard, admitted how early that was. The trailer came three weeks after the idea. "Before we even made the game."', 'Years later, its creative lead, Donald Mustard, admitted how early that was. The trailer came three weeks after the idea. Before we even made the game.', 'S3'),
 (1, 'p1_12', 'Nobody on that stage knew it would take almost six years.', None, 'S3'),
 (1, 'p1_13', 'The reveal was meant to test whether the public was interested, and to find partners to publish it.', None, 'S3'),
 # ---- chapter 2: Six Years (2012-2017)
 (2, 'p2_01', 'The first problem was the engine. Epic decided Fortnite would be the first game on its new one, Unreal Engine 4. So the game was being built with tools that were not finished.', 'The first problem was the engine. Epic decided Fortnite would be the first game on its new one, Unreal Engine Four. So the game was being built with tools that were not finished.', 'S3'),
 (2, 'p2_02', 'In July 2012, Epic said Fortnite would come out the following year. It did not.', None, 'S3'),
 (2, 'p2_03', 'The second problem was the business. Games sold once in a box were giving way to games that are free, and updated for years.', None, 'S5 S2'),
 (2, 'p2_04', 'A month earlier, the Chinese company Tencent had paid 330 million dollars for about forty percent of Epic. Part of the deal was help in making that change.', 'A month earlier, the Chinese company Ten cent had paid three hundred and thirty million dollars for about forty percent of Epic. Part of the deal was help in making that change.', 'S5'),
 (2, 'p2_04b', 'Sweeney called it the start of Epic 4.0: the fourth version of the company.', 'Sweeney called it the start of Epic four point oh: the fourth version of the company.', 'S5'),
 (2, 'p2_05', 'People left. Cliff Bleszinski, who was leading the design, was one of them.', 'People left. Cliff Blezinski, who was leading the design, was one of them.', 'S3'),
 (2, 'p2_06', 'A senior producer who also left said later that if he had stayed, he would probably have cancelled Fortnite.', None, 'S3'),
 (2, 'p2_07', 'To keep players for years, the game needed loot, heroes, and deep progression. So Epic brought in designers from online role-playing games to build those systems.', None, 'S3'),
 (2, 'p2_07b', 'Some ideas were thrown out. At first, placing a wall meant finishing a mini-game before it was built. That went.', None, 'S3'),
 (2, 'p2_07c', 'Part of the work was done in Poland, by a studio called People Can Fly.', None, 'S3'),
 (2, 'p2_08', 'By March 2014, about ninety developers were working on it.', None, 'S3'),
 (2, 'p2_09', "And Epic's attention kept moving. Its first free-to-play game was not Fortnite. It was an arena game called Paragon, launched in 2016.", None, 'S2 S5'),
 (2, 'p2_10', 'Finally, on the 25th of July 2017, Fortnite went on sale, as a paid early access game.', 'Finally, on the twenty-fifth of July, 2017, Fortnite went on sale, as a paid early access game.', 'S3'),
 (2, 'p2_11', 'Four players. A storm. A fort to build, and zombie-like creatures to hold it against.', None, 'S1'),
 (2, 'p2_12', 'By August, it had more than a million players.', None, 'S1'),
 (2, 'p2_13', 'It was a solid start. But that spring, another game had changed what players wanted.', None, 'S2 S19'),
 # ---- chapter 3: Two Months (2017)
 (3, 'p3_01', "PlayerUnknown's Battlegrounds reached early access in March 2017. A hundred players drop onto one island. One survives.", "Player Unknown's Battlegrounds reached early access in March 2017. A hundred players drop onto one island. One survives.", 'S19 S2'),
 (3, 'p3_02', "It ran on Epic's own engine. And the people at Epic loved it.", None, 'S2 S19'),
 (3, 'p3_03', 'In the middle of 2017, Tim Sweeney, Donald Mustard and two other executives shared a three-hour car ride to a meeting with Disney.', None, 'S2'),
 (3, 'p3_04', 'On the way, Mustard wrote a one-page design for a battle royale mode. They saw a school bus on the road. That became the Battle Bus.', None, 'S2'),
 (3, 'p3_05', 'Work began in July, as soon as the main game was out, with help from the Unreal Tournament team. It lasted about two months.', None, 'S2'),
 (3, 'p3_06', 'The rule was to use what already existed, and leave anything complicated for later.', None, 'S2'),
 (3, 'p3_07', 'That included the building. Nobody knew what players would do with walls and ramps while the safe zone kept shrinking.', None, 'S2'),
 (3, 'p3_07b', 'The mode got a smoother, more natural map, a small set of traps, and simpler weapons.', None, 'S2'),
 (3, 'p3_08', 'Matches were meant to last no longer than twenty-five minutes.', None, 'S2'),
 (3, 'p3_09', 'At first, the mode was going to be part of the paid game. Two weeks before release, Epic changed its mind, and made it free.', None, 'S2'),
 (3, 'p3_09b', 'Anyone who had bought the paid game just to play the new mode was offered a refund.', None, 'S2'),
 (3, 'p3_10', 'Fortnite Battle Royale came out on the 26th of September 2017.', 'Fortnite Battle Royale came out on the twenty-sixth of September, 2017.', 'S2'),
 (3, 'p3_10b', 'It reached consoles before Battlegrounds did.', None, 'S2'),
 (3, 'p3_11', 'Within two weeks, more than ten million people had played it.', None, 'S2'),
 (3, 'p3_12', 'The makers of Battlegrounds were not pleased. In January 2018 they filed a copyright lawsuit in South Korea. In June, they closed it.', None, 'S19'),
 (3, 'p3_13', 'And the building turned out to be the point. Expert players used it constantly, to win.', None, 'S2'),
 # ---- chapter 4: The Battle Pass (2018)
 (4, 'p4_01', 'Fortnite cost nothing to play. What it sold was cosmetic: outfits, dances, gliders, paid for with a currency called V-Bucks. About a thousand of them for ten dollars.', 'Fortnite cost nothing to play. What it sold was cosmetic: outfits, dances, gliders, paid for with a currency called V Bucks. About a thousand of them for ten dollars.', 'S1'),
 (4, 'p4_02', 'Then came the Battle Pass. A track of rewards for each season, unlocked tier by tier by playing, with enough V-Bucks along the way to earn back what it cost.', 'Then came the Battle Pass. A track of rewards for each season, unlocked tier by tier by playing, with enough V Bucks along the way to earn back what it cost.', 'S1 S2'),
 (4, 'p4_03', 'In March 2018, the streamer Ninja played a few matches with the rapper Drake. At the peak, more than 600,000 people were watching live.', 'In March 2018, the streamer Ninja played a few matches with the rapper Drake. At the peak, more than six hundred thousand people were watching live.', 'S2'),
 (4, 'p4_04', 'That spring, Fortnite came to phones. In June, to the Nintendo Switch, where it passed two million downloads in a day.', None, 'S2'),
 (4, 'p4_05', 'The money followed. By one estimate, 126 million dollars in February. 223 million in March. 296 million in April. And 318 million in May.', 'The money followed. By one estimate, a hundred and twenty-six million dollars in February. Two hundred and twenty-three million in March. Two hundred and ninety-six million in April. And three hundred and eighteen million in May.', 'S2'),
 (4, 'p4_06', 'By June, Epic counted 125 million players.', 'By June, Epic counted a hundred and twenty-five million players.', 'S2 S1'),
 (4, 'p4_06b', 'The team keeping it running had been handling twenty to forty support tickets a day. Now it was more than three thousand.', None, 'S2'),
 (4, 'p4_06c', 'Its dances left the game. In the final of the 2018 World Cup, the French forward Antoine Griezmann celebrated a goal with one.', 'Its dances left the game. In the final of the 2018 World Cup, the French forward Antoine Greezman celebrated a goal with one.', 'S2'),
 (4, 'p4_07', 'And the island began to tell a story. At the end of June, a countdown ended, a rocket launched, and it left a crack in the sky. It happened once, live, for whoever was there.', None, 'S2'),
 (4, 'p4_08', 'Everything else at Epic made way. Paragon was shut down. Work on a new Unreal Tournament stopped, and its team moved to Fortnite.', None, 'S2'),
 (4, 'p4_09', 'In October, seven investment firms put in one and a quarter billion dollars, valuing Epic at close to fifteen billion.', None, 'S5'),
 (4, 'p4_10', 'By November there were 200 million accounts, and a record 8.3 million people playing at the same time.', 'By November there were two hundred million accounts, and a record eight point three million people playing at the same time.', 'S2'),
 (4, 'p4_11', "One research firm put the year's revenue at 2.4 billion dollars. The most a free game had ever made in a year.", "One research firm put the year's revenue at two point four billion dollars. The most a free game had ever made in a year.", 'S2 S7'),
 (4, 'p4_12', 'Epic set aside a hundred million dollars of it for prize money.', None, 'S2 S7'),
 # ---- chapter 5: The Stage (2019-2020)
 (5, 'p5_01', 'In February 2019, the DJ Marshmello played a concert inside the game.', 'In February 2019, the D J Marshmallow played a concert inside the game.', 'S2 S14'),
 (5, 'p5_02', '10.7 million people attended.', 'Ten point seven million people attended.', 'S14'),
 (5, 'p5_02b', 'The next month, at a conference for game developers, Sweeney announced 250 million players.', 'The next month, at a conference for game developers, Sweeney announced two hundred and fifty million players.', 'S2 S5'),
 (5, 'p5_03', 'That July, the Fortnite World Cup came to Arthur Ashe Stadium in New York. An estimated forty million players had tried to qualify. The prize pool was thirty million dollars.', None, 'S7'),
 (5, 'p5_04', 'The solo final was won by a sixteen-year-old from Pennsylvania, who played under the name Bugha. He took home three million dollars.', 'The solo final was won by a sixteen-year-old from Pennsylvania, who played under the name Boo-gah. He took home three million dollars.', 'S7 S21'),
 (5, 'p5_04b', 'Epic planned another World Cup for 2020. The pandemic cancelled it.', None, 'S7'),
 (5, 'p5_05', 'Then, on the 13th of October 2019, Epic ended it. Rockets fell, and the whole island was pulled into a black hole.', 'Then, on the thirteenth of October, 2019, Epic ended it. Rockets fell, and the whole island was pulled into a black hole.', 'S22'),
 (5, 'p5_06', 'For more than a day, one of the biggest games in the world could not be played. There was only a dark screen.', None, 'S22'),
 (5, 'p5_07', 'On the 15th, it came back, with a new island, and a new name: Chapter 2.', 'On the fifteenth, it came back, with a new island, and a new name: Chapter Two.', 'S22'),
 (5, 'p5_08', 'In April 2020, with much of the world shut indoors, the rapper Travis Scott performed above the island. 12.3 million people were there for the first show.', 'In April 2020, with much of the world shut indoors, the rapper Travis Scott performed above the island. Twelve point three million people were there for the first show.', 'S14 S22'),
 (5, 'p5_09', 'Each showing lasted under ten minutes. Across five of them, Epic counted 27.7 million different players.', 'Each showing lasted under ten minutes. Across five of them, Epic counted twenty-seven point seven million different players.', 'S22'),
 (5, 'p5_10', 'By May, 350 million accounts.', 'By May, three hundred and fifty million accounts.', 'S2'),
 (5, 'p5_11', "And on the 1st of December came the night this film began with. A battle against a giant from Marvel's comics, and 15.3 million players at once.", "And on the first of December came the night this film began with. A battle against a giant from Marvel's comics, and fifteen point three million players at once.", 'S14'),
 (5, 'p5_12', 'Fortnite was no longer only a game people played. It was a place they went.', None, ''),
 # ---- chapter 6: Thirty Percent (2020-2025)
 (6, 'p6_01', 'Every time a player bought V-Bucks on an iPhone, Apple kept thirty percent. On Android, through its own store, Google took the same.', 'Every time a player bought V Bucks on an iPhone, Apple kept thirty percent. On Android, through its own store, Google took the same.', 'S1 S11'),
 (6, 'p6_02', 'On the 13th of August 2020, Epic pushed out a small update. It added a second way to pay, straight to Epic, twenty percent cheaper.', 'On the thirteenth of August, 2020, Epic pushed out a small update. It added a second way to pay, straight to Epic, twenty percent cheaper.', 'S6 S1'),
 (6, 'p6_03', 'Within hours, Apple removed Fortnite from the App Store. Google removed it from Google Play.', None, 'S6'),
 (6, 'p6_04', "Epic was ready. It sued the same day, and released a video that parodied Apple's famous 1984 advert. It was called Nineteen Eighty-Fortnite.", "Epic was ready. It sued the same day, and released a video that parodied Apple's famous nineteen eighty-four advert. It was called Nineteen Eighty Fortnite.", 'S6'),
 (6, 'p6_04b', 'Eleven days later, the judge stopped Apple from cutting off the tools Epic used for its engine. But she did not order the game restored.', None, 'S6'),
 (6, 'p6_05', 'The Apple trial ran for three weeks in May 2021, before Judge Yvonne Gonzalez Rogers, with no jury.', None, 'S6'),
 (6, 'p6_06', 'That September, she ruled. Of ten counts, Apple won nine. Epic was ordered to pay Apple 3.6 million dollars.', 'That September, she ruled. Of ten counts, Apple won nine. Epic was ordered to pay Apple three point six million dollars.', 'S6'),
 (6, 'p6_07', 'But the one count Epic won mattered. Apple could no longer stop apps from pointing their customers to other ways to pay.', None, 'S6 S5'),
 (6, 'p6_08', 'The appeals took years. In January 2024, the Supreme Court declined to hear either side.', None, 'S6'),
 (6, 'p6_09', 'Against Google, Epic had a jury. In December 2023, it found for Epic on all eleven counts.', None, 'S11'),
 (6, 'p6_10', 'And in April 2025, Judge Rogers found that Apple had willfully failed to comply with her order.', None, 'S6'),
 (6, 'p6_10b', 'Epic sent the game back to Apple on the 9th of May. A week later it was still waiting. Apple approved it after the court asked for an explanation.', 'Epic sent the game back to Apple on the ninth of May. A week later it was still waiting. Apple approved it after the court asked for an explanation.', 'S6'),
 (6, 'p6_11', 'On the 20th of May 2025, Fortnite returned to the App Store in the United States. It had been gone for 1,741 days.', 'On the twentieth of May, 2025, Fortnite returned to the App Store in the United States. It had been gone for one thousand, seven hundred and forty-one days.', 'S6'),
 # ---- chapter 7: Zero Build (2021-2022)
 (7, 'p7_01', 'While the lawyers argued, the game kept changing. In November 2021, the Chinese version, run with Tencent and never out of beta, was shut down.', 'While the lawyers argued, the game kept changing. In November 2021, the Chinese version, run with Ten cent and never out of beta, was shut down.', 'S2'),
 (7, 'p7_02', 'That December, Chapter 3 moved Fortnite onto Unreal Engine 5.', 'That December, Chapter Three moved Fortnite onto Unreal Engine Five.', 'S2'),
 (7, 'p7_03', 'And in March 2022, Epic took away the thing that made Fortnite different. For the first week of a new season, nobody could build.', None, 'S2'),
 (7, 'p7_04', 'In place of walls, every player got an overshield, an extra layer of protection that refilled by itself.', None, 'S2'),
 (7, 'p7_05', 'The mode was called Zero Build. Within weeks, it was a permanent choice next to the original.', None, 'S2'),
 (7, 'p7_06', 'That same season, for two weeks, Epic gave away everything Fortnite earned, to humanitarian relief for Ukraine. With Xbox, it came to 144 million dollars.', 'That same season, for two weeks, Epic gave away everything Fortnite earned, to humanitarian relief for Ukraine. With Xbox, it came to a hundred and forty-four million dollars.', 'S23'),
 (7, 'p7_07', 'In April, Sony and the family company behind Lego each invested a billion dollars. Epic was now valued at 31.5 billion.', 'In April, Sony and the family company behind Lego each invested a billion dollars. Epic was now valued at thirty-one point five billion.', 'S15'),
 (7, 'p7_08', 'Then, in December 2022, came a bill. The United States Federal Trade Commission announced two settlements with Epic.', None, 'S16 S5'),
 (7, 'p7_09', "275 million dollars for breaking a children's privacy law, by collecting personal data from children without a parent's consent.", "Two hundred and seventy-five million dollars for breaking a children's privacy law, by collecting personal data from children without a parent's consent.", 'S16 S5'),
 (7, 'p7_09b', 'The agency also said the game had exposed children and teenagers to harassment.', None, 'S5 S16'),
 (7, 'p7_10', 'And 245 million dollars in refunds, over designs the agency said had led players into purchases they did not mean to make.', 'And two hundred and forty-five million dollars in refunds, over designs the agency said had led players into purchases they did not mean to make.', 'S16 S5'),
 (7, 'p7_11', '520 million dollars in total. The privacy penalty was the largest the agency had ever obtained for breaking one of its rules.', 'Five hundred and twenty million dollars in total. The privacy penalty was the largest the agency had ever obtained for breaking one of its rules.', 'S16'),
 # ---- chapter 8: Everyone's Island (2018-2024)
 (8, 'p8_01', 'Back in December 2018, Epic had added a mode called Creative. A private island, and the pieces of the game to build with.', None, 'S4 S1'),
 (8, 'p8_02', "In March 2023, it went much further. Unreal Editor for Fortnite put Epic's own professional tools in players' hands.", None, 'S10 S24'),
 (8, 'p8_02b', 'It came with its own programming language, called Verse.', None, 'S10'),
 (8, 'p8_03', "And Epic began paying the people who made islands: a pool worth forty percent of the game's net revenue, shared out by how much each island was played, Epic's own islands included.", None, 'S24'),
 (8, 'p8_04', 'That September, Epic laid off more than 800 people. Sweeney said it was needed to rein in spending.', 'That September, Epic laid off more than eight hundred people. Sweeney said it was needed to rein in spending.', 'S5 S13'),
 (8, 'p8_05', 'Then, in November 2023, Epic did something simple. It brought back the original map.', None, 'S14'),
 (8, 'p8_06', 'On one day that month, more than 44 million people played.', 'On one day that month, more than forty-four million people played.', 'S14'),
 (8, 'p8_07', 'In December, three new games opened inside Fortnite in three days. A survival game made with Lego. A racing game from the makers of Rocket League. And a music game from the studio behind Rock Band.', None, 'S1 S9 S25'),
 (8, 'p8_08', 'Lego Fortnite alone drew 2.4 million players at once.', 'Lego Fortnite alone drew two point four million players at once.', 'S9'),
 (8, 'p8_09', 'In February 2024, Disney invested one and a half billion dollars, and said it would build a universe of its own, connected to Fortnite.', None, 'S5 S15'),
 (8, 'p8_10', 'On the 30th of November 2024, a concert closed a season. More than 14 million people were in the game for it. Only the night of December 2020 had been bigger.', 'On the thirtieth of November, 2024, a concert closed a season. More than fourteen million people were in the game for it. Only the night of December 2020 had been bigger.', 'S14'),
 (8, 'p8_11', 'By 2026, Epic estimated that about forty percent of all the time played in Fortnite was spent on islands made by its players.', None, 'S4'),
 # ---- chapter 9: The Storm (2025-2026)
 (9, 'p9_01', 'From the outside, 2025 looked like more of the same. New seasons. The return to the iPhone. A faster mode, Blitz Royale: thirty-two players, on a small map, in matches of about five minutes.', None, 'S1 S2 S6'),
 (9, 'p9_02', 'On the 29th of November, a finale called Zero Hour drew ten and a half million players, and Chapter 7 began.', 'On the twenty-ninth of November, a finale called Zero Hour drew ten and a half million players, and Chapter Seven began.', 'S18 S1'),
 (9, 'p9_03', 'But between the peaks, fewer people were playing.', None, 'S13'),
 (9, 'p9_04', 'In December, after a settlement with Google, Fortnite came back to Google Play in the United States. On the 19th of March 2026, it returned worldwide.', 'In December, after a settlement with Google, Fortnite came back to Google Play in the United States. On the nineteenth of March, 2026, it returned worldwide.', 'S17 S11'),
 (9, 'p9_05', 'On that same day, Epic raised the price of V-Bucks. It said the cost of running Fortnite had gone up.', 'On that same day, Epic raised the price of V Bucks. It said the cost of running Fortnite had gone up.', 'S17 S1'),
 (9, 'p9_06', 'Five days later, Tim Sweeney wrote to his staff.', None, 'S13'),
 (9, 'p9_07', '"The downturn in Fortnite engagement that started in 2025 means we\'re spending significantly more than we\'re making, and we have to make major cuts to keep the company funded."', "The downturn in Fortnite engagement that started in 2025 means we're spending significantly more than we're making, and we have to make major cuts to keep the company funded.", 'S13'),
 (9, 'p9_07b', '"I\'m sorry we\'re here again," he wrote. After the last round, in 2023, he had not expected to need another.', "I'm sorry we're here again, he wrote. After the last round, in 2023, he had not expected to need another.", 'S13 S5'),
 (9, 'p9_08', 'More than a thousand people lost their jobs. About four thousand remained.', None, 'S13 S5'),
 (9, 'p9_08b', 'Those who left got at least four months of pay. Sweeney said the company had found more than 500 million dollars of other savings, and that none of it had to do with AI.', 'Those who left got at least four months of pay. Sweeney said the company had found more than five hundred million dollars of other savings, and that none of it had to do with A I.', 'S13'),
 (9, 'p9_09', 'The newest modes were cut. Ballistic, the tactical shooter, was removed in April. Rocket Racing, in October.', None, 'S1 S13'),
 (9, 'p9_10', 'And Save the World, the game Fortnite was supposed to be, was finally made free. Almost nine years after it went on sale.', None, 'S1 S3 S17'),
 (9, 'p9_11', "The fight with Apple is not over either. The Supreme Court has agreed to hear Apple's appeal over the contempt finding.", None, 'S6'),
 (9, 'p9_12', 'Fortnite is now in its seventh chapter, and its forty-second season.', None, 'S1'),
 (9, 'p9_13', 'It began as a game jam idea about building a fort.', None, 'S3'),
 (9, 'p9_14', 'It became a side mode, made in two months. And then the biggest game in the world.', None, 'S2'),
 (9, 'p9_15', "Then a concert stage, a court case, and a toolbox for other people's games.", None, ''),
 (9, 'p9_16', 'Every match of Fortnite ends the same way. The storm closes in, and the circle gets smaller, until one player is left standing.', None, 'S1'),
 (9, 'p9_17', 'What Epic has to work out now, is what stays inside the circle.', None, ''),
 (9, 'p9_18', 'If you want the entire story of another game, subscribe to TropicGames, and tell us which one.', 'If you want the entire story of another game, subscribe to Tropic Games, and tell us which one.', ''),
]
if __name__ == '__main__':
    os.makedirs(f'{ROOT}/tts/ev/vincent', exist_ok=True)
    json.dump([[c, i, t] for c, i, t, _, _ in L], open(f'{ROOT}/tts/vo.json', 'w'), indent=0, ensure_ascii=False)
    el = {i: (e or t).replace('"', '') for _, i, t, e, _ in L}; json.dump(el, open(f'{ROOT}/tts/ev/el_text.json', 'w'), indent=0, ensure_ascii=False)
    import math
    chunks = []; parts = []
    for c, i, t, e, _ in L:
        if c == 99: continue
        if not parts or parts[-1][0] != c: parts.append((c, []))
        parts[-1][1].append(i)
    for c, ids in parts:                                   # each chapter in equal chunks of at most about 1650 characters
        tot_ = sum(len(el[x]) + 2 for x in ids); n = math.ceil(tot_ / 1650); acc = 0; cur = dict(id=f'k{len(chunks) + 1:02d}', lines=[]); chunks.append(cur); k = 1
        for x in ids:
            if acc >= tot_ * k / n - 40 and k < n: cur = dict(id=f'k{len(chunks) + 1:02d}', lines=[]); chunks.append(cur); k += 1
            cur['lines'].append(x); acc += len(el[x]) + 2
    x99 = [i for c, i, *_ in L if c == 99]
    if x99: chunks.append(dict(id=f'k{len(chunks) + 1:02d}', lines=x99))
    json.dump(chunks, open(f'{ROOT}/tts/ev/vincent/chunks.json', 'w'), indent=0)
    tot = 0
    for c in chunks:
        txt = '\n\n'.join(el[i] for i in c['lines']); open(f"{ROOT}/tts/ev/vincent/{c['id']}.txt", 'w').write(txt + '\n'); print(c['id'], len(c['lines']), 'lines', len(txt), 'characters'); tot += len(txt)
    open(f'{ROOT}/script/script.md', 'w').write('# The Entire Story of Fortnite: script\n\n' + '\n'.join(f'- `{i}` {t}  _({s})_' for _, i, t, _, s in L) + '\n')
    w = sum(len(t.split()) for _, _, t, _, _ in L); print('lines', len(L), 'words', w, 'about', round(w / 160, 1), 'min', 'characters', tot)
    from collections import Counter
    print(Counter(i.split('_')[0] for _, i, *_ in L), {p: sum(len(t.split()) for _, i, t, *_ in L if i.startswith(p)) for p in ['co'] + [f'p{n}' for n in range(1, 10)]})

"""The Entire Story of Minecraft: script lines (what the narrator is given; sources in script/facts.md).
python3 script/script.py  ->  tts/vo.json, tts/ev/el_text.json, tts/ev/vincent/chunks.json, tts/ev/vincent/k*.txt, script/script.md
Cold open (co) and nine chapters (p1..p9). Written the way it is spoken (numbers in words, hard names respelled: Porser is written Por-sair,
Bergensten as Berg-en-sten), so the forced alignment and the cue phrases use one text. Once a chunk is recorded its lines never change."""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# (id, text, sources)
L = [
 ('co01', 'On the fifteenth of September, 2014, Microsoft agreed to pay two and a half billion dollars for a small video game company in Stockholm.', 'S5'),
 ('co02', 'Almost all of that money was for one game. A game about blocks.', 'S5 S4'),
 ('co03', 'It had started five years earlier as a side project, made by one programmer in his spare time, while he still had a day job.', 'S1 S2'),
 ('co04', 'He had posted it on a forum for independent developers, to see what they thought.', 'S2 S7'),
 ('co05', 'By the time Microsoft came calling, the man who made it did not want it any more.', 'S1 S3'),
 ('co06', "It's not about the money, he wrote. It's about my sanity.", 'S6'),
 ('co07', 'Today, that game has sold more than four hundred and twenty-five million copies. No video game in history has sold more.', 'S3 S8'),
 ('co08', 'And inside the game, his name now appears exactly once, at the very end of the credits.', 'S1'),
 ('co09', 'This is the entire story of Minecraft.', ''),
 ('co10', 'And it begins with a boy in Sweden, and a computer his father taught him to use.', 'S1'),
 # ---- chapter 1: The Commodore (1979 to 2009)
 ('p1_01', 'Markus Persson was born in Stockholm on the first of June, 1979.', 'S1'),
 ('p1_02', 'He grew up in Edsbyn, a small town in central Sweden, until he was seven, when the family moved back to Stockholm.', 'S1'),
 ('p1_03', 'His father was, in his words, a really big nerd. He built his own modem, and taught Markus to use the family computer, a Commodore one twenty-eight.', 'S1'),
 ('p1_04', 'Markus started programming on it at seven. At eight, he made his first game. A text adventure.', 'S1'),
 ('p1_05', 'Around the same time, his parents divorced, and he and his sister stayed with their mother.', 'S1'),
 ('p1_06', 'By fifteen, he knew he wanted to make video games. His teachers told him to study graphic design instead. He never finished high school.', 'S1'),
 ('p1_07', 'He started out as a web designer. With a colleague, he built an online game called Wurm Online, released through a company named Mojang Specifications.', 'S1'),
 ('p1_08', 'He left that project in late 2007. But he kept the name.', 'S1'),
 ('p1_08b', 'Mojang comes from the Swedish word for a gadget.', 'S4'),
 ('p1_09', 'From 2004 to 2009, he worked at Midasplayer, the company later known as King, building small browser games in Flash.', 'S1'),
 ('p1_09b', 'He made twenty-five to thirty games there. He left when he was told he could no longer make games in his free time.', 'S4'),
 ('p1_10', 'In his spare time, he made games of his own, entered game design competitions, and posted on TIGSource, a forum for independent developers.', 'S1'),
 ('p1_11', 'One of those side projects was called RubyDung. A base building game inspired by Dwarf Fortress, seen from above, like RollerCoaster Tycoon.', 'S2'),
 ('p1_12', 'He tried giving it a first person view, like Dungeon Keeper. He thought it looked too pixelated, and dropped it.', 'S2 S1'),
 ('p1_13', 'Then, in 2009, he found a small game called Infiniminer.', 'S1'),
 ('p1_14', 'Infiniminer was made of blocks. Players dug through them, and built with them.', 'S1'),
 ('p1_15', 'It gave him the pieces he was missing. The first person view. The blocky look. And building, one block at a time.', 'S1'),
 ('p1_16', 'Around March 2009, he left King for a programming job at a photo album company called jAlbum. And at home, he started something new.', 'S2'),
 # ---- chapter 2: Cave Game (2009)
 ('p2_01', 'In May 2009, Persson built the first version. He called it Cave Game.', 'S2'),
 ('p2_02', 'It was a world of grass and cobblestone blocks that you could place, and remove. That was all.', 'S2'),
 ('p2_03', 'On the thirteenth of May, he uploaded a video of it to YouTube, called Cave game tech test.', 'S2'),
 ('p2_04', 'On the seventeenth of May, he posted a playable version on the TIGSource forums. It ran in a web browser.', 'S2 S7'),
 ('p2_05', 'The main inspiration, he wrote, was Infiniminer. But it was going to move in a more Dwarf Fortress way.', 'S7'),
 ('p2_06', 'The first reply came in under eight minutes. Within twenty-four hours, the thread had four pages of comments.', 'S7'),
 ('p2_07', 'Twenty minutes in, he was already describing what would come next. You have a health bar, and need to eat in order to keep healthy.', 'S7'),
 ('p2_08', 'The forum had ideas about the name, too. Cave Game became Minecraft, Order of the Stone. And then, simply, Minecraft.', 'S2'),
 ('p2_09', 'He kept updating it, based on what the forum said. Those early versions are now known as Classic.', 'S2'),
 ('p2_10', 'Classic gained multiplayer, a survival mode with monsters, and quiet, ambient music, by a composer he had met on TIGSource. Daniel Rosenfeld, known as C four eighteen.', 'S2'),
 ('p2_11', 'There were soon paying players, too. In December 2009, a new version called Indev went to them first.', 'S2'),
 ('p2_12', 'Indev added crafting, tools, farming, and a cycle of day and night.', 'S2'),
 ('p2_12b', 'It also brought paintings to hang on the walls, by a Swedish artist, Kristoffer Zetterstrand.', 'S2'),
 ('p2_13', 'In February 2010, he started another branch, called Infdev, to try out worlds that never end.', 'S2'),
 ('p2_14', 'The side project had stopped being small.', 'S2'),
 # ---- chapter 3: Alpha (2010)
 ('p3_01', 'On the thirtieth of June, 2010, Minecraft entered Alpha.', 'S2'),
 ('p3_02', 'It cost about ten euros. Persson sold it from his own website, so there was no store taking a cut.', 'S2 S4'),
 ('p3_02b', 'Updates came often, sometimes with no warning at all.', 'S2'),
 ('p3_02c', 'One of them added redstone. A material that carries a signal from block to block, to open doors, and turn on lamps.', 'S2'),
 ('p3_02d', 'Players would go on to wire it into working computers, built inside the game.', 'S2'),
 ('p3_03', 'That year, the money from sales overtook his salary, and he left his day job.', 'S2 S1'),
 ('p3_04', 'So many payments came in that PayPal froze his account, because it suspected fraud.', 'S4'),
 ('p3_05', 'In September 2010, he flew to Valve, the company behind Half-Life and Steam, in Bellevue, Washington. He met Gabe Newell, and was offered a job.', 'S4 S1'),
 ('p3_06', 'He turned it down.', 'S4'),
 ('p3_07', 'Instead, he called Jakob Por-sair, a former colleague from King, to help him turn Mojang Specifications into a real business.', 'S4'),
 ('p3_08', 'Por-sair quit his job, and on the seventeenth of September, they incorporated Mojang.', 'S4'),
 ('p3_09', 'They hired a manager from jAlbum, Carl Manneh, as chief executive.', 'S4'),
 ('p3_10', 'At the end of October came the Halloween Update. New biomes, like deserts and snowy tundra. And a second dimension, made of fire and lava, called the Nether.', 'S2'),
 ('p3_11', 'In November, Mojang hired a programmer named Jens Berg-en-sten, known as Jeb.', 'S13'),
 ('p3_12', 'On the twentieth of December, 2010, Minecraft moved into Beta, and the price went up, to fourteen euros seventy-five.', 'S2'),
 ('p3_13', 'In January 2011, it passed one million sales.', 'S2'),
 ('p3_14', 'And it still was not finished.', 'S2'),
 # ---- chapter 4: MineCon (2011)
 ('p4_01', 'In March 2011, Mojang announced its second game, a card game called Scrolls.', 'S4'),
 ('p4_02', 'When it tried to trademark the name, ZeniMax, the owner of The Elder Scrolls, sent a cease and desist letter, and threatened to sue.', 'S4'),
 ('p4_03', 'In August, Minecraft reached phones. Pocket Edition came out first on the Xperia Play, a phone with a slide out game pad, then on other Android phones, and on the iPhone in November.', 'S3'),
 ('p4_04', 'In September, Beta one point eight, the Adventure Update, added hunger, sprinting, and a creative mode.', 'S2'),
 ('p4_04b', 'Through the year, Beta also gained beds, tame wolves, maps, and pistons.', 'S2'),
 ('p4_04c', 'Around then, Mojang worked with Lego on a brick-built version of the game, called Brickcraft. Lego later pulled out, and it was cancelled.', 'S3'),
 ('p4_05', 'By the seventh of November, 2011, Minecraft had sold more than four million copies.', 'S1 S2'),
 ('p4_06', 'Then Mojang held a convention of its own, called MineCon, at the Mandalay Bay hotel in Las Vegas. All four thousand five hundred tickets sold out.', 'S3'),
 ('p4_07', 'On the eighteenth of November, 2011, during a presentation on the first day, the full version was released. Minecraft one point oh.', 'S2 S4'),
 ('p4_07b', 'One point oh had an ending. A dimension called the End, a dragon to defeat, and a poem of about fifteen hundred words, written by the Irish novelist Julian Gough.', 'S3'),
 ('p4_08', 'Two weeks later, on the first of December, Persson handed creative control of the game to Jeb.', 'S1'),
 ('p4_09', 'He went off to start a space game of his own. He abandoned it around 2013.', 'S1'),
 ('p4_10', 'Minecraft no longer depended on the man who started it.', 'S1'),
 # ---- chapter 5: Everywhere (2012 to 2014)
 ('p5_01', 'On the ninth of May, 2012, Minecraft came to the Xbox three sixty, rebuilt by a studio in Scotland, Four J Studios.', 'S3 S4'),
 ('p5_02', 'It made its money back on its first day, and set an Xbox Live record, with four hundred thousand people playing at once.', 'S3'),
 ('p5_03', 'Within a week, it had sold a million copies.', 'S3'),
 ('p5_04', 'By December, the Xbox version alone had sold four point four eight million, and Minecraft as a whole, seventeen and a half million.', 'S3'),
 ('p5_05', 'Mojang was still tiny. In November 2012, it had twenty-five employees.', 'S4'),
 ('p5_06', 'Its revenue that year was two hundred and thirty-seven million dollars.', 'S4'),
 ('p5_07', 'In 2013, revenue reached three hundred and thirty million, with a hundred and twenty-nine million dollars of profit.', 'S1'),
 ('p5_08', 'That year, Time magazine named Persson and Berg-en-sten among the hundred most influential people in the world.', 'S13'),
 ('p5_09', 'The PlayStation three version came out that December. The PlayStation four version followed in September 2014.', 'S3'),
 ('p5_10', 'Persson was now one of the biggest taxpayers in Sweden.', 'S1'),
 ('p5_11', 'He lived in a penthouse in Östermalm, in Stockholm, an area he described as where the rich people live.', 'S1'),
 ('p5_12', 'And he was finding out what fame costs.', 'S1'),
 ('p5_13', 'In 2014, Mojang began enforcing the rules in the game\'s licence agreement. Rules that had been in place for three years.', 'S3'),
 ('p5_14', 'Many players were furious. And much of the anger landed on him.', 'S3 S1'),
 # ---- chapter 6: My Sanity (2014)
 ('p6_01', 'In June 2014, he posted on Twitter. Anyone want to buy my share of Mojang, so I can move on with my life?', 'S1'),
 ('p6_02', 'Getting hate for trying to do the right thing, he added, is not my gig.', 'S1'),
 ('p6_03', 'It was reportedly partly a joke. He owned seventy-one percent of the company.', 'S1'),
 ('p6_04', 'Shortly after, Carl Manneh got a call from a Microsoft executive, asking if Persson was serious.', 'S3'),
 ('p6_05', 'Activision Blizzard and Electronic Arts came asking too.', 'S3 S1'),
 ('p6_05b', 'Lego had once thought about buying Mojang too. When Microsoft offered more than two billion dollars, Lego stepped back.', 'S3'),
 ('p6_06', 'On the fifteenth of September, it was announced. Microsoft would buy Mojang, for two and a half billion dollars.', 'S5'),
 ('p6_07', 'All three owners, Persson, Por-sair and Manneh, would leave.', 'S5b'),
 ('p6_08', 'Microsoft said the game had passed one hundred million downloads on PC alone. On the Xbox three sixty, it had been played for more than two billion hours in two years.', 'S5'),
 ('p6_09', 'Its chief executive, Satya Nadella, called Minecraft more than a great game franchise. It is an open world platform, he said.', 'S5'),
 ('p6_10', 'The head of Xbox, Phil Spencer, promised to keep it on every platform it was already on. Including PlayStation, iPhone and Android.', 'S5'),
 ('p6_11', 'Persson explained himself in a post on his own website.', 'S6'),
 ('p6_12', "I don't see myself as a real game developer, he wrote. I make games because it's fun.", 'S6'),
 ('p6_13', "I'm not an entrepreneur. I'm not a C E O. I'm a nerdy computer programmer who likes to have opinions on Twitter.", 'S6'),
 ('p6_14', "It's not about the money. It's about my sanity.", 'S6'),
 ('p6_15', "In one sense, it belongs to Microsoft now. In a much bigger sense, it's belonged to all of you for a long time.", 'S6'),
 ('p6_16', 'The deal was done in November 2014.', 'S1 S3'),
 ('p6_17', 'Persson received about one point eight billion dollars. Por-sair got three hundred million, and Manneh a hundred million.', 'S4'),
 ('p6_18', 'That December, Persson bought a house in Beverly Hills for seventy million dollars, a record for the city at the time. He reportedly outbid Beyoncé and Jay-Z.', 'S1'),
 # ---- chapter 7: Microsoft's Minecraft (2014 to 2019)
 ('p7_01', 'Jeb was now in full control of the game.', 'S13'),
 ('p7_02', "He said the change of owner went against the studio's indie culture. Many employees were wary of what would come next.", 'S4'),
 ('p7_03', 'What came next was more Minecraft. In October 2015, Telltale Games released Minecraft Story Mode, a story told in episodes.', 'S3'),
 ('p7_04', 'In June 2016, total sales reached one hundred million.', 'S3'),
 ('p7_05', 'In November 2016, Microsoft launched Minecraft Education Edition, made for classrooms.', 'S3'),
 ('p7_05b', 'Minecraft also came to China, in a free-to-play edition run by NetEase. By September 2023, it had more than seven hundred million registered accounts.', 'S3'),
 ('p7_06', 'MineCon was held in person for the last time that year. After that, it became a livestream, later called Minecraft Live.', 'S3'),
 ('p7_07', 'On the twentieth of September, 2017, the Better Together update joined the phone, Windows ten and Xbox One versions into one, called Bedrock Edition. Players on different devices could finally play together.', 'S3 S2'),
 ('p7_08', 'The original PC game was renamed Java Edition. From then on, there were two Minecrafts, updated side by side.', 'S2 S3'),
 ('p7_09', 'Meanwhile, since 2016, a series of posts by Persson, about feminism, race and transgender people, had caused public controversy.', 'S1'),
 ('p7_10', 'In 2019, to distance itself from him, Microsoft removed mentions of his name from Minecraft. All except one, in the end credits.', 'S1'),
 ('p7_11', 'That May, Minecraft turned ten. Sales had passed one hundred and seventy-six million, making it the best-selling video game of all time.', 'S3'),
 ('p7_12', 'Persson was not invited to the celebration.', 'S1'),
 ('p7_13', 'The same month, Mojang announced Minecraft Earth, a phone game that put blocks into the real world around you.', 'S3'),
 # ---- chapter 8: The Biggest Game Ever (2020 to 2025)
 ('p8_01', 'In May 2020, on its eleventh birthday, Mojang said Minecraft had sold two hundred million copies, and had one hundred and twenty-six million players a month.', 'S3'),
 ('p8_02', 'That same month, it released Minecraft Dungeons, a dungeon crawler built with another studio.', 'S3'),
 ('p8_03', 'By April 2021, there were one hundred and forty million monthly players.', 'S3'),
 ('p8_04', 'Minecraft Earth did not last. It was shut down on the thirtieth of June, 2021. Players who had spent money in it were given a free copy of Minecraft.', 'S3'),
 ('p8_05', 'In late 2021, Minecraft videos on YouTube passed one trillion views.', 'S12'),
 ('p8_06', 'In April 2023 came Minecraft Legends, a strategy game. It stopped receiving updates the following January.', 'S3'),
 ('p8_07', 'In October 2023, sales passed three hundred million.', 'S8 S3'),
 ('p8_08', 'Mojang also changed how the game grows. Instead of one big update a year, smaller game drops, several times a year.', 'S3'),
 ('p8_09', 'In 2025, it announced Vibrant Visuals. Dynamic shadows, reflections and fog, without the need for an expensive graphics card.', 'S3'),
 ('p8_10', 'And in April 2025, there was a film.', 'S10'),
 ('p8_11', 'A Minecraft Movie, directed by Jared Hess, made three hundred and thirteen million dollars around the world in its first week. A record for a video game adaptation.', 'S3 S10'),
 ('p8_11b', 'It starred Jack Black, as Steve, the game\'s default character, and Jason Momoa.', 'S3'),
 ('p8_12', 'Only forty-seven percent of critics liked it.', 'S10'),
 ('p8_13', 'It made nine hundred and sixty-one million dollars anyway.', 'S10'),
 ('p8_14', 'A sequel was set for the twenty-third of July, 2027.', 'S10'),
 # ---- chapter 9: Still Building (2026)
 ('p9_01', 'In 2026, the drops kept coming. Tiny Takeover in March. Chaos Cubed in June.', 'S11'),
 ('p9_02', 'In March, Mojang and Merlin Entertainments announced Minecraft World, a Minecraft land at the Chessington World of Adventures theme park near London, opening in 2027.', 'S11'),
 ('p9_03', 'In May, at TwitchCon in Rotterdam, the film sequel got its title. A Minecraft Movie Squared.', 'S11'),
 ('p9_04', 'On the twenty-sixth of September, Minecraft Live announced The Sift. The first new dimension in the game in more than fourteen years, coming in 2027.', 'S9 S3'),
 ('p9_04b', 'The next drop was called Deep Freeze. Ice caves, and frozen zombies.', 'S3'),
 ('p9_05', 'And a sequel to Dungeons, Minecraft Dungeons Two, was set to launch three days later.', 'S9'),
 ('p9_06', "That same month, Xbox's chief executive said Minecraft had sold more than four hundred and twenty-five million copies.", 'S8 S3'),
 ('p9_07', 'More than three hundred thousand people were playing it for the first time, every single day.', 'S8'),
 ('p9_08', 'Jeb is still at Mojang, as its chief creative officer.', 'S13'),
 ('p9_09', 'Markus Persson is a billionaire, with a small studio of his own.', 'S1'),
 ('p9_10', 'In 2025, he said he would make a spiritual successor to Minecraft. After talking to his team, he changed his mind.', 'S1'),
 ('p9_11', "Back in 2014, he had written that if he ever accidentally made something that seemed to gain traction, he would probably abandon it immediately.", 'S6'),
 ('p9_12', 'Minecraft began as grass and cobblestone in a browser window, posted on a forum to see what people thought.', 'S2 S7'),
 ('p9_13', 'Seventeen years later, it is the best-selling video game ever made.', 'S3'),
 ('p9_14', 'And it is still being built. One block at a time.', 'S9'),
 ('p9_15', 'If you want the entire story of another game, subscribe to Tropic Games, and tell us which one.', ''),
]
if __name__ == '__main__':
    os.makedirs(f'{ROOT}/tts/ev/vincent', exist_ok=True); os.makedirs(f'{ROOT}/script', exist_ok=True)
    json.dump([[0, i, t] for i, t, _ in L], open(f'{ROOT}/tts/vo.json', 'w'), indent=0, ensure_ascii=False)
    el = {i: t for i, t, _ in L}; json.dump(el, open(f'{ROOT}/tts/ev/el_text.json', 'w'), indent=0, ensure_ascii=False)
    import math
    parts = {}
    for i, t, _ in L: parts.setdefault(i.split('_')[0] if '_' in i else 'co', []).append(i)
    chunks = []
    for p, ids in parts.items():                       # a part too long for one take is cut into even pieces at line ends
        tot = sum(len(el[x]) + 2 for x in ids); n = math.ceil(tot / 1950); acc = 0; cur = []
        for x in ids:
            cur.append(x); acc += len(el[x]) + 2
            if acc >= tot / n * (len([c for c in chunks if c['part'] == p]) + 1) - 1 and len([c for c in chunks if c['part'] == p]) < n - 1: chunks.append(dict(id=f'k{len(chunks) + 1:02d}', lines=cur, part=p)); cur = []
        if cur: chunks.append(dict(id=f'k{len(chunks) + 1:02d}', lines=cur, part=p))
    json.dump(chunks, open(f'{ROOT}/tts/ev/vincent/chunks.json', 'w'), indent=0)
    tot = 0
    for c in chunks:
        txt = '\n\n'.join(el[i] for i in c['lines']); open(f"{ROOT}/tts/ev/vincent/{c['id']}.txt", 'w').write(txt + '\n'); tot += len(txt); print(c['id'], c['lines'][0], len(c['lines']), 'lines', len(txt), 'characters')
    open(f'{ROOT}/script/script.md', 'w').write('# The Entire Story of Minecraft: script (as spoken)\n\n' + '\n'.join(f'- `{i}` {t}  _({s})_' for i, t, s in L) + '\n')
    w = sum(len(t.split()) for _, t, _ in L); print('lines', len(L), 'words', w, 'chars', tot, 'about', round(w / 160, 1), 'min')

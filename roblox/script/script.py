"""The Entire Story of Roblox: script lines (display text, what ElevenLabs is given, sources in script/facts.md).
python3 script/script.py  ->  tts/vo.json, tts/ev/el_text.json, tts/ev/vincent/chunks.json, tts/ev/vincent/k*.txt, script/script.md
Sample so far: cold open (co01-co09) and chapter 1 "The Physics Lab" up to the three web addresses (p1_01-p1_20)."""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# (chunk, id, display text, text for the narrator or None, sources)
L = [
 (0, 'co01', 'On the 23rd of August 2025, more than 45 million people were inside Roblox at the same moment.', 'On the twenty-third of August, 2025, more than forty-five million people were inside Roblox at the same moment.', 'S34'),
 (0, 'co02', 'That autumn, a single game on it, built in four months by a group of young developers, reached 25 million players at once.', 'That autumn, a single game on it, built in four months by a group of young developers, reached twenty-five million players at once.', 'S11 S34'),
 (0, 'co03', 'Across the whole of 2025, people spent 123.9 billion hours there.', 'Across the whole of 2025, people spent one hundred and twenty-three point nine billion hours there.', 'S32'),
 (0, 'co04', 'And the people who make its games earned more than one and a half billion dollars.', None, 'S32'),
 (0, 'co05', 'Roblox did not make those games. Its users did.', None, 'S8 S1'),
 (0, 'co06', 'Nineteen years earlier, in August 2006, its founder was on server duty, and sent his team an email.', None, 'S79'),
 (0, 'co07', '"Five people in game. A new record."', 'Five people in game... A new record.', 'S79'),
 (0, 'co08', 'This is the entire story of Roblox.', None, ''),
 (0, 'co09', 'And it starts in a physics class, with two cars about to crash.', None, 'S1'),
 (1, 'p1_01', 'Stanford University, 1985. David Baszucki graduates with a degree in electrical engineering.', 'Stanford University, 1985. David Bazooki graduates with a degree in electrical engineering.', 'S66 S1'),
 (1, 'p1_02', 'As a teenager in Minnesota, he had spent hours programming on an Apple II.', 'As a teenager in Minnesota, he had spent hours programming on an Apple Two.', 'S8'),
 (1, 'p1_03', 'In 1989, he founded a software company called Knowledge Revolution.', None, 'S65 S68'),
 (1, 'p1_04', 'For schools, it made a physics lab that ran on a computer screen, called Interactive Physics.', None, 'S1 S7'),
 (1, 'p1_05', 'Students could draw circles and blocks, join them with ropes and springs, change the gravity, and watch what happened.', None, 'S101'),
 (1, 'p1_06', 'The next year, a physics graduate from Cornell read about it in a magazine, and flew out for an interview.', None, 'S64 S66'),
 (1, 'p1_07', 'His name was Erik Cassel. He joined as employee number three, and went on to run its engineering.', None, 'S66 S64'),
 (1, 'p1_08', "By Baszucki's account, millions of students around the world used Interactive Physics.", "By Bazooki's account, millions of students around the world used Interactive Physics.", 'S64'),
 (1, 'p1_09', 'But when the company went into schools and labs, the students were not sticking to the lesson.', None, 'S6 S64'),
 (1, 'p1_10', 'They were making car crashes. They were making buildings fall down.', None, 'S6'),
 (1, 'p1_11', '"The fun," Baszucki said later, "seemed to be in building your own experiment."', 'The fun, Bazooki said later, seemed to be in building your own experiment.', 'S6'),
 (1, 'p1_12', 'In December 1998, a company called MacNeal-Schwendler agreed to buy Knowledge Revolution, for about 19.2 million dollars in cash.', 'In December 1998, a company called Mac Neal Schwendler agreed to buy Knowledge Revolution, for about nineteen point two million dollars in cash.', 'S68 S22'),
 (1, 'p1_13', 'Baszucki and Cassel both took senior roles there. After a few years, both of them left.', 'Bazooki and Cassel both took senior roles there. After a few years, both of them left.', 'S64'),
 (1, 'p1_14', 'And they talked about what Baszucki called their ultimate idea for an online toy.', 'And they talked about what Bazooki called their ultimate idea for an online toy.', 'S64'),
 (1, 'p1_15', '"A 3D world that was completely physically simulated, where users could build, share and play."', 'A three D world that was completely physically simulated, where users could build, share, and play.', 'S64'),
 (1, 'p1_16', 'In 2004, they incorporated a company, and worked from a small office in Menlo Park, California.', None, 'S1'),
 (1, 'p1_17', 'That summer, three web addresses led to the same empty page.', None, 'S12 S17 S18'),
 (1, 'p1_18', 'Go Blocks dot com. Dyna Blocks dot com. And Roblox dot com.', None, 'S12 S17 S18'),
 (1, 'p1_19', 'They kept the third name.', None, 'S1 S13'),
 (1, 'p1_20', 'For two years it was just the two of them. Designing, talking, and coding, every day.', None, 'S64 S6'),
]
if __name__ == '__main__':
    os.makedirs(f'{ROOT}/tts/ev/vincent', exist_ok=True)
    json.dump([[c, i, t] for c, i, t, _, _ in L], open(f'{ROOT}/tts/vo.json', 'w'), indent=0, ensure_ascii=False)
    el = {i: (e or t) for _, i, t, e, _ in L}; json.dump(el, open(f'{ROOT}/tts/ev/el_text.json', 'w'), indent=0, ensure_ascii=False)
    ch = {}
    for c, i, *_ in L: ch.setdefault(c, []).append(i)
    chunks = [dict(id=f'k{c + 1:02d}', lines=ls) for c, ls in sorted(ch.items())]; json.dump(chunks, open(f'{ROOT}/tts/ev/vincent/chunks.json', 'w'), indent=0)
    for c in chunks:
        txt = '\n\n'.join(el[i] for i in c['lines']); open(f"{ROOT}/tts/ev/vincent/{c['id']}.txt", 'w').write(txt + '\n'); print(c['id'], len(c['lines']), 'lines', len(txt), 'characters')
    open(f'{ROOT}/script/script.md', 'w').write('# The Entire Story of Roblox: script\n\n' + '\n'.join(f'- `{i}` {t}  _({s})_' for _, i, t, _, s in L) + '\n')
    w = sum(len(t.split()) for _, _, t, _, _ in L); print('lines', len(L), 'words', w, 'about', round(w / 135, 1), 'min')

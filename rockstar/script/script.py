"""The Rockstar Games film: script lines (display text, what ElevenLabs was given, sources), written to the files the kit reads.
python3 script/script.py  ->  tts/vo.json, tts/ev/el_text.json, tts/ev/vincent/chunks.json, script/script.md"""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# (chapter, id, display text, text as sent to ElevenLabs or None if the same, sources)
L = [
 # ---- cold open (chunk k01, generated 22 Nov 2026 14:42 AEDT, generation Vp1uasBdHYezONN6DiWo)
 (0, 'co01', 'In one day, a single video game sold $3.79 billion.', None, 'S1'),
 (0, 'co02', 'Its publisher says no film, no album and no game had ever sold that much on its first day.', None, 'S1'),
 (0, 'co03', '32.5 million copies were sold before it even came out.', 'Thirty-two and a half million copies were sold before it even came out.', 'S1'),
 (0, 'co04', 'Four years earlier, the same game had been stolen.', None, 'S3 S6'),
 (0, 'co05', "In September 2022, a 17-year-old broke into Rockstar Games' computer network.", None, 'S3 S7'),
 (0, 'co06', 'He did it from room M15 of a budget hotel in Oxfordshire, where the police had put him for his own safety.', None, 'S3'),
 (0, 'co07', 'He was already on bail, for hacking Nvidia.', None, 'S3'),
 (0, 'co08', 'He used an Amazon Fire TV Stick, a phone, a keyboard and a mouse.', None, 'S4'),
 (0, 'co09', 'Two days later, ninety videos of the next Grand Theft Auto were all over the internet.', None, 'S3 S6'),
 (0, 'co10', 'Rockstar said it expected no long-term effect on the game.', None, 'S7'),
 (0, 'co11', 'This is the story of Rockstar Games.', None, ''),
 (0, 'co12', 'Two brothers from London, a studio in Scotland, and a game about stealing cars.', None, 'S12 S9'),
 # ---- chapter 1, first part (chunk k02, generation mTFKROnTDCm5KGMONWyQ)
 (1, 'p1_01', 'Dundee, on the east coast of Scotland.', None, ''),
 (1, 'p1_02', 'In the 1980s, a young man called David Jones worked there as an electronics engineer, at the Timex factory.', None, 'S9'),
 (1, 'p1_03', 'When the factory offered voluntary redundancy, he took the money: about £3,000.', None, 'S9'),
 (1, 'p1_04', 'He spent it on a computer, an Amiga.', None, 'S9'),
 (1, 'p1_05', 'In 1987, while he was still studying, he started a games company as a hobby. He called it DMA Design.', None, 'S8'),
 (1, 'p1_06', 'In February 1991, DMA released Lemmings.', None, 'S8'),
 (1, 'p1_07', 'It sold 55,000 copies on its first day.', 'It sold fifty-five thousand copies on its first day.', 'S8'),
 (1, 'p1_08', 'By 2006, its sales across every machine were estimated at around 15 million.', None, 'S8'),
 (1, 'p1_09', "Then DMA started on something very different: a cops and robbers game called Race 'n' Chase.", None, 'S8 S10'),
 (1, 'p1_10', 'To pitch it, the team filmed staged car chases around Dundee.', None, 'S10'),
 (1, 'p1_11', 'In the first version, you played the policeman.', None, 'S9'),
 (1, 'p1_12', 'But, as one of the team remembers it, a policeman who knocks people down has to be punished for it.', None, 'S9'),
 (1, 'p1_13', 'After months of arguing, they turned it around. You would play the criminal.', None, 'S9'),
 (1, 'p1_14', 'And the game got a new name: Grand Theft Auto.', None, 'S9'),
 (1, 'p1_15', 'The money behind it came from London, from the games arm of the music company BMG.', None, 'S10 S12'),
 (1, 'p1_16', "One of the people checking DMA's work there was a young producer called Sam Houser.", "One of the people checking DMA's work there was a young producer called Sam Howzer.", 'S10 S12'),
 (1, 'p1_17', "To launch the game, BMG hired one of Britain's most famous publicists.", None, 'S10'),
 (1, 'p1_18', 'His job was to make people angry.', None, 'S10'),
]
import sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from script_rest import L2, PARTS, EDITS
L = L + L2
CHUNKS = [('k01', [l[1] for l in L if l[0] == 0]), ('k02', [l[1] for l in L if l[0] == 1])]
# chapters 2 to 12: one ElevenLabs chunk per chapter, split at a line boundary when a chapter is over 1,750 characters
_n = 3
for ch in sorted({l[0] for l in L2}):
    cur, size = [], 0
    for c, i, d, e, s_ in [l for l in L2 if l[0] == ch]:
        t = len(e or d) + 1
        if cur and size + t > 1750: CHUNKS.append((f'k{_n:02d}', cur)); _n += 1; cur, size = [], 0
        cur.append(i); size += t
    CHUNKS.append((f'k{_n:02d}', cur)); _n += 1
if __name__ == '__main__':
    os.makedirs(f'{ROOT}/tts/ev/vincent', exist_ok=True)
    json.dump([[c, i, EDITS.get(i, {}).get('text', d)] for c, i, d, e, s in L], open(f'{ROOT}/tts/vo.json', 'w'), indent=0)   # display text after take edits
    json.dump(EDITS, open(f'{ROOT}/tts/ev/vincent/edits.json', 'w'), indent=1)
    json.dump({i: (e or d) for c, i, d, e, s in L}, open(f'{ROOT}/tts/ev/el_text.json', 'w'), indent=0)
    json.dump([{'id': k, 'lines': ls} for k, ls in CHUNKS], open(f'{ROOT}/tts/ev/vincent/chunks.json', 'w'), indent=1)
    with open(f'{ROOT}/script/script.md', 'w') as f:
        f.write('# The Story of Rockstar Games: script\n\n')
        for c, i, d, e, s in L:
            if EDITS.get(i, {}).get('drop'): continue
            f.write(f'- `{i}` {EDITS.get(i, {}).get("text", d)}' + (f'  _[{s}]_' if s else '') + '\n')
    print(len(L), 'lines,', sum(len(d.split()) for c, i, d, e, s in L), 'words')

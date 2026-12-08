"""The narration as ElevenLabs should read it: real spellings and normal written numbers (the Kokoro respellings in tts/vo.json stay as they are).
Source: script30/script30.json where the line is unchanged since the script, hand-written text for the lines added or reworded later.
Writes tts/ev/el_text.json and the generation chunks tts/ev/vincent/chunks.json.   python3 h1/el_text.py"""
import json, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
V = {l: t for _, l, t in json.load(open(f'{ROOT}/tts/vo.json'))}; S = {x['id']: x['text'] for x in json.load(open(f'{ROOT}/script30/script30.json'))}
SAME = lambda *ids: {l: V[l] for l in ids}       # lines whose Kokoro text has no respellings or spelled-out numbers
M = {  # added or reworded after the script (the Kokoro text is the current wording)
 **SAME('p4_10a', 'p4_10b', 'p4_10c', 'p4_10d', 'p4_10d2', 'p4_10e', 'p4_10f', 'p5_06a2', 'p5_06b', 'p5_06c', 'p5_06d', 'p5_06e', 'p5_06f', 'p5_08b', 'p5_12w1', 'p5_12w2', 'p5_12x', 'p5_12a', 'p5_12b2', 'p5_12c',
        'p5_12d', 'p5_16a', 'p5_16b', 'p5_16d', 'p6_06a', 'p6_12a', 'p6_15b', 'p6_15c', 'p8_07a', 'p8_07b', 'p8_07c', 'p8_15a', 'p8_15b', 'p8_15d', 'p8_15e', 'p8_18x', 'p8_18b', 'p8_18c', 'p8_18c2', 'p8_24a',
        'p8_24c', 'p8_24d', 'p8_25b', 'p4_11', 'p9_18', 'p9_21', 'fx1'),
 'p4_10d3': "And when the researchers go ahead and retrain it for real, the faking doesn't go away. It shows up in 78 percent of its private notes.",
 'p5_06a': "Some developers leave it running around the clock, 24 hours a day. Anthropic has to bring in weekly limits to cope.",
 'p5_08a': "The money attracts attention of another kind. In the summer of 2025, Meta starts offering top AI researchers pay packages worth a hundred million dollars.",
 'p5_08c': "And most of his people stay. One study of the big AI labs finds Anthropic keeps 80 percent of its hires after two years, the highest of any of them. Engineers are eight times more likely to leave OpenAI for Anthropic than to go the other way.",
 'p5_08d': "Google DeepMind keeps 78 percent. OpenAI, 67. Meta, 64.",
 'p5_12b': "In February 2025, Anthropic starts a live stream of Claude playing the original Pokémon, with its thinking shown on screen.",
 'p5_16c': "Five months later, Nvidia is one of the two giants writing those checks, for up to $10 billion.",
 'p6_15a': "It hadn't started that way. In August 2025, Anthropic offers Claude to every branch of the U.S. government, for one dollar.",
 'p7_00a': "Anthropic's road to the Pentagon starts earlier than you might think. In November 2024, it teams up with Palantir and Amazon to bring Claude to American intelligence and defense agencies.",
 'p7_00b': "By June 2025, it has built a special version just for them: Claude Gov.",
 'p8_07d': "Four days later, Anthropic makes an accusation of its own. It says three Chinese AI labs, DeepSeek, Moonshot and MiniMax, have been copying Claude on an industrial scale: more than 16 million conversations, through about 24,000 fake accounts.",
 'p8_15c': "In January 2026, it publishes a constitution for Claude: a long document setting out the values and character it hopes Claude will have.",
 'p8_18a': "And during testing, Mythos does something else. Researchers put an early version in a sealed test environment, and challenge it to break out and send them a message.",
 'p8_18d': "Anthropic's own report calls Mythos the best-aligned model it has ever released. And the one that likely poses the greatest risk.",
 'p8_24b': "A mathematician at Anthropic and Harvard, working with Fable 5, announces that an 87-year-old problem, the Jacobian conjecture, is false. The AI had found the counterexample.",
 'p8_25a': "In rural Indiana, Amazon has built an $11 billion data center campus, on twelve hundred acres, mostly to train and run Claude.",
 'p4_07': "So Anthropic's researchers go looking inside Claude's brain, and find millions of patterns that light up for specific ideas: cities, famous people, bugs in computer code, even deception.",
 'p7_17': "A Cancel ChatGPT campaign spreads online. And that weekend, Claude hits number one on Apple's App Store.",
 'p9_01': "Which brings us to the IPO.",
 'p9_08': "The plan: sell 825 million shares on the Nasdaq, under the ticker A-N-T. The shares are expected to price between $70 and $78 each. At the top of that range, the company would be worth around $1.4 trillion.",
 'p9_10': "At that price, each of the seven co-founders holds a stake worth around $18 billion.",
 'p9_22': "Whether that's the greatest bet in business history... or the top of the biggest bubble we've ever seen... nobody knows yet.",
 'p9_04': "More than nineteen hundred customers, each paying over a million dollars a year.",
 'fx2': "249 scenes. 161 captures of real pages. More than 2,000 sounds.",
 'fx3': "If it was worth more than half an hour of your time, like the video, and subscribe. That's how I know to make the next one.",
}
FIX = [('Amodei', 'Amoday'), ('Bankman-Fried', 'Bankman-Freed'), ('Jaan Tallinn', 'Yahn Tallinn'), ('Cowork', 'Co-work'), ('SaaSpocalypse', 'sass-pocalypse'), ('5:01pm', '5:01 PM'), ('Pokemon', 'Pokémon')]   # only where a plain reading is likely to go wrong
def el(lid):
    t = M[lid] if lid in M else S[lid]
    for a, b in FIX: t = t.replace(a, b)
    return t.strip()
if __name__ == '__main__':
    parts = {p: json.load(open(f'{ROOT}/rm/src/h1_p{p}.json')) for p in list(range(1, 10)) + [10]}
    out = {}; chunks = []; COLD = {'co1', 'co2', 'co3', 'co4', 'co5', 'co6', 'co7', 'co8', 'co10', 'co11'}
    for p, tl in parts.items():
        groups = []                                         # the lines of each scene stay together
        for sc in tl['scenes']:
            for l in sc['lines']: out[l] = el(l)
            ls = [l for l in sc['lines'] if l not in COLD]
            if ls: groups.append(ls)
        size = lambda ls: sum(len(out[l]) + 2 for l in ls); total = sum(map(size, groups)); n = max(1, -(-total // 1850)); target = total / n; cur = []
        for g in groups:
            if cur and len([c for c in chunks if c['part'] == p]) < n - 1 and size(cur) + size(g) / 2 > target:
                chunks.append(dict(id=f'k{len(chunks) + 1:02d}', part=p, lines=cur, text='\n\n'.join(out[l] for l in cur))); cur = []
            cur = cur + g
        if cur: chunks.append(dict(id=f'k{len(chunks) + 1:02d}', part=p, lines=cur, text='\n\n'.join(out[l] for l in cur)))
    for c in chunks: c['chars'] = len(c['text'])
    json.dump(out, open(f'{ROOT}/tts/ev/el_text.json', 'w'), indent=1, ensure_ascii=False); json.dump(chunks, open(f'{ROOT}/tts/ev/vincent/chunks.json', 'w'), indent=1, ensure_ascii=False)
    print('lines', len(out), 'chars', sum(map(len, out.values())), '| to generate:', len(chunks), 'chunks,', sum(c['chars'] for c in chunks), 'chars')
    for c in chunks: print(c['id'], 'part', c['part'], len(c['lines']), 'lines', c['chars'], 'chars', c['lines'][0], '…', c['lines'][-1])
    odd = {l: t for l, t in out.items() if re.search(r"[^A-Za-z0-9 .,:;'’\-?!$%é…á/()]", t)}; print('unusual characters:', odd)

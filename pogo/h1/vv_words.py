"""Text -> the words a narrator actually says (numbers, money, years, abbreviations spelled out), for the offline forced aligner (PocketSphinx),
plus pronunciations for names the aligner's dictionary does not have (from Kokoro's phonemizer, converted to the dictionary's phone set)."""
import re, json, os
from num2words import num2words as n2w
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def _n(x, **k): return re.sub(r'\band\b', ' ', n2w(x, **k)).replace(',', ' ').replace('-', ' ')
def _num(s): s = s.replace(',', ''); return float(s) if '.' in s else int(s)
SPELL = {'ftx': 'f t x', 'ceo': 'c e o', 'ipo': 'i p o', 'ai': 'a i', 'pm': 'p m', 'phd': 'p h d', 'gpt': 'g p t', 'pbc': 'p b c'}
SPLIT = {'openai': 'open a i', "openai's": "open a i's", 'chatgpt': 'chat g p t', 'deepmind': 'deep mind', 'deepseek': 'deep seek', 'minimax': 'mini max', 'xai': 'x a i', 'pokémon': 'pokemon', 'nicolás': 'nicolas',
         "ai's": "a i's", 'saas': 'sass', 'nasdaq': 'nasdaq'}
DEC = dict(zip('0123456789', 'hundreds tens twenties thirties forties fifties sixties seventies eighties nineties'.split()))
def words(t):
    t = t.replace('’', "'").replace('U.S.', 'U S').replace('A-N-T', 'A N T').replace('…', ' ').replace('...', ' ')
    t = re.sub(r'(\d+):(\d\d)', lambda m: _n(int(m.group(1))) + (' oh ' + _n(int(m.group(2))) if m.group(2)[0] == '0' and m.group(2) != '00' else ' ' + _n(int(m.group(2)))), t)
    t = re.sub(r'\$(\d[\d,]*(?:\.\d+)?)\s*(million|billion|trillion)?', lambda m: _n(_num(m.group(1))) + (' ' + m.group(2) if m.group(2) else '') + ' dollars ', t)
    t = re.sub(r'\b(1[5-9]|20)(\d)0s\b', lambda m: _n(int(m.group(1))) + ' ' + DEC[m.group(2)], t)      # the 1990s -> nineteen nineties
    t = re.sub(r'\b(\d+)(st|nd|rd|th)\b', lambda m: _n(int(m.group(1)), to='ordinal'), t)
    t = re.sub(r'\b(19|20)(\d\d)\b', lambda m: _n(int(m.group(0)), to='year'), t)
    t = re.sub(r'(\d[\d,]*(?:\.\d+)?)\s*%', lambda m: _n(_num(m.group(1))) + ' percent', t)
    t = re.sub(r'(?<![A-Za-z])(\d[\d,]*(?:\.\d+)?)', lambda m: ' ' + _n(_num(m.group(1))) + ' ', t)
    out = []
    for w in re.findall(r"[A-Za-zéá']+", t):
        lw = w.lower().strip("'")
        if not lw: continue
        if lw in SPLIT: out += SPLIT[lw].split(); continue
        base, pos = (lw[:-2], "'s") if lw.endswith("'s") else (lw, '')
        if base in SPELL or (w.isupper() and 1 < len(base) <= 4 and base not in ('ant',)): s = (SPELL.get(base) or ' '.join(base)).split(); s[-1] += pos; out += s; continue
        out.append(lw)
    return out
# espeak IPA (as Kokoro's phonemizer gives it) -> CMU phones
IPA = [('tʃ', 'CH'), ('dʒ', 'JH'), ('aɪ', 'AY'), ('aʊ', 'AW'), ('eɪ', 'EY'), ('oʊ', 'OW'), ('ɔɪ', 'OY'), ('ɜː', 'ER'), ('ɑː', 'AA'), ('ɔː', 'AO'), ('iː', 'IY'), ('uː', 'UW'), ('ɚ', 'ER'), ('ɝ', 'ER'), ('ɑ', 'AA'), ('æ', 'AE'),
       ('ʌ', 'AH'), ('ə', 'AH'), ('ɐ', 'AH'), ('ᵻ', 'IH'), ('ɔ', 'AO'), ('ɛ', 'EH'), ('ɪ', 'IH'), ('i', 'IY'), ('ʊ', 'UH'), ('u', 'UW'), ('e', 'EY'), ('o', 'OW'), ('a', 'AA'), ('b', 'B'), ('d', 'D'), ('ð', 'DH'), ('f', 'F'), ('ɡ', 'G'), ('g', 'G'),
       ('h', 'HH'), ('k', 'K'), ('l', 'L'), ('m', 'M'), ('n', 'N'), ('ŋ', 'NG'), ('p', 'P'), ('ɹ', 'R'), ('r', 'R'), ('s', 'S'), ('ʃ', 'SH'), ('t', 'T'), ('ɾ', 'T'), ('θ', 'TH'), ('v', 'V'), ('w', 'W'), ('j', 'Y'), ('z', 'Z'), ('ʒ', 'ZH'),
       ('A', 'EY'), ('I', 'AY'), ('O', 'OW'), ('W', 'AW'), ('Y', 'OY'), ('ʤ', 'JH'), ('ʧ', 'CH'), ('T', 'T'), ('ᵊ', 'AH'), ('ʔ', '')]
MANUAL = {'riverton': 'R IH V ER T AH N', 'pokévision': 'P OW K EY V IH ZH AH N', 'pokehound': 'P OW K EY HH AW N D', 'sentosa': 'S EH N T OW S AH', 'adverts': 'AE D V ER T S', 'metaverse': 'M EH T AH V ER S', 'dystopian': 'D IH S T OW P IY AH N', 'bros': 'B R OW Z', 'unplayable': 'AH N P L EY AH B AH L', 'geospatial': 'JH IY OW S P EY SH AH L', 'ingress': 'IH N G R EH S', 'junichi': 'JH UW N IY CH IY', 'meltan': 'M EH L T AE N', 'niantic': 'N AY AE N T IH K', 'pikmin': 'P IH K M IH N', 'playable': 'P L EY AH B AH L', 'pokéstop': 'P OW K EY S T AA P', 'pokéstops': 'P OW K EY S T AA P S', 'reorganised': 'R IY AO R G AH N AY Z D', 'satoru': 'S AA T AO R UW', 'scopely': 'S K OW P L IY', 'tatsuo': 'T AA T S UW OW', 'tsunekazu': 'S UW N EH K AA Z UW', 'wristband': 'R IH S T B AE N D', 'chocolatier': 'CH AA K L AH T IH R', 'chrono': 'K R OW N OW', 'chucklefish': 'CH AH K AH L F IH SH', 'greenlight': 'G R IY N L AY T', 'greenlit': 'G R IY N L IH T', 'joja': 'JH OW JH AH', 'joysticks': 'JH OY S T IH K S', 'monogame': 'M AA N OW G EY M', 'résumé': 'R EH Z AH M EY', 'starbound': 'S T AA R B AW N D', 'terraria': 'T ER EH R IY AH', "terraria's": 'T ER EH R IY AH Z', 'spinks': 'S P IH NG K S', 'brice': 'B R AY S', 'shelly': 'SH EH L IY', 'persson': 'P IH R S AH N', 'minecraft': 'M AY N K R AE F T', 'xbox': 'EH K S B AA K S', 'playstation': 'P L EY S T EY SH AH N', 'vita': 'V IY T AH', 'chunsoft': 'CH AH N S AO F T', 'pipeworks': 'P AY P W ER K S', 'otherworld': 'AH DH ER W ER L D', 'stadia': 'S T EY D IY AH', 'godot': 'G AH D OW', 'gamasutra': 'G AA M AH S UW T R AH', 'metacritic': 'M EH T AH K R IH T IH K', 'skyblock': 'S K AY B L AA K', 'iphone': 'AY F OW N', 'android': 'AE N D R OY D', 'linux': 'L IH N AH K S', 'wii': 'W IY', 'undeluxe': 'AH N D IH L AH K S', 'youtube': 'Y UW T UW B', 'mod': 'M AA D', 'mods': 'M AA D Z', 'localised': 'L OW K AH L AY Z D', 'armour': 'AA R M ER', 'biomes': 'B AY OW M Z', 'indie': 'IH N D IY', 'tweeted': 'T W IY T IH D', 'playtest': 'P L EY T EH S T', 'toolkit': 'T UW L K IH T', 'lockdown': 'L AA K D AW N', 'crafting': 'K R AE F T IH NG', 'crafted': 'K R AE F T IH D', 'mario': 'M AA R IY OW', 'outsourcing': 'AW T S AO R S IH NG', 'nicknamed': 'N IH K N EY M D', 'unequivocally': 'AH N IH K W IH V AH K L IY', 'underhanded': 'AH N D ER HH AE N D IH D', 'snowmen': 'S N OW M EH N', 'lloyd': 'L OY D', 'finn': 'F IH N', 'markus': 'M AA R K AH S', 'pal': 'P AE L', 'collector\'s': 'K AH L EH K T ER Z', 'hobbyists': 'HH AA B IY IH S T S', 'testers': 'T EH S T ER Z', 'remotely': 'R IH M OW T L IY', 'spinoff': 'S P IH N AO F', 'loader': 'L OW D ER', 'boulder': 'B OW L D ER', 'steam': 'S T IY M', 'unity': 'Y UW N AH T IY', 'gamer': 'G EY M ER', 'piracy': 'P AY R AH S IY', 'pixel': 'P IH K S AH L', 'nintendo': 'N IH N T EH N D OW', 'chunsoft\'s': 'CH AH N S AO F T S', 'email': 'IY M EY L', 'google': 'G UW G AH L', "google's": 'G UW G AH L Z', 'online': 'AO N L AY N', 'sofa': 'S OW F AH', 'caverns': 'K AE V ER N Z', 'lava': 'L AA V AH', 'potions': 'P OW SH AH N Z', 'guinness': 'G IH N AH S', 'kotaku': 'K OW T AA K UW', 'hindenburg': 'HH IH N D AH N B ER G', 'kuh': 'K AH', 'oof': 'UW F', 'scripting': 'S K R IH P T IH NG', 'roblox': 'R OW B L AA K S', 'bazooki': 'B AH Z UW K IY', 'baszucki': 'B AH Z UW K IY', 'cassel': 'K AE S AH L', 'schwendler': 'SH W EH N D L ER', 'macneal': 'M AH K N IY L', 'dyna': 'D AY N AH', 'menlo': 'M EH N L OW', 'robux': 'R OW B AH K S', 'dynablocks': 'D AY N AH B L AA K S', 'goblocks': 'G OW B L AA K S', 'collab': 'K AH L AE B', 'crewmate': 'K R UW M EY T', 'crewmates': 'K R UW M EY T S', 'eris': 'EH R IH S', 'fortnite': 'F AO R T N AY T', "fortnite's": 'F AO R T N AY T S', 'fungle': 'F AH NG G AH L', 'ilhan': 'IH L HH AA N', "innersloth's": 'IH N ER S L AO TH S', 'kaif': 'K AY F', 'milonakis': 'M IH L AH N AA K IH S', 'outersloth': 'AW T ER S L AO TH', 'poppin': 'P AA P IH N', "programmer's": 'P R OW G R AE M ER Z', 'ragdoll': 'R AE G D AA L', 'shapeshifter': 'SH EY P SH IH F T ER', 'stardew': 'S T AA R D UW', "steam's": 'S T IY M Z', 'titmouse': 'T IH T M AW S', 'valorant': 'V AE L ER AH N T', "willard's": 'W IH L ER D Z', 'youtuber': 'Y UW T UW B ER', 'innersloth': 'IH N ER S L AO TH', 'willard': 'W IH L ER D', 'bromander': 'B R OW M AE N D ER', "bromander's": 'B R OW M AE N D ER Z', 'oo': 'UW', 'streamer': 'S T R IY M ER', 'sloth': 'S L AO TH', 'amoday': 'AE M AH D EY', 'anthropic': 'AE N TH R AA P IH K', 'bankman': 'B AE NG K M AH N', 'broadcom': 'B R AO D K AA M', 'chatbot': 'CH AE T B AA T', 'counterexample': 'K AW N T ER IH G Z AE M P AH L',
          'elon': 'IY L AA N', 'hegseth': 'HH EH G S EH TH', 'jacobian': 'JH AH K OW B IY AH N', 'maduro': 'M AH D UH R OW', 'moonshot': 'M UW N SH AA T', 'mythos': 'M IH TH OW S', 'nvidia': 'EH N V IH D IY AH',
          'palantir': 'P AE L AH N T IH R', 'pocalypse': 'P AA K AH L IH P S', 'qatar': 'K AH T AA R', 'tallinn': 'T AE L IH N', 'windsurf': 'W IH N D S ER F', 'claude': 'K L AO D', 'pentagahn': 'P EH N T AH G AA N',
          'kohwork': 'K OW W ER K', 'mythoss': 'M IH TH OW S', 'eelahn': 'IY L AA N', 'katar': 'K AH T AA R', 'secretairy': 'S EH K R AH T EH R IY', 'yahn': 'Y AA N', 'freed': 'F R IY D'}
def pron(d, w):
    """make sure the decoder knows `w`; returns False if no pronunciation could be made"""
    if d.lookup_word(w) is not None: return True
    base, pos = (w[:-2], True) if w.endswith("'s") else (w, False)
    ph = MANUAL.get(base) or d.lookup_word(base) or g2p(base)
    if not ph: return False
    if pos: last = ph.split()[-1]; ph += ' IH Z' if last in ('S', 'Z', 'SH', 'ZH', 'CH', 'JH') else (' S' if last in ('P', 'T', 'K', 'F', 'TH') else ' Z')
    d.add_word(w, ph, True); return True
_k = None
def g2p(word):
    global _k
    try:
        if _k is None:
            from kokoro_onnx import Kokoro
            _k = Kokoro(f'{ROOT}/tts/kokoro-v1.0.onnx', f'{ROOT}/tts/voices-v1.0.bin')
    except Exception: return ''
    s = _k.tokenizer.phonemize(word, 'en-us'); ph = []; i = 0
    while i < len(s):
        for a, b in IPA:
            if s.startswith(a, i):
                if b: ph.append(b)
                i += len(a); break
        else: i += 1
    return ' '.join(ph)

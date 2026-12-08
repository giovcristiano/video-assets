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
MANUAL = {'kotaku': 'K OW T AA K UW', 'hindenburg': 'HH IH N D AH N B ER G', 'kuh': 'K AH', 'oof': 'UW F', 'scripting': 'S K R IH P T IH NG', 'roblox': 'R OW B L AA K S', 'bazooki': 'B AH Z UW K IY', 'baszucki': 'B AH Z UW K IY', 'cassel': 'K AE S AH L', 'schwendler': 'SH W EH N D L ER', 'macneal': 'M AH K N IY L', 'dyna': 'D AY N AH', 'menlo': 'M EH N L OW', 'robux': 'R OW B AH K S', 'dynablocks': 'D AY N AH B L AA K S', 'goblocks': 'G OW B L AA K S', 'collab': 'K AH L AE B', 'crewmate': 'K R UW M EY T', 'crewmates': 'K R UW M EY T S', 'eris': 'EH R IH S', 'fortnite': 'F AO R T N AY T', "fortnite's": 'F AO R T N AY T S', 'fungle': 'F AH NG G AH L', 'ilhan': 'IH L HH AA N', "innersloth's": 'IH N ER S L AO TH S', 'kaif': 'K AY F', 'milonakis': 'M IH L AH N AA K IH S', 'outersloth': 'AW T ER S L AO TH', 'poppin': 'P AA P IH N', "programmer's": 'P R OW G R AE M ER Z', 'ragdoll': 'R AE G D AA L', 'shapeshifter': 'SH EY P SH IH F T ER', 'stardew': 'S T AA R D UW', "steam's": 'S T IY M Z', 'titmouse': 'T IH T M AW S', 'valorant': 'V AE L ER AH N T', "willard's": 'W IH L ER D Z', 'youtuber': 'Y UW T UW B ER', 'innersloth': 'IH N ER S L AO TH', 'willard': 'W IH L ER D', 'bromander': 'B R OW M AE N D ER', "bromander's": 'B R OW M AE N D ER Z', 'oo': 'UW', 'streamer': 'S T R IY M ER', 'sloth': 'S L AO TH', 'amoday': 'AE M AH D EY', 'anthropic': 'AE N TH R AA P IH K', 'bankman': 'B AE NG K M AH N', 'broadcom': 'B R AO D K AA M', 'chatbot': 'CH AE T B AA T', 'counterexample': 'K AW N T ER IH G Z AE M P AH L',
          'elon': 'IY L AA N', 'hegseth': 'HH EH G S EH TH', 'jacobian': 'JH AH K OW B IY AH N', 'maduro': 'M AH D UH R OW', 'moonshot': 'M UW N SH AA T', 'mythos': 'M IH TH OW S', 'nvidia': 'EH N V IH D IY AH',
          'palantir': 'P AE L AH N T IH R', 'pocalypse': 'P AA K AH L IH P S', 'qatar': 'K AH T AA R', 'tallinn': 'T AE L IH N', 'windsurf': 'W IH N D S ER F', 'claude': 'K L AO D', 'pentagahn': 'P EH N T AH G AA N',
          'kohwork': 'K OW W ER K', 'mythoss': 'M IH TH OW S', 'eelahn': 'IY L AA N', 'katar': 'K AH T AA R', 'secretairy': 'S EH K R AH T EH R IY', 'yahn': 'Y AA N', 'freed': 'F R IY D'}
MANUAL.update({'adverts': 'AE D V ER T S', 'atomico': 'AH T AA M IH K OW', 'chillingo': 'CH IH L IH NG G OW', 'criticised': 'K R IH T IH S AY Z D', 'dikert': 'D IH K ER T', 'eesalo': 'IY S AA L OW', 'hed': 'HH EH D', 'iisalo': 'IY S AA L OW', 'jaakko': 'Y AA K OW', 'jarno': 'Y AA R N OW', 'kahti': 'K AA T IY', 'levoranta': 'L EH V OW R AA N T AH', 'lood': 'L UW D', 'niklas': 'N IH K L AH S', 'piggies': 'P IH G IY Z', 'playtika': 'P L EY T IH K AH', 'relude': 'R EH L UW D', 'rovio': 'R OW V IY OW', 'tampere': 'T AE M P ER EY', 'tampereh': 'T AE M P ER EY', 'toons': 'T UW N Z', 'tropicgames': 'T R AA P IH K G EY M Z', 'vackevinen': 'V AE K AH V IH N AH N', 'vakevainen': 'V AE K AH V IH N AH N', 'webby': 'W EH B IY', 'yahko': 'Y AA K OW', 'yarno': 'Y AA R N OW', 'reh': 'R EH'})
MANUAL.update({'insanely': 'IH N S EY N L IY', 'tetris': 'T EH T R IH S', 'unoriginal': 'AH N ER IH JH AH N AH L', 'flappy': 'F L AE P IY', 'vahn': 'V AA N', 'fook': 'F UH K', 'pyoo': 'P Y UW', 'keck': 'K EH K', 'distimo': 'D IH S T IY M OW', 'shuriken': 'SH UH R IH K AH N', 'spinki': 'S P IH NG K IY', 'solana': 'S OW L AA N AH', 'blockchain': 'B L AA K CH EY N', 'ebay': 'IY B EY', 'iphone': 'AY F OW N', 'youtuber': 'Y UW T UW B ER', 'copters': 'K AA P T ER Z', 'malware': 'M AE L W EH R', 'pixelated': 'P IH K S AH L EY T IH D', 'metacritic': 'M EH T AH K R IH T IH K', 'multiplayer': 'M AH L T IY P L EY ER', 'copycats': 'K AA P IY K AE T S', 'boop': 'B UW P', 'ess': 'EH S', 'tees': 'T IY Z', 'hanoi': 'HH AE N OY', 'gametech': 'G EY M T EH K', 'pewdiepie': 'P Y UW D IY P AY', 'nguyen': 'W IH N', 'phuc': 'F UH K', 'piou': 'P Y UW', 'kek': 'K EH K', 'gears': 'G IH R Z', 'ign': 'AY JH IY EH N', 'cnet': 'S IY N EH T', 'tek': 'T EH K', 'nfts': 'EH N EH F T IY Z', 'sethbling': 'S EH TH B L IH NG', 'bling': 'B L IH NG', 'cnbc': 'S IY EH N B IY S IY', 'tropicgames': 'T R AA P IH K G EY M Z', 'ios': 'AY OW EH S', 'bros': 'B R AH DH ER Z', 'unauthorised': 'AH N AO TH ER AY Z D', 'jetty': 'JH EH T IY', 'unlisted': 'AH N L IH S T IH D', 'onchain': 'AA N CH EY N', 'crypto': 'K R IH P T OW', 'touted': 'T AW T IH D', 'mini': 'M IH N IY', 'lollipops': 'L AA L IY P AA P S', 'kotaku': 'K OW T AA K UW', 'splashy': 'S P L AE SH IY', 'talking': 'T AO K IH NG', 'vs': 'V ER S AH S', 'fi': 'F AY', 'tv': 'T IY V IY', 'app': 'AE P', 'apps': 'AE P S', 'huffington': 'HH AH F IH NG T AH N', 'newsweek': 'N UW Z W IY K', 'android': 'AE N D R OY D', 'telegram': 'T EH L AH G R AE M', 'google': 'G UW G AH L'})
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
    if _k is None:
        from kokoro_onnx import Kokoro
        _k = Kokoro(f'{ROOT}/tts/kokoro-v1.0.onnx', f'{ROOT}/tts/voices-v1.0.bin')
    s = _k.tokenizer.phonemize(word, 'en-us'); ph = []; i = 0
    while i < len(s):
        for a, b in IPA:
            if s.startswith(a, i):
                if b: ph.append(b)
                i += len(a); break
        else: i += 1
    return ' '.join(ph)

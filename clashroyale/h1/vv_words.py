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
MANUAL = {'pahnanen': 'P AA N AH N EH N', 'ilka': 'IH L K AH', 'soo': 'S UW', 'kodisoya': 'K OW D IY S OY AH', 'mikko': 'M IY K OW', 'neetty': 'N IY T IY', 'koompoo': 'K UW M P UW', 'espo': 'EH S P OW', 'gunshine': 'G AH N SH AY N', 'supercell': 'S UW P ER S EH L', "supercell's": 'S UW P ER S EH L Z', 'hahland': 'HH AA L AH N D', 'zeebo': 'Z IY B OW', 'softbank': 'S AO F T B AE NG K', 'gung': 'G AH NG', 'esports': 'IY S P AO R T S', 'esport': 'IY S P AO R T', 'everdale': 'EH V ER D EY L', 'netflix': 'N EH T F L IH K S', 'youtube': 'Y UW T UW B', 'rama': 'R AA M AH', 'neeson': 'N IY S AH N', 'helsinki': 'HH EH L S IH NG K IY', 'accel': 'AE K S EH L', 'royale': 'R OY AE L', 'elixir': 'IH L IH K S ER', 'iphone': 'AY F OW N', 'ipad': 'AY P AE D', 'app': 'AE P', 'apps': 'AE P S', 'tencent': 'T EH N S EH N T', 'paananen': 'P AA N AH N EH N', 'ilkka': 'IH L K AH', 'sumea': 'S UW M EY AH', 'kodisoja': 'K OW D IY S OY AH', 'niittykumpu': 'N IY T IY K UW M P UW', 'espoo': 'EH S P OW', 'haaland': 'HH AA L AH N D', 'gamezebo': 'G EY M Z IY B OW', 'gungho': 'G AH NG HH OW', 'tropicgames': 'T R AA P IH K G EY M Z', 'orcs': 'AO R K S', 'busters': 'B AH S T ER Z', 'titans': 'T AY T AH N Z', 'barbarian': 'B AA R B EH R IY AH N', 'striker': 'S T R AY K ER', 'footballer': 'F UH T B AO L ER', 'smartphone': 'S M AA R T F OW N', 'grossing': 'G R OW S IH NG', 'advert': 'AE D V ER T', 'glitches': 'G L IH CH IH Z', 'retrospective': 'R EH T R AH S P EH K T IH V', 'programmer': 'P R OW G R AE M ER', 'facebook': 'F EY S B UH K', 'android': 'AE N D R OY D', 'kotaku': 'K OW T AA K UW', 'hindenburg': 'HH IH N D AH N B ER G', 'kuh': 'K AH', 'oof': 'UW F', 'scripting': 'S K R IH P T IH NG', 'roblox': 'R OW B L AA K S', 'bazooki': 'B AH Z UW K IY', 'baszucki': 'B AH Z UW K IY', 'cassel': 'K AE S AH L', 'schwendler': 'SH W EH N D L ER', 'macneal': 'M AH K N IY L', 'dyna': 'D AY N AH', 'menlo': 'M EH N L OW', 'robux': 'R OW B AH K S', 'dynablocks': 'D AY N AH B L AA K S', 'goblocks': 'G OW B L AA K S', 'collab': 'K AH L AE B', 'crewmate': 'K R UW M EY T', 'crewmates': 'K R UW M EY T S', 'eris': 'EH R IH S', 'fortnite': 'F AO R T N AY T', "fortnite's": 'F AO R T N AY T S', 'fungle': 'F AH NG G AH L', 'ilhan': 'IH L HH AA N', "innersloth's": 'IH N ER S L AO TH S', 'kaif': 'K AY F', 'milonakis': 'M IH L AH N AA K IH S', 'outersloth': 'AW T ER S L AO TH', 'poppin': 'P AA P IH N', "programmer's": 'P R OW G R AE M ER Z', 'ragdoll': 'R AE G D AA L', 'shapeshifter': 'SH EY P SH IH F T ER', 'stardew': 'S T AA R D UW', "steam's": 'S T IY M Z', 'titmouse': 'T IH T M AW S', 'valorant': 'V AE L ER AH N T', "willard's": 'W IH L ER D Z', 'youtuber': 'Y UW T UW B ER', 'innersloth': 'IH N ER S L AO TH', 'willard': 'W IH L ER D', 'bromander': 'B R OW M AE N D ER', "bromander's": 'B R OW M AE N D ER Z', 'oo': 'UW', 'streamer': 'S T R IY M ER', 'sloth': 'S L AO TH', 'amoday': 'AE M AH D EY', 'anthropic': 'AE N TH R AA P IH K', 'bankman': 'B AE NG K M AH N', 'broadcom': 'B R AO D K AA M', 'chatbot': 'CH AE T B AA T', 'counterexample': 'K AW N T ER IH G Z AE M P AH L',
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
    if _k is None:
        try:
            from kokoro_onnx import Kokoro
            _k = Kokoro(f'{ROOT}/tts/kokoro-v1.0.onnx', f'{ROOT}/tts/voices-v1.0.bin')
        except Exception: _k = False
    if _k is False:                              # no phonemizer on this machine: a rough letter-by-letter guess is enough for forced alignment
        L2P = {'a': 'AE', 'b': 'B', 'c': 'K', 'd': 'D', 'e': 'EH', 'f': 'F', 'g': 'G', 'h': 'HH', 'i': 'IH', 'j': 'JH', 'k': 'K', 'l': 'L', 'm': 'M', 'n': 'N', 'o': 'OW', 'p': 'P', 'q': 'K', 'r': 'R', 's': 'S', 't': 'T', 'u': 'AH', 'v': 'V', 'w': 'W', 'x': 'K S', 'y': 'IY', 'z': 'Z'}
        return ' '.join(L2P[ch] for ch in word.lower() if ch in L2P)
    s = _k.tokenizer.phonemize(word, 'en-us'); ph = []; i = 0
    while i < len(s):
        for a, b in IPA:
            if s.startswith(a, i):
                if b: ph.append(b)
                i += len(a); break
        else: i += 1
    return ' '.join(ph)

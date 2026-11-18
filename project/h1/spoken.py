"""script30.json (reading form) -> spoken form for TTS, for the first-half lines. Writes h1/spoken.json and appends to tts/vo.json."""
import json, re, os
from num2words import num2words as n2w
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
S = json.load(open(f'{ROOT}/script30/script30.json'))
def money(m):
    v, unit = m.group(1).replace(',', ''), m.group(2)
    w = (n2w(int(v)) if '.' not in v else n2w(int(v.split('.')[0])) + ' point ' + ' '.join(n2w(int(c)) for c in v.split('.')[1]))
    return w + (' ' + unit if unit else '') + ' dollars'
def spoken(t):
    for a, b in [('Amodei', 'Ah-mo-day'), ('U.S.', 'U-S'), ('PhD', 'P-H-D'), ('Jaan Tallinn', 'Yahn Tallinn'), ('FTX', 'F-T-X'), ("'brain'", 'brain'), ('IPO', 'I-P-O'), ('ticker ANT', 'ticker A-N-T'), ('Mythos', 'Mythoss'), ('SaaSpocalypse', 'sass-pocalypse'), ("'Cancel ChatGPT'", 'Cancel ChatGPT'), ('Nicolás', 'Nicolas')]:
        t = t.replace(a, b)
    t = re.sub(r'(\d{1,2}):(\d\d)\s*pm', lambda m: n2w(int(m.group(1))) + (' oh ' if m.group(2)[0] == '0' else ' ') + n2w(int(m.group(2))) + ' P M', t)
    t = re.sub(r'(\d{1,2}):(\d\d)', lambda m: n2w(int(m.group(1))) + ' ' + n2w(int(m.group(2))), t)
    t = re.sub(r'\$(\d[\d,.]*\d|\d)(?:\s+(million|billion|trillion))?', money, t)
    t = re.sub(r'\b(\d{1,3}(?:,\d{3})+)\b', lambda m: n2w(int(m.group(1).replace(',', ''))), t)
    t = re.sub(r'\b(19|20)(\d\d)\b', lambda m: n2w(int(m.group(0)), to='year'), t)
    t = re.sub(r'\b(\d+)(st|nd|rd|th)\b', lambda m: n2w(int(m.group(1)), to='ordinal'), t)
    t = re.sub(r'\b(\d+)\.(\d+)\b', lambda m: n2w(int(m.group(1))) + ' point ' + ' '.join(n2w(int(c)) for c in m.group(2)), t)
    t = re.sub(r'\b(\d+)%', lambda m: n2w(int(m.group(1))) + ' percent', t)
    t = re.sub(r'(?<![A-Za-z-])(\d+)\b', lambda m: n2w(int(m.group(1))), t)
    for a, b in [('million dollars funding', 'million dollar funding'), ('billion dollars round', 'billion dollar round'), ('billion dollars bill', 'billion dollar bill'), ('one thousand, nine hundred', 'nineteen hundred')]: t = t.replace(a, b)
    t = re.sub(r'(^|[.?!]\s+)([a-z])', lambda m: m.group(1) + m.group(2).upper(), t)
    return t
out = {x['id']: spoken(x['text']) for x in S if re.match(r'p[1-9]_', x['id'])}
json.dump(out, open(f'{ROOT}/h1/spoken.json', 'w'), indent=1, ensure_ascii=False)
if __name__ == '__main__':
    for k, v in out.items():
        if re.search(r'\d', v) or v != next(x['text'] for x in S if x['id'] == k): print(k, '|', v)
    print(len(out), 'lines')

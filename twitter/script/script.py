"""The Twitter to X film: script lines (display text, what ElevenLabs was given, sources in facts.md), written to the files the kit reads.
python3 script/script.py  ->  tts/vo.json, tts/ev/el_text.json, tts/ev/vincent/chunks.json, tts/ev/vincent/edits.json, script/script.md
(script.py is written by script/gen.py: edit the lines there.)  Spoken forms: xAI -> X A I; SEC -> S E C; one quoted word is not spoken (p7_08)."""
import json, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PARTS = [  # (chapter, title, the question typed into the post box)
 (1, 'The Stake', 'How do you buy [[9%]] of Twitter without anyone noticing?'),
 (2, 'The Offer', 'What is a [[town square]] worth?'),
 (3, 'On Hold', 'Can you [[walk away]] from a signed deal?'),
 (4, 'The Lawsuit', 'What happens when the company [[sues the buyer]]?'),
 (5, 'The Keys', 'What do you do on [[day one]]?'),
 (6, 'The Cuts', 'How many people does Twitter [[need]]?'),
 (7, 'The X', 'Why delete a [[famous name]]?'),
 (8, 'The Merger', 'Who owns X [[now]]?'),
 (9, 'The Bill', 'What did it all [[cost]]?'),
]
L = [
 (0, 'co01', 'The 26th of October, 2022.', 'The twenty-sixth of October, twenty twenty-two.', 'T2'),
 (0, 'co02', "A man walked into Twitter's headquarters in San Francisco, carrying a sink.", None, 'T2 T5'),
 (0, 'co03', 'He posted a video of it. "Entering Twitter HQ. Let that sink in."', None, 'T2'),
 (0, 'co04', 'One day later, he owned the company. The price was $44 billion.', 'One day later, he owned the company. The price was forty-four billion dollars.', 'T1 T2'),
 (0, 'co05', 'It was a price he had offered himself. And then spent a summer in court trying not to pay.', None, 'T2 T3'),
 (0, 'co06', 'Within a year, the name Twitter was gone.', None, 'T10'),
 (0, 'co07', 'This is the story of how Twitter became X.', None, ''),
 (1, 'p1_01', 'On the 4th of April, 2022, Elon Musk revealed something he had been building quietly.', 'On the fourth of April, twenty twenty-two, Elon Musk revealed something he had been building quietly.', 'T2'),
 (1, 'p1_02', 'He owned about 9% of Twitter. That made him its largest shareholder.', 'He owned about nine percent of Twitter. That made him its largest shareholder.', 'T1 T2'),
 (1, 'p1_03', 'The same day, Twitter agreed to give him a seat on its board.', None, 'T2'),
 (1, 'p1_04', 'Its chief executive, Parag Agrawal, welcomed him with a careful sentence.', None, 'T2'),
 (1, 'p1_05', 'He called Musk "both a passionate believer and intense critic of the service".', None, 'T2'),
 (1, 'p1_06', 'Five days later, Musk turned the seat down.', None, 'T2'),
 (1, 'p1_07', 'A board member has duties to the company. A buyer does not.', None, ''),
 (2, 'p2_01', "On the 13th of April, he wrote to the chair of Twitter's board, Bret Taylor.", "On the thirteenth of April, he wrote to the chair of Twitter's board, Bret Taylor.", 'T2'),
 (2, 'p2_02', 'He offered $54.20 for every share.', 'He offered fifty-four dollars and twenty cents for every share.', 'T2'),
 (2, 'p2_03', 'And he added one line. "This is my best and final offer."', None, 'T2'),
 (2, 'p2_03b', 'He wrote that Twitter had "extraordinary potential". "I will unlock it."', None, 'T9'),
 (2, 'p2_04', 'Twelve days later, Twitter said yes.', None, 'T1'),
 (2, 'p2_05', 'The total came to about $44 billion, in cash.', 'The total came to about forty-four billion dollars, in cash.', 'T1'),
 (2, 'p2_06', 'That was 38% more than the shares had been worth before anyone knew he was buying.', 'That was thirty-eight percent more than the shares had been worth before anyone knew he was buying.', 'T1'),
 (2, 'p2_07', 'To pay for it, he lined up $25.5 billion of debt and margin loans, and about $21 billion of equity.', 'To pay for it, he lined up twenty-five and a half billion dollars of debt and margin loans, and about twenty-one billion dollars of equity.', 'T1'),
 (2, 'p2_08', 'In the announcement, he explained why he wanted it.', None, 'T1'),
 (2, 'p2_09', '"Free speech is the bedrock of a functioning democracy."', None, 'T1'),
 (2, 'p2_10', 'He called Twitter "the digital town square".', None, 'T1'),
 (2, 'p2_11', 'The contract was signed. All that was left was to pay.', None, 'T1'),
 (3, 'p3_01', 'Eighteen days after signing, Musk posted again.', None, 'T2'),
 (3, 'p3_02', 'The deal, he wrote, was "temporarily on hold".', None, 'T2'),
 (3, 'p3_03', 'He wanted more detail on how many accounts were spam, or fake.', None, 'T2'),
 (3, 'p3_04', 'He added that he was "still committed to acquisition".', None, 'T2'),
 (3, 'p3_05', 'Three days later, Agrawal published a long explanation of how Twitter counted spam.', None, 'T2'),
 (3, 'p3_06', 'Musk replied with a single emoji. It was not a compliment.', None, 'T2'),
 (3, 'p3_06b', 'Twitter would later tell a court what it thought had really changed. The market had fallen.', None, 'T3'),
 (3, 'p3_06c', "And Musk's stake in Tesla, its complaint said, had lost more than $100 billion in value since its peak.", "And Musk's stake in Tesla, its complaint said, had lost more than one hundred billion dollars in value since its peak.", 'T3'),
 (3, 'p3_07', 'On the 8th of July, his lawyers sent Twitter a letter.', 'On the eighth of July, his lawyers sent Twitter a letter.', 'T2 T3'),
 (3, 'p3_08', 'It accused the company of "false and misleading representations".', None, 'T2'),
 (3, 'p3_09', 'And it said he was ending the agreement.', None, 'T2 T3'),
 (4, 'p4_01', 'Four days later, Twitter sued him.', None, 'T3 T4'),
 (4, 'p4_02', "It filed in Delaware's Court of Chancery, where disputes over contracts like this one are decided.", "It filed in Delaware's Court of Chancery, where disputes over contracts like this one are decided.", 'T3'),
 (4, 'p4_03', 'The complaint opened bluntly. "Musk refuses to honor his obligations to Twitter and its stockholders."', None, 'T3'),
 (4, 'p4_04', 'It called his exit strategy "a model of hypocrisy".', None, 'T3'),
 (4, 'p4_05', 'And "a model of bad faith".', None, 'T3'),
 (4, 'p4_06', 'What Twitter asked the court for was simple. An order making him buy the company.', None, 'T3'),
 (4, 'p4_07', 'Musk sued back, saying Twitter had misled him about fake accounts.', None, 'T2'),
 (4, 'p4_08', "In September, Twitter's shareholders voted to accept his money.", "In September, Twitter's shareholders voted to accept his money.", 'T2'),
 (4, 'p4_09', 'The trial was set for the 17th of October.', 'The trial was set for the seventeenth of October.', 'T9'),
 (4, 'p4_10', 'It never happened. Two weeks before it, Musk said he would buy Twitter after all, at the original price.', None, 'T2 T5'),
 (4, 'p4_11', 'The judge gave him until the 28th of October to close.', 'The judge gave him until the twenty-eighth of October to close.', 'T2 T5'),
 (5, 'p5_01', 'He closed with a day to spare.', None, 'T2'),
 (5, 'p5_02', 'On the 27th of October, 2022, Twitter belonged to Elon Musk.', 'On the twenty-seventh of October, twenty twenty-two, Twitter belonged to Elon Musk.', 'T2 T5'),
 (5, 'p5_03', 'The chief executive, the chief financial officer, the general counsel and the head of legal and policy were fired that day.', None, 'T6'),
 (5, 'p5_04', 'His first post as owner was four words long.', None, 'T5'),
 (5, 'p5_05', '"The bird is freed."', None, 'T5'),
 (5, 'p5_06', 'He changed his profile to read "Chief Twit".', None, 'T2 T5'),
 (5, 'p5_07', 'And he told advertisers that Twitter could not become what he called a "free-for-all hellscape".', None, 'T5'),
 (5, 'p5_08', 'The next day, General Motors paused its advertising on Twitter.', None, 'T7'),
 (6, 'p6_01', 'Twitter had roughly 7,500 employees.', 'Twitter had roughly seven thousand five hundred employees.', 'T8'),
 (6, 'p6_02', 'A week after the deal closed, about 3,700 of them were cut.', 'A week after the deal closed, about three thousand seven hundred of them were cut.', 'T7'),
 (6, 'p6_03', 'Musk gave his reason in a post.', None, 'T8'),
 (6, 'p6_04', '"Unfortunately there is no choice when the company is losing over $4 million a day."', 'Unfortunately there is no choice when the company is losing over four million dollars a day.', 'T8'),
 (6, 'p6_05', 'Then came the blue check mark. It had been a sign that an account was who it claimed to be.', None, 'T7'),
 (6, 'p6_04b', 'When the author Stephen King objected to paying for his check mark, Musk answered him in public. "How about $8?"', 'When the author Stephen King objected to paying for his check mark, Musk answered him in public. How about eight dollars?', 'T7'),
 (6, 'p6_06', 'On the 9th of November, it went on sale, for $8 a month.', 'On the ninth of November, it went on sale, for eight dollars a month.', 'T7'),
 (6, 'p6_07', 'It was quickly bought by impersonators.', None, 'T7'),
 (6, 'p6_08', 'The next day, Bloomberg reported, Musk told his staff that bankruptcy was possible.', None, 'T7'),
 (6, 'p6_07b', "Advertisers kept pausing. Bloomberg listed General Motors, Macy's and Chipotle among them.", "Advertisers kept pausing. Bloomberg listed General Motors, Macy's and Chipotle among them.", 'T7'),
 (6, 'p6_09', 'Days later, the remaining employees got a form. Stay, for "long hours at high intensity". Or leave, with three months of pay.', None, 'T7 T9'),
 (6, 'p6_10', 'Hundreds left.', None, 'T7'),
 (6, 'p6_11', 'Musk made a joke of it. "How do you make a small fortune in social media? Start out with a large one."', None, 'T7'),
 (7, 'p7_01', 'In July 2023, the bird went too.', 'In July twenty twenty-three, the bird went too.', 'T10'),
 (7, 'p7_02', 'Musk announced that Twitter would now be called X.', None, 'T10'),
 (7, 'p7_03', 'The idea, in his own phrase, was an "everything app".', None, 'T10'),
 (7, 'p7_04', 'His new chief executive, Linda Yaccarino, described X as "the future state of unlimited interactivity".', None, 'T10'),
 (7, 'p7_05', 'The advertisers were less sure.', None, 'T11'),
 (7, 'p7_06', 'In November 2023, companies including Disney and Apple suspended their campaigns, over posts Musk himself had promoted.', 'In November twenty twenty-three, companies including Disney and Apple suspended their campaigns, over posts Musk himself had promoted.', 'T11'),
 (7, 'p7_07', 'On stage in New York, he was asked about it. He said they were trying to blackmail him.', None, 'T11'),
 (7, 'p7_08', 'Then he told them where to go, in two words. The second was "yourself".', None, 'T11'),
 (7, 'p7_09', 'And he added. "Don\'t advertise."', "And he added. Don't advertise.", 'T11'),
 (7, 'p7_10', 'In the same interview, he called one of his own posts among the most foolish things he had done on the platform, and apologised for it.', None, 'T11'),
 (8, 'p8_01', 'On the 28th of March, 2025, Musk announced one more deal. This time, he was on both sides of it.', 'On the twenty-eighth of March, twenty twenty-five, Musk announced one more deal. This time, he was on both sides of it.', 'T12'),
 (8, 'p8_02', 'His artificial intelligence company, xAI, had acquired X.', 'His artificial intelligence company, X A I, had acquired X.', 'T12'),
 (8, 'p8_03', 'No cash changed hands. It was paid for in shares.', None, 'T12'),
 (8, 'p8_04', 'By his own figures, the deal valued X at $33 billion.', 'By his own figures, the deal valued X at thirty-three billion dollars.', 'T12'),
 (8, 'p8_05', 'He had paid $44 billion for it.', 'He had paid forty-four billion dollars for it.', 'T1 T12'),
 (8, 'p8_06', 'Three months later, Linda Yaccarino stepped down.', None, 'T13'),
 (8, 'p8_06b', 'In her farewell post, she called the job "the opportunity of a lifetime".', None, 'T13'),
 (8, 'p8_06c', "That year, one forecaster expected X's advertising revenue to reach about half of what it had been in 2021.", "That year, one forecaster expected X's advertising revenue to reach about half of what it had been in twenty twenty-one.", 'T13'),
 (8, 'p8_07', 'And in February 2026, the company moved again. SpaceX acquired xAI, and X came with it.', 'And in February twenty twenty-six, the company moved again. SpaceX acquired X A I, and X came with it.', 'T14'),
 (8, 'p8_08', 'The combined company was reported to be worth $1.25 trillion.', 'The combined company was reported to be worth one and a quarter trillion dollars.', 'T14'),
 (8, 'p8_09', 'The town square was now a division of a rocket company.', None, 'T14'),
 (9, 'p9_01', 'One piece of the story was still open. The very first one.', None, 'T15'),
 (9, 'p9_02', 'In January 2025, the SEC sued Musk over how he had built his stake.', 'In January twenty twenty-five, the S E C sued Musk over how he had built his stake.', 'T15'),
 (9, 'p9_03', 'It said he had told the market too late that he was buying.', None, 'T15'),
 (9, 'p9_03b', 'It said he bought about $500 million of shares after the deadline had passed.', 'It said he bought about five hundred million dollars of shares after the deadline had passed.', 'T15'),
 (9, 'p9_04', 'And that the delay had saved him about $150 million.', 'And that the delay had saved him about one hundred and fifty million dollars.', 'T15'),
 (9, 'p9_05', 'In May 2026, the case was settled. A trust of his would pay a penalty of $1.5 million.', 'In May twenty twenty-six, the case was settled. A trust of his would pay a penalty of one and a half million dollars.', 'T15'),
 (9, 'p9_06', 'The SEC had dropped its demand for the $150 million.', 'The S E C had dropped its demand for the one hundred and fifty million dollars.', 'T15'),
 (9, 'p9_07', 'In July, a federal judge approved it. She wrote that she had "serious misgivings".', None, 'T15'),
 (9, 'p9_08', 'And that she saw "red flags".', None, 'T15'),
 (9, 'p9_09', 'But she signed.', None, 'T15'),
 (10, 'r1', 'A stake built quietly.', None, 'T2'),
 (10, 'r2', 'An offer he called his best and final.', None, 'T2'),
 (10, 'r3', 'A summer in court, trying to take it back.', None, 'T3'),
 (10, 'r4', 'About half the staff, cut in a single week.', None, 'T7 T8'),
 (10, 'r5', 'A famous name, deleted.', None, 'T10'),
 (10, 'r6', 'And a company sold twice more, each time to another of his own.', None, 'T12 T14'),
 (10, 'r7', 'He paid $44 billion for a bird. Then he let it go.', 'He paid forty-four billion dollars for a bird. Then he let it go.', ''),
 (10, 'out01', 'This has been Tycoon Media.', None, ''),
 (10, 'out02', 'If you want more stories like this, subscribe, and tell me in the comments which company I should break down next.', None, ''),
]
EDITS = {}
# chunks: k01 = the cold open; then one ElevenLabs chunk per chapter, split at a line boundary over 1,750 characters
CHUNKS = [('k01', [l[1] for l in L if l[0] == 0])]
_n = 2
for ch in sorted({l[0] for l in L if l[0] > 0}):
    cur, size = [], 0
    for c, i, d, e, s_ in [l for l in L if l[0] == ch]:
        t = len(e or d) + 1
        if cur and size + t > 1820: CHUNKS.append((f'k{_n:02d}', cur)); _n += 1; cur, size = [], 0
        cur.append(i); size += t
    CHUNKS.append((f'k{_n:02d}', cur)); _n += 1

def spoken(i):
    c, i_, d, e, s = next(l for l in L if l[1] == i); return e or d

if __name__ == '__main__':
    os.makedirs(f'{ROOT}/tts/ev/vincent', exist_ok=True)
    assert len({l[1] for l in L}) == len(L), 'duplicate ids'
    json.dump([[c, i, EDITS.get(i, {}).get('text', d)] for c, i, d, e, s in L], open(f'{ROOT}/tts/vo.json', 'w'), indent=0)
    json.dump(EDITS, open(f'{ROOT}/tts/ev/vincent/edits.json', 'w'), indent=1)
    json.dump({i: (e or d) for c, i, d, e, s in L}, open(f'{ROOT}/tts/ev/el_text.json', 'w'), indent=0)
    json.dump([{'id': k, 'lines': ls} for k, ls in CHUNKS], open(f'{ROOT}/tts/ev/vincent/chunks.json', 'w'), indent=1)
    with open(f'{ROOT}/script/script.md', 'w') as f:
        f.write('# How Twitter Became X: script\n\n')
        for c, i, d, e, s in L:
            f.write(f'- `{i}` {d}' + (f'  _[{s}]_' if s else '') + '\n')
    words = sum(len(d.split()) for c, i, d, e, s in L)
    print(len(L), 'lines,', words, 'words, about', round(words / 135, 1), 'min of speech;', len(CHUNKS), 'chunks:',
          ', '.join(f'{k} {sum(len(spoken(i)) + 1 for i in ls)}' for k, ls in CHUNKS))

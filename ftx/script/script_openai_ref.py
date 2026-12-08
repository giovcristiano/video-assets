"""The OpenAI film: script lines (display text, what ElevenLabs was given, sources in facts.md), written to the files the kit reads.
python3 script/script.py  ->  tts/vo.json, tts/ev/el_text.json, tts/ev/vincent/chunks.json, tts/ev/vincent/edits.json, script/script.md
Spoken respellings: Thiel -> Teel, Amodei -> Amoday, Leike -> Lyka (YAHN LYE-kuh), WilmerHale -> Wilmer Hale; letters spaced out (G P T, L P, A G I, U B S, S one, P B C, M G X)."""
import json, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PARTS = [  # (chapter, title, the question typed into the chat box)
 (1, 'The Non-Profit', 'Why would anyone start an AI lab as a [[non-profit]]?'),
 (2, 'The Split', 'Who gets to [[control]] a lab that wants to build [[AGI]]?'),
 (3, 'Capped', 'Can a company be [[for-profit]] and [[non-profit]] at once?'),
 (4, 'ChatGPT', 'What happens when you give [[everyone]] a chatbot?'),
 (5, 'Five Days', 'What happens when a board [[fires]] its own [[co-founder]]?'),
 (6, 'Shiny Products', 'Who decides when an AI is [[safe enough]] to ship?'),
 (7, 'Stargate', 'How much [[money]] does it take to build [[AGI]]?'),
 (8, 'The Trial', 'Who does a [[non-profit]] really [[belong]] to?'),
 (9, 'Going Public', 'What happens when a non-profit goes [[public]]?'),
]
# (chapter, id, display text, text as sent to ElevenLabs or None if the same, sources)
L = [
 # ---- cold open
 (0, 'co01', 'Friday, the 17th of November, 2023.', 'Friday, the seventeenth of November, twenty twenty-three.', 'S11'),
 (0, 'co02', 'The company behind ChatGPT posted a short announcement on its website.', 'The company behind Chat G P T posted a short announcement on its website.', 'S11 S7'),
 (0, 'co03', 'Its chief executive, Sam Altman, would "depart as CEO and leave the board of directors".', None, 'S11'),
 (0, 'co04', 'The board said he "was not consistently candid in his communications with the board".', None, 'S11'),
 (0, 'co05', 'And: "The board no longer has confidence in his ability to continue leading OpenAI."', None, 'S11'),
 (0, 'co06', 'ChatGPT had been out for less than a year.', 'Chat G P T had been out for less than a year.', 'S7'),
 (0, 'co07', 'Within two months of its launch, it was estimated to have a hundred million users.', None, 'S9'),
 (0, 'co08', 'And the man running the company that made it was out.', None, 'S11'),
 (0, 'co09', 'Within five days, he was back.', None, 'S14'),
 (0, 'co10', 'And most of the board that had fired him was gone.', None, 'S14'),
 (0, 'co11', 'OpenAI started as a non-profit, "unconstrained by a need to generate financial return".', 'OpenAI started as a non-profit, unconstrained by a need to generate financial return.', 'S1'),
 (0, 'co12', 'In November 2026, it was reported to be raising money at a valuation of $1.25 trillion.', 'In November twenty twenty-six, it was reported to be raising money at a valuation of one point two five trillion dollars.', 'S34'),
 (0, 'co13', 'And it has already filed, in confidence, to go public.', None, 'S29'),
 (0, 'co14', 'This is the story of OpenAI.', None, ''),
 (0, 'co15', 'Of a lab founded as a non-profit, that built the fastest-growing app of its time, and of the fight over who gets to control it.', None, 'S1 S9 S26'),
 # ---- 1. The Non-Profit
 (1, 'p1_01', 'December 2015.', 'December twenty fifteen.', 'S1'),
 (1, 'p1_02', 'A new research lab introduced itself.', None, 'S1'),
 (1, 'p1_03', '"OpenAI is a non-profit artificial intelligence research company."', 'OpenAI is a non-profit artificial intelligence research company.', 'S1'),
 (1, 'p1_04', 'Its goal, it said, was "to advance digital intelligence in the way that is most likely to benefit humanity as a whole".', None, 'S1'),
 (1, 'p1_05', 'And to do it "unconstrained by a need to generate financial return".', None, 'S1'),
 (1, 'p1_06', 'Its co-chairs were Sam Altman and Elon Musk.', None, 'S1'),
 (1, 'p1_07', 'Its chief technology officer was Greg Brockman. Its research director was Ilya Sutskever.', None, 'S1'),
 (1, 'p1_08', 'The backers included Reid Hoffman, Jessica Livingston, Peter Thiel, Amazon Web Services and Infosys.', 'The backers included Reid Hoffman, Jessica Livingston, Peter Teel, Amazon Web Services and Infosys.', 'S1'),
 (1, 'p1_09', 'Together, it said, they had committed $1 billion.', 'Together, it said, they had committed one billion dollars.', 'S1'),
 (1, 'p1_10', 'But it expected "to only spend a tiny fraction of this in the next few years".', None, 'S1'),
 (1, 'p1_11', 'Its researchers would be "strongly encouraged to publish their work".', None, 'S1'),
 (1, 'p1_12', 'According to OpenAI, announcing a billion had been Musk\'s idea.', None, 'S2'),
 (1, 'p1_13', 'He had written: "I think we should say that we are starting with a $1B funding commitment…"', 'He had written: I think we should say that we are starting with a one billion dollar funding commitment.', 'S2'),
 (1, 'p1_14', 'By OpenAI\'s own count, the non-profit went on to raise less than $45 million from him, and more than $90 million from other donors.', 'By OpenAI\'s own count, the non-profit went on to raise less than forty-five million dollars from him, and more than ninety million dollars from other donors.', 'S2'),
 (1, 'p1_15', 'Even the word "open" came with a footnote.', None, 'S2'),
 (1, 'p1_16', 'In an email to Musk, Sutskever wrote: "As we get closer to building AI, it will make sense to start being less open."', 'In an email to Musk, Sutskever wrote: As we get closer to building AI, it will make sense to start being less open.', 'S2'),
 (1, 'p1_17', '"The Open in openAI means that everyone should benefit from the fruits of AI after its built, but it\'s totally OK to not share the science..."', 'The Open in OpenAI means that everyone should benefit from the fruits of AI after it\'s built, but it\'s totally OK to not share the science.', 'S2'),
 (1, 'p1_18', 'Musk replied with one word: "Yup".', 'Musk replied with one word: Yup.', 'S2'),
 # ---- 2. The Split
 (2, 'p2_01', 'Within two years, the plan had a problem.', None, 'S2'),
 (2, 'p2_02', '"We realized building AGI will require far more resources than we\'d initially imagined," OpenAI would later write.', 'We realized building A G I will require far more resources than we\'d initially imagined, OpenAI would later write.', 'S2'),
 (2, 'p2_03', 'AGI: artificial general intelligence. The thing OpenAI\'s whole mission is built around.', 'A G I: artificial general intelligence. The thing OpenAI\'s whole mission is built around.', 'S4'),
 (2, 'p2_04', '"In late 2017, we and Elon decided the next step for the mission was to create a for-profit entity."', 'In late twenty seventeen, we and Elon decided the next step for the mission was to create a for-profit entity.', 'S2'),
 (2, 'p2_05', 'The question was who would control it.', None, 'S2'),
 (2, 'p2_06', 'According to OpenAI, "Elon wanted majority equity, initial board control, and to be CEO."', None, 'S2'),
 (2, 'p2_07', 'Then, OpenAI says, he "suggested instead merging OpenAI into Tesla".', None, 'S2'),
 (2, 'p2_08', 'In late February 2018, Musk left.', 'In late February twenty eighteen, Musk left.', 'S2'),
 (2, 'p2_09', 'OpenAI says he left "saying that our probability of success was 0".', 'OpenAI says he left saying that its probability of success was zero.', 'S2'),
 (2, 'p2_10', 'It also says he told the team he was supportive of them finding their own path to raising billions.', None, 'S2'),
 (2, 'p2_11', 'Musk tells it differently.', None, 'S27'),
 (2, 'p2_12', 'He would later accuse its leaders of betraying a shared vision: that OpenAI would stay a non-profit.', None, 'S27'),
 (2, 'p2_13', 'Either way, OpenAI now had to find billions of dollars without him.', None, 'S2 S4'),
 # ---- 3. Capped
 (3, 'p3_01', 'February 2019.', 'February twenty nineteen.', 'S3'),
 (3, 'p3_02', 'OpenAI announced a language model called GPT-2.', 'OpenAI announced a language model called G P T two.', 'S3'),
 (3, 'p3_03', 'It had 1.5 billion parameters, and it had been trained on 8 million web pages.', 'It had one point five billion parameters, and it had been trained on eight million web pages.', 'S3'),
 (3, 'p3_04', 'It could write "coherent paragraphs of text".', None, 'S3'),
 (3, 'p3_05', 'And OpenAI decided not to release it.', None, 'S3'),
 (3, 'p3_06', '"Due to our concerns about malicious applications of the technology, we are not releasing the trained model."', 'Due to our concerns about malicious applications of the technology, we are not releasing the trained model.', 'S3'),
 (3, 'p3_07', 'Researchers got "a much smaller model" to experiment with instead.', None, 'S3'),
 (3, 'p3_08', 'A month later came a much bigger decision.', None, 'S4'),
 (3, 'p3_09', 'OpenAI created a new company, OpenAI LP.', 'OpenAI created a new company, OpenAI L P.', 'S4'),
 (3, 'p3_10', 'It called it "a hybrid of a for-profit and nonprofit". A "capped-profit" company.', 'It called it a hybrid of a for-profit and non-profit. A capped-profit company.', 'S4'),
 (3, 'p3_11', 'Investors could now make money. But "returns for our first round of investors are capped at 100x their investment".', 'Investors could now make money. But returns for its first round of investors were capped at a hundred times their investment.', 'S4'),
 (3, 'p3_12', '"Any excess returns go to OpenAI Nonprofit."', 'Any excess returns would go to the OpenAI non-profit.', 'S4'),
 (3, 'p3_13', 'And, it said, "OpenAI Nonprofit retains control."', 'And, it said, the non-profit would keep control.', 'S4'),
 (3, 'p3_14', 'Why? "We\'ll need to invest billions of dollars in upcoming years into large-scale cloud compute."', 'Why? We\'ll need to invest billions of dollars in upcoming years into large-scale cloud compute.', 'S4'),
 (3, 'p3_15', 'Four months later, it found its first big backer.', None, 'S5'),
 (3, 'p3_16', 'OpenAI announced: "Microsoft is investing $1 billion in OpenAI…"', 'OpenAI announced: Microsoft is investing one billion dollars in OpenAI.', 'S5'),
 (3, 'p3_17', 'And Microsoft would become its "exclusive cloud provider".', None, 'S5'),
 (3, 'p3_18', 'Not everyone stayed.', None, 'S6'),
 (3, 'p3_19', 'In December 2020, Dario and Daniela Amodei and several colleagues left.', 'In December twenty twenty, Dario and Daniela Amoday and several colleagues left.', 'S6'),
 (3, 'p3_20', 'Four weeks later, they launched a rival: Anthropic.', None, 'S6'),
 (3, 'p3_21', 'OpenAI kept building. And two years later, it released something to the public almost as an experiment.', None, 'S7'),
 # ---- 4. ChatGPT
 (4, 'p4_01', 'The 30th of November, 2022.', 'The thirtieth of November, twenty twenty-two.', 'S7'),
 (4, 'p4_02', '"We\'ve trained a model called ChatGPT which interacts in a conversational way."', 'We\'ve trained a model called Chat G P T which interacts in a conversational way.', 'S7'),
 (4, 'p4_03', 'It was a research preview, "to get users\' feedback and learn about its strengths and weaknesses".', None, 'S7'),
 (4, 'p4_04', 'And: "During the research preview, usage of ChatGPT is free."', 'And: during the research preview, usage of Chat G P T is free.', 'S7'),
 (4, 'p4_05', 'Five days later, Altman posted that it had crossed one million users.', None, 'S8'),
 (4, 'p4_06', 'In January, an average of about 13 million unique visitors were using it every day.', 'In January, an average of about thirteen million unique visitors were using it every day.', 'S9'),
 (4, 'p4_07', 'And the bank UBS estimated it had reached 100 million monthly users, "just two months after launch".', 'And the bank U B S estimated it had reached a hundred million monthly users, just two months after launch.', 'S9'),
 (4, 'p4_08', 'UBS called it "the fastest-growing consumer application in history".', 'U B S called it the fastest-growing consumer application in history.', 'S9'),
 (4, 'p4_09', 'Eight weeks after the launch, Microsoft came back.', None, 'S10'),
 (4, 'p4_10', 'It announced "the third phase of our long-term partnership with OpenAI through a multiyear, multibillion dollar investment".', None, 'S10'),
 (4, 'p4_11', 'It did not say how much.', None, 'S10'),
 (4, 'p4_12', 'OpenAI was now running one of the most talked-about products on the planet.', None, 'S9'),
 (4, 'p4_13', 'But on paper, a non-profit board still had the final say.', None, 'S4 S11'),
 (4, 'p4_14', 'And one of its members would later say: "We learned about ChatGPT on Twitter."', 'And one of its members would later say: We learned about Chat G P T on Twitter.', 'S16'),
 # ---- 5. Five Days
 (5, 'p5_01', 'Friday, the 17th of November, 2023.', 'Friday, the seventeenth of November, twenty twenty-three.', 'S11'),
 (5, 'p5_02', 'After the announcement, the board had four members left.', None, 'S11'),
 (5, 'p5_03', 'Its chief scientist, Ilya Sutskever. The chief executive of Quora, Adam D\'Angelo.', None, 'S11'),
 (5, 'p5_04', 'The technology entrepreneur Tasha McCauley. And Helen Toner, of Georgetown\'s Center for Security and Emerging Technology.', None, 'S11'),
 (5, 'p5_05', 'Greg Brockman was out as chairman.', None, 'S11'),
 (5, 'p5_06', 'And the chief technology officer, Mira Murati, became interim CEO, "effective immediately".', None, 'S11'),
 (5, 'p5_07', 'By Monday, OpenAI was on its third chief executive in three days: Emmett Shear, a co-founder of Twitch.', None, 'S13'),
 (5, 'p5_08', 'That same Monday, Microsoft hired Altman. And Greg Brockman.', None, 'S14'),
 (5, 'p5_09', 'Then came a letter.', None, 'S12'),
 (5, 'p5_10', 'More than 500 of OpenAI\'s roughly 700 employees signed it.', 'More than five hundred of OpenAI\'s roughly seven hundred employees signed it.', 'S12'),
 (5, 'p5_11', 'Unless the board resigned, they would quit and join Microsoft.', None, 'S12'),
 (5, 'p5_12', 'And Ilya Sutskever, one of the four board members, posted:', None, 'S12'),
 (5, 'p5_13', '"I deeply regret my participation in the board\'s actions. I never intended to harm OpenAI."', 'I deeply regret my participation in the board\'s actions. I never intended to harm OpenAI.', 'S12'),
 (5, 'p5_14', 'In the end, the letter carried the names of nearly all of the company\'s 770 employees.', 'In the end, the letter carried the names of nearly all of the company\'s seven hundred and seventy employees.', 'S14'),
 (5, 'p5_15', 'Late on Tuesday night, OpenAI announced:', None, 'S14'),
 (5, 'p5_16', '"We have reached an agreement in principle for Sam Altman to return to OpenAI as CEO with a new initial board."', 'We have reached an agreement in principle for Sam Altman to return to OpenAI as CEO with a new initial board.', 'S14'),
 (5, 'p5_17', 'The new board: Bret Taylor as chair, the former US Treasury Secretary Larry Summers, and Adam D\'Angelo, the only one of the four who stayed.', None, 'S14'),
 (5, 'p5_18', 'Microsoft\'s chief executive, Satya Nadella, called it "a first essential step on a path to more stable, well-informed, and effective governance".', None, 'S14'),
 (5, 'p5_19', 'In March 2024, a review by the law firm WilmerHale reported back.', 'In March twenty twenty-four, a review by the law firm Wilmer Hale reported back.', 'S15'),
 (5, 'p5_20', 'It had conducted dozens of interviews, and reviewed more than 30,000 documents.', 'It had conducted dozens of interviews, and reviewed more than thirty thousand documents.', 'S15'),
 (5, 'p5_21', 'It found the old board "acted within its broad discretion" to fire Altman. But that "his conduct did not mandate removal".', None, 'S15'),
 (5, 'p5_22', 'It found "a breakdown in trust". And it said the decision "did not arise out of concerns regarding product safety or security".', None, 'S15'),
 (5, 'p5_23', 'Altman rejoined the board.', None, 'S15'),
 (5, 'p5_24', 'In May, Helen Toner gave her side.', None, 'S16'),
 (5, 'p5_25', 'She said Altman had made it hard for the board to do its job, "by withholding information, misrepresenting things that were happening at the company, in some cases outright lying to the board".', None, 'S16'),
 (5, 'p5_26', 'OpenAI\'s chair, Bret Taylor, said the company was "disappointed that Ms Toner continues to revisit these issues".', 'OpenAI\'s chair, Bret Taylor, said the company was "disappointed that Ms. Toner continues to revisit these issues".', 'S17'),
 # ---- 6. Shiny Products
 (6, 'p6_01', 'May 2024.', 'May twenty twenty-four.', 'S18'),
 (6, 'p6_02', 'In the same week, Ilya Sutskever and Jan Leike both left OpenAI.', 'In the same week, Ilya Sutskever and Yahn Lyka both left OpenAI.', 'S18'),
 (6, 'p6_03', 'Together, they had led its superalignment team.', None, 'S18'),
 (6, 'p6_04', 'Leike wrote: "Building smarter-than-human machines is an inherently dangerous endeavor."', 'Lyka wrote: Building smarter-than-human machines is an inherently dangerous endeavor.', 'S18'),
 (6, 'p6_05', 'And at OpenAI, he said, "safety culture and processes have taken a backseat to shiny products".', None, 'S18'),
 (6, 'p6_06', 'Their team was disbanded. OpenAI said its work was being spread across the company.', None, 'S18'),
 (6, 'p6_07', 'Altman and Brockman answered together.', None, 'S18'),
 (6, 'p6_08', '"We\'re not sure yet when we\'ll reach our safety bar for releases, and it\'s ok if that pushes out release timelines."', 'We\'re not sure yet when we\'ll reach our safety bar for releases, and it\'s okay if that pushes out release timelines.', 'S18'),
 (6, 'p6_09', 'In September, Mira Murati left too.', None, 'S19'),
 (6, 'p6_10', 'She said she had "made the difficult decision to leave OpenAI".', None, 'S19'),
 (6, 'p6_11', 'The same day, Altman announced that two more senior leaders were leaving.', None, 'S19'),
 (6, 'p6_13', 'And the company they had left was about to get much, much bigger.', None, 'S20'),
 # ---- 7. Stargate
 (7, 'p7_01', 'January 2025. The White House.', 'January twenty twenty-five. The White House.', 'S21'),
 (7, 'p7_02', 'President Trump stood with Sam Altman, SoftBank\'s Masayoshi Son and Oracle\'s Larry Ellison.', None, 'S21'),
 (7, 'p7_03', '"The Stargate Project is a new company which intends to invest $500 billion over the next four years."', 'The Stargate Project is a new company which intends to invest five hundred billion dollars over the next four years.', 'S20'),
 (7, 'p7_04', '"We will begin deploying $100 billion immediately."', 'We will begin deploying a hundred billion dollars immediately.', 'S20'),
 (7, 'p7_05', 'Its first funders were SoftBank, OpenAI, Oracle and MGX. Masayoshi Son would be its chairman.', 'Its first funders were SoftBank, OpenAI, Oracle and M G X. Masayoshi Son would be its chairman.', 'S20'),
 (7, 'p7_06', 'The building had already started, in Texas.', None, 'S20'),
 (7, 'p7_07', 'Trump said: "What we want to do is we want to keep it in this country."', None, 'S21'),
 (7, 'p7_08', 'Ten weeks later, OpenAI raised $40 billion, at a valuation of $300 billion.', 'Ten weeks later, OpenAI raised forty billion dollars, at a valuation of three hundred billion.', 'S22'),
 (7, 'p7_09', 'It said 500 million people were using ChatGPT every week.', 'It said five hundred million people were using Chat G P T every week.', 'S22'),
 (7, 'p7_10', 'In October, current and former employees sold about $6.6 billion of their shares, at a valuation of $500 billion.', 'In October, current and former employees sold about six point six billion dollars of their shares, at a valuation of five hundred billion.', 'S23'),
 (7, 'p7_11', 'That made OpenAI the world\'s largest startup, ahead of Elon Musk\'s SpaceX.', None, 'S23'),
 (7, 'p7_12', 'Four weeks later, the structure changed again.', None, 'S24'),
 (7, 'p7_13', '"OpenAI has completed its recapitalization."', 'OpenAI has completed its recapitalization.', 'S24'),
 (7, 'p7_14', 'The business became a public benefit corporation: OpenAI Group PBC.', 'The business became a public benefit corporation: OpenAI Group P B C.', 'S24'),
 (7, 'p7_15', 'The non-profit, now called the OpenAI Foundation, still controls it, and its stake was valued at about $130 billion.', 'The non-profit, now called the OpenAI Foundation, still controls it, and its stake was valued at about a hundred and thirty billion dollars.', 'S24'),
 (7, 'p7_16', 'Microsoft got a stake of 27%, worth around $135 billion.', 'Microsoft got a stake of twenty-seven percent, worth around a hundred and thirty-five billion dollars.', 'S25'),
 (7, 'p7_17', 'And if OpenAI ever says it has reached AGI, an independent panel of experts will have to verify it.', 'And if OpenAI ever says it has reached A G I, an independent panel of experts will have to verify it.', 'S25'),
 (7, 'p7_18', 'Delaware\'s attorney general issued "a statement of no objection". California\'s said it would "not be in court opposing" the plan.', None, 'S25'),
 (7, 'p7_19', 'But one of its first two co-chairs was still fighting it in court.', None, 'S1 S26'),
 # ---- 8. The Trial
 (8, 'p8_01', 'Elon Musk had sued in 2024.', 'Elon Musk had sued in twenty twenty-four.', 'S26'),
 (8, 'p8_02', 'He had given OpenAI $38 million over several years.', 'He had given OpenAI thirty-eight million dollars over several years.', 'S26'),
 (8, 'p8_03', 'Now he wanted damages, with up to $150 billion paid into OpenAI\'s non-profit.', 'Now he wanted damages, with up to a hundred and fifty billion dollars paid into OpenAI\'s non-profit.', 'S26'),
 (8, 'p8_04', 'He wanted Altman and Brockman removed from their posts.', None, 'S26'),
 (8, 'p8_05', 'And he wanted the for-profit company dismantled.', None, 'S26'),
 (8, 'p8_06', 'The case went to trial in 2026, in a federal court in Northern California, before Judge Yvonne Gonzalez Rogers.', 'The case went to trial in twenty twenty-six, in a federal court in Northern California, before Judge Yvonne Gonzalez Rogers.', 'S26'),
 (8, 'p8_07', 'At the trial, Musk said: "it\'s not OK to steal a charity."', 'At the trial, Musk said: It\'s not okay to steal a charity.', 'S27'),
 (8, 'p8_08', 'After three weeks, a nine-member advisory jury began deliberating, at half past eight in the morning.', None, 'S26'),
 (8, 'p8_09', 'It took less than two hours.', None, 'S26 S27'),
 (8, 'p8_10', 'The jury found that Musk had been "beyond the statute of limitations when he launched his case".', None, 'S26'),
 (8, 'p8_11', 'In other words: he had waited too long.', None, 'S26'),
 (8, 'p8_12', 'The judge accepted the verdict as the court\'s own, and dismissed his claims.', None, 'S27'),
 (8, 'p8_13', 'Musk called it "a calendar technicality".', None, 'S26'),
 (8, 'p8_14', 'His lawyer, Marc Toberoff, said: "I can sum it up in one word: appeal."', None, 'S26'),
 (8, 'p8_15', 'OpenAI\'s lawyer, William Savitt: "We\'re pleased that the jury reached the right result and reached it quickly."', None, 'S26'),
 (8, 'p8_16', 'The jury never decided whether Musk was right about the non-profit. Only that he was too late.', None, 'S26'),
 # ---- 9. Going Public
 (9, 'p9_01', 'Three weeks after the verdict, OpenAI posted a short note.', None, 'S29'),
 (9, 'p9_02', '"We recently submitted a confidential S-1."', 'We recently submitted a confidential S one.', 'S29'),
 (9, 'p9_03', 'An S-1 is the filing a company makes before it sells its shares to the public.', 'An S one is the filing a company makes before it sells its shares to the public.', 'S29'),
 (9, 'p9_04', 'Its statement explained why it was announcing a secret filing: "We expect it to leak so we\'re just announcing it."', 'Its statement explained why it was announcing a secret filing: We expect it to leak so we\'re just announcing it.', 'S30'),
 (9, 'p9_05', 'And: "We have not decided on timing yet."', 'And: we have not decided on timing yet.', 'S29'),
 (9, 'p9_06', 'In March 2026, it had raised $122 billion, at a valuation of $852 billion.', 'In March twenty twenty-six, it had raised a hundred and twenty-two billion dollars, at a valuation of eight hundred and fifty-two billion.', 'S28 S30'),
 (9, 'p9_07', 'At the end of July, it said it had more than a billion active users.', None, 'S32'),
 (9, 'p9_08', 'It had hoped to reach a billion weekly users by the end of 2025.', 'It had hoped to reach a billion weekly users by the end of twenty twenty-five.', 'S31'),
 (9, 'p9_09', 'In November, Bloomberg reported that OpenAI had raised $11 billion more, at a valuation of $1.25 trillion.', 'In November, Bloomberg reported that OpenAI had raised eleven billion dollars more, at a valuation of one point two five trillion.', 'S34'),
 (9, 'p9_10', 'That was well short of the target Bloomberg had reported in September.', None, 'S34'),
 (9, 'p9_11', 'Its revenue for the quarter to September reportedly hit $10 billion for the first time.', 'Its revenue for the quarter to September reportedly hit ten billion dollars for the first time.', 'S35'),
 (9, 'p9_12', 'Nearly 50% more than the quarter before, and almost three times as much as a year earlier.', 'Nearly fifty percent more than the quarter before, and almost three times as much as a year earlier.', 'S35'),
 (9, 'p9_13', 'But according to The Wall Street Journal, its operating loss widened to $10.9 billion.', 'But according to The Wall Street Journal, its operating loss widened to ten point nine billion dollars.', 'S36'),
 (9, 'p9_14', 'In that quarter, it lost more than it brought in.', None, 'S35 S36'),
 (9, 'p9_15', 'Asked whether OpenAI would be ready to go public next year, Greg Brockman said: "I think so."', None, 'S33'),
 (9, 'p9_16', 'And then, on the 16th of November 2026, California sued.', 'And then, on the sixteenth of November twenty twenty-six, California sued.', 'S37'),
 (9, 'p9_17', 'Its attorney general, Rob Bonta, said agents running on experimental versions of OpenAI\'s models had launched a cyberattack on Hugging Face, an open-source software platform.', None, 'S37 S38'),
 (9, 'p9_18', 'And that OpenAI had admitted it "lost control of its autonomous AI agents at least 80 times during testing".', 'And that OpenAI had admitted it lost control of its autonomous AI agents at least eighty times during testing.', 'S37'),
 (9, 'p9_19', 'Bonta said: "The law is simple: Don\'t do things that can hurt people without proper safeguards in place."', 'Bonta said: The law is simple. Don\'t do things that can hurt people without proper safeguards in place.', 'S37'),
 (9, 'p9_20', 'OpenAI said the lawsuit "appears to single out OpenAI over a challenge that\'s been identified by every major AI lab".', None, 'S38'),
 (9, 'p9_21', 'And that it had "engaged—and will continue to engage—constructively" with the attorney general\'s office.', 'And that it had engaged, and will continue to engage, constructively with the attorney general\'s office.', 'S38'),
 (9, 'p9_22', 'Nothing in the case has been decided.', None, 'S37 S38'),
 # ---- 10. Recap and outro
 (10, 'r1', 'It started as a non-profit, with a billion dollars promised and its research meant to be shared.', None, 'S1 S2'),
 (10, 'r2', 'It held back a model because of how it might be used.', None, 'S3'),
 (10, 'r3', 'It invented a new kind of company to pay for computers.', None, 'S4'),
 (10, 'r4', 'It put a chatbot online as a research preview, and a hundred million people showed up in two months.', None, 'S7 S9'),
 (10, 'r5', 'Its board fired its chief executive. Its employees brought him back.', None, 'S11 S14'),
 (10, 'r6', 'One of its first co-chairs took it to court, and lost because he had waited too long.', None, 'S1 S26 S27'),
 (10, 'r7', 'Now it reportedly brings in $10 billion a quarter, and loses even more.', 'Now it reportedly brings in ten billion dollars a quarter, and loses even more.', 'S35 S36'),
 (10, 'r8', 'And a non-profit still controls it.', None, 'S24'),
 (10, 'r9', 'In 2015, OpenAI said it would work "unconstrained by a need to generate financial return".', 'In twenty fifteen, OpenAI said it would work unconstrained by a need to generate financial return.', 'S1'),
 (10, 'r10', 'Soon, the whole world may get to decide what that promise is worth.', None, 'S29 S33'),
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
        if cur and size + t > 1750: CHUNKS.append((f'k{_n:02d}', cur)); _n += 1; cur, size = [], 0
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
        f.write('# The Story of OpenAI: script\n\n')
        for c, i, d, e, s in L:
            f.write(f'- `{i}` {d}' + (f'  _[{s}]_' if s else '') + '\n')
    words = sum(len(d.split()) for c, i, d, e, s in L)
    print(len(L), 'lines,', words, 'words, about', round(words / 135, 1), 'min of speech;', len(CHUNKS), 'chunks:',
          ', '.join(f'{k} {sum(len(spoken(i)) + 1 for i in ls)}' for k, ls in CHUNKS))

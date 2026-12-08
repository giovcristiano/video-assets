"""The Palantir film: script lines (display text, what ElevenLabs was given, sources in facts.md), written to the files the kit reads.
python3 script/script.py  ->  tts/vo.json, tts/ev/el_text.json, tts/ev/vincent/chunks.json, tts/ev/vincent/edits.json, script/script.md
Spoken respellings: Palantir -> Palanteer (the company's own pal-an-TEER), Thiel -> Teel, In-Q-Tel -> In-Cue-Tel, Garciga -> Garseega."""
import json, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PARTS = [  # (chapter, title, the question typed into the search bar)
 (1, 'Seeing Stones', 'What does a [[fraud filter]] have to do with [[spies]]?'),
 (2, 'The Leak', 'What was in the [[stolen emails]]?'),
 (3, 'Palantir v. United States', 'Can a [[software company]] sue the [[US Army]] and win?'),
 (4, 'Leaving the Valley', 'Why would a tech company turn its back on [[Silicon Valley]]?'),
 (5, 'The Digital Frontline', 'What does [[software]] do in a [[war]]?'),
 (6, 'AIP', 'What happens when [[spy software]] meets [[AI]]?'),
 (7, 'ImmigrationOS', 'Who decides what [[the data]] is [[used for]]?'),
 (8, 'Ten Billion', 'How big can a [[software contract]] get?'),
 (9, 'Sovereign AI', 'Is Palantir worth [[what it costs]]?'),
]
# (chapter, id, display text, text as sent to ElevenLabs or None if the same, sources)
L = [
 # ---- cold open
 (0, 'co01', 'In 2016, a software company from Silicon Valley sued the United States Army.', None, 'S5 S2'),
 (0, 'co02', 'It said the Army had broken a law from 1994.', None, 'S3'),
 (0, 'co03', 'The Army, it argued, had never properly checked whether software already on the market could do the job.', None, 'S3'),
 (0, 'co04', 'Instead, it had spent more than a decade, and $3 billion, building its own.', 'Instead, it had spent more than a decade, and three billion dollars, building its own.', 'S3'),
 (0, 'co05', 'A federal judge agreed with the company. She found that the Army had acted "in an arbitrary and capricious manner".', None, 'S4'),
 (0, 'co06', 'Nine years later, the same Army signed a deal with the same company, worth up to $10 billion.', 'Nine years later, the same Army signed a deal with the same company, worth up to ten billion dollars.', 'S6'),
 (0, 'co07', 'And in November 2026, that company reported something that had never happened in its history.', None, 'S1'),
 (0, 'co08', 'For the first time, more of its American revenue came from businesses than from the government.', None, 'S1'),
 (0, 'co09', 'Its name comes from The Lord of the Rings.', None, 'S10'),
 (0, 'co10', 'A palantír is a seeing stone: a way to watch events from far away.', 'A palanteer is a seeing stone: a way to watch events from far away.', 'S10'),
 (0, 'co11', 'This is the story of Palantir.', 'This is the story of Palanteer.', ''),
 (0, 'co12', 'Built for spies, it sued the Army, and it is now valued at hundreds of billions of dollars.', None, 'S2 S8 S4 S28'),
 # ---- 1. Seeing Stones
 (1, 'p1_01', 'Silicon Valley, 2003.', None, 'S2'),
 (1, 'p1_02', 'Peter Thiel had co-founded PayPal.', 'Peter Teel had co-founded PayPal.', 'S29'),
 (1, 'p1_03', 'And PayPal had built software to catch fraud.', None, 'S9'),
 (1, 'p1_04', 'Out of that software, Thiel and his partners developed a new company.', 'Out of that software, Teel and his partners developed a new company.', 'S9'),
 (1, 'p1_05', "It would build software for America's intelligence community.", None, 'S2'),
 (1, 'p1_06', 'The co-founders included two Stanford computer science graduates, Joe Lonsdale and Stephen Cohen, and a PayPal engineer, Nathan Gettings.', None, 'S29'),
 (1, 'p1_07', "And one of Thiel's classmates from Stanford: Alex Karp.", "And one of Teel's classmates from Stanford: Alex Karp.", 'S29'),
 (1, 'p1_08', 'Karp had studied at Haverford College, and at Stanford Law School.', None, 'S11'),
 (1, 'p1_09', 'Then he went to Germany, and earned a doctorate in social theory at Goethe University in Frankfurt.', None, 'S11 S29'),
 (1, 'p1_10', 'In London, he had set up a firm that invested money for wealthy clients.', None, 'S29'),
 (1, 'p1_11', "By 2004, he was Palantir's chief executive.", "By 2004, he was Palanteer's chief executive.", 'S29'),
 (1, 'p1_12', 'The name came from J. R. R. Tolkien.', None, 'S10'),
 (1, 'p1_13', 'In The Lord of the Rings, the palantírs are seeing stones. They let their users talk to each other, and see events far away, or long ago.', 'In The Lord of the Rings, the palanteers are seeing stones. They let their users talk to each other, and see events far away, or long ago.', 'S10'),
 (1, 'p1_14', 'And in the story, a palantír used carelessly puts the whole world in danger.', 'And in the story, a palanteer used carelessly puts the whole world in danger.', 'S10'),
 (1, 'p1_15', 'The company needed money. An early cheque came from an unusual investor.', None, 'S8'),
 (1, 'p1_16', 'In-Q-Tel: the venture capital arm of the CIA.', 'In-Cue-Tel: the venture capital arm of the CIA.', 'S8'),
 (1, 'p1_17', 'It put in $2 million.', 'It put in two million dollars.', 'S8'),
 (1, 'p1_18', "And the CIA became one of Palantir's signature clients.", "And the CIA became one of Palanteer's signature clients.", 'S8'),
 (1, 'p1_19', 'Years later, it would write: "Our early days with the U.S. intelligence community informed our development approach."', 'Years later, it would write: Our early days with the U.S. intelligence community informed our development approach.', 'S2'),
 (1, 'p1_20', 'Its platform for governments was called Gotham.', None, 'S3'),
 (1, 'p1_21', 'And Karp would sum up what it was for in eight words: "to target terrorists and to keep soldiers safe".', 'And Karp would sum up what it was for in eight words: to target terrorists, and to keep soldiers safe.', 'S2'),
 (1, 'p1_22', 'For a company that worked in secret, its first big headline was not one it wanted.', None, ''),
 # ---- 2. The Leak
 (2, 'p2_01', 'February 2011.', None, 'S30'),
 (2, 'p2_02', 'The head of a security company called HBGary Federal claimed his firm had penetrated the hacker group Anonymous.', 'The head of a security company called H B Gary Federal claimed his firm had penetrated the hacker group Anonymous.', 'S30'),
 (2, 'p2_03', 'He told the Financial Times he had collected information on its core leaders, "including many of their real names".', None, 'S30'),
 (2, 'p2_04', 'Anonymous struck back.', None, 'S30'),
 (2, 'p2_05', "It broke into HBGary Federal's server, and took tens of thousands of internal emails and documents.", "It broke into H B Gary Federal's server, and took tens of thousands of internal emails and documents.", 'S30'),
 (2, 'p2_06', 'Then it published them.', None, 'S31'),
 (2, 'p2_07', 'Among the files was a presentation called "The WikiLeaks Threat".', 'Among the files was a presentation called The WikiLeaks Threat.', 'S30'),
 (2, 'p2_08', 'It had been prepared for Bank of America, by three companies.', None, 'S30'),
 (2, 'p2_09', 'HBGary Federal. Berico Technologies. And Palantir.', 'H B Gary Federal. Berico Technologies. And Palanteer.', 'S30'),
 (2, 'p2_10', 'It described ways to undermine WikiLeaks.', None, 'S30'),
 (2, 'p2_11', 'And part of the plan was to pressure a journalist, Glenn Greenwald, to stop supporting it.', None, 'S12'),
 (2, 'p2_12', 'Palantir cut its ties with HBGary Federal.', 'Palanteer cut its ties with H B Gary Federal.', 'S30'),
 (2, 'p2_13', 'And Alex Karp put out a statement.', None, 'S12'),
 (2, 'p2_14', '"The right to free speech and the right to privacy are critical to a flourishing democracy."', 'The right to free speech, and the right to privacy, are critical to a flourishing democracy.', 'S12'),
 (2, 'p2_15', '"I want to publicly apologize to progressive organizations in general, and Mr. Greenwald in particular, for any involvement that we may have had in these matters."', 'I want to publicly apologize to progressive organizations in general, and Mister Greenwald in particular, for any involvement that we may have had in these matters.', 'S12'),
 (2, 'p2_16', 'It was not the last time Palantir would have to answer for how its tools might be used.', 'It was not the last time Palanteer would have to answer for how its tools might be used.', ''),
 # ---- 3. Palantir v. United States
 (3, 'p3_01', 'The US Army had its own intelligence software.', None, 'S3'),
 (3, 'p3_02', 'It was called the Distributed Common Ground System.', None, 'S5'),
 (3, 'p3_03', 'It had taken more than a decade and $3 billion to develop.', 'It had taken more than a decade and three billion dollars to develop.', 'S3'),
 (3, 'p3_04', 'And, as the trade paper Defense News put it, it had been "marred by controversy".', None, 'S3'),
 (3, 'p3_05', 'Palantir said its own platform, Gotham, did what the Army was trying to build, at a much lower cost.', 'Palanteer said its own platform, Gotham, did what the Army was trying to build, at a much lower cost.', 'S3'),
 (3, 'p3_06', 'At the end of 2015, the Army asked for bids on the next version.', None, 'S4'),
 (3, 'p3_07', 'The way it was written, Palantir said, a product like its own was shut out.', 'The way it was written, Palanteer said, a product like its own was shut out.', 'S5'),
 (3, 'p3_08', 'So, in 2016, Palantir sued the United States Army.', 'So, in 2016, Palanteer sued the United States Army.', 'S5'),
 (3, 'p3_09', 'Its case rested on a law from 1994.', None, 'S3'),
 (3, 'p3_10', 'The Army, Palantir argued, had never properly checked whether products already on the market could meet its needs.', 'The Army, Palanteer argued, had never properly checked whether products already on the market could meet its needs.', 'S3'),
 (3, 'p3_11', 'Its lawyers called the Army\'s plans "illegal and irrational".', None, 'S3'),
 (3, 'p3_12', 'On the 31st of October 2016, the judge ruled for Palantir.', 'On the thirty-first of October 2016, the judge ruled for Palanteer.', 'S3'),
 (3, 'p3_13', 'Her written opinion came three days later.', None, 'S4'),
 (3, 'p3_14', 'Judge Marian Blank Horn found that "the Army acted in an arbitrary and capricious manner".', None, 'S4'),
 (3, 'p3_15', 'So far, she wrote, the Army had failed to do what the law required.', None, 'S4'),
 (3, 'p3_16', 'And she barred it from awarding the contract.', None, 'S4'),
 (3, 'p3_17', 'Palantir\'s lead lawyer said the Army "didn\'t listen when Palantir repeatedly told them that they could do this on a fixed-price, commercial-item basis".', 'Palanteer\'s lead lawyer said the Army didn\'t listen when Palanteer repeatedly told them that they could do this on a fixed-price, commercial-item basis.', 'S3'),
 (3, 'p3_18', 'The Army rethought its plan.', None, 'S5'),
 (3, 'p3_19', 'In March 2018, it picked two companies for the work: Raytheon, and Palantir.', 'In March 2018, it picked two companies for the work: Raytheon, and Palanteer.', 'S5'),
 (3, 'p3_20', 'A year later, the two went head to head.', None, 'S5'),
 (3, 'p3_21', 'And in March 2019, Palantir won.', 'And in March 2019, Palanteer won.', 'S5'),
 (3, 'p3_22', 'A contract worth $876 million, over ten years.', 'A contract worth eight hundred and seventy-six million dollars, over ten years.', 'S5'),
 (3, 'p3_23', "The company that had taken the Army to court was now building the Army's software.", None, 'S5'),
 # ---- 4. Leaving the Valley
 (4, 'p4_01', 'In August 2020, Palantir filed to go public.', 'In August 2020, Palanteer filed to go public.', 'S2'),
 (4, 'p4_02', 'Its filing gave a new address: 1555 Blake Street, Denver, Colorado.', 'Its filing gave a new address: fifteen fifty-five Blake Street, Denver, Colorado.', 'S2'),
 (4, 'p4_03', 'And it opened with a letter from Alex Karp.', None, 'S2'),
 (4, 'p4_04', '"Our company was founded in Silicon Valley," he wrote.', 'Our company was founded in Silicon Valley, he wrote.', 'S2'),
 (4, 'p4_05', 'But, he went on, "we seem to share fewer and fewer of the technology sector\'s values and commitments".', 'But, he went on, we seem to share fewer and fewer of the technology sector\'s values and commitments.', 'S2'),
 (4, 'p4_06', '"We have chosen sides, and we know that our partners value our commitment."', 'We have chosen sides, and we know that our partners value our commitment.', 'S2'),
 (4, 'p4_07', 'The filing also showed its numbers.', None, 'S2'),
 (4, 'p4_08', 'In 2019, Palantir took in $742.6 million.', 'In 2019, Palanteer took in seven hundred and forty-two point six million dollars.', 'S2'),
 (4, 'p4_09', 'And lost $579.6 million.', 'And lost five hundred and seventy-nine point six million.', 'S2'),
 (4, 'p4_10', 'In the first half of 2020, its platforms were used by just 125 customers.', 'In the first half of 2020, its platforms were used by just a hundred and twenty-five customers.', 'S2'),
 (4, 'p4_11', 'And the founders would keep control.', None, 'S2'),
 (4, 'p4_12', 'A special class of shares could give them up to 49.999999% of the votes.', 'A special class of shares could give them up to forty-nine point nine nine nine nine nine nine percent of the votes.', 'S2'),
 (4, 'p4_13', "On the 30th of September 2020, Palantir's shares started trading on the New York Stock Exchange.", "On the thirtieth of September 2020, Palanteer's shares started trading on the New York Stock Exchange.", 'S7'),
 (4, 'p4_14', "It didn't raise money in an IPO. It listed its shares directly.", "It didn't raise money in an I P O. It listed its shares directly.", 'S7'),
 (4, 'p4_15', 'The exchange had set a reference price of $7.25.', 'The exchange had set a reference price of seven dollars and twenty-five cents.', 'S7'),
 (4, 'p4_16', 'The first trade was at $10.', 'The first trade was at ten dollars.', 'S7'),
 (4, 'p4_17', 'That valued Palantir at about $18 billion.', 'That valued Palanteer at about eighteen billion dollars.', 'S7'),
 (4, 'p4_18', 'Two years later, at the end of 2022, it was worth about $13 billion.', 'Two years later, at the end of 2022, it was worth about thirteen billion.', 'S27'),
 (4, 'p4_19', 'Less than on its first day.', None, 'S7 S27'),
 (4, 'p4_20', 'But by then, its software had gone to war.', None, 'S13'),
 # ---- 5. The Digital Frontline
 (5, 'p5_01', 'On the 24th of February 2022, Russia invaded Ukraine.', 'On the twenty-fourth of February 2022, Russia invaded Ukraine.', 'S14'),
 (5, 'p5_02', 'In June, Alex Karp went to Kyiv.', None, 'S14'),
 (5, 'p5_03', 'It was the first visit by the head of a major Western company since the invasion began.', None, 'S14'),
 (5, 'p5_04', 'He met President Zelensky, and the minister Mykhailo Fedorov.', None, 'S14'),
 (5, 'p5_05', 'Zelensky said he was "delighted that Palantir is ready to invest in Ukraine and help us in the fight against Russia on the digital frontline".', 'Zelensky said he was delighted that Palanteer is ready to invest in Ukraine, and help us in the fight against Russia, on the digital frontline.', 'S14'),
 (5, 'p5_06', 'Palantir opened an office in Ukraine.', 'Palanteer opened an office in Ukraine.', 'S13'),
 (5, 'p5_07', 'In February 2023, at an event Palantir hosted in Palo Alto, Karp said what its software was doing there.', 'In February 2023, at an event Palanteer hosted in Palo Alto, Karp said what its software was doing there.', 'S13'),
 (5, 'p5_08', 'Palantir, he said, was "responsible for most of the targeting in Ukraine".', 'Palanteer, he said, was responsible for most of the targeting in Ukraine.', 'S13'),
 (5, 'p5_09', 'A company spokesperson said its software helps Ukraine target tanks and artillery.', None, 'S13'),
 (5, 'p5_10', "In March 2025, NATO bought Palantir's Maven Smart System for its military command.", "In March 2025, NATO bought Palanteer's Maven Smart System for its military command.", 'S23'),
 (5, 'p5_11', 'From setting out what it needed to buying the system took six months.', None, 'S23'),
 (5, 'p5_12', 'NATO called it one of the fastest purchases in its history.', None, 'S23'),
 (5, 'p5_13', 'In May 2026, Karp was back in Kyiv.', None, 'S15'),
 (5, 'p5_14', "Fedorov, by then Ukraine's defence minister, listed what they had built together.", None, 'S15'),
 (5, 'p5_15', "Among it: Palantir's technology in the planning of deep strikes inside Russia.", "Among it: Palanteer's technology in the planning of deep strikes inside Russia.", 'S15'),
 (5, 'p5_16', 'And a platform that gives developers real battlefield data, to train AI models.', None, 'S15'),
 # ---- 6. AIP
 (6, 'p6_01', 'In 2023, Palantir started selling something new.', 'In 2023, Palanteer started selling something new.', 'S21'),
 (6, 'p6_02', 'AIP: its Artificial Intelligence Platform.', 'A I P: its Artificial Intelligence Platform.', 'S21'),
 (6, 'p6_03', 'In its own words, AIP provides "secure connectivity to large language models".', 'In its own words, A I P provides secure connectivity to large language models.', 'S32'),
 (6, 'p6_04', 'The first version went out to some customers in May 2023.', None, 'S21'),
 (6, 'p6_05', 'Karp said the demand was "nothing I\'ve ever seen in 20 years of being involved in Palantir".', 'Karp said the demand was nothing I\'ve ever seen in twenty years of being involved in Palanteer.', 'S21'),
 (6, 'p6_06', 'That day, the shares jumped as much as 21%.', 'That day, the shares jumped as much as twenty-one percent.', 'S21'),
 (6, 'p6_07', 'To sell it, Palantir did something unusual. It ran boot camps.', 'To sell it, Palanteer did something unusual. It ran boot camps.', 'S33'),
 (6, 'p6_08', "Companies sent their people, and they tried Palantir's software for themselves.", "Companies sent their people, and they tried Palanteer's software for themselves.", 'S33'),
 (6, 'p6_09', 'At one, in Pontiac, Michigan, a professional driver gave rides around a racetrack.', None, 'S33'),
 (6, 'p6_10', 'Palantir held more than 500 of them in a year.', 'Palanteer held more than five hundred of them in a year.', 'S33'),
 (6, 'p6_11', 'Karp: "It\'s like a rock concert."', "Karp: It's like a rock concert.", 'S33'),
 (6, 'p6_12', '"We\'re limiting the number of people who can come."', "We're limiting the number of people who can come.", 'S33'),
 (6, 'p6_13', 'In 2023, Palantir made its first profit for a full year: $210 million, on $2.23 billion of revenue.', 'In 2023, Palanteer made its first profit for a full year: two hundred and ten million dollars, on two point two three billion of revenue.', 'S22'),
 (6, 'p6_14', 'Its sales to American businesses grew fastest: up 70% in the last quarter of the year.', 'Its sales to American businesses grew fastest: up seventy percent in the last quarter of the year.', 'S22'),
 (6, 'p6_15', 'In September 2024, Palantir joined the S&P 500.', 'In September 2024, Palanteer joined the S and P five hundred.', 'S20'),
 (6, 'p6_16', 'It took the place of American Airlines.', None, 'S20'),
 (6, 'p6_17', 'That year, its shares rose more than 340%.', 'That year, its shares rose more than three hundred and forty percent.', 'S34'),
 (6, 'p6_18', 'It was one of the three best performers in the whole index.', None, 'S34'),
 (6, 'p6_19', 'By the end of 2024, Palantir was worth about $172 billion.', 'By the end of 2024, Palanteer was worth about a hundred and seventy-two billion dollars.', 'S27'),
 # ---- 7. ImmigrationOS
 (7, 'p7_01', 'In April 2025, a new order from Immigration and Customs Enforcement appeared in federal records.', None, 'S16'),
 (7, 'p7_02', '$29.9 million, for a system called ImmigrationOS.', 'Twenty-nine point nine million dollars, for a system called Immigration O S.', 'S16'),
 (7, 'p7_03', "ICE's documents set out what it was for.", None, 'S16'),
 (7, 'p7_04', '"Targeting and enforcement prioritization."', 'Targeting and enforcement prioritization.', 'S16'),
 (7, 'p7_05', '"Real-time visibility into instances of self-deportation."', 'Real-time visibility into instances of self-deportation.', 'S16'),
 (7, 'p7_06', 'The whole "immigration lifecycle", "from identification to removal".', 'The whole immigration lifecycle, from identification to removal.', 'S16'),
 (7, 'p7_07', 'There was no competition. ICE said Palantir was "the only source that can provide the required capabilities".', 'There was no competition. ICE said Palanteer was the only source that can provide the required capabilities.', 'S16'),
 (7, 'p7_08', 'One headline called it an "all-seeing" eye, built to speed up deportations.', None, 'S16'),
 (7, 'p7_09', "Palantir's head of commercial, Ted Mabrey, defended the work.", "Palanteer's head of commercial, Ted Mabrey, defended the work.", 'S17'),
 (7, 'p7_10', 'Palantir, he said, had started working with Homeland Security after the murder of a federal agent, Jaime Zapata.', 'Palanteer, he said, had started working with Homeland Security after the murder of a federal agent, Jaime Zapata.', 'S17'),
 (7, 'p7_11', '"When people are alive because of what you built, and others are dead because what you built was not yet good enough..."', 'When people are alive because of what you built, and others are dead because what you built was not yet good enough...', 'S17'),
 (7, 'p7_12', "Then, on the 30th of May 2025, The New York Times reported on Palantir's growing role in the Trump administration's push to merge data across federal agencies.", "Then, on the thirtieth of May 2025, The New York Times reported on Palanteer's growing role in the Trump administration's push to merge data across federal agencies.", 'S18'),
 (7, 'p7_13', 'Palantir called the article "blatantly untrue".', 'Palanteer called the article blatantly untrue.', 'S18'),
 (7, 'p7_14', '"Palantir never collects data to unlawfully surveil Americans."', 'Palanteer never collects data to unlawfully surveil Americans.', 'S18'),
 (7, 'p7_15', "Its critics weren't convinced. Its customers kept buying.", None, 'S35 S1'),
 # ---- 8. Ten Billion
 (8, 'p8_01', 'On the 31st of July 2025, the US Army announced a new agreement with Palantir.', 'On the thirty-first of July 2025, the US Army announced a new agreement with Palanteer.', 'S6'),
 (8, 'p8_02', 'Worth up to $10 billion, over as long as ten years.', 'Worth up to ten billion dollars, over as long as ten years.', 'S6'),
 (8, 'p8_03', 'It folded 75 separate contracts into one.', 'It folded seventy-five separate contracts into one.', 'S6'),
 (8, 'p8_04', 'The Army stressed that $10 billion was the most it could spend, not money it had committed.', 'The Army stressed that ten billion dollars was the most it could spend, not money it had committed.', 'S6'),
 (8, 'p8_05', 'Its chief information officer, Leo Garciga, called it "a pivotal step in the Army\'s commitment to modernizing our capabilities".', 'Its chief information officer, Leo Garseega, called it a pivotal step in the Army\'s commitment to modernizing our capabilities.', 'S6'),
 (8, 'p8_06', 'Nine years after Palantir took it to court.', 'Nine years after Palanteer took it to court.', 'S6 S5'),
 (8, 'p8_07', 'By the end of 2025, Palantir was worth about $424 billion.', 'By the end of 2025, Palanteer was worth about four hundred and twenty-four billion dollars.', 'S27'),
 (8, 'p8_08', 'Not everyone thought it was worth that.', None, 'S24'),
 (8, 'p8_09', 'In November 2025, filings showed that Michael Burry, the investor made famous by The Big Short, had bet against two companies.', None, 'S24'),
 (8, 'p8_10', 'Nvidia. And Palantir.', 'Nvidia. And Palanteer.', 'S24'),
 (8, 'p8_11', 'His fund had bought more than $1 billion of put options on the two: bets that their shares would fall.', 'His fund had bought more than a billion dollars of put options on the two: bets that their shares would fall.', 'S24'),
 (8, 'p8_12', 'Karp answered on CNBC the next day.', None, 'S24'),
 (8, 'p8_13', '"The two companies he\'s shorting are the ones making all the money, which is super weird."', "The two companies he's shorting are the ones making all the money, which is super weird.", 'S24'),
 (8, 'p8_14', "He called the bet, in words we can't repeat here, crazy.", None, 'S24'),
 (8, 'p8_15', 'They were looking at the same numbers. They disagreed about what they were worth.', None, ''),
 # ---- 9. Sovereign AI
 (9, 'p9_01', 'On the 2nd of November 2026, Palantir reported its third quarter.', 'On the second of November 2026, Palanteer reported its third quarter.', 'S1'),
 (9, 'p9_02', 'Revenue: $2.31 billion. Up 96% in a year.', 'Revenue: two point three one billion dollars. Up ninety-six percent in a year.', 'S1'),
 (9, 'p9_03', 'Sales to American businesses: $984 million, up 148%.', 'Sales to American businesses: nine hundred and eighty-four million dollars, up a hundred and forty-eight percent.', 'S1'),
 (9, 'p9_04', 'Sales to the American government: $953 million.', 'Sales to the American government: nine hundred and fifty-three million.', 'S1'),
 (9, 'p9_05', 'Karp: "Our U.S. commercial revenue has surpassed our U.S. government revenue for the first time in our company\'s history."', "Karp: Our U.S. commercial revenue has surpassed our U.S. government revenue, for the first time in our company's history.", 'S1'),
 (9, 'p9_06', 'A company built for spies now made more of its American money from businesses.', None, 'S1 S2'),
 (9, 'p9_07', 'And it made a profit of $1.13 billion, in three months.', 'And it made a profit of one point one three billion dollars, in three months.', 'S1'),
 (9, 'p9_08', 'Its growth plus its operating margin, a score investors call the Rule of 40, came to 158.', 'Its growth plus its operating margin, a score investors call the Rule of Forty, came to a hundred and fifty-eight.', 'S1'),
 (9, 'p9_09', 'Karp gave the boom a name: "the Sovereign AI movement".', 'Karp gave the boom a name: the Sovereign A I movement.', 'S1'),
 (9, 'p9_10', 'It was, he said, "imposing the most dramatic dichotomy between haves and have nots".', 'It was, he said, imposing the most dramatic dichotomy between haves and have nots.', 'S1'),
 (9, 'p9_11', 'For 2026, Palantir now expects $8.53 billion of revenue.', 'For 2026, Palanteer now expects eight point five three billion dollars of revenue.', 'S1'),
 (9, 'p9_12', 'And it has $10.4 billion in cash and Treasuries.', 'And it has ten point four billion dollars in cash and Treasuries.', 'S1'),
 (9, 'p9_13', 'And yet the shares fell.', None, 'S26'),
 (9, 'p9_14', 'On the 20th of November, on a day the whole market dropped, they closed 31% below their record.', 'On the twentieth of November, on a day the whole market dropped, they closed thirty-one percent below their record.', 'S25'),
 (9, 'p9_15', 'Even after the fall, investors were paying around a hundred times its profits over the past year.', None, 'S26'),
 (9, 'p9_16', "Analysts' median price target was still far above the share price.", None, 'S26'),
 (9, 'p9_17', 'But at that price, as one analysis put it, there is "no margin for a slower quarter".', 'But at that price, as one analysis put it, there is no margin for a slower quarter.', 'S26'),
 # ---- 10. Recap and outro
 (10, 'p10_01', "It started with fraud software at PayPal, and $2 million from the CIA's venture fund.", "It started with fraud software at PayPal, and two million dollars from the CIA's venture fund.", 'S9 S8'),
 (10, 'p10_02', 'It apologised to a journalist.', None, 'S12'),
 (10, 'p10_03', 'It sued the United States Army, and won.', None, 'S4 S5'),
 (10, 'p10_04', 'It left Silicon Valley for Denver.', None, 'S2'),
 (10, 'p10_05', 'Its software went to war in Ukraine, to NATO, and to ICE.', None, 'S13 S23 S16'),
 (10, 'p10_06', 'And now it makes more of its American money from companies than from the government.', None, 'S1'),
 (10, 'p10_07', 'Its chief executive says it has chosen sides.', None, 'S2'),
 (10, 'p10_08', 'To its customers, that is the point. To its critics, that is the danger.', None, ''),
 (10, 'p10_09', 'Like the seeing stone it is named after, it all depends on whose hands it is in.', None, 'S10'),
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
        f.write('# The Story of Palantir: script\n\n')
        for c, i, d, e, s in L:
            f.write(f'- `{i}` {d}' + (f'  _[{s}]_' if s else '') + '\n')
    words = sum(len(d.split()) for c, i, d, e, s in L)
    print(len(L), 'lines,', words, 'words, about', round(words / 135, 1), 'min of speech;', len(CHUNKS), 'chunks:',
          ', '.join(f'{k} {sum(len(spoken(i)) + 1 for i in ls)}' for k, ls in CHUNKS))

import json, re, os
# IPA for names the voice model may misread (the script doc keeps normal spelling)
MORAVEC, MARCHAL, VAIDMAN, DEW = "/ˈmɒrəvɛk/", "/marˈʃal/", "/ˈvaɪdmən/", "/dəˈwɪt/"
PAPINEAU, STRULD, TEGMARK, PARFIT = "/ˈpæpɪnoʊ/", "/ˈstrʌldbrʌɡz/", "/ˈtɛɡmɑːrk/", "/ˈpɑːrfɪt/"
OUT = os.path.dirname(os.path.abspath(__file__))
TITLE = "You Can't Die (No, Seriously)"
CH = [
{"id":"v0","title":None,"card":None,"paras":[
"Imagine a machine with one job. Every few seconds it measures a single quantum particle. If the particle comes out one way, you hear a click. If it comes out the other way, the machine kills you.",
"Run it ten times and your odds of surviving are about one in a thousand. Run it fifty times and they're less than one in a quadrillion. And yet, on one reading of quantum physics, the person in front of that machine would only ever hear clicks.",
"In September 1997, a young cosmologist at Princeton's Institute for Advanced Study, Max " + TEGMARK + ", wrote exactly that experiment into a physics paper. He called it quantum suicide. The idea that grew out of it is called quantum immortality. From your own point of view, it says, you can never die.",
"Before we start, one thing, said plainly. This is a thought experiment. It is not a reason to take a single risk, and nobody should ever try it. By the end, you'll see why the people who've studied it most carefully say it doesn't work the way it sounds.",
"So in this video: the man whose theory started it, the family it touched, the part most videos get wrong, and the one kind of proof nobody can ever share. Let's get into it."]},
{"id":"v1","title":"The Graduate Student","card":"princeton, 1957","paras":[
"Start with a problem that has bothered physics for a century. Quantum mechanics describes particles as waves of possibility. An electron can be in a blend of places at once, a state called superposition. But whenever we look, we only ever see one result.",
"The textbook answer, associated with Niels Bohr and the Copenhagen school, is that measuring makes the wave collapse. Every possibility but one simply vanishes. The trouble is that nobody could say exactly what counts as a measurement.",
"In 1957, a twenty-six-year-old Princeton graduate student named Hugh Everett proposed something radical. What if nothing collapses at all? What if the equation that describes the electron also describes the detector, the scientist, and in the end the whole universe, and it never stops being true?",
"His paper appeared in Reviews of Modern Physics that July, under the dry title Relative State Formulation of Quantum Mechanics. His supervisor, John Wheeler, had already taken a draft to Copenhagen, where Bohr's circle were not persuaded. Everett went to work for the Pentagon on the effects of nuclear war, and never returned to physics research.",
"In 1970, the physicist Bryce " + DEW + " brought the idea to a wide audience in Physics Today. In 1973, he and Neill Graham published a book of papers under the name that stuck. Many Worlds."]},
{"id":"v2","title":"Branches, Not Copies","card":"how the splitting really works","paras":[
"Here's the picture. When a particle that could go two ways interacts with something big, like a detector or a person, the two possibilities stop being able to affect each other. Physicists call this decoherence. Each possibility carries on as its own self-contained story. Its own branch.",
"In one branch, the detector reads up and the physicist sees up. In the other, a slightly different physicist sees down. Both are real. Both feel completely normal from the inside. Neither can ever visit the other.",
"But here's the detail that matters for the rest of this video. The branches don't all count the same. Each one carries a weight, given by the square of its share of the wave. It's called the Born rule, after Max Born, and it turns quantum maths into the probabilities we actually measure.",
"Flip a fair quantum coin and both branches get half the weight. Make the coin lopsided, ninety-nine to one, and neither branch disappears, but one of them carries almost all the weight. Why that weight should behave exactly like probability is one of the hardest questions in Many Worlds. Hold on to it.",
"And not everyone is a believer. In 2025, the journal Nature surveyed more than eleven hundred researchers. About thirty-six per cent chose the Copenhagen view. Many Worlds got fifteen. Respected, but very much a minority view."]},
{"id":"v3","title":"Three Inventors","card":"one idea, found three times","paras":[
"Once you take branching seriously, a dark question is hard to avoid. What happens to you in a branch where you don't survive? And what is it like to be the version of you who does?",
"Several people asked it independently. The British physicist Euan Squires sketched it in a 1986 book, The Mystery of the Quantum World. Then in 1988, the Carnegie Mellon roboticist Hans " + MORAVEC + " put it into Mind Children, his book about the future of machine minds, in a passage he called The Doomsday Device.",
"The same year, Bruno " + MARCHAL + ", a researcher in Brussels, presented a version at a conference in Toulouse. He came at it from computer science and philosophy of mind, and returned to it in a 1991 paper on mechanism and personal identity.",
"Every version turns on the same strange asymmetry. People watching from outside would see you die in almost every branch. But you can never experience a branch where you aren't there to experience anything. So from the inside, the only story you could ever find yourself in is one where you made it.",
"[pause] For about a decade, this stayed a curiosity, tucked away in books and conference proceedings. Then a young cosmologist wrote it down as a precise experiment."]},
{"id":"v4","title":"The Quantum Gun","card":"tegmark, september 1997","paras":[
"Max " + TEGMARK + " was a Swedish-born cosmologist working at the Institute for Advanced Study in Princeton. His September 1997 paper, The Interpretation of Quantum Mechanics: Many Worlds or Many Words?, came out in a German physics journal the following year. Partway through is a section headed Quantum suicide.",
"He asks whether any experiment could actually tell Many Worlds apart from Copenhagen, and says he can think of only one. In his words, it requires quite a dedicated experimentalist. It's Schrödinger's cat, run over and over, with the experimenter as the cat.",
"The device is what he calls a quantum gun. Each pull of the trigger measures the spin of a particle in an equal blend of up and down. Down, and it fires. Up, and it only clicks. And it all has to happen faster than a person can perceive, in around a hundredth of a second.",
"First, the experimenter puts a sandbag in front of the gun and has her assistant pull the trigger ten times. Every interpretation agrees she'll hear a random mix of bangs and clicks.",
"Then she takes the sandbag's place, and the interpretations split. If the wave really collapses, she hears perhaps a click or two, then nothing. But in Many Worlds, " + TEGMARK + " argues, there is always exactly one version of her there to hear the next sound. And for her, the next sound is always a click."]},
{"id":"v5","title":"Proof For One","card":"evidence you can never share","paras":[
"After ten pulls, the experimenter who's still there has heard ten clicks in a row. If the wave collapses, the chance of that is about one in a thousand. So, " + TEGMARK + " writes, she would conclude that collapse is ruled out with about ninety-nine point nine per cent confidence.",
"Two details in the paper rarely get retold. The first is about the assistant. " + TEGMARK + " points out that in almost all of the branches at the end, the assistant is the one who has just watched himself kill his boss. One perfect run of clicks sits on top of worlds full of grief.",
"The second is the twist he ends on. Picture a genie at a physicist's deathbed, answering any question in physics, then forbidding them from telling anyone. Quantum suicide, he says, is a lot like that. In his words, with MWI meaning Many Worlds, you will experimentally convince yourself that the MWI is correct, but you can never convince anyone else.",
"Everyone else, in nearly every branch, simply sees a tragedy. In the rare branch where you come through, your survival looks to them like an astonishing fluke. It proves nothing. It can't settle the question for anyone else, and that's one of many reasons it should never, ever be attempted."]},
{"id":"v6","title":"Quantum Immortality","card":"from the lab to a lifetime","paras":[
"Here's where the idea escaped the lab. Every danger in ordinary life is, at bottom, quantum physics. So if Many Worlds is true, there's arguably always some branch, however unlikely, where you get through. A car swerves. A cell doesn't mutate. A heart keeps beating.",
"Apply the same inside view to all of it, and you get quantum immortality. You'll never experience your own death, because there's never anyone there to experience it. You'll only ever find yourself in branches where you somehow carried on. To everyone else, you die. To you, you just keep going.",
"Did Everett himself believe this? He never wrote about it. But a biography of him, hosted on " + TEGMARK + "'s own website, passes on the memories of a man named Keith Lynch, who knew Everett around 1979. According to that account, Everett was convinced his theory guaranteed him immortality, his consciousness always following whichever branch didn't lead to death.",
"It's a secondhand memory, and Everett's biographer Peter Byrne was sceptical of the whole idea. His point was simple. If the theory guarantees anything at all, it's that most of your copies die.",
"[pause] That's the version most people meet online, a cosmic safety net. Before we see why it fails, there's a part of this story that deserves to be told carefully."]},
{"id":"v7","title":"The Everetts","card":"a family and a theory","paras":[
"On the nineteenth of July 1982, Hugh Everett died of a heart attack at home in Virginia. He was fifty-one. His teenage son, Mark, was the one who found him. Everett had smoked and drunk heavily for years, and he died young.",
"Mark grew up to become the singer and songwriter behind the band Eels. In 2007 he made a documentary, Parallel Worlds, Parallel Lives, trying to understand his father through the physics he'd left behind, and talking to physicists about his father's work.",
"There's a harder part. In 1996, Mark's sister, Elizabeth, died by suicide, after years of struggling with her mental health. Some people have tied her death to her father's ideas. That connection deserves real care, and no theory should ever be read as an answer to that kind of pain.",
"[pause] So let's be completely clear. Nothing in physics says death is a way out, or a door to anywhere else. Quantum immortality is an argument about probabilities on paper, and as you're about to see, it doesn't even hold up there. It is never a reason to risk anything.",
"And if any of this sits heavily with you, please talk to someone you trust, or a local support line. You matter in this branch. It's the only one where anyone can actually reach you."]},
{"id":"v8","title":"What Most Videos Miss","card":"death is not a switch","paras":[
"Now, this is where most videos on this go wrong. They stretch the gun experiment over your whole life, as if every illness and accident were a clean coin flip between dead and fine. But real deaths are almost never like that.",
TEGMARK + " made this point himself. After receiving a lot of letters about it, he posted a cautionary note listing three conditions the experiment needs. The trigger has to be genuinely quantum. Death has to come faster than you could notice the result. And it has to be almost certain to kill, not merely injure.",
"Ordinary ways of dying fail those conditions. Most of them aren't sudden switches. They're gradual. There's a long slope between fully you and gone, and on that slope, the logic of the gun simply doesn't apply.",
"In Colin Bruce's 2004 book on Many Worlds, " + TEGMARK + " rejects quantum immortality for exactly this reason. Consciousness fades continuously, he argued, so even if you can't die all at once, you can fade gently away. The philosopher David Wallace added that a mind is spread across a large group of neurons, so it can dwindle until it's effectively gone.",
"So here's the honest version. Even if Many Worlds is true, the experiment that inspired quantum immortality doesn't describe how anyone actually dies. The leap from the lab to your life is exactly the step that fails."]},
{"id":"v9","title":"The Struldbruggs","card":"the terrifying corollary","paras":[
"Now suppose you ignore all of that and take quantum immortality at face value anyway. The philosopher David Lewis did exactly that, in a lecture in Canberra on the twenty-seventh of June 2001. He died less than four months later.",
"Lewis worked through the logic and concluded that, if there's no collapse, you should expect with certainty to go on forever surviving whatever dangers you may encounter. That's his wording. But he said the people treating this as good news had missed something. He called it a terrifying corollary.",
"Surviving is not the same as being fine. In most branches where you scrape through a deadly danger, you're badly hurt. Survive enough of them, and what you should mostly expect is harm piling up, again and again, stopping just short of death.",
"He compared it to the " + STRULD + " in Gulliver's Travels, people cursed with eternal life but not eternal health. Eternal life on such terms, he wrote, amounts to a life of eternal torment. And he closed with a line worth hearing exactly. Everett's idea is elegant, but heaven forfend it should be true!",
"Plenty of physicists think Lewis's reasoning goes wrong too, as we'll see next. But notice what his version does. It turns the most hopeful reading of the idea into the bleakest one."]},
{"id":"v10","title":"The Weight Problem","card":"not every branch counts equally","paras":[
"This is where the Born rule comes back, and where quantum immortality runs into its deepest trouble. Ten pulls of " + TEGMARK + "'s gun leave one surviving branch, carrying about one thousandth of the total weight. Almost all of the rest belongs to branches where the experimenter is dead.",
"The immortality argument quietly throws those away. It says: ignore every branch where you're not there, and treat what's left as a hundred per cent. Nothing in the equations says to do that. It's an extra rule, added because it feels natural from the inside.",
"The physicist Lev " + VAIDMAN + ", a leading defender of Many Worlds, rejects it. For him, how much a future world counts is set by its weight, its measure of existence. On quantum Russian roulette, in 2001, he put it simply. The large measures of the worlds with dead successors is a good reason not to play.",
"Sean Carroll, another prominent Many Worlds supporter, rejects quantum immortality in his 2019 book Something Deeply Hidden. So does the philosopher David " + PAPINEAU + ". His argument is that the right question isn't what will I experience next. It's what will happen next, whether or not I'm there to experience it.",
"[pause] Think how strange the alternative is. A branch carrying one part in a quadrillion of the weight would be, for you, the only one that counts. Many of the people who take Many Worlds most seriously think that's exactly backwards."]},
{"id":"v11","title":"Who Is You?","card":"the trouble with future selves","paras":[
"Underneath it is an older puzzle. What makes some future person you? Quantum immortality assumes that out of all the versions of you after a branching, the real you just follows the survivor. But in Many Worlds, every branch has an equally good claim.",
"The version of you who hears the click and the version who doesn't both grew from the same person a moment before. Neither is more original. Saying you only go with the survivor is a choice of description, not a fact the physics hands you.",
"The philosopher Derek " + PARFIT + " argued, years before any of this, that personal identity may not be the deep, all-or-nothing fact it feels like. What matters, he suggested, is the chain of memory and character linking you to your future selves. On that view, there's no single thread that has to survive.",
"Then there's the testing problem. Even if quantum immortality were true, only the person it happened to could ever confirm it. Lewis called it a strangely private sort of evidence. Science works by checking results together, and this is a result nobody could ever check with anyone else.",
"[pause] So you're left with an idea that can't be tested, rests on an extra rule its own leading defenders reject, and only fits a kind of death that almost never happens. That's the honest scorecard."]},
{"id":"v12","title":"This Branch","card":"what it means for you","paras":[
"So can you die? Yes. Nothing in quantum physics changes that. The people who've studied this most carefully, from " + TEGMARK + " to " + VAIDMAN + ", treat it as a puzzle about probability and identity, not a promise. Many Worlds may or may not be true. Quantum immortality, the way the internet tells it, almost certainly isn't.",
"But the thought experiment does leave you with something real. If Many Worlds is right, what you do changes how the weight is shared out between the futures that follow. Being careful, looking after your body, being kind to people. All of it shifts how much of reality goes well, for you and for them.",
"And whether or not there are other branches, this is the one you're in. The one with the people you can actually call, and the days you can actually spend. Even in Many Worlds, nobody gets to skip ahead to a better one.",
"Everett's idea may be elegant. But the most useful thing it tells you isn't that you can't die. It's that every branch, this one included, only goes well if someone looks after it.",
"[pause] There is no lucky branch to aim for, and no machine worth sitting in front of. So look after this one. It's the only one you'll ever see from the inside."]},
]
if __name__ == "__main__":
    json.dump({"title": TITLE, "chapters": CH}, open(os.path.join(OUT, "v6_script.json"), "w"), ensure_ascii=False, indent=1)
    tw = tc = 0; cards = set()
    for c in CH:
        t = "\n\n".join(c["paras"]); open(os.path.join(OUT, f"p_{c['id']}.txt"), "w").write(t)
        sp = re.sub(r"/[^/]+/", "X", re.sub(r"\[[^\]]*\]", "", t)); w = len(sp.split()); tw += w; tc += len(t)
        lens = [len(re.sub(r"/[^/]+/", "X", re.sub(r"\[[^\]]*\]", "", p)).split()) for p in c["paras"]]
        assert c["card"] not in cards; cards.add(c["card"])
        assert sum(p.count("[pause]") for p in c["paras"]) <= 1
        assert all("[pause]" not in p[1:] for p in c["paras"])
        print(c["id"], c["title"], "|", c["card"], "|", len(c["paras"]), "paras", w, "words", len(t), "chars", "paras", lens)
    print("TOTAL", tw, "words", tc, "chars ->", round(tw / 142, 1), "min finished video at 142 wpm;", sum(len(c["paras"]) for c in CH), "scenes")

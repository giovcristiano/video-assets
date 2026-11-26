import json, re, os
# IPA for names the voice model may misread (the script doc keeps normal spelling)
TONO, JACQ, ASPECT = "/ˌtoʊnoʊˈmuːrə/", "/ʒɑːk/", "/asˈpɛ/"
KULIK, SHIH, DRUHL, ZEIL = "/ˈkuːlɪk/", "/ʃiː/", "/dryːl/", "/ˈtsaɪlɪŋər/"
PERES, BOHM, HUW = "/ˈpɛrɛs/", "/boʊm/", "/hjuː/"
OUT = os.path.dirname(os.path.abspath(__file__))
TITLE = "The Future Can Rewrite the Past"
CH = [
{"id":"v0","title":None,"card":None,"paras":[
"Imagine that something you decide tonight reaches back and changes what already happened to you this morning. Not your memory of it. The event itself. As if the past were still waiting to find out what it was.",
"In 1999, five physicists published an experiment, run in a lab in Maryland, that looks like it does exactly that. A particle of light hits a detector and leaves its mark. Then, about eight billionths of a second later, its twin makes a random choice. And that later choice seems to decide what the first photon did.",
"The internet loves this one. The future rewrites the past, they say. So in this video: the experiment Richard Feynman said holds the only mystery, the thought experiment John Wheeler stretched across billions of years, the eraser that seems to work in reverse, and the one detail most videos about it leave out. Let's get into it."]},
{"id":"v1","title":"Two Slits","card":"light that cancels itself","paras":[
"Start with the simplest version. Shine light at a wall with two thin slits in it, and put a screen behind. If light were a stream of tiny bullets, you'd expect two bright stripes on the screen, one behind each slit.",
"That's not what you get. You get a whole row of stripes. Bright, dark, bright, dark. That pattern is the signature of waves. Where the crests from both slits meet, they add up. Where a crest meets a trough, they cancel. Light plus light makes darkness. Ripples from two stones dropped in a pond do exactly the same thing.",
"The English polymath Thomas Young argued this in lectures to the Royal Society between 1801 and 1803, and in November 1803 he described light passing through two slits. Historians still argue about exactly which of his experiments he performed and which he only described. But the conclusion stuck. Light behaves like a wave.",
"In his famous lectures in the early 1960s, Richard Feynman picked this experiment as the one that has in it the heart of quantum mechanics. In reality, he wrote, it contains the only mystery. To see why, you have to turn the light down."]},
{"id":"v2","title":"One at a Time","card":"dots that build a wave","paras":[
"Turn the source down far enough and something strange happens. Fire single particles, one at a time, so there's only ever one in the machine. Each one arrives at the screen as a single dot, in one place. Exactly like a particle.",
"In 1989, Akira " + TONO + " and his team at Hitachi did this with electrons, using an electron microscope and a device called a biprism that acts like a double slit. A team in Bologna had already sent single electrons through a similar setup in 1974. But the Hitachi film of it became famous.",
"At first the dots look random. A speck here, a speck there. Keep going, and after thousands of electrons the stripes appear. Bright bands where lots of electrons land, dark bands where almost none do. The interference pattern, built one particle at a time.",
"Think about what that means. There's only one electron in the machine at once. There's nothing for it to interfere with except itself. Somehow each one behaves as if it went through both openings, and then lands as a single dot. And it isn't just electrons. The same thing has been seen with atoms and even large molecules."]},
{"id":"v3","title":"Which Path?","card":"the price of knowing","paras":[
"So the obvious move is to watch. Put a detector at the slits and find out which one each particle actually goes through. People have done versions of this many times, with photons, electrons and atoms. The result is always the same.",
"The moment the setup records which path each particle took, the stripes vanish. You get two plain clumps, one behind each slit. Exactly what bullets would do. Remove the record, and the stripes come back.",
"Here's the thing. It isn't about a human looking. It's about whether the information exists anywhere at all. If anything in the universe ends up carrying a record of the path, a detector, a stray photon, an atom left in a different state, the interference is gone.",
"Niels Bohr called this complementarity. You can set up an experiment to see the wave, or you can set it up to see the path. Never both at full strength. The more clearly the path is known, the fainter the stripes. He and Einstein argued about it for years. And it raises an obvious, slightly mischievous question. When does the particle find out which experiment it's in?"]},
{"id":"v4","title":"Wheeler's Trick","card":"decide after it's inside","paras":[
"In 1978, the American physicist John Wheeler published a thought experiment designed to poke at exactly that question. He called it delayed choice, and the name stuck.",
"Picture a single photon reaching a half-silvered mirror. Half the time it would be reflected, half the time it would pass through, so it has two routes. Further on, the two routes meet again. And at that meeting point you have a choice.",
"Put a second half-silvered mirror there, and the two routes get mixed back together. You see interference, and the photon behaves like a wave that took both paths. Leave the mirror out, and each detector only sees one route. Now the photon behaves like a particle that took one path.",
"[pause] Wheeler's twist was timing. Make the choice at the last possible moment, after the photon has already passed the first mirror and is already on its way. If the photon had to commit to wave or particle at the start, how could it know what you'd pick later?",
"Either the photon somehow anticipates your choice, or your choice reaches back and decides what it did. Or, Wheeler suggested, the question itself is wrong. That third option is the one that matters."]},
{"id":"v5","title":"The Cosmic Version","card":"a choice billions of years late","paras":[
"Wheeler then scaled it up to the size of the universe. Imagine a quasar, a blazing galactic core, like the one astronomers call the Twin Quasar, about nine billion light-years away. Between it and us sits a massive galaxy, heavy enough to bend light around it. Astronomers call that a gravitational lens.",
"Light from the quasar can reach Earth along two routes, one passing on each side of the galaxy. Those are your two paths. And the photon set off on them billions of years ago.",
"Now, at the telescope, you make the same choice. Point a detector at each image separately, and you learn which side each photon came round. Or combine the two routes and, in principle, look for interference. Telescopes really do see lensed quasars like this as two or more separate images.",
"On the naive story, your decision tonight settles what a photon did before the Earth even existed. Wheeler loved the image. But he never claimed the photon was really being sent back in time. His point was harsher than that. Before the measurement, it makes no sense to ask what route the photon took at all."]},
{"id":"v6","title":"Doing It for Real","card":"forty-eight metres near paris","paras":[
"For almost three decades, delayed choice was mostly a thought experiment. Earlier lab versions came close, but the hard part was doing it cleanly, with genuinely single photons and a choice made so late that no signal could reach the photon beforehand. Without that, a sceptic could always say the photon had been tipped off.",
"In 2007, a French team working near Paris, led by Vincent " + JACQ + " and including Alain " + ASPECT + ", published the result in Science. Their single photons came from a tiny defect in a diamond nanocrystal, one photon per pulse.",
"The interferometer was forty-eight metres long, so a photon took about a hundred and sixty billionths of a second to cross it. The decision to switch the final beam splitter on or off was made by a quantum random number generator, and the switch happened only once the photon was already inside.",
"The result matched quantum mechanics exactly. Switched on, interference, with ninety-four per cent visibility. Switched off, the path was known, with errors under one per cent. The photon behaved according to the choice, even though the choice came after it had entered. In 2022, " + ASPECT + " shared the Nobel Prize in Physics for his work on entangled photons."]},
{"id":"v7","title":"The Eraser","card":"remove the record, get the wave","paras":[
"Now the experiment gets its most famous upgrade. In 1982, Marlan Scully and Kai " + DRUHL + " proposed something sneaky. Instead of stopping the particle to see its path, store the which-path information somewhere else. Then, later, destroy it.",
"If the record of the path is what kills the interference, then erasing the record should bring the interference back. Nobody would need to touch the particle itself, just the information. They called it a quantum eraser, and it took twenty years to build one with a real double slit.",
"In 2002, Stephen Walborn and colleagues in Brazil did it. They used pairs of entangled photons. In front of the slits they placed little optical plates that change the light's polarisation differently depending on which slit it goes through. That tags every photon with its path, and the stripes disappear.",
"Then they placed a polariser in the path of the other photon of each pair, set so that the tag could no longer be read. Counting only the photons that arrived together with their partners, the stripes came back. Erase the information, and the wave returns. Strange, but not yet backwards. The next step is where the headlines come from."]},
{"id":"v8","title":"The Delayed Eraser","card":"eight billionths of a second late","paras":[
"In 1999, Yoon-Ho Kim, Rong Yu, Sergei " + KULIK + ", Yanhua " + SHIH + " and Marlan Scully posted the paper, published in Physical Review Letters at the start of 2000. Its title is Delayed Choice Quantum Eraser, and they put the word choice in quotation marks.",
"A laser beam passes through a double slit and hits a crystal at two spots, which play the role of the two paths. At either spot, a single laser photon can split into a pair of twins. One twin, the signal, goes straight to a detector called D zero, which records where it lands.",
"The other twin, the idler, takes a longer route, about two and a half metres longer. Beam splitters send it, at random, to one of four detectors. Detectors three and four can only be reached from one spot each, so a click there reveals the path. Detectors one and two mix both routes, erasing it.",
"[pause] And here's the bit everyone gets excited about. The idler only reaches those detectors about eight billionths of a second after its twin has already been recorded at D zero. Its dot is already on the record. Only then is the path either revealed or erased.",
"Yet when the team looked at the signal photons whose twins went to detectors one or two, they saw interference stripes. When the twins went to three or four, no stripes. The later event seems to decide what the earlier photon did."]},
{"id":"v9","title":"What Videos Miss","card":"the screen never changes","paras":[
"Now, this is where most videos about this go wrong. They say the future changed the pattern on the screen. It didn't. Look at the raw data from D zero, every photon that landed there, and there are no stripes. Ever. Just a smooth blob, whatever happens to the twins later.",
"The stripes only show up after you sort. A coincidence counter pairs each dot at D zero with the detector its twin hit. Then you split the dots into four piles. The pile paired with detector three has no stripes. Same for detector four.",
"The pile paired with detector one has stripes. So does the pile for detector two, but its stripes are shifted by half a step. Where one pile has bright bands, the other has dark ones. Add the two piles back together and the stripes fill each other in. Back to a blob.",
"So nothing on the screen was rewritten. Every dot stayed exactly where it landed. The later measurements only tell you which pile each dot belongs to, and to know that, you need the record from the other detectors, which reaches you no faster than light.",
"That's why you can't use this to send a message to the past. Without the sorting data, the screen looks the same whichever way the twins went. The correlations are genuinely quantum, and genuinely strange. But no information travels backwards in time."]},
{"id":"v10","title":"Registered Phenomenon","card":"wheeler's own answer","paras":[
"Wheeler saw this coming years earlier. In his 1983 essay Law Without Law, he boiled Bohr's lesson down to one sentence. No elementary phenomenon is a phenomenon until it is a registered, observed, phenomenon.",
"Read that carefully, because it's the key to the whole video. It doesn't say the future rewrites the past. It says something more uncomfortable. Before the record is complete, there's no fact about whether the photon took one path or both. The mistake is to picture a little ball with a definite history that later gets edited.",
"In 2012, Anton " + ZEIL + "'s group in Vienna pushed the logic further, with an idea the physicist Asher " + PERES + " had proposed in 2000. Two pairs of entangled photons. One photon from each pair is measured first. Only afterwards is a random choice made, whether to entangle the two leftover photons, or not.",
"Depending on that later choice, the already-measured photons can be sorted into groups that look entangled, or groups that don't. The team even described it as quantum steering into the past. But it's the same move as the eraser. The early records never change. The later choice only decides how they can be sorted."]},
{"id":"v11","title":"Who's Right?","card":"one experiment, many stories","paras":[
"So what does this actually say about reality? Here's the honest answer. Every major interpretation of quantum mechanics predicts these results perfectly. They just tell different stories about why.",
"In the Copenhagen view, you shouldn't ask what the photon did before the measurement. There's no hidden history to change. In many worlds, every outcome happens, and the detectors simply tell you which branch of the correlations you're in. In the pilot-wave theory David " + BOHM + " published in 1952, the particle always has a definite path, guided by a wave, and the past never changes at all.",
"None of these need anything to travel backwards in time. Some researchers take retrocausality seriously anyway. The philosopher " + HUW + " Price and the physicist Ken Wharton have argued that letting future measurement settings influence the past could explain quantum correlations without any faster-than-light influence. John Cramer's transactional interpretation, from 1986, has waves running both forwards and backwards in time.",
"In those models, though, the backwards influence can never be used to send a message. And physicists remain split. In 2025, the journal Nature surveyed researchers and got more than eleven hundred responses. The most popular choice, Copenhagen, got thirty-six per cent. Many worlds got about fifteen. A century on, there's still no agreement."]},
{"id":"v12","title":"Your Own Past","card":"what that means for you","paras":[
"So can the future rewrite the past? Not in any way anyone has ever measured. Every dot stays where it landed. Every record stays exactly as written. What later information changes is how you can sort what's already there.",
"And that's a surprisingly useful idea outside a physics lab. Your past is fixed. But what it means can depend on things you only learn later. A conversation that made no sense at the time. A failure that turns out to have pointed somewhere. The events don't move. The pattern you can see in them does.",
"Science quietly works this way all the time. Astronomers reread old observations when new data arrives. Detectives reread old evidence after a confession. Nobody thinks the evidence moved. What changed is the key used to read it, and that key only ever arrives the ordinary way, forwards in time.",
"It's also a decent rule for headlines. When something claims to break time, ask for the raw data, and ask what was sorted, and by what. Here, the raw data was a smooth blob all along.",
"[pause] The past is written. What it means is still being sorted."]},
]
if __name__ == "__main__":
    json.dump({"title": TITLE, "chapters": CH}, open(os.path.join(OUT, "v7_script.json"), "w"), ensure_ascii=False, indent=1)
    tw = tc = 0; cards = set()
    for c in CH:
        t = "\n\n".join(c["paras"]); open(os.path.join(OUT, f"p_{c['id']}.txt"), "w").write(t)
        sp = re.sub(r"/[^/]+/", "", re.sub(r"\[[^\]]*\]", "", t)); w = len(sp.split()); tw += w; tc += len(t)
        mx = max(len(re.sub(r"/[^/]+/", "", p).split()) for p in c["paras"])
        mn = min(len(re.sub(r"/[^/]+/", "", re.sub(r"\[[^\]]*\]", "", p)).split()) for p in c["paras"])
        assert c["card"] not in cards; cards.add(c["card"])
        assert t.count("[pause]") <= 1
        print(c["id"], c["title"], "|", c["card"], "|", len(c["paras"]), "paras", w, "words", len(t), "chars", "longest para", mx, "shortest", mn)
    print("TOTAL", tw, "words (excl. IPA and tags)", tc, "chars ->", round(tw / 142, 1), "min finished video at 142 wpm;", sum(len(c["paras"]) for c in CH), "scenes")

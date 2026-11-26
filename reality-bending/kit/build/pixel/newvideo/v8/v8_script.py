import json, re, os
# IPA for names the voice model may misread (the script doc keeps normal spelling)
HOOFT, MALDA, RAAMS, BEK = "/ət ˈhoʊft/", "/ˌmældəˈseɪnə/", "/ˈrɑːmzdɒŋk/", "/ˈbɛkənstaɪn/"
GABOR, HOLOM, ESCHER = "/ˈɡɑːbɔːr/", "/hoʊˈlɒmɪtər/", "/ˈɛʃər/"
OUT = os.path.dirname(os.path.abspath(__file__))
TITLE = "The Universe Is a Hologram (No, Seriously)"
CH = [
{"id":"v0","title":None,"card":None,"paras":[
"Look around the room you're in. The walls, the air, the screen, you. Every atom of your body, every memory in your head. Physics has a strange claim about all of it. Everything inside that room could, in principle, be fully described by information written on its walls.",
"Not as a metaphor. As a limit. There's a maximum amount of information any region of space can hold, and it isn't set by how much room is inside. It's set by the area of the surface around it. A sphere's surface, not its volume.",
"In 1997, a twenty-nine-year-old physicist from Buenos Aires called Juan " + MALDA + " wrote down a precise example of a world that works exactly like this. By 2015, his paper had become the most cited in the history of high-energy physics.",
"So in this video: the black holes that started it, the bet Stephen Hawking lost, the universe inside a can, the experiment that went looking for the pixels of space, and the part almost every video on this gets wrong. Let's get into it."]},
{"id":"v1","title":"A Real Hologram","card":"depth stored on a flat sheet","paras":[
"First, what a hologram actually is. A real hologram is a flat sheet of film that, when light hits it the right way, shows you a scene in full depth. Move your head and you see around the objects, as if they were sitting behind a window.",
"The idea came to the Hungarian-born engineer Dennis " + GABOR + " at Easter 1947, while he was working in England on improving electron microscopes. He did the first experiments the following year. In 1971, he won the Nobel Prize in Physics for it.",
"The trick is that the film doesn't record a picture. It records an interference pattern, the way light bouncing off the object overlaps with a clean reference beam. To the eye it looks like meaningless swirls. But those swirls carry the full shape of the light, including the depth.",
"And in many holograms, the information is spread out. Cut one in half and each half can still show the whole scene, just from a narrower range of angles and with less detail.",
"[pause] Keep that picture in your head. A flat surface that holds everything needed to rebuild something with depth. Because in the 1970s, black holes started telling physicists that space itself might work the same way."]},
{"id":"v2","title":"Wheeler's Question","card":"where does the disorder go","paras":[
"It started with a puzzle about entropy. Entropy is, roughly, a measure of disorder. More precisely, it counts how many different microscopic arrangements could produce what you see. And the second law of thermodynamics says the total entropy of the universe never goes down.",
"At Princeton around the start of the 1970s, the physicist John Wheeler put a problem to his graduate student, Jacob " + BEK + ". Take something hot and messy, full of entropy, and drop it into a black hole. Now it's gone. The entropy outside has gone down. Has the second law just been broken?",
BEK + " came back with a radical answer. The black hole itself must have entropy of its own. And there was an obvious candidate for what measured it.",
"In 1971, Hawking himself had shown that the area of a black hole's event horizon, the surface of no return, never shrinks. Throw something in, and the area grows. Just like entropy. So " + BEK + " proposed that a black hole's entropy is proportional to the area of its horizon.",
"He published the idea in 1972 and set it out in full in 1973, in a paper called Black Holes and Entropy. Most of the experts didn't buy it. One of the loudest sceptics was Stephen Hawking."]},
{"id":"v3","title":"Hawking's Glow","card":"black holes aren't black","paras":[
"Hawking's objection made sense. If something has entropy, it has a temperature. And anything with a temperature glows. But a black hole can't emit anything. That's the whole point of a black hole. So, he argued, its entropy can't be real.",
"Then he did the calculation that proved himself wrong. He combined quantum theory with the curved space around a horizon, and found that black holes do glow. Very faintly, they give off particles, exactly as if they were warm objects with a definite temperature.",
"He announced it in a short paper in Nature in 1974, under the title Black hole explosions, with a question mark. The full treatment followed in 1975. It's now called Hawking radiation.",
"The glow is absurdly weak. A black hole with the mass of the Sun would sit at about sixty billionths of a degree above absolute zero, far colder than the faint microwave glow left over from the Big Bang. Nobody has detected it from a real black hole.",
"But the maths was decisive. It confirmed that black holes really do have entropy, and it fixed the missing number in " + BEK + "'s formula. The entropy of a black hole is exactly one quarter of its horizon area, measured in a very particular unit."]},
{"id":"v4","title":"Area, Not Volume","card":"the strangest scaling in physics","paras":[
"That unit is the Planck area. The Planck length is about one point six times ten to the minus thirty-five metres. A Planck area is that length squared, a tiny patch of surface.",
"Count the patches on a black hole's horizon, divide by four, and you have its entropy. You can turn that into bits. Every square centimetre of horizon works out at roughly ten to the sixty-five bits. A one followed by sixty-five zeros, on a patch the size of a fingernail.",
"[pause] Now notice what's strange. For everything else you know, how much a thing can hold grows with its volume. Double the size of a hard drive in every direction and you can fit eight times as many chips inside.",
"Black holes don't work like that. Their entropy grows with the surface, not the inside. Double the radius of a black hole and its entropy goes up by four, not eight. All the information about what fell in is somehow counted on the boundary.",
"And black holes aren't just one kind of object among many. As we'll see, they turn out to be the most information-dense things that can possibly exist. Which means this surface rule might apply to every region of space there is."]},
{"id":"v5","title":"The Paradox","card":"where does the information go","paras":[
"Hawking radiation solved one problem and opened a much bigger one. If a black hole glows, it slowly loses energy. Give it long enough and it shrinks and disappears. So what happens to everything that fell in?",
"Hawking's answer, published in 1976, was that it's gone for good. The radiation coming out is random. It depends only on the black hole's mass, charge and spin. Burn a book and, in principle, the smoke and ash still carry the words. Hawking said a black hole really deletes them.",
"That's a disaster for quantum mechanics. One of its core rules is that information is never truly destroyed. You can scramble it beyond all practical hope, but the full details are always still there, in principle, in what's left. Hawking was saying gravity breaks that rule.",
"Two physicists in particular refused to accept it. In the early 1980s, Leonard Susskind and the Dutch physicist Gerard " + HOOFT + " heard Hawking make the argument at a small meeting in San Francisco. Susskind later wrote a whole book about the fight that followed, called The Black Hole War.",
"In 1997 it became a formal wager. Hawking and the physicist Kip Thorne bet John Preskill that information swallowed by a black hole is lost for ever. The loser would hand over an encyclopaedia of the winner's choice."]},
{"id":"v6","title":"The Hologram Idea","card":"one bit per tiny patch","paras":[
"[pause] " + HOOFT + " and Susskind's way out was to take the area law seriously, and apply it to everything. In October 1993, " + HOOFT + " posted a short essay called Dimensional Reduction in Quantum Gravity.",
"His abstract says that once you take gravitational collapse and quantum mechanics together, at a Planckian scale our world is not three plus one dimensional. The real degrees of freedom, he argued, behave as if they live on a two-dimensional surface.",
"In 1994, Susskind posted a paper called The World as a Hologram. It came out in a journal the following year. His abstract says that, according to " + HOOFT + ", quantum mechanics and gravity require the three dimensional world to be an image of data that can be stored on a two dimensional projection, much like a holographic image.",
"The surface, by this argument, needs only one discrete piece of information, essentially one bit, per Planck area, and yet that would be enough to describe everything happening in the space inside. That's the holographic principle.",
"Notice how this answers Hawking. If everything that falls in is already encoded on the horizon, then nothing is ever really hidden inside. The information sits on the surface and can, in principle, leak back out with the radiation. But in 1993 nobody could show how. It was a principle with no working example."]},
{"id":"v7","title":"The Bound","card":"a cap on every region","paras":[
"Why should a rule about black holes apply to your room? The argument goes back to " + BEK + " again. In 1981, he published a universal limit on how much entropy any object can contain, depending on its size and its energy. It's called the " + BEK + " bound.",
"The holographic version takes it further. Imagine a sphere stuffed with as much information as you can cram in. Keep adding more, and you're adding mass and energy too. At some point the sphere collapses under its own gravity into a black hole.",
"And that black hole, as we've seen, holds exactly a quarter of its horizon area in Planck units. So if anything inside a sphere could ever hold more information than that, you could squeeze it into a black hole, and the total entropy would go down, breaking the second law.",
"So the most information you can ever fit into a region is set by its surface. Not its volume. A cap on everything. Your room, your brain, a star, a galaxy. Each one is limited by the area of its boundary.",
"There are caveats. In 1999 the physicist Raphael Bousso had to rework the rule carefully so it holds in expanding and collapsing spacetimes. But the core idea survived. Information in space is counted on surfaces."]},
{"id":"v8","title":"A Universe in a Can","card":"the paper everyone cites","paras":[
"Then came the working example. In November 1997, " + MALDA + " posted a paper with a dry title about the large N limit of superconformal field theories and supergravity. Inside it was a complete, precise version of the hologram.",
"It describes two universes. One is a space with gravity, black holes and strings, curved into a shape called anti-de Sitter space. Picture the inside of a tin can, where the walls are infinitely far away but light can still reach them. A slice through it looks like those " + ESCHER + " prints of fish shrinking towards the edge of a circle.",
"The other universe lives only on the boundary of that can. It has one fewer dimension and no gravity at all. Just particles and forces, a close cousin of the theory that describes quarks and gluons.",
MALDA + " proposed that these two are the same thing. Every black hole forming inside the can corresponds exactly to something happening on its surface. It's known as the AdS slash CFT correspondence.",
"Physicists rushed at it. An analysis by the physics database INSPIRE found it had been the most highly cited paper in high-energy physics since it appeared, with more than a thousand new citations in 2010 alone. By 2015 the total had passed ten thousand."]},
{"id":"v9","title":"The Bet Paid","card":"a baseball book in dublin","paras":[
MALDA + "'s example changed the black hole argument. On the boundary, there's only ordinary quantum physics, and ordinary quantum physics never destroys information. If the two descriptions are the same, then black holes inside the can can't destroy it either.",
"On the twenty-first of July 2004, at a conference in Dublin, Hawking stood up and said he'd changed his mind. Black holes, he now argued, don't destroy information after all.",
"He paid up. Preskill had chosen a baseball encyclopaedia, and Hawking handed him a copy of Total Baseball. Kip Thorne, who'd been on Hawking's side, didn't concede. And Preskill took the book, but said that for him the bet wasn't really decided until Hawking explained the physics behind his reversal.",
"[pause] That took another fifteen years. In 2019, several groups, including Geoff Penington and a team with " + MALDA + " among the authors, calculated how the entropy of the radiation changes as a black hole evaporates. It rises at first, then turns round and falls, exactly the curve you'd expect if the information comes back out.",
"Those calculations work in simplified models, and plenty of details are still argued over. But for many specialists, the question has shifted from whether the information escapes to exactly how it gets out."]},
{"id":"v10","title":"What Most Videos Miss","card":"a translation, not an illusion","paras":[
"Now, this is where most videos go wrong. They take all of it and conclude: you're a flat projection, the third dimension is fake, nothing around you is real. That isn't what the physics says.",
"The holographic principle is about information. It says the amount of information a region can hold is capped by the area of its boundary. That's a statement about counting, not a claim that your kitchen table is an optical illusion.",
"And in " + MALDA + "'s example, neither side is the shadow of the other. The universe inside the can, with gravity and depth, is completely real. The theory on the boundary is completely real too. They're two full descriptions of one and the same thing, like a book and its translation.",
"Some questions are easier to answer in one language, some in the other. Physicists have used the gravity side to learn about hot nuclear matter, and the boundary side to learn about black holes. Neither language is the true one.",
"So if the holographic principle applies to our universe, depth isn't fake. It means there's a second, equally valid way to write down everything that happens, with one fewer dimension in it. That's stranger than an illusion."]},
{"id":"v11","title":"Wrong Universe","card":"the catch nobody mentions","paras":[
"And here's the other thing most videos leave out, and it's a big one. " + MALDA + "'s example works in anti-de Sitter space. We don't live in anti-de Sitter space.",
"Anti-de Sitter space comes from a negative cosmological constant, a kind of energy of empty space that pulls everything back together. That's what gives the can its walls. But in 1998, two teams studying exploding stars found that the expansion of our universe is speeding up. Their leaders shared the 2011 Nobel Prize for it.",
"The simplest explanation is a positive cosmological constant, the opposite sign. A universe with that is called de Sitter space. It has no tidy boundary wall to write the hologram on, just a horizon around each observer, beyond which light can never reach them.",
"Nobody has a working holographic description of a universe like ours. People are trying, with ideas that put the hologram on that horizon, or at the far edge of time. But none of them is anywhere near as complete as the original.",
"And even the original isn't mathematically proven. " + MALDA + "'s abstract says it plainly. The key sentence begins, we conjecture. It has passed an enormous number of checks since, but it remains a conjecture. Extremely well tested, in a universe that isn't ours."]},
{"id":"v12","title":"Listening for Pixels","card":"an experiment near chicago","paras":[
"So can anyone test this in our universe? One physicist tried. Craig Hogan, at Fermilab outside Chicago, argued that if space has a limited amount of information, positions themselves might be slightly blurry. Space would jitter, by amounts tied to the Planck length.",
"To look for it, his team built the " + HOLOM + ". Two laser interferometers, each with arms about forty metres long, sitting side by side. If space itself was jittering, both instruments would feel the same tiny, rapid wobble at the same time.",
"In December 2015, Fermilab announced the result. No correlated jitter. The specific model of holographic noise the instrument was designed to test was ruled out, at a significance of four point six sigma.",
"[pause] That's a real result, and it's often reported as proof the universe isn't a hologram. It isn't. It ruled out one particular guess about what holography might do to space. And many theorists had argued that Hogan's kind of noise didn't follow from the principle in the first place.",
"The honest summary is that nobody has yet found a way to test the holographic principle directly in our own universe. Its support comes from black hole physics and from mathematics. That's strong support. It isn't an experiment."]},
{"id":"v13","title":"Threads of Space","card":"the frontier, clearly labelled","paras":[
"Now the frontier, and everything from here on is an active research idea, not established physics. In 2010, Mark Van " + RAAMS + ", at the University of British Columbia, wrote a prize-winning essay called Building Up Spacetime with Quantum Entanglement. Working inside " + MALDA + "'s can, he asked what happens if you reduce the entanglement between two halves of the boundary.",
"His answer was that the matching regions of space inside pull apart and pinch off from each other. Remove the entanglement completely and the space between them falls apart. Space, in this picture, is stitched together by entanglement.",
"In 2013, " + MALDA + " and Susskind pushed it further. In 1935, Einstein had published two papers, both with Nathan Rosen. One described wormholes, bridges joining distant regions of space. The other described entanglement, the link Einstein famously distrusted. " + MALDA + " and Susskind suggested they might be the same thing, an idea nicknamed ER equals EPR.",
"Two entangled black holes, they argued, are joined by a wormhole. You couldn't send a message through it, any more than entanglement lets you send signals. And maybe every entangled pair is connected by something like a tiny bridge. It's a conjecture, with no experiment behind it. But it's being taken very seriously."]},
{"id":"v14","title":"Your Surface","card":"what that means for you","paras":[
"So is the universe a hologram? Here's what's solid, at least on paper. Black holes have entropy, and it's set by their surface, not their volume. Many independent calculations back that up, including a direct count of a black hole's microscopic states in string theory, in 1996.",
"There's a strong argument that every region of space has the same kind of limit. And there's one universe, not ours, where a world with depth and gravity is exactly equivalent to a world with one fewer dimension and no gravity at all. Whether our own universe works that way is still a genuinely open question.",
"What it doesn't mean is that you're unreal. It means the universe can be written down in more than one way, and the version with depth in it isn't the only complete one. And it's a good habit for any big idea. When someone tells you reality is fake, ask what was actually measured.",
"So go back to the room you're sitting in. Everything inside it, including you, has a limit on how much information it can ever contain, and that limit is drawn on the walls around you.",
"[pause] Everything you are fits inside a surface. That's not a cage. It's a description."]},
]
if __name__ == "__main__":
    json.dump({"title": TITLE, "chapters": CH}, open(os.path.join(OUT, "v8_script.json"), "w"), ensure_ascii=False, indent=1)
    tw = tc = 0; cards = set()
    for c in CH:
        t = "\n\n".join(c["paras"]); open(os.path.join(OUT, f"p_{c['id']}.txt"), "w").write(t)
        sp = re.sub(r"/[^/]+/", "X", re.sub(r"\[[^\]]*\]", "", t)); w = len(sp.split()); tw += w; tc += len(t)
        lens = [len(re.sub(r"/[^/]+/", "X", re.sub(r"\[[^\]]*\]", "", p)).split()) for p in c["paras"]]
        assert c["card"] not in cards; cards.add(c["card"])
        assert sum(p.count("[pause]") for p in c["paras"]) <= 1 and all(p.count("[pause]") == 0 or p.startswith("[pause]") for p in c["paras"])
        print(c["id"], c["title"], "|", c["card"], "|", len(c["paras"]), "paras", w, "words", len(t), "chars", "paras", lens)
    print("TOTAL", tw, "words", tc, "chars ->", round(tw / 142, 1), "min finished video at 142 wpm;", sum(len(c["paras"]) for c in CH), "scenes")

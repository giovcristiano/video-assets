import json, re
# IPA for names the voice model may misread (the script doc keeps normal spelling)
BESSO, CONNES, WOOT, DEW, MINK = "/ˈbɛsoʊ/", "/kɒn/", "/ˈwʊtərz/", "/dəˈwɪt/", "/mɪŋˈkɒfski/"
GOD, SEJ, JILA = "/ˈɡɜːrdəl/", "/seɪˈnaʊski/", "/ˈdʒaɪlə/"
TITLE = "Time Doesn't Actually Exist"
CH = [
{"id":"t0","title":None,"card":None,"paras":[
"Right now feels like the most real thing there is. This moment, this sentence, this exact second. The past is gone, the future hasn't happened yet, and you're standing on the thin edge between them, moving forward.",
"Physics has a problem with almost every word of that. There's no experiment that finds a universal now. Our best theory of space and time treats the past and the future as just as real as this moment. And when physicists write down an equation for the whole universe, the letter for time quietly disappears.",
"So in this video: the clocks that disagree, the moment Einstein called time an illusion, the equation with no time in it, the experiment that grew time out of two particles, and the part most videos about this get completely wrong. Let's get into it."]},
{"id":"t1","title":"The Feeling","card":"the thing everyone knows","paras":[
"About sixteen hundred years ago, Augustine of Hippo wrote the most honest sentence ever written about time. What then is time? If no one asks me, I know. If I wish to explain it to one that asketh, I know not.",
"We all know what time feels like. It flows. It carries you from breakfast to bedtime whether you like it or not. The past is fixed, you can remember it but never change it. The future is open, you can change it but never remember it. And now is the one moment that's actually happening.",
"That picture feels so obvious that it doesn't even seem like a theory. It just seems like the way things are. Keep it in your head, because over the next hundred years, physics took it apart piece by piece."]},
{"id":"t2","title":"Newton's River","card":"one clock for everything","paras":[
"In 1687, Isaac Newton wrote it down officially. Absolute, true and mathematical time, he said, flows equably without relation to anything external. One giant cosmic clock, ticking at the same rate everywhere.",
"In Newton's universe, if it's noon here, there's a single fact about what's happening at this exact instant on Mars, or in a galaxy millions of light-years away. Everyone everywhere shares one present moment, sliding forward together like a line moving across a page.",
"It also matches the way time feels. A river carrying everything along at the same speed, with you bobbing somewhere in the middle.",
"It worked brilliantly for two hundred years. It got us the tides, the planets and the cannonball. And it was wrong."]},
{"id":"t3","title":"Clocks That Disagree","card":"tested on a passenger jet","paras":[
"In 1905, Einstein showed that time isn't the same for everyone. Move fast enough and your clock runs slow compared to someone standing still. Ten years later he added gravity. Clocks lower down, closer to a heavy mass, tick slower too.",
"This isn't philosophy. In October 1971, a university physicist and an astronomer from the US Naval Observatory bought seats on ordinary commercial flights for themselves and four atomic clocks, and flew them around the world. Once heading east, once heading west.",
"When they got back and compared the clocks to the ones that had stayed home, they didn't match. The eastbound clocks had lost about fifty-nine billionths of a second. The westbound ones had gained about two hundred and seventy-three. Right in line with what relativity predicted.",
"[pause] Your phone relies on this every day. GPS satellite clocks run fast by about thirty-eight millionths of a second a day, mostly because gravity is weaker up there. Leave that uncorrected and your position would drift by around ten kilometres in a single day.",
"In 2022, a team at " + JILA + " in Colorado went further. Inside a single cloud of strontium atoms, about a millimetre tall, they measured the top of the cloud ticking faster than the bottom. Time runs at different rates across a distance about the size of a grain of sand."]},
{"id":"t4","title":"No Universal Now","card":"the problem with right now","paras":[
"Different clock rates are strange, but here's the part that really breaks Newton. In relativity, people moving differently don't just disagree about how much time passes. They disagree about which distant events are happening at the same time.",
"Roger Penrose made it vivid in 1989. Two people walk past each other on a street. One is strolling towards the Andromeda galaxy, two and a half million light-years away. The other is walking away from it.",
"Work out which events on Andromeda are happening right now for each of them, and the answers differ by days. For one walker, a fleet over there has already launched. For the other, the decision to launch it hasn't been made yet. Same street, same instant, two different nows.",
"Neither of them is wrong. Relativity says there's no experiment that could pick out the true one. Which means the idea of one shared present moment across the whole universe, the thing Newton took for granted, has nothing in physics holding it up."]},
{"id":"t5","title":"The Block","card":"the whole film at once","paras":[
"On the twenty-first of September 1908, the mathematician Hermann " + MINK + " stood up in Cologne and told a room of scientists that space by itself, and time by itself, were doomed to fade away into mere shadows. A few months later he was dead, at forty-four. But the idea stuck.",
"Instead of a three-dimensional world changing over time, picture one four-dimensional block. Space and time woven together into spacetime. Every event that ever happens has its place in it. The dinosaurs, your birth, this sentence, the last star burning out.",
"Think of it like a film reel instead of a film playing. Every frame is already there on the reel. Nothing is moving through it. Each frame just sits next to the one before it.",
"Now combine that with the Andromeda problem. If what's happening right now over there depends on which way you walk, then events in someone else's present are in your future. Follow that logic, and the future starts to look just as real as the past. This view is called eternalism, and a lot of physicists and philosophers think relativity points straight at it."]},
{"id":"t6","title":"The Letter","card":"einstein, march 1955","paras":[
"In March 1955, Einstein's oldest friend, Michele " + BESSO + ", died in Switzerland. They'd known each other for more than fifty years. Einstein, in Princeton, wrote to the family.",
"Now he has gone a little ahead of me in leaving this strange world, he wrote. That means nothing. For us believing physicists, the separation between past, present and future has only the meaning of an illusion. A stubborn one.",
"Four weeks later, Einstein himself was dead. That letter is where the famous line comes from. It gets quoted as if he'd proved time doesn't exist.",
"But look at what it actually was. Not a paper. A letter of comfort to a grieving family, from a man near the end of his own life. If the block is real, " + BESSO + " didn't stop existing. He's still there, in his own stretch of spacetime. That's not a lab result. It's a physicist taking his own theory seriously when it mattered most."]},
{"id":"t7","title":"Gödel's Gift","card":"a birthday present with a loop in it","paras":[
"One of Einstein's closest companions in his last years was the logician Kurt " + GOD + ". Einstein once told a colleague that he went to his office at Princeton mainly for the privilege of walking home with " + GOD + ".",
"In 1949, for Einstein's seventieth birthday, " + GOD + " handed him a strange present. A new solution to Einstein's own equations. A rotating universe where paths through spacetime loop back on themselves. Travel far enough along one, and you arrive in your own past.",
"Our universe doesn't seem to rotate like that, and in 1992 Stephen Hawking argued that the laws of physics probably block real time machines. But " + GOD + "'s point wasn't about building one. If the equations allow a universe with no consistent order of before and after, he argued, then the passing of time can't be a basic feature of reality. It has to be something about how we see it.",
"Einstein admitted he'd been bothered by this question himself, back when he first built general relativity. He'd never managed to make it go away."]},
{"id":"t8","title":"The Arrow","card":"why you remember yesterday","paras":[
"Here's a strange fact. The basic laws of physics barely care which way time runs. Film two billiard balls colliding, play it backwards, and nothing looks wrong. So why does everything in your life only go one way?",
"The answer most physicists give is entropy. Disorder. Eggs break but don't unbreak. Ice melts in a drink but never un-melts. Coffee and milk mix and never separate. There are vastly more messy arrangements than tidy ones, so things drift towards mess.",
"That only works if the universe started out extremely tidy. Very low entropy, right at the beginning. The philosopher David Albert gave that assumption a name in 2000: the past hypothesis. Almost everything that gives time a direction traces back to it.",
"[pause] And this might be why it feels like time flows. Memories are records, and records can only form in the direction where entropy goes up. You remember the past and not the future because the past is the low-entropy end. The arrow isn't built into time. It's built into the mess."]},
{"id":"t9","title":"Your Now Is Late","card":"the present is a replay","paras":[
"And even the now you feel isn't really now. Light from the world takes time to reach your eyes, and your brain takes longer to process it. Every signal arrives a little late, and the different senses arrive at different speeds.",
"So the brain waits. In 2000, the neuroscientists David Eagleman and Terrence " + SEJ + " showed it with a simple illusion. A flash appears next to a moving ring, and people see the flash lagging behind the ring.",
"By changing what the ring did just after the flash, they found the brain was still collecting information for about eighty milliseconds afterwards, then deciding what you saw at the moment of the flash. They called it postdiction.",
"[pause] Your present moment is an edited replay, assembled a fraction of a second after the fact and stamped as now. It's not a window onto the universe's present. It's your brain's best summary of the very recent past."]},
{"id":"t10","title":"The Missing T","card":"the equation with no time","paras":[
"Then it gets weirder. In the 1960s, John Wheeler and Bryce " + DEW + " tried to apply quantum mechanics to the entire universe at once. The equation they ended up with, published by " + DEW + " in 1967, has a strange feature. There's no time in it.",
"Every other equation in physics tells you how something changes as time passes. This one describes the universe as a whole, and it just sits there. No before, no after. Physicists call this the problem of time, and it's still unsolved.",
"Some people took it literally. In 1999, the British physicist Julian Barbour published The End of Time, arguing that time doesn't exist at all. Only a vast collection of nows, each one complete, none of them flowing into the next.",
"The Italian physicist Carlo Rovelli argues something subtler in The Order of Time. Time isn't a basic ingredient of the universe. It emerges, the way temperature emerges from moving molecules. In 1994 he and the mathematician Alain " + CONNES + " proposed that the flow of time comes from heat and statistics. They call it the thermal time hypothesis."]},
{"id":"t11","title":"Time From Two Photons","card":"a tiny universe in turin","paras":[
"So how could a frozen universe ever look like it's moving? In 1983, the physicists Don Page and William " + WOOT + " came up with an answer. If part of the universe is entangled with the rest, then from the inside, things change. Only from the outside does the whole thing stand still.",
"In 2013, a team in Turin built a tiny version of it. Two entangled photons. One photon acted as a clock for the other.",
"Measured from the inside, using one photon as the clock, the other photon changed over time. Measured from the outside, looking at both photons together, nothing changed at all.",
"Two photons aren't a universe, and the team said so. It was an illustration, not proof that this is where our time comes from. But it showed the idea isn't just maths on paper. Time can come out of a system that, viewed as a whole, doesn't change."]},
{"id":"t12","title":"What Most Videos Miss","card":"measured, not missing","paras":[
"Now, this is where most videos about this go off the rails. They take all of this and conclude: time is an illusion, nothing is real, the clock on your wall is lying. That's not what the physics says.",
"Time is one of the most precisely measured things in science. Those clocks on the planes, the satellites, the strontium atoms. You can't measure something to eighteen decimal places and then say it doesn't exist.",
"What's actually in question is narrower and stranger. First, whether there's one universal now. Relativity says there isn't. Second, whether time flows, or whether flowing is something our brains add. Third, whether time is a basic ingredient of the universe, or something that emerges from deeper stuff. That's still open.",
"And the block universe itself is an interpretation, not an experimental result. Relativity proved that simultaneity is relative. The jump from there to the future already exists is a philosophical argument, and philosophers have been pushing back on it since the late 1960s."]},
{"id":"t13","title":"The Pushback","card":"the case for a real now","paras":[
"Not everyone buys the block. The physicist Lee Smolin argues the opposite in Time Reborn, from 2013. He thinks time is real, maybe the most fundamental thing there is, and that even the laws of physics might change over time.",
"The cosmologist George Ellis defends what he calls an evolving block universe. The past is real and fixed. The future genuinely isn't there yet. And the present is the edge where possibilities become facts, growing like a crystal. It's a modern version of an idea the philosopher C. D. Broad put forward in 1923.",
"Nobody has an experiment that settles this, and nobody has a working theory of quantum gravity. Professional philosophers are still split between the block, the growing block, and the view that only the present exists. It's one of the deepest open questions there is."]},
{"id":"t14","title":"Living in the Block","card":"what that means for you","paras":[
"So does time exist? Clocks are real, ageing is real, and the order of cause and effect is real. What may not be real is a single cosmic now sweeping through everything, and the idea that the past disappears once it's over.",
"And if the block picture is right, that's a strange kind of comfort. Every moment you've lived is still there. The best day you ever had didn't vanish. It's a permanent part of the shape of the universe. That's the comfort Einstein offered " + BESSO + "'s family.",
"The arrow still points one way for you, though. You remember the past and act on the future. That's the only direction in which anything you do can make a difference. So whatever time turns out to be, the practical advice doesn't change.",
"[pause] The past is fixed, and maybe it lasts for ever. The rest of it you still get to write."]},
]
if __name__ == "__main__":
    json.dump({"title": TITLE, "chapters": CH}, open("/home/claude/v5/v5_script.json", "w"), ensure_ascii=False, indent=1)
    tw = tc = 0; cards = set()
    for c in CH:
        t = "\n\n".join(c["paras"]); open(f"/home/claude/v5/p_{c['id']}.txt", "w").write(t)
        sp = re.sub(r"/[^/]+/", "X", re.sub(r"\[[^\]]*\]", "", t)); w = len(sp.split()); tw += w; tc += len(t)
        mx = max(len(re.sub(r"/[^/]+/", "X", p).split()) for p in c["paras"])
        assert c["card"] not in cards; cards.add(c["card"])
        print(c["id"], c["title"], len(c["paras"]), "paras", w, "words", len(t), "chars", "longest para", mx)
    print("TOTAL", tw, "words", tc, "chars ->", round(tw / 142, 1), "min finished video at 142 wpm;", sum(len(c["paras"]) for c in CH), "scenes")

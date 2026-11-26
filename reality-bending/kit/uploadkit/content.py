# Upload packs for The Transurfer, videos 1-5. One source for the click-to-copy kit page and the markdown copies in the repo.
# Chapter times are the chapter-card start times from each video's final timeline (layout*.json), rounded down to the second.
import json, os

ABOUT = ("ABOUT THE CHANNEL\n"
         "The Transurfer explains the strangest ideas about reality, and says plainly which parts are physics, "
         "which are still argued over, and which are a model for living. Research, script and animation by The Transurfer. "
         "Narrated with an AI voice.")

def chapters(rows):
    return "\n".join(f"{t} {name}" for t, name in rows)

V = []

# ---------------------------------------------------------------- VIDEO 1
c1 = [("00:00", "Intro"),
      ("01:11", "The Space of Variants: every possible life, already on file"),
      ("02:54", "Importance: why gripping harder pushes it away"),
      ("04:44", "Pendulums: who's feeding on your attention"),
      ("07:07", "Frailing: what happens when you stop taking"),
      ("09:43", "The Mirror: the world answers late"),
      ("11:07", "Outer Intention: choosing, not chasing"),
      ("13:13", "Slides: the pictures playing behind your eyes"),
      ("14:58", "Dreams: where Zeland says you go at night"),
      ("17:08", "The Flow: stop rowing upstream"),
      ("18:45", "The Film: waking up inside the movie"),
      ("21:17", "Where People Get It Wrong: five ways to break the model"),
      ("23:35", "One Problem, Start to Finish: every tool on one real situation"),
      ("26:12", "Your Goal, Your Door: the life that feels like a holiday"),
      ("28:05", "Seven Days: an experiment you can actually run"),
      ("30:08", "So... Is Any of This Real? A model, not physics")]
d1 = f"""Reality Transurfing says you don't have to fight for the life you want. You choose it. Here's the whole model, explained properly, with an honest answer on whether any of it is real.

Vadim Zeland's Reality Transurfing books have been published in more than 20 countries. They describe a "space of variants" that holds every possible version of your life, and you as someone who can move between them. In 31 minutes we go through every idea in the model: importance, pendulums, frailing, the mirror, outer intention, slides, dreams, the flow, and your goal and your door. Then we run all of it on one real problem, and finish with a seven-day experiment you can try yourself.

BEFORE YOU WATCH
Reality Transurfing is a self-help model, not physics. Nothing in it has been shown by science, and if anyone tells you it's quantum and scientifically proven, they're selling you something. Treat it as a way of thinking you can test on your own life. Nothing here is medical, psychological or financial advice.

CHAPTERS
{chapters(c1)}

FURTHER READING
Vadim Zeland's official site: https://zelands.com/

{ABOUT}

Independent channel. Not affiliated with Vadim Zeland or the official Reality Transurfing project.

#RealityTransurfing #VadimZeland #Manifestation"""
V.append(dict(
    id="v1", short="Bend Reality", name="How You Can Bend Reality (No, Seriously)", length="31:40", slot="Week 4",
    file="How_You_Can_Bend_Reality_No_Seriously_MASTER_1440p.mp4",
    file_note="The 1440p master you joined from the two GitHub halves. It should be exactly 2,547,272,187 bytes; if it isn't, the join went wrong.",
    srt="How_You_Can_Bend_Reality.srt",
    titles=[("A", "How You Can Bend Reality (No, Seriously)", "The channel's own format. Put this in the Title box."),
            ("B", "Reality Transurfing, Explained Properly", "The search title: the words people type."),
            ("C", "The Russian Book That Says You Can Choose Your Reality", "The story title: curiosity about the source.")],
    spares=["Stop Chasing What You Want: Reality Transurfing Explained", "Every Idea in Reality Transurfing, in 31 Minutes"],
    thumb_prefix="V1_BendReality_", picks=[4, 3, 7],
    thumb_names=["Reality Bends", "Choose Your Reality", "It Feeds On You", "Want It Less", "Jump Timelines", "Reality Is A Mirror", "Stop Chasing", "It Already Exists", "No, Seriously", "Wanting / Choosing"],
    description=d1, chapters=chapters(c1),
    tags="reality transurfing, vadim zeland, transurfing explained, reality transurfing explained, space of variants, pendulums, importance, outer intention, inner intention, slides, frailing, manifestation, law of attraction, how to manifest, mindset, self improvement, bend reality, choose your reality, the transurfer",
    pinned="Which one would you actually try first: lowering importance, dropping a pendulum, or the seven-day experiment from the last chapter? If you run the seven days, come back and tell us what happened.",
    card=("01:11", "Video 2, Every Version of You Already Exists", "The real physics behind parallel versions of you", "Video 2 is live first, so add it at upload."),
    endscreen="Video 2 + Subscribe.",
))

# ---------------------------------------------------------------- VIDEO 2
c2 = [("00:00", "Intro"),
      ("01:33", "The Experiment: where the weirdness starts"),
      ("03:49", "The Cat: the question physics dodged"),
      ("05:38", "The Idea: what if nothing collapses?"),
      ("07:38", "The Man: the physicist who walked away"),
      ("09:56", "The Branches: why you never feel the split"),
      ("11:53", "The Count: more of you than you could ever count"),
      ("13:22", "The Other Multiverses: one of four kinds"),
      ("16:23", "The Choice: the honest twist"),
      ("18:51", "The Problems: why most physicists aren't sold"),
      ("21:10", "Can We Test It? Putting bigger things in two places"),
      ("24:06", "The Immortal: the test only you could pass"),
      ("27:22", "The Chip: the headline that went viral"),
      ("29:12", "This Branch: the only one you get to live in")]
d2 = f"""Many-worlds is one of the most serious, and most unsettling, ideas in physics: every version of you that could exist, does. Here's what it actually says, where most videos get it wrong, and why most physicists still aren't sold.

In the 1950s a Princeton graduate student named Hugh Everett asked a simple question: what if the quantum wave never collapses? His answer was a universe that keeps branching, and soon after he walked away from physics for a job at the Pentagon. In 31 minutes: the double-slit experiment, Schrödinger's cat, Everett's idea and the man behind it, why you never feel the split, how many of you there might be, the other kinds of multiverse, the honest twist about your choices, the experiments that could test it, quantum immortality, and the quantum-chip headline that went viral.

BEFORE YOU WATCH
Many-worlds is an interpretation of quantum mechanics, not a proven fact. In a 2025 Nature survey of more than 1,100 researchers, 15% favoured it and 36% favoured the Copenhagen view; "The Problems" chapter covers why. Quantum immortality, in "The Immortal" chapter, is a thought experiment, never something anyone should try to test. If you're going through a hard time, free and confidential support is available in your country at https://findahelpline.com

CHAPTERS
{chapters(c2)}

SOURCES
Everett's thesis and its history (Princeton University Press): https://beckassets.blob.core.windows.net/product/readingsample/10291691/9780691145075_firstchapter_005.pdf
APS News on Everett, May 2009: https://www.aps.org/publications/apsnews/200905/physicshistory.cfm
Nature's 2025 survey, reported by The Quantum Insider: https://thequantuminsider.com/2025/08/02/a-century-into-quantum-mechanics-physicists-still-cant-agree-what-it-means-nature-survey-shows/
Tegmark, Parallel Universes (2003): https://arxiv.org/abs/astro-ph/0302131
University of Vienna, molecules of 2,000 atoms in two places at once: https://quantum.univie.ac.at/news/details-news/news/2000-molecules-exist-at-two-places-at-once/
Scientific American, the biggest Schrödinger's cat yet (ETH Zurich, 2023): https://www.scientificamerican.com/article/physicists-create-biggest-ever-schroedingers-cat/
Quanta Magazine on testing collapse theories (2022): https://www.quantamagazine.org/physics-experiments-spell-doom-for-quantum-collapse-theory-20221020/
Google's Willow chip and the multiverse claim (PostQuantum): https://postquantum.com/quantum-computing/willow-multiverse-claim/
Quantum suicide and immortality (Wikipedia): https://en.wikipedia.org/wiki/Quantum_suicide_and_immortality

{ABOUT}

#ManyWorlds #QuantumPhysics #Multiverse"""
V.append(dict(
    id="v2", short="Every Version", name="Every Version of You Already Exists (No, Seriously)", length="31:30", slot="Week 3",
    file="Every_Version_of_You_Already_Exists_No_Seriously_NEON_MASTER_1440p.mp4",
    file_note="Upload the Neon 2 1440p master: one file (1.80 GB), on GitHub in the masters branch, folder video2/. The 1080p copy is for watching.",
    srt="Every_Version_of_You_Already_Exists.srt",
    titles=[("A", "Every Version of You Already Exists (No, Seriously)", "The channel's own format. Put this in the Title box."),
            ("B", "The Many-Worlds Interpretation, Explained Properly", "The search title."),
            ("C", "Why Some Physicists Think There Are Countless Copies of You", "The curiosity title, with the honest hedge in it.")],
    spares=["Did Google's Quantum Chip Prove the Multiverse?", "Is There Another You? Many Worlds, Explained"],
    thumb_prefix="V2_EveryVersion_", picks=[1, 3, 5],
    thumb_names=["You Just Split", "Which One Are You?", "Alive And Dead", "Through Both", "The One That Survives", "Both Happened", "How Many Of You?", "Did A Chip Prove It?", "The Other You", "Worlds Next Door"],
    description=d2, chapters=chapters(c2),
    tags="many worlds interpretation, many worlds theory, multiverse, parallel universes, hugh everett, quantum mechanics explained, quantum physics, schrodinger's cat, double slit experiment, wave function collapse, decoherence, quantum immortality, max tegmark, google willow, is there another me, physics explained, the transurfer",
    pinned="Quick question: if every version of you really exists, would it change how you live this one? Tell us in the replies.",
    card=("16:23", "Video 1, How You Can Bend Reality", "The self-help model built on parallel lives", "Add this once Video 1 is live (week 4)."),
    endscreen="Video 3 + Subscribe.",
))

# ---------------------------------------------------------------- VIDEO 3
c3 = [("00:00", "Intro"),
      ("00:57", "The Dark Room: what your brain actually gets"),
      ("02:22", "The Gaps: the holes you never notice"),
      ("03:42", "The Bottleneck: a billion in, ten out"),
      ("05:02", "The Guess: seeing from the inside out"),
      ("06:38", "The Delay: you live slightly in the past"),
      ("08:00", "The Shadow: illusions you can't switch off"),
      ("09:24", "The Dress: the day the internet split"),
      ("10:42", "The Body: the hand that isn't yours"),
      ("12:07", "The Inside: the same trick, pointed inward"),
      ("13:32", "Off the Leash: when the guess runs free"),
      ("15:07", "The Catch: what this does not mean"),
      ("16:24", "The Problems: why it isn't settled"),
      ("17:42", "This Guess: living inside the model")]
d3 = f"""Everything you're seeing right now is your brain's best guess. Here's how perception really works, from the hole in your eye to the dress that split the internet, and why some neuroscientists compare it to a controlled hallucination.

Your eyes don't stream the world into your head. Your brain sits in the dark, receives noisy electrical signals, and predicts the rest. In 19 minutes: what your brain actually receives, the gaps it fills in, a bottleneck of about ten bits per second, predictive processing, why you live slightly in the past, illusions you can't switch off, the dress, the rubber hand, how the same trick runs your body, what happens when the guess runs free, and what all of this does not mean.

BEFORE YOU WATCH
Predictive processing is a leading theory in neuroscience, not settled science; "The Problems" chapter covers the open questions. And "your brain builds what you see" does not mean nothing is out there; "The Catch" chapter explains why. This video is for education, not diagnosis. If you're seeing or hearing things that worry you, talk to a doctor.

CHAPTERS
{chapters(c3)}

SOURCES
Zheng and Meister on the 10-bits-per-second bottleneck (Neuron, 2024): https://arxiv.org/abs/2408.10234v2
Caltech's summary of that paper: https://www.bbe.caltech.edu/news/thinking-slowly-the-paradoxical-slowness-of-human-behavior
How little of the visual relay comes from the eyes (Alitto and colleagues, 2019): https://pmc.ncbi.nlm.nih.gov/articles/PMC6129230
The blind spot (Wikipedia): https://en.wikipedia.org/wiki/Blind_spot_(vision)
The dress study of 13,000+ people (NYU, 2017): https://www.eurekalert.org/news-releases/519788
Charles Bonnet syndrome in 1 in 5 people with sight loss: https://lowvision.preventblindness.org/large-study-shows-1-in-5-people-with-vision-loss-experience-hallucinations/
The hollow-mask illusion and schizophrenia (UCL, 2009): https://www.ucl.ac.uk/news/2009/apr/hollow-mask-illusion-fails-fool-schizophrenia-patients

{ABOUT}

#Neuroscience #Perception #OpticalIllusion"""
V.append(dict(
    id="v3", short="Hallucinating", name="You're Hallucinating Reality Right Now (No, Seriously)", length="19:02", slot="Week 2",
    file="Youre_Hallucinating_Reality_Right_Now_No_Seriously_NEON_MASTER_1440p.mp4",
    file_note="Upload the Neon 2 1440p master: one file (1.56 GB), on GitHub in the masters branch, folder video3/. The 1080p copy is for watching.",
    srt="Youre_Hallucinating_Reality_Right_Now.srt",
    titles=[("A", "You're Hallucinating Reality Right Now (No, Seriously)", "The channel's own format. Put this in the Title box."),
            ("B", "Your Brain Isn't Seeing the World. It's Predicting It.", "The idea in one line."),
            ("C", "How Your Brain Builds What You See (Predictive Processing, Explained)", "The search title.")],
    spares=["Why You Can't Trust Your Own Eyes", "The Hole in Your Eye, the Dress and the Fake Hand"],
    thumb_prefix="V3_Hallucinating_", picks=[4, 8, 1],
    thumb_names=["You're Not Seeing This", "Locked In The Dark", "Same Dress", "Same Grey", "You Missed It", "Not Your Hand", "You Run On 10 Bits", "A Hole In Your Eye", "You Live In The Past", "It's All In Here"],
    description=d3, chapters=chapters(c3),
    tags="predictive processing, controlled hallucination, how the brain sees, perception, neuroscience explained, anil seth, blind spot, the dress, optical illusions, rubber hand illusion, hollow mask illusion, charles bonnet syndrome, how vision works, brain prediction, consciousness, is reality real, the transurfer",
    pinned="Try this: close your left eye, stare at one point, and slowly slide your thumb out to the right. About 15 degrees out, part of it disappears. That's the hole in your eye your brain has been painting over your whole life. Found yours?",
    card=("17:42", "Video 4, You Might Be Living in a Simulation", "What if the model runs on someone else's computer?", "Video 4 is live first, so add it at upload."),
    endscreen="Video 4 + Subscribe.",
))

V.append(dict(
    id="v4", short="Simulation", name="You Might Be Living in a Simulation (No, Seriously)", length="19:54", slot="Week 1",
    file="You_Might_Be_Living_in_a_Simulation_No_Seriously_NEON_MASTER_1440p.mp4",
    file_note="Upload the Neon 2 1440p master. It's on GitHub (masters branch, folder video4/) in two parts: download both and join them with the one line in that folder's README. The 1080p copy in the chat is for watching.",
    srt="You_Might_Be_Living_in_a_Simulation.srt",
    titles=[("A", "You Might Be Living in a Simulation (No, Seriously)", "The channel's own format. Put this in the Title box."),
            ("B", "Are We Living in a Simulation? What the Physics Actually Says", "The search title, in the words people type."),
            ("C", "Physicists Tried to Prove We're Not in a Simulation. It Didn't Work.", "The story title: the October 2025 'proof' and why it doesn't hold.")],
    spares=["Musk Says It's 1 in Billions. Philosophers Say 1 in 4.", "The Simulation Argument, Explained Properly"],
    thumb_prefix="V4_Simulation_", picks=[1, 2, 7],
    thumb_names=["This Isn't Real", "1 In Billions", "Pick A Door", "Reality Has Pixels?", "Copies Of You", "Proven Impossible?", "Who's Running This?", "It Never Ends", "Base Reality?", "1 In 4 Chance"],
    description=(
        "Are we living in a computer simulation? Elon Musk put the odds that we're not at one in billions. Here's what the argument really says, and what physics has found.\n\n"
        "In 20 minutes: the idea's 2,300-year history, Nick Bostrom's three doors, why the counting step makes the odds lean one way, whether a computer can feel anything, "
        "how close we are to running one ourselves, the \"glitches\" people point to (and the observer-effect myth), the simulation running in your own skull, "
        "the 2012 test that looked for the universe's pixels, what it would cost to run you, the 2025 \"proof\" that went around the world, "
        "the physicist hunting for the code, universes simulating each other in loops, and the question science can't close.\n\n"
        "BEFORE YOU WATCH\n"
        "The simulation hypothesis is a philosophical argument, not established physics. No experiment has found evidence for it or against it. "
        "The philosophers who take it most seriously put it at roughly 20% (Bostrom) to 25% (Chalmers), not Musk's near-certainty. "
        "The October 2025 paper claiming to prove we can't be simulated is disputed; \"The Proof\" chapter explains why.\n\n"
        "CHAPTERS\n" + chapters([
            ("00:00", "Intro"), ("01:11", "The Dream: older than computers"), ("02:21", "The Argument: three doors, no way around them"),
            ("03:54", "The Numbers: why the odds lean one way"), ("05:21", "The Mind: can a computer feel anything?"),
            ("06:39", "How Close We Are: what we can already fake"), ("07:46", "The Glitches: the clues people point to"),
            ("09:17", "The Render: the simulation in your skull"), ("10:18", "The Grid: looking for the pixels"),
            ("11:34", "The Bill: what it would cost to run you"), ("12:59", "The Proof: the headline that went around the world"),
            ("14:44", "The Believer: the physicist hunting for the code"), ("15:53", "The Loop: universes all the way down"),
            ("17:19", "The Limit: the question science can't close"), ("18:42", "This Level: the only one you get to play")]) + "\n\n"
        "SOURCES\n"
        "Bostrom, \"Are You Living in a Computer Simulation?\" (Philosophical Quarterly, 2003): https://simulation-argument.com/simulation.pdf\n"
        "Musk at Code Conference 2016: https://m.washingtontimes.com/news/2016/jun/2/elon-musk-spacex-ceo-one-in-billions-chance-humans/\n"
        "Bostrom ~20% and Chalmers ~25%: https://simulation-argument.com/pdf/harris-the-simulation-argument-reconsidered.pdf\n"
        "Beane, Davoudi and Savage, \"Constraints on the Universe as a Numerical Simulation\" (2012): https://arxiv.org/abs/1210.1847\n"
        "Vazza, astrophysical constraints on the simulation hypothesis (Frontiers in Physics, 2025): https://www.frontiersin.org/journals/physics/articles/10.3389/fphy.2025.1561873/full\n"
        "Faizal, Krauss, Shabir and Marino on undecidability (2025): https://arxiv.org/abs/2507.22950\n"
        "Redden, \"Provability vs. Execution\" (the Game of Life critique): https://arxiv.org/abs/2512.11807\n"
        "Vopson, the second law of infodynamics (AIP Advances, 2023): https://phys.org/news/2023-10-law-physics-idea-simulation.html\n"
        "Wolpert's framework for universes simulating universes (Santa Fe Institute, 2025): https://santafe.edu/news-center/news/new-mathematical-framework-reshapes-debate-over-simulation-hypothesis\n"
        "Hossenfelder, \"The Simulation Hypothesis is Pseudoscience\": https://bigthink.com/thinking/why-the-simulation-hypothesis-is-pseudoscience/\n"
        "Chalmers, \"Taking the simulation hypothesis seriously\": https://consc.net/papers/simserious.pdf\n\n"
        + ABOUT + "\n\n#SimulationTheory #Physics #Philosophy"),
    chapters=chapters([
        ("00:00", "Intro"), ("01:11", "The Dream: older than computers"), ("02:21", "The Argument: three doors, no way around them"),
        ("03:54", "The Numbers: why the odds lean one way"), ("05:21", "The Mind: can a computer feel anything?"),
        ("06:39", "How Close We Are: what we can already fake"), ("07:46", "The Glitches: the clues people point to"),
        ("09:17", "The Render: the simulation in your skull"), ("10:18", "The Grid: looking for the pixels"),
        ("11:34", "The Bill: what it would cost to run you"), ("12:59", "The Proof: the headline that went around the world"),
        ("14:44", "The Believer: the physicist hunting for the code"), ("15:53", "The Loop: universes all the way down"),
        ("17:19", "The Limit: the question science can't close"), ("18:42", "This Level: the only one you get to play")]),
    tags="simulation hypothesis, simulation theory, are we living in a simulation, simulation argument, nick bostrom, elon musk simulation, base reality, are we in the matrix, physics explained, philosophy explained, consciousness, david chalmers, observer effect, planck length, godel incompleteness, game of life, sabine hossenfelder, is reality real, the transurfer",
    pinned="Say it turned out tomorrow that this is a simulation. Chalmers says a simulated table is still a table, and Bostrom says live normally. Would you change anything about how you live? What's the first thing?",
    card=("09:17", "Video 3, You're Hallucinating Reality Right Now", "The simulation running in your own skull", "Add this once Video 3 is live (week 2)."),
    endscreen="\"Best for viewer\" + Subscribe until Video 3 is live, then Video 3 + Subscribe.",
))

# ---------------------------------------------------------------- VIDEO 5
c5 = [("00:00", "Intro"), ("01:01", "The Feeling: the thing everyone knows"), ("01:57", "Newton's River: one clock for everything"),
      ("02:55", "Clocks That Disagree: tested on a passenger jet"), ("04:31", "No Universal Now: the problem with right now"),
      ("05:42", "The Block: the whole film at once"), ("07:05", "The Letter: Einstein, March 1955"),
      ("08:14", "Gödel's Gift: a birthday present with a loop in it"), ("09:28", "The Arrow: why you remember yesterday"),
      ("10:45", "Your Now Is Late: the present is a replay"), ("11:49", "The Missing T: the equation with no time"),
      ("13:13", "Time From Two Photons: a tiny universe in Turin"), ("14:17", "What Most Videos Miss: measured, not missing"),
      ("15:32", "The Pushback: the case for a real now"), ("16:35", "Living in the Block: what that means for you")]
V.append(dict(
    id="v5", short="Time", name="Time Doesn't Actually Exist (No, Seriously)", length="17:40", slot="Week 5",
    file="Time_Doesnt_Actually_Exist_No_Seriously_NEON_MASTER_1440p.mp4",
    file_note="Upload the 1440p master (on GitHub, masters branch, folder video5/). The 1080p copy in the chat is for watching.",
    srt="Time_Doesnt_Actually_Exist.srt",
    titles=[("A", "Time Doesn't Actually Exist (No, Seriously)", "The channel's own format. Put this in the Title box."),
            ("B", "Does Time Really Exist? What Physics Actually Says", "The search title, in the words people type."),
            ("C", "Einstein Called Time an Illusion. Here's What He Actually Meant.", "The story title: the 1955 letter and what it was really for.")],
    spares=["Why Physics Has No 'Now'", "The Block Universe, Explained Properly"],
    thumb_prefix="V5_TimeDoesntExist_", picks=[1, 2, 6],
    thumb_names=["The Past Never Left?", "Clocks Disagree", "No Shared Now", "A Stubborn Illusion", "Where Did Time Go?", "Your Life, All At Once", "Meet Your Past Self?", "Your Now Is Late", "Why Only Forward?", "A Frozen Universe"],
    description=(
        "Does time actually exist? Einstein called the line between past, present and future an illusion. Here's what physics really says, and what it doesn't.\n\n"
        "In 18 minutes: Augustine's question, Newton's one clock for everything, the 1971 flights that carried atomic clocks around the world, the GPS correction your phone relies on, "
        "clocks a millimetre apart ticking at different rates, why relativity has no shared \"now\", Minkowski's block universe, Einstein's 1955 letter to his friend's family, "
        "Gödel's birthday present with a loop in it, entropy and the arrow of time, why your brain's \"now\" is a replay, the equation with no time in it, "
        "the 2013 experiment that got time out of two photons, the part most videos get wrong, and the physicists who think time is the most real thing there is.\n\n"
        "BEFORE YOU WATCH\n"
        "Clocks running at different rates is measured physics: it has been tested on planes, satellites and atomic clocks. "
        "The block universe, where the future already exists, is an interpretation, not an experimental result. "
        "In the 2020 PhilPapers Survey of professional philosophers, 39.9% favoured eternalism (the block view) and 18.4% presentism (only the present exists); the rest chose the growing block or another answer. "
        "There is no accepted theory of quantum gravity, so the question is still open.\n\n"
        "CHAPTERS\n" + chapters(c5) + "\n\n"
        "SOURCES\n"
        "Einstein's March 1955 letter to the Besso family: https://quoteinvestigator.com/2024/03/18/stubborn-illusion/\n"
        "Hafele-Keating, around-the-world atomic clocks (Science, 1972): https://hyperphysics.gsu.edu/hbase/Relativ/airtim.html\n"
        "GPS relativity corrections: https://www.astronomy.ohio-state.edu/pogge.1/Ast162/Unit5/gps\n"
        "JILA 2022, time dilation across a millimetre of atoms (Nature 602, 420): https://jila.colorado.edu/bibcite/reference/12594\n"
        "The Andromeda paradox (Rietdijk, Putnam, Penrose): https://en.wikipedia.org/wiki/Rietdijk%E2%80%93Putnam_argument\n"
        "Gödel's rotating universe (Ellis, GRG): https://users.camk.edu.pl/akr/godeledibio.grg.pdf\n"
        "Einstein and Gödel's walks: https://www.discovermagazine.com/the-sciences/einstein-and-goedel\n"
        "The past hypothesis: https://en.wikipedia.org/wiki/Past_hypothesis\n"
        "Eagleman and Sejnowski on postdiction (Salk Institute): https://www.salk.edu/news-release/we-live-in-the-past-salk-scientists-discover/\n"
        "Moreva et al., time from entanglement (Turin, 2013): https://arxiv.org/abs/1310.4691\n"
        "Connes and Rovelli, the thermal time hypothesis (1994): https://arxiv.org/abs/gr-qc/9406019\n"
        "Ellis, the evolving block universe: https://arxiv.org/abs/1208.2611v4\n"
        "2020 PhilPapers Survey: https://survey2020.philpeople.org/survey/design/questions\n\n"
        + ABOUT + "\n\n#Time #Physics #Einstein"),
    chapters=chapters(c5),
    tags="does time exist, is time an illusion, block universe, eternalism, einstein time illusion, theory of relativity, time dilation, arrow of time, entropy, wheeler dewitt equation, problem of time, carlo rovelli, julian barbour, kurt godel, hafele keating, gps relativity, physics explained, philosophy of time, the transurfer",
    pinned="If the block picture is right, every moment you've lived is still there. Which one day of your life would you most want to be permanent?",
    card=("10:45", "Video 3, You're Hallucinating Reality Right Now", "Your brain builds the present from predictions", "Add this once Video 3 is live."),
    endscreen="Video 2 (Every Version of You) + Subscribe.",
))

CHANNEL = dict(
    description=open('/home/claude/video-assets/reality-bending/brand/description.txt').read().rstrip('\n'),
    keywords=open('/home/claude/video-assets/reality-bending/brand/keywords.txt').read(),
)

if __name__ == '__main__':
    import re
    for v in V:
        assert len(v['description']) <= 5000
        assert len(v['tags']) <= 500
        rows = v['chapters'].split('\n'); ts = [int(r[:2]) * 60 + int(r[3:5]) for r in rows]
        assert ts[0] == 0 and all(b - a >= 10 for a, b in zip(ts, ts[1:])) and len(ts) >= 3
        for k, t, _ in v['titles']: assert len(t) <= 100, t
        print(v['id'], 'description', len(v['description']), '/5000 | first 150:', repr(v['description'][:150]))
        print('   tags', len(v['tags']), '/500 | titles', [len(t) for _, t, _ in v['titles']], '| spares', [len(s) for s in v['spares']], '| chapters', len(ts), 'shortest', min(b - a for a, b in zip(ts, ts[1:])), 's')
    print('channel description', len(CHANNEL['description']), 'keywords', len(CHANNEL['keywords']))
    json.dump(dict(videos=sorted(V, key=lambda v: int(v['slot'].split()[1])), channel=CHANNEL), open('/home/claude/uploadkit/data.json', 'w'), ensure_ascii=False)

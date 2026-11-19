# How You Can Bend Reality (No, Seriously) — narration script
# Each chapter = one ElevenLabs generation. Each paragraph = one visual scene.
# /zɛˈlɑnd/ is the IPA pronunciation fix for "Zeland" (same as the approved audition).
import json, re

Z = "/zɛˈlɑnd/"
Zs = "/zɛˈlɑndz/"

INTRO = {  # reused: Declan's approved audition take (generation r53LZwM4jG7955Xg7WZb)
 "id": "intro", "title": None, "card": None,
 "paras": [
  "Right now, there's a version of you that already has the life you keep daydreaming about. Same face. Same name. Same questionable sleep schedule.",
  "The only real difference? That version of you stopped trying so hard to get there. I know. That sounds like something off a fridge magnet.",
  "But stick with me — because in the mid-2000s, a Russian author named Vadim Zeland published a series of books that turned this exact idea into a full system. Rules. Mechanics. And some very strange vocabulary... pendulums, the space of variants, importance, outer intention.",
  "He called it Reality Transurfing — and it's had a cult following ever since. So in this video, we're breaking the whole thing down. How it says reality is put together. Why the harder you chase something, the faster it seems to run. And the specific moves Zeland says you can use to shift your life onto a different track.",
  "No crystals. No vision boards. Just the model. Let's get into it.",
 ]}

CH = [
{"id":"c1","title":"The Space of Variants","card":"every possible life, already on file",
 "paras":[
  "Okay. Picture the biggest library you can imagine. Except every shelf holds a version of your life. The one where you took the job. The one where you didn't. The one where you sent that text at 2am... and the one where you, wisely, did not.",
  f"{Z} calls this the space of variants. In his model, it's an information field that holds every possible event. Past, present, future. All of it already written — the way a film is already on the reel before anyone presses play.",
  "Similar versions line up into what he calls life lines. Tracks where things tend to go a certain way. On one line, money is always tight. On another, opportunities keep landing in your lap. Same you. Different track.",
  f"[pause] So what decides which track you're on? According to {Z}... you. Your thoughts, your attitude, the way you react to things — they work like a signal. And whatever your signal is tuned to, that's the version that lights up and becomes your physical reality.",
  "Which means, in this model, you don't build the better life from scratch. It already exists. Your job is to select it — to move across to the track where it's already true. That's what Transurfing means. Surfing across the variants.",
  "[pause] So why isn't everyone just... picking the good track? Because, according to Zeland, most of us are actively pushing ourselves off it. And the main way we do that has a name.",
 ]},
{"id":"c2","title":"Importance","card":"why gripping harder pushes it away",
 "paras":[
  f"Importance. {Z} splits it in two. Internal importance is overvaluing yourself — your image, your status, the idea that you deserve something. External importance is overvaluing something outside you. The job. The deal. The person. This HAS to happen.",
  "Both create what he calls excess potential. Load something with way more significance than it really has, and you create tension — a bump on an otherwise flat surface. And nature doesn't like bumps. Wherever excess potential shows up, balancing forces show up to flatten it.",
  "[pause] And the cruel part? The easiest way to flatten your bump is usually to take the thing away from you.",
  "You've seen it. The date you desperately need to go well is the one where you trip over every sentence. The exam you treat as life or death is the one where your mind goes blank. The more you need the sale, the more the client can smell it.",
  "It runs in reverse, too. Fear is importance. Pour enough significance into what you dread, and Zeland says you're more likely to run straight into it.",
  "[pause] So... stop caring? No — and this is where people get Transurfing wrong. He's not asking you to want less. He's asking you to stop treating it like life or death. Want it. Go for it. But hold it lightly. It'd be great if it happens — and if it doesn't, there's another way.",
  "Lower the importance, and the balancing forces have nothing to fix. And here's the thing... a lot of that importance isn't even yours. It's being pumped into you.",
 ]},
{"id":"c3","title":"Pendulums","card":"who's feeding on your attention",
 "paras":[
  f"Whenever a group of people starts thinking in the same direction — the same idea, the same team, the same enemy — {Z} says they create a pendulum.",
  "It's an energy-information structure. Think of it as an invisible organism made of collective attention. Companies, political parties, movements, fandoms, crazes, pile-ons... all pendulums. And the more people feed one, the harder it swings.",
  "What it feeds on is your energy. The emotional kind. And it doesn't care whether you love it or hate it. Cheering for it feeds it. Raging against it? Also feeds it. As long as you're swinging in its rhythm, you're paying in.",
  "The hook is importance. Fear. Guilt. Outrage. You HAVE to see this. How can anyone think that? Act now, or lose everything. The second you bite, you're on the line.",
  f"[pause] And {Z} says the cost isn't just a bad mood. He calls it an induced transition. Get swept up in a wave of panic about some crisis, and you're not just reacting to it — you're tuning your signal to it. Bit by bit, you drift onto the life lines where that crisis is very much part of your life. You react, it pulls you closer, you react harder. A spiral.",
  "[pause] So how do you get off? Not by fighting. Fighting is just another way to give it energy. He gives two moves.",
  "One: drop out. Notice the hook, see it for what it is, and let it swing past without you. Not with clenched teeth. With genuine indifference. A pendulum that nobody pushes loses its swing.",
  "Two: extinguish it. It's expecting anger, or panic, or defensiveness — so give it something it can't use. Something unexpected. A little absurd, even. Someone tries to drag you into a fight, and you respond with good-natured curiosity. The swing doesn't land. The rhythm breaks.",
  "Either way, you stop being a battery. And all that energy you were leaking? It's yours again.",
 ]},
{"id":"c4","title":"The Mirror","card":"the world answers late",
 "paras":[
  f"Here's one of the most useful ideas in the whole system. {Z} describes the world as a dual mirror.",
  "It doesn't reflect your face. It reflects your attitude. Expect hostility, and you keep running into hostile people. Expect to be ignored, and you keep finding proof. Decide life is a struggle, and the mirror does what mirrors do. It agrees.",
  "[pause] But this mirror has a quirk. It reflects with a delay.",
  "And that's where everyone gets stuck. Something bad happens. You react: of course, this always happens to me. And a while later, the mirror hands you back exactly that. So you react again. Harder. You're glaring at a reflection... and getting angry that it's glaring back.",
  "The mirror just states the facts. So the move isn't to argue with what's in front of you — that reflection was set in motion a while ago. The move is to change the image you're holding up, and give the glass time to catch up.",
  "[pause] Most people try it for a day, see nothing change, and decide it doesn't work. But in this model, the delay is the whole point. You're not flipping a switch. You're changing the image... and waiting for the reflection.",
 ]},
{"id":"c5","title":"Outer Intention","card":"choosing, not chasing",
 "paras":[
  f"So if you're not supposed to force things... how does anything get done? This is {Zs} biggest distinction. Inner intention, versus outer intention.",
  "Inner intention is the one you know. Influence the world directly. Push. Grind. Control. I'll make this happen, whatever it takes. It works — a bit — on what's right in front of you. But it's exhausting, because you're pushing against the world, and the world pushes back.",
  "Outer intention is different. It's not the intention to change the world. It's the intention to choose. Instead of dragging a life line over to you, you shift yourself onto it — and let the world move toward you.",
  "[pause] And intention isn't desire. Desire is wishing and hoping. Intention is the plain determination to have, and to act. Think about raising your hand. You don't want it to go up. You don't hope. You just decide... and up it goes. No drama. No importance. That calm, matter-of-fact quality is what you're after.",
  f"But there's a catch. {Z} says outer intention only kicks in when two parts of you agree. The soul... and the mind.",
  "The mind is the planner. It weighs prestige, logic, what people will think. The soul is quieter. It speaks in feelings. And when the mind drags you toward something the soul doesn't want, you feel it as a heaviness. A low, nagging discomfort. He treats that as a signal — the soul saying no — and he says to take it seriously.",
  "[pause] When the two want the same thing, there's no tug of war inside you. Nothing scrambling your signal. And that's when, in his telling, things start lining up in ways you never could have planned. So how do you get them pointing the same way? You show them a picture.",
 ]},
{"id":"c6","title":"Slides","card":"the pictures playing behind your eyes",
 "paras":[
  "Yes, I said no vision boards. Stay with me. This is different.",
  f"{Z} says we're all running slides. A slide is a mental picture — of yourself, of other people — that you project onto reality. And most of them are distorted. Someone glances at you a second too long, and you're already running it: they think I'm weird. Nobody else can see the slide. But you're acting it out... and the mirror reflects it.",
  "[pause] Negative slides are the default. But if you can run those, you can run a good one on purpose. He calls it a target slide.",
  "It's a picture of the life you've chosen — with you already in it. Not a movie about someone else. You're inside the scene. What does the room look like? What does a normal Tuesday feel like, when this is just... ordinary?",
  "And you come back to it often. Not desperately — please, please let this happen is just importance again. Calmly. Like visiting a place you live. Over time, the slide stops feeling like a fantasy and starts feeling like home.",
  "[pause] There's a second half people skip, too. Zeland also has you visualize the process — not just the destination, but the step you're on right now. The email sent. The draft finished. The call made.",
  "The goal slide gives you direction. The process gives you movement. That's the real difference from a vision board. You don't stare at it and wait. You live in it... while you do the next thing.",
 ]},
{"id":"c7","title":"The Flow","card":"stop rowing upstream",
 "paras":[
  f"Once you've picked a direction, {Z} says the worst thing you can do is fight the current.",
  "In his model, events move like water. There's a flow of variants, and it naturally takes the path of least resistance. The trouble starts when your mind insists on its own route — every step locked in, every detour treated like a disaster.",
  "So his advice is: loosen your grip. Know where you're going. But stop micromanaging the how. Let things unfold, and look for the opening, instead of fighting the rock.",
  "[pause] Which leads to one of his most practical principles. Coordinating intention. In plain English: when something that looks negative happens, decide it's actually positive — and, in his model, that's how it'll turn out.",
  "Missed the train? Fine — something better's lining up. The deal fell through? Good. That one would've been a mess. It's not pretending everything is sunshine. It's choosing how you hold an event, because the mirror reflects whichever way you hold it.",
  "Remember the spiral? Bad event, bad reaction, worse event. This is how you break it at the very first link.",
  "[pause] And it works in the good direction, too. When something goes right, don't brace for the other shoe to drop. He talks about waves of fortune — good events tend to arrive in runs. Stay open, keep your signal steady, and ride it.",
 ]},
{"id":"c8","title":"Your Goal, Your Door","card":"the life that feels like a holiday",
 "paras":[
  f"Which still leaves the big question. Which track do you actually choose? {Zs} answer: your goal — and your door.",
  "And most people never find either, because they're chasing someone else's. The mind is great at picking goals. Prestigious ones. Sensible ones. The ones that impress people, or that everyone else seems to want. A lot of those are planted by pendulums. You chase them, you get there... and you feel nothing.",
  "Your goal, in his sense, is the thing your soul actually wants. He says it should make your life feel like one continuous holiday. Not a duty. Not a trophy. A life you'd be genuinely glad to wake up in.",
  "[pause] To find it, he says to drop the mind's questions. Is it realistic? How would I even do it? Would it impress anyone? Those questions kill goals before they're born. Instead, imagine actually living it — and notice. Does something in you light up? Or is there that heaviness?",
  "Your door is your way there. The path that genuinely fits you. The work that doesn't drain you. The thing where, when you're doing it, time disappears.",
  "[pause] And here's the part I find most interesting. Zeland says that when you go after your own goal, through your own door, the other things you want tend to come with it. Money. Recognition. The right people. Not as the goal — as side effects of being on your track.",
  "Most people chase the side effects and hope the meaning shows up later. He flips it. Go for the meaning, and the rest follows. [pause] Okay. That's the theory. Let's turn it into something you can actually test.",
 ]},
{"id":"c9","title":"Seven Days","card":"an experiment you can actually run",
 "paras":[
  "Here's a seven-day experiment. This isn't an official program — it's Zeland's ideas, turned into one small exercise a day.",
  "Day one. The importance audit. Write down the three things you're gripping hardest. For each one, write a lighter version. Not I don't care — just: I'd like this, and if it doesn't happen this way, there's another way.",
  "Day two. Pendulum spotting. Every time something hooks you — a headline, a comment, a group chat — just name it. Pendulum. Don't fight it. Don't argue with it. Notice it, and let it swing past.",
  "Day three. Extinguish one. Pick a reaction you always have — the argument, the defensiveness, the doom-scroll. Today, when the moment comes, do something lighter. Something unexpected.",
  "Day four. Catch the mirror. Listen for the commentary — typical, of course, this always happens. Every time you catch one, swap it for the reflection you'd actually want back.",
  "Day five. Coordinate everything. The queue. The late reply. The plan that fell apart. Each time: good, this is working out for me. Then actually look for how it might be.",
  "Day six. The soul check. Write a few goals and imagine living each one, properly. Cross out the heavy ones. Even the prestigious ones. Especially the prestigious ones.",
  "Day seven. The slide. Take the goal that survived. Five minutes, eyes closed, living inside it. Then picture the next step getting done — just the next one. And go do it for real.",
  "[pause] That's the week. At the end, be honest. Do you feel lighter? Are things moving a little more easily? Did you notice anything you'd normally miss? You don't have to believe a single thing to run the test.",
 ]},
{"id":"c10","title":"So... Is Any of This Real?","card":"a model, not physics",
 "paras":[
  "So — the elephant in the room. Is any of this... real?",
  "Honest answer: Reality Transurfing is not physics. Nobody has measured a pendulum. There's no experiment for the space of variants. And if someone tells you it's quantum and scientifically proven, they're selling you something.",
  "[pause] But maybe that's not the most useful question. A better one is: what happens if you live as if it were true?",
  "Look at what it actually asks you to do. Stop treating every outcome like life or death. Notice when something is feeding on your outrage. Stop arguing with what's already happened, and change how you show up next. Pick goals that are actually yours. Picture where you're going — and then take the next step.",
  "You don't need a cosmic library to see why that might make life go better. Less desperation. Less wasted energy. Clearer choices.",
  "[pause] Maybe there really is a space of variants. Maybe it's just a really good metaphor for how attention and attitude shape what you notice — and what you do. Either way, the instructions are the same.",
  "So run the seven days. Treat it like an experiment, not a religion. [pause] Somewhere out there, there's a version of you who already ran the test. Might as well go meet them.",
 ]},
]

def spoken(p):  # what the voice says, for word counts/alignment
    p = p.replace(Zs, "Zeland's").replace(Z, "Zeland")
    return re.sub(r"\[[^\]]*\]\s*", "", p).strip()

def prompt(ch):
    return "\n\n".join(ch["paras"])

if __name__ == "__main__":
    tw = tc = 0
    for ch in CH:
        w = sum(len(spoken(p).split()) for p in ch["paras"]); c = len(prompt(ch))
        tw += w; tc += c
        print(f"{ch['id']:4} {ch['title'][:26]:28} words {w:4}  chars {c:5}  ~{w/149*60:5.0f}s")
    print("NEW TOTAL words", tw, "chars", tc, f"~{tw/149:.1f} min + intro 1.1 min")
    json.dump({"intro": INTRO, "chapters": CH}, open("/home/claude/br/script20.json", "w"), ensure_ascii=False, indent=1)

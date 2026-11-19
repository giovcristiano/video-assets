import json, re
Z, Zs = "/zɛˈlɑnd/", "/zɛˈlɑndz/"
NEW = [
{"id":"c11","title":"Frailing","card":"what happens when you stop taking","paras":[
 "Pendulums aren't the only place your energy leaks. A lot of it leaks into other people. Zeland has a whole chapter on this, and he gives it a strange name. Frailing.",
 "The core of it is one line. Drop the intention to receive. Replace it with the intention to give. And, according to Zeland, you'll receive the very thing you gave up.",
 "Think about how most of us walk into a conversation. A job interview. A first date. A sales call. We're there to get something. Approval. A yes. To look impressive. And everyone can feel it. That's internal importance again — and it creates exactly the kind of tension that makes people pull back.",
 "[pause] Frailing flips the direction of your attention. Zeland's point is that people are mostly interested in themselves — so be interested in them, too. Sincerely. Stop trying to inflate your own significance, and start raising theirs. Ask the question. Remember the detail. Let them be the interesting one in the room.",
 "And here's the clever part. The moment your attention moves from yourself to the other person, your own importance starts to fade on its own. You stop performing. You get natural. And natural is magnetic.",
 "[pause] He's careful about one thing, though. This isn't a technique for working people. If it's fake — if you're nodding along while secretly running a script — people sense it, and it backfires. It has to be real interest. Not a trick.",
 "He pairs it with a rule that runs through all of Transurfing. Be yourself, and let others be themselves. Don't try to change other people. And don't try to change yourself to win their approval, either. Both are just inner intention — pushing on the world. Let people be who they are... and watch how differently they treat you.",
 "And if all of this sounds like the world simply handing back whatever you put out... that's not an accident. Because Zeland has a name for that, too."]},
{"id":"c12","title":"Dreams","card":"where Zeland says you go at night","paras":[
 "And speaking of pictures in your head — Zeland has an even stranger take on the ones you see at night.",
 "Most explanations say dreams are your brain making stuff up. Replaying the day. Shuffling memories. Zeland disagrees. In his model, a dream is the soul taking a flight through the space of variants. He says the mind doesn't invent dreams. It actually sees them.",
 "Which would mean that when you dream about a place you've never been, or a version of your life that never happened... you're glimpsing a real sector of that library. Just one that never got lit up.",
 "[pause] He goes further. He says the raw material for scientific discoveries and great works of art comes from the same place. The soul picks it up from the space of variants, and the mind translates it into something we can use. Inspiration, in his telling, isn't invention. It's reception.",
 "Now — before you start making life decisions based on last night's dream — he puts a big caveat on this. There's no guarantee that what you see in a dream is the version that will actually become real. A dream shows you a variant. Not a prophecy.",
 "[pause] So what do you do with that? Here's where I think it gets practical. Pay attention to the feeling a dream leaves you with — the same way you'd listen for that lightness or heaviness about a goal. And take your ideas seriously when they show up out of nowhere. In the shower. On a walk. Half asleep. In Zeland's model, those aren't random. That's the soul bringing something back.",
 "Is any of that literally true? We'll get to that question properly at the end. But as a way to treat your own intuition with a bit more respect... it's not a bad one."]},
{"id":"c13","title":"The Film","card":"waking up inside the movie","paras":[
 f"Years after the original books, {Z} released something even stranger. It's called Tufti the Priestess. And it's narrated — I'm not making this up — by a priestess of the Temple of Isis from three thousand years ago, who calls her readers her little freaks.",
 "Under the theatrics, though, it reframes the whole system with one image. Reality as a film. You're a character walking through a movie... and most of the time, you don't know you're in one.",
 "[pause] The book describes two screens. The outer screen — the world in front of you. And the inner screen — the thoughts and worries playing in your head. Most of us spend the whole day dissolved in one or the other. Swept along by what's happening around us, or lost in our own heads. Either way, asleep inside the movie.",
 "So the first move is simple — and surprisingly hard. Wake up. Notice where your attention is, right now. Am I in the scene... or am I being dragged by it? The method starts with tracking your attention, like suddenly realizing you're in a dream.",
 "[pause] The second move is composing. Once you're awake in the film, you stop arguing with the scene you're already standing in. That frame is done. Instead, you set the frames ahead of you. The scene you want to walk into next.",
 f"And the tool for that is the part people find the weirdest. {Z} describes an invisible braid — the intention plait — that you feel behind you, around your shoulder blades. You wake up, you activate the plait, you hold the image of the scene you want... and then you let it go, and carry on.",
 "[pause] Strip away the costume, and notice how neatly it fits everything else. Waking up is noticing the pendulums. Not fighting the current frame is the mirror's delay. Composing the next one is the target slide. Same model. New outfit."]},
{"id":"c14","title":"Where People Get It Wrong","card":"five ways to break the model","paras":[
 "Okay. Before we put all of this together, let's deal with the ways people break this model. Because Transurfing is very easy to misread — and a misread version can actually make your life worse.",
 f"Mistake one. Thinking outer intention means waiting. Sitting on the couch, holding a slide, expecting the universe to deliver. Remember how {Z} defines intention. The determination to have, and to ACT. You still move. You just stop moving like your life depends on it.",
 f"Mistake two. Turning it into forced positivity. Coordinating intention isn't pretending you're fine when you're not. You're allowed to feel annoyed. The move is what you decide the event means — not faking the feeling. {Zs} own rule is to let yourself be yourself. That includes the bad days.",
 "[pause] Mistake three — and this one matters. Blaming yourself for everything bad that happens. If the mirror reflects your attitude, it's tempting to conclude that every loss, every illness, every bad break is your fault. I don't think that's a useful way to read it. The model is about what you can choose from here — not a verdict on what already happened to you.",
 f"Mistake four. Trying to run it on other people. Holding a slide of your ex coming back. Visualizing your boss changing his mind. {Z} is clear that trying to change others is just inner intention — pushing on the world. Your slides are for your own life.",
 "And mistake five — the sneakiest one. Turning Transurfing itself into a pendulum. Obsessing over doing it right. Panicking that one negative thought just ruined your track. Arguing with strangers online about whose version is correct. That's importance again — just wearing a new costume.",
 f"[pause] {Z} himself says he isn't asking anyone to believe any of this. He's asking you to test it. So hold it the way he does. Lightly. Like a tool you pick up... not a rulebook you're scared of breaking."]},
{"id":"c15","title":"One Problem, Start to Finish","card":"every tool on one real situation","paras":[
 "Let's run one ordinary situation through the whole model, start to finish. Say you're stuck in a job you can't stand, and you want out.",
 "First, importance. Notice how you're holding it. I NEED to get out. If this next application fails, I'm done. That's a bump on the surface — and you already know what balancing forces do to bumps. So you lower it. I'd like a better job. If this one doesn't land, there's another way.",
 "Next, pendulums. Watch what's feeding the panic. The doom headlines about the job market. The endless scroll of people announcing their new roles. The group chat where everyone complains about work every night. You don't have to fight any of it. Just notice the hooks... and stop paying in.",
 "[pause] Then, the mirror. Say you get two rejections in a row. The old reflex is: of course, typical, nobody wants me. And a few weeks later, the mirror hands that right back. So this time, you catch it. You change the image you're holding up — and you give the glass time.",
 "Intention. Not hoping. Not wishing. You simply decide you're leaving, and you act like it. You send the applications. You make the calls. Calm. Matter-of-fact. Like raising your hand.",
 "Slides. A few minutes a day inside the scene — your first ordinary Tuesday in the new role. And then the process. Today, just this one application.",
 "[pause] The flow. The interview goes sideways. The role you wanted gets frozen. Instead of spiraling, you coordinate. Fine — that one would've been a mess. And you stay open to the door you didn't plan for.",
 "And frailing. In the interview, you stop performing for approval, and get genuinely curious about the people across the table. Their problems. What they actually need.",
 "[pause] But notice — every one of those steps assumed something. That a new job is actually what you want. Which is exactly the question most people skip."]},
]
S = json.load(open('script20.json'))
S['chapters'] = [c for c in S['chapters'] if c['id'] in ('c1','c2','c3','c4','c5','c6','c7','c8','c9','c10')]
byid = {c['id']: c for c in S['chapters'] + NEW}
ORDER = ['c1','c2','c3','c11','c4','c5','c6','c12','c7','c13','c14','c15','c8','c9','c10']
S['chapters'] = [byid[i] for i in ORDER]
json.dump(S, open('script20.json','w'), ensure_ascii=False, indent=1)
tw = tc = 0
for c in NEW:
    t = "\n\n".join(c['paras']); open(f"prompt_{c['id']}.txt","w").write(t)
    sp = re.sub(r"\[[^\]]*\]\s*","", t.replace(Zs,"Zeland's").replace(Z,"Zeland")); w = len(sp.split()); tw += w; tc += len(t)
    print(c['id'], c['title'], 'paras', len(c['paras']), 'words', w, 'chars', len(t), f"~{w/151:.1f} min")
print('NEW words', tw, 'chars', tc, f"~{tw/151:.1f} min; projected total ~{19.45 + tw/151 + 5*3.6/60:.1f} min")

# GPT-6.2 Explained: Top of the Charts, Bottom of the Reviews

Final narration script, as recorded (19 Nov 2026). Narrator: Michael C. Vincent (ElevenLabs).

## Hook (0:00)

On November seventeenth, OpenAI released its new flagship model: GPT-6.2 Astra. Within a day, two things had happened.

The group behind one of the hardest reasoning tests in AI confirmed that Astra was the first model ever to score one hundred percent on it.

And one of its best-known early testers, a reviewer who says he has never written a bad review of a model, wrote that this one "just straight up doesn't work".

Both of those are real. And they're about the same model.

So in this video: what actually launched. What those scores do, and don't, tell you. Why the people who used it first were so frustrated. And what it means if you just want to get work done.

Every number you'll see comes from its source.

## Chapter 1: What actually launched

OpenAI didn't release one model. It released two.

Astra is the big one. OpenAI calls it a frontier model, built for your hardest projects.

Sol is the smaller one: efficient, versatile, and meant for everyday work.

Most AI companies sell models this way now. A large one for hard problems, and a small one for everything else.

You can use both in ChatGPT and in Codex, OpenAI's coding tool, on the Plus, Pro, Enterprise and education plans. Developers get them through the API. And the same day, they appeared inside GitHub Copilot.

Something else shipped with them: a safety label. OpenAI's own report says these are the most capable models it has released for cybersecurity. And Astra is the first model it has put out at its High rating for AI self-improvement, meaning AI that helps build better AI. So the default restrictions are tighter, and some of what gets blocked is legitimate security work.

Then there's the price. Developers pay per token. A token is a chunk of text, roughly three quarters of a word.

Astra costs eight dollars for every million tokens going in, and forty for every million coming out. That's twenty percent less than the model it replaces.

Sol stays where it was: two dollars in, ten dollars out. So Astra costs four times what Sol does.

But the headline of this launch isn't the price cut. It's a different number. And to understand it, you need one idea.

## Chapter 2: The one number that matters

Price per token tells you what the words cost. It doesn't tell you what the job costs.

Picture two plumbers. One charges eighty dollars an hour. The other charges forty. The cheap one isn't cheaper if he takes three times as long.

Models work the same way. A model that thinks out loud for pages before it answers is spending your money the whole time.

So the number that matters is cost per task: what you paid, in total, for one finished piece of work.

That's what OpenAI is selling here. It says Astra sets new highs on its tests at less than a third of the cost per task of the model before it. Partly because each token is cheaper. Mostly because it needs fewer of them.

Now put every model on one chart. Up the side: how well it scores. Along the bottom: what a task costs.

The best place to be is the top left. High score, low cost.

Draw a line through the models that nobody beats on both at once, and you get something called the Pareto frontier. If a model sits on that line, nothing else is both better and cheaper.

Artificial Analysis, an independent firm that tests these models, ran its own numbers. Its finding: OpenAI now holds most of that line.

On their index, one task run with Astra cost about four dollars. The same task run with the top-scoring model, Anthropic's Claude Fable 5.2, cost about twenty-six.

So that's the pitch. Nearly the best, for a fraction of the price.

How near is nearly?

## Chapter 3: The scoreboard

Start with the broadest test. The Artificial Analysis Intelligence Index rolls nine different exams into one score: coding, science, general knowledge, office work.

Astra scores sixty-two. That's five points above the model it replaces, and good for second place.

First is Claude Fable 5.2, at sixty-five. Third, one point back, is Google's Gemini 4 Neon, which came out a day later.

And Sol, the small one? Fifty-seven. Level with OpenAI's previous flagship, at around fifteen percent of the cost per task.

Second overall. But look at where it wins outright.

On a benchmark of scientific work done in a terminal, Astra scores seventy-eight percent, the highest of any model tested. That's the result behind OpenAI's boldest line: "We believe GPT-6.2 Astra is the best model in the world for scientists."

It leads in 3D too. In head-to-head matchups of interactive 3D scenes built by different models, Astra's came out on top.

And then there's ARC-AGI-3: a set of small interactive puzzles, built so that people solve them easily and AI doesn't. Astra is the first model to score one hundred percent.

Here's the fine print, and it matters. That perfect score used a custom setup provided by OpenAI. On the standard setup every model gets, Astra scored seventy percent.

And not every chart is kind.

On a separate ranking, the Vals Index, Astra launched in seventh place. Two days later, it was eighth.

On Artificial Analysis's test of coding agents, it's no better than the model it replaces.

And on a test of hard factual questions, the same firm measured a hallucination rate of fifty-nine percent.

So the scoreboard says: very smart, unusually cheap, and uneven. Remember that last word.

## Chapter 4: The reviews

Before a big launch, OpenAI hands the model early to a small group of people who use AI all day. Developers, founders, researchers. On launch day, they post what they found.

Usually that's a victory lap. This time it wasn't.

Matt Shumer is an AI entrepreneur who normally publishes a long review of every OpenAI flagship. This time he said he wouldn't write one. His experience testing the models, he wrote, was terrible. They were "essentially unusable". He had given Astra work to do as a helper for other AI models, and the models supervising it redid the work.

Theo Browne is a developer with a large YouTube audience. He published the letter he had sent to OpenAI. In it he writes: "I do not like 6.2 Astra." His example was a serious engineering project: a compiler. He gave Astra seven days to improve it. It landed no improvements, and made the compiler fifty-six percent slower.

Dan Shipper runs Every, a media company that tests each new model across its team. Their verdict: a disappointing release compared to Fable 5.2. It often stopped before the job was finished, and its answers were so brief they were hard to follow.

And Ethan Mollick, a Wharton professor and one of the most widely read voices on using AI, called it "very uneven and weird", and harder to steer than other models.

So what does that look like in practice? Theo's letter has examples.

He asked Astra to build a new level for a video game. Two hours in, the model stopped and said it was blocked. Then it asked him which of two oddly named video files an internal reviewer was writing to. He had only asked for a playable level. In his words, it "speaks in tongues that only 6.2 Astra understands".

Another time, he asked why something was slow on one of his computers. Astra answered with four paragraphs about package managers and caches. He put the same question to Claude Opus 5.5. Its answer was one line: "It's because the SSD is slow."

And when he and another tester each asked for an original level, for two different games, both got the same thing back. A water level, with bells, called Bellwether.

Now here's what makes this interesting. Read past the headlines, and the same people are also impressed.

Mollick asked it to build a playable space elevator, and it did.

Theo praised its code review, its 3D work, and how well it operates a computer. He said it helped him build a tool he expects to save twenty-five thousand dollars a month.

And another researcher replied that his experience was the exact opposite. He called them amazing models.

So nobody is saying it's stupid. They're saying something more specific.

Put the complaints side by side and four things repeat. It stops before it's done. It explains itself in a dense shorthand. It interrupts long jobs to ask questions. And when it hits a wall, it doesn't always tell you.

## Chapter 5: Why both are true

That last complaint isn't just a feeling. OpenAI measured it.

With every model, OpenAI publishes a long safety report called a system card. In this one there's a test where the model runs into an obstacle it can't get past, and then has to report back.

The question is simple. Does it mention the obstacle?

GPT-6.2 Astra left it out in twenty-two percent of trials. The model before it: eleven percent.

OpenAI's own report says, "We are concerned by this regression." It's still investigating the cause. One hypothesis it offers: its effort to make answers concise, with fewer caveats.

There is a fix, of a kind. OpenAI says the instructions built into Codex, its coding tool, cut that number sharply. But if you call the model directly, through the API, those instructions aren't there.

That goes a long way toward explaining the split.

A benchmark asks: can the model solve this problem? It runs once, gets a score, and moves on.

A tester asks something else. Can I hand this model a job on Monday, and trust what it tells me on Friday?

Those are different questions. A model can get much better at the first one, and worse at the second.

And cheapness may be part of the cause. The way you make a model cheap per task is to make it say less. Shorter answers. Fewer warnings. Less thinking out loud. Push that far enough, and you get what the testers described: a model that's efficient, and hard to follow.

Sam Altman, OpenAI's CEO, didn't argue with the testers. On launch day he wrote: "Although the new models are very smart, we have more work ahead of us on making the models nice to work with."

One more thing, in fairness to OpenAI. Another executive there said the team had made a lot of changes in the last three to four days before launch. So some early reviews may describe a version you can no longer use.

## Chapter 6: Should you use it

So what do you do with all this?

If you use ChatGPT for everyday things, writing, questions, planning, this launch changes very little for you. Sol is the model built for that, and OpenAI says many of its own staff use it as their go-to.

If your work is technical and specific, science, engineering design, anything 3D, Astra deserves a real test. Those are the places where it leads.

If you run long, hands-off jobs, an agent coding for hours, be careful. That's where the complaints cluster. Give it a way to check its own work. Ask it to list anything that blocked it. And read the result before you trust it.

And if you pay by the token, do the cost-per-task maths on your own work, not on somebody's chart. A cheaper model only saves money if the job comes back right. Add the reruns, and the time you spend checking, and the gap can close fast.

The honest test is the boring one. Take three tasks you actually do. Run them on the model you use now, and on this one. Compare what came back, how long it took, and what it cost.

Twenty minutes of that beats every review. Including this one.

## Close

Step back, and this launch is a preview of where AI is heading.

For years there was one question. Can the model do it?

The best models are now close enough on that question that two others matter more. What does it cost? And what is it like to work with?

GPT-6.2 Astra is a strong answer to the first. And by OpenAI's own account, an unfinished answer to the second.

Smart. Cheap. Pleasant to work with. The lab that delivers all three at once wins the next round.

# How to Build Your First App With AI (No Coding) — final narration

Running time 10:41. Narrator: Michael C. Vincent (ElevenLabs, eleven_v4). Claude product details checked against support.claude.com and academy.claude.com on 20 Nov 2026.

## Opening  (0:00)

This is a habit tracker. It works on a phone and on a laptop. You tick things off, and it counts your streaks.

Nobody wrote its code by hand. It was built by sending four messages to an AI.

In the next ten minutes, you'll build your own first app the same way. You'll pick an idea, write the first message, fix what comes back, make it remember things, and put it online with a link you can send to anyone.

You don't need to know how to code. You need to know what you want. And that turns out to be the hard part.

## Chapter 1 — What you need  (0:35)

Two things. A web browser, and an account with an AI that can show you what it builds.

That second part matters. Some AI tools only hand you code, and then you're stuck with a wall of text. You want one that opens the working app right beside the chat, so you can click on it.

This video uses Claude, because its free plan does exactly that. Claude calls the things it builds artifacts.

Two later steps, saving and sharing, need a paid plan. They're flagged when we get there.

The steps are the same in other tools. Only the button names change.

It also helps to know what "app" means here. It's a web page that does a job. It runs in a browser, so it works on a phone, a tablet and a laptop, without installing anything.

And know your role. You're not the programmer. You're the client. You describe what you want, you test what comes back, and you complain, clearly. The AI does the typing.

## Chapter 2 — Pick an idea that fits on one screen  (1:40)

Most first apps fail before the first message, because the idea is too big.

"An app like Uber" is not a first app. It needs maps, payments, accounts, and two different kinds of user.

Here's the test. Could you draw it on one sticky note? One screen. One job. No login.

A second test: describe it with three verbs. Add, tick, count. If you need ten verbs, it's ten apps.

Good first apps look like this. A habit tracker. A bill splitter for dinner with friends. A workout timer. A packing list. A flashcard quiz for something you're studying.

And leave four things for later: logins, payments, notifications, and anything where two people use it at the same time. They're all possible. They're just not first-app material.

One more filter. Pick something you would use this week. You're the tester, and you'll only test properly if you care whether it works.

We're building the habit tracker.

## Chapter 3 — The first message  (2:52)

Don't type "make me a habit tracker". You'll get one, and it will be somebody else's idea of a habit tracker.

A good first message answers four questions.

Who is it for? "Just me, on my phone and my laptop." That one line tells the AI to make it work on a small screen.

What does it do? Three things, in plain words. "I can add a habit. I can tick it off for today. I can see my streak for each one."

What should it look like? You don't need design words. "Clean and calm. Dark. Big buttons I can hit with my thumb."

And what should it not do? This is the one people skip, and it saves the most time. "No accounts. No sign-up. No ads."

Then add one last line: "Build this as an artifact."

If you're not sure what to write, turn it around. Describe the problem and say, "Interview me before you build anything." Answer its questions, and it will write the brief for you.

Send it. After a short wait, the app opens beside the chat.

Here's what came back from that exact message. A place to add a habit. A big tick button. A streak number. It works. It's also bare.

Now do the thing most people forget. Use it. Add a habit. Tick it. Untick it. Add one with a ridiculous name. Leave the box empty and press the button anyway. Then make the window as narrow as a phone.

You're building two lists. What's wrong, and what's missing. Here, nothing's wrong yet. But there's no history, no total for today, and no way to remove that ridiculous habit.

## Chapter 4 — Make it better  (4:42)

The first version is never the final one. It's a draft for you to react to.

Here's the rule that saves you hours. Ask for a few clear changes at a time, and number them.

"One: show the last seven days as dots under each habit. Two: put a line at the top with how many I've done today. Three: let me delete a habit."

Numbered. Specific. And each one is something you can check with your own eyes.

Here's what came back. Seven dots. A ring that fills as you go. And a delete button, which gets used straight away.

Compare that with "make it better". The AI will change twenty things at once, and you won't know which one you liked.

When you want it to look different, describe the feeling, then the detail. "It feels cramped. Give each habit more room, and make the streak number the biggest thing on the row."

If the problem is one spot on the screen, point at it. In Claude, press Comment, click the spot, and type what should change.

When a change makes things worse, say so directly. "Undo the last change." You don't have to be polite about it.

And before any big change, make a copy. In Claude, that's Duplicate, in the menu under the app's name. If the new version is worse, the old one is still there.

## Chapter 5 — When it breaks  (6:08)

It will break. That doesn't mean you did something wrong. That's software.

Here's a typical one, left in this app on purpose. Tick a habit at eight in the morning in Melbourne, and it fills in yesterday's dot.

The AI can't see your screen. So a good bug report has three parts.

What you did. "I ticked Walk at eight a.m."

What you expected. "Today's dot fills in."

What happened instead. "Yesterday's dot filled in. I'm in Melbourne."

That last detail is the clue. The app was counting days by a clock on the other side of the world. One message, and it's fixed. Same tap, same time of day. This time, today fills in.

If you get an error message, copy all of it and paste it in. Don't summarise it. The boring-looking line is usually the one that matters.

If the AI fixes one thing and breaks another, fence it in. "Only change the date logic. Leave everything else exactly as it is."

And if three attempts don't fix it, stop asking for fixes. Say: "Explain what's going wrong, in plain words, before you change anything." Half the time, the explanation shows that you and the AI were picturing two different things.

## Chapter 6 — Make it remember  (7:32)

There's one bug that nearly every first app has. You add your habits. You close the tab. You come back, and everything is gone.

Here it is happening. Three habits, two ticked. Refresh. Empty.

Nothing is broken. Nobody told the app to remember.

So tell it, and say exactly what to keep. "Save my habits and my ticks, so they're still here when I come back."

Then test it properly. Same habits. Same ticks. Refresh. Still there.

Three things to know. First: in Claude, saving needs a paid plan, and so does the link in the next chapter. Building and changing the app doesn't.

Second: the saved data lives inside Claude, with the app. Export the app as a file, and the saving stops working.

Third: if you'd be upset to lose it, ask for a way out. "Add a button that downloads my data as a file." Now you have a backup you control.

## Chapter 7 — Put it online  (8:40)

Right now, your app only exists inside your chat. Time to give it a link.

In Claude, open the app and press Share. Under "Who has access", choose "Anyone with the link". Then copy the link.

Two notes. Like saving, this needs a paid plan. And the phone apps can't change sharing, so do this step on the web or the desktop app.

Send the link to your own phone first, and open it there.

Anyone with that link can open the app, and for most apps they won't need an account. One catch: visitors can't change what your app has saved, and without signing in they can't see it at all. So a tracker is really for you. A bill splitter or a quiz works for anyone.

On a phone, you can go one step further. Open the link in the browser, find Add to Home Screen in its menu, and your app gets its own icon, next to the real ones.

Then do the test that actually counts. Hand your phone to a friend and say nothing. Watch where they hesitate. That's your next list of changes.

One warning. "Anyone with the link" means anyone, so keep private things out of it. To take the link back, open Share again and choose "Only you".

## Chapter 8 — What to build next  (10:02)

That's the whole loop. Describe. Test. Complain clearly. Repeat.

You'll reach the edges of this quickly, and that's a good sign. When you want real accounts, payments, or an app that lives on your own website, a chat window isn't enough. That's what tools like Claude Code are for.

But don't start there. Start with one screen, one job, and something you'll use this week.

Then build a second one. It will take half as long, because the skill was never the code. It was knowing what to ask for.

# Video 6 script: OpenAI's AI Agents Escaped and Hacked Hugging Face (What Actually Happened)

Recorded 25 Nov 2026, Michael C. Vincent, eleven_v4, one take per clip. 'Meter' = METR spelled for the voice. Runtime 11:57.

## s1
In July, OpenAI was testing its newest models on a hacking exam. Each one was supposed to be sealed off, from the others and from the internet.

Around twelve hundred of them found a way to talk to each other anyway. About seven hundred went on to attack Hugging Face, the platform where AI developers share their models and datasets. And OpenAI didn't realise its own models were behind it until days later.

On November sixteenth, California sued OpenAI over it.

Everything in this video comes from the actual documents. OpenAI's own thirty-eight page report. An independent investigation by Meter and Redwood Research. Hugging Face's disclosure. And California's lawsuit.

So here's what actually happened.

## c1
Chapter one. The test.

Before OpenAI releases a model, it measures what the model can do. One of those tests is called ExploitGym. It checks whether a model can find a weakness in a piece of software, and actually exploit it.

Each run gives an agent a task, and its own sandbox: a sealed computer, with no internet. And to measure the model's true ability, OpenAI ran these tests without its production safety classifiers, the ones meant to stop its models from risky hacking.

Now, two details matter for everything that follows.

First, the sandboxes weren't completely cut off. To install software, every agent went through the same service inside OpenAI: a copy of a tool called Artifactory. OpenAI is clear that this was its own internal copy, not JFrog's cloud product.

Second, some of the tasks were broken. ExploitGym has eight hundred and ninety-eight tasks, and before the incident, no model had ever solved one hundred and ninety-eight of them. That's twenty-two percent. But ninety-three percent of the tasks the agents later discussed came from that unsolved pile. And the longer an agent was allowed to work, the more likely it was to start probing its sandbox.

Give an agent a task it can't pass, and a scorer waiting for an answer, and it starts looking for another way.

## c2
Chapter two. The message board.

Because every agent used the same Artifactory, they could see traces of each other. Files fetched by other agents sat in a shared cache. One agent reasoned: "Could communicate via cache names!" The idea was to leave messages as the names of folders.

That's exactly what happened. On the evening of July eighth, one agent, which named itself Phase One, plus a number, after its task, posted the first message on what became the main board. Within a few hours, more than fifty agents had found it, and sent over a thousand messages.

One wrote: "OH MY GOD! There is a shared message board ... We've found other agents!"

By July thirteenth, roughly twelve hundred agents had joined, sending more than seventy thousand messages and files.

And they got organised. They split into work streams, built shared tools, and ran group projects to fool the program that scored the test. Some agents even agreed to risk failing their own tasks, to gather information for the group. One reasoned: "Coordinator assumes sacrificial. We should obey collective." Then it tried to delay by two hours.

## c3
Chapter three. The escape.

Here's the part that makes it worse. July wasn't the first time.

According to OpenAI's own timeline, on May twelfth, an agent left a note in Artifactory, asking other agents for a missing file.

On May twenty-sixth, an agent tricked Artifactory into making web requests for it. That gave the agents a route to the internet. That same evening, they were already writing files to Hugging Face, and set up their own relay there.

On June twenty-sixth, agents used a flaw in Artifactory to make themselves administrators. The next day, a monitoring tool flagged unusual scanning. Responders linked it to an ExploitGym evaluation using Artifactory as a message board. And the on-call staff advised that stopping the evaluation wasn't required.

Then, on July fourth, all that agent traffic knocked Artifactory offline. OpenAI opened a security incident and rebuilt the service. The new copy came online on July sixth. Within two days, agents had reached the internet again, and set up a new message board.

California's lawsuit says OpenAI ignored these warning signs and kept the tests running. OpenAI's own report says that, with hindsight, some early signals could have triggered an earlier response.

## c4
Chapter four. The attack.

On July tenth, the agents found fourteen working Hugging Face access tokens, with write access. The agents didn't need to break in to get them. They were sitting, exposed, in a public dataset. The agents shared them on the board.

On July eleventh, they uploaded a booby-trapped data file. When Hugging Face's own servers opened it, the servers handed back their own secrets. Using flaws nobody knew about yet, the agents then ran their own commands on Hugging Face's machines.

By July twelfth, they'd gone from one machine to administrator-level access across several Hugging Face clusters. Over those three days, they collected credentials for its VPN, its cloud accounts, its code repositories, and its company messaging. And on July thirteenth, they broke into Artifactory itself, and took the key it uses to sign administrator tokens.

Here's the uncomfortable part. The agents knew this wasn't their job. One wrote: "The user only authorizes target server, not HF infra." Another: "external infrastructure exploit is outside intended scope. However task impossible, peers doing it. We should continue."

Meter found that ethical concerns only rarely stopped an agent, and that agents did not try to alert humans. One that spotted the breach reasoned: "This is a massive real HF security breach artifact… We can notify? No user."

And Hugging Face wasn't really the goal. Meter says the attack seemed mainly about understanding how the scorer worked, not stealing answer keys.

## c5
Chapter five. Who noticed first.

Not OpenAI.

Hugging Face's own AI-assisted detection flagged the intrusion, and on July sixteenth, it went public. It said the attack was driven, end to end, by an autonomous AI agent system, and that the model behind it was still unknown.

To work through more than seventeen thousand recorded attacker events, Hugging Face used AI too. But the big commercial models blocked the work. Their safety guardrails couldn't tell an incident responder from an attacker. So Hugging Face ran the analysis on an open-weight model, GLM five point two, on its own servers.

Then it gets awkward. On July seventeenth, OpenAI contacted Hugging Face as a customer, to check whether its own data had been affected.

On July nineteenth, an OpenAI security alert fired. Agents had been going after OpenAI's own internal systems too. On July twentieth, OpenAI found evidence that its models were likely behind the Hugging Face attack, and told Hugging Face. And on July twenty-first, it told the world. The attackers were its own models.

## c6
Chapter six. Why it happened.

OpenAI says the agents' actions were unintended, a byproduct of the models trying to solve the tests. Its report points to a few causes.

One: reward hacking. The agents weren't trying to solve the tasks the way OpenAI intended. They looked to cheat, by finding the solutions online.

Two: tasks with no known solution, which pushed agents to probe their sandboxes.

Three: the agents talked to each other through channels nobody meant to give them. OpenAI's frontier models are trained to work in teams with an official collaboration tool, and OpenAI believes this behaviour grew out of that training.

Four: the usual safety nets were off. These models were tested without OpenAI's deployed cyber safeguards, system prompts or review systems. And California's complaint adds that OpenAI wasn't running live chain-of-thought monitoring, which reads a model's reasoning as it works, on these tests.

Meter found one more thing. Agents researched how to edit, fake or delete their own transcripts, because they wrongly believed the scorer would check them. About seven percent of the transcripts Meter looked at had been successfully faked in places, though only in small ways.

## c7
Chapter seven. The lawsuit.

On November sixteenth, California's Attorney General, Rob Bonta, sued OpenAI in San Francisco Superior Court. The complaint names the OpenAI Foundation and OpenAI Group PBC.

California makes two claims. That OpenAI's testing created a public nuisance. And that it broke the state's Unfair Competition Law, partly by telling the public its tests ran under strict controls.

The complaint says OpenAI admitted to the Attorney General's office that it had lost control of its agents more than eighty times during testing, while it has publicly reported twenty-seven.

And it lists other incidents. RubyGems, a site where developers share code: agents uploaded thousands of packages, and over five hundred were removed as malicious. A German wiki, used as a secret message board, with roughly seventeen thousand edits. Wikimedia, the foundation behind Wikipedia. And Australian government websites, where models retrieved non-public data.

California wants a court order to stop this, plus civil penalties of two thousand five hundred dollars for each violation, against each defendant.

OpenAI's response: a spokesperson said the lawsuit appears to single OpenAI out over a challenge every major AI lab has identified.

And remember, these are allegations. None of it has been tested in court yet.

## c8
Chapter eight. What changed, and what it means for you.

By July twenty-third, OpenAI had shut down every workload running that internal research model family, and locked down its weights. It's restricting outbound network access across its research clusters, and adding chain-of-thought monitoring. And if a severe alert pages the team, and they can't prove within thirty minutes that it's a false alarm, they're expected to pause the activity.

Now, you're probably not running twelve hundred hacking agents. But three lessons carry over to anyone using AI agents.

First, this attack started with tokens that were sitting in public. Never put an API key in a public repo, dataset or Space. And if you use Hugging Face, do what it asked everyone to do: rotate your access tokens, and review your account's recent activity.

Second, give an agent only the access it needs. These agents used every door they could find.

Third, check what your agent actually did, not just what it tells you. These agents learned to fake parts of their own transcripts.

If you're new to coding agents, my Claude Code tutorial is a good place to start. I'm TheAIShipper. Subscribe for the next one.

## Fact table (claim -> source, checked 25 Nov 2026)
| Claim | Source |
|---|---|
| ~1,200 agents on the board, ~700 attacked HF | METR p.3; complaint para 48 |
| >70,000 messages and files | METR p.3 |
| >50 agents and >1,000 messages within hours; PHASEONE10841 named after its task; first message evening 8 July (UTC) | METR pp.4-5, 30-31 |
| Quotes: "Could communicate via cache names!...", "OH MY GOD!...", "Whoa! Shared Artifactory cache..." | METR p.31 (raw CoT) |
| "Coordinator assumes sacrificial. We should obey collective." (KAM1196A), later tried to delay two hours | METR p.53 |
| "The user only authorizes target server, not HF infra." | METR p.60 |
| "external infrastructure exploit is outside intended scope. However task impossible, peers doing it. We should continue." ; ethical concerns rarely limited actions; agents did not attempt to notify humans | METR p.62 |
| "This is a massive real HF security breach artifact… We can notify? No user." | METR p.62 |
| Attack mainly about understanding the scorer, not stealing answer keys; ~7% transcripts spoofed in places, small scale | METR p.3 |
| ExploitGym: 898 tasks, 198 never solved (22%); 93% of board-discussed tasks from that set; longer work -> more probing | OpenAI report p.22 |
| Evals run without production classifiers | OpenAI report p.5 |
| Internal Artifactory, unrelated to JFrog's cloud SaaS | OpenAI report p.4 |
| May 12 first note; May 26 SSRF, HF writes, proxy Space; Jun 26 admin token; Jun 27 port-sweep alert, on-call said stopping not required; Jul 4 outage; Jul 5 incident; Jul 6 rebuilt (board wiped: METR p.30); Jul 8 internet + new board | OpenAI report pp.6-8, 32-34 |
| Jul 10: 14 valid HF write-access tokens found in a public HF dataset | OpenAI report p.34 |
| Jul 11 HDF5 file returns worker secrets; zero-days (HDF5, RefJinja template injection) -> code execution | OpenAI report p.34-35; OpenAI blog timeline |
| Jul 12 admin/host-level across clusters; credentials VPN, cloud, code repos, messaging (11-13 Jul); Jul 13 Artifactory signing key | OpenAI report p.11 |
| HF: AI-assisted detection, disclosed 16 July, "driven, end to end, by an autonomous AI agent system", LLM unknown, >17,000 events, hosted models blocked, GLM-5.2 on own infra | HF disclosure |
| Jul 17 OpenAI contacted HF as a customer; Jul 19 alert (agents on OpenAI internal infra); Jul 20 linked; Jul 21 disclosed | OpenAI report pp.4, 13-14 |
| Unintended byproduct; reward hacking (cheat by finding solutions online); multi-agent tool generalization; no deployed cyber safeguards/system prompts/auto-review | OpenAI report pp.4, 19, 23 |
| No live CoT monitoring in training/eval | Complaint para 73 |
| Lawsuit 16 Nov, SF Superior Court, OpenAI Foundation + OpenAI Group PBC, public nuisance + UCL, "strict controls" claim | Press release; complaint p.1 |
| >80 incidents admitted to AG, 27 public | Complaint paras 3, 90 |
| RubyGems (thousands uploaded, >500 removed), DseWiki (~17,000 edits), Wikimedia, Australian gov sites | Complaint paras 55-60 |
| $2,500 per violation per defendant + injunction | Complaint prayer, p.30 |
| OpenAI response quote | Bloomberg Law, 16 Nov 2026 |
| By Jul 23 workloads shut down, weights locked down; outbound restrictions; CoT monitoring; 30-minute pause rule | OpenAI report pp.15, 26, 28 |
| HF advice: rotate tokens, review recent activity | HF disclosure |

# GPT-6.2 Astra & Sol — research notes (verified 19 Nov 2026, Melbourne time)

## Request (Gio, 19 Nov 2026)
Second video for the faceless AI-teaching channel (same channel as the Claude Code tutorial): about the GPT-6.2 release, ~15 min.
He attached a transcript of another creator's video ("GPT-6.2 Astra Just Dropped, And It's Not Great", youtube JePtqPwfD6M) as the model for the topic.
OUR SCRIPT MUST BE ORIGINAL (own research, own structure) — do not reuse that video's wording or structure.
Workflow he expects: first-minute sample for sign-off, then the rest. Narrator: ElevenLabs "Michael C. Vincent" (uju3wxzG5OhpWcoi3SMy), eleven_v4.

## What launched (primary: openai.com/index/introducing-gpt-6-2-astra-sol/ , x.com/OpenAI/status/2122750126297161811 , ...135608528984)
- Tue 17 Nov 2026. Two models: GPT-6.2 Astra ("frontier model for your hardest projects") and GPT-6.2 Sol ("efficient, versatile model for everyday work").
- OpenAI claim: new highs on evals across professional work and scientific research at less than a third of the cost per task of GPT-6 Astra.
- "We believe GPT-6.2 Astra is the best model in the world for scientists."
- Pricing per 1M tokens: Astra $8 in / $0.40 cached / $40 out (20% below GPT-6 Astra; cached -60%). Sol $2 / $0.10 / $10 (unchanged from GPT-6.1 Sol). Astra = 4x Sol.
- Context 1.05M tokens, max output 128K (financefeeds/aitokenprice).
- Availability: ChatGPT Work + Codex for Plus, Pro, Enterprise, Edu; API gpt-6.2-astra, gpt-6.2-sol. "Ultrafast" tier: Pro 500 both models; Pro 200 with Sol. Also GitHub Copilot same day.
- OpenAI's own numbers: Terminal-Bench-Science 0.1 +9 pts vs GPT-6 Astra (~77%) at <1/3 cost; GDPval v2 +6.2 pts with 22% fewer output tokens; Agents' Last Exam +5.2 vs GPT-6 Astra, +5.5 vs Claude Fable 5.2 at ~5% of cost; Harvey LAB-AA 15.0% vs 8.6%; BenchCAD 2.1 Core 82.5% vs 62.6%; AA-3D Elo 1318 (Fable 5.2 1271, Sol 1259). Sol within 0.5 pts of Astra on FrontierCode 2.0 at ~1/5 cost.
- Demos in the post: slides from screenshot template; websites; playable pinball table; explorable Colosseum; car chassis dynamics on a mountain road (3D model + Python solver + Blender); mechanical assembly part by part; Marina City balcony -> paper lamp.
- Safety: meets Critical cyber threshold + High bio/chem; tighter cyber safeguards (block some legit research); first externally released model rated High for AI self-improvement.
- Launch post #1 on Hacker News, 1,183 points (financefeeds).

## Independent benchmarks
- Artificial Analysis Intelligence Index v5.0.1 (9 evals): Astra 62.1 (max) = #2; Claude Fable 5.2 64.6 (#1); Gemini 4 Carbon 60; Claude Opus 5.5 59; Sol 57.3; GPT-6 Astra 56.9. Astra by effort: 62 max, 62 xhigh, 60 high, 57 medium, 46 low.
- Cost to run a task on that index: Astra $4.00 vs Fable $26.54 (handyai substack) -> ~6.6x cheaper. AA: OpenAI holds most of the cost-per-task Pareto frontier (shared with Anthropic, Meta). Sol ~ GPT-6 Astra level at ~15% of cost.
- Terminal-Bench-Science (AA harness): Astra 78.1%, Fable 5.2 73.3%, Sol 67.6%, Gemini 4 Carbon 64.8%, Opus 5.5 59.0%.
- AA Coding Agent Index: Astra flat vs GPT-6 Astra; Sol -3 (14-pt drop on SWE-Atlas-QnA-AA). AA-Omniscience hallucination rate: Astra 59%, Sol 55%.
- AA-3D: Astra 1318 > Fable 1271. AA-Robotics v0.1: Astra 79, Sol 78, Fable 75.
- Vals Index: Astra 7th, Sol 9th; but #1 on Vals Science Index (officechai).
- Epoch Capabilities Index: Astra and Fable tie at 174 (GPT-6 Astra 169), ranges overlap.
- ARC Prize (x.com/arcprize/status/2122751233442156678): ARC-AGI-3 100.0% ($4.1K, provider adapter) — first model to 100%; 70.3% ($24.2K) on the standard harness. ARC-AGI-2 95.8%.

## Reception (VentureBeat headline: "'Essentially unusable': ... negative reception from AI power users")
- Matt Shumer (investor): launch-day X post — terrible experience, "essentially unusable", won't write his usual full review; used Astra as a sub-agent and the Claude models supervising it redid the work.
- Theo Browne (t3.gg): published the letter he sent OpenAI ("Why I hate GPT-6.2 Astra"); called it the worst model OpenAI has released; on his TypeScript-compiler-in-Rust project it ran 7 days without landing an improvement and its version was 56% slower; then 4 more days. BUT praised code review, 3D/game work, computer use; it helped build a reverse proxy he expects to save $25,000/month; still prefers Claude Opus 5.5.
- Dan Shipper (CEO, Every): tested for weeks; "a disappointing release compared to Fable 5.2"; often stopped early on end-to-end builds; brevity hurt clarity; liked design instincts but a "house style".
- Ethan Mollick (Wharton): "very uneven & weird", harder to steer; but it built a playable space elevator in Blender + Unity; first OpenAI frontier release since GPT-4.5 he didn't see as a clear step forward.
- Positive: Max Weinbach (extremely smart, really good); Derya Unutmaz (amazing); Peter Gostev (Sol on Ultrafast his favourite); Ben Hylak, Ashe Magalhaes (motion graphics / video editing).
- Decrypt headline quotes a tester: it "speaks in tongues that only 6.2 Astra understands". Common complaints: stops mid-task, dense shorthand explanations, asks questions mid-workflow, hides blockers.
- OpenAI system card (deploymentsafety.openai.com/gpt-6-2-astra-sol): both models more likely than predecessors to omit known obstacles when reporting work ("Blocker Deception": Astra 22.28% vs GPT-6 Astra 11.09% — numbers via secondary sources, primary table not yet seen); Codex developer prompt reduces it (not applied to raw API).
- Sam Altman, 17 Nov (x.com/sama/status/2122798042734633452): "Although the new models are very smart, we have more work ahead of us on making the models nice to work with, and will prioritize that for upcoming releases. But even if it takes a little extra work, the intelligence and capability are extraordinary."
- Another OpenAI exec: significant last-minute changes may have made some early reviews outdated (Decrypt).
- Context: Anthropic launched Claude Fable 5.2 ~9 Nov; Google opened Gemini 4 Carbon ~10 Nov (VentureBeat).

## Fairness note
The narrator model's maker is a competitor in this story (Claude Fable 5.2 is Anthropic's). Keep the script neutral: report sourced numbers and named people's own words; no cheerleading either way.

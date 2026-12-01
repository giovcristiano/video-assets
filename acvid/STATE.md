# Video 9: Advanced Claude Code Course (built 25 Nov 2026)

Length 10:29.0 (629.0 s). Narration: ElevenLabs flow PoDels4b9bGtaD78furN, Michael C. Vincent, eleven_v4, one take per clip (~8,650 credits). Text in audio/txt.
Pages and offsets (s): s1 0, c1 26.93, c2 105.97, c3 179.57, c4 250.93, c5 327.43, c6 407.0, c7 462.03, c8 521.7, c9 598.8 (c9 END_FADE 1.4).

## Facts (checked 25 Nov 2026 against code.claude.com/docs, saved in research/*.md; Claude Code 2.1.332)
- Aliases on Anthropic API: opus = Opus 5.5, sonnet = Sonnet 5.5, haiku = Haiku 5.5; fable alias = Fable 5.2; opusplan = Opus in plan mode, Sonnet otherwise.
- Effort levels on Opus 5.5: low, medium, high, xhigh, max; Opus 5.5 default medium. Ultracode = toggle in /effort (Tab); Claude decides when a task warrants a dynamic workflow (script that runs many subagents); more tokens. On Pro, workflows are turned on in /config.
- /goal: a separate model checks the condition after each turn; stops when met, judged impossible, or on an error.
- Skills: .claude/skills/<name>/SKILL.md (project) or ~/.claude/skills (personal). Frontmatter used: name, description, disable-model-invocation, allowed-tools (grant clears at next message), context: fork. $ARGUMENTS; !`cmd` runs before the content is sent.
- Subagents: .claude/agents/*.md; code-reviewer example (tools Read, Grep, Glob, Bash); model sonnet/opus/haiku/fable/inherit; isolation: worktree.
- Hooks: events SessionStart, UserPromptSubmit, PreToolUse (can block), PostToolUse, Notification, Stop. protect-files.sh example, exit 2 blocks and Claude gets the reason. Stop hook can block stopping (8-continuation cap).
- Settings precedence: managed > command line > .claude/settings.local.json > .claude/settings.json > ~/.claude/settings.json. Deny at any level wins. "Yes, and don't ask again" writes an allow rule to settings.local.json.
- MCP: claude mcp add --transport http <name> <url>; scopes local (default, ~/.claude.json), project (.mcp.json), user.
- /context grid, /compact <focus>, Esc Esc or /rewind (restore code / conversation / both, summarize); Bash-only file changes not tracked; /btw side question.
- claude -p, --allowedTools, --output-format json (result, session ID, total_cost_usd), --json-schema, --bare (recommended for scripts); /install-github-app, @claude; /loop (session open); /schedule (cloud, needs paid claude.ai plan).

## How it was made
- Real Claude Code UI: scripts/recA.py A..H records casts (real/ui_c1..ui_c8.cast.json) from /home/gio/my-first-app with HOME=/home/gio, proxy pointed at a closed port and a placeholder API key, so nothing leaves the machine and no prompt is sent. Startup shows "Remote managed settings failed to load" and later "Switched to Manual..." lines; every scene crops them out with r0/rows.
- The demo project holds Anthropic's own doc examples: .claude/skills/fix-issue, pr-summary, .claude/agents/code-reviewer.md, .claude/hooks/protect-files.sh, .claude/settings.json (allow/deny + PreToolUse + PostToolUse hooks), .env. A .mcp.json makes Claude Code show an approval dialog at launch, so it was moved out after the MCP cast.
- scripts/casts.js bundles the casts; akit.js tw()/TW() replays them with xterm.js (assets/xterm) inside the page: K = [[pageT, castT], ...] time map, r0 = first row shown, rows = rows shown (window height is set from the real cell height at runtime). T.hl(needle, a, b, {cols, rows, dc, from}) finds text in the live screen. kit.js setTime now awaits promises returned by on() functions.
- Gotchas fixed: highlights must have z-index above the xterm layer; CL is already declared in lib.js (use CLY); b64u and warpT come from common.js.
- Docs captures: research/jobs.json + scripts/cap.py (now skips nav/aside/footer so anchors don't hit the table of contents). Some boxes are given by hand in the bodies (mcp_gh command, pm_local sentence).
- /schedule doesn't exist offline (needs a claude.ai sign-in), so its scene uses the docs table.

## Delivery
Pieces in scenes/, film with chunks.py <page> 3, sound audio_full.py, then join, vscan, upscale, LFS push (Advanced-Claude-Code-Course_1440p_upscaled.mp4). Thumbnails I01-I10 (thumbs/th_ac.js; pictures are stills of the real UI from this video).


## 1 Dec 2026: evergreen re-cut (Gio: no "checked as of <date>" lines, no ElevenLabs mention)
Opening: cut "Everything here was checked against Anthropic's documentation on the twenty-fifth of November, twenty twenty-six." and its calendar card (scene C). Video 10:22.8 (18,683 frames).
Method: words were cut out of the original narration inside measured silences (no re-recording): fix/edit_clip.py (in the kit's tools/) keeps the original in audio/pre_dec1/, writes audio/vo_<clip>.wav (lossless) and re-runs align.py; audio_full.py now prefers vo_<clip>.wav when it exists. Pages were rebuilt with their ORIGINAL GOFF so re-filmed pieces match their neighbours; other pages keep their old html. Backups of every edited file: audio/pre_dec1/, scripts/pre_dec1/. Checked: the new narration was transcribed back (local faster-whisper) and reads as intended; re-filmed pieces checked for blank first frames; changed ranges scanned for flashes and black frames (only flags are designed scene cuts).

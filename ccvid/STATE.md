# Claude Code tutorial — build state (updated after Chapter 5)

Delivered cut: out/claude-code-tutorial-0-00-to-10-53.mp4 (652.9 s). concat6.txt + scripts/audio6.py -> out/mix6.wav.
Chapter lengths: intro 58.2, ch1 106.0, ch2 127.6, ch3 133.6, ch4 116.1, ch5 111.4. Chapter 6 starts at T0 = 652.9.

## Narration for the rest is ALREADY RECORDED — do not generate it again
audio/vo_ch6.mp3 (93.2 s), audio/vo_ch7.mp3 (111.6 s), audio/vo_ch8.mp3 (96.1 s), audio/vo_outro.mp3 (37.0 s).
Scripts as recorded: audio/script_ch6.txt, script_ch7.txt, script_ch8.txt, script_outro.txt.
Word timestamps still to fetch (free): ElevenLabs flow PREtLQ1nlrmvchMkNrlq, creative_get_flow_run_status with session ids
  ch6 Ag8w4EjwGktPlLVTfwVO, ch7 vA1N08stKfyTCYh0Xnqq, ch8 iqn01E9YCW2wzDXR4m6f, outro JwlT92Zeo8yohTiJKYw5
  -> download words_download_url to audio/words_chN_raw.json, then pick pause cuts like words_ch5.json.
ElevenLabs account is shared and was at ~21,800 credits left before these four takes (5,184). Avoid any new generation.

## How a chapter is built (see scripts/ch5.html as the template)
1. words json + cuts (audio/words_chN.json: {words, cuts:[[t,gap]], lead:0.4}); chapter clock = 0.4 + word time + gaps so far.
2. docs captures: scripts/shots3.py <jobs.json> (ranges = regex phrase boxes; css option wraps long code lines).
3. real CLI footage: scripts/rec.py + rec_ui4.ENV (HOME=/home/gio, cwd /home/gio/my-first-app, no network); wait 14 s after the main screen,
   Shift+Tab x3 for auto mode; frame out rows 0-6 (header + sandbox warning). Add the cast to scripts/casts.js.
4. scripts/chN.html (window.ready/setTime, scenes, CUTS, card with rail: done segments green, next clay), stills via render.py chN stills ...,
   then scenes in 3 parallel groups, audioN.py (copy previous, add CHn, vo_gapped, TYPE/OFFS, cue block, mixN.wav), concat, mux, 25-frame check, send.
Chapter cards so far end with: ch5 -> "Chapter 6: Memory" (rail 0-4 green, 5 clay). Next cards: ch6 -> "Chapter 7: The pro toolkit" (5 green, 6 clay),
ch7 -> "Chapter 8: Many at once" (6 green, 7 clay), ch8 -> outro (all 8 green), outro: five habits, no long end card.


## Update — Chapter 6 built
- Delivered cut: out/claude-code-tutorial-0-00-to-12-35.mp4 (755.1 s). Chapter 6 = 102.2 s, T0 = 652.9.
- Scenes: c6A c6T1 c6I c6D1 c6D2 c6V1 c6T2 c6V2 c6H (concat7.txt). Sound: scripts/audio7.py -> out/mix7.wav.
- Chapter 7 starts at T0 = 755.1. Next: audio8.py (add CH7), concat8.txt.
- Real cast for ch6: real/ui_mem.cast.json (in scripts/casts.js).

## Update — Chapter 7 built
- Delivered cut: out/claude-code-tutorial-0-00-to-14-35.mp4 (875.3 s). Chapter 7 = 120.2 s, T0 = 755.1.
- Scenes: c7F1 c7T1 c7T2 c7F2 c7H1 c7H2 c7T3 c7F3 c7M1 c7N c7M2 c7P1 c7T4 c7P2 c7F4 c7Z c7K (concat8.txt). Sound: scripts/audio8.py -> out/mix8.wav.
- Chapter 8 starts at T0 = 875.3. Next: audio9.py (add CH8), concat9.txt. Then outro.
- Real casts for ch7: real/ui_tool.cast.json (skill file, /deploy, /hooks, /plugin), real/ui_mcp.cast.json (claude mcp add). Demo project now has .claude/skills/deploy/SKILL.md and .claude/settings.json (PostToolUse prettier hook from the docs).
- Window-clip trick for hiding upper rows of the real terminal: see sceneT in scripts/ch7.html (rclip/rin).

## Update — video complete
- Final: out/The-Ultimate-Claude-Code-Tutorial-full-17-05.mp4 (1025.6 s = 17:05.6, 1920x1080, 30 fps). Copy in /home/claude/.
- Chapter 8 = 104.7 s (T0 875.3), scenes c8I c8S1 c8S2 c8W1 c8W2 c8W3 c8B1 c8B2 c8P c8Q1 c8G c8Q2 c8K. Outro = 45.6 s (T0 980.0), scenes c9O c9F c9D c9C c9T. concat10.txt; sound scripts/audio10.py -> out/mix10.wav.
- Run audio scripts only when no render is running (7 GB machine; the mix gets killed otherwise).
- Real casts added: ui_wt (claude -w, /batch menu), ui_wtl (git worktree list with three live worktrees), ui_end (type claude). Demo project is now a git repo.
- Nothing further was generated on ElevenLabs after the narration batch.

## GLITCH AUDIT 20 Nov ~21:00 (Gio: "chapter 3 staying safe glitches ... see if you notice any other glitches, in all 3 videos; don't fix, tell me first") - NOTHING FIXED YET, waiting for his go
- Cause (same as the GPT-6.2 "Chapter one" bug): pause points in audio/words_chN.json were taken from transcription word times, which run 0.2-0.3 s late, so a pause can land inside a word.
- Claude Code, audio (both 1080p and 1440p files, same soundtrack out/mix10.wav):
  1. video 4:45.5  ch2 cut 113.945 (gap 0.5): "Chap | ter three: staying safe" (real silence is 113.20-113.70 -> move the cut to ~113.45)
  2. video 9:42.2  ch5 cut 38.855 (gap 0.6): "Sec | ond, focus" (real silence up to 38.59 -> move to ~38.47)
  3. video 14:11.8 ch7 cut 93.400 (gap 0.7): 55 ms of faint "s" before the pause, then "So: a skill" (real silence up to 93.30 -> move to ~93.15)
- Claude Code, picture (1440p master only): one frame at 5:31.80 (ch3 local 40.0, first frame of chunk ch3_002) shows a docs card blank white - the image had not painted when the chunk's first screenshot was taken. Fix = re-film scenes1440/ch3_002 (add a warm-up setTime + short wait before the first frame in tools/render1440.py), re-concat, re-mux.
- First app v2 and GPT-6.2 v2: 208 and 178 pause points, none splits a word; no narration overlaps, dropouts or clicks; no one-frame flashes, bad joins, freezes or black frames (scan of every frame at 160x90; tools/vscan.py, tools/cutaudit2.py, /home/claude/audit/).
- 1440p vs 1080p Claude Code: only the terminal line spacing differs (longest stretches 2:52, 5:47, 11:14, 12:12), plus the 5:31.80 frame.

## GLITCH FIX DONE 20 Nov ~21:45 (Gio: "fix but ... triple check")
- Pause points moved into the middle of the real silences: ch2 113.945 -> 113.365, ch5 38.855 -> 38.40002 (the odd value keeps the following narration sample-aligned with the delivered mix), ch7 93.400 -> 93.015. Originals: audio/words_ch{2,5,7}.before_fix.json.
- Soundtrack: scripts/audio10_fix.py (= audio10.py writing elsewhere) -> out/mix10_fixed.wav. Versus out/mix10.delivered.wav only 2.83 s of samples differ (284.956-286.060, 581.691-582.770, 851.406-851.803, 852.118-852.515 s); everything else bit-identical. out/mix10.wav is still the delivered (old) mix.
- 1440p: tools/render1440.py now draws the first frame once and waits before filming (warm-up); scenes1440/ch3_002.mp4 re-filmed (old kept as ch3_002.before_fix.mp4). 468 picture frames changed, all inside 331.80-351.77 s.
- Files: out/Claude-Code-Tutorial_MASTER_1440p.fixed.mp4 (605,066,334 bytes) and out/Claude-Code-Tutorial_1080p.fixed.mp4 (447,943,922 bytes; picture stream md5 identical to the old 1080p master). Old 1440p kept as out/Claude-Code-Tutorial_MASTER_1440p.before_fix.mp4.
- GitHub ai-tutorials-masters head 320a5c5: Claude-Code-Tutorial_MASTER_1440p.mp4 and 1080p/Claude-Code-Tutorial_1080p.mp4 replaced by the fixed files (downloaded back, hashes match).
- Checks run: all 77 pause points re-audited (0 stranded sound); narration envelope before/after at the three spots; repaired "Chapter" has the same shape as the untouched "Chapter" lines in ch3/ch4/ch6; decoded sound of both fixed files identical to each other, same compression-noise level as the old file; 57 joins rescanned, no bad frame; whole-file frame scan: only 3 frame steps changed (5:31.80-5:31.93).
- Left alone on purpose: ch6 11:49 (a faint breath, 32 dB under speech, sits before a pause; not a split word).
- RULE for future videos: pause points only from measured silence (middle of a silence >= 150 ms), never from transcription word times; run tools/cutaudit2.py and tools/vscan.py on every final before delivery.

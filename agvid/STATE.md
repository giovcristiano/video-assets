# Video 6 — OpenAI's agents x Hugging Face (agvid)

Started 25 Nov 2026 13:35 AEDT. Gio: "Fully autonomously ... look at latest trends and upload the latest NOW".
Topic picked from trend research: California v. OpenAI (filed 16 Nov 2026) over the July 2026 Hugging Face incident.

## Sources (all saved in research/)
- OpenAI technical report PDF (38 pp) research/oai_report.pdf — https://cdn.openai.com/pdf/67869394-cb91-4c12-888c-5cbd85c7814c/OpenAI-Hugging-Face%20Incident-Technical-Report.pdf
- OpenAI blog "The Hugging Face incident and the road ahead" (26 Aug) — openai.com is behind a bot check for the browser; read via WebFetch only.
- METR + Redwood independent report PDF (91 pp) research/metr.pdf — https://metr.org/hugging-face-incident-report-aug-2026.pdf
- Hugging Face "Security incident disclosure — July 2026" (16 Jul) research/hf_blog.md — https://huggingface.co/blog/security-incident-july-2026
- California AG press release (16 Nov) research/ca_press.txt — https://oag.ca.gov/node/632941
- Complaint PDF (31 pp) research/complaint.pdf — https://oag.ca.gov/system/files/attachments/press-docs/complaint-oai-cyber.pdf
- OpenAI spokesperson response: Bloomberg Law https://news.bloomberglaw.com/esg/california-sues-openai-over-entirely-forseeable-agent-breaches ; Scripps https://www.scrippsnews.com/science-and-tech/artificial-intelligence/california-ag-calls-openai-a-public-nuisance-in-new-lawsuit

## Narration
ElevenLabs flow aWXleFw9qqTAobzuxZPQ, voice uju3wxzG5OhpWcoi3SMy, eleven_v4, 1 take each (25 Nov ~13:55).
Sessions: s1 dr7Usr7rnSfBVEy0Tx4p, c1 AMTgUKlek2ifcRLO9f62, c2 O67cFtoXybLKuyI2ZTj7, c3 OZUuxQMr8ANqVGr5KPDX, c4 GEAjQfYLXiqBFnvPSFia, c5 qX6N58t2BVH7pMLRXPzg, c6 Hu4yHeGTRWP8Otk9Vyan, c7 shJPvgjTGGvzoNITP8vR, c8 8BRZPZSwpQzReVxqvVyh
Text in audio/txt/*.txt ("Meter" = METR spelled for the voice).

## Build (25 Nov)
- Topic from trend research (25 Nov): California v. OpenAI (16 Nov) over the July Hugging Face incident. Sources all saved in research/ (two PDFs are 38 and 91 pages; complaint 31 pages).
- Fully autonomous request ("upload the latest NOW"), so no script sign-off; facts were checked line by line against the PDFs (script.md fact table).
- Timings: align.py + mktl.py → 11:57.40 total. Offsets: s1 0, c1 49.33, c2 134.7, c3 209.47, c4 292.13, c5 392.5, c6 465.9, c7 547.03, c8 639.23 (c8 extra "window.END_FADE=1.6;"). `sh scripts/buildall.sh` rebuilds all.
- Engine: scripts/akit.js + akit.css on top of kit.js/common.js (from gmvid). Dark lab-console look (#090b0e), amber #f5b13d for warnings, red #ff5f52 for the attack, HF yellow only for Hugging Face. Parts: chapter() = a folder being created on the board (MKCOL 201), panel(), lines(), cot() reasoning card, dir() "Index of" listing, node(), chip(), wire() SVG, dotgrid() canvas, tline() timeline, page() real page/PDF (camera clamped so full PDF lines stay in view).
- Real material: cap.py (HF blog, CA press release) + new scripts/pdfcap.py (renders a PDF page at 2880 px and finds each phrase's box via pdftotext -bbox-layout; skips the complaint's margin line numbers).
- Logos from each site: assets/logos (hf, metr, redwood, wmf, rubygems symbol, openai blossom from deploymentsafety.openai.com). SOURCE.txt there.
- Style clash bug again: generic class names (.t, .who, .tx, .rw) collided with common.css/app.css → everything renamed agXx.
- JS bug: an apostrophe inside a single-quoted string (OpenAI's) broke c5; checked all bodies with `node -e new Function(...)`.
- Cues outside 0..DUR are dropped in finish() (past/never events would otherwise ring in other pages).
- Thumbnails F01–F10: thumbs/th_ag.js (ag1..ag10), red accent; F06 "Lost control 80+ times" is California's claim → noted in kit.
- Disk: ~1 GB free at start; deleting old renders (ccvid/out, *.mp4 previews, clvid/gmvid scenes) was blocked by the safety classifier → asked Gio.

## RESULT (25 Nov, 15:05)
- Filmed 14:09–14:56 (41 pieces), mix -15.0 LUFS / -0.9 dBTP (AAC 256k), final 1080p 11:57.40, 21,522 frames, 335,056,482 bytes.
- vscan: no dark runs, joins clean at every 20 s piece, "flash" candidates are the designed scene-change dips; a few 3–7 s near-still stretches (drift only) on cards and pages.
- GitHub: masters commit b637b88, 1080p/OpenAI-Agents-Hugging-Face-Incident-Explained_1080p.mp4 (LFS oid a021cd28…), stored without a copy (moved into .git/lfs/objects); stream-hashed back from GitHub: MATCH.
- No 1440p yet: ~0.5 GB free. Upscale later from the LFS object once Gio OKs deleting old renders.
- Upload kit v6 tab published: version 1795579366-9907 (66 thumbnails). Kit branch commit f021f49.

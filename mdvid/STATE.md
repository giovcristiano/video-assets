# Video 7: Every AI Model Explained in 10 Minutes (built 25 Nov 2026)

Length 9:57.6 (597.57 s), so the title says "10 Minutes" (Gio's request said 12). Offsets: s1 0, c1 31.03, c2 103.97, c3 174.2, c4 237.13, c5 297.4, c6 352.2, c7 422.73, c8 469.93, c9 530.03.
Engine: scripts/mkit.js + mkit.css (field guide: element tiles coloured by lab; chapter card = model picker). Real pages from cap.py; inner-scroll pages (AI Studio pricing, LM Studio) need capv.py.
Re-records: c1 (Opus max score 58 -> 59), c5/c7 ("SpaceXAI" -> "SpaceX S I"). Superseded takes in audio/superseded.
Facts that failed the re-check on the day and were fixed before recording: Vids 3 a month, Grok prices, Inkling weights, Muse Wonder Full price, the gap number, the Grok recommendation.
Gotcha: inside a seq() build function, _last is already the scene END; use sc.a for the start.
Gemini 4 Carbon's $2/$10 price ends 30 Nov 2026 ($4/$20 from 1 Dec): the description says so.


## 1 Dec 2026: evergreen re-cut (Gio: no "checked as of <date>" lines, no ElevenLabs mention)
Opening: cut "Every price and score in this video was checked on the twenty-fifth of November, twenty twenty-six." and its calendar card (scene D). Chapter 7: "...is an AI voice, made with ElevenLabs." became "...is an AI voice."; the ElevenLabs logo is gone from the card and ENV7 (the live waveform) was rebuilt for the new narration (fix/env7.py). Chapter 8: cut "when I checked on the twenty-fifth of November,"; the timeline's last dot says "Now" instead of "25 Nov"; the "checked 25 Nov 2026" line under artificialanalysis.ai is gone. Dates removed from the source labels in s1, c1, c3, c4, c6, c8, c9 (only the label pieces were re-filmed; compared with the old pieces, nothing else moved). Video 9:48.6 (17,657 frames).
Method: words were cut out of the original narration inside measured silences (no re-recording): fix/edit_clip.py (in the kit's tools/) keeps the original in audio/pre_dec1/, writes audio/vo_<clip>.wav (lossless) and re-runs align.py; audio_full.py now prefers vo_<clip>.wav when it exists. Pages were rebuilt with their ORIGINAL GOFF so re-filmed pieces match their neighbours; other pages keep their old html. Backups of every edited file: audio/pre_dec1/, scripts/pre_dec1/. Checked: the new narration was transcribed back (local faster-whisper) and reads as intended; re-filmed pieces checked for blank first frames; changed ranges scanned for flashes and black frames (only flags are designed scene cuts).

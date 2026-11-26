# QC report: A Journey to the Black Holes (2:00:00), 25 Nov 2026

Master: `sleep-scifi-2-a-journey-to-the-black-holes-2-hours.mp4`, 1,752,798,649 bytes, sha256 89257498ad74c29f068458e0f9723833730647af49df4c2d7efb6b56a6ba9666.

| Check | Result |
|---|---|
| Words vs script (`content_check.py`, 13,586 words) | 90 differ (0.66%). All recogniser spelling (digits, names, "for ever"/"forever") except one harmless slip by Theo: "on the same nights" read as "on the same night" (both recognisers agree). |
| Sentence cuts (`boundary_check.py`, 783 sentences; 0-399 heads and tails, 300-782 ends) | 0 misplaced. 3 flags, all spellings on re-listening ("Cygnus X1", "forever" twice). Alignment: 13,513 words matched to the recogniser's word times; every cut on a real pause (one found by the word times inside a pause the detector had split). |
| Frames (`video_qc.py`) | 216,000 frames, exactly 30 fps, no timestamp gaps or repeats; 2560x1440 H.264 + AAC 48 kHz stereo, both 7200.000 s. |
| Seams (318 joins) | No content jumps. The largest change at a join is a faint encoder texture refresh where a 24 s loop restarts (mean 0.57 levels at 1/8 size); x264 settings tested (ipratio, mbtree, CRF 22) do not remove it. |
| Black | None except the fade in and the fade out. |
| Contact sheet | Every scene run, taken from the master (`contact_1.jpg`, `contact_2.jpg`): all 49 correct. |
| Loudness | -18.1 LUFS integrated, true peak -2.3 dBTP, LRA 9.2 LU; loudest 3 s moment 4.7 LU over the narration's median (an emphasised line, not a glitch); quiet music after the narration about 9 LU under it. |
| Kit text (`kit_check.py`) | 1,420 caption cues (every narration word present, 2 lines of 42 at most, no overlaps), 13 chapters, titles 68-93 characters, tags 416 characters, description 2,663 bytes. |
| Not checked | The feel of the voice and music by ear. |

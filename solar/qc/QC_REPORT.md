# QC report: A Journey Through the Solar System v2 (3:00:00), 25 Nov 2026

Master: `sleep-scifi-1-journey-through-the-solar-system-3-hours-v2.mp4`, 2,062,430,133 bytes, sha256 ac095c6ce47764c2441040a2d5d09af8f8f62896bcb81f9fbc5f1840bc557a27.

What QC found in v1 and what changed:
- **Sentence cuts (fixed):** the v1 narration was cut at pauses alone. A speech recogniser found 244 of 1,204 sentence clips one clause off, in 41 runs (up to 23 sentences long, 13 crossing segment boundaries): a clause sat on the wrong side of the pause, so in places the 3.4 s and 5.5 s pauses fell mid-sentence and captions were a clause out. v2 re-cuts every sentence at its real end from word timings. Narration now ends at 2:48:43 (v1 2:49:15); captions and chapters were regenerated (chapters moved by up to about 30 s: use the new ones).
- **True peak (fixed):** v1 -1.8 dBTP; v2 -2.3 dBTP (limiter 0.70).

| Check on v2 | Result |
|---|---|
| Words vs script (20,456 words) | 125 differ (0.61%): recogniser spelling (Io as "eo", disc/disk, digits, names) except two harmless slips by Theo: "then boulders" read as "boulders and", "has stretched" read as "is stretched" (both recognisers agree). |
| Sentence cuts (1,204 sentences, each cut checked from the sentence end) | 0 misplaced (v1: 244). 11 flags, all spellings or recogniser glitches on re-listening with longer windows and a second recogniser. |
| Frames | 324,000 frames, exactly 30 fps, no timestamp gaps or repeats; both streams 10800.000 s. |
| Seams (465 joins) | No content jumps; the same faint loop-restart texture refresh as above (mean 0.85 levels at 1/8 size on the calmest scene, Europa). |
| Black | None except the fade in and the fade out. |
| Contact sheet | All 43 scene runs correct, from the master. |
| Loudness | -18.1 LUFS, true peak -2.3 dBTP, LRA 8.0 LU; loudest 3 s moment 5.2 LU over the narration's median; music after the narration about 9.5 LU under it. |
| Kit text | 2,098 caption cues (every word present), 16 chapters, titles 69-88 characters, tags 404, description 2,458 bytes. |
| Not checked | The feel of the voice and music by ear. |

# Sleep Sci-Fi: upload kit for one video (the template)

Every video gets a folder in upload_kit/<video-slug>/ with exactly these files. The Moon test (the-moon-is-leaving/) is the worked example.

| File | What it holds | Rules |
|---|---|---|
| final video | <slug>_1440p.mp4 | 2560x1440, 30 fps, AAC 192k. Check the length, picture and sound before upload. |
| thumbnail_A.jpg, thumbnail_B.jpg | two thumbnails to A/B test | 1280x720, under 2 MB. Made with `python3 px/thumbs.py <still> "LINE 1" "LINE 2" out.jpg [small line]`. |
| titles.txt | A (main), B (search), C (curious) + 2 spares | 100 characters max; sentence or title case; no clickbait that the video doesn't pay off. |
| description.txt | hook, what it covers, CHAPTERS, ABOUT, SOURCES, CREDITS, 3 hashtags | Under 5,000 bytes, no angle brackets. |
| tags.txt | specific tags first, then the base list | Under 500 characters in total. |
| chapters.txt | the chapter list | Starts at 0:00, at least 3 chapters, each at least 10 seconds apart. Same list as in the description. |
| captions.srt | the narration, word for word | Two lines of at most 42 characters per cue, timed from the voice. |
| pinned_comment.txt | one gentle question to the viewers | No links. |

## Title formulas that work in the sleep niche
- "<N> Hours of <Topic> Facts to Fall Asleep To" (search title for long videos)
- "Fall Asleep to <the Story of X> | Calm Space Science for Sleep"
- "<Curious fact as a statement> | Science to Fall Asleep To"
- "The Most <Calming/Mysterious> <Places/Facts> in the Universe | Sleepy Science"
Length goes in the title for long videos ("3 Hours"), because sleepers pick by length.

## Thumbnail rules
- One painted still from the video, kept crisp (pixel art, x2 nearest), the subject large and bright.
- Two short lines of pixel text (Press Start 2P), cream with a thick dark outline, on the calm left side. At most 4 words per line.
- The mascot planet + "SLEEP SCI-FI" small in the top-left corner. Nothing in the bottom-right (YouTube puts the duration there).
- Optional small blue third line for a number or the length ("3 HOURS", "3.8 CM EVERY YEAR"). Every number must be in the script.

## Description structure (copy the example)
1. Two-line hook in the narrator's calm voice.
2. One paragraph on what the video covers.
3. CHAPTERS (same list as chapters.txt).
4. ABOUT SLEEP SCI-FI + CREDITS AND DISCLAIMER (the upload-default footer).
5. SOURCES: the real sources the facts were checked against (NASA, ESA, papers).
6. Three hashtags: #sleep #space #science (swap the last for the topic if it fits better).

## Tag base list (add after the video's own tags)
science to fall asleep to, sleep science, sleepy science, fall asleep fast, space facts for sleep, bedtime stories for adults, relaxing space documentary, calm narration, sleep documentary, pixel art, ambient sleep music, sleep sci-fi

## End screen and cards
- End screen: last 20 seconds, one "subscribe" element and one "best for viewer" video, placed on the right so the closing scene stays clean.
- Cards: none. Nothing should pop up while someone is falling asleep.

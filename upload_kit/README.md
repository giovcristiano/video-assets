# earnd upload kit (videos 1-16)

Everything YouTube Studio asks for, for every video, in the order Studio asks for it.

- **`site/index.html`**: open it in a browser (keep the `img/` and `captions/` folders next to it). One tab per video with titles, description, tags, chapters, thumbnails, captions, pinned comment, card, end screen and Studio answers, each with a Copy button. Also a Launch plan tab (posting order and dates) and a Channel page tab (description, keywords, profile pictures, banners). The same page is online at https://claude.ai/artifact/LeXxnpNF6RWgBwtjtFVMtc
- **`thumbnails/`**: 47 thumbnails, 1 to 3 per video, 1920×1080 JPG under 2 MB: real frames from each video with no text and no timer. `<n>-<video>-2-close.jpg` (close-up on the food: upload this one first), `-1-scene.jpg` (the whole frame) and `-3-chef.jpg` (the chef where he stands in the video; none for the cart, where he is in the painting). The other two go into Test & compare. `contact.jpg` shows them all.
- **`site/img/`**: the same thumbnails for the page (`<video>_close|scene|withchef.jpg`), the 10 profile pictures and the 10 banners.
- **`site/captions/`**: one `.srt` per video (the chef's lines).
- **`text/`**: the same words as plain text files: `<video>_titles.txt`, `_description.txt`, `_tags.txt`, `_pinned_comment.txt`.
- **`data.json`**: all of it in one file (what the page is built from).

Video files: GitHub `giovcristiano/video-assets`, branch `earnd-masters` (log in, then open the raw link on the page's Upload step). Upload the current versions listed in that branch's README (it always lists the newest version of each video first). Videos 1-5 are `-v6` (25 Nov 2026, evening: soft chords and a gentle bass); don't upload any older copy of them.

Studio answers for every video: not made for kids; category Education; altered or synthetic content: Yes (the music is synthesised, and YouTube lists music as the main focus as needing the label); one card 3 s after time's up; end screen in the last 15 s with elements on the right half.

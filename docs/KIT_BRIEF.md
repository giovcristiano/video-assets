# Writing the upload-kit words for one NomicsTube film (brief for the kit writer)

NomicsTube is a YouTube channel: "The Economics of Owning a X". The owner uploads himself and pastes text from a kit
page. You write the words for ONE finished 20+ minute film as a Python content file. No thumbnails: the owner does not
want any. Nothing is uploaded or published by you. Work only on the local Mac in `/Users/giovanni/nt_work/eco`
(also reachable as `/tmp/nteco`). Python: `/Users/giovanni/nt_work/venv/bin/python`. Do not use git. Do not touch
any file except the two you create. Do not generate audio, images or anything paid.

## Read first
- The model to copy in structure and tone: `engine/kit_sub_content.py` (Subway) and its source list
  `docs/sources_subway.md`; also skim `engine/kit_htl_content.py`.
- Your film: `engine/<key>_script.py` and `engine/<key>_ext.py` (the narration, list S of (id, text); first letter of
  an id is its chapter; the film order is the order of S after the extension is inserted before chapter v: import
  `S` from `<key>_script` with `sys.path.insert(0,'/tmp/nteco/engine')` to get the final order).
- Its research with source links: `docs/research_<key>.md` and `docs/research_<key>_2.md`.
- Its picture: run `cd /tmp/nteco/engine && /Users/giovanni/nt_work/venv/bin/python <key>.py list` (columns: start
  seconds, length, scene name; photographs are `PH:<name>` or `PHC:<name>`; the title and final scenes may also show a
  photo: read `<key>.py` to see which). Photo facts: `<key>/ph/meta.json` (name -> Commons title, author, licence),
  `<key>/ph/notes.tsv` and `notes2.tsv` (what each photo shows, place label).
- Timings: `<key>/vo/marks.json` (`M[id]['cue']` = second a line starts).

## Write `engine/kit_<key>_content.py` with exactly these names
- `KEY` (lower-case, no spaces, e.g. 'costco'), `NAME` (the film title), `TAB` ('Costco film'), `MASTER_NAME`,
  `SRT_NAME` (given to you), `ROOT = '/tmp/nteco'`.
- `TITLES`: three tuples `('A'|'B'|'C', title, one sentence on why)`. Clearly different from each other; B is always
  the series format "The Economics of Owning a ..."; searchable words first; at most 70 characters if possible, never
  over 100; every promise kept by the film; nothing implying the film is official. `SPARES`: two more.
- `HOOK`: three short paragraphs like Subway's: the strongest true number first (the first two lines show before
  "more"), then what the film follows, then where the figures come from. Only facts that the narration states.
- `CHAPTERS`: list of `(0 or line id, title)`: first is `(0, ...)`, then one per chapter letter in film order using
  that chapter's first line id (12 to 18 rows), last is the verdict. Titles 2 to 6 words, specific, no spoilers of
  the verdict. Each chapter must be at least 10 s after the previous.
- `SOURCES_PROSE`: one paragraph naming the kinds of sources and outlets, ending "The full list with links is in the
  pinned comment."
- `DISCLAIMER`: like Subway's, naming this film's companies; state which figures are our own arithmetic; "Figures are
  the latest published when the film was made (November 2026)."; not financial advice.
- `HASHTAGS` (three), `TAGS` (list; joined with ', ' must be under 500 characters; end with "nomicstube").
- `PINNED`: the question for viewers (like Subway's) plus "And tell me which business I should break down next."
- `SOURCES_FULL`: a plain string starting "Sources, with links:", grouped under short headings, one line per fact
  (a short clause, then one or two links taken ONLY from the research files, never invented), then "Our own
  arithmetic and assumptions, marked on screen" with the sums. Under 9,500 characters in total.
- `CREDITS`: list of `(what the photo shows, 'Author, Licence')` for every photograph in the film, in order of first
  appearance, built in code from the `list` output and `meta.json` (see `_credits()` in the Subway file), with a `WHAT`
  dict you write from the notes files (plain phrase, place only when the notes give one). Assert that every photo in
  the scene list has an entry. The joined credits text must stay under 9,500 characters: keep phrases short.
- `THUMBS = []`, `THUMB_NOTE = ''`.
- `END_SCREEN`: one or two sentences: how long the last shot holds after the last word (from the `list` output and
  marks) and that the end screen goes over it. `CARDS`: one card suggestion with its time and which other NomicsTube
  film it points to (films: McDonald's, Chick-fil-A, 7-Eleven, Hampton Inn, Subway, Gas Station, Movie Theater,
  Casino, Airline, NFL Team, Planet Fitness, Costco).

Also write `docs/sources_<key>.md`: the long source list (every fact with its line ids and all its links), from the
research files.

## Rules for the words
Plain, direct, no hype, no claim the film does not make, no swearing unstarred (star any swear word). American
spelling. Numbers exactly as the narration says them. Quotes only word for word as in the research file.

## Check before finishing
Run `/Users/giovanni/nt_work/venv/bin/python -c "import sys; sys.path.insert(0,'/tmp/nteco/engine'); import kit_<key>_content as C; ..."`
and confirm: it imports; titles <= 100; tags < 500; SOURCES_FULL < 9500; credits count equals the number of distinct
photos in the film; every CHAPTERS id exists in marks.json and the times strictly increase by at least 10 s; the
description that will be assembled (HOOK + chapters + SOURCES_PROSE + about 700 characters of fixed channel text +
DISCLAIMER + HASHTAGS) stays under 4,800 characters.
Final message: the three titles, the chapter list with times, anything in the film you could not source to a link,
and doubts. No questions.

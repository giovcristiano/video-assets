# Extending a NomicsTube film from ~10 to 20+ minutes (brief for the researcher-writer)

The channel owner requires every film to run 20 minutes or more. Six films were made at about 10 minutes. Each gets
NEW CHAPTERS, inserted between its last body chapter and its verdict (chapter `v`), so the existing narration, timings
and scenes stay as they are. You research and write those new chapters for ONE film.

## What you produce
1. `docs/research_<key>_2.md`: the new sourced facts. One line each: exact figure or exact quoted words, the year,
   the URL, and V (you fetched the page and saw it) or S (search snippet only). Prefer primary sources (company
   filings, regulators, trade bodies) and reputable outlets. Never invent or round; mark "calc" where it is arithmetic.
   Read the film's existing `docs/research_<key>.md` first: unused facts there are fair game, and nothing may
   contradict it.
2. `engine/<key>_ext.py`: a Python file with one list, `EXT = [('l01', "text"), ...]`, the new narration lines, and
   a dict `EXT_TAKES = {6: 'lm', 7: 'no', ...}` grouping the new chapters into voice takes of at most 2,600
   characters each (lines of a take joined by newlines), numbered on from the film's existing takes.

## How much
1,700 to 1,900 NEW words, in 6 to 8 new chapters of 200 to 300 words each. Chapter = the first letter of the line id.
Use only letters the film does not use yet (read `engine/<key>_script.py`; never `v`), ids like `l01`, `l02`, and
extra lines as `l05a`. The new chapters must add real substance a viewer has not heard in the first half: deeper
mechanics, a worked example on one unit of the business, history with dates, a named rival or failure, the people who
work there, regulation and tax, what changed recently, what could break it. No padding, no repeating the first half.

## How the narration is written (match the existing script exactly; read all of it first)
- Spoken English for an Australian narrator: short lines, one idea per line, often split into two or three short
  sentences. Plain words. No hype, no rhetorical flourishes beyond the dry understatement the existing script uses.
- Each chapter opens with a short turning line ("Now look at the counter.", "Then there's the state.") and ends on a
  line that lands the point.
- Numbers are written as spoken: "12 dollars and 9 cents", "4.25 billion dollars", "92.3 percent", "1,300",
  years as digits. Every number is sourced or is plain arithmetic on sourced numbers, and then the line (or the
  next one) says "Our arithmetic." Round only in the direction the wording states ("almost", "about", "more than").
- "Last year" means the same year the existing script means by it. Today is 27 November 2026.
- Quotations: at most one or two per chapter, each a line of its own containing ONLY the exact words, preceded by a
  line that introduces the speaker by role (name them only if the research names them). Word for word; if it starts
  mid-sentence, write it lower-case with no invented full stop. Mark them in the research file with outlet and date.
- No claims about individuals beyond sourced facts; no investment advice; nothing defamatory; no guesses dressed as
  facts. If a claim rests on one outlet or an estimate, the line says so ("by one estimate", "it was reported").
- The last new chapter must hand over naturally to the existing verdict, whose first line is
  "So, what does it take to own ...?": end on a line that sets that question up without asking it.

## Check before you finish
Run `python3 -c "import sys; sys.path.insert(0,'engine'); import <key>_ext as E; ..."` to print: words per chapter,
total words (must be 1,700 to 1,900), characters per take (each under 2,600), duplicate ids (none), and that no id's
letter is used in `<key>_script.py`. Re-read every line against your research file: every figure must match.

Your final message: the chapter list with word counts, the take sizes, the quotations used (speaker, outlet, date,
V or S), and any fact you could not verify and how the line hedges it. Work only in
`/Users/giovanni/nt_work/eco/` and write only the two files named above. Do not use git. Do not ask questions.

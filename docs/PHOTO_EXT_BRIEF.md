# More photographs for a film's new chapters (brief for the photo sourcer)

A NomicsTube film is being extended with new chapters. You find real photographs on Wikimedia Commons for those
chapters only. ALL work happens on a remote Linux machine reached with `ssh -o BatchMode=yes newbox '<command>'`.
Do not create project files on the local Mac; the only local files allowed are contact-sheet JPEGs you copy into a
folder made with `mktemp -d` (`scp -q -o BatchMode=yes newbox:<remote path> <tmpdir>/`) to look at with the Read tool.
NEVER delete, move or overwrite anything on the remote machine except your own new files named below; other agents
share it and the film's first set of photos must stay exactly as it is.

On the remote machine the project is `/root/nomicstube/eco` (run commands from there); Python is
`/root/nomicstube/venv/bin/python`.

## Read first
- The new narration: `ssh -o BatchMode=yes newbox 'cat /root/nomicstube/eco/engine/<key>_ext.py'` (list EXT of
  (id, text); the first letter of an id is the chapter). If the file is not on the machine yet, read the local copy
  `/Users/giovanni/nt_work/eco/engine/<key>_ext.py`.
- The photos the film already has: `<key>/ph/list.tsv` and `<key>/ph/notes.tsv`. Do NOT pick any Commons file that is
  already in list.tsv, and avoid near-copies of what is there (same building, same angle).

## Tools (do not edit them)
- Search: `python ph/cs.py "query one" "query two" ...` prints, per query, up to 12 Commons files that are landscape,
  at least 2000 px wide and freely licensed, as `title | WxH | licence | author`. Requests are spaced about 7 s apart
  by a lock shared with other agents (several run at once, so a call of 8 to 10 queries can take 5 to 10 minutes: use
  a 10-minute timeout, one call at a time, output redirected to a file under `<key>/ph/` then `cat`).
- Download: `python ph/dl.py <key> <prefix> <key>/ph/list2.tsv` reads lines `name<TAB>Commons file title` (exactly as
  printed, without "File:"), saves `photos/<prefix><name>.jpg` and adds to `<key>/ph/meta.json`. Re-runnable. Write
  list2.tsv with a heredoc over ssh (check the TABs with `cat -A | head`).
- Contact sheets: `python ph/sheet.py <prefix> <key>/ph/list2.tsv <key>/ph/sheet2` writes `<key>/ph/sheet2_1.jpg` ...
  LOOK at every sheet before finishing.

## What to find
55 to 65 good photos for the new chapters, named `<chapter letter><two digits>` using the NEW chapter letters
(e.g. `k01`, `k02`, `l01`), roughly in proportion to each new chapter's length. Subjects come from the lines: the
places, buildings, objects and named companies they mention. Where a line names a company, building or place, the
photo must really show it. Search widely: by name, city, object, year.

## Hard rules (the channel owner's)
1. Only photos of the real thing: no illustrations, logos alone, screenshots, maps, charts or AI images. No photo
   whose main subject is a person or identifiable people (a few small distant figures are fine); no celebrities,
   executives, athletes or politicians.
2. Licence CC BY, CC BY-SA, CC0 or public domain. After downloading, read `<key>/ph/meta.json` for your names and
   DROP any file whose author or credit names Getty, AP, Reuters, an agency or any company (press pictures), or whose
   author is empty. US government and military photographers are fine.
3. No near-duplicates, nothing blurry, tiny, watermarked, or a tall image forced wide. Prefer well-composed, moody
   shots. Remove your own rejected `photos/<prefix><name>.jpg` files.

## Deliver (on the remote machine)
- `<key>/ph/list2.tsv` with ONLY the kept photos (re-run the sheets on the final list), all downloaded.
- `<key>/ph/notes2.tsv`: `name<TAB>what the photo shows in one plain phrase<TAB>place label<TAB>suggested line ids<TAB>remarks`,
  written LAST (another agent waits for it). Place label only when the Commons title or description states the place.
  Remarks: what it really is (which company or building), subject off-centre, year if given, anything limiting use.
- Final message: count per chapter, thin chapters and why, files dropped for credit reasons.

Aim to finish within an hour. Do not use git. Do not ask questions.

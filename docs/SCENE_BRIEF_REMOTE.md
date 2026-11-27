# Working on the render machine (read together with SCENE_BRIEF.md)

Gio wants the work done on the vast.ai machine, not on his Mac, and wants NOTHING deleted there. So for this film:

- **Everything heavy runs on the remote machine**, reached with `ssh -o BatchMode=yes newbox '<command>'`.
  Project: `/root/nomicstube/eco` (also `/tmp/nteco`). Python: `/root/nomicstube/venv/bin/python` (called PY in the
  brief). Run engine commands from `/root/nomicstube/eco/engine`. Photos, marks, stills and contact sheets live there.
- **You write code locally and send it over.** Edit only your own files in `/Users/giovanni/nt_work/eco/engine/`
  (`<key>_draw.py`, `<key>_draw2.py`, `<key>.py`, `<key>_b.py`, `<key>_events.py`) with the normal Write/Edit tools,
  then copy them up with
  `rsync -a -e "ssh -o BatchMode=yes" /Users/giovanni/nt_work/eco/engine/<key>*.py newbox:/root/nomicstube/eco/engine/`
  (only your `<key>*.py` files; never rsync with `--delete`, never copy anything else up). The shared engine files
  (`house.py`, `core.py`, `nt_kit.py`, `gas*.py`, the other films) are already on both sides: read them locally.
- **Reading remote text** (script, marks, photo notes): `ssh -o BatchMode=yes newbox 'cat /root/nomicstube/eco/<path>'`.
  The script, `SCENE_BRIEF.md`, `skill/SKILL.md` and the example films are also in the local copy for reading.
- **Looking at pictures**: stills and sheets are made on the remote machine (`PY <key>.py stills ...` writes to
  `/root/nomicstube/eco/<key>/frames/`; photo contact sheets are `/root/nomicstube/eco/<key>/ph/sheet_*.jpg`). To look at
  one, copy it into a temporary folder made with `mktemp -d` (`scp -q -o BatchMode=yes newbox:<remote path> <tmpdir>/`)
  and open it with the Read tool. Copy sheets, not individual frames, and nothing else: the Mac's disk is nearly full.
- **Do not delete, move or overwrite anything on the remote machine** except your own `<key>*.py` files and your own
  stills under `<key>/frames/`. Other agents share it. Do not run more than two engine processes at once there, and
  never render the whole film (the lead does).
- The scene report goes to `/root/nomicstube/eco/<key>/scene_report.txt` (write it locally to
  `/Users/giovanni/nt_work/eco/<key>/scene_report.txt` and copy it up with scp).
- Engine paths inside the code stay `/tmp/nteco/...` exactly as in the example films.

Hamšík rebuild kit (3 Dec 2026). Unpack into ~/Desktop/Football/hamsik-rebuild (next to vo/ and clips/).
  bash setup.sh          one-time: private Python 3.12 + yt-dlp, deno, numpy, Pillow, scipy, faster-whisper in .venv
  bash go.sh clips       download the 25 match clips (720p) and write footage.json
  bash go.sh photos      fetch the 139 Commons photos by their recovered titles (photos_report.txt lists substitutes)
  bash go.sh voice       word timings for the 5 narration parts (faster-whisper large-v3 on the CPU), joined into vo/p1.wav
  bash go.sh align       timeline.json, goal clip starts (t0calc), timeline again
  bash go.sh sheets      check sheets in sheets/ (one frame per shot)
  bash go.sh render      the 720p film: how-good-was-marek-hamsik-720.mp4 and a phone copy
  bash go.sh check       goal-pause levels and loudness
  then: .venv/bin/python thumbs.py ; .venv/bin/python make_upload_packs.py
Recovered from the original chat: script_text.py, script.py, the clip list, sound mix, clip crops, title card, colours, upload pack text.
Rebuilt: align.py and the picture/overlay drawing in engine.py (matched to the De Bruyne master).

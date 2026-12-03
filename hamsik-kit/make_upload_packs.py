"""Upload pack for "How Good Was Prime Marek Hamšík?": titles, description (chapters, numbers, sources, photo credits), tags,
pinned comment, Studio settings, the copyright note and English captions (.srt). Run in the project folder after the render.
Writes "Upload packs/How Good Was Prime Marek Hamsik - upload pack.txt", ".srt" and packs.json. (Text as approved 28 Nov 2026.)"""
import json, os, re
HERE = "Upload packs"; os.makedirs(HERE, exist_ok=True)
NAME = "How Good Was Prime Marek Hamšík?"
T = json.load(open("timeline.json")); P = json.load(open("photos.json"))
def ts(x): x = int(x); return f"{x // 3600}:{x % 3600 // 60:02d}:{x % 60:02d}" if x >= 3600 else f"{x // 60}:{x % 60:02d}"

chap = [(c[0], c[1]) for c in T["chapters"]]
chap[0] = (0.0, "Passing Maradona")
chapters = "\n".join(f"{ts(t)} {n}" for t, n in chap)
seen, cred = set(), []
for s in T["shots"]:
    if s["kind"] != "photo" or s["key"] in seen or s["key"] not in P: continue
    seen.add(s["key"]); p = P[s["key"]]
    t = re.sub(r"\.(jpe?g|png|tiff?)$", "", p["title"], flags=re.I)
    line = f"{t}: {p['artist']}, {p['lic']}"
    if line not in cred: cred.append(line)
credits = "\n".join(cred)

titles = ["How Good Was Prime Marek Hamšík?",
          "Marek Hamšík: The Man Who Passed Maradona",
          "The Napoli Captain Who Said No to Juventus"]
spare = ["How Good Was Marek Hamšík at His Peak?",
         "Marek Hamšík: 520 Games for Napoli"]

description = f"""He broke Diego Maradona's Napoli scoring record, played more games for the club than anyone, and turned down Milan, Inter and Juventus. This is the story of Marek Hamšík, the numbers, and a verdict: just how good was he at his best?

Where would you rank him? Tell us in the comments, and subscribe for more.

CHAPTERS
{chapters}

THE NUMBERS
Napoli (2007-2019): 520 games, the club record, and 121 goals; the first man to pass Maradona's 115. Coppa Italia 2012 and 2014, Italian Super Cup 2014.
Serie A: 100 goals; at least six league goals in eleven seasons in a row; most chances created in Serie A from 2010 to 2019 (615, Opta via Sky Sport).
Slovakia: 138 caps (now a joint record) and 26 goals (the record); captain at the 2010 World Cup; Slovak Footballer of the Year eight times.
Trabzonspor: Süper Lig champions 2022. Facts checked to 28 November 2026.

SOURCES
SSC Napoli, Lega Serie A, UEFA, FIFA, the Slovak FA, TASR, SITA, Sky Sport Italia, Football Italia, FourFourTwo, The Players' Tribune, Corriere dello Sport, ESPN, AP, AFP and Opta. If you spot a mistake, tell us in the comments.

This is an independent channel, not affiliated with any club, league, federation, sponsor or person in this video. Match and news clips are short excerpts used for commentary and analysis. Narration: AI voice.

PHOTOS (Wikimedia Commons; CC BY, CC BY-SA, CC0 and public domain, cropped and resized)
{credits}

#Hamsik #Napoli #football"""

tags = ", ".join(["Marek Hamsik", "Hamšík", "Hamsik Napoli", "Napoli captain", "Hamsik goals", "Hamsik Maradona record", "Hamsik 116",
                  "Slovakia football", "Napoli legend", "Sarri Napoli", "Napoli 91 points", "Hamsik mohawk", "how good was Hamsik",
                  "football documentary", "Serie A history"])

pin = """Where does Hamšík rank among Napoli's all-time greats? And was he right to say no to Juventus?

Corrections welcome: facts checked to 28 November 2026."""

settings = [
    ["Audience", "No, it's not made for kids."],
    ["Age restriction", "No."],
    ["Altered or synthetic content", "No. The narrator is an AI voice that does not imitate a real person, and no real person is shown saying or doing something they didn't. Photos and clips are real (cropped only). The description says the voice is AI."],
    ["Paid promotion", "No."],
    ["Category", "Sports."],
    ["Language", "English (video, title and description)."],
    ["Captions", "Upload the .srt from the Upload packs folder."],
    ["Licence", "Standard YouTube Licence. Allow embedding: on."],
    ["Shorts remixing", "Don't allow (other people's photos and match clips are in the video)."],
    ["Comments", "On. Hold potentially inappropriate comments for review."],
    ["Automatic chapters", "Off. The chapters come from the description."],
    ["End screen", f"Last 20 seconds ({ts(T['total'] - 20)} to {ts(T['total'])}): a Subscribe button and 'Just How Good Was Diego Maradona?' (or 'Best for viewer')."],
    ["Mid-roll ads", "On (over 8 minutes). Let YouTube place them, then move any that lands inside a goal or mid-sentence to the nearest chapter start."],
    ["Test & Compare", "On a computer: paste title 1, then add titles 2 and 3 (and up to 3 thumbnails) under Test & Compare."],
    ["Playlist", "Add it to 'Just how good is...?'."],
]

FOOT_S = sum(s["e"] - s["s"] for s in T["shots"] if s["kind"] == "clip")
money = (f"Main risk: about {FOOT_S / 60:.0f} minutes of the {ts(T['total'])} is official match footage in short clips (Lega Serie A, SSC Napoli, FIFA, UEFA, beIN Sports and the Slovak FA channels). "
         "Any of it can be matched by Content ID: the usual result is a claim that sends the ad money to the rights holder or blocks the video in some countries; a manual takedown would be a copyright strike. "
         "Upload as Private first and check Studio's Copyright tab; if a clip is claimed, the claim shows its timestamp and I can replace it with photos. "
         "The photos are CC-licensed or public domain (attribution in the description). I'm not a lawyer; this is not legal advice.")

# subtitles from the word timeline: cues of up to ~42 characters a line, two lines, broken at sentence ends
def srt_time(x): ms = int(round(x * 1000)); return f"{ms // 3600000:02d}:{ms % 3600000 // 60000:02d}:{ms % 60000 // 1000:02d},{ms % 1000:03d}"
cues = []
for ln in T["lines"]:
    shown = ln["text"].split(); ws = ln["words"]
    # map written words onto timed tokens (token count per written word)
    from align import toks
    i = 0; timed = []
    for w in shown:
        n = max(1, len(toks(w))); seg = ws[i:i + n] or ws[-1:]; timed.append((w, seg[0][1], seg[-1][2])); i += n
    cur = []
    for k, (w, a, b) in enumerate(timed):
        cur.append((w, a, b)); text = " ".join(x[0] for x in cur)
        if len(text) > 70 or (w[-1] in ".?!" and len(text) > 30) or k == len(timed) - 1:
            cues.append((cur[0][1], cur[-1][2], text)); cur = []
with open(os.path.join(HERE, "How Good Was Prime Marek Hamsik.srt"), "w") as f:
    for n, (a, b, text) in enumerate(cues, 1):
        words = text.split(); half = len(text) // 2; acc = 0; cut = len(words)
        if len(text) > 42:
            for j, w in enumerate(words):
                acc += len(w) + 1
                if acc >= half: cut = j + 1; break
        body = " ".join(words[:cut]) + ("\n" + " ".join(words[cut:]) if cut < len(words) else "")
        f.write(f"{n}\n{srt_time(a)} --> {srt_time(max(b, a + .8))}\n{body}\n\n")

pack = {"kit_title": "Football Channel Upload Kit",
        "videos": [{"id": "hamsik", "name": NAME, "short": "Hamšík", "titles": titles, "spare": spare, "description": description, "tags": tags,
                    "pin": pin, "settings": settings, "money": money,
                    "file": f"GitHub release fb-hamsik: https://github.com/giovcristiano/video-assets/releases/tag/fb-hamsik  ({ts(T['total'])}). Captions: Upload packs/How Good Was Prime Marek Hamsik.srt",
                    "thumbs": sorted(x for x in os.listdir("thumbs") if not x.startswith("_")) if os.path.isdir("thumbs") else []}]}
json.dump(pack, open(os.path.join(HERE, "packs.json"), "w"), indent=1, ensure_ascii=False)
v = pack["videos"][0]
txt = [f"UPLOAD PACK: {NAME}", "", "FILE", v["file"], "", "TITLE (use 1; 2 and 3 for Test & Compare)"] + [f"{i}. {t}" for i, t in enumerate(titles, 1)] + \
      ["Spare: " + " / ".join(spare), "", "DESCRIPTION", description, "", "TAGS", tags, "", "PINNED COMMENT", pin, "", "SETTINGS"] + \
      [f"- {a}: {b}" for a, b in settings] + ["", "COPYRIGHT AND MONEY", money, "", "THUMBNAILS (thumbs folder)"] + [f"- {x}" for x in v["thumbs"]]
open(os.path.join(HERE, "How Good Was Prime Marek Hamsik - upload pack.txt"), "w").write("\n".join(txt) + "\n")
print("upload pack written;", len(cues), "caption cues;", len(cred), "photo credits;", f"footage {FOOT_S / 60:.1f} min")

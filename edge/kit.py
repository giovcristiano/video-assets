"""Upload kit text files for the Black Holes video: captions, chapters, titles, description, tags,
pinned comment. Reads timeline.json and scenes.json."""
import json, os, re

HERE = os.path.dirname(os.path.abspath(__file__))
KIT = "/home/claude/sleep/upload_kit/a-journey-to-the-black-holes"
tl = json.load(open(os.path.join(HERE, "timeline.json")))
sc = json.load(open(os.path.join(HERE, "scenes.json")))
END = tl["end"]
DUR = sc["DUR"]


def hms(t, srt=False):
    if srt:
        ms = int(round(t * 1000))
        return f"{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}"
    s = int(t)
    return f"{s // 3600}:{s // 60 % 60:02d}:{s % 60:02d}" if s >= 3600 else f"{s // 60}:{s % 60:02d}"


def wrap2(text, width=42):
    """Split text into lines of at most `width`, balanced."""
    words = text.split()
    lines, cur = [], ""
    for w in words:
        if cur and len(cur) + 1 + len(w) > width:
            lines.append(cur); cur = w
        else:
            cur = (cur + " " + w).strip()
    if cur:
        lines.append(cur)
    return lines


def cues_for(text):
    """Break one sentence into cues of at most two balanced lines of 42 characters."""
    if len(text) <= 42:
        return [[text]]
    if len(text) <= 84:
        words = text.split()
        best = None
        for i in range(1, len(words)):
            a, b = " ".join(words[:i]), " ".join(words[i:])
            if len(a) <= 42 and len(b) <= 42:
                score = abs(len(a) - len(b)) - (6 if a.endswith(",") else 0)
                if best is None or score < best[0]:
                    best = (score, [a, b])
        if best:
            return [best[1]]
        ls = wrap2(text)
        return [ls[i:i + 2] for i in range(0, len(ls), 2)]
    # longer: split at commas into chunks of up to 84 characters, then wrap each
    parts = re.split(r"(?<=,)\s+", text)
    chunks, cur = [], ""
    for p in parts:
        if cur and len(cur) + 1 + len(p) > 84:
            chunks.append(cur); cur = p
        else:
            cur = (cur + " " + p).strip()
    if cur:
        chunks.append(cur)
    out = []
    for c in chunks:
        if len(c) <= 84:
            out += cues_for(c)
        else:   # one very long clause: wrap into 2-line cues
            ls = wrap2(c)
            for i in range(0, len(ls), 2):
                out.append(ls[i:i + 2])
    return out


def captions():
    lines, n = [], 0
    for s in tl["sentences"]:
        cs = cues_for(s["text"])
        tot = sum(len(" ".join(c)) for c in cs)
        t = s["start"]
        for c in cs:
            d = (s["end"] - s["start"]) * len(" ".join(c)) / tot
            n += 1
            lines += [str(n), f"{hms(t, True)} --> {hms(t + d, True)}"] + c + [""]
            t += d
    open(os.path.join(KIT, "captions.srt"), "w").write("\n".join(lines))
    return n


def chapters():
    ch = [(c, t) for c, t in sc["chapters"]]
    ch.append(("Quiet music to the end", round(END + 8)))
    txt = "\n".join(f"{hms(t)} {c}" for c, t in ch)
    open(os.path.join(KIT, "chapters.txt"), "w").write(txt + "\n")
    return txt


TITLES = """A (main):    2 Hours of Black Hole Facts to Fall Asleep To | A Slow Journey to the Darkest Places in Space
B (search):  Fall Asleep to Black Holes | 2 Hours of Calm Space Science for Sleep
C (curious): Squeeze the Earth to the Size of a Marble and It Becomes a Black Hole | 2 Hours for Sleep
Spare 1:     Black Holes, Told Slowly | 2 Hours of Relaxing Space Facts for Sleep
Spare 2:     From Dark Stars to the Last Light in the Universe | Sleepy Space Science (2 Hours)
"""

TAGS = ("black holes for sleep, black holes, space facts to fall asleep to, event horizon, sagittarius a*, m87, "
        "event horizon telescope, hawking radiation, gravitational waves, ligo, cygnus x-1, gaia bh3, quasars, "
        "science to fall asleep to, sleep science, sleepy science, fall asleep fast, bedtime stories for adults, "
        "relaxing space documentary, calm narration, sleep documentary, pixel art, ambient sleep music, sleep sci-fi")


def description(chtxt):
    end = hms(END)
    d = f"""Tonight, we drift slowly towards the darkest places in the universe. Squeeze the whole Earth down to the size of a marble and it would become a black hole: nothing about its weight would change, but not even light could climb away from it.

Get comfortable and let the night unfold: an English clergyman imagining dark stars by candlelight in 1783, how giant stars collapse, the black holes we found by the stars that circle them, the quiet giant at the heart of our galaxy, the first pictures of a black hole's shadow, the ripples in space from two black holes meeting, Hawking's faint glow, and the very long night at the end of time. The narration ends at {end}; soft music carries on to the two-hour mark so nothing wakes you.

CHAPTERS
{chtxt}

ABOUT SLEEP SCI-FI
Science to fall asleep to. Long, gentle journeys through space and science, told slowly by a calm narrator over hand-animated pixel-art scenes and soft ambient music. Subscribe for new sleep stories, and sleep well.

SOURCES
NASA Science, Black Holes: science.nasa.gov/universe/black-holes
Event Horizon Telescope (M87* in 2019, Sagittarius A* in 2022): eventhorizontelescope.org
ESO, the star S2 near the black hole at the centre of the Milky Way (2018): eso.org/public/news/eso1825
ESO, Gaia BH3, the most massive stellar black hole in our galaxy (2024): eso.org/public/news/eso2408
LIGO, gravitational waves detected 100 years after Einstein's prediction (2016): ligo.caltech.edu/news/ligo20160211
NASA Chandra and Webb, the black hole in the early galaxy UHZ1 (2023): chandra.harvard.edu/photo/2023/uhz1
The Nobel Prize in Physics 2017 and 2020: nobelprize.org
Michell 1784, Philosophical Transactions of the Royal Society (dark stars)
Schmidt 1963, Nature (the quasar 3C 273)
Hawking 1974, Nature (black holes give off a faint glow)
Miller-Jones et al. 2021, Science (the mass and distance of Cygnus X-1)
El-Badry et al. 2023, Monthly Notices of the Royal Astronomical Society (Gaia BH1)
Gaia Collaboration, Panuzzo et al. 2024, Astronomy and Astrophysics (Gaia BH3)

CREDITS AND DISCLAIMER
Narrated with an AI voice (ElevenLabs). Pixel-art scenes painted with AI image tools and animated by hand in code. Music: original ambient pads made for Sleep Sci-Fi. Independent channel, not affiliated with NASA, ESA, ESO or any space agency.

#sleep #space #blackholes
"""
    open(os.path.join(KIT, "description.txt"), "w").write(d)
    return d


if __name__ == "__main__":
    os.makedirs(KIT, exist_ok=True)
    n = captions()
    ch = chapters()
    d = description(ch)
    open(os.path.join(KIT, "titles.txt"), "w").write(TITLES)
    open(os.path.join(KIT, "tags.txt"), "w").write(TAGS + "\n")
    open(os.path.join(KIT, "pinned_comment.txt"), "w").write(
        "Where did you drift off tonight: John Michell's dark stars, the stars racing round the heart of our galaxy, or the long quiet night at the end of time? Tell me where you'd like to travel next. Sleep well.\n")
    print("cues", n, "| description bytes", len(d.encode()), "| tags chars", len(TAGS))
    for line in TITLES.strip().splitlines():
        print(len(line.split(":", 1)[1].strip()), line)
    print(ch)

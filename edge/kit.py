"""Upload kit text files for the Edge of the Universe video: captions, chapters, titles, description, tags,
pinned comment. Reads timeline.json and scenes.json."""
import json, os, re

HERE = os.path.dirname(os.path.abspath(__file__))
KIT = "/home/claude/sleep/upload_kit/a-journey-to-the-edge-of-the-universe"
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


TITLES = """A (main):    1 Hour 40 Minutes of Space Facts to Fall Asleep To | A Slow Journey to the Edge of the Universe
B (search):  Fall Asleep to the Edge of the Universe | Calm Space Science for Sleep (1 Hour 40 Min)
C (curious): Andromeda's Light Left Before Modern Humans Existed | Sleepy Journey to the Edge of the Universe
Spare 1:     How Big Is the Universe? Told Slowly | 100 Minutes of Relaxing Space Facts for Sleep
Spare 2:     From the Moon to the Oldest Light There Is | Sleepy Space Science (1 Hour 40 Minutes)
"""

TAGS = ("edge of the universe, observable universe, space facts to fall asleep to, universe for sleep, andromeda galaxy, "
        "milky way, cosmic microwave background, james webb telescope, hubble deep field, big bang, dark matter, dark energy, "
        "cosmic web, speed of light, voyager 1, science to fall asleep to, sleep science, sleepy science, fall asleep fast, "
        "bedtime stories for adults, relaxing space documentary, calm narration, pixel art, ambient sleep music, sleep sci-fi")


def description(chtxt):
    end = hms(END)
    d = f"""Tonight, we travel slowly outwards, as far as anyone can go, to the edge of the universe. The faint smudge of the Andromeda galaxy on a dark night is light that set out two and a half million years ago, when our distant ancestors were only just learning to shape stone tools. Every time we look up, we are looking back in time.

Get comfortable and let the night unfold: how we learned that light takes time, a drift past the Moon, the Sun and the planets to where Voyager 1 is now a full light day from home, the nearest stars, the great spiral of the Milky Way, the night we discovered other galaxies, the expanding universe and the cosmic web, Hubble and Webb looking back towards the first galaxies, the oldest light there is, dark matter and dark energy, whether the universe has an edge at all, and its long, gentle future. The narration ends at {end}; soft music carries on to the end so nothing wakes you.

CHAPTERS
{chtxt}

ABOUT SLEEP SCI-FI
Science to fall asleep to. Long, gentle journeys through space and science, told slowly by a calm narrator over hand-animated pixel-art scenes and soft ambient music. Subscribe for new sleep stories, and sleep well.

SOURCES
NASA Science, Universe: science.nasa.gov/universe
NASA JPL, Voyager mission status: science.nasa.gov/mission/voyager
NASA Hubble Deep Field (1995): science.nasa.gov/mission/hubble
NASA James Webb Space Telescope: science.nasa.gov/mission/webb
ESA Planck, the cosmic microwave background (2009 to 2013): esa.int/Science_Exploration/Space_Science/Planck
NASA LAMBDA and COBE: lambda.gsfc.nasa.gov
Tully et al. 2014, Nature (the Laniakea supercluster)
Sawala et al. 2025, Nature Astronomy (the chance that the Milky Way and Andromeda merge)
Leavitt and Pickering 1912, Harvard College Observatory Circular 173 (the period-luminosity relation)
Hubble 1929, Proceedings of the National Academy of Sciences (the distance-velocity relation)
Penzias and Wilson 1965, Astrophysical Journal (the cosmic microwave background)
Rubin and Ford 1970, Astrophysical Journal (the rotation of the Andromeda galaxy)
Riess et al. 1998 and Perlmutter et al. 1999 (the accelerating universe); The Nobel Prize in Physics 2011 and 2020: nobelprize.org

CREDITS AND DISCLAIMER
Narrated with an AI voice (ElevenLabs). Pixel-art scenes painted with AI image tools and animated by hand in code. Music: original ambient pads made for Sleep Sci-Fi. Independent channel, not affiliated with NASA, ESA or any space agency.

#sleep #space #universe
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
        "Where did you drift off tonight: Voyager a light day from home, the night Andromeda became a galaxy, or the oldest light in the universe? Tell me where you'd like to travel next. Sleep well.\n")
    print("cues", n, "| description bytes", len(d.encode()), "| tags chars", len(TAGS))
    for line in TITLES.strip().splitlines():
        print(len(line.split(":", 1)[1].strip()), line)
    print(ch)

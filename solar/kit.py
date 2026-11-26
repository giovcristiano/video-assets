"""Upload kit text files for the Solar System video: captions, chapters, titles, description, tags,
pinned comment. Reads timeline.json and scenes.json."""
import json, os, re

HERE = os.path.dirname(os.path.abspath(__file__))
KIT = "/home/claude/sleep/upload_kit/journey-through-the-solar-system"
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


TITLES = """A (main):    3 Hours of Solar System Facts to Fall Asleep To | A Slow Journey From the Sun to Voyager
B (search):  Fall Asleep to a Journey Through the Solar System | 3 Hours of Calm Space Science
C (curious): A Message Sent Tonight Won't Reach Voyager 1 Until Tomorrow | 3 Hours of Space for Sleep
Spare 1:     Every Planet, Told Slowly | 3 Hours of Relaxing Space Facts for Sleep
Spare 2:     From the Sun to the Oort Cloud | Sleepy Space Science for a Deep, Calm Sleep (3 Hours)
"""

TAGS = ("solar system for sleep, the solar system, planets, journey through the solar system, space facts to fall asleep to, "
        "voyager 1, one light day, saturn rings, jupiter, pluto, oort cloud, the sun, "
        "science to fall asleep to, sleep science, sleepy science, fall asleep fast, bedtime stories for adults, "
        "relaxing space documentary, calm narration, sleep documentary, pixel art, ambient sleep music, sleep sci-fi")


def description(chtxt):
    end = hms(END)
    d = f"""Tonight, we drift slowly through our whole solar system, from the quiet heart of the Sun to the cold edge where Voyager 1 is still travelling. In November 2026 it became the first spacecraft ever to reach a full light-day from home.

Get comfortable and let the planets go by: how the Sun was born, the slow strange sunrises of Mercury, cloud-wrapped Venus, the blue Earth and its drifting Moon, the blue sunsets of Mars, the giants and their moons, the frozen heart of Pluto, comets, visitors from other stars, and the long quiet road out to the Oort Cloud. The narration ends at {end}; soft music carries on to the three-hour mark so nothing wakes you.

CHAPTERS
{chtxt}

ABOUT SLEEP SCI-FI
Science to fall asleep to. Long, gentle journeys through space and science, told slowly by a calm narrator over hand-animated pixel-art scenes and soft ambient music. Subscribe for new sleep stories, and sleep well.

SOURCES
NASA Science, Our Solar System: science.nasa.gov/solar-system
NASA, Voyager: science.nasa.gov/mission/voyager
NASA, Parker Solar Probe: science.nasa.gov/mission/parker-solar-probe
ESA, BepiColombo: esa.int/Science_Exploration/Space_Science/BepiColombo
NASA, Artemis II: nasa.gov/mission/artemis-ii
NASA, Mars 2020 Perseverance (Cheyava Falls): science.nasa.gov/mission/mars-2020-perseverance
NASA, Europa Clipper: science.nasa.gov/mission/europa-clipper
ESA, Juice: esa.int/Science_Exploration/Space_Science/Juice
NASA, Cassini: science.nasa.gov/mission/cassini
NASA, New Horizons: science.nasa.gov/mission/new-horizons
NASA, Comet 3I/ATLAS: science.nasa.gov/solar-system/comets/3i-atlas
Irwin et al. 2024, Monthly Notices of the Royal Astronomical Society (the true colours of Uranus and Neptune)
Constantinou et al. 2024, Nature Astronomy (a dry interior for Venus)
Jasinski et al. 2024, Nature Astronomy (Voyager 2 at Uranus during a solar wind event)

CREDITS AND DISCLAIMER
Narrated with an AI voice (ElevenLabs). Pixel-art scenes painted with AI image tools and animated by hand in code. Music: original ambient pads made for Sleep Sci-Fi. Independent channel, not affiliated with NASA, ESA or any space agency.

#sleep #space #solarsystem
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
        "Where did you drift off tonight: the Sun, Saturn's rings, or somewhere out past Neptune? Tell me where you'd like to travel next. Sleep well.\n")
    print("cues", n, "| description bytes", len(d.encode()), "| tags chars", len(TAGS))
    for line in TITLES.strip().splitlines():
        print(len(line.split(":", 1)[1].strip()), line)
    print(ch)

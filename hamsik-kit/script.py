"""Shot plan for "How Good Was Prime Marek Hamšík?". Narration text comes from script_text.T (do not edit it).
Photo keys: <set>:N = Commons searches (cand/<set>.json); ham:N = the Marek Hamšík category. Clip sources are in footage.json.
Goal clip starts (T..) are computed from timeline.json by t0calc.py (GOALS below)."""
from dsl import L, P, C, X, O, LINES
from script_text import T

NAP, SVK, BRE, TRA, NAVY, GOLD, Y, W = "NAP", "SVK", "BRE", "TRA", "NAVY", "GOLD", "Y", "W"
GOALS = {"T1": (1, "g116", 13.3, "hold", 0.6), "T30": (30, "svk10", 186.3, "hold", 0.6), "T36": (36, "cop12", 174.8, "hold", 0.6),
         "T63": (63, "g100", 7.6, "hold", 0.6), "T64a": (64, "bol4", 13.5, "word", "header"), "T64": (64, "bol74", 17.0, "hold", 0.6),
         "T66": (66, "chi17", 12.0, "hold", 0.6), "T71": (71, "g115", 9.8, "word", "corner"), "T73": (73, "g116", 13.3, "word", "sixteen"),
         "T76": (76, "crog", 10.6, "hold", 0.6), "T117": (117, "cag17", 12.0, "hold", 0.6)}
T1, T30, T36, T63, T64a, T64, T66, T71, T73, T76, T117 = 6.68, 182.17, 168.56, 1.06, 11.16, 14.38, 7.06, 7.52, 13.64, 5.22, 4.64
TAIL = 10.0
HOLD = {1: 6.0, 25: 0, 30: 5.0, 34: 0, 36: 6.0, 37: 3.0, 61: 0, 63: 4.5, 64: 5.0, 66: 3.5, 71: 4.5, 76: 4.5, 94: 3.0, 103: 2.0, 117: 4.0}
def lt(a, b, c, at=None): return O("lt", a, b, c, at=at)
def big(items, size=150): return O("big", items, size=size)
def stamp(items): return O("stamp", items)
G = dict(au=.15, tail=2.5)

V = {
# ---------------- cold open
0: [P("nap_c:0"), C("sam17", 100.0, at="Napoli", ov=[lt("23 DECEMBER 2017", "NAPOLI V SAMPDORIA", NAP)]), C("sam17", 150.0, at="twice#2")],
1: [C("g116", T1, **G)],
2: [C("g116", 16.0, au=.08, ov=[big([("hundred", "GOAL 116", Y)], 170)])],
3: [P("mar_s:9"), C("g116", 32.0, at="broke")],
4: [P("mar_s:2"), P("ham:6", at="seventeen"), P("ham:4", at="mohawk"), P("juvst:2", at="Milan")],
5: [P("napoli:4"), C("g116", 26.0, at="just", ov=[O("title", "just", "Marek", text=("JUST HOW GOOD WAS PRIME", "MAREK HAMŠÍK?"))])],
# ---------------- Banska Bystrica
6: [P("bbystrica:1", ov=[lt("27 JULY 1987", "BORN IN BANSKÁ BYSTRICA", SVK)]), P("bbcastle:2", at="middle")],
7: [P("bbystrica2:5"), P("bbcastle:4", at="boy")],
8: [P("bbcastle:0"), P("bbcastle:5", at="local")],
9: [P("tehelne:1"), P("slovfans:13", at="second"), P("bbystrica:5", at="sold")],
10: [P("slovfans:3")],
11: [P("tehelne:6", ov=[lt("2004", "FIRST-TEAM DEBUT  ·  SLOVAN BRATISLAVA", SVK)])],
# ---------------- Brescia
12: [P("brescia:0", ov=[lt("2004", "SIGNS FOR BRESCIA  ·  AGED 17", BRE)])],
13: [P("rigamonti:4"), P("brescia:2", at="only")],
14: [P("rigamonti:8"), P("rigamonti:3", at="second"), P("brescia:14", at="Italian")],
15: [P("brescia:6"), P("brescia:9", at="skinny")],
16: [P("napoli:4", ov=[lt("JUNE 2007", "SIGNS FOR NAPOLI", NAP)]), P("sanpaolo:10", at="promoted")],
17: [P("spagn:14"), P("naples_b:0", at="would")],
# ---------------- number seventeen
18: [P("lavezzi_b:1"), P("ham:5", at="turned")],
19: [P("ham:6", ov=[big([("seventeen", "17", Y)], 260)]), P("presepi:1", at="Italy")],
20: [P("mar_s:14"), P("sanpaolo:5", at="month")],
21: [C("tor18", 30.0, ov=[big([("nine", "9 LEAGUE GOALS", Y)], 160)]), P("mar_s:13", at="named")],
22: [P("lavezzi_b:3"), P("naples_a:0", at="Years")],
23: [P("marechiaro:1"), P("marechiaro:4", at="spots")],
24: [P("turin:0", ov=[lt("31 OCTOBER 2009", "JUVENTUS V NAPOLI  ·  TURIN", NAP)]), P("turin:7", at="Weeks"), P("turin:14", at="fell")],
25: [P("ham:0", ov=[big([("twice", "2 GOALS. 3-2 NAPOLI.", Y)], 160)])],
26: [P("sanpaolo:6"), C("chi17", 20.0, at="Nobody")],
# ---------------- South Africa
27: [P("joburg:1", ov=[lt("2010", "WORLD CUP  ·  SOUTH AFRICA", SVK)]), P("joburg:3", at="independent"), C("svk10", 60.0, at="promise")],
28: [C("svk10", 40.0)],
29: [P("ellispark:2", ov=[lt("24 JUNE 2010", "SLOVAKIA V ITALY  ·  JOHANNESBURG", SVK)]), C("svk10", 160.0, at="Slovakia")],
30: [C("svk10", T30, **G)],
31: [C("svk10", 192.0, au=.15), P("ellispark:0", at="through")],
32: [P("bratislava:0"), P("bratislava:14", at="coach"), P("bratislava:1", at="time")],
# ---------------- the trio
33: [P("cavani:4"), P("lavezzi_b:1", at="Lavezzi"), P("mar_s:2", at="front")],
34: [P("villarreal:1", ov=[lt("27 SEPTEMBER 2011", "NAPOLI 2-0 VILLARREAL", NAP)]), P("mar_s:13", at="first")],
35: [P("olimpico:14", ov=[lt("20 MAY 2012", "ITALIAN CUP FINAL  ·  ROME", NAP)]), C("cop12", 140.0, at="Cavani")],
36: [C("cop12", T36, **G)],
37: [C("cop12", 180.0, au=.15), C("cop12", 232.0, at="first", au=.15, asrc="cop12a")],
38: [P("cavani:7")],
39: [C("best", 40.0, ov=[big([("assists", "MOST ASSISTS IN SERIE A", Y)], 140)])],
40: [P("nap_c:4")],
41: [P("ham:0", ov=[big([("eighth", "8TH IN EUROPE", Y)], 170)]), P("bale:10", at="place")],
# ---------------- captain
42: [P("benitez:1"), P("gerrard:0", at="Steven"), P("mar_s:14", at="rumours")],
43: [P("ham:6", ov=[lt("JANUARY 2014", "NAPOLI CAPTAIN", NAP)])],
44: [P("olimpico:11", g=True), P("olimpico:7", at="shot", g=True), P("mar_s:9", at="captain", g=True)],
45: [P("olimpico:0")],
46: [P("doha:11", ov=[lt("22 DECEMBER 2014", "ITALIAN SUPER CUP  ·  DOHA", NAP)]), P("ham:1", at="captain")],
47: [P("spagn:5", ov=[big([("boyfriend", "\"THE BOYFRIEND EVERY PARENT", W), ("daughter", "WOULD DREAM OF.\"", Y)], 110)])],
# ---------------- the answer was still no
48: [P("juvst:9"), P("sanpaolo:0", at="president"), P("allegri:4", at="Massimiliano"), P("juvst:6", at="answer")],
49: [P("nedved:4"), C("best", 70.0, at="captain")],
50: [P("juvst:2", ov=[big([("Ballon", "\"HE COULD HAVE WON", W), ("Juventus", "THE BALLON D'OR.\"", Y)], 120)])],
51: [P("mar_s:0"), P("spagn:3", at="paycheck")],
52: [P("higuain:0")],
53: [P("napoli:4"), P("presepi:4", at="three"), P("mar_s:11", at="religion")],
54: [P("naples_b:1"), P("naples_b:4", at="coffee")],
55: [P("mar_s:3"), P("ham:4", at="lucky", ov=[big([("passport", "\"MY LUCKY CHARM, AND MY PASSPORT.\"", Y)], 110)])],
56: [P("allan_b:0")],
57: [P("naples_a:3"), P("naples_a:5", at="Neapolitans")],
# ---------------- Sarri
58: [C("bol17", 30.0, ov=[lt("2015", "MAURIZIO SARRI ARRIVES", NAP)]), C("tor17", 60.0, at="Gerrard")],
59: [C("tor17", 120.0)],
60: [P("svk_b:2", ov=[lt("15 JUNE 2016", "RUSSIA V SLOVAKIA  ·  LILLE", SVK)]), P("svk_b:0", at="first")],
61: [P("rs16:9"), P("svk_b:3", at="himself")],
62: [P("rs16:12")],
63: [P("mar_s:14"), C("g100", T63, at="hundredth", **G)],
64: [P("dallara:2", ov=[lt("4 FEBRUARY 2017", "BOLOGNA 1-7 NAPOLI", NAP)]), C("bol4", T64a, at="hat"), C("bol74", T64, at="Mertens", **G)],
65: [C("bol74", 22.0), P("mar_s:5", at="Maradona")],
66: [C("chi17", T66, **G)],
67: [C("tor17", 150.0, ov=[big([("ninety", "91 POINTS", Y)], 170)]), P("juvst:13", at="Juventus"), P("sanpaolo:5", at="Sarri")],
68: [P("franchi:0"), P("franchi:3", at="disagreed")],
# ---------------- passing Maradona
69: [P("mar_s:2")],
70: [P("turin:0", ov=[lt("16 DECEMBER 2017", "TORINO 1-3 NAPOLI", NAP)]), P("mertens:1", at="Mertens")],
71: [C("g115", T71, **G)],
72: [C("g115", 14.0, au=.15), P("mar_s:0", at="Facebook")],
73: [C("g116", T73, ov=[lt("23 DECEMBER 2017", "NAPOLI 3-2 SAMPDORIA", NAP)]), C("g116", 16.0, at="Maradona", ov=[big([("fifty", "MARADONA: 259 GAMES", W), ("seventy", "HAMŠÍK: 478", Y)], 140)])],
74: [P("mar_s:5")],
75: [C("g116", 40.0)],
76: [P("crotone:0", ov=[lt("29 DECEMBER 2017", "CROTONE 0-1 NAPOLI", NAP)]), C("crog", T76, at="seventeen", **G)],
77: [P("mann:12"), P("mann:7", at="Archaeological"), P("mann:2", at="video", ov=[big([("best", "\"DIEGO, THE BEST EVER,", W), ("affection", "WITH RESPECT AND AFFECTION.\"", Y)], 110)])],
78: [P("ham:5"), P("mar_s:15", at="phone")],
79: [P("mar_s:0", g=True), P("naples_b:3", at="asked", g=True)],
# ---------------- I love you
80: [P("nap_c:3", ov=[lt("6 NOVEMBER 2018", "NAPOLI 1-1 PSG  ·  GAME 512", NAP)]), P("nap_c:5", at="more")],
81: [P("tehelne:2"), P("pekarik:8", at="swapped")],
82: [P("ancelotti:5"), P("dalian:1", at="China"), P("dalian:7", at="reported")],
83: [P("bn14:13")],
84: [P("naples_b:0"), P("presepi:1", at="Neapolitan")],
85: [P("mar_s:15", g=True), P("ham:5", at="apology")],
86: [P("naples_a:4", ov=[big([("love", "\"I LOVE YOU, AND I WILL LOVE", W), ("forever", "THIS CITY FOREVER.\"", Y)], 110)])],
87: [P("ham:1", ov=[big([("Five", "520 GAMES  ·  121 GOALS", Y)], 150)]), P("mar_s:6", at="Nobody")],
88: [P("bn14:4"), P("bn14:14", at="always")],
89: [P("pcannavaro:0")],
90: [P("mar_s:4")],
91: [C("ret19", 15.0, ov=[lt("30 OCTOBER 2019", "BACK AT THE SAN PAOLO", NAP)]), C("ret19", 48.0, at="banner")],
# ---------------- the last dance
92: [P("dalian:8", ov=[lt("2019-2021", "DALIAN PRO  ·  CHINA", NAVY)]), P("benitez:1", at="coach"), P("goteborg:15", at="stay")],
93: [P("bratislava:13")],
94: [P("trabst:0", ov=[lt("30 APRIL 2022", "TRABZONSPOR  ·  CHAMPIONS", TRA)]), C("trab22", 700.0, at="first"), C("trab22", 712.0, at="architects", au=.15, hg=2.0)],
95: [P("tehelne:13"), P("bratislava:4", at="tears"), P("bratislava:0", at="president")],
96: [P("trab_a:1"), P("trabst:3", at="last"), P("trabst:2", at="scoreboard")],
97: [P("vaduz:6", ov=[lt("20 JUNE 2023", "LIECHTENSTEIN 0-1 SLOVAKIA  ·  LAST GAME", SVK)]), P("vaduz:2", at="injuries"), P("liecht:1", at="finished"), P("pekarik:2", at="Peter"), P("liecht:0", at="voted")],
98: [C("sfz25", 420.0, ov=[lt("5 JULY 2025", "PUNTO DICIASSETTE  ·  BRATISLAVA", SVK)]), C("sfz25", 450.0, at="old"), C("sfz25", 480.0, at="sons")],
99: [C("sfz25", 540.0), P("mertens:1", at="wrote")],
100: [P("tehelne:14"), P("dukla:0", at="Dukla"), P("dukla:1", at="players"), P("copen:1", at="eldest")],
101: [P("prosecco:5"), P("prosecco:0", at="home"), P("chickens:1", at="hens")],
102: [P("parken:0")],
103: [C("nap25", 160.0, au=.15)],
# ---------------- the prime
104: [C("best", 100.0)],
105: [C("tor17", 30.0), C("sam17", 60.0, at="constant")],
106: [C("five", 40.0, ov=[lt("2015", "EUROPA LEAGUE SEMI-FINAL", NAP)])],
107: [C("bol17", 60.0), C("bol17", 90.0, at="drifted"), P("nap_c:6", at="arrived")],
108: [P("benitez:1"), C("tor17", 90.0, at="Riccardo")],
109: [P("jorginho:6"), P("bn14:0", at="Lorenzo"), C("bol17", 120.0, at="ball")],
110: [P("mertens:1"), C("g115", 4.0, at="set"), C("g116", 9.0, at="Maradona")],
111: [C("bol70", 8.0), C("bol74", 10.0, at="seven")],
112: [P("ham:6"), C("cro17", 80.0, at="ten")],
113: [P("marechiaro:1")],
# ---------------- the verdict
114: [P("ham:4")],
115: [C("best", 130.0, ov=[big([("Five", "520 GAMES", W), ("hundred#2", "121 GOALS", Y)], 160)]), P("mar_s:10", at="years")],
116: [P("mar_s:0"), P("sanpaolo:6", at="Insigne")],
117: [C("cag17", T117, **G)],
118: [P("ham:0", ov=[big([("six", "615 CHANCES CREATED", Y), ("Totti", "MOST IN SERIE A, 2010-2019", W)], 130)]), C("tor17", 180.0, at="chances"), P("pjanic:2", at="Miralem")],
119: [C("tor18", 10.0), P("ham:6", at="injured")],
120: [P("svk_b:2"), P("sanpaolo:5", at="Sarri")],
121: [P("nap_c:5", g=True), P("ham:1", at="trophies")],
122: [P("benitez:1", g=True)],
123: [C("g116", 5.0), C("cop12", 170.0, at="sealed"), C("svk10", 183.0, at="cross"), P("svk_b:0", at="goal#2")],
124: [C("bol4", 8.0), P("ham:5", at="Sarri"), P("nedved:4", at="Pavel")],
125: [P("juvst:2"), P("ham:0", at="chose")],
126: [P("mar_s:2"), P("ham:4", at="Marek"), P("napoli:4", at="unlucky")],
127: [P("bbystrica:1"), C("g116", 12.0, at="captain"), P("naples_a:4", at="told")],
}

for i, (cid, hold, text) in enumerate(T):
    L(text, *V.get(i, []), hold=HOLD.get(i, hold), cid=cid, bed="bed" if i == 0 else None)

KEYS = sorted({v["key"] for ln in LINES for v in ln["vis"] if v["kind"] == "photo"})

if __name__ == "__main__":
    import collections
    cnt = collections.Counter(v["key"] for ln in LINES for v in ln["vis"] if v["kind"] == "photo")
    print(len(LINES), "lines,", sum(len(ln["vis"]) for ln in LINES), "visuals,", len(KEYS), "photos; reused:", {k: n for k, n in cnt.items() if n > 2})
    print("no visuals on lines:", [i for i, ln in enumerate(LINES) if not ln["vis"]])

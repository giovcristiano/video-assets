"""Runs on GitHub Actions: downloads free-licensed photos/video, screenshots headlines,
records page scrolls. Everything lands in assets/ with a credits file."""
import json, os, re, subprocess, time, html, traceback, urllib.parse
import requests

A = "assets"
UA = "VideoAssetsBot/1.0 (documentary research; https://github.com)"
BUA = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) "
       "Chrome/124.0.0.0 Safari/537.36")
S = requests.Session()
S.headers["User-Agent"] = UA
JOBS = json.load(open("jobs.json"))
ONLY = [x.strip().split(":")[0] for x in os.environ.get("ONLY", "").split(",") if x.strip()]
SPLIT = {x.split(":")[0]: int(x.split(":")[1]) for x in os.environ.get("ONLY", "").split(",") if ":" in x}
def half(sec, rows):
    return rows[SPLIT[sec]::2] if sec in SPLIT else rows
CREDITS, LOG = [], []
for d in ("photos", "logos", "video", "headlines", "screens"):
    os.makedirs(f"{A}/{d}", exist_ok=True)


def log(*a):
    s = " ".join(str(x) for x in a)
    print(s, flush=True)
    LOG.append(s)


def want(sec):
    return not ONLY or sec in ONLY


def get(url, **kw):
    for i in range(3):
        try:
            r = S.get(url, timeout=60, **kw)
            if r.status_code == 200:
                return r
            log("  http", r.status_code, url[:120])
            if r.status_code in (403, 404):
                return None
        except Exception as e:
            log("  err", e, url[:120])
        time.sleep(2 + i * 3)
    return None


def save(url, path, headers=None):
    if os.path.exists(path) and os.path.getsize(path) > 5000:
        return True
    r = get(url, headers=headers or {})
    if not r:
        return False
    open(path, "wb").write(r.content)
    return True


def strip(s):
    return html.unescape(re.sub("<[^>]+>", "", s or "")).strip()


# ------------------------------------------------------------- wikimedia
WP = "https://en.wikipedia.org/w/api.php"
CM = "https://commons.wikimedia.org/w/api.php"


def lead_image(title):
    r = get(WP, params=dict(action="query", titles=title, prop="pageimages", piprop="original|name",
                            format="json", redirects=1))
    if not r:
        return None
    for p in r.json().get("query", {}).get("pages", {}).values():
        if "pageimage" in p:
            return "File:" + p["pageimage"]
    return None


def fileinfo(titles, width=2400):
    r = get(CM, params=dict(action="query", titles="|".join(titles), prop="imageinfo",
                            iiprop="url|size|mime|extmetadata", iiurlwidth=width, format="json"))
    out = []
    if not r:
        return out
    for p in r.json().get("query", {}).get("pages", {}).values():
        ii = (p.get("imageinfo") or [None])[0]
        if ii:
            out.append((p["title"], ii))
    return out


def commons_search(q, n, kind="bitmap", width=2400):
    r = get(CM, params=dict(action="query", generator="search", gsrnamespace=6, gsrlimit=n * 3,
                            gsrsearch=f"{q} filetype:{kind}" if "filetype:" not in q else q,
                            prop="imageinfo", iiprop="url|size|mime|extmetadata", iiurlwidth=width,
                            format="json"))
    if not r:
        return []
    pages = sorted(r.json().get("query", {}).get("pages", {}).values(), key=lambda p: p.get("index", 99))
    return [(p["title"], p["imageinfo"][0]) for p in pages if p.get("imageinfo")]


def credit(code, path, title, ii):
    em = ii.get("extmetadata", {})
    CREDITS.append(dict(code=code, file=path, source=ii.get("descriptionurl"), title=title,
                        artist=strip(em.get("Artist", {}).get("value")),
                        license=strip(em.get("LicenseShortName", {}).get("value")),
                        size=f'{ii.get("width")}x{ii.get("height")}'))


def ext_of(url, mime):
    if "svg" in (mime or ""):
        return ".png"
    m = re.search(r"\.(jpe?g|png|gif|webp|tiff?)(?:$|\?)", url.lower())
    e = "." + (m.group(1) if m else "jpg")
    return ".jpg" if e in (".tif", ".tiff") else e


def grab_images(section, rows, folder):
    for code, wiki, q, n in rows:
        got, seen = 0, set()
        cands = []
        li = lead_image(wiki)
        if li:
            cands += fileinfo([li])
        cands += commons_search(q, n)
        for title, ii in cands:
            if got >= n or title in seen:
                continue
            seen.add(title)
            if ii.get("width", 0) < 700 or "audio" in ii.get("mime", "") or "video" in ii.get("mime", ""):
                continue
            url = ii.get("thumburl") or ii["url"]
            path = f"{A}/{folder}/{code}_{got + 1}{ext_of(url, ii.get('mime'))}"
            if save(url, path):
                credit(code, path, title, ii)
                got += 1
                log(f"  {code} <- {title}")
            time.sleep(0.4)
        log(f"{section} {code} {wiki}: {got}")


def grab_logos(rows):
    for code, wiki in rows:
        li = lead_image(wiki)
        if not li:
            r = get(WP, params=dict(action="parse", page=wiki, prop="images", format="json", redirects=1))
            imgs = r.json().get("parse", {}).get("images", []) if r else []
            imgs = [i for i in imgs if "logo" in i.lower()]
            li = "File:" + imgs[0] if imgs else None
        if not li:
            log("logo none", code, wiki); continue
        for title, ii in fileinfo([li], width=1600):
            url = ii.get("thumburl") or ii["url"]
            path = f"{A}/logos/{code}{ext_of(url, ii.get('mime'))}"
            if save(url, path):
                credit(code, path, title, ii); log("logo", code, title)


def ffmpeg_clip(src, dst, maxdur=15, audio=False):
    cmd = ["ffmpeg", "-y", "-loglevel", "error", "-i", src, "-t", str(maxdur),
           "-vf", "scale='min(1920,iw)':-2,fps=30", "-c:v", "libx264", "-preset", "veryfast", "-crf", "21",
           "-pix_fmt", "yuv420p"]
    cmd += (["-c:a", "aac", "-b:a", "128k"] if audio else ["-an"])
    cmd += ["-movflags", "+faststart", dst]
    ok = subprocess.run(cmd).returncode == 0 and os.path.exists(dst)
    try:
        os.remove(src)
    except OSError:
        pass
    return ok


def grab_commons_video(rows):
    for code, q in rows:
        res = commons_search(q, 3, kind="video", width=1920)
        got = 0
        for title, ii in res:
            if got >= 2 or ii.get("width", 0) < 640:
                continue
            tmp = f"/tmp/{code}_{got}.src"
            if save(ii["url"], tmp):
                dst = f"{A}/video/{code}_commons_{got + 1}.mp4"
                if ffmpeg_clip(tmp, dst, 20):
                    credit(code, dst, title, ii); got += 1; log(f"  {code} <- {title}")
        log("commons_video", code, q, got)


# ------------------------------------------------------------- browser bits
def browser():
    from playwright.sync_api import sync_playwright
    pw = sync_playwright().start()
    b = pw.chromium.launch(args=["--disable-blink-features=AutomationControlled"])
    return pw, b


KILL_OVERLAYS = """
() => {
  const words = ['accept all','accept','agree','i agree','got it','allow all','continue','ok','close','no thanks','reject all'];
  for (const el of document.querySelectorAll('button, a[role=button], [role=button]')) {
    const t = (el.innerText||'').trim().toLowerCase();
    if (t && t.length < 25 && words.some(w => t === w || t.startsWith(w))) { try { el.click(); } catch(e){} }
  }
  for (const el of document.querySelectorAll('body *')) {
    const s = getComputedStyle(el);
    if ((s.position === 'fixed' || s.position === 'sticky') && el.offsetHeight > window.innerHeight * 0.25) el.remove();
    if (s.position === 'fixed' && /cookie|consent|gdpr|paywall|modal|overlay|newsletter|subscribe/i.test(el.className + ' ' + el.id)) el.remove();
  }
  document.documentElement.style.overflow = 'auto'; document.body.style.overflow = 'auto';
}
"""

GOOD = ("reuters.com apnews.com cnbc.com theverge.com techcrunch.com nytimes.com wsj.com bloomberg.com axios.com "
        "cnn.com bbc.com bbc.co.uk ft.com wired.com fortune.com businessinsider.com theguardian.com washingtonpost.com "
        "nbcnews.com cbsnews.com abcnews.go.com politico.com semafor.com theinformation.com forbes.com "
        "arstechnica.com engadget.com venturebeat.com npr.org latimes.com sfchronicle.com yahoo.com").split()


def news_links(q, n=4):
    links = []
    r = get("https://www.bing.com/news/search", params=dict(q=q, format="rss"), headers={"User-Agent": BUA})
    if r:
        for m in re.finditer(r"<link>(.*?)</link>", r.text):
            u = html.unescape(m.group(1))
            if "bing.com/news/apiclick" in u:
                qs = urllib.parse.parse_qs(urllib.parse.urlparse(u).query)
                u = qs.get("url", [u])[0]
            if u.startswith("http") and "bing.com" not in u:
                links.append(u)
    if len(links) < 2:
        r = get("https://html.duckduckgo.com/html/", params=dict(q=q), headers={"User-Agent": BUA})
        if r:
            for m in re.finditer(r'class="result__a" href="([^"]+)"', r.text):
                u = html.unescape(m.group(1))
                if "uddg=" in u:
                    u = urllib.parse.unquote(u.split("uddg=")[1].split("&")[0])
                links.append(u)
    good = [u for u in links if any(d in u for d in GOOD)]
    rest = [u for u in links if u not in good]
    out = []
    for u in good + rest:
        if u not in out:
            out.append(u)
    return out[:n]


def shoot_headlines(rows):
    pw, b = browser()
    index = []
    for code, q in rows:
        urls = news_links(q, 4)
        got = 0
        for u in urls:
            if got >= 3:
                break
            ctx = b.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=2, user_agent=BUA,
                                locale="en-US")
            pg = ctx.new_page()
            try:
                pg.goto(u, wait_until="domcontentloaded", timeout=25000)
                pg.wait_for_timeout(3500)
                pg.evaluate(KILL_OVERLAYS); pg.wait_for_timeout(800); pg.evaluate(KILL_OVERLAYS)
                title = pg.title()
                h1 = pg.evaluate("() => (document.querySelector('h1')||{}).innerText || ''")
                if any(w in (title + h1).lower() for w in ("access denied", "just a moment", "attention required",
                                                            "are you a robot", "403", "captcha")):
                    raise RuntimeError("blocked: " + title[:60])
                # scroll so the h1 sits near the top
                pg.evaluate("() => { const h = document.querySelector('h1'); if (h) { const y = h.getBoundingClientRect().top + window.scrollY - 140; window.scrollTo(0, Math.max(0, y)); } }")
                pg.wait_for_timeout(700)
                path = f"{A}/headlines/{code}_{got + 1}.png"
                pg.screenshot(path=path)
                index.append(dict(code=code, file=path, url=u, title=title, h1=h1.strip()[:200]))
                got += 1
                log(f"  {code} shot {u[:90]}")
            except Exception as e:
                log(f"  {code} fail {u[:80]} {str(e)[:80]}")
            finally:
                ctx.close()
        log("headline", code, got)
    json.dump(index, open(f"{A}/headlines/index.json", "w"), indent=1)  # renamed per job
    b.close(); pw.stop()


def stock_clips(rows):
    """Pexels first (via the site), Mixkit as fallback. Both free licences."""
    pw, b = browser()
    for code, q in rows:
        got = 0
        ctx = b.new_context(viewport={"width": 1440, "height": 900}, user_agent=BUA, locale="en-US")
        pg = ctx.new_page()
        mp4s = []
        pg.on("response", lambda r: mp4s.append(r.url) if ".mp4" in r.url.split("?")[0] else None)
        for src in ("pexels", "mixkit"):
            if got >= 2:
                break
            try:
                if src == "pexels":
                    pg.goto(f"https://www.pexels.com/search/videos/{urllib.parse.quote(q)}/?orientation=landscape",
                            wait_until="domcontentloaded", timeout=40000)
                else:
                    pg.goto(f"https://mixkit.co/free-stock-video/{q.replace(' ', '-')}/",
                            wait_until="domcontentloaded", timeout=40000)
                pg.wait_for_timeout(5000)
                for _ in range(3):
                    pg.mouse.wheel(0, 1500); pg.wait_for_timeout(1200)
                htmltxt = pg.content()
                found = re.findall(r'https://[^"\'\s>]+?\.mp4[^"\'\s>]*', htmltxt) + mp4s
                found = [html.unescape(u) for u in found]
                if src == "pexels":
                    found = [u for u in found if "videos.pexels.com" in u]
                    # prefer HD renditions
                    found.sort(key=lambda u: (("1920" not in u and "hd" not in u), len(u)))
                else:
                    found = [u for u in found if "mixkit" in u]
                    found.sort(key=lambda u: ("large" not in u and "1080" not in u))
                seen_ids = set()
                for u in found:
                    if got >= 2:
                        break
                    vid = re.findall(r"\d{5,}", u)
                    key = vid[0] if vid else u
                    if key in seen_ids:
                        continue
                    seen_ids.add(key)
                    tmp = f"/tmp/{code}_{src}_{got}.mp4"
                    try:
                        r = requests.get(u, headers={"User-Agent": BUA, "Referer": "https://www.pexels.com/" if src == "pexels" else "https://mixkit.co/"}, timeout=120)
                        if r.status_code != 200 or len(r.content) < 200000:
                            continue
                        open(tmp, "wb").write(r.content)
                    except Exception:
                        continue
                    dst = f"{A}/video/{code}_{src}_{got + 1}.mp4"
                    if ffmpeg_clip(tmp, dst, 15):
                        CREDITS.append(dict(code=code, file=dst, source=u, license=f"{src} free licence"))
                        got += 1; log(f"  {code} {src} {u[:90]}")
                log("stock", code, src, q, "found", len(found), "got", got)
            except Exception as e:
                log("stock fail", code, src, str(e)[:100])
        ctx.close()
    b.close(); pw.stop()


def sec_s1_url(pg):
    pg.goto("https://www.sec.gov/cgi-bin/browse-edgar?company=anthropic&type=S-1&owner=include&count=40&action=getcompany",
            wait_until="domcontentloaded", timeout=40000)
    pg.wait_for_timeout(1500)
    docs = pg.query_selector("a#documentsbutton")
    if not docs:
        # maybe a company list first
        a = pg.query_selector("table.tableFile2 a[href*='CIK']") or pg.query_selector("a[href*='action=getcompany&CIK']")
        if a:
            a.click(); pg.wait_for_timeout(1500)
            docs = pg.query_selector("a#documentsbutton")
    if not docs:
        return None
    docs.click(); pg.wait_for_timeout(1500)
    link = pg.query_selector("table.tableFile a[href$='.htm']")
    return link.get_attribute("href") if link else None


def record_screens(rows):
    pw, b = browser()
    for code, url, secs in rows:
        try:
            ctx = b.new_context(viewport={"width": 1920, "height": 1080}, user_agent=BUA if url != "SEC_S1" else
                                "VideoAssetsBot research-bot@example.com", record_video_dir="/tmp/rec",
                                record_video_size={"width": 1920, "height": 1080})
            pg = ctx.new_page()
            target = url
            if url == "SEC_S1":
                href = sec_s1_url(pg)
                if not href:
                    log("SEC: no S-1 found"); ctx.close(); continue
                target = urllib.parse.urljoin("https://www.sec.gov", href)
            pg.goto(target, wait_until="domcontentloaded", timeout=45000)
            pg.wait_for_timeout(3000)
            pg.evaluate(KILL_OVERLAYS)
            if url == "SEC_S1":
                pg.evaluate("""() => { const els=[...document.querySelectorAll('p,font,span,b,div')];
                  const h=els.find(e=>/^\\s*RISK FACTORS\\s*$/i.test(e.innerText||'')); if(h) h.scrollIntoView(); }""")
                pg.wait_for_timeout(800)
            steps = int(secs * 10)
            for _ in range(steps):
                pg.mouse.wheel(0, 9); pg.wait_for_timeout(100)
            vpath = pg.video.path()
            ctx.close()
            ffmpeg_clip(vpath, f"{A}/screens/{code}.mp4", secs + 2)
            CREDITS.append(dict(code=code, file=f"{A}/screens/{code}.mp4", source=target, license="screen recording"))
            log("screen", code, target)
        except Exception as e:
            log("screen fail", code, str(e)[:150])
    b.close(); pw.stop()


def run(name, fn, *a):
    if not want(name):
        return
    log(f"===== {name}")
    try:
        fn(*a)
    except Exception:
        log(traceback.format_exc()[-1500:])


t0 = time.time()
run("people", grab_images, "people", JOBS["people"], "photos")
run("places", grab_images, "places", JOBS["places"], "photos")
run("logos", grab_logos, JOBS["logos"])
run("commons_video", grab_commons_video, JOBS["commons_video"])
run("headlines", shoot_headlines, half("headlines", JOBS["headlines"]))
run("screens", record_screens, JOBS["screens"])
run("stock", stock_clips, half("stock", JOBS["stock"]))

old = []
if os.path.exists(f"{A}/credits.json"):
    old = json.load(open(f"{A}/credits.json"))
seen = {c["file"] for c in CREDITS}
json.dump([c for c in old if c["file"] not in seen] + CREDITS, open(f"{A}/credits.json", "w"), indent=1)
open(f"{A}/log.txt", "w").write("\n".join(LOG) + f"\n\ntook {time.time() - t0:.0f}s\n")
log("done", round(time.time() - t0), "s")

"""Screenshot the real source pages at 2x and locate exact quoted sentences. A quote that is not found verbatim on the page is reported and skipped."""
import os, json, sys
from playwright.sync_api import sync_playwright
PX = os.environ.get('HTTPS_PROXY')
PAGES = {
 'imagery': ('https://blog.google/products/maps/google-maps-101-how-imagery-powers-our-map/', [
    ('cams', 'each equipped with nine cameras that capture high-definition imagery from every vantage point possible'),
    ('miles', 'more than 10 million miles of Street View imagery'),
    ('pop', 'covering more than 98% of the entire population'),
    ('lidar', 'lidar sensors that use laser beams to accurately measure distance'),
    ('meter', 'with accuracy down to the meter')]),
 'mapworld': ('https://blog.google/products/maps/google-maps-101-how-we-map-world/', [
    ('sources', 'Our data comes from more than 1,000 third-party sources from all over the world.'),
    ('buildings', 'enabling us to map as many buildings in one year as we mapped in the previous 10')]),
 'tiles': ('https://developers.google.com/maps/documentation/javascript/coordinates', [
    ('zoom0', 'we assume a map at zoom level 0 is a single tile of the base tile size'),
    ('px256', 'the basic Mercator Google Maps tile is 256 x 256 pixels'),
    ('deg85', 'approximately +/- 85 degrees')]),
 'gps': ('https://www.gps.gov/gps-accuracy', [
    ('acc', 'GPS-enabled smartphones are typically accurate to within a 4.9 m (16 ft.) radius under open sky')]),
 'bluedot': ('https://support.google.com/maps/answer/2839911?hl=en&co=GENIE.Platform%3DAndroid', [
    ('circle', 'You could be anywhere within the light blue circle.'),
    ('wifi', 'The location of nearby Wi-Fi networks helps Maps know where you are.')]),
 'traffic101': ('https://blog.google/products/maps/google-maps-101-how-ai-helps-predict-traffic-and-determine-routes/', [
    ('billion', 'over 1 billion kilometers are driven with Google Maps'),
    ('f280', 'typically has vehicles traveling at a speed of 65mph between 6-7am, but only at 15-20mph in the late afternoon'),
    ('p97', 'our predictions have been consistently accurate for over 97% of trips'),
    ('quality', 'Is the road paved or unpaved, or covered in gravel, dirt or mud?'),
    ('highway', 'driving down a highway is often more efficient than taking a smaller road with multiple stops'),
    ('gov', 'authoritative data from local governments and real-time feedback from users')]),
 'bright2009': ('https://googleblog.blogspot.com/2009/08/bright-side-of-sitting-in-traffic.html', [
    ('bits', "your phone sends anonymous bits of data back to Google describing how fast you're moving"),
    ('thousands', 'across thousands of phones moving around a city at any given time'),
    ('delete', 'we find the start and end points of every trip and permanently delete that data')]),
 'deepmind': ('https://deepmind.google/discover/blog/traffic-prediction-with-advanced-graph-neural-networks/', [
    ('p50', 'improve the accuracy of real time ETAs by up to 50%'),
    ('super', 'consisting of multiple adjacent segments of road that share significant traffic volume')]),
}
JS_FIND = r"""
(q) => {
  const norm = s => s.replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/ /g,' ');
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {acceptNode(n){
     const p=n.parentElement; if(!p) return NodeFilter.FILTER_REJECT; const t=p.tagName;
     if(t==='SCRIPT'||t==='STYLE'||t==='NOSCRIPT'||t==='TEMPLATE') return NodeFilter.FILTER_REJECT;
     const r=p.getClientRects(); if(!r.length) return NodeFilter.FILTER_REJECT; return NodeFilter.FILTER_ACCEPT;}});
  let nodes=[], full='', map=[];
  while(w.nextNode()){ const n=w.currentNode, s=norm(n.nodeValue);
    for(let i=0;i<s.length;i++){ const ch=s[i]; const ws=/\s/.test(ch);
      if(ws){ if(full.length && full[full.length-1]!==' '){ full+=' '; map.push([n,i]); } } else { full+=ch; map.push([n,i]); } } }
  const idx = full.indexOf(norm(q).replace(/\s+/g,' '));
  if(idx<0) return null;
  const a=map[idx], b=map[idx+norm(q).replace(/\s+/g,' ').length-1];
  const r=document.createRange(); r.setStart(a[0],a[1]); r.setEnd(b[0],b[1]+1);
  let blk=a[0].parentElement; while(blk && !/^(P|LI|DIV|SECTION|ARTICLE|TD|BLOCKQUOTE)$/.test(blk.tagName)) blk=blk.parentElement;
  blk.scrollIntoView({block:'center'});
  const rects=[...r.getClientRects()].map(x=>[x.left,x.top,x.width,x.height]).filter(x=>x[2]>2&&x[3]>4);
  const bb=blk.getBoundingClientRect();
  return {rects, block:[bb.left,bb.top,bb.width,bb.height], text:r.toString()};
}
"""
HIDE = """() => { for (const e of document.querySelectorAll('*')) { const s=getComputedStyle(e); if((s.position==='fixed'||s.position==='sticky') ) e.style.setProperty('display','none','important'); }
  for (const sel of ['[class*=cookie]','[id*=cookie]','[class*=consent]','devsite-snackbar','[aria-label*=cookie i]']) document.querySelectorAll(sel).forEach(e=>e.style.setProperty('display','none','important')); }"""
os.makedirs('shots', exist_ok=True); meta = {}
only = sys.argv[1:]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', headless=True, args=['--no-sandbox'], proxy={'server': PX} if PX else None)
    ctx = b.new_context(ignore_https_errors=True, viewport={'width': 1280, 'height': 1000}, device_scale_factor=2, locale='en-US',
                        user_agent='Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36')
    for key, (url, quotes) in PAGES.items():
        if only and key not in only: continue
        pg = ctx.new_page()
        try:
            pg.goto(url, timeout=60000, wait_until='domcontentloaded'); pg.wait_for_timeout(4000)
            pg.evaluate("""()=>{document.querySelectorAll('[hidden]').forEach(e=>e.removeAttribute('hidden')); document.querySelectorAll('details').forEach(d=>d.open=true); document.querySelectorAll('[class*=accordion] [class*=content],[class*=collapse]').forEach(e=>{e.style.setProperty('display','block','important');e.style.setProperty('height','auto','important');e.style.setProperty('visibility','visible','important')})}"""); pg.evaluate(HIDE); pg.evaluate('window.scrollTo(0,0)'); pg.wait_for_timeout(500)
            pg.screenshot(path=f'shots/{key}_top.png'); meta[key + '_top'] = {'url': url, 'title': pg.title()}
            for qk, q in quotes:
                res = pg.evaluate(JS_FIND, q)
                if not res or not res['rects']:
                    print('NOT FOUND', key, qk); continue
                pg.wait_for_timeout(350); pg.evaluate(HIDE)
                res = pg.evaluate(JS_FIND, q); pg.wait_for_timeout(250)
                res = pg.evaluate("(q)=>{ const f=%s; return f(q);}" % JS_FIND, q) if False else res
                # re-measure after scroll settled
                res2 = pg.evaluate(JS_FIND.replace("blk.scrollIntoView({block:'center'});", ''), q)
                bx, by, bw, bh = res2['block']; pad = 36
                x0 = max(0, min(bx - pad, 1280 - 60)); x1 = min(1280, bx + bw + pad)
                ry = [r[1] for r in res2['rects']]; rb = [r[1] + r[3] for r in res2['rects']]
                cy = (min(ry) + max(rb)) / 2; hh = min(max(bh + 2 * pad, 260), 620)
                hh = min(hh, 560)
                y0 = max(0, min(cy - hh / 2, 1000 - hh)) if bh > 520 else max(0, min(max(by - pad, cy - hh / 2), 1000 - hh)); y0 = max(0, min(y0, min(ry) - 30)); y1 = min(1000, max(y0 + hh, max(rb) + 30))
                pg.screenshot(path=f'shots/{key}_{qk}.png', clip={'x': x0, 'y': y0, 'width': x1 - x0, 'height': y1 - y0})
                meta[f'{key}_{qk}'] = {'url': url, 'quote': res2['text'], 'rects': [[(r[0] - x0) * 2, (r[1] - y0) * 2, r[2] * 2, r[3] * 2] for r in res2['rects']], 'size': [(x1 - x0) * 2, (y1 - y0) * 2]}
                print('ok', key, qk, len(res2['rects']), 'lines', flush=True)
        except Exception as e:
            print('ERR', key, str(e)[:200])
        pg.close()
    b.close()
old = json.load(open('shots/meta.json')) if os.path.exists('shots/meta.json') else {}
old.update(meta); json.dump(old, open('shots/meta.json', 'w'), indent=1)

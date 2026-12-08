"""save a web page as plain text for the research folder:  python3 h1/h2t.py <name> <url>"""
import sys, re, html, subprocess
UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36'
name, url = sys.argv[1], sys.argv[2]
s = subprocess.run(['curl', '-sL', '-m', '40', '-A', UA, url], capture_output=True).stdout.decode('utf-8', 'replace')
s = re.sub(r'<(script|style|noscript)[\s\S]*?</\1>', '', s); t = html.unescape(re.sub(r'<[^>]+>', '\n', s)); t = re.sub(r'[ \t]+', ' ', t); t = re.sub(r'\n\s*\n+', '\n', t)
open(f'{name}.txt', 'w').write(f'SOURCE: {url}\n\n' + t); print(name, len(t))

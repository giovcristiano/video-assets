#!/usr/bin/env python3
"""build.py <page> <goff> [extra js]  -> scripts/<page>.html from page_head.html + <page>.body.js"""
import sys
R = "/home/claude/gmvid/scripts/"; page, goff = sys.argv[1], sys.argv[2]; extra = sys.argv[3] if len(sys.argv) > 3 else ""
open(R + page + ".html", "w").write(open(R + "page_head.html").read() + f"<script>const PAGE='{page}';window.GOFF={goff};{extra}</script><script src=\"kit.js\"></script><script src=\"lib.js\"></script><script src=\"live.js\"></script><script src=\"gapp.js\"></script><script src=\"gkit.js\"></script>\n<script>\n" + open(R + page + ".body.js").read() + "</script></body></html>\n")

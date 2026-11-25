#!/usr/bin/env python3
"""Record a real terminal session (bytes + timestamps) from a pty, driven by a small script of keystrokes.
Output: real/<name>.cast.json = {cols, rows, events:[[t, base64]], marks:{name:t}}"""
import base64, fcntl, json, os, pty, re, select, struct, sys, termios, time


class Rec:
    def __init__(self, argv, env, cwd, cols=96, rows=26):
        self.cols, self.rows = cols, rows
        self.events, self.marks, self.buf = [], {}, b""
        pid, fd = pty.fork()
        if pid == 0:
            os.chdir(cwd)
            os.execvpe(argv[0], argv, env)
        self.pid, self.fd = pid, fd
        fcntl.ioctl(fd, termios.TIOCSWINSZ, struct.pack("HHHH", rows, cols, 0, 0))
        self.t0 = time.time()

    def now(self):
        return time.time() - self.t0

    def pump(self, dur):
        end = time.time() + dur
        got = False
        while True:
            left = end - time.time()
            if left <= 0:
                break
            r, _, _ = select.select([self.fd], [], [], min(left, 0.05))
            if r:
                try:
                    d = os.read(self.fd, 65536)
                except OSError:
                    break
                if not d:
                    break
                self.events.append([round(self.now(), 4), base64.b64encode(d).decode()])
                self.buf += d
                got = True
        return got

    def wait_for(self, pat, timeout=120):
        end = time.time() + timeout
        start = len(self.buf)
        while time.time() < end:
            self.pump(0.1)
            if re.search(pat, self.buf[max(0, start - 200):]):
                return True
        return False

    def wait_idle(self, idle=0.8, timeout=60):
        end = time.time() + timeout
        last = time.time()
        while time.time() < end:
            if self.pump(0.1):
                last = time.time()
            elif time.time() - last > idle:
                return True
        return False

    def type(self, text, cps=13):
        for i, ch in enumerate(text):
            os.write(self.fd, ch.encode())
            self.pump((1.0 / cps) * (0.7 + 0.6 * ((i * 37) % 10) / 10))

    def key(self, b):
        os.write(self.fd, b)

    def mark(self, name):
        self.marks[name] = round(self.now(), 4)

    def save(self, name):
        json.dump({"cols": self.cols, "rows": self.rows, "events": self.events, "marks": self.marks, "dur": round(self.now(), 3)},
                  open(f"/home/claude/acvid/real/{name}.cast.json", "w"))
        print(name, "events", len(self.events), "dur %.1fs" % self.now(), "marks", self.marks)

    def text(self):
        return re.sub(rb"\x1b\[[0-9;?]*[ -/]*[@-~]|\x1b\][^\x07]*\x07|\x1b[=>]", b"", self.buf).decode("utf-8", "replace")

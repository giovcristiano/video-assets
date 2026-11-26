"""One shared clock for every request to Wikimedia from this machine, so several searches running at once still
leave 7 seconds between requests (Commons answers 429 otherwise)."""
import fcntl, time, os
LOCK = '/tmp/nt_commons.lock'
def wait(gap=7.0):
    with open(LOCK, 'a+') as f:
        fcntl.flock(f, fcntl.LOCK_EX)
        f.seek(0); s = f.read().strip()
        last = float(s) if s else 0.0
        d = last + gap - time.time()
        if d > 0: time.sleep(d)
        f.seek(0); f.truncate(); f.write(str(time.time())); f.flush()

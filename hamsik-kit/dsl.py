"""Tiny script language for the football channel engine.
A script is a list of L(...) lines. Each line is one or more sentences of narration plus the visuals that play under it.
Visuals: P (photo), C (clip), X (special graphic). Overlays (O) hang on a visual. 'at' = the word in the line where the visual
(or overlay) starts, e.g. at="Lancaster" or at="goals#2" (second occurrence). No 'at' = split the line evenly."""

LINES = []


def L(text, *vis, hold=0.0, cid=None, bed=None):
    """hold: seconds of silence after the line (the narration stops, the clip's own sound comes up: a "goal pause").
    cid: chapter id/title for YouTube chapters. bed: background crowd source key from this line on."""
    LINES.append(dict(text=" ".join(text.split()), vis=list(vis), hold=hold, cid=cid, bed=bed))


def P(key, at=None, c=None, mode=None, g=False, z=None, ov=()):
    """Photo. c=(cx, cy, zoom) crop centre and zoom for full-frame; mode 'full'|'frame' (frame = print on blurred copy)."""
    return dict(kind="photo", key=key, at=at, c=c, mode=mode, g=g, z=z, ov=list(ov))


def C(src, t0, at=None, dur=None, speed=1.0, au=0.0, tail=0.0, ov=(), xy=None, cw=None, hg=1.0, asrc=None):
    """Clip from footage source `src` starting at source time t0. dur fixes its length (it may run past the line).
    au: level of the clip's own sound under the narration (a hold inside the clip raises it to full); tail: seconds the
    sound keeps going after the picture cuts away."""
    return dict(kind="clip", src=src, t0=t0, at=at, dur=dur, speed=speed, au=au, tail=tail, ov=list(ov), xy=xy, cw=cw, hg=hg, asrc=asrc)


def X(name, at=None, dur=None, ov=(), **kw):
    return dict(kind="x", name=name, at=at, dur=dur, ov=list(ov), kw=kw)


def O(kind, *args, at=None, **kw):
    """Overlay. kinds: lt(line1, line2, colour) lower third; big([(word, text, colour)...], size); stamp([(word, text)...]);
    title(word1, word2)."""
    return dict(kind=kind, args=list(args), at=at, kw=kw)

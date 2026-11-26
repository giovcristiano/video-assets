"""Tiny vectorised sphere tracer for soft 3D 'clay' icons."""
import numpy as np


def nrm(v):
    return v / (np.linalg.norm(v, axis=-1, keepdims=True) + 1e-9)


def length(v):
    return np.sqrt((v * v).sum(-1))


# ------------------------------------------------------------ primitives
def sd_sphere(p, c, r):
    return length(p - np.asarray(c, np.float32)) - r


def sd_ellipsoid(p, c, r):
    q = (p - np.asarray(c, np.float32))
    r = np.asarray(r, np.float32)
    k0 = length(q / r)
    k1 = length(q / (r * r))
    return k0 * (k0 - 1) / (k1 + 1e-9)


def sd_torus(p, c, R, r, Rm=None):
    q = p - np.asarray(c, np.float32)
    if Rm is not None:
        q = q @ Rm
    a = np.sqrt(q[:, 0] ** 2 + q[:, 2] ** 2) - R
    return np.sqrt(a * a + q[:, 1] ** 2) - r


def sd_disc(p, c, R0, R1, h, rr, Rm=None):
    """Flat annulus (ring system) in the local xz plane, rounded by rr."""
    q = p - np.asarray(c, np.float32)
    if Rm is not None:
        q = q @ Rm
    rad = np.sqrt(q[:, 0] ** 2 + q[:, 2] ** 2)
    dx = np.abs(rad - (R0 + R1) / 2) - (R1 - R0) / 2 + rr
    dy = np.abs(q[:, 1]) - h + rr
    return np.sqrt(np.maximum(dx, 0) ** 2 + np.maximum(dy, 0) ** 2) + np.minimum(np.maximum(dx, dy), 0) - rr


def sd_capsule(p, a, b, r):
    a = np.asarray(a, np.float32); b = np.asarray(b, np.float32)
    pa, ba = p - a, b - a
    h = np.clip((pa @ ba) / (ba @ ba), 0, 1)
    return length(pa - ba * h[:, None]) - r


def sd_round_cone(p, a, b, r1, r2):
    a = np.asarray(a, np.float32); b = np.asarray(b, np.float32)
    ba = b - a
    l2 = float(ba @ ba)
    rr = r1 - r2
    a2 = l2 - rr * rr
    il2 = 1.0 / l2
    pa = p - a
    y = pa @ ba
    z = y - l2
    w = pa * l2 - ba[None, :] * y[:, None]
    x2 = (w * w).sum(-1)
    y2 = y * y * l2
    z2 = z * z * l2
    k = np.sign(rr) * rr * rr * x2
    d1 = np.sqrt(x2 + z2) * il2 - r2
    d2 = np.sqrt(x2 + y2) * il2 - r1
    d3 = (np.sqrt(np.maximum(x2 * a2 * il2, 0)) + y * rr) * il2 - r1
    return np.where(np.sign(z) * a2 * z2 > k, d1, np.where(np.sign(y) * a2 * y2 < k, d2, d3))


def smin(a, b, k):
    h = np.clip(0.5 + 0.5 * (b - a) / k, 0, 1)
    return b * (1 - h) + a * h - k * h * (1 - h)


def smax(a, b, k):
    return -smin(-a, -b, k)


def rot_x(d):
    a = np.radians(d); c, s = np.cos(a), np.sin(a)
    return np.array([[1, 0, 0], [0, c, -s], [0, s, c]], np.float32)


def rot_z(d):
    a = np.radians(d); c, s = np.cos(a), np.sin(a)
    return np.array([[c, -s, 0], [s, c, 0], [0, 0, 1]], np.float32)


def rot_y(d):
    a = np.radians(d); c, s = np.cos(a), np.sin(a)
    return np.array([[c, 0, s], [0, 1, 0], [-s, 0, c]], np.float32)


def align_y(axis):
    """Rotation whose columns map local axes so local +y goes to `axis` (for q = (p-c) @ R)."""
    y = np.asarray(axis, np.float32); y = y / np.linalg.norm(y)
    t = np.array([1, 0, 0], np.float32) if abs(y[0]) < 0.9 else np.array([0, 0, 1], np.float32)
    x = np.cross(y, t); x /= np.linalg.norm(x)
    z = np.cross(x, y)
    return np.stack([x, y, z], 1).astype(np.float32)


# ------------------------------------------------------------ tracer
def camera_rays(W, cam, target, fov):
    cam = np.asarray(cam, np.float32); target = np.asarray(target, np.float32)
    f = nrm(target - cam)
    r = nrm(np.cross(f, np.array([0, 1, 0], np.float32)))
    u = np.cross(r, f)
    j, i = np.mgrid[0:W, 0:W].astype(np.float32)
    x = (i + 0.5) / W * 2 - 1
    y = -((j + 0.5) / W * 2 - 1)
    fl = 1 / np.tan(np.radians(fov) / 2)
    rd = x[..., None] * r + y[..., None] * u + fl * f
    rd = nrm(rd.reshape(-1, 3)).astype(np.float32)
    ro = np.broadcast_to(cam, rd.shape).astype(np.float32)
    return ro, rd


def march(sdf, ro, rd, steps=110, tmax=30.0, eps=4e-4):
    N = len(rd)
    t = np.zeros(N, np.float32)
    hit = np.zeros(N, bool)
    alive = np.arange(N)
    for _ in range(steps):
        p = ro[alive] + rd[alive] * t[alive, None]
        d = sdf(p)[0]
        t[alive] += d * 0.9
        h = d < eps * np.maximum(t[alive], 1)
        hit[alive[h]] = True
        keep = (~h) & (t[alive] < tmax)
        alive = alive[keep]
        if len(alive) == 0:
            break
    return t, hit


def normal(sdf, p, e=1e-3):
    k = np.array([[1, -1, -1], [-1, -1, 1], [-1, 1, -1], [1, 1, 1]], np.float32)
    n = np.zeros_like(p)
    for kk in k:
        n += kk * sdf(p + kk * e)[0][:, None]
    return nrm(n)


def soft_shadow(sdf, p, L, k=10.0, steps=40, tmin=0.02, tmax=6.0):
    res = np.ones(len(p), np.float32)
    t = np.full(len(p), tmin, np.float32)
    for _ in range(steps):
        d = sdf(p + L * t[:, None])[0]
        res = np.minimum(res, k * d / t)
        t += np.clip(d, 0.02, 0.3)
        if (t > tmax).all():
            break
    return np.clip(res, 0, 1)


def ambient_occ(sdf, p, n):
    occ = np.zeros(len(p), np.float32)
    sca = 1.0
    for i in range(5):
        h = 0.02 + 0.16 * i / 4
        d = sdf(p + n * h)[0]
        occ += (h - d) * sca
        sca *= 0.85
    return np.clip(1 - 2.2 * occ, 0, 1)

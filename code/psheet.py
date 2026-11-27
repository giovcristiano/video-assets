"""python psheet.py out.jpg [cols]: one frame per shot (60% through), rendered in parallel, tiled."""
import sys, os
os.environ["OMP_NUM_THREADS"] = "1"
import numpy as np, cv2
from multiprocessing import Pool
import render
def one(s):
    t = s["t0"] + 0.6 * (s["t1"] - s["t0"])
    f = render.frame(t)
    im = cv2.resize(f, (480, 270), interpolation=cv2.INTER_AREA)
    cv2.putText(im, s["sid"], (6, 20), cv2.FONT_HERSHEY_SIMPLEX, 0.6, (255, 255, 0), 2)
    return im
if __name__ == "__main__":
    with Pool(64) as p: tiles = p.map(one, render.SHOTS)
    cols = 8
    while len(tiles) % cols: tiles.append(np.zeros_like(tiles[0]))
    rows = [np.hstack(tiles[i:i + cols]) for i in range(0, len(tiles), cols)]
    cv2.imwrite(sys.argv[1], np.vstack(rows)[:, :, ::-1], [cv2.IMWRITE_JPEG_QUALITY, 80])

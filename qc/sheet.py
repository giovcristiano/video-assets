"""Contact sheets of stills: python3 qc/sheet.py <prefix> <out_prefix>"""
import cv2, numpy as np, glob, os, sys
cv2.setNumThreads(2)
fs = sorted(glob.glob(f"/home/claude/sleep/px/ai/{sys.argv[1]}*.png"))
tiles = []
for f in fs:
    im = cv2.resize(cv2.imread(f), (480, 270), interpolation=cv2.INTER_AREA)
    cv2.rectangle(im, (0, 0), (230, 18), (0, 0, 0), -1)
    cv2.putText(im, os.path.basename(f)[:-4], (4, 13), cv2.FONT_HERSHEY_SIMPLEX, 0.45, (255, 255, 255), 1)
    tiles.append(im)
while len(tiles) % 4: tiles.append(np.zeros_like(tiles[0]))
rows = [np.hstack(tiles[i:i + 4]) for i in range(0, len(tiles), 4)]
for k in range(0, len(rows), 4):
    cv2.imwrite(f"{sys.argv[2]}_{k // 4 + 1}.jpg", np.vstack(rows[k:k + 4]), [cv2.IMWRITE_JPEG_QUALITY, 85])
print(len(fs))

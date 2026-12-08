"""Cut a person out of a photo the channel owner supplied (background removed, nothing else changed).
  python3 cutout.py <in.jpg> <out.png>
Uses the isnet-general-use model already on this machine (~/.u2net). The face is never altered or generated: only the background goes."""
import sys, os, numpy as np, onnxruntime as ort
from PIL import Image, ImageFilter
_S = None
def mask(im):
    global _S
    if _S is None: _S = ort.InferenceSession(os.path.expanduser('~/.u2net/isnet-general-use.onnx'), providers=['CPUExecutionProvider'])
    x = np.asarray(im.convert('RGB').resize((1024, 1024), Image.LANCZOS)).astype(np.float32) / 255.; x = (x - .5) / 1.; x = x.transpose(2, 0, 1)[None]
    y = _S.run(None, {_S.get_inputs()[0].name: x})[0][0, 0]; y = (y - y.min()) / (y.max() - y.min() + 1e-8)
    return Image.fromarray((y * 255).astype(np.uint8)).resize(im.size, Image.LANCZOS)
def cut(src, dst):
    im = Image.open(src).convert('RGB'); m = mask(im); a = np.asarray(m).astype(np.float32) / 255.; a = np.clip((a - .12) / .76, 0, 1) ** .9     # firm the edge up a little
    m2 = Image.fromarray((a * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(.7)); out = im.convert('RGBA'); out.putalpha(m2)
    bb = m2.point(lambda v: 255 if v > 20 else 0).getbbox(); out = out.crop(bb) if bb else out; out.save(dst); print(dst, out.size)
if __name__ == '__main__': cut(sys.argv[1], sys.argv[2])

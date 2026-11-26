# prep.py NAME...  : turns px/NAME.png (the 1280x720 painted still from ElevenLabs) into px/NAME_360.png, the 640x360 canvas the engine loads.
# BOX resize = each canvas pixel is the average of a 2x2 block, which keeps the painting's pixel grid crisp. Never use bilinear or lanczos here.
import sys, os
from PIL import Image
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'px')
for n in sys.argv[1:]:
    Image.open(f'{D}/{n}.png').convert('RGB').resize((640, 360), Image.BOX).save(f'{D}/{n}_360.png'); print('ok', n)

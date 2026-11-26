import sys,subprocess
from PIL import Image
pg=sys.argv[1]; ts=[float(x) for x in sys.argv[2:]]
subprocess.run(['python3','/home/claude/abvid/scripts/render.py',pg,'stills']+[str(t) for t in ts],capture_output=True)
W=640;H=360;rows=(len(ts)+2)//3;sh=Image.new('RGB',(W*3,H*rows),'black')
for i,t in enumerate(ts): sh.paste(Image.open(f'/home/claude/abvid/frames/{pg}_{t:06.2f}.jpg').resize((W,H)),((i%3)*W,(i//3)*H))
sh.save(f'/home/claude/abvid/frames/sheet_{pg}.jpg',quality=82)

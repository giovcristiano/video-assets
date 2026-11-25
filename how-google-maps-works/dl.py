import json,subprocess,os,time,re
from PIL import Image
items=json.load(open('ph/items.json'))
picks={1:'sv_pin',2:'sv_black',3:'sv_blue',4:'sv_rig',5:'sv_close',6:'sv_fleet',13:'sv_white',17:'earth_a',19:'earth_c',14:'earth_flat',27:'traffic_day',25:'traffic_night',26:'traffic_jam',34:'construction',37:'gravel',35:'gravel2',48:'skyline',59:'ortho_maritime',56:'ortho_embarc',49:'router_a',53:'router_b',68:'i280_aerial',63:'i280_road',60:'sf_plane',62:'sf_plane2',70:'gps_museum',72:'gps_render',81:'tower_drone',91:'servers',105:'berlin_night'}
os.makedirs('ph/hi',exist_ok=True)
def good(f,minw):
    try:
        im=Image.open(f); im.load(); return im.size[0]>=minw
    except Exception: return False
for rnd in range(4):
    for i,n in picks.items():
        it=items[i]; f=f'ph/hi/{n}.jpg'; minw=min(1200,it['w'])
        if good(f,minw): continue
        u=re.sub(r'/\d+px-','/1920px-',it['thumb']) if it['w']>2000 else it['url']
        subprocess.run(['curl','-s','-m','120','-L','-A','SoftwareWorksVideo/0.1 (educational video; github.com/giovcristiano)','-o',f,u])
        if not good(f,minw):
            time.sleep(6); subprocess.run(['curl','-s','-m','180','-L','-A','SoftwareWorksVideo/0.1 (educational video; github.com/giovcristiano)','-o',f,it['url']])
        print(rnd,n,good(f,minw),flush=True); time.sleep(4)
    time.sleep(20)
print('DONE')

import urllib.parse, os
from playwright.sync_api import sync_playwright
CH='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
T=[('thumb1_weapons_dead', dict(img='il_t_second.png',size='115%',pos='50% 40%',vx='55%',text='He fired.<br>His weapons <u>died.</u>',tcss='left:56px;bottom:140px;top:auto',kick='TEHRAN · 19 SEPTEMBER 1976',kcss='left:62px;bottom:46px',ins='f4_iiaf_3.jpg',iw='330',ih='230',icap='An Iranian F-4, 1970s',icss='right:70px;top:80px')),
   ('thumb2_the_cable', dict(img='il_t_strobes.png',size='120%',pos='50% 35%',vx='50%',text='The UFO report<br>the US <u>classified.</u>',tcss='left:56px;bottom:140px;top:auto',kick='DECLASSIFIED · DIA 1976',kcss='left:62px;bottom:46px',ins='doc_msg1.jpg',iw='230',ih='290',icap='The real cable',icss='right:60px;top:40px')),
   ('thumb3_two_jets', dict(img='il_t_f4_night.png',size='cover',pos='50% 50%',vx='60%',text='2 jets.<br>1 light.<br><u>No answer.</u>',tcss='left:56px;top:50px;font-size:104px',kick='THE 1976 TEHRAN UFO INCIDENT',kcss='left:62px;bottom:46px;font-size:28px'))]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=CH,headless=True,args=['--allow-file-access-from-files']); pg=b.new_page(viewport={'width':1280,'height':720})
    for name,q in T:
        pg.goto('file://'+os.path.abspath('thumb.html').replace(' ','%20')+'?'+urllib.parse.urlencode(q)); pg.wait_for_timeout(700)
        pg.screenshot(path=f'{name}.jpg',type='jpeg',quality=92); print(name)
    b.close()

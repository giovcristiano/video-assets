"""Ten thumbnails (1280x720) for The Entire Story of Among Us. Every picture is Innersloth's own press-kit art or screenshot (nothing redrawn);
text is Nunito ExtraBold with a hard dark outline, one accent word in the Crewmate cyan or the Impostor red."""
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance
K='/home/claude/amongus/dl/press/'; O='/home/claude/amongus/thumbs/'
F=lambda s: ImageFont.truetype('/home/claude/amongus/fonts/Nunito-800.ttf', s); PX=lambda s: ImageFont.truetype('/home/claude/amongus/fonts/VT323.ttf', s)
CY=(125,249,243); RD=(255,59,59); YL=(255,214,60); WH=(255,255,255)
def bg(path, zoom=1.0, cx=.5, cy=.5, bright=1.0, blur=0):
    im=Image.open(K+path).convert('RGB'); w,h=im.size; s=max(1280/w,720/h)*zoom; im=im.resize((int(w*s)+1,int(h*s)+1),Image.LANCZOS); w,h=im.size
    x=int(max(0,min(w-1280,(w-1280)*cx))); y=int(max(0,min(h-720,(h-720)*cy))); im=im.crop((x,y,x+1280,y+720))
    if blur: im=im.filter(ImageFilter.GaussianBlur(blur))
    return ImageEnhance.Brightness(im).enhance(bright)
def shade(im, side='left', a=215):
    g=Image.new('L',(1280,720),0); d=ImageDraw.Draw(g)
    for x in range(1280):
        t=x/1279; v={'left':max(0,1-t*1.55),'right':max(0,(t-.35)*1.55),'bottom':0,'full':.55}[side]; d.line([(x,0),(x,720)],fill=int(min(1,v)*a))
    if side=='bottom':
        for y in range(720): d.line([(0,y),(1280,y)],fill=int(max(0,(y/719-.38)*1.6)*a))
    return Image.composite(Image.new('RGB',(1280,720),(5,6,12)),im,g)
def text(im, lines, x, y, size=120, gap=8, anchor='l', font=F, stroke=10):
    d=ImageDraw.Draw(im)
    for parts in lines:
        f=font(parts[0][2] if len(parts[0])>2 else size); w=sum(d.textlength(q[0],font=font(q[2] if len(q)>2 else size)) for q in parts); cx=x if anchor=='l' else x-w/2 if anchor=='m' else x-w
        hmax=0
        for q in parts:
            t,col=q[0],q[1]; sz=q[2] if len(q)>2 else size; f=font(sz)
            d.text((cx+6,y+8),t,font=f,fill=(0,0,0),stroke_width=stroke,stroke_fill=(0,0,0)); d.text((cx,y),t,font=f,fill=col,stroke_width=stroke,stroke_fill=(8,9,16)); cx+=d.textlength(t,font=f); hmax=max(hmax,sz)
        y+=int(hmax*1.04)+gap
    return im
def save(im,n): im.save(f'{O}AmongUs_thumb_{n:02d}.jpg',quality=93); print(n)
A='Promo & Key Art Images/'; S='Screenshots/'
save(text(shade(bg('KeyArt_AU_16x9.png',1.25,.95,.75),'left'),[[('3 PEOPLE',WH)],[('500M',CY,170)],[('PLAYERS',WH)]],56,150,118),1)
save(text(shade(bg(S+'EmergencyMeeting.png',1.0,.5,.5,.95),'bottom',235),[[('THE ',WH),('ENTIRE',YL),(' STORY',WH)]],640,548,112,anchor='m'),2)
save(text(shade(bg(S+'Impostor_Kill_1.png',1.15,.6,.5),'left',225),[[('IT WENT',WH)],[('VIRAL',RD,190)],[('THEN IT NEARLY BROKE THEM',WH,50)]],50,150,112),3)
save(text(shade(bg(S+'RoleScreen.png',1.0,.5,.9,.9),'full',120),[[('WHO COPIED',WH)],[('AMONG US?',RD,150)]],640,300,104,anchor='m'),4)
save(text(shade(bg(S+'Lobby.png',1.2,.75,.5),'left',230),[[('MADE BY',WH)],[('3',CY,300)],[('PEOPLE',WH)]],70,90,112),5)
save(text(shade(bg(A+'Polus_Promo_16x9.png',1.0,.5,.5),'bottom',240),[[('ALMOST ',WH,110),('500M',CY,170)],[('PLAYERS IN ONE MONTH',WH,72)]],640,410,150,anchor='m'),6)
save(text(shade(bg(A+'Airship_Promo_16x9.png',1.05,.9,.4),'left',225),[[('THEY',WH)],[('CANCELLED',RD,132)],[('THE SEQUEL',WH)]],46,170,112),7)
save(text(shade(bg(A+'Among Us Discussion.png',1.0,.5,.3),'bottom',240),[[('THE RISE AND ',WH),('FALL',RD)],[('OF AMONG US',WH)]],640,470,104,anchor='m'),8)
save(text(shade(bg(S+'EjectScreen.png',1.0,.5,.5,1.0),'full',60),[[('Among Us',WH,96)],[('was ejected.',WH,96)],[('WHAT HAPPENED?',CY,84)]],640,170,84,anchor='m',stroke=7),9)
save(text(shade(bg(A+'The Fungle.png',1.1,.9,.5),'left',225),[[('8 YEARS',CY,150)],[('OF AMONG US',WH,96)],[('the whole story',YL,64)]],50,210,112),10)

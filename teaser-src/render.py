# -*- coding: utf-8 -*-
"""Teaser Traditional Friday — 25 s, 1080x1920, 30 fps.
Chaque plan est calé sur une attaque de parole relevée dans la voix off."""
import math, os, random
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance, ImageFont

W,H,FPS,DUR = 1080,1920,30,25.0
N = int(DUR*FPS)
A = "/tmp/claude-0/s/782651167954/scratchpad/teaser/ass/"
O = "/tmp/claude-0/s/782651167954/scratchpad/teaser/out/"
VO = 1.30                                   # la voix démarre à 1,30 s

CREME=(247,240,225); GRENAT=(142,20,32); GRENAT2=(168,29,42)
OR=(212,160,23); OR2=(232,181,58); VERT=(30,122,60); ORANGE=(226,98,27); ENCRE=(26,18,8)
F="/usr/share/fonts/opentype/inter/InterDisplay-Black.otf"
FB="/usr/share/fonts/opentype/inter/Inter-Bold.otf"
FS="/usr/share/fonts/opentype/inter/Inter-SemiBold.otf"
FI="/usr/share/fonts/truetype/liberation/LiberationSerif-Italic.ttf"
_fc={}
def fnt(p,s):
    k=(p,int(s))
    if k not in _fc: _fc[k]=ImageFont.truetype(p,int(s))
    return _fc[k]

AS={n:Image.open(A+n+".png").convert("RGB") for n in
    ("medaillon_hd","medaillon_bg","titre","date","esmt","bandeau","danseurs","frise","fond","affiche")}

# ---------- temps : t audio -> t timeline
def a(t): return VO+t
CUE = dict(demain1=a(0.05), esmt=a(1.15), jean=a(3.35), baskets=a(4.35),
           demain2=a(5.55), bazin=a(6.15), wax=a(7.40), boubou=a(8.20),
           celui=a(9.75), date=a(11.50), titre=a(13.00), abba=a(14.35),
           culture=a(16.45), unite=a(17.30), foi=a(18.10),
           demain3=a(18.80), habille=a(19.50), ettoi=a(21.05))

# ---------- utilitaires
def eo(x,p=3): x=max(0.,min(1.,x)); return 1-(1-x)**p
def ei(x,p=3): x=max(0.,min(1.,x)); return x**p
def clamp(x,lo=0.,hi=1.): return max(lo,min(hi,x))
def punch(age,d=0.26,over=0.30):
    """échelle qui claque : part grand, rebondit, se pose"""
    if age<0: return None
    if age>=d: return 1.0
    u=age/d
    return 1+over*(1-eo(u,2.2))*math.cos(u*math.pi*0.9)

def cover(im,w,h,zoom=1.0,cx=.5,cy=.5):
    s=max(w/im.width,h/im.height)*zoom
    r=im.resize((max(1,int(im.width*s)),max(1,int(im.height*s))),Image.LANCZOS)
    x=int((r.width-w)*cx); y=int((r.height-h)*cy)
    return r.crop((x,y,x+w,y+h))

def fitw(im,w):
    return im.resize((w,max(1,int(im.height*w/im.width))),Image.LANCZOS)

def paste_scaled(bg,im,cx,cy,scale,alpha=1.0):
    if scale<=0.001 or alpha<=0.004: return
    w=max(1,int(im.width*scale)); h=max(1,int(im.height*scale))
    r=im.resize((w,h),Image.LANCZOS)
    x=int(cx-w/2); y=int(cy-h/2)
    if alpha>=0.999: bg.paste(r,(x,y))
    else:
        m=Image.new("L",(w,h),int(255*alpha)); bg.paste(r,(x,y),m)

def txt(d,cx,cy,s,size,col,path=F,track=0.0,anchor="mm"):
    """texte centré, avec interlettrage"""
    f=fnt(path,size)
    if abs(track)<0.001:
        d.text((cx,cy),s,font=f,fill=col,anchor=anchor); return
    tr=size*track
    wid=sum(d.textlength(c,font=f)+tr for c in s)-tr
    x=cx-wid/2
    for c in s:
        d.text((x,cy),c,font=f,fill=col,anchor="lm"); x+=d.textlength(c,font=f)+tr

def tw(d,s,size,path=F,track=0.0):
    f=fnt(path,size); tr=size*track
    return sum(d.textlength(c,font=f)+tr for c in s)-tr

def fit_size(d,s,maxw,start,path=F,track=0.0):
    sz=start
    while sz>12 and tw(d,s,sz,path,track)>maxw: sz-=2
    return sz

def circ(im,marge=0.02):
    """découpe l'image en disque : finies les rosaces à coins carrés"""
    n=min(im.size); im=im.crop(((im.width-n)//2,(im.height-n)//2,(im.width+n)//2,(im.height+n)//2))
    s=4; m=Image.new("L",(n//s,n//s),0)
    ImageDraw.Draw(m).ellipse([int(n*marge/s),int(n*marge/s),n//s-int(n*marge/s),n//s-int(n*marge/s)],fill=255)
    m=m.resize((n,n),Image.BILINEAR).filter(ImageFilter.GaussianBlur(n//90))
    r=im.convert("RGBA"); r.putalpha(m); return r

def pose(bg,rgba,cx,cy,scale,alpha=1.0,rot=0.0):
    if scale<=0.001 or alpha<=0.004: return
    im=rgba.rotate(rot,resample=Image.BICUBIC) if abs(rot)>0.01 else rgba
    w=max(1,int(im.width*scale)); h=max(1,int(im.height*scale))
    r=im.resize((w,h),Image.LANCZOS)
    if alpha<0.999:
        al=r.getchannel("A").point(lambda v:int(v*alpha)); r.putalpha(al)
    bg.paste(r.convert("RGB"),(int(cx-w/2),int(cy-h/2)),r)

def ftxt(im,cx,cy,s,size,col,alpha=1.0,path=None,track=0.0):
    """texte en fondu, par couche alpha"""
    path=path or F
    ov=Image.new("RGBA",(W,H),(0,0,0,0)); d=ImageDraw.Draw(ov)
    c=(col[0],col[1],col[2],int(255*clamp(alpha)))
    f=fnt(path,int(size)); tr=size*track
    wid=sum(d.textlength(ch,font=f)+tr for ch in s)-tr
    x=cx-wid/2
    for ch in s:
        d.text((x,cy),ch,font=f,fill=c,anchor="lm"); x+=d.textlength(ch,font=f)+tr
    return Image.alpha_composite(im.convert("RGBA"),ov).convert("RGB")

def vignette(im,force=0.55):
    w,h=im.size; s=6
    m=Image.new("L",(w//s,h//s),0); dm=ImageDraw.Draw(m)
    dm.ellipse([-w//(s*4),-h//(s*5),w//s+w//(s*4),h//s+h//(s*5)],fill=255)
    m=m.resize((w,h),Image.BILINEAR).filter(ImageFilter.GaussianBlur(w//14))
    noir=Image.new("RGB",(w,h),(0,0,0))
    return Image.composite(im,Image.blend(im,noir,force),m)

def grain(im,amt=5,seed=0):
    if amt<=0: return im
    r=random.Random(seed); w,h=im.size
    n=Image.new("L",(w//3,h//3))
    n.putdata([128+r.randint(-amt*4,amt*4) for _ in range((w//3)*(h//3))])
    n=n.resize((w,h),Image.BILINEAR)
    return Image.blend(im,Image.merge("RGB",(n,n,n)),0.045)

# ---------- fonds pré-calculés
FOND=cover(AS["fond"],W,H,1.6)
FOND=ImageEnhance.Brightness(FOND).enhance(1.04)
NOIR=Image.new("RGB",(W,H),(8,5,4))
def fond_chaud(c1=(26,10,8),c2=(96,30,14)):
    g=Image.new("RGB",(2,H))
    for y in range(H):
        u=y/H
        g.putpixel((0,y),tuple(int(c1[i]+(c2[i]-c1[i])*(1-abs(u-.45)*1.7)) for i in range(3)))
        g.putpixel((1,y),g.getpixel((0,y)))
    return g.resize((W,H),Image.BILINEAR)
CHAUD=fond_chaud()

AS.update({n:Image.open(A+n+".png").convert("RGB") for n in ("tB","tC","tD")})
MED=AS["medaillon_hd"]; MEDB=AS["medaillon_bg"]
import importlib.util as _iu
_sp=_iu.spec_from_file_location("mandala","/tmp/claude-0/s/782651167954/scratchpad/teaser/mandala.py")
_m=_iu.module_from_spec(_sp); _sp.loader.exec_module(_m)
ROS=_m.mandala(900,5); ROSB=_m.mandala(760,11)
AS["danseurs"]=AS["danseurs"].crop((0,int(AS["danseurs"].height*.07),AS["danseurs"].width,int(AS["danseurs"].height*.90)))
DANS=cover(AS["danseurs"],W,H,1.0,.5,.42)
FRISE=fitw(AS["frise"],W)
TITRE=fitw(AS["titre"],int(W*.96))
DATEI=fitw(AS["date"],int(W*.95))
ESMTI=fitw(AS["esmt"],int(W*.88))
BAND=fitw(AS["bandeau"],int(W*.95))
AFF=fitw(AS["affiche"],W)

# tissus plein cadre pour les trois mots
TISSU=[cover(AS["tB"],W,H,1.10,.5,.45),
       cover(AS["tC"],W,H,1.35,.42,.5),
       cover(AS["tD"],W,H,2.30,.52,.70)]

def plan_a(t,d):   # L'APPEL — la rosace s'ouvre sur fond noir
    im=NOIR.copy()
    u=clamp(t/1.35)
    gl=Image.new("RGB",(W,H),(0,0,0)); dg=ImageDraw.Draw(gl)
    R=int(W*(.18+.46*eo(u,2)))
    dg.ellipse([W//2-R,int(H*.37)-R,W//2+R,int(H*.37)+R],fill=(168,66,18))
    im=Image.blend(im,gl.filter(ImageFilter.GaussianBlur(W//8)),0.8)
    sc=(0.20+0.92*eo(u,2.4))*(W*0.78/ROS.width)
    pose(im,ROS,W/2,H*0.37,sc,clamp(u*1.6),-t*22)
    age=t-CUE["demain1"]
    if age>=0:
        p=punch(age,0.24,0.34)
        dd=ImageDraw.Draw(im)
        sz=fit_size(dd,"DEMAIN",W*0.88,205,F,.03)*p
        im=ftxt(im,W/2,H*0.76,"DEMAIN",sz,CREME,1.0,F,.03)
        u2=eo(clamp((age-0.30)/0.35))
        if u2>0:
            d2=ImageDraw.Draw(im)
            lw=int(W*0.24*u2); d2.rectangle([W//2-lw,int(H*0.845),W//2+lw,int(H*0.845)+6],fill=OR2)
    return im

def plan_b(t,d):   # LE VISAGE — l'ESMT change de visage
    im=FOND.copy()
    pose(im,ROS,W*0.92,H*0.055,W*0.78/ROS.width,0.95,-t*14)
    pose(im,ROSB,W*0.04,H*0.955,W*0.66/ROSB.width,0.9,t*11)
    dd=ImageDraw.Draw(im)
    age=t-CUE["esmt"]
    p=punch(age,0.28,0.30) or 0
    if p: paste_scaled(im,ESMTI,W/2,H*0.44,p,clamp(age*7))
    a2=age-0.80
    if a2>=0:
        dd=ImageDraw.Draw(im)
        u=eo(clamp(a2/0.45))
        s=fit_size(dd,"CHANGE DE VISAGE",W*0.84,86,F,.06)
        txt(dd,W/2,H*0.60+40*(1-u),"CHANGE DE VISAGE",s,GRENAT,F,.06)
        lw=int(W*0.30*u)
        dd.rectangle([W//2-lw,int(H*0.655),W//2+lw,int(H*0.655)+5],fill=OR)
    return im

def barre(im,y,prog,col=GRENAT2,ep=26):
    """coup de pinceau qui barre un mot"""
    if prog<=0: return
    d=ImageDraw.Draw(im)
    x0=int(W*0.12); x1=int(x0+(W*0.76)*eo(prog,2))
    for i in range(5):
        o=int((i-2)*ep*0.22); e=ep-abs(i-2)*4
        d.line([(x0,y+o+6),(x1,y+o-6)],fill=col,width=max(2,e))

def plan_c(t,d):   # LE REFUS — oublie le jean / les baskets
    im=FOND.copy()
    dd=ImageDraw.Draw(im)
    txt(dd,W/2,H*0.30,"OUBLIE",fit_size(dd,"OUBLIE",W*0.5,64,F,.22),(150,130,105),F,.22)
    for mot,cue,yy in (("LE JEAN",CUE["jean"],0.44),("LES BASKETS",CUE["baskets"],0.60)):
        age=t-cue
        if age<-0.02: continue
        p=punch(age,0.20,0.26) or 1
        s=fit_size(dd,mot,W*0.84,152,F,.02)*p
        y=H*yy
        txt(dd,W/2,y,mot,s,ENCRE,F,.02)
        barre(im,int(y),clamp((age-0.16)/0.22))
        dd=ImageDraw.Draw(im)
    sh=0
    for cue in (CUE["jean"],CUE["baskets"]):
        g=t-cue-0.16
        if 0<=g<0.18: sh=max(sh,(1-g/0.18)*16)
    if sh>1:
        r=random.Random(int(t*120)); dx,dy=r.randint(-int(sh),int(sh)),r.randint(-int(sh),int(sh))
        im=im.transform((W,H),Image.AFFINE,(1,0,dx,0,1,dy),resample=Image.BILINEAR)
    return im

MOTS_TISSU=[("BAZIN",CUE["bazin"],0),("WAX",CUE["wax"],1),("BOUBOU",CUE["boubou"],2)]
def plan_d(t,d):   # LES TISSUS
    idx=0
    for i,(m,c,k) in enumerate(MOTS_TISSU):
        if t>=c-0.03: idx=i
    mot,cue,ti=MOTS_TISSU[idx]
    age=t-cue
    im=TISSU[ti].copy()
    z=1.0+0.07*clamp(age/1.1)
    if z>1.001: im=cover(im,W,H,z)
    im=vignette(ImageEnhance.Brightness(im).enhance(0.66),0.78)
    dd=ImageDraw.Draw(im)
    p=punch(age,0.20,0.32) or 1
    s=fit_size(dd,mot,W*0.88,230,F,.01)*p
    # ombre portée
    txt(dd,W/2+6,H*0.5+8,mot,s,(0,0,0),F,.01)
    txt(dd,W/2,H*0.5,mot,s,CREME,F,.01)
    if age<0.09:
        im=im.filter(ImageFilter.GaussianBlur(14*(1-age/0.09)))
    return im

def plan_e(t,d):   # L'HÉRITAGE — les danseurs
    age=t-CUE["celui"]
    im=cover(AS["danseurs"],W,H,1.02+0.08*clamp(age/1.6),.5,.42)
    im=vignette(im,0.5)
    dd=ImageDraw.Draw(im)
    bas=Image.new("RGB",(W,int(H*0.30)),(0,0,0))
    m=Image.new("L",(W,int(H*0.30)))
    for y in range(bas.height): m.paste(Image.new("L",(W,1),int(215*(y/bas.height)**1.3)),(0,y))
    im.paste(bas,(0,H-bas.height),m)
    dd=ImageDraw.Draw(im)
    for i,(l,dl) in enumerate((("Celui qui raconte",0.0),("d'où tu viens.",0.45))):
        u=eo(clamp((age-dl)/0.5))
        if u<=0: continue
        sz=fit_size(dd,l,W*0.82,86,FI,.01)
        im=ftxt(im,W/2,H*0.795+i*104+26*(1-u),l,sz,CREME,u,FI,.01)
    return im

def plan_f(t,d):   # LA DATE
    im=FOND.copy()
    pose(im,ROS,W*0.93,H*0.05,W*0.72/ROS.width,0.9,-t*9)
    pose(im,ROSB,W*0.04,H*0.96,W*0.66/ROSB.width,0.9,t*8)
    ad=t-CUE["date"]
    if ad>=0:
        u=eo(clamp(ad/0.42)); p=punch(ad,0.26,0.22) or 1
        paste_scaled(im,DATEI,W/2,H*0.54-30*(1-u),p,u)
        dd=ImageDraw.Draw(im)
        lw=int(W*0.34*eo(clamp((ad-0.25)/0.5)))
        dd.rectangle([W//2-lw,int(H*0.615),W//2+lw,int(H*0.615)+6],fill=OR)
    at=t-CUE["titre"]
    if at>=0:
        p=punch(at,0.28,0.30) or 1
        paste_scaled(im,TITRE,W/2,H*0.30,p*0.92,clamp(at*6))
    return im

def plan_g(t,d):   # LA SIGNATURE — Abba, Parti Union
    im=FOND.copy()
    pose(im,ROS,W*0.92,H*0.06,W*0.72/ROS.width,0.55,-t*9)
    pose(im,ROSB,W*0.05,H*0.95,W*0.66/ROSB.width,0.55,t*8)
    ag=t-CUE["abba"]
    paste_scaled(im,ESMTI,W/2,H*0.30,0.92,clamp(ag*4)*0.95)
    u=eo(clamp(ag/0.45))
    paste_scaled(im,BAND,W*0.5-(1-u)*W*1.0,H*0.52,1.0,clamp(ag*6))
    u2=eo(clamp((ag-0.75)/0.55))
    if u2>0:
        dd=ImageDraw.Draw(im)
        sz=fit_size(dd,"DANS LE CADRE DES CAMPAGNES ÉLECTORALES",W*0.80,38,FS,.08)
        im=ftxt(im,W/2,H*0.655,"DANS LE CADRE DES CAMPAGNES ÉLECTORALES",sz,(128,106,80),u2,FS,.08)
        im=ftxt(im,W/2,H*0.655+52,"DE NOTRE ÉCOLE",sz,(128,106,80),u2,FS,.08)
    return im

TROIS=[("CULTURE",CUE["culture"],GRENAT2),("UNITÉ",CUE["unite"],OR2),("FOI",CUE["foi"],VERT)]
def plan_h(t,d):   # LES TROIS MOTS
    im=CHAUD.copy()
    pose(im,ROS,W*0.5,H*0.5,W*1.45/ROS.width,0.17,t*18)
    dd=ImageDraw.Draw(im)
    for i,(mot,cue,col) in enumerate(TROIS):
        age=t-cue
        if age<0: continue
        p=punch(age,0.18,0.30) or 1
        y=H*(0.32+i*0.19)
        s=fit_size(dd,mot,W*0.80,165,F,.03)*p
        txt(dd,W/2+5,y+6,mot,s,(0,0,0),F,.03)
        txt(dd,W/2,y,mot,s,CREME,F,.03)
        lw=int(W*0.22*eo(clamp((age-0.12)/0.3)))
        dd.rectangle([W//2-lw,int(y+s*0.62),W//2+lw,int(y+s*0.62)+7],fill=col)
    return im

BAS=int(H*0.255)
def plan_i(t,d):   # L'AFFICHE
    im=Image.new("RGB",(W,H),CREME)
    ah=t-CUE["habille"]
    if ah<0:
        im=CHAUD.copy()
        pose(im,ROS,W*0.5,H*0.5,W*1.45/ROS.width,0.17,t*18)
        dd=ImageDraw.Draw(im)
        ad3=t-CUE["demain3"]
        if ad3>=0:
            p=punch(ad3,0.2,0.3) or 1
            s=fit_size(dd,"DEMAIN",W*0.8,190,F,.02)*p
            txt(dd,W/2,H*0.47,"DEMAIN",s,CREME,F,.02)
        return im
    u=eo(clamp(ah/0.55),2.5)
    sc=(1.0+0.16*(1-u))
    y0=int(H*0.035)
    paste_scaled(im,AFF,W/2,y0+AFF.height*sc/2,sc,1.0)
    # bande basse grenat
    d2=ImageDraw.Draw(im)
    by=H-BAS
    d2.rectangle([0,by,W,H],fill=GRENAT)
    f2=cover(AS["frise"],W,int(BAS*0.26),1.0,.5,.5)
    im.paste(f2,(0,by))
    d2=ImageDraw.Draw(im)
    s=fit_size(d2,"L'ESMT S'HABILLE",W*0.80,96,F,.03)
    uu=eo(clamp((ah-0.25)/0.4))
    txt(d2,W/2,by+BAS*0.47+30*(1-uu),"L'ESMT S'HABILLE",s,CREME,F,.03)
    ae=t-CUE["ettoi"]
    if ae>=0:
        p=punch(ae,0.22,0.35) or 1
        s2=fit_size(d2,"ET TOI ?",W*0.6,126,F,.04)*p
        txt(d2,W/2,by+BAS*0.80,"ET TOI ?",s2,OR2,F,.04)
    # balayage de lumière sur l'affiche
    g=t-(CUE["habille"]+1.1)
    if 0<=g<0.85:
        uu=g/0.85
        sw=Image.new("RGB",(W,H),(0,0,0)); ds=ImageDraw.Draw(sw)
        x=int(-W*0.4+uu*W*1.8)
        ds.polygon([(x,0),(x+int(W*0.22),0),(x+int(W*0.42),H),(x+int(W*0.20),H)],fill=(120,105,80))
        sw=sw.filter(ImageFilter.GaussianBlur(40))
        im=Image.blend(im,Image.blend(im,Image.new("RGB",(W,H),(255,255,255)),0.5),0.0)
        im=Image.eval(Image.blend(im,sw,0.0),lambda v:v)
        base=im.copy(); add=Image.blend(base,sw,0.35)
        im=Image.blend(base,add,0.8*math.sin(uu*math.pi))
    return im

# ---------- découpage
PLANS=[(0.00,CUE["esmt"]-0.10,plan_a),
       (CUE["esmt"]-0.10,CUE["jean"]-0.12,plan_b),
       (CUE["jean"]-0.12,CUE["bazin"]-0.22,plan_c),
       (CUE["bazin"]-0.22,CUE["celui"]-0.14,plan_d),
       (CUE["celui"]-0.14,CUE["date"]-0.12,plan_e),
       (CUE["date"]-0.12,CUE["abba"]-0.14,plan_f),
       (CUE["abba"]-0.14,CUE["culture"]-0.16,plan_g),
       (CUE["culture"]-0.16,CUE["demain3"]-0.14,plan_h),
       (CUE["demain3"]-0.14,DUR,plan_i)]

def rendu(t):
    for s,e,fn in PLANS:
        if s<=t<e: return fn(t,t-s)
    return PLANS[-1][2](t,t-PLANS[-1][0])

if __name__=="__main__":
    import sys
    deb=int(sys.argv[1]) if len(sys.argv)>1 else 0
    fin=int(sys.argv[2]) if len(sys.argv)>2 else N
    for i in range(deb,fin):
        t=i/FPS
        im=rendu(t)
        if t<0.35: im=Image.blend(Image.new("RGB",(W,H),(0,0,0)),im,eo(t/0.35))
        if t>DUR-0.5: im=Image.blend(Image.new("RGB",(W,H),(0,0,0)),im,eo((DUR-t)/0.5))
        im=grain(im,4,i)
        im.save(f"{O}f{i:04d}.jpg",quality=92)
        if i%60==0: print("frame",i,f"{t:.2f}s",flush=True)
    print("fini",fin-deb,"frames")

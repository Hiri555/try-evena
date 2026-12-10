# -*- coding: utf-8 -*-
"""TOUTES LES COULEURS — teaser Traditional Friday, 26,8 s, 1080x1920.
Chaque coupe tombe sur une attaque relevée dans la musique."""
import math, random, importlib.util as iu
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance, ImageFont

W,H,FPS,DUR = 1080,1920,30,26.80
N=int(DUR*FPS)
ASS="/tmp/claude-0/s/782651167954/scratchpad/teaser/ass/"
O="/tmp/claude-0/s/782651167954/scratchpad/nations/out/"

CREME=(247,240,225); GRENAT=(142,20,32); OR=(212,160,23); OR2=(232,181,58)
ENCRE=(21,14,8); SABLE=(156,134,104)
F="/usr/share/fonts/opentype/inter/InterDisplay-Black.otf"
FS="/usr/share/fonts/opentype/inter/Inter-SemiBold.otf"
_fc={}
def fnt(p,s):
    k=(p,int(s))
    if k not in _fc: _fc[k]=ImageFont.truetype(p,int(s))
    return _fc[k]

# ------- les nations de l'école, avec leurs couleurs nationales
NATIONS=[
 ("SÉNÉGAL",      [(0,133,63),(253,239,66),(227,27,35),(16,10,6),(247,240,225)]),
 ("MALI",         [(20,181,58),(252,209,22),(206,17,38),(16,10,6),(247,240,225)]),
 ("CÔTE D'IVOIRE",[(247,127,0),(247,240,225),(0,158,96),(16,10,6),(252,209,22)]),
 ("GUINÉE",       [(206,17,38),(252,209,22),(0,148,96),(16,10,6),(247,240,225)]),
 ("BURKINA FASO", [(239,43,45),(0,158,73),(255,244,42),(16,10,6),(247,240,225)]),
 ("NIGER",        [(224,82,6),(247,240,225),(13,176,43),(16,10,6),(252,209,22)]),
 ("BÉNIN",        [(0,135,81),(252,209,22),(232,17,45),(16,10,6),(247,240,225)]),
 ("TOGO",         [(0,106,78),(255,206,0),(210,16,52),(16,10,6),(247,240,225)]),
 ("CAMEROUN",     [(0,122,94),(206,17,38),(252,209,22),(16,10,6),(247,240,225)]),
 ("GABON",        [(0,158,96),(252,209,22),(58,117,196),(16,10,6),(247,240,225)]),
 ("TCHAD",        [(0,38,100),(254,203,0),(198,12,48),(16,10,6),(247,240,225)]),
 ("MAURITANIE",   [(0,98,51),(255,196,0),(205,42,62),(16,10,6),(247,240,225)]),
 ("CONGO",        [(0,149,67),(251,222,74),(220,36,31),(16,10,6),(247,240,225)]),
 ("MADAGASCAR",   [(252,61,50),(0,126,58),(247,240,225),(16,10,6),(252,209,22)]),
]

# ------- la rosace wax, repeinte aux couleurs de chaque pays
sp=iu.spec_from_file_location("mand","/tmp/claude-0/s/782651167954/scratchpad/teaser/mandala.py")
mand=iu.module_from_spec(sp); sp.loader.exec_module(mand)
def rosace(pal,n=760,seed=5):
    old=mand.PAL[:]
    mand.PAL[:]=[pal[0],pal[2],pal[1],pal[3],pal[0],pal[4],pal[2]]
    r=mand.mandala(n,seed); mand.PAL[:]=old; return r
ROSACES=[rosace(p,760,5+i) for i,(_,p) in enumerate(NATIONS)]
ROS_OR=rosace([(168,29,42),(30,122,60),(212,160,23),(21,14,8),(247,240,225)],900,5)

AS={n:Image.open(ASS+n+".png").convert("RGB") for n in ("titre","date","esmt","bandeau","affiche","fond","tB")}
fitw=lambda im,w: im.resize((w,max(1,int(im.height*w/im.width))),Image.LANCZOS)
TITRE=fitw(AS["titre"],int(W*.96)); DATEI=fitw(AS["date"],int(W*.95))
ESMTI=fitw(AS["esmt"],int(W*.90)); BAND=fitw(AS["bandeau"],int(W*.95)); AFF=fitw(AS["affiche"],W)
def cover(im,w,h,z=1.0,cx=.5,cy=.5):
    s=max(w/im.width,h/im.height)*z
    r=im.resize((max(1,int(im.width*s)),max(1,int(im.height*s))),Image.LANCZOS)
    return r.crop((int((r.width-w)*cx),int((r.height-h)*cy),int((r.width-w)*cx)+w,int((r.height-h)*cy)+h))
FOND=ImageEnhance.Brightness(cover(AS["fond"],W,H,1.6)).enhance(1.04)
NOIR=Image.new("RGB",(W,H),ENCRE)

# ------- les coupes, relevées sur la musique
NAT_T=[2.310,3.332,4.098,4.865,5.631,6.397,7.163,7.941,8.707,9.741,10.519,11.273,12.051,12.817]
FIN_NAT=13.584
T_CONV, T_ECOLE, T_TITRE = 13.584, 15.615, 16.893
T_DATE, T_ESMT, T_ABBA   = 18.181, 20.747, 21.502
T_AFF,  T_ETTOI          = 22.802, 23.812
FLASH=[0.000,0.255,0.522,0.766]; T_VEND=1.022

clamp=lambda x,a=0.,b=1.: max(a,min(b,x))
eo=lambda x,p=3: 1-(1-clamp(x))**p
def punch(age,d=0.22,ov=0.26):
    if age<0: return None
    if age>=d: return 1.0
    u=age/d
    return 1+ov*(1-eo(u,2.2))*math.cos(u*math.pi*0.9)

def pose(bg,rgba,cx,cy,sc,al=1.0,rot=0.0):
    if sc<=0.002 or al<=0.004: return
    im=rgba.rotate(rot,resample=Image.BICUBIC) if abs(rot)>0.01 else rgba
    w=max(1,int(im.width*sc)); h=max(1,int(im.height*sc))
    r=im.resize((w,h),Image.LANCZOS)
    if al<0.999: r.putalpha(r.getchannel("A").point(lambda v:int(v*al)))
    bg.paste(r.convert("RGB"),(int(cx-w/2),int(cy-h/2)),r)

def plat(bg,im,cx,cy,sc,al=1.0):
    if sc<=0.002 or al<=0.004: return
    w=max(1,int(im.width*sc)); h=max(1,int(im.height*sc))
    r=im.resize((w,h),Image.LANCZOS); x,y=int(cx-w/2),int(cy-h/2)
    if al>=0.999: bg.paste(r,(x,y))
    else: bg.paste(r,(x,y),Image.new("L",(w,h),int(255*al)))

def larg(d,s,size,path,tr):
    f=fnt(path,int(size)); t=size*tr
    return sum(d.textlength(c,font=f)+t for c in s)-t
def taille(d,s,maxw,start,path=F,tr=0.0):
    z=start
    while z>12 and larg(d,s,z,path,tr)>maxw: z-=2
    return z
def ecrit(im,cx,cy,s,size,col,al=1.0,path=F,tr=0.0,ombre=0):
    ov=Image.new("RGBA",(W,H),(0,0,0,0)); d=ImageDraw.Draw(ov)
    f=fnt(path,int(size)); t=size*tr
    w=sum(d.textlength(c,font=f)+t for c in s)-t; x0=cx-w/2
    for dx,dy,c in ([(ombre,ombre,(0,0,0,int(170*al)))] if ombre else [])+[(0,0,(col[0],col[1],col[2],int(255*clamp(al))))]:
        x=x0+dx
        for ch in s:
            d.text((x,cy+dy),ch,font=f,fill=c,anchor="lm"); x+=d.textlength(ch,font=f)+t
    return Image.alpha_composite(im.convert("RGBA"),ov).convert("RGB")

def grain(im,i):
    r=random.Random(i); n=Image.new("L",(W//3,H//3))
    n.putdata([128+r.randint(-16,16) for _ in range((W//3)*(H//3))])
    n=n.resize((W,H),Image.BILINEAR)
    return Image.blend(im,Image.merge("RGB",(n,n,n)),0.04)

# ---------------- les plans
def p_ouverture(t):
    im=NOIR.copy()
    for k,ft in enumerate(FLASH):
        g=t-ft
        if 0<=g<0.22:
            u=1-g/0.22
            gl=Image.new("RGB",(W,H),(0,0,0)); R=int(W*(0.30+0.25*k))
            ImageDraw.Draw(gl).ellipse([W//2-R,int(H*.42)-R,W//2+R,int(H*.42)+R],fill=(190,78,22))
            im=Image.blend(im,gl.filter(ImageFilter.GaussianBlur(W//8)),0.75*u)
            pose(im,ROS_OR,W/2,H*0.42,(0.42+0.16*k)*(W*0.9/ROS_OR.width)*(0.9+0.2*u),0.55*u,-t*40)
    a=t-T_VEND
    if a>=0:
        p=punch(a,0.20,0.30)
        pose(im,ROS_OR,W/2,H*0.40,W*0.92/ROS_OR.width,0.95,-t*16)
        d=ImageDraw.Draw(im)
        z=taille(d,"CE VENDREDI",W*0.86,160,F,.08)*p
        im=ecrit(im,W/2,H*0.78,"CE VENDREDI",z,CREME,1.0,F,.08,5)
        u=eo(clamp((a-0.25)/0.35))
        lw=int(W*0.26*u)
        ImageDraw.Draw(im).rectangle([W//2-lw,int(H*0.845),W//2+lw,int(H*0.845)+6],fill=OR2)
    return im

def p_nation(t):
    i=0
    for k,tt in enumerate(NAT_T):
        if t>=tt-0.001: i=k
    nom,pal=NATIONS[i]; age=t-NAT_T[i]
    dom=pal[i%2]
    im=Image.new("RGB",(W,H),tuple(int(c*0.17)+8 for c in dom))
    gl=Image.new("RGB",(W,H),(0,0,0)); R=int(W*0.66)
    ImageDraw.Draw(gl).ellipse([W//2-R,int(H*.40)-R,W//2+R,int(H*.40)+R],fill=tuple(int(c*0.60) for c in dom))
    im=Image.blend(im,gl.filter(ImageFilter.GaussianBlur(W//9)),0.9)
    p=punch(age,0.17,0.17) or 1
    pose(im,ROSACES[i],W/2,H*0.40,p*W*0.90/ROSACES[i].width,1.0,-t*30+i*25)
    d=ImageDraw.Draw(im)
    z=taille(d,nom,W*0.90,118,F,.03)*p
    im=ecrit(im,W/2,H*0.775,nom,z,CREME,1.0,F,.03,5)
    bw=int(W*0.30*eo(clamp(age/0.18)))
    ImageDraw.Draw(im).rectangle([W//2-bw,int(H*0.845),W//2+bw,int(H*0.845)+8],fill=pal[1])
    if age<0.07: im=im.filter(ImageFilter.GaussianBlur(11*(1-age/0.07)))
    return im

def p_convergence(t):
    a=t-T_CONV
    im=NOIR.copy()
    u=eo(clamp(a/1.45),2.2)
    for i in range(14):
        ang=math.pi*2*i/14-math.pi/2
        r0=W*0.62; r=r0*(1-u)
        cx=W/2+r*math.cos(ang); cy=H*0.42+r*math.sin(ang)*0.75
        sc=(0.34-0.20*u)*W/ROSACES[i].width
        pose(im,ROSACES[i],cx,cy,sc,clamp(0.35+0.65*u),-t*26+i*25)
    if u>0.55:
        pose(im,ROS_OR,W/2,H*0.42,eo((u-0.55)/0.45)*W*0.96/ROS_OR.width,eo((u-0.55)/0.45),-t*16)
    ae=t-T_ECOLE
    if ae>=0:
        p=punch(ae,0.2,0.26) or 1
        d=ImageDraw.Draw(im)
        im=ecrit(im,W/2,H*0.80,"UNE SEULE ÉCOLE",taille(d,"UNE SEULE ÉCOLE",W*0.88,112,F,.04)*p,CREME,1.0,F,.04,5)
    else:
        d=ImageDraw.Draw(im)
        im=ecrit(im,W/2,H*0.80,"TOUTES LES COULEURS",taille(d,"TOUTES LES COULEURS",W*0.88,96,F,.05),OR2,eo(clamp(a/0.4)),F,.05,4)
    return im

def p_titre(t):
    im=FOND.copy()
    pose(im,ROS_OR,W*0.93,H*0.05,W*0.70/ROS_OR.width,0.85,-t*9)
    pose(im,ROS_OR,W*0.05,H*0.96,W*0.62/ROS_OR.width,0.85,t*8)
    a=t-T_TITRE
    p=punch(a,0.26,0.26) or 1
    plat(im,TITRE,W/2,H*0.40,p,clamp(a*6))
    u=eo(clamp((a-0.55)/0.5))
    if u>0:
        d=ImageDraw.Draw(im)
        im=ecrit(im,W/2,H*0.60,"SORS TON PLUS BEAU",taille(d,"SORS TON PLUS BEAU",W*0.84,76,F,.06),GRENAT,u,F,.06)
        lw=int(W*0.28*u); ImageDraw.Draw(im).rectangle([W//2-lw,int(H*0.655),W//2+lw,int(H*0.655)+5],fill=OR)
    return im

def p_date(t):
    im=FOND.copy()
    pose(im,ROS_OR,W*0.93,H*0.05,W*0.70/ROS_OR.width,0.8,-t*9)
    pose(im,ROS_OR,W*0.05,H*0.96,W*0.62/ROS_OR.width,0.8,t*8)
    a=t-T_DATE
    if a>=0:
        u=eo(clamp(a/0.5)); p=punch(a,0.28,0.2) or 1
        plat(im,DATEI,W/2,H*0.44-26*(1-u),p,u)
        lw=int(W*0.33*eo(clamp((a-0.3)/0.6)))
        ImageDraw.Draw(im).rectangle([W//2-lw,int(H*0.515),W//2+lw,int(H*0.515)+6],fill=OR)
    u3=eo(clamp((a-0.55)/0.5))
    if u3>0 and t<T_ESMT:
        d=ImageDraw.Draw(im)
        im=ecrit(im,W/2,H*0.60,"TRADITIONAL FRIDAY",taille(d,"TRADITIONAL FRIDAY",W*0.76,62,F,.10),GRENAT,u3,F,.10)
        im=ecrit(im,W/2,H*0.665,"TOUTES LES NATIONALITÉS SONT INVITÉES",
                 taille(d,"TOUTES LES NATIONALITÉS SONT INVITÉES",W*0.80,36,FS,.06),SABLE,u3,FS,.06)
    ae=t-T_ESMT
    if ae>=0:
        p=punch(ae,0.26,0.28) or 1
        plat(im,ESMTI,W/2,H*0.62,p,clamp(ae*6))
        u4=eo(clamp((ae-0.3)/0.4))
        if u4>0:
            d=ImageDraw.Draw(im)
            im=ecrit(im,W/2,H*0.74,"TOUTES LES NATIONALITÉS SONT INVITÉES",
                     taille(d,"TOUTES LES NATIONALITÉS SONT INVITÉES",W*0.82,40,FS,.06),SABLE,u4,FS,.06)
    return im

def p_abba(t):
    im=FOND.copy()
    pose(im,ROS_OR,W*0.93,H*0.05,W*0.70/ROS_OR.width,0.55,-t*9)
    pose(im,ROS_OR,W*0.05,H*0.96,W*0.62/ROS_OR.width,0.55,t*8)
    a=t-T_ABBA
    plat(im,ESMTI,W/2,H*0.33,0.92,clamp(a*5)*0.9)
    u=eo(clamp(a/0.42))
    plat(im,BAND,W*0.5-(1-u)*W*1.05,H*0.55,1.0,clamp(a*6))
    u2=eo(clamp((a-0.55)/0.45))
    if u2>0:
        d=ImageDraw.Draw(im)
        z=taille(d,"DANS LE CADRE DES CAMPAGNES ÉLECTORALES",W*0.80,36,FS,.08)
        im=ecrit(im,W/2,H*0.68,"DANS LE CADRE DES CAMPAGNES ÉLECTORALES",z,SABLE,u2,FS,.08)
        im=ecrit(im,W/2,H*0.68+50,"DE NOTRE ÉCOLE",z,SABLE,u2,FS,.08)
    return im

BAS=int(H*0.225)
def p_affiche(t):
    a=t-T_AFF
    im=Image.new("RGB",(W,H),CREME)
    u=eo(clamp(a/0.5),2.5); sc=1.0+0.14*(1-u)
    plat(im,AFF,W/2,int(H*0.028)+AFF.height*sc/2,sc,1.0)
    by=H-BAS
    d=ImageDraw.Draw(im); d.rectangle([0,by,W,H],fill=GRENAT)
    im.paste(cover(AS["tB"],W,int(BAS*0.17)),(0,by))
    d=ImageDraw.Draw(im)
    uu=eo(clamp((a-0.22)/0.4))
    im=ecrit(im,W/2,by+BAS*0.42+26*(1-uu),"TOUTES LES NATIONALITÉS",
             taille(d,"TOUTES LES NATIONALITÉS",W*0.84,70,F,.03),CREME,uu,F,.03)
    ae=t-T_ETTOI
    if ae>=0:
        p=punch(ae,0.22,0.3) or 1
        d=ImageDraw.Draw(im)
        im=ecrit(im,W/2,by+BAS*0.76,"ET TOI, TU VIENS EN QUOI ?",
                 taille(d,"ET TOI, TU VIENS EN QUOI ?",W*0.84,78,F,.02)*p,OR2,1.0,F,.02)
    g=a-1.0
    if 0<=g<0.8:
        uu=g/0.8
        sw=Image.new("RGB",(W,H),(0,0,0)); ds=ImageDraw.Draw(sw)
        x=int(-W*0.4+uu*W*1.8)
        ds.polygon([(x,0),(x+int(W*0.20),0),(x+int(W*0.40),H),(x+int(W*0.20),H)],fill=(125,108,82))
        sw=sw.filter(ImageFilter.GaussianBlur(44))
        im=Image.blend(im,Image.blend(im,sw,0.32),0.85*math.sin(uu*math.pi))
    return im

PLANS=[(0.0,NAT_T[0],p_ouverture),(NAT_T[0],FIN_NAT,p_nation),(FIN_NAT,T_TITRE,p_convergence),
       (T_TITRE,T_DATE,p_titre),(T_DATE,T_ABBA,p_date),(T_ABBA,T_AFF,p_abba),(T_AFF,DUR+1,p_affiche)]
def rendu(t):
    for s,e,f in PLANS:
        if s<=t<e: return f(t)
    return p_affiche(t)

if __name__=="__main__":
    import sys
    d=int(sys.argv[1]); f=int(sys.argv[2])
    for i in range(d,f):
        t=i/FPS; im=rendu(t)
        if t<0.22: im=Image.blend(Image.new("RGB",(W,H),(0,0,0)),im,eo(t/0.22))
        if t>DUR-0.45: im=Image.blend(Image.new("RGB",(W,H),(0,0,0)),im,eo((DUR-t)/0.45))
        grain(im,i).save(f"{O}f{i:04d}.jpg",quality=92)
        if i%80==0: print("frame",i,f"{t:.2f}s",flush=True)
    print("fini")

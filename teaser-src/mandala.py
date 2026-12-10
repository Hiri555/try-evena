# -*- coding: utf-8 -*-
"""Rosace wax dessinée au code : anneaux concentriques, dents, pointillés."""
import math, random
from PIL import Image, ImageDraw, ImageFilter
PAL=[(168,29,42),(30,122,60),(212,160,23),(26,18,8),(226,98,27),(247,240,225),(142,20,32)]

def mandala(N=1400,seed=5):
    r=random.Random(seed); S=N*2
    im=Image.new("RGBA",(S,S),(0,0,0,0)); d=ImageDraw.Draw(im)
    c=S/2
    def disque(rad,col): d.ellipse([c-rad,c-rad,c+rad,c+rad],fill=col)
    def anneau(r0,r1,n,cols,dec=0.0):
        for i in range(n):
            a0=360*i/n+dec; a1=360*(i+1)/n+dec
            d.pieslice([c-r1,c-r1,c+r1,c+r1],a0,a1,fill=cols[i%len(cols)])
        disque(r0,(0,0,0,0))
    def troue(rad):
        m=Image.new("L",(S,S),255); ImageDraw.Draw(m).ellipse([c-rad,c-rad,c+rad,c+rad],fill=0)
        im.putalpha(Image.composite(im.getchannel("A"),Image.new("L",(S,S),0),m.point(lambda v:v)))
    R=c*0.98
    # couronne dentelée
    dents=48; pts=[]
    for i in range(dents*2):
        ang=math.pi*2*i/(dents*2); rad=R if i%2==0 else R*0.90
        pts.append((c+rad*math.cos(ang), c+rad*math.sin(ang)))
    d.polygon(pts,fill=PAL[3])
    anneau(R*0.80,R*0.895,36,[PAL[0],PAL[2],PAL[1],PAL[3]])
    disque(R*0.80,PAL[5])
    # pointillés blancs
    for i in range(44):
        a=math.pi*2*i/44; rr=R*0.755; pr=R*0.022
        d.ellipse([c+rr*math.cos(a)-pr,c+rr*math.sin(a)-pr,c+rr*math.cos(a)+pr,c+rr*math.sin(a)+pr],fill=PAL[3])
    disque(R*0.72,PAL[0])
    # rayons
    for i in range(30):
        a0=360*i/30; a1=a0+6
        d.pieslice([c-R*0.72,c-R*0.72,c+R*0.72,c+R*0.72],a0,a1,fill=PAL[2])
    disque(R*0.60,PAL[3])
    anneau(R*0.46,R*0.60,24,[PAL[1],PAL[4],PAL[5],PAL[0]],7.5)
    disque(R*0.46,PAL[5])
    # losanges
    for i in range(16):
        a=math.pi*2*i/16; rr=R*0.385; s=R*0.058
        cx,cy=c+rr*math.cos(a),c+rr*math.sin(a)
        d.polygon([(cx,cy-s),(cx+s*.62,cy),(cx,cy+s),(cx-s*.62,cy)],fill=PAL[i%2 and 0 or 1])
    disque(R*0.30,PAL[6])
    for i,(rr,col) in enumerate(((0.265,PAL[2]),(0.225,PAL[3]),(0.185,PAL[2]),(0.145,PAL[0]),(0.10,PAL[2]))):
        disque(R*rr,col)
    # spirale centrale
    for k in range(260):
        u=k/260; ang=u*math.pi*7; rr=R*0.095*(1-u)
        d.ellipse([c+rr*math.cos(ang)-R*0.009,c+rr*math.sin(ang)-R*0.009,
                   c+rr*math.cos(ang)+R*0.009,c+rr*math.sin(ang)+R*0.009],fill=PAL[3])
    # masque circulaire net
    m=Image.new("L",(S,S),0); ImageDraw.Draw(m).ellipse([c-R,c-R,c+R,c+R],fill=255)
    m=m.filter(ImageFilter.GaussianBlur(S//600))
    a=im.getchannel("A").point(lambda v:v)
    im.putalpha(Image.composite(a,Image.new("L",(S,S),0),m))
    return im.resize((N,N),Image.LANCZOS)

if __name__=="__main__":
    mandala(900).save("/tmp/claude-0/s/782651167954/scratchpad/teaser/ass/rosace.png")
    bg=Image.new("RGB",(900,900),(247,240,225)); r=mandala(900)
    bg.paste(r.convert("RGB"),(0,0),r); bg.save("/tmp/claude-0/s/782651167954/scratchpad/teaser/ass/rosace-apercu.jpg",quality=92)
    print("rosace ok")

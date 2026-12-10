# -*- coding: utf-8 -*-
"""Percussions sabar/djembé de synthèse, calées sur les coupes du montage."""
import numpy as np
SR=44100; DUR=25.4
N=int(SR*DUR); L=np.zeros(N); R=np.zeros(N)
rng=np.random.default_rng(7)

def add(buf,t0,x,pan=0.0,g=1.0):
    i=int(t0*SR)
    if i<0: x=x[-i:]; i=0
    j=min(N,i+len(x))
    if j<=i: return
    buf[0][i:j]+=x[:j-i]*g*(1-max(0,pan))
    buf[1][i:j]+=x[:j-i]*g*(1+min(0,pan))
B=(L,R)
env=lambda n,d,a=0.002: np.exp(-np.arange(n)/SR/d)*np.minimum(1,np.arange(n)/(SR*a+1e-9))

def bass(t0,v=1.0,pan=0):
    n=int(SR*0.55); k=np.arange(n)/SR
    f=48+105*np.exp(-k/0.035)
    x=np.sin(2*np.pi*np.cumsum(f)/SR)*env(n,0.26,0.001)
    cl=rng.normal(0,1,int(SR*0.006))*np.exp(-np.arange(int(SR*0.006))/SR/0.0015)
    x[:len(cl)]+=cl*0.5
    add(B,t0,np.tanh(x*1.5)*0.9*v,pan)

def tone(t0,f=196,v=1.0,pan=0,d=0.5):
    """frappe de djembé : plusieurs modes de membrane"""
    n=int(SR*0.8); k=np.arange(n)/SR
    x=np.zeros(n)
    for m,(mf,mg,md) in enumerate(((1.0,1.0,1.0),(1.59,.42,.55),(2.14,.24,.38),(2.92,.12,.22))):
        x+=mg*np.sin(2*np.pi*f*mf*k+rng.random()*6)*np.exp(-k/(d*md))
    at=rng.normal(0,1,int(SR*0.012)); at*=np.exp(-np.arange(len(at))/SR/0.004)
    x[:len(at)]+=at*0.55
    add(B,t0,np.tanh(x*0.9)*0.55*v,pan)

def _bp(x,lo,hi):
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR)
    X*=np.exp(-((f-(lo+hi)/2)/((hi-lo)/1.6))**2)
    return np.fft.irfft(X,len(x))

def slap(t0,v=1.0,pan=0):
    n=int(SR*0.16); k=np.arange(n)/SR
    x=_bp(rng.normal(0,1,n),900,4200)*np.exp(-k/0.035)
    x+=np.sin(2*np.pi*430*k)*np.exp(-k/0.025)*0.35
    add(B,t0,np.tanh(x*1.2)*0.42*v,pan)

def tama(t0,f0,f1,v=1.0,pan=0):
    n=int(SR*0.4); k=np.arange(n)/SR
    f=f1+(f0-f1)*np.exp(-k/0.12)
    x=np.sin(2*np.pi*np.cumsum(f)/SR)*env(n,0.16,0.002)
    x+=np.sin(2*np.pi*np.cumsum(f*1.58)/SR)*env(n,0.09)*0.3
    add(B,t0,np.tanh(x*1.1)*0.4*v,pan)

def shaker(t0,v=1.0,pan=0):
    n=int(SR*0.07); k=np.arange(n)/SR
    x=_bp(rng.normal(0,1,n),5200,12000)*np.exp(-k/0.016)
    add(B,t0,x*0.3*v,pan)

def crash(t0,v=1.0,d=1.9):
    n=int(SR*2.6); k=np.arange(n)/SR
    x=_bp(rng.normal(0,1,n),2500,13000)*np.exp(-k/d)
    for f in (427,613,879,1310,1783):
        x+=np.sin(2*np.pi*f*k+rng.random()*6)*np.exp(-k/(d*0.55))*0.1
    x[:int(SR*.004)]*=np.linspace(0,1,int(SR*.004))
    add(B,t0,np.tanh(x*0.8)*0.33*v)

def boom(t0,v=1.0):
    """le gros impact des coupes"""
    n=int(SR*2.2); k=np.arange(n)/SR
    f=34+70*np.exp(-k/0.09)
    x=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-k/0.75)
    x+=_bp(rng.normal(0,1,n),60,300)*np.exp(-k/0.22)*0.5
    add(B,t0,np.tanh(x*1.3)*0.85*v)
    crash(t0,v*0.5,1.2)

def sub(t0,dur,f=49,v=1.0):
    n=int(SR*dur); k=np.arange(n)/SR
    x=(np.sin(2*np.pi*f*k)+0.3*np.sin(2*np.pi*f*2*k))*np.minimum(1,k/0.5)*np.minimum(1,(dur-k)/0.6)
    add(B,t0,x*0.3*v)

def riser(t0,dur,v=1.0):
    n=int(SR*dur); k=np.arange(n)/SR; u=k/dur
    f=140*(1+7*u**2.1)
    x=np.sin(2*np.pi*np.cumsum(f)/SR)*(u**1.6)
    x+=_bp(rng.normal(0,1,n),1500,9000)*(u**2.4)*0.8
    add(B,t0,np.tanh(x*0.8)*0.3*v)

# ---------------- la grille
BPM=104.0; BEAT=60/BPM; STEP=BEAT/4
DEB=1.35
SECTIONS=[(1.35,4.65,0.40),(4.65,6.85,0.68),(6.85,11.05,1.00),(11.05,12.80,0.30),
          (12.80,17.75,0.95),(17.75,20.10,0.78),(20.10,25.0,1.05)]
def dens(t):
    for s,e,g in SECTIONS:
        if s<=t<e: return g
    return 0.0

BASSE={0,6,10}; TON={4,12}; SLAP={3,7,11,14}; TAMA={9,15}
i=0
t=DEB
while t<24.6:
    st=i%16; g=dens(t)
    if g>0:
        acc=1.0+(0.35 if st==0 else 0)
        if st in BASSE and (g>0.5 or st==0): bass(t,g*acc*0.95)
        if st in TON and g>0.5:  tone(t,196 if st==4 else 165,g*0.9,0.18)
        if st in SLAP and g>0.6: slap(t,g*0.85,-0.22 if st%2 else 0.25)
        if st in TAMA and g>0.9: tama(t,250,150,g*0.7,0.3)
        if st%2==0 and g>0.35:   shaker(t,g*0.8,0.3)
        if st%2==1 and g>0.85:   shaker(t,g*0.5,-0.3)
    t+=STEP; i+=1

# ---------------- l'intro : roulement qui accélère
k=0.0; p=0.0
while p<1.28:
    tone(p,150+k*40,0.35+0.5*p,(-1)**int(k)*0.3,0.3)
    k+=1; p+=max(0.045,0.20*(1-p/1.3)**1.1)
sub(0.0,1.5,44,0.8)

# ---------------- les accents sur chaque coupe
boom(1.35,1.0)                       # DEMAIN
boom(2.45,0.62); 
for t0 in (4.65,5.65): boom(t0,0.55); slap(t0+0.02,1.0,0)
for t0 in (7.45,8.70,9.50): boom(t0,0.72); crash(t0,0.3,0.8)
boom(11.05,0.5); sub(11.05,1.8,41,0.9)
boom(12.80,0.8); boom(14.30,0.6); boom(15.65,0.6)
riser(16.25,1.5,0.9)
for t0,v in ((17.75,0.85),(18.60,0.9),(19.40,0.95)): boom(t0,v)
riser(19.45,0.62,1.0)
boom(20.80,1.15); crash(20.80,0.75,2.4)
boom(22.35,0.8)
crash(23.6,0.5,2.0); bass(23.6,0.9)
sub(20.8,4.0,41,0.85)

# ---------------- la respiration : sans creux, aucun impact ne ressort
COURBE=[(0.00,0.22),(1.20,0.85),(1.40,1.00),(2.60,0.60),(4.60,0.66),
        (4.70,0.80),(6.80,0.78),(7.00,0.95),(10.90,0.95),(11.10,0.34),
        (12.55,0.30),(12.80,0.92),(16.10,0.88),(16.30,0.72),(17.70,1.00),
        (20.45,0.92),(20.58,0.08),(20.74,0.08),(20.82,1.00),(23.60,1.00),
        (24.20,0.62),(25.40,0.10)]
xs=np.array([c[0] for c in COURBE]); ys=np.array([c[1] for c in COURBE])
gain=np.interp(np.arange(N)/SR,xs,ys)
w=int(SR*0.02); gain=np.convolve(gain,np.ones(w)/w,mode="same")
L*=gain; R*=gain

# ---------------- réverbération courte + mixage
def reverb(x,d=0.42,n=int(SR*0.5)):
    ir=rng.normal(0,1,n)*np.exp(-np.arange(n)/SR/d); ir[0]=1.0
    ir=_bp(ir,200,5200); ir/=np.abs(ir).max()
    return np.convolve(x,ir)[:len(x)]
for ch in (0,1):
    y=B[ch]
    B[ch][:]=y*0.86+reverb(y)*0.14

out=np.vstack([L,R])
# compression douce
e=np.maximum(np.abs(out[0]),np.abs(out[1]))
ww=int(SR*0.030)
sm=np.convolve(e,np.ones(ww)/ww,mode="same")
SEUIL=0.82
k=np.where(sm>SEUIL,(SEUIL/np.maximum(sm,1e-6))**0.28,1.0)   # compression légère
out*=k
out/=max(1e-9,np.abs(out).max()); out*=0.92
cr=20*np.log10(np.abs(out).max()/np.sqrt((out**2).mean()))
print("facteur de crête", round(float(cr),1), "dB  (plus c'est haut, plus ça frappe)")
np.int16(out.T*32767).tofile("/tmp/claude-0/s/782651167954/scratchpad/teaser/audio/musique.raw")
print("musique", round(len(L)/SR,2),"s  crête",round(float(np.abs(out).max()),3))

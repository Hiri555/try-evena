# -*- coding: utf-8 -*-
"""Allo Prof Senegal - montage audio : voix alignee a l'image + sound design."""
import numpy as np, subprocess, os, sys, json

D = "/tmp/claude-0/s/782651167954/scratchpad/alloprof"
SR = 48000
DUR = 76.566667
N = int(DUR * SR)

# ---------- 1. VOIX : chaque phrase decoupee puis posee sur sa marque ----------
# (debut_source, fin_source, debut_cible, libelle)
SRC_A = "v2/m2.mp3"       # prise modele 2 : phrases courtes, debit soutenu
LIGNES = [
 (SRC_A,  0.00,  2.32,  0.25, "Il travaille. Il revise."),
 (SRC_A,  2.32,  3.52,  2.60, "Et ca ne monte pas."),
 (SRC_A,  3.70,  5.58,  3.70, "Allo Prof Senegal."),
 (SRC_A,  5.58,  7.20,  5.50, "Le probleme n'est pas lui."),
 (SRC_A,  7.20,  8.60,  7.15, "C'est qu'il est seul."),
 (SRC_A,  8.60, 10.30,  8.65, "Vous etes au bon endroit."),
 (SRC_A, 10.30, 12.70, 13.00, "Primaire. College. Lycee."),
 (SRC_A, 12.76, 14.50, 15.40, "Chez vous. Ou en ligne."),
 (SRC_A, 14.46, 16.40, 18.20, "Aucun enfant n'apprend pareil."),
 (SRC_A, 16.52, 20.00, 20.55, "Ses difficultes. Ses capacites. Ses besoins."),
 (SRC_A, 20.10, 23.68, 26.30, "Besoins particuliers ? L'accompagnement est specialise."),
 (SRC_A, 23.80, 25.58, 31.70, "Un cours ne suffit pas."),
 (SRC_A, 25.44, 27.42, 34.10, "On suit. On mesure."),
 (SRC_A, 27.24, 29.44, 36.10, "On vous informe. On adapte."),
 (SRC_A, 29.56, 30.74, 41.30, "L'objectif ?"),
 (SRC_A, 30.70, 35.12, 43.40, "Progresser. Reprendre confiance. Reveler ce qu'il a en lui."),
 (SRC_A, 35.30, 40.16, 49.30, "Allo Prof Senegal. Le soutien scolaire, inclusif et specialise."),
 (SRC_A, 40.28, 42.40, 55.30, "Un numero. Une reponse."),
 (SRC_A, 42.36, 43.86, 57.55, "Appel ou WhatsApp."),
 (SRC_A, 43.84, 48.02, 59.20, "76, 173, 70, 70."),
 (SRC_A, 47.98, 50.56, 63.60, "Ou par e-mail. L'adresse est a l'ecran."),
 (SRC_A, 50.52, 53.70, 68.35, "Donnons a chaque enfant les moyens de reussir."),
]

def lire(path):
    raw = subprocess.run(["ffmpeg","-v","error","-i",path,"-ac","1","-ar",str(SR),
                          "-f","f32le","-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype="<f4").astype(np.float64)

SOURCES = {}
def src(nom):
    if nom not in SOURCES: SOURCES[nom] = lire(f"{D}/{nom}")
    return SOURCES[nom]
voix = np.zeros(N)
FADE = int(0.018 * SR)
marques = []
SEUIL_DB = -38.0          # sous ce niveau on considere qu'il n'y a pas de parole
PAD      = 0.09           # respiration gardee de chaque cote
def rogner(seg):
    n = int(0.010*SR)
    if len(seg) < 4*n: return seg
    tr = seg[:len(seg)//n*n].reshape(-1, n)
    db = 20*np.log10(np.sqrt((tr**2).mean(1)) + 1e-12)
    vus = np.flatnonzero(db > SEUIL_DB)
    if len(vus) == 0: return seg
    p = int(PAD*SR)
    d = max(0, vus[0]*n - p); f = min(len(seg), (vus[-1]+1)*n + p)
    return seg[d:f]

for f_, a, b, t, lab in LIGNES:
    i0, i1 = int(a*SR), int(b*SR)
    seg = rogner(src(f_)[i0:i1].copy())
    if len(seg) < 2*FADE: continue
    seg[:FADE]  *= np.linspace(0, 1, FADE)
    seg[-FADE:] *= np.linspace(1, 0, FADE)
    j = int(t*SR)
    k = min(len(seg), N - j)
    voix[j:j+k] += seg[:k]
    marques.append((t, t + len(seg)/SR, lab))

# ---------- 2. SOUND DESIGN ----------
rng = np.random.default_rng(11122026)
def env(n, att, dec, p=2.0):
    a = max(1, int(att*SR)); d = max(1, int(dec*SR))
    e = np.zeros(n)
    e[:a] = np.linspace(0,1,a)**0.6
    m = min(n, a+d)
    e[a:m] = np.linspace(1,0,m-a)**p
    return e

def pose(buf, sig, t, gain):
    j = int(t*SR); k = min(len(sig), len(buf)-j)
    if j < 0 or k <= 0: return
    buf[j:j+k] += sig[:k]*gain

def bruit_filtre(n, f0, f1):
    """Bruit blanc balaye par un passe-bande simple (1 pole)."""
    x = rng.normal(0, 1, n)
    f = np.geomspace(max(20,f0), max(21,f1), n)
    a = np.exp(-2*np.pi*f/SR)
    y = np.zeros(n); prev = 0.0
    for i in range(n):          # passe-bas variable
        prev = (1-a[i])*x[i] + a[i]*prev
        y[i] = prev
    return y - np.convolve(y, np.ones(64)/64, mode="same")   # retire le grave

def whoosh(d=0.55, montant=True):
    n = int(d*SR)
    y = bruit_filtre(n, 400 if montant else 6000, 6000 if montant else 400)
    return y*env(n, d*0.45, d*0.55, 1.6)

def riser(d=1.0):
    n = int(d*SR)
    y = bruit_filtre(n, 500, 9000)
    t = np.arange(n)/SR
    y += 0.25*np.sin(2*np.pi*np.cumsum(np.linspace(220,880,n))/SR)
    return y*(np.linspace(0,1,n)**2.2)

def impact(f=92.0, d=0.42):
    n = int(d*SR); t = np.arange(n)/SR
    y = np.sin(2*np.pi*f*t*np.exp(-t*1.6))*np.exp(-t*9)
    y += 0.30*bruit_filtre(n, 2500, 700)*np.exp(-t*26)
    return y

def tic(f=1500.0, d=0.16):
    n = int(d*SR); t = np.arange(n)/SR
    y = np.sin(2*np.pi*f*t)*np.exp(-t*34) + 0.4*np.sin(2*np.pi*f*2.01*t)*np.exp(-t*46)
    return y

def cloche(f=880.0, d=2.2):
    n = int(d*SR); t = np.arange(n)/SR
    y = sum(amp*np.sin(2*np.pi*f*h*t)*np.exp(-t*dec)
            for h,amp,dec in ((1,1.0,1.6),(2.01,0.45,2.4),(3.02,0.22,3.4),(4.97,0.10,4.6)))
    return y*env(n, 0.004, d, 1.1)

def shimmer(d=2.6):
    n = int(d*SR); t = np.arange(n)/SR
    y = np.zeros(n)
    for f in (1318, 1760, 2093, 2637, 3136):
        y += np.sin(2*np.pi*f*t + rng.uniform(0,6))*np.exp(-t*1.1)/5
    return y*env(n, 0.5, d, 1.3)

sfx = np.zeros(N)
TRANSITIONS = [4.25, 10.75, 17.75, 25.25, 31.00, 41.00, 48.50, 54.50, 66.50]
for t in TRANSITIONS:
    pose(sfx, whoosh(0.60, True),  t-0.34, 0.085)
    pose(sfx, impact(78, 0.40),    t+0.04, 0.095)
PUCES = [(14.00,1), (14.75,1), (20.75,1), (22.25,1), (23.25,1),
         (28.00,1), (34.25,1), (35.00,1), (39.00,1), (43.25,1), (45.00,1),
         (56.50,1), (63.75,1)]
for t,_ in PUCES:
    pose(sfx, tic(1480), t, 0.055)
    pose(sfx, impact(130, 0.22), t, 0.030)
# montee vers le climax (barre doree a 46,25)
pose(sfx, riser(2.0), 44.30, 0.055)
pose(sfx, impact(64, 0.80), 46.28, 0.150)
pose(sfx, shimmer(2.6), 46.30, 0.045)
# arrivee du logo
pose(sfx, riser(1.2), 48.10, 0.045)
pose(sfx, cloche(1046.5, 2.4), 49.30, 0.055)
pose(sfx, cloche(1567.98, 2.0), 49.46, 0.034)
# signature de marque finale
for k,(f,dt) in enumerate(((783.99,0.00),(1046.50,0.26),(1318.51,0.52))):
    pose(sfx, cloche(f, 2.8), 68.30+dt, 0.075)
pose(sfx, impact(58, 1.0), 71.00, 0.120)
pose(sfx, shimmer(3.2), 71.05, 0.050)

# ---------- 3. MUSIQUE : fenetre + courbe dynamique racontee ----------
mus_all = lire(f"{D}/mus2/n4.mp3")
DEP = 16.0
mus = mus_all[int(DEP*SR):int(DEP*SR)+N]
if len(mus) < N: mus = np.pad(mus, (0, N-len(mus)))
# escalier : chaque chapitre demarre un cran au-dessus. Coupure seche avant le numero.
COURBE = [(0.00,-5.0),(4.20,-5.0),(4.40,-4.0),(10.70,-4.0),(10.90,-3.2),
          (17.70,-3.2),(17.90,-2.6),(25.20,-2.6),(25.40,-2.0),(30.90,-2.0),
          (31.10,-1.5),(40.90,-1.5),(41.10,-0.8),(44.00,-0.2),(46.30,+1.0),
          (48.40,+0.4),(49.30,+0.8),(54.40,+0.8),(54.60,-2.0),(57.00,-3.0),
          (58.60,-3.0),(58.90,-26.0),(59.10,-26.0),(63.10,-26.0),(63.35,-2.5),
          (66.40,-2.0),(66.60,+1.0),(68.30,+1.6),(71.00,+2.0),(74.00,+1.4),
          (76.57,-24.0)]
xt = np.array([c[0] for c in COURBE]); yd = np.array([c[1] for c in COURBE])
gain = 10**(np.interp(np.arange(N)/SR, xt, yd)/20.0)
mus = mus*gain

# ---------- 4. ecriture des pistes ----------
def ecrire(path, x):
    x = np.asarray(x, dtype=np.float32)
    subprocess.run(["ffmpeg","-v","error","-y","-f","f32le","-ar",str(SR),"-ac","1",
                    "-i","pipe:0","-c:a","pcm_s24le",path], input=x.tobytes(), check=True)

# pulsation continue 92 BPM : l'horloge du modele 2
BPM = 92.0
per = 60.0/BPM
tt = np.arange(int(0.26*SR))/SR
battement = np.sin(2*np.pi*54*tt) * np.exp(-tt/0.055) * 0.9
battement += np.sin(2*np.pi*86*tt) * np.exp(-tt/0.030) * 0.35
pulse = np.zeros(N)
k = 0
while k*per < DUR-0.3:
    t0 = k*per
    # niveau suivant la courbe, et muet pendant le numero
    g = 0.030 if t0 < 10 else (0.042 if t0 < 41 else 0.052)
    if 58.8 < t0 < 63.4: g = 0.0
    if t0 > 74.2: g *= max(0.0, (76.0-t0)/1.8)
    j = int(t0*SR); m = min(len(battement), N-j)
    if m > 0 and g > 0: pulse[j:j+m] += battement[:m]*g
    k += 1
sfx = sfx + pulse

ecrire(f"{D}/build/voix.wav", voix)
ecrire(f"{D}/build/sfx.wav",  sfx)
ecrire(f"{D}/build/mus.wav",  mus)

# ---------- 5. rapport de synchro ----------
print(f"{'cible':>7} {'fin':>7} {'duree':>6}  texte")
prev = -1
for t0,t1,lab in marques:
    flag = "  <-- CHEVAUCHEMENT" if t0 < prev-0.02 else ""
    print(f"{t0:7.2f} {t1:7.2f} {t1-t0:6.2f}  {lab[:60]}{flag}")
    prev = t1
print(f"\nfin de la derniere phrase : {marques[-1][1]:.2f} s  (video : {DUR:.2f} s)")
json.dump([[a,b,c] for a,b,c in marques], open(f"{D}/build/marques.json","w"), ensure_ascii=False, indent=1)

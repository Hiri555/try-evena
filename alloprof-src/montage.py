# -*- coding: utf-8 -*-
"""Allo Prof Senegal - montage audio : voix alignee a l'image + sound design."""
import numpy as np, subprocess, os, sys, json

D = "/tmp/claude-0/s/782651167954/scratchpad/alloprof"
SR = 48000
DUR = 76.566667
N = int(DUR * SR)

# ---------- 1. VOIX : chaque phrase decoupee puis posee sur sa marque ----------
# (debut_source, fin_source, debut_cible, libelle)
LIGNES = [
 (0.00,  2.35,  0.30, "Chaque soir, la meme question."),
 (4.30,  6.46,  2.80, "Bienvenue chez Allo Prof Senegal."),
 (2.45,  4.05,  5.15, "Comment l'aider a y arriver ?"),
 (6.50,  9.40,  6.85, "Vous cherchez un accompagnement vraiment adapte a votre enfant ?"),
 (9.46, 10.72,  9.90, "Vous etes au bon endroit."),
 (10.82,15.04, 11.40, "Du primaire au lycee, nous suivons chaque eleve, chez vous ou en ligne."),
 (15.08,17.12, 18.45, "Parce qu'aucun enfant n'apprend comme un autre,"),
 (17.14,20.74, 20.70, "nous partons de ses difficultes, de ses capacites, de ses besoins."),
 (20.76,25.20, 26.30, "Et pour les enfants a besoins educatifs particuliers, l'accompagnement est specialise."),
 (25.22,27.50, 31.70, "Mais un cours seul ne suffit pas."),
 (27.52,28.86, 34.20, "Nous suivons la progression."),
 (28.88,32.80, 35.80, "Nous tenons les parents informes et nous adaptons le parcours a chacun."),
 (32.82,33.75, 41.55, "Notre objectif ?"),
 (33.76,37.90, 43.05, "Le faire progresser, lui rendre confiance, reveler ce qu'il a en lui."),
 (37.95,42.90, 49.30, "Allo Prof Senegal, une autre approche du soutien scolaire, inclusive et specialisee."),
 (42.95,44.40, 55.35, "Vous voulez en savoir plus ?"),
 (44.42,46.60, 57.00, "Appelez-nous ou ecrivez sur WhatsApp."),
 (47.00,50.30, 59.40, "76 173 70 70"),
 (50.32,53.55, 63.15, "On vous repond ou par e-mail, l'adresse est a l'ecran."),
 (53.60,56.45, 68.35, "Donnons a chaque enfant les moyens de reussir."),
]

def lire(path):
    raw = subprocess.run(["ffmpeg","-v","error","-i",path,"-ac","1","-ar",str(SR),
                          "-f","f32le","-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype="<f4").astype(np.float64)

vo_src = lire(f"{D}/vo-abi.mp3")
voix = np.zeros(N)
FADE = int(0.018 * SR)
marques = []
for a, b, t, lab in LIGNES:
    i0, i1 = int(a*SR), int(b*SR)
    seg = vo_src[i0:i1].copy()
    if len(seg) < 2*FADE: continue
    seg[:FADE]  *= np.linspace(0, 1, FADE)
    seg[-FADE:] *= np.linspace(1, 0, FADE)
    j = int(t*SR)
    k = min(len(seg), N - j)
    voix[j:j+k] += seg[:k]
    marques.append((t, t + (b-a), lab))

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
mus = lire(f"{D}/mus/m1.mp3")[:N]
if len(mus) < N: mus = np.pad(mus, (0, N-len(mus)))
COURBE = [(0.0,-7.0),(4.3,-6.0),(4.8,-4.5),(10.8,-4.0),(17.8,-3.2),(25.3,-3.0),
          (31.0,-2.6),(41.0,-2.0),(44.3,-1.0),(46.3,+0.5),(48.2,-1.5),(49.3,0.0),
          (54.5,-0.5),(55.3,-3.2),(66.4,-3.0),(67.0,-0.5),(68.3,+1.0),(71.0,+1.2),
          (74.2,+0.6),(76.57,-26.0)]
xt = np.array([c[0] for c in COURBE]); yd = np.array([c[1] for c in COURBE])
gain = 10**(np.interp(np.arange(N)/SR, xt, yd)/20.0)
mus = mus*gain

# ---------- 4. ecriture des pistes ----------
def ecrire(path, x):
    x = np.asarray(x, dtype=np.float32)
    subprocess.run(["ffmpeg","-v","error","-y","-f","f32le","-ar",str(SR),"-ac","1",
                    "-i","pipe:0","-c:a","pcm_s24le",path], input=x.tobytes(), check=True)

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

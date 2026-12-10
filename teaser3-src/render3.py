# -*- coding: utf-8 -*-
"""Teaser 3 - "Toutes les couleurs de l'ESMT" - 1080x1920, 30 fps, 26.8 s."""
import math, os, random, sys
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageChops
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import drapeaux as DR

W, H, FPS, DUR = 1080, 1920, 30, 26.80
ASS = "/tmp/claude-0/s/782651167954/scratchpad/teaser/ass"
OUT = sys.argv[1] if len(sys.argv) > 1 else "/tmp/claude-0/s/782651167954/scratchpad/t3/frames"
os.makedirs(OUT, exist_ok=True)

CREME = (247, 240, 225); ENCRE = (24, 16, 12); BORD = (138, 20, 30)
OR    = (201, 150, 48);  VERT  = (0, 110, 60); ROUGE = (206, 32, 38)

FB = "/usr/share/fonts/opentype/inter/InterDisplay-Black.otf"
FS = "/usr/share/fonts/opentype/inter/Inter-SemiBold.otf"
FD = "/usr/share/fonts/opentype/InterDisplay-Bold.otf"
if not os.path.exists(FD): FD = "/usr/share/fonts/opentype/inter/InterDisplay-Bold.otf"
_fc = {}
def f(p, s):
    k = (p, max(1, int(s)))
    if k not in _fc: _fc[k] = ImageFont.truetype(p, k[1])
    return _fc[k]

# ---------- reperes (secondes) --------------------------------------------
FLASH = [0.000, 0.255, 0.522, 0.766]
T_VEND, T_RAIN = 1.022, 1.533
T_L1, T_FULL, T_NAT, T_ECOLE = 3.42, 6.10, 6.37, 7.66
T_BAZIN, T_WAX, T_BOUB, T_DRAP = 8.78, 9.56, 10.32, 11.14
T_DOU, T_TOI = 12.03, 12.96
T_TITRE, T_DATE = 14.07, 15.55
T_REST, T_SURP = 17.41, 18.96
T_ESMT, T_ABBA, T_AFF, T_ETTOI = 20.364, 21.502, 22.802, 23.812

# ---------- utilitaires ----------------------------------------------------
def ease_out(t): return 1 - (1 - t) ** 3
def ease_in(t):  return t * t * t
def clamp(x, a=0.0, b=1.0): return a if x < a else b if x > b else x
def ramp(t, t0, d): return clamp((t - t0) / d) if d > 0 else (1.0 if t >= t0 else 0.0)
def over(t, t0, d, amp=0.16):
    """0 -> 1 avec depassement puis retour."""
    x = clamp((t - t0) / d)
    return 1 + amp * math.sin(math.pi * x) * (1 - x) if x > 0 else 0.0

def txt(d, xy, s, font, fill, anchor="mm", track=0, stroke=0, sfill=None):
    if track == 0:
        d.text(xy, s, font=font, fill=fill, anchor=anchor,
               stroke_width=stroke, stroke_fill=sfill); return
    wtot = sum(d.textlength(c, font=font) + track for c in s) - track
    x = xy[0] - (wtot / 2 if anchor[0] == "m" else 0 if anchor[0] == "l" else wtot)
    for c in s:
        d.text((x, xy[1]), c, font=font, fill=fill, anchor="l" + anchor[1],
               stroke_width=stroke, stroke_fill=sfill)
        x += d.textlength(c, font=font) + track

def fit(im, w, h):
    """Remplit w x h en gardant le cadrage (recadre au centre)."""
    r = max(w / im.width, h / im.height)
    im = im.resize((max(1, int(im.width * r)), max(1, int(im.height * r))), Image.LANCZOS)
    return im.crop(((im.width - w) // 2, (im.height - h) // 2,
                    (im.width - w) // 2 + w, (im.height - h) // 2 + h))

def pose(bg, im, cx, cy, scale=1.0, rot=0.0, alpha=1.0):
    if scale <= 0 or alpha <= 0: return
    w, h = max(1, int(im.width * scale)), max(1, int(im.height * scale))
    o = im.resize((w, h), Image.LANCZOS).convert("RGBA")
    if rot: o = o.rotate(rot, expand=True, resample=Image.BICUBIC)
    if alpha < 1:
        a = o.getchannel("A").point(lambda v: int(v * alpha)); o.putalpha(a)
    bg.paste(o, (int(cx - o.width / 2), int(cy - o.height / 2)), o)

def grain(im, t, amt=7):
    r = random.Random(int(t * 1000) & 0xffff)
    n = Image.new("L", (W // 6, H // 6))
    n.putdata([128 + r.randint(-amt, amt) for _ in range(n.width * n.height)])
    n = n.resize((W, H), Image.BILINEAR)
    return ImageChops.overlay(im, Image.merge("RGB", (n, n, n)))

def vignette(im, k=0.5):
    m = Image.new("L", (W // 4, H // 4), 0)
    ImageDraw.Draw(m).ellipse([-W // 10, H // 22, W // 4 + W // 10, H // 4 - H // 22], fill=255)
    m = m.filter(ImageFilter.GaussianBlur(28)).resize((W, H), Image.BILINEAR)
    dark = Image.new("RGB", (W, H), (0, 0, 0))
    return Image.composite(im, Image.blend(im, dark, k), m)

# ---------- ressources -----------------------------------------------------
print("drapeaux…", flush=True)
COLS, ROWS = 6, 8
TW, TH = W // COLS, 120                       # 180 x 120
TILES = [DR.dessine(spec, TW, TH) for _, spec in DR.FLAGS]   # 48
NOMS  = [n for n, _ in DR.FLAGS]
assert len(TILES) == COLS * ROWS, len(TILES)
GY = (H - ROWS * TH) // 2                      # haut de la grille

A_AFF  = Image.open(f"{ASS}/affiche.png").convert("RGB")
A_TIT  = Image.open(f"{ASS}/titre.png").convert("RGBA")
A_ESMT = Image.open(f"{ASS}/esmt.png").convert("RGBA")
A_DATE = Image.open(f"{ASS}/date.png").convert("RGBA")
A_BAN  = Image.open(f"{ASS}/bandeau.png").convert("RGBA")
A_DAN  = Image.open(f"{ASS}/danseurs.png").convert("RGB")
A_DAN  = A_DAN.crop((70, 0, 410, 430))
A_ROS  = Image.open(f"{ASS}/rosace.png").convert("RGBA")
A_MED  = Image.open(f"{ASS}/medaillon_hd.png").convert("RGB")
A_MED2 = Image.open(f"{ASS}/medaillon_bg.png").convert("RGB")
A_FRI  = Image.open(f"{ASS}/frise.png").convert("RGB")

# ordre d'arrivee des drapeaux : disperse, graine fixe
rnd = random.Random(20261211)
ORDRE = list(range(COLS * ROWS)); rnd.shuffle(ORDRE)
# cadence : 2 puis 3 puis 4 drapeaux par frappe
ONS = [1.533, 1.800, 2.067, 2.310, 2.694, 2.961, 3.332, 3.599, 3.843, 4.098,
       4.365, 4.609, 4.865, 5.132, 5.375, 5.631, 5.898]
ARRIVEE = {}
k = 0
for i, o in enumerate(ONS):
    n = 2 if i < 4 else (3 if i < 10 else 4)
    for _ in range(n):
        if k < len(ORDRE): ARRIVEE[ORDRE[k]] = o; k += 1
for j in range(k, len(ORDRE)): ARRIVEE[ORDRE[j]] = 5.898   # garde-fou

def fond_creme(t, bouge=True):
    im = Image.new("RGB", (W, H), CREME)
    d = ImageDraw.Draw(im)
    # trame wax discrete
    s = 86; off = int((t * 14) % s)
    for y in range(-s, H + s, s):
        for x in range(-s, W + s, s):
            d.line([(x + off, y), (x + off + s // 2, y + s // 2)], fill=(234, 224, 204), width=3)
            d.line([(x + off + s // 2, y + s // 2), (x + off + s, y)], fill=(234, 224, 204), width=3)
    return im

# ---------- scenes ---------------------------------------------------------
def sc_ouverture(t):
    im = Image.new("RGB", (W, H), (10, 7, 6))
    p = 0.0
    for i, ft in enumerate(FLASH):
        if t >= ft: p = max(p, math.exp(-(t - ft) * 9))
    r = 0.52 + 0.30 * p
    pose(im, A_ROS, W // 2, H // 2, scale=r * W / A_ROS.width * 1.5, rot=-t * 40, alpha=0.30 + 0.70 * p)
    if p > 0.3:
        g = Image.new("RGB", (W, H), (int(60 * p), int(30 * p), int(12 * p)))
        im = ImageChops.add(im, g)
    return im

def mur(t, push=0.0, fade_tuiles=1.0):
    """Le mur de drapeaux ; renvoie l'image et la liste des positions."""
    im = fond_creme(t)
    sc = 1.0 + push
    for i, tile in enumerate(TILES):
        ta = ARRIVEE[i]
        if t < ta: continue
        a = clamp((t - ta) / 0.22)
        s = (1.55 - 0.55 * ease_out(a)) * sc
        al = ease_out(a) * fade_tuiles
        cx = (i % COLS) * TW + TW / 2
        cy = GY + (i // COLS) * TH + TH / 2
        cx = W / 2 + (cx - W / 2) * sc
        cy = H / 2 + (cy - H / 2) * sc
        pose(im, tile, cx, cy, scale=s * 0.955, alpha=al)
    return im

def sc_mur(t):
    push = 0.0 if t < T_FULL else 0.02 * ease_out(clamp((t - T_FULL) / 1.4))
    im = mur(t, push)
    d = ImageDraw.Draw(im, "RGBA")
    # bandeau "CE VENDREDI" au-dessus
    if t >= T_VEND:
        a = clamp((t - T_VEND) / 0.18) * (1 - clamp((t - T_NAT) / 0.22))
        if a > 0.01:
            ov = over(t, T_VEND, 0.30, 0.22)
            txt(d, (W / 2, GY - 140), "CE VENDREDI", f(FB, 108 * ov), (*ENCRE, int(255 * a)), track=2)
    # titre "TOUTES LES NATIONALITES"
    if t >= T_NAT:
        a = clamp((t - T_NAT) / 0.16)
        yb = GY + ROWS * TH + 120
        d.rectangle([0, yb - 86, W * ease_out(clamp((t - T_NAT) / 0.26)), yb + 86], fill=(*BORD, 242))
        if a > 0.4:
            txt(d, (W / 2, yb - 22), "TOUTES LES", f(FB, 70), (*CREME, 255), track=3)
            txt(d, (W / 2, yb + 44), "NATIONALITÉS", f(FB, 70), (255, 214, 92, 255), track=3)
        c = clamp((t - T_NAT - .22) / .3)
        if c > 0.01:
            txt(d, (W / 2, GY - 140), "ET TOUTES LES AUTRES", f(FB, 54),
                (*BORD, int(255 * c)), track=6)
    return im

def sc_convergence(t):
    """Les 48 tuiles filent vers le centre, la rosace prend leur place."""
    x = clamp((t - T_ECOLE) / 0.70)
    p = x * x * (3 - 2 * x)
    im = fond_creme(t)
    for i, tile in enumerate(TILES):
        cx = (i % COLS) * TW + TW / 2
        cy = GY + (i // COLS) * TH + TH / 2
        ang = math.atan2(cy - H / 2, cx - W / 2)
        dist = math.hypot(cx - W / 2, cy - H / 2) * (1 - p)
        x = W / 2 + math.cos(ang) * dist
        y = H / 2 + math.sin(ang) * dist
        pose(im, tile, x, y, scale=(1 - 0.72 * p) * 0.955, rot=-p * 55, alpha=1 - 0.75 * p)
    if p > 0.25:
        a = clamp((p - 0.25) / 0.55)
        pose(im, A_ROS, W // 2, H // 2, scale=(0.5 + 0.62 * ease_out(a)) * W / A_ROS.width * 1.25,
             rot=-t * 26, alpha=a)
    d = ImageDraw.Draw(im, "RGBA")
    tE = T_ECOLE + 0.34
    if t >= tE:
        a = clamp((t - tE) / 0.18)
        bw = W * ease_out(clamp((t - tE) / 0.26))
        d.rectangle([(W - bw) / 2, H * 0.80 - 78, (W + bw) / 2, H * 0.80 + 78], fill=(*BORD, 245))
        if a > 0.35:
            txt(d, (W / 2, H * 0.80), "UNE SEULE ÉCOLE", f(FB, 92 * over(t, tE, 0.30, 0.18)),
                (255, 214, 92, 255), track=3)
    return im

def _coeur(im, fx=0.56):
    w, h = im.size; s = int(min(w, h) * fx)
    return im.crop(((w - s) // 2, (h - s) // 2, (w + s) // 2, (h + s) // 2))
A_MEDC  = _coeur(A_MED, 0.60)
A_MED2C = _coeur(A_MED2, 0.62)
A_FRIC  = A_FRI.crop((150, 2, 690, 168))
MOTS = [("BAZIN", T_BAZIN, A_MEDC), ("WAX", T_WAX, A_MED2C),
        ("BOUBOU", T_BOUB, A_FRIC), ("DRAPEAU", T_DRAP, None)]
def sc_mots(t):
    cur = MOTS[0]
    for m in MOTS:
        if t >= m[1]: cur = m
    mot, t0, src = cur
    k = clamp((t - t0) / 0.78)
    if src is not None:
        z = 1.10 + 0.14 * k
        im = fit(src, int(W * z), int(H * z)).resize((W, H), Image.LANCZOS) if False else fit(src, W, H)
        bigger = fit(src, int(W * z), int(H * z))
        im = bigger.crop(((bigger.width - W) // 2, (bigger.height - H) // 2,
                          (bigger.width - W) // 2 + W, (bigger.height - H) // 2 + H))
        im = Image.blend(im, Image.new("RGB", (W, H), (0, 0, 0)), 0.30)
    else:
        # DRAPEAU : defile rapide de drapeaux plein cadre
        im = Image.new("RGB", (W, H), (14, 10, 8))
        sc2 = 1.55
        tw2, th2 = int(TW * sc2), int(TH * sc2)
        off = int(((t - t0) * 1650) % th2)
        for r in range(-1, H // th2 + 2):
            for c in range(W // tw2 + 2):
                idx = ((r + int((t - t0) * 1650) // th2) * 7 + c * 5) % len(TILES)
                im.paste(TILES[idx].resize((tw2, th2), Image.LANCZOS),
                         (c * tw2, r * th2 + off))
        im = Image.blend(im, Image.new("RGB", (W, H), (0, 0, 0)), 0.42)
    d = ImageDraw.Draw(im, "RGBA")
    a = clamp((t - t0) / 0.1)
    ov = over(t, t0, 0.26, 0.18)
    size = {"BAZIN": 190, "WAX": 240, "BOUBOU": 160, "DRAPEAU": 148}[mot]
    txt(d, (W / 2, H / 2), mot, f(FB, size * ov), (*CREME, int(255 * a)), track=4,
        stroke=7, sfill=(0, 0, 0, int(140 * a)))
    bw = int(W * 0.62 * ease_out(clamp((t - t0) / 0.5)))
    d.rectangle([W / 2 - bw / 2, H / 2 + size * 0.52, W / 2 + bw / 2, H / 2 + size * 0.52 + 9],
                fill=(255, 206, 60, int(240 * a)))
    return im

def sc_viens(t):
    z = 1.04 + 0.12 * clamp((t - T_DOU) / 2.0)
    bg = fit(A_DAN, int(W * z), int(H * z))
    im = bg.crop(((bg.width - W) // 2, (bg.height - H) // 2,
                  (bg.width - W) // 2 + W, (bg.height - H) // 2 + H))
    sh = Image.new("RGB", (W, H), (0, 0, 0))
    im = Image.blend(im, sh, 0.22)
    d = ImageDraw.Draw(im, "RGBA")
    if t >= T_DOU:
        a = clamp((t - T_DOU) / 0.14)
        txt(d, (W / 2, H * 0.40), "D'OÙ QUE TU VIENNES", f(FB, 78 * over(t, T_DOU, 0.28)),
            (*CREME, int(255 * a)), track=2, stroke=8, sfill=(0, 0, 0, int(150 * a)))
    if t >= T_TOI:
        a = clamp((t - T_TOI) / 0.14)
        txt(d, (W / 2, H * 0.52), "VIENS COMME TOI", f(FB, 112 * over(t, T_TOI, 0.30, 0.20)),
            (255, 214, 92, int(255 * a)), track=2, stroke=9, sfill=(0, 0, 0, int(160 * a)))
    return im

def sc_titre(t):
    im = fond_creme(t)
    pose(im, A_ROS, int(W * 1.02), int(H * 0.13), scale=1.25 * W / A_ROS.width, rot=-t * 18, alpha=0.95)
    pose(im, A_ROS, int(-W * 0.06), int(H * 0.90), scale=1.1 * W / A_ROS.width, rot=t * 15, alpha=0.95)
    a = ease_out(clamp((t - T_TITRE) / 0.3))
    pose(im, A_TIT, W // 2, int(H * 0.42), scale=(0.92 + 0.10 * a) * W * 0.86 / A_TIT.width, alpha=a)
    if t >= T_DATE:
        b = ease_out(clamp((t - T_DATE) / 0.26))
        pose(im, A_DATE, W // 2, int(H * 0.60), scale=(0.9 + 0.1 * b) * W * 0.76 / A_DATE.width, alpha=b)
    return im

def _plat():
    """Le plat, en contour noir plein : un bol calebasse, un dome, une cuillere."""
    S = 4
    w, h = 760 * S, 560 * S
    im = Image.new("L", (w, h), 0)
    d = ImageDraw.Draw(im)
    cx = w // 2
    # dome de lakh
    d.pieslice([cx - 230 * S, 170 * S, cx + 230 * S, 430 * S], 180, 360, fill=255)
    for i, (dx, dy, r) in enumerate(((-150, 198, 44), (-62, 176, 54), (34, 172, 50),
                                     (126, 190, 46), (-104, 168, 34), (86, 164, 36))):
        d.ellipse([cx + (dx - r) * S, (dy - r) * S, cx + (dx + r) * S, (dy + r) * S], fill=255)
    # bol
    d.pieslice([cx - 290 * S, 230 * S, cx + 290 * S, 520 * S], 0, 180, fill=255)
    d.ellipse([cx - 290 * S, 196 * S, cx + 290 * S, 290 * S], fill=255)
    d.ellipse([cx - 258 * S, 214 * S, cx + 258 * S, 272 * S], fill=0)
    d.pieslice([cx - 230 * S, 170 * S, cx + 230 * S, 430 * S], 180, 360, fill=255)
    # pied
    d.polygon([(cx - 92 * S, 470 * S), (cx + 92 * S, 470 * S),
               (cx + 120 * S, 520 * S), (cx - 120 * S, 520 * S)], fill=255)
    # cuillere plantee
    d.polygon([(cx + 150 * S, 200 * S), (cx + 196 * S, 182 * S),
               (cx + 268 * S, 24 * S), (cx + 236 * S, 10 * S)], fill=255)
    d.ellipse([cx + 226 * S, -34 * S, cx + 306 * S, 42 * S], fill=255)
    return im.resize((760, 560), Image.LANCZOS)

PLAT = _plat()

def sc_surprise(t):
    """Noir chaud. Un plat en ombre. On ne dit pas lequel."""
    im = Image.new("RGB", (W, H), (12, 8, 6))
    puls = 0.5 + 0.5 * math.sin((t - T_REST) * 4.4)
    hal = Image.new("RGB", (W, H), (0, 0, 0))
    hd = ImageDraw.Draw(hal)
    R = int(330 + 55 * puls)
    hd.ellipse([W // 2 - R, int(H * 0.46) - R, W // 2 + R, int(H * 0.46) + R],
               fill=(int(96 + 40 * puls), int(44 + 20 * puls), 10))
    im = ImageChops.add(im, hal.filter(ImageFilter.GaussianBlur(130)))
    # le plat, silhouette noire, un peu floue : a deviner
    ap = ease_out(clamp((t - T_REST) / 0.55))
    if ap > 0.02:
        sc = 1.18 * ap
        bob = math.sin(t * 2.3) * 7
        sil = PLAT.resize((max(1, int(760 * sc)), max(1, int(560 * sc))), Image.LANCZOS)
        sil = sil.filter(ImageFilter.GaussianBlur(3.2))
        lay = Image.new("RGBA", sil.size, (0, 0, 0, 255))
        lay.putalpha(sil.point(lambda v: int(v * (0.90 * ap))))
        im.paste(lay, (W // 2 - sil.width // 2, int(H * 0.47 + bob) - sil.height // 2), lay)
        # liseré doré sur le contour
        edge = sil.filter(ImageFilter.FIND_EDGES).filter(ImageFilter.GaussianBlur(2))
        gl = Image.new("RGBA", sil.size, (214, 160, 58, 255))
        gl.putalpha(edge.point(lambda v: min(255, int(v * 1.5 * ap * (0.55 + 0.45 * puls)))))
        im.paste(gl, (W // 2 - sil.width // 2, int(H * 0.47 + bob) - sil.height // 2), gl)
        # vapeur
        d2 = ImageDraw.Draw(im, "RGBA")
        for j in range(3):
            x0 = W // 2 - 120 + j * 120
            pts = [(x0 + 26 * math.sin((t * 1.8) + k * 0.8 + j), int(H * 0.30) - k * 26)
                   for k in range(9)]
            d2.line(pts, fill=(255, 226, 180, int(60 * ap * (0.5 + 0.5 * puls))), width=5)
    d = ImageDraw.Draw(im, "RGBA")
    txt(d, (W / 2, H * 0.47 + 6), "?", f(FB, int(170 * ap)), (255, 236, 190, int(215 * ap)))
    if t >= T_REST + 0.15:
        a = clamp((t - T_REST - 0.15) / 0.25)
        txt(d, (W / 2, H * 0.15), "RESTEZ JUSQU'AU BOUT", f(FS, 48),
            (232, 216, 188, int(225 * a)), track=9)
    if t >= T_SURP:
        a = clamp((t - T_SURP) / 0.15)
        ov = over(t, T_SURP, 0.32, 0.22)
        txt(d, (W / 2, H * 0.785), "UNE SURPRISE", f(FB, 104 * ov), (255, 214, 92, int(255 * a)), track=2)
        if t >= T_SURP + 0.30:
            b = clamp((t - T_SURP - 0.30) / 0.2)
            txt(d, (W / 2, H * 0.858), "VOUS ATTEND", f(FB, 104), (*CREME, int(255 * b)), track=2)
        if t >= T_SURP + 0.70:
            c = clamp((t - T_SURP - 0.70) / 0.25)
            txt(d, (W / 2, H * 0.925), "…VOUS DEVINEZ QUOI ?", f(FS, 44),
                (226, 198, 150, int(215 * c)), track=6)
    r2 = random.Random(int((t - T_REST) * 7))
    for _ in range(12):
        x = r2.uniform(W * .22, W * .78); y = r2.uniform(H * .24, H * .64)
        sz = r2.uniform(1.5, 4.0)
        d.ellipse([x - sz, y - sz, x + sz, y + sz], fill=(255, 220, 140, r2.randint(50, 170)))
    return im

def sc_esmt(t):
    im = fond_creme(t)
    pose(im, A_ROS, int(W * 1.04), int(H * 0.10), scale=1.2 * W / A_ROS.width, rot=-t * 16, alpha=0.95)
    pose(im, A_ROS, int(-W * 0.08), int(H * 0.93), scale=1.05 * W / A_ROS.width, rot=t * 13, alpha=0.95)
    a = ease_out(clamp((t - T_ESMT) / 0.3))
    pose(im, A_ESMT, W // 2, int(H * 0.40), scale=(0.9 + 0.1 * a) * W * 0.80 / A_ESMT.width, alpha=a)
    if t >= T_ABBA:
        b = ease_out(clamp((t - T_ABBA) / 0.28))
        pose(im, A_BAN, W // 2, int(H * 0.56), scale=(0.9 + 0.1 * b) * W * 0.82 / A_BAN.width, alpha=b)
        d = ImageDraw.Draw(im, "RGBA")
        for i, m in enumerate(("CULTURE", "UNITÉ", "FOI")):
            tm = T_ABBA + 0.22 + i * 0.26
            if t >= tm:
                c = clamp((t - tm) / 0.16)
                txt(d, (W / 2, H * 0.68 + i * 92), m, f(FB, 76 * over(t, tm, 0.26)),
                    (*BORD, int(255 * c)), track=10)
    return im

def sc_affiche(t):
    im = Image.new("RGB", (W, H), (20, 13, 10))
    z = 1.06 - 0.06 * ease_out(clamp((t - T_AFF) / 1.6))
    aw = int(W * 0.985 * z)
    ah = int(aw * A_AFF.height / A_AFF.width)
    pose(im, A_AFF, W // 2, int(H * 0.395), scale=aw / A_AFF.width)
    f0 = math.exp(-(t - T_AFF) * 7)
    if f0 > 0.02:
        im = Image.blend(im, Image.new("RGB", (W, H), (255, 255, 255)), min(0.85, f0))
    d = ImageDraw.Draw(im, "RGBA")
    if t >= T_ETTOI:
        a = clamp((t - T_ETTOI) / 0.16)
        hb = int(300 * ease_out(clamp((t - T_ETTOI) / 0.3)))
        d.rectangle([0, H - hb, W, H], fill=(*ENCRE, 238))
        if a > 0.3:
            txt(d, (W / 2, H - 196), "ET TOI,", f(FB, 86), (*CREME, 255), track=3)
            txt(d, (W / 2, H - 96), "TU VIENS EN QUOI ?", f(FB, 86 * over(t, T_ETTOI + .18, .3)),
                (255, 214, 92, 255), track=3)
    return im

# ---------- montage --------------------------------------------------------
def frame(t):
    if   t < T_VEND:   im = sc_ouverture(t)
    elif t < T_ECOLE:  im = sc_mur(t)
    elif t < T_BAZIN:  im = sc_convergence(t)
    elif t < T_DOU:    im = sc_mots(t)
    elif t < T_TITRE:  im = sc_viens(t)
    elif t < T_REST:   im = sc_titre(t)
    elif t < T_ESMT:   im = sc_surprise(t)
    elif t < T_AFF:    im = sc_esmt(t)
    else:              im = sc_affiche(t)
    # coups de blanc sur les coupures fortes
    for ct in (T_VEND, T_ECOLE, T_BAZIN, T_DOU, T_TITRE, T_AFF):
        if 0 <= t - ct < 0.10:
            im = Image.blend(im, Image.new("RGB", (W, H), (255, 252, 246)),
                             0.55 * (1 - (t - ct) / 0.10))
    if T_REST <= t < T_REST + 0.12:
        im = Image.blend(im, Image.new("RGB", (W, H), (0, 0, 0)), 1 - (t - T_REST) / 0.12)
    im = vignette(im, 0.20)
    return grain(im, t, 5)

if __name__ == "__main__":
    n = int(DUR * FPS)
    for i in range(n):
        frame(i / FPS).save(f"{OUT}/f{i:05d}.jpg", quality=92)
        if i % 60 == 0: print(f"  {i}/{n}", flush=True)
    print("frames:", n)

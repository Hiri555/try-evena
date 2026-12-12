# Allô Prof Sénégal — MODÈLE 2 : Premium EdTech Product Launch

**Livrables :** `alloprof-modele2.mp4` (7,0 Mo) et `alloprof-modele2-fluide.mp4` (13,8 Mo)
1080×1920 · H.264 · 30 fps · **2295 images** · **76,566016 s**

**Piste vidéo : recopiée sans décodage** (`-c:v copy`) pour la version standard. Aucune image, aucune
animation, aucune transition, aucune couleur, aucune inscription n'a été modifiée. Seul l'audio est neuf.
La version « fluide » réencode l'image pour ajouter des points de navigation (voir §H).

---

## A. Pourquoi un Modèle 2, et ce qui change

Le Modèle 1 est un film de marque : il installe une émotion, monte vers un climax à 46 s, puis se repose.
Le Modèle 2 est un **lancement de produit**. Il ne se repose jamais. Son métier n'est pas de faire ressentir,
c'est de **faire agir** : arrêter le pouce, dire la chose, donner le numéro.

| | Modèle 1 | Modèle 2 |
|---|---|---|
| Hook | « Votre enfant travaille. / Mais il travaille seul. » | « Il travaille. Il révise. / **Et ça ne monte pas.** » |
| Longueur des phrases | 5 à 12 mots | **3 à 6 mots** |
| Nombre de phrases | 21 | **22** (plus courtes, plus de silences) |
| Famille musicale | piano, cordes, percussions organiques | **sub pulsé, percussions traitées, basse synthétique** |
| Courbe d'énergie | montée → climax 46 s → repos | **escalier, ne redescend que pour le numéro** |
| Sound design | souligne les animations | **découpe le film** (pulsation continue 92 BPM) |
| Le numéro | dans un creux musical | **silence total, puis retour sec** |
| Usage visé | site, WhatsApp, bouche-à-oreille | **publicité payante, acquisition** |

Ce qui ne change pas : la voix (même voix conçue que le Modèle 1 v2), le ton humain, et la section
inclusion, qui reste posée — c'est la seule partie du film qu'on ne peut pas accélérer sans la trahir.

---

## B. Transcription de l'original

Identique au Modèle 1 : voir **ALLOPROF-MODELE1.md § B**. Transcription automatique
(faster-whisper `medium`), erreurs de reconnaissance signalées une par une dans ce fichier.
Elle n'a pas été refaite pour le Modèle 2 : c'est la même vidéo source.

---

## C. Nouveau script publicitaire — Modèle 2

> Il travaille. Il révise.
> Et ça ne monte pas.
>
> Allô Prof Sénégal.
>
> Le problème n'est pas lui.
> C'est qu'il est seul.
> Vous êtes au bon endroit.
>
> Primaire. Collège. Lycée.
> Chez vous. Ou en ligne.
>
> Aucun enfant n'apprend pareil.
> Ses difficultés. Ses capacités. Ses besoins.
> Besoins particuliers ? L'accompagnement est spécialisé.
>
> Un cours ne suffit pas.
> On suit. On mesure.
> On vous informe. On adapte.
>
> L'objectif ?
> Progresser. Reprendre confiance. Révéler ce qu'il a en lui.
>
> Allô Prof Sénégal. Le soutien scolaire, inclusif et spécialisé.
>
> Un numéro. Une réponse.
> Appel ou WhatsApp.
> **76, 173, 70, 70.**
> Ou par e-mail. L'adresse est à l'écran.
>
> Donnons à chaque enfant les moyens de réussir.

**Le hook, en trois secondes.** « Il travaille. Il révise. » installe un fait que le parent reconnaît.
« Et ça ne monte pas. » est la phrase qu'il n'a jamais osé dire à voix haute. Le constat précède la marque,
et la marque arrive comme la réponse, pas comme une présentation.

**Aucune promesse ajoutée.** Pas un résultat scolaire, pas un témoignage, pas une fonctionnalité qui ne
soit pas à l'écran dans la vidéo d'origine. « On suit. On mesure. On vous informe. On adapte. » reprend
exactement les quatre éléments affichés.

---

## D. Script ElevenLabs V4 — prêt à copier-coller

**Voix :** la voix conçue pour cette campagne (`sDyH74wTnc45HHwhEr1X`, « Allo Prof - Voix pub senegalaise »),
accent ouest-africain léger, assurée, registre spot radio. Centroïde spectral **3174 Hz** = voix projetée
(voir ALLOPROF-MODELE1.md § D pour la méthode de choix).

**Modèle :** `eleven_v4` · **Langue :** français

```
Il travaille. Il révise.
Et ça ne monte pas.
Allô Prof Sénégal.
Le problème n'est pas lui.
C'est qu'il est seul.
Vous êtes au bon endroit.
Primaire. Collège. Lycée.
Chez vous. Ou en ligne.
Aucun enfant n'apprend pareil.
Ses difficultés. Ses capacités. Ses besoins.
Besoins particuliers ? L'accompagnement est spécialisé.
Un cours ne suffit pas.
On suit. On mesure.
On vous informe. On adapte.
L'objectif ?
Progresser. Reprendre confiance. Révéler ce qu'il a en lui.
Allô Prof Sénégal. Le soutien scolaire, inclusif et spécialisé.
Un numéro. Une réponse.
Appel ou WhatsApp.
Soixante-seize. Cent soixante-treize. Soixante-dix. Soixante-dix.
Ou par e-mail. L'adresse est à l'écran.
Donnons à chaque enfant les moyens de réussir.
```

**Deux règles apprises à la mesure, et qui valent pour les deux modèles :**

1. **Les balises `[émotion]` inline ne servent à rien** sur ce modèle. Vérifié sur deux prises par analyse
   de l'enveloppe du signal : elles ne sont ni prononcées ni interprétées de façon fiable. Le rythme vient
   donc **de la ponctuation et du découpage**, pas de directives. Le script ci-dessus est écrit en
   conséquence : chaque point est une respiration imposée.
2. **Un numéro écrit en chiffres est lu chiffre par chiffre** (« sept, six, un, sept… »), à l'anglaise.
   Il faut l'écrire **en toutes lettres, par groupes**. La prise livrée dit bien « 76, 173, 70, 70 »
   (vérifié par transcription du fichier final).

**Durée de la prise :** 53,55 s pour 76,57 s de vidéo. L'écart est la marge de montage.

---

## E. Timeline audiovisuelle — Modèle 2

| Début | Fin | Visuel à l'écran | Narration | Intention vocale | Musique | SFX | Objectif |
|---|---|---|---|---|---|---|---|
| 0,00 | 2,55 | Ouverture, mascotte | « Il travaille. Il révise. » | Constat sec, posé, **−11 dB dès 0,4 s** | Sub + pulsation, **−5,0 dB** | Pulsation 92 BPM dès 0,00 | **Arrêter le pouce** |
| 2,55 | 3,65 | — | « Et ça ne monte pas. » | Chute de hauteur, laisser le silence après | — | — | Nommer le problème |
| 3,65 | 5,45 | Logo / nom | « Allô Prof Sénégal. » | Pose, articulée | **Palier −4,0 dB** | Impact à 4,20 | Marque = réponse |
| 5,45 | 8,60 | Mascotte | « Le problème n'est pas lui. / C'est qu'il est seul. » | Disculper l'enfant | — | — | Alliance avec le parent |
| 8,60 | 10,70 | « Vous êtes au bon endroit » | « Vous êtes au bon endroit. » | Affirmatif | — | Tic sur l'inscription | Réassurance |
| 10,70 | 15,40 | Niveaux scolaires | « Primaire. Collège. Lycée. » | Trois frappes égales | **Palier −3,2 dB** | Impact 10,70 | Couverture |
| 15,40 | 18,20 | « Chez vous ou en ligne » | « Chez vous. Ou en ligne. » | Deux options nettes | — | — | Accessibilité |
| 18,20 | 20,55 | Section inclusion | « Aucun enfant n'apprend pareil. » | **Ralentir ici**, plus humain | Palier −2,6 dB | Impact 17,80 | Le cœur du produit |
| 20,55 | 26,30 | **3 puces** | « Ses difficultés. Ses capacités. Ses besoins. » | Une puce, un mot, synchro | — | Tic sur chaque puce | Preuve visuelle |
| 26,30 | 31,70 | Besoins particuliers | « Besoins particuliers ? L'accompagnement est spécialisé. » | Question puis réponse ferme | Palier −2,0 dB | Impact 25,30 | Différenciation |
| 31,70 | 36,10 | Suivi | « Un cours ne suffit pas. / On suit. On mesure. » | Débit soutenu, verbes nus | Palier −1,5 dB | Impact 31,00 | Méthode |
| 36,10 | 41,30 | Rapport parents | « On vous informe. On adapte. » | Même frappe | — | Tics | Rassurer le parent |
| 41,30 | 43,40 | « Notre objectif » | « L'objectif ? » | Suspension | Palier −0,8 dB | Impact 41,00 | Relance |
| 43,40 | 49,30 | 3 bénéfices | « Progresser. Reprendre confiance. Révéler ce qu'il a en lui. » | Montée sur les trois | **Riser 44,00 → sommet +1,0 dB à 46,30** | Impact 64 Hz + shimmer 46,30 | **Climax** |
| 49,30 | 55,30 | **Barre dorée / signature** | « Allô Prof Sénégal. Le soutien scolaire, inclusif et spécialisé. » | Pleine voix, posée | +0,8 dB | Cloches de marque 49,30 / 49,46 | Mémorisation |
| 55,30 | 58,60 | Bloc contact | « Un numéro. Une réponse. / Appel ou WhatsApp. » | Direct, instruction | **Descente −2,0 → −3,0 dB** | Pulsation maintenue | Transition vers l'action |
| 58,90 | 63,10 | **+221 76 173 70 70** | **« 76, 173, 70, 70. »** | **Lente, détachée, par groupes** | **SILENCE TOTAL (−26 dB)** | **Pulsation coupée** | **Rétention du numéro** |
| 63,35 | 66,40 | E-mail / site | « Ou par e-mail. L'adresse est à l'écran. » | Normal | **Retour sec −2,5 dB** | Impact de reprise | Second canal |
| 66,40 | 71,20 | Image finale | « Donnons à chaque enfant les moyens de réussir. » | Chaleur, ralentir | **+1,0 → +1,6 dB** | Signature 3 notes 68,30 / 68,56 / 68,82 | Résolution |
| 71,20 | 76,57 | Maintien de l'image | *(pas de voix)* | — | **Sommet +2,0 dB à 71,00**, descente | Impact 58 Hz + shimmer 3,2 s | **Tenir l'image, pas le vide** |

**La courbe en escalier.** Chaque chapitre démarre un cran au-dessus du précédent : −5,0 → −4,0 → −3,2 →
−2,6 → −2,0 → −1,5 → −0,8 dB. Le spectateur ne redescend jamais. C'est ce qui distingue un lancement d'un
film de marque.

**Le silence du numéro.** De 58,9 s à 63,1 s, la musique **et** la pulsation tombent à −26 dB. Le numéro est
lu seul. Puis tout revient d'un coup à 63,35. C'est le vieux truc de la radio, et il marche encore : le
silence rend le chiffre impossible à ignorer.

**La pulsation.** 54 Hz + 86 Hz, décroissance exponentielle, une frappe toutes les 652 ms (92 BPM),
synthétisée en code. Gain progressif : 0,030 avant 10 s, 0,042 jusqu'à 41 s, 0,052 ensuite. Coupée pendant
le numéro, éteinte en fondu après 74,2 s. C'est une horloge — et on ne décroche pas d'une horloge.

---

## F. Prompt de génération musicale — Modèle 2

```
Modern organic-electronic product-launch bed for a 77-second vertical ad. Tempo 92 BPM, steady
four-on-the-floor sub pulse throughout, never stopping. Instrumentation: deep warm sub bass,
analog synth bass, filtered and saturated Senegalese sabar and tama percussion (processed, not
acoustic), tight closed hats, soft granular pads, one restrained plucked kora motif as the only
melodic hook. Progression in rising steps, each section one notch brighter and denser than the
last, with no return to calm: intro minimal pulse and sub only, then percussion layer enters,
then bass and pads, then the kora hook, then a short riser into the brightest section around
75% of the track. Keep the midrange (300 Hz - 3 kHz) open and uncluttered at all times so a
female voiceover sits clearly on top. No vocals, no vocal chops, no lyrics. Confident, modern,
precise, trustworthy; tech-product energy with a West African rhythmic root. Fully instrumental.
```

**Généré via Kie.ai**, modèle `V4_5PLUS`, mode personnalisé, instrumental. Quatre pistes produites.

**La piste retenue a été choisie à la mesure, pas à l'oreille :** enveloppe RMS normalisée de chaque piste,
comparée par corrélation à la courbe en escalier du § E. **Piste n4, fenêtre à partir de 16,0 s,
corrélation 0,552** — la meilleure des quatre. La fenêtre à 16 s n'est pas arbitraire : c'est là que la
piste entre dans sa section percussive, celle dont la forme épouse l'escalier.

---

## G. Instructions de montage et de mixage

### Les trois stems

| Stem | Contenu | Construit par |
|---|---|---|
| `voix.wav` | 22 phrases découpées de la prise, rognées au seuil de parole (−38 dB, 90 ms de respiration gardée), fondus de 18 ms | `montage_m2.py` |
| `sfx.wav` | 9 transitions (whoosh + impact grave), 13 tics de puce, risers, cloches de marque, signature 3 notes, **+ pulsation 92 BPM générée en code** | `montage_m2.py` |
| `mus.wav` | Piste n4 fenêtrée à 16,0 s, automation de gain sur 32 points (la courbe en escalier) | `montage_m2.py` |

48 kHz · 24 bits · mono · **76,566667 s exactement** (longueur garantie à l'échantillon).

### Le mixage

```bash
./mixe.sh 15.4 2.5 0.88          # gain voix dB | ratio ducking | volume musique
```

Chaîne voix : `highpass=90` → `acompressor` (seuil −26 dB, ratio 5, attaque 3 ms, release 200 ms) →
`volume=+15,4 dB` → `alimiter`.

**Le ducking est en sidechain**, piloté par la voix elle-même : `sidechaincompress` seuil 0,060,
ratio 2,5, attaque 15 ms, **release 320 ms**. Le release long est le réglage important — c'est lui qui fait
remonter la musique **dans les respirations** entre deux phrases, au lieu de la laisser écrasée du début à
la fin. Mesuré sur le fichier livré : **10,3 dB de ducking sous la parole, remontée dans les silences**.

### La finition

```bash
ffmpeg -y -i passA.wav -af "aresample=192000,alimiter=limit=0.84:attack=1:release=40:level=disabled,aresample=48000,volume=-0.2dB" -c:a aac -b:a 224k mix.m4a
```

**Trois pièges, et pourquoi la chaîne est écrite comme ça :**

- **`loudnorm` est banni du mixage.** En passe unique il **tronque la fin du signal** : le premier essai du
  Modèle 1 était muet de 71,8 à 76,5 s — soit exactement le défaut de l'original qu'on corrigeait,
  réintroduit par l'outil. Il ne sert plus qu'à **mesurer** (`print_format=summary`).
- **`alimiter` remonte le niveau par défaut** (+1,4 LUFS non voulus) : `level=disabled` est obligatoire.
- **Le vrai pic dépasse 0 dBTP même avec un limiteur sous 0 dBFS**, à cause des pics inter-échantillons :
  d'où `aresample=192000` **autour** du limiteur, pas avant ni après.
- **`amix` normalise par défaut** (−9,5 dB parasites) : `normalize=0`.

### Le mux

```bash
# version standard : la piste video est recopiee, pas reencodee
ffmpeg -y -i source.mp4 -i mix.m4a -map 0:v -map 1:a -c:v copy -c:a copy -movflags +faststart alloprof-modele2.mp4
```

---

## H. Contrôle qualité

| Critère | Cible | Mesuré | |
|---|---|---|---|
| Durée du conteneur | 76,566667 s | **76,566016 s** | ✅ écart 0,65 ms (une trame AAC) |
| Nombre d'images | 2295 | **2295** | ✅ |
| Résolution / cadence | 1080×1920 / 30 fps | **1080×1920 / 30 fps** | ✅ |
| Piste vidéo modifiée | non | **recopiée sans décodage** | ✅ |
| Loudness intégré | ≈ −14 LUFS | **−14,0 LUFS** | ✅ |
| Vrai pic | < −1 dBTP | **−1,5 dBTP** | ✅ |
| LRA | — | **3,4 LU** | ⚠️ voir note |
| Écart voix / musique sous la parole | > 8 dB | **10,6 dB** | ✅ |
| Ducking mesuré | — | **10,3 dB** | ✅ |
| Chevauchements de phrases | 0 | **0 sur 22** | ✅ |
| Fin de la dernière phrase | avant 76,5 s | **71,20 s** | ✅ 5,4 s d'image tenue |
| Queue 71,2 → 76,5 s | pas de silence | **musique à +2,0 dB puis descente** | ✅ (original : −240 dB) |
| Numéro intelligible | groupes | **« 76, 173, 70, 70 »** vérifié par transcription | ✅ |
| Lecture réelle (navigateur) | 0 erreur | **0 erreur**, lecture avance | ✅ |
| Informations fidèles au produit | aucune invention | **aucune** : tout est à l'écran dans la source | ✅ |

**Note sur le LRA (3,4 LU).** C'est bas, et je ne vais pas prétendre le contraire. C'est normal pour une
publicité à voix off continue — la mesure globale ne voit pas la dynamique interne. Celle-ci est dans le
lit musical : **7,0 dB d'amplitude** entre le palier d'ouverture (−5,0 dB) et le sommet (+2,0 dB), plus la
coupure à −26 dB du numéro. À l'écoute, le film respire ; à la mesure, il paraît plat.

### La version « fluide »

**Le « bug » signalé sur le Modèle 1 n'était pas un bug** — et le diagnostic vaut aussi ici.
Décodage complet : 0 erreur. `mpdecimate` : **0 image redondante sur 2295**. Audio : 0 saturation, 0 clic.

**La cause réelle :** la vidéo source ne contient que **13 images clés sur 76 secondes**, avec jusqu'à 8 s
d'écart entre deux. Chaque déplacement dans la barre de lecture doit donc décoder jusqu'à 240 images avant
d'afficher quoi que ce soit. Mesuré en lecteur réel :

| | Navigation moyenne | Pire cas |
|---|---|---|
| `alloprof-modele2.mp4` (13 images clés) | **100 ms** | 148 ms |
| `alloprof-modele2-fluide.mp4` (77 images clés) | **53 ms** | 58 ms |

```bash
ffmpeg -y -i source.mp4 -i mix.m4a -map 0:v -map 1:a -fps_mode passthrough \
 -c:v libx264 -preset slow -crf 17 -pix_fmt yuv420p -profile:v high -level 4.0 \
 -g 30 -keyint_min 30 -sc_threshold 0 -x264-params "ref=4:bframes=2" \
 -c:a copy -video_track_timescale 15360 -movflags +faststart alloprof-modele2-fluide.mp4
```

`-fps_mode passthrough` est indispensable : sans lui le réencodage produit **2297 images au lieu de 2295**.
Le timing natif de la source est conservé (`start_time` vidéo 0,066016 s, soit 2 images), donc la synchro
audio est identique à la version standard. **SSIM contre la source : 0,9966** — image visuellement
identique.

**Une limite qui n'est pas corrigeable de mon côté :** la source est encodée à **523 kbps** pour du
1080×1920, avec des creux à 38–110 kbps. C'est très bas. Le réencodage ne peut pas inventer l'information
perdue. Pour un vrai gain de netteté, il faut un export propre demandé à l'auteur de la vidéo.

---

## Fichiers livrés

| Fichier | Contenu |
|---|---|
| `alloprof-modele2.mp4` | **Modèle 2, piste vidéo intacte** (7,0 Mo) |
| `alloprof-modele2-fluide.mp4` | Modèle 2, navigation fluide (13,8 Mo) |
| `alloprof-modele2-musique-seule.mp3` | Le lit musical du Modèle 2, seul |
| `alloprof-src/montage_m2.py` | Le montage du Modèle 2, reproductible |
| `alloprof-src/montage3.py` | Le montage du Modèle 1 corrigé |
| `alloprof-src/mixe.sh` | Le mixage paramétrable, commun aux deux |

## Coûts engagés sur l'ensemble du projet

| Poste | Coût |
|---|---|
| Voix off Modèle 1 v1 (2 prises) | 0,30 $ |
| Conception de voix | ≈ 0,10 $ |
| Voix off Modèle 1 v2 | 0,18 $ |
| Correction du numéro | 0,016 $ |
| Voix off Modèle 2 | 0,08 $ |
| **Total ElevenLabs** | **≈ 0,68 $** |
| Musique | crédits Kie.ai (4 tâches) |
| Tout le reste (sound design, pulsation, mixage, analyse) | synthétisé en code, 0 $ |

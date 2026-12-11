# Allô Prof Sénégal — Modèle 1 : Emotional Cinematic Storytelling

**Livrable :** `alloprof-modele1.mp4` — 1080×1920, H.264, 30 fps, 2295 images, **76,566 s**
**Piste vidéo :** copiée bit pour bit depuis le fichier d'origine (`-c:v copy`). Aucune image, animation,
transition, couleur ou inscription n'a été modifiée. **Seul l'audio est neuf.**

---

## A. Audit de la vidéo originale

### Forces (constatées)

| Point | Détail |
|---|---|
| Identité visuelle cohérente | Palette, mascotte et typographie tenues du début à la fin |
| Architecture claire | 9 chapitres titrés : Bienvenue · Vous êtes parent · Nos élèves · Notre approche · Inclusion · Nos engagements · Notre objectif · Contact · Signature |
| Révélations échelonnées | Les listes arrivent élément par élément (01/02/03, difficultés → capacités → besoins), ce qui offre des points d'ancrage sonores précis |
| Signature forte | Le logo se construit en 3 s à 49 s, et la phrase finale est une vraie accroche |
| Format vertical natif | 1080×1920, prêt pour WhatsApp, stories, TikTok |

### Faiblesses (mesurées)

| # | Faiblesse | Mesure |
|---|---|---|
| 1 | **Les 5 dernières secondes sont du silence numérique pur** | 71,5 → 76,5 s = échantillons à zéro exact (−240 dB). La vidéo s'arrête sur un vide. C'est le défaut le plus coûteux : le spectateur décroche sur l'image la plus importante. |
| 2 | Niveau global très bas | Moyenne −40,6 dB, pic −7,9 dB. Inaudible sur un téléphone en extérieur. |
| 3 | Narration descriptive | La voix off lit l'écran (« nous accompagnons les élèves du primaire, du collège et du lycée »). Aucune tension, aucune raison de rester. |
| 4 | Ouverture institutionnelle | « Bonjour et bienvenue chez Allô Prof Sénégal » : 4 secondes consommées sans accroche. Les 3 premières secondes sont perdues. |
| 5 | Creux d'attention | Creux d'énergie mesurés à 8–11 s, 48–49 s et 54–57 s — exactement là où l'image change le plus (encadré, logo, contact). |
| 6 | Pas de progression | Un seul registre de bout en bout. Rien ne monte, rien ne se résout. |
| 7 | Aucun sound design | Les 38 changements visuels notables ne sont soulignés par rien. |
| 8 | Le numéro n'est pas mis en valeur | Le contact occupe 55 → 66 s, soit 14 % de la vidéo, sans traitement sonore particulier. |

### Opportunités

- Les 38 changements visuels relevés automatiquement sont autant de points de synchronisation gratuits.
- Les 9 transitions de chapitre peuvent porter un whoosh + impact : la structure devient audible.
- Les 5 dernières secondes vides sont l'endroit idéal pour une résolution musicale et une signature sonore.
- La construction du logo à 49–52 s appelle une signature en cloches.

**Interprétation, pas fait :** les points 3, 4, 6 et 8 sont des jugements de direction créative. Les points 1, 2, 5 et 7 sont des mesures.

---

## B. Transcription originale (avec timecodes)

**Méthode :** piste audio extraite du MP4, puis transcription automatique locale (faster-whisper, modèle `medium`).
**Ce n'est pas une transcription humaine certifiée.** Les erreurs de reconnaissance sont signalées ci-dessous.

| TC début | TC fin | Texte reconnu |
|---|---|---|
| 0,40 | 4,00 | Bonjour et bienvenue chez Allo-Prof Sénégal. |
| 4,23 | 8,87 | Vous souhaitez offrir à votre enfant un accompagnement scolaire adapté à ses besoins ? |
| 8,87 | 9,99 | Alors, vous êtes au bon endroit. |
| 10,82 | 17,56 | Chez Allo-Prof Sénégal, nous accompagnons les élèves du primaire, du collège et du lycée à domicile comme en ligne. |
| 18,04 | 24,82 | Parce que chaque enfant apprend à son propre rythme, nous adoptons¹ notre approche à ses difficultés, ses capacités et ses besoins. |
| 24,82 | 30,82 | Nous proposons également un accompagnement spécialisé pour les enfants ayant des besoins éducatifs particuliers |
| 31,38 | 33,44 | et notre engagement ne s'arrête pas là. |
| 34,41 | 40,79 | Nous assurons un suivi régulier de la progression de chaque élève et tenons les parents informés de son évolution. |
| 41,29 | 48,07 | Notre objectif est simple, aider chaque enfant à progresser, à prendre confiance en lui et à révéler son plan² potentiel. |
| 48,99 | 53,81 | À l'eau prof sénégale³, une approche du soutien scolaire inclusif est⁴ spécialisée. |
| 53,84 | 56,22 | Vous souhaitez en apprendre plus ? |
| 56,80 | 66,16 | Contactez-nous ou⁵ plus 221-76-173-70-70 ou écrivez-nous sur aloprofcénégal.com⁶ |
| 66,78 | 70,84 | Avec Aloprof, donnant⁷ à chaque enfant les moyens de réussir. |
| 70,84 | 76,57 | *(silence numérique — aucun son)* |

**Erreurs de reconnaissance identifiées :**
¹ probablement « nous **adaptons** » · ² « son **plein** potentiel » · ³ « **Allô Prof Sénégal** » ·
⁴ « inclusif **et** spécialisé » · ⁵ « **au** +221 » · ⁶ l'écran affiche **alloprofsenegal@gmail.com** ·
⁷ « **donnons** à chaque enfant »

### Carte visuelle (relevée image par image, indépendamment de l'audio)

**Méthode :** détection de scènes ffmpeg (seuil 0,06) + différence image à image à 4 im/s sur vignettes, par bandes horizontales. 38 changements notables.

| TC | À l'écran |
|---|---|
| 0,00–1,00 | Ouverture en balayage · « SOUTIEN SCOLAIRE / **Bienvenue** » + mascotte |
| 1,00–4,25 | « chez **Allô Prof Sénégal !** » |
| 4,75–8,50 | « VOUS ÊTES PARENT ? / Un accompagnement **adapté** à votre enfant ? » |
| 8,50–10,75 | Apparition de l'encadré « Vous êtes au… » |
| 11,00–14,00 | « NOS ÉLÈVES / Du primaire **au lycée** » |
| 14,00–14,75 | 01 PRIMAIRE · 02 COLLÈGE · 03 LYCÉE s'empilent |
| 14,75–17,75 | Badges À DOMICILE / EN LIGNE |
| 18,25–19,50 | « NOTRE APPROCHE / **Chaque enfant** » + tableau blanc |
| 19,50–20,75 | « à son rythme » · « Une approche **adaptée** » |
| 20,75–22,25 | « à ses **difficultés** » |
| 22,25–23,25 | « **capacités** » |
| 23,25–25,25 | « **besoins** » |
| 26,25–28,00 | « INCLUSION / Un accompagnement **spécialisé** » |
| 28,00–31,00 | « pour les enfants à besoins éducatifs particuliers » |
| 31,75–34,25 | « NOS ENGAGEMENTS / Bien plus que des cours » |
| 34,25–35,00 | « Suivi régulier de la progression » |
| 35,00–39,00 | « Parents informés » |
| 39,00–41,00 | « Accompagnement personnalisé » |
| 41,25–43,25 | « NOTRE OBJECTIF » |
| 43,25–45,00 | « **Progresser** » |
| 45,00–46,25 | « Prendre confiance » |
| 46,25–46,75 | « **Révéler son potentiel** » + barre dorée au sommet du graphique |
| 49,25–52,50 | Le logo « allô prof SÉNÉGAL » se construit · « Une autre approche du soutien scolaire **inclusif et spécialisé** » |
| 55,25–56,50 | « CONTACT / Vous souhaitez en savoir plus ? » |
| 56,50–57,00 | « APPEL ET WHATSAPP **+221 76 173 70 70** » |
| 63,75–64,00 | « E-MAIL alloprofsenegal@gmail.com » |
| 68,25–69,00 | Logo + « **Donnons à chaque enfant les moyens de réussir !** » |
| 71,00–71,75 | « Une autre approche du soutien scolaire INCLUSIF ET SPÉCIALISÉ » + bloc CONTACTEZ-NOUS |
| 71,75–76,57 | Maintien de l'image finale |

Les 9 transitions de chapitre tombent à : **4,25 · 10,75 · 17,75 · 25,25 · 31,00 · 41,00 · 48,50 · 54,50 · 66,50 s**.

---

## C. Nouveau script publicitaire

> **Chaque soir, la même question.**
> *Bienvenue chez Allô Prof Sénégal.*
> **Comment l'aider à y arriver ?**
>
> Vous cherchez un accompagnement vraiment adapté à votre enfant ?
> Vous êtes au bon endroit.
>
> Du primaire au lycée, nous suivons chaque élève — chez vous, ou en ligne.
>
> Parce qu'aucun enfant n'apprend comme un autre,
> nous partons de ses difficultés, de ses capacités, de ses besoins.
>
> Et pour les enfants à besoins éducatifs particuliers, l'accompagnement est spécialisé.
>
> Mais un cours seul ne suffit pas.
> Nous suivons la progression. Nous tenons les parents informés, et nous adaptons le parcours à chacun.
>
> Notre objectif ?
> Le faire progresser. Lui rendre confiance. Révéler ce qu'il a en lui.
>
> **Allô Prof Sénégal — une autre approche du soutien scolaire, inclusive et spécialisée.**
>
> Vous voulez en savoir plus ? Appelez-nous, ou écrivez sur WhatsApp.
> **76 173 70 70.** On vous répond. Ou par e-mail : l'adresse est à l'écran.
>
> **Donnons à chaque enfant les moyens de réussir.**

### Ce que ce script fait, et pourquoi

| Choix | Raison |
|---|---|
| « Chaque soir, la même question » en ouverture | Le parent se reconnaît avant d'entendre une marque. L'accroche occupe 0,30 → 2,65 s : dans les 3 premières secondes. |
| La marque **encadrée** par l'accroche | « Bienvenue chez Allô Prof Sénégal » tombe à 2,80 s, précisément quand le nom apparaît à l'écran (1,0 s), et la question reprend à 5,15 s sur « Un accompagnement adapté à votre enfant ? ». Le nom est entendu *dans* la tension, pas avant. |
| « Parce qu'aucun enfant n'apprend comme un autre » | Reformulation de « chaque enfant apprend à son propre rythme » : même information, charge émotionnelle supérieure. |
| « Mais un cours seul ne suffit pas » | Remplace « notre engagement ne s'arrête pas là » : une objection concrète de parent au lieu d'une formule d'entreprise. |
| « Révéler ce qu'il a en lui » | Évite « révéler son plein potentiel », formule usée. |
| Le numéro isolé sur 3,3 s | Il dispose d'une fenêtre à lui seul (59,40 → 62,70 s), chiffres détachés, musique au plus bas. C'est l'information à retenir. |
| La phrase finale **conservée mot pour mot** | C'est la signature affichée à l'écran. On ne réécrit pas une signature. |

### Vérification de conformité

| Contrainte | État |
|---|---|
| Aucune fonctionnalité inventée | ✅ Les 6 faits annoncés (primaire→lycée, domicile/en ligne, approche adaptée, accompagnement spécialisé BEP, suivi de progression, parents informés) sont tous dans l'original |
| Aucun résultat scolaire promis | ✅ Aucun chiffre, aucun pourcentage, aucune garantie |
| Aucun témoignage | ✅ Aucun |
| Aucune promesse excessive | ✅ « Le faire progresser » et non « il réussira » |
| Contact exact | ✅ 76 173 70 70 (renvoie à l'écran pour l'e-mail, plus sûr à l'oral) |

---

## D. Script ElevenLabs V4 (prêt à copier-coller)

**Voix retenue :** `Abi - Gentle & Expressive` — `voice_id: XTAYpp1U7l1afYLNuHII`
**Modèle :** `eleven_v4` · **Langue :** français

**Réglages recommandés**

| Paramètre | Valeur | Pourquoi |
|---|---|---|
| Stability | **0,40** | Assez bas pour l'expressivité, assez haut pour éviter les dérapages de ton |
| Similarity boost | **0,80** | Garde le timbre chaleureux de la voix |
| Style exaggeration | **0,25** | Au-delà, le ton devient « pub artificielle » |
| Speaker boost | **activé** | Densité utile sur un haut-parleur de téléphone |
| Speed | **1,00** | Le rythme est géré au montage, pas à la synthèse |

**⚠️ Vérifié à la mesure :** les balises de direction inline (`[chaleureux]`, `[pause]`…) **ne sont pas prononcées**
par ce modèle, mais elles **n'infléchissent pas non plus l'interprétation de façon fiable** — contrôle par
enveloppe du signal sur deux prises. Le rythme réel vient donc de la **ponctuation** et du **découpage au montage**.
Le script ci-dessous est donc écrit sans balises : une phrase par ligne, ponctuation forte, respirations marquées
par les points. C'est ce qui fonctionne sur ce modèle.

```
Chaque soir, la même question. Comment l'aider à y arriver ?
Bienvenue chez Allô Prof Sénégal.
Vous cherchez un accompagnement vraiment adapté à votre enfant ?
Vous êtes au bon endroit.
Du primaire au lycée, nous suivons chaque élève, chez vous ou en ligne.
Parce qu'aucun enfant n'apprend comme un autre,
nous partons de ses difficultés, de ses capacités, de ses besoins.
Et pour les enfants à besoins éducatifs particuliers, l'accompagnement est spécialisé.
Mais un cours seul ne suffit pas.
Nous suivons la progression.
Nous tenons les parents informés et nous adaptons le parcours à chacun.
Notre objectif ? Le faire progresser, lui rendre confiance, révéler ce qu'il a en lui.
Allô Prof Sénégal, une autre approche du soutien scolaire, inclusive et spécialisée.
Vous voulez en savoir plus ?
Appelez-nous ou écrivez sur WhatsApp.
76 173 70 70
On vous répond. Ou par e-mail, l'adresse est à l'écran.
Donnons à chaque enfant les moyens de réussir.
```

**Note de rendu :** la prise retenue dure **56,48 s** pour 76,57 s de vidéo. L'écart de 20 s est voulu :
il donne la marge nécessaire pour poser chaque phrase sur son élément visuel, avec de vrais silences entre elles.
Le script n'est **pas** calibré pour être lu d'un trait sur la durée de la vidéo.

**Alternative livrée :** `Keli - Calm & Natural African` — `voice_id: hzuja6LJVafBxphAzQRB`
(fichier `alloprof-vo-alternative-keli.mp3`). Plus posée, moins de relief. Le remontage sur cette voix
demande de recalculer les 20 marques de découpe.

---

## E. Timeline audiovisuelle

Les 20 positions ci-dessous sont les **marques réelles du fichier livré**, pas des intentions.

| TC début | TC fin | À l'écran | Narration | Intention vocale | Musique | Sound design | Objectif |
|---|---|---|---|---|---|---|---|
| 0,00 | 0,30 | Balayage d'ouverture | — | — | Piano seul, −7 dB | — | Laisser respirer |
| 0,30 | 2,65 | « Bienvenue » + mascotte | Chaque soir, la même question. | Basse, confidentielle, comme une pensée | Piano seul | — | **Reconnaissance** |
| 2,80 | 4,96 | « chez Allô Prof Sénégal ! » | Bienvenue chez Allô Prof Sénégal. | Ouverte, un sourire dans la voix | Idem | — | Nommer la marque |
| 4,25 | — | *Transition 1* | — | — | +1 dB | **Whoosh + impact 78 Hz** | Marquer le chapitre |
| 5,15 | 6,75 | « Un accompagnement adapté ? » | Comment l'aider à y arriver ? | Interrogative, sincère | −4,5 dB | — | **Curiosité** |
| 6,85 | 9,75 | Encadré « Vous êtes au… » | Vous cherchez un accompagnement vraiment adapté ? | Posée, on s'adresse à lui | Idem | — | Identification |
| 9,90 | 11,16 | Encadré complet | Vous êtes au bon endroit. | Rassurante, un point final | Idem | — | **Soulagement** |
| 10,75 | — | *Transition 2* | — | — | — | **Whoosh + impact** | Chapitre |
| 11,40 | 15,62 | « Du primaire au lycée » | Du primaire au lycée, nous suivons chaque élève, chez vous ou en ligne. | Claire, factuelle | −4 dB | **Tic + impact** à 14,00 et 14,75 (01/02/03, badges) | Information |
| 17,75 | — | *Transition 3* | — | — | −3,2 dB | **Whoosh + impact** | Chapitre |
| 18,45 | 20,49 | « Chaque enfant » + tableau | Parce qu'aucun enfant n'apprend comme un autre, | Suspendue, on attend la suite | Entrée des percussions organiques | — | **Engagement** |
| 20,70 | 24,30 | difficultés → capacités → besoins | nous partons de ses difficultés, de ses capacités, de ses besoins. | Trois appuis, un par mot | Montée douce | **Tic + impact** à 20,75 · 22,25 · 23,25 | Rythme |
| 25,25 | — | *Transition 4* | — | — | −3 dB | **Whoosh + impact** | Chapitre |
| 26,30 | 30,74 | « INCLUSION / spécialisé » | Et pour les enfants à besoins éducatifs particuliers, l'accompagnement est spécialisé. | Douce, respectueuse, sans pathos | Cordes qui entrent | **Tic + impact** à 28,00 | **Confiance** |
| 31,00 | — | *Transition 5* | — | — | −2,6 dB | **Whoosh + impact** | Chapitre |
| 31,70 | 33,98 | « Bien plus que des cours » | Mais un cours seul ne suffit pas. | Ferme, presque une objection | Idem | — | Relance |
| 34,20 | 35,54 | « Suivi régulier » | Nous suivons la progression. | Nette, affirmative | Idem | **Tic + impact** à 34,25 et 35,00 | Preuve |
| 35,80 | 39,72 | « Parents informés » / « personnalisé » | Nous tenons les parents informés et nous adaptons le parcours à chacun. | Rassurante | Montée | **Tic + impact** à 39,00 | Preuve |
| 41,00 | — | *Transition 6* | — | — | −2 dB | **Whoosh + impact** | Chapitre |
| 41,55 | 42,48 | « NOTRE OBJECTIF » | Notre objectif ? | Suspendue | Idem | — | Attente |
| 43,05 | 47,19 | Progresser → confiance → potentiel | Le faire progresser, lui rendre confiance, révéler ce qu'il a en lui. | Montée en trois paliers | **−1 dB → +0,5 dB : le sommet** | **Riser 2 s** dès 44,30 · **Impact 64 Hz** + **shimmer** à 46,28 sur la barre dorée | **CLIMAX** |
| 48,50 | — | *Transition 7* | — | — | −1,5 dB | **Riser 1,2 s** à 48,10 | Bascule |
| 49,30 | 54,25 | Le logo se construit | Allô Prof Sénégal, une autre approche du soutien scolaire, inclusive et spécialisée. | Posée, fière, sans emphase | 0 dB | **Deux cloches** (1046 Hz puis 1568 Hz) à 49,30 et 49,46 | **Mémorisation de la marque** |
| 54,50 | — | *Transition 8* | — | — | −0,5 dB | **Whoosh + impact** | Chapitre |
| 55,35 | 56,80 | « Vous souhaitez en savoir plus ? » | Vous voulez en savoir plus ? | Ouverte, accueillante | **−3,2 dB : on s'efface** | — | Préparer l'action |
| 57,00 | 59,18 | « APPEL ET WHATSAPP » | Appelez-nous ou écrivez sur WhatsApp. | Claire, lente | −3 dB | **Tic + impact** à 56,50 | Action |
| 59,40 | 62,70 | Le numéro | **76 173 70 70** | Chiffres détachés, articulés | **Au plus bas** | — | **Rétention du numéro** |
| 63,15 | 66,38 | « E-MAIL … » | On vous répond. Ou par e-mail, l'adresse est à l'écran. | Simple | −3 dB | **Tic + impact** à 63,75 | Second canal |
| 66,50 | — | *Transition 9* | — | — | −0,5 dB | **Whoosh + impact** | Dernière bascule |
| 68,35 | 71,20 | Logo + signature | Donnons à chaque enfant les moyens de réussir. | Chaleureuse, conclusive | **+1 dB** | **Signature : 3 cloches** (784 · 1046 · 1319 Hz) à 68,30 / 68,56 / 68,82 | **Inspiration** |
| 71,00 | 74,20 | Bloc CONTACTEZ-NOUS | — | — | **+1,2 dB → +0,6 dB** | **Impact 58 Hz** + **shimmer 3,2 s** à 71,00 | **Résolution** |
| 74,20 | 76,57 | Maintien | — | — | Descente vers le silence | — | Laisser l'image |

**Les 5 dernières secondes, muettes dans l'original, portent désormais la résolution musicale.**
Mesuré sur le fichier livré : 72–73 s à −11,2 dB, 75–76 s à −28,2 dB, fin à −35,4 dB.

### Progression émotionnelle (les 5 étapes demandées)

| Étape | Fenêtre | Traitement |
|---|---|---|
| **Introduction** — curiosité, connexion | 0 → 11 s | Piano seul, −7 à −4 dB. Rien d'autre. |
| **Développement** — découverte, engagement | 11 → 31 s | Entrée des percussions organiques à 18 s, puis des cordes à 26 s |
| **Progression** — espoir, confiance | 31 → 43 s | Montée continue −2,6 → −1 dB |
| **Climax** — inspiration, réussite | 43 → 49 s | Riser, sommet à **+0,5 dB** à 46,3 s, impact grave et shimmer sur la barre dorée |
| **Conclusion** — résolution, mémorisation | 49 → 76,5 s | Cloches de marque, effacement sur le numéro, remontée finale à +1,2 dB, descente |

---

## F. Prompt de génération musicale (anglais)

```
Cinematic uplifting African-contemporary instrumental for an education brand film.
Duration: 77 seconds exactly. Tempo: 92 BPM. Key: A minor moving to C major at the climax.
No vocals, no lyrics, no spoken word, no vocal chops.

Structure, with hard timing:
0:00-0:11  Intimate opening. Solo felt piano, close-miked, sparse single notes.
           Soft room reverb. Warm low sub pad barely audible. Nothing else.
0:11-0:31  Organic percussion enters gradually: djembe played softly with fingers,
           shakers, light sabar accents on the downbeat. Upright bass joins around 0:20
           with simple root notes. Balafon figures, sparse, high register.
0:31-0:43  Progressive strings enter: cellos then violins, legato, rising.
           Kora arpeggios weave underneath. Energy builds steadily, never abruptly.
0:43-0:49  Climax. Full strings, open piano chords, kick and floor tom.
           Peak at 0:46. Bright, hopeful, triumphant but restrained - never bombastic.
0:49-0:55  Release. Strings sustain and thin out. Piano returns to simple chords.
0:55-1:06  Low, reserved bed. Minimal percussion. Leave headroom for voiceover.
1:06-1:17  Final lift then resolution. Warm major chord, strings swell, slow decay
           to silence by 1:17.

Mood: warm, hopeful, dignified, trustworthy, cinematic. West African textures
(kora, balafon, djembe, sabar) blended with modern cinematic strings and piano.
Never corporate, never generic, never aggressive. Mid-range must stay uncluttered:
a French female voiceover sits on top of the whole track.

Mix: wide stereo, clean low end, no harsh high frequencies, no sidechain pumping,
no risers built into the stem. Leave 6 dB of headroom. Instrumental only.
```

**Ce qui a réellement été généré :** 4 pistes via Kie.ai (modèle `V4_5PLUS`, mode instrumental),
~190 s chacune. La piste retenue (`m1`) a été choisie par **corrélation de forme** : l'enveloppe RMS de chaque
candidate a été comparée à la courbe cible (intime → montée → sommet à 72 % → résolution). Score 0,602 ;
corrélation 0,539. Fenêtre utilisée : **0,0 → 76,57 s**.

**Limite constatée :** la piste générée est dynamiquement plate après 20 s (−19 dB en plateau, pic −16,8 dB à 34 s).
La narration musicale décrite ci-dessus a donc été **sculptée par automation de gain** en 20 points
(voir la courbe dans `alloprof-src/montage.py`), pas obtenue brute du générateur.

---

## G. Instructions de montage et de mixage

### 1. Calage de la voix

La prise brute est découpée **phrase par phrase** et chaque morceau est reposé à sa marque.
Fondus de **18 ms** aux coutures (inaudibles, suppriment les clics).
Le tableau des 20 marques est dans `alloprof-src/marques.json`.

```python
# extrait de alloprof-src/montage.py — (début_source, fin_source, cible, texte)
(0.00,  2.35,  0.30, "Chaque soir, la même question."),
(4.30,  6.46,  2.80, "Bienvenue chez Allô Prof Sénégal."),
(2.45,  4.05,  5.15, "Comment l'aider à y arriver ?"),
...
```

Contrôle automatique : aucune phrase ne chevauche la suivante (vérifié, 0 collision).

### 2. Chaîne de traitement de la voix

```
highpass=f=90                                      # coupe le souffle de salle
acompressor=threshold=-26dB:ratio=5:attack=3:release=200:makeup=1
volume=16.9dB                                      # gain mesuré, pas estimé
alimiter=limit=0.891:attack=5:release=60            # écrête les pics restants
```

### 3. Ducking de la musique (sidechain)

```
[musique][voix]sidechaincompress=threshold=0.060:ratio=2.5:attack=15:release=320:makeup=1
volume=1.25
```

- `attack=15 ms` : la musique se range avant la première syllabe, sans qu'on l'entende bouger.
- `release=320 ms` : elle **remonte dans les respirations**, comme demandé. Remontée mesurée : **+8,4 dB**.
- `ratio=2.5` (et non 5) : un ducking plus profond rendait la musique inaudible sous la voix.

### 4. Mélange et finition

```
amix=inputs=3:duration=longest:normalize=0          # normalize=0 : sinon -9,5 dB parasites
apad,atrim=0:76.566667,asetpts=N/SR/TB              # longueur garantie à l'échantillon
aresample=192000
alimiter=limit=0.84:attack=1:release=40:level=disabled
aresample=48000
volume=0.3dB
```

Le **suréchantillonnage à 192 kHz autour du limiteur** sert à attraper les pics inter-échantillons :
sans lui, le vrai pic montait à +0,5 dBTP malgré un limiteur réglé sous 0 dBFS.
`level=disabled` est indispensable : par défaut `alimiter` **remonte** le niveau jusqu'à sa limite
(effet mesuré : +1,4 LUFS non voulus).

### 5. Mux final — sans réencoder la vidéo

```bash
ffmpeg -i source.mp4 -i mix.m4a -map 0:v -map 1:a \
       -c:v copy -c:a copy -movflags +faststart alloprof-modele1.mp4
```

`-c:v copy` : la piste vidéo est recopiée sans décodage. Aucune perte, aucune modification.

### ⚠️ Piège rencontré, à ne pas reproduire

Le premier mixage utilisait `loudnorm` dans la chaîne (deux fois : sur la voix, puis sur le mix).
**`loudnorm` en passe unique tronque la fin du signal** : le résultat était muet de 71,8 s à 76,5 s —
c'est-à-dire exactement le défaut de l'original qu'il fallait corriger, réintroduit par l'outil censé
normaliser. Remplacé par des gains statiques mesurés + limiteur suréchantillonné.
`loudnorm` ne sert plus qu'à **mesurer** (`print_format=summary`), jamais à traiter.

---

## H. Contrôle qualité

| Vérification | Attendu | Mesuré | État |
|---|---|---|---|
| Durée du conteneur | 76,566667 s | **76,566016 s** | ✅ écart 0,65 ms (granularité d'une trame AAC) |
| Images vidéo | 2295 | **2295** | ✅ identique |
| Codec / dimensions / cadence vidéo | h264 · 1080×1920 · 30 fps | **h264 · 1080×1920 · 30/1** | ✅ flux recopié |
| Piste vidéo modifiée ? | Non | `-c:v copy` | ✅ aucune modification |
| Loudness intégré | −14 LUFS | **−13,9 LUFS** | ✅ norme réseaux sociaux |
| Vrai pic | ≤ −1,0 dBTP | **−1,2 dBTP** | ✅ |
| LRA | — | 3,1 LU | ⚠️ voir note |
| Écart voix / musique pendant la parole | 11–12 dB | **11,3 dB** | ✅ réglage des spots radio |
| Remontée de la musique dans les respirations | audible | **+8,4 dB** | ✅ |
| Chevauchement de phrases | 0 | **0** sur 20 | ✅ |
| Fin de la dernière phrase | avant 76,5 s | 71,20 s | ✅ 5,4 s d'image tenue |
| Les 5 dernières secondes | non muettes | **−11,2 → −35,4 dB** | ✅ corrigé (original : −240 dB) |
| Trames muettes sur l'ensemble | — | **1 sur 765** | ✅ |
| Lecture réelle en navigateur | sans erreur | **0 erreur**, lecture et navigation à 2 / 20 / 45 / 68 / 74 s | ✅ |
| Fidélité au produit | aucune invention | 6 faits, tous présents dans l'original | ✅ |
| Numéro de téléphone | 76 173 70 70 | identique | ✅ |
| Intelligibilité de la voix | — | voix à −16,0 dB, musique à −27,3 dB sous la parole | ✅ |

**Note sur le LRA (3,1 LU).** C'est bas, et c'est normal pour un film publicitaire à voix off continue :
la dynamique perçue vient de la **progression du lit musical** (automation de −7 à +1,2 dB, soit 8,2 dB
d'amplitude), que la mesure LRA globale ne reflète pas parce que la voix compressée domine l'intégration.
Si vous voulez un LRA plus élevé, il faut creuser davantage les silences entre les chapitres — au prix
d'un rendu moins dense sur un haut-parleur de téléphone.

---

## Fichiers livrés

| Fichier | Contenu |
|---|---|
| `alloprof-modele1.mp4` | **Le livrable.** 76,566 s · 6,7 Mo · vidéo intacte, audio neuf |
| `alloprof-vo-seule.mp3` | La voix off traitée, seule (pour remonter sur un autre lit) |
| `alloprof-musique-seule.mp3` | Le lit musical avec son automation, seul |
| `alloprof-vo-alternative-keli.mp3` | La seconde voix testée (Keli), brute |
| `alloprof-src/montage.py` | Le script de montage : 20 marques, 9 transitions, 13 puces, courbe d'automation en 20 points, synthèse des effets |
| `alloprof-src/marques.json` | Le tableau des marques réelles |
| `alloprof-src/transcript.json` | La transcription de l'original (timecodes) |
| `alloprof-src/tr-abi.json` | La transcription de la prise retenue (pour le réalignement) |

## Coûts engagés

| Poste | Détail | Montant |
|---|---|---|
| Voix off ElevenLabs | 2 prises × 674,5 crédits | **0,30 $** |
| Musique Kie.ai | 2 tâches, 4 pistes générées | crédits Kie (72 332 disponibles avant) |
| Tout le reste | Analyse, transcription, montage, mixage, sound design — synthétisé en code | **0 $** |

## Modèle 2 — Premium EdTech Product Launch

**Préparé, non développé**, conformément à la consigne. Direction prévue : phrases de 3 à 5 mots,
narration à 1,15× du débit actuel, lit électronique organique (sub pulsé, percussions traitées, pas de
cordes), transitions sonores nettes à chaque chapitre, montée d'énergie continue sans creux, signature
sonore de marque en fin. Orientation acquisition et conversion, dimension humaine conservée.
**Dis-moi quand tu veux que je le produise.**

# Allô Prof Sénégal — Modèle 1 : Emotional Cinematic Storytelling

**Version 2** — hook refait, script simplifié, voix changée. **Livrable :** `alloprof-modele1.mp4` — 1080×1920, H.264, 30 fps, 2295 images, **76,566 s**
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

**Version 2 — plus simple, hook refait.** Le Chief a jugé le premier début trop lent et la voix trop
chuchotante. Les phrases sont désormais courtes et scandées : une idée par phrase, pas de subordonnée.

> **Votre enfant travaille. Mais il travaille seul.**
> *Allô Prof Sénégal.*
> **Et s'il était enfin accompagné ?**
>
> Un accompagnement fait pour lui.
> Vous êtes au bon endroit.
>
> Du primaire au lycée. Chez vous, ou en ligne.
>
> Aucun enfant n'apprend comme un autre.
> Ses difficultés. Ses capacités. Ses besoins.
>
> Et pour les enfants à besoins particuliers, l'accompagnement est spécialisé.
>
> Mais un cours seul ne suffit pas.
> Nous suivons sa progression.
> Nous vous tenons informés. Et nous adaptons son parcours.
>
> Notre objectif ?
> Le faire progresser. Lui rendre confiance. Révéler ce qu'il a en lui.
>
> **Allô Prof Sénégal. Une autre approche du soutien scolaire, inclusive et spécialisée.**
>
> Vous voulez en savoir plus ? Appelez-nous. Ou écrivez sur WhatsApp.
> **76 173 70 70.** Ou par e-mail : l'adresse est à l'écran.
>
> **Donnons à chaque enfant les moyens de réussir.**

### Le hook, et pourquoi celui-là

> **« Votre enfant travaille. Mais il travaille seul. »**

Huit mots. Deux secondes et demie. Il fait trois choses d'un coup :

1. **Il disculpe l'enfant.** Le parent qui doute entend d'abord « il ne travaille pas assez ». Ici on lui dit
   l'inverse : votre enfant fait sa part. Le problème est ailleurs. C'est désarmant, et ça retient.
2. **Il nomme le manque, pas le produit.** « seul » est exactement le mot qui appelle « accompagnement ».
   La marque n'a plus rien à vendre : la phrase a déjà posé le besoin.
3. **Il tient dans la première seconde utile.** Le premier mot sort à 0,30 s, et à 0,4 s le son est déjà
   à −11 dB. Rien ne se construit lentement.

Le premier hook (« Chaque soir, la même question. Comment l'aider à y arriver ? ») posait une ambiance.
Celui-ci pose un constat. Un constat retient mieux qu'une ambiance.

### Ce que la simplification a changé

| Avant | Après | Pourquoi |
|---|---|---|
| « Du primaire au lycée, nous suivons chaque élève, chez vous ou en ligne. » | « Du primaire au lycée. Chez vous, ou en ligne. » | Deux blocs au lieu d'une phrase. Se lit à l'oreille sans effort. |
| « nous partons de ses difficultés, de ses capacités, de ses besoins. » | « Ses difficultés. Ses capacités. Ses besoins. » | Trois mots nus qui tombent **sur les trois puces de l'écran**, à 0,1 s près. |
| « Nous tenons les parents informés et nous adaptons le parcours à chacun. » | « Nous vous tenons informés. Et nous adaptons son parcours. » | On parle **au** parent, plus **des** parents. |
| « Bienvenue chez Allô Prof Sénégal. » | « Allô Prof Sénégal. » | Pas de politesse d'accueil dans une pub de 76 s. |

### Vérification de conformité

| Contrainte | État |
|---|---|
| Aucune fonctionnalité inventée | ✅ 6 faits, tous présents dans l'original |
| Aucun résultat scolaire promis | ✅ Aucun chiffre, aucune garantie |
| Aucun témoignage | ✅ Aucun |
| Aucune promesse excessive | ✅ « Le faire progresser », pas « il réussira » |
| Contact exact | ✅ 76 173 70 70 ; l'e-mail renvoie à l'écran |
| Signature finale conservée | ✅ Mot pour mot |

---

## D. Script ElevenLabs V4 (prêt à copier-coller)

**Voix retenue : une voix créée pour ce film.** `Allo Prof - Voix pub senegalaise` —
`voice_id: sDyH74wTnc45HHwhEr1X` · modèle `eleven_v4` · français

Aucune voix de la bibliothèque ne réunissait les trois critères : féminine, accent ouest-africain,
**et** énergie publicitaire. Les voix à accent africain disponibles sont toutes décrites comme *calme*,
*douce* ou *apaisante* — c'est précisément ce qui produisait le chuchotement. La voix a donc été conçue
sur description :

```
Confident, smiling young French female voice with a light West African accent, built for
advertising. Energetic and present, never soft or whispered. Clear forward articulation,
bright mid-range, good chest support, dynamic pace with real punch on short sentences.
Warm and trustworthy like a radio spot announcer in Dakar speaking to parents.
No breathiness, no intimacy, no bedtime-story tone.
```

**Comment le choix a été tranché, à la mesure.** Trois aperçus ont été générés, puis comparés sur le
**centroïde spectral** : plus il est haut, plus la voix projette en avant ; plus il est bas, plus elle
sonne proche, intime, chuchotée.

| Voix | Centroïde | Lecture |
|---|---|---|
| **Voix conçue (retenue)** | **3174 Hz** | Projetée, en avant, voix de spot radio |
| Abi (version 1, refusée par le Chief) | 2101 Hz | Proche, intime — le chuchotement |
| Elisa - Dynamic French Commercial | 1502 Hz | Encore plus sombre qu'Abi, malgré son intitulé |

**Honnêteté sur la limite :** je mesure la projection, je ne juge pas le timbre. La voix Elisa est livrée
à part (`alloprof-vo-alternative-elisa.mp3`) pour que tu tranches à l'oreille.

**Réglages recommandés**

| Paramètre | Valeur |
|---|---|
| Stability | 0,40 |
| Similarity boost | 0,80 |
| Style exaggeration | 0,25 |
| Speaker boost | activé |
| Speed | 1,00 (le rythme est géré au montage) |

**⚠️ Vérifié à la mesure :** les balises de direction inline (`[chaleureux]`, `[pause]`…) ne sont ni
prononcées ni fiablement interprétées par ce modèle — contrôle par enveloppe du signal. Le rythme vient
de la **ponctuation** et du **découpage au montage**. Le script est donc écrit sans balises.

```
Votre enfant travaille. Mais il travaille seul.
Allô Prof Sénégal.
Et s'il était enfin accompagné ?
Un accompagnement fait pour lui.
Vous êtes au bon endroit.
Du primaire au lycée. Chez vous, ou en ligne.
Aucun enfant n'apprend comme un autre.
Ses difficultés. Ses capacités. Ses besoins.
Et pour les enfants à besoins particuliers, l'accompagnement est spécialisé.
Mais un cours seul ne suffit pas.
Nous suivons sa progression.
Nous vous tenons informés. Et nous adaptons son parcours.
Notre objectif ?
Le faire progresser. Lui rendre confiance. Révéler ce qu'il a en lui.
Allô Prof Sénégal. Une autre approche du soutien scolaire, inclusive et spécialisée.
Vous voulez en savoir plus ?
Appelez-nous. Ou écrivez sur WhatsApp.
Soixante-seize. Cent soixante-treize. Soixante-dix. Soixante-dix.
Ou par e-mail. L'adresse est à l'écran.
Donnons à chaque enfant les moyens de réussir.
```

**Note de rendu :** la prise dure **58,04 s** pour 76,57 s de vidéo. L'écart est voulu : il donne la marge
pour poser chaque phrase sur son élément visuel, avec de vrais silences entre elles. Le modèle lit le
numéro **en mots**, ce qui prend 3,5 s, et le montage lui réserve sa propre fenêtre.

> **Correction v2.1 — le numéro.** Écrit en chiffres (`76 173 70 70`), le modèle le lit **chiffre par
> chiffre** : « sept, six, un, sept, trois, sept, zéro, sept, zéro ». Vérifié par transcription de la prise.
> C'est une lecture à l'anglaise, illisible à l'oral en français. Correctif : écrire le numéro **en toutes
> lettres** dans le script, par groupes. La prise livrée dit bien **« 76, 173, 70, 70 »** (vérifié par
> transcription du fichier final, fenêtre 59–63,5 s).

---

## E. Timeline audiovisuelle

Les 21 positions ci-dessous sont les **marques réelles du fichier livré**, pas des intentions.
Aucun chevauchement.

| TC début | TC fin | À l'écran | Narration | Intention vocale | Musique | Sound design | Objectif |
|---|---|---|---|---|---|---|---|
| 0,30 | 1,62 | « Bienvenue » + mascotte | **Votre enfant travaille.** | Affirmative, posée, pleine voix | Piano, **−4,5 dB** (relevé pour porter le hook) | — | **Constat** |
| 1,75 | 3,03 | « chez Allô Prof Sénégal ! » | **Mais il travaille seul.** | Appui net sur « seul » | Idem | — | **Le manque** |
| 3,25 | 4,62 | Nom à l'écran | Allô Prof Sénégal. | Ouverte, assurée | Idem | — | Nommer la marque |
| 4,25 | — | *Transition 1* | — | — | −3,8 dB | **Whoosh + impact 78 Hz** | Chapitre |
| 5,15 | 7,14 | « Un accompagnement adapté ? » | Et s'il était enfin accompagné ? | Interrogative, montante | −3,2 dB | — | **Curiosité** |
| 7,45 | 9,36 | « VOUS ÊTES PARENT ? » | Un accompagnement fait pour lui. | Claire, insistance sur « lui » | Idem | — | Promesse |
| 9,45 | 11,18 | Encadré « Vous êtes au… » | Vous êtes au bon endroit. | Point final, rassurante | Idem | — | **Soulagement** |
| 10,75 | — | *Transition 2* | — | — | −3 dB | **Whoosh + impact** | Chapitre |
| 11,70 | 14,87 | « Du primaire au lycée » → badges | Du primaire au lycée. Chez vous, ou en ligne. | Deux blocs, deux appuis | Idem | **Tic + impact** à 14,00 et 14,75 | Information |
| 17,75 | — | *Transition 3* | — | — | −3,2 dB | **Whoosh + impact** | Chapitre |
| 18,10 | 20,55 | « Chaque enfant » + tableau | Aucun enfant n'apprend comme un autre. | Posée, évidente | Percussions organiques | — | **Engagement** |
| 20,60 | 24,32 | difficultés → capacités → besoins | **Ses difficultés. Ses capacités. Ses besoins.** | Trois mots nus, trois appuis | Montée douce | **Tic + impact** à 20,75 · 22,25 · 23,25 | **Rythme** |
| 25,25 | — | *Transition 4* | — | — | −3 dB | **Whoosh + impact** | Chapitre |
| 26,30 | 30,92 | « INCLUSION / spécialisé » | Et pour les enfants à besoins particuliers, l'accompagnement est spécialisé. | Douce mais ferme, sans pathos | Cordes qui entrent | **Tic + impact** à 28,00 | **Confiance** |
| 31,00 | — | *Transition 5* | — | — | −2,6 dB | **Whoosh + impact** | Chapitre |
| 31,70 | 33,74 | « Bien plus que des cours » | Mais un cours seul ne suffit pas. | Ferme, presque une objection | Idem | — | Relance |
| 34,20 | 35,96 | « Suivi régulier » | Nous suivons sa progression. | Nette, affirmative | Idem | **Tic + impact** à 34,25 et 35,00 | Preuve |
| 36,10 | 39,66 | « Parents informés » / « personnalisé » | Nous vous tenons informés. Et nous adaptons son parcours. | Adressée au parent | Montée | **Tic + impact** à 39,00 | Preuve |
| 41,00 | — | *Transition 6* | — | — | −2 dB | **Whoosh + impact** | Chapitre |
| 41,40 | 42,64 | « NOTRE OBJECTIF » | Notre objectif ? | Suspendue | Idem | — | Attente |
| 42,75 | 47,95 | Progresser → confiance → potentiel | Le faire progresser. Lui rendre confiance. Révéler ce qu'il a en lui. | Trois paliers montants | **−1 dB → +0,5 dB : le sommet** | **Riser 2 s** dès 44,30 · **Impact 64 Hz** + **shimmer** à 46,28 sur la barre dorée | **CLIMAX** |
| 48,50 | — | *Transition 7* | — | — | −1,5 dB | **Riser 1,2 s** à 48,10 | Bascule |
| 49,30 | 55,30 | Le logo se construit | Allô Prof Sénégal. Une autre approche du soutien scolaire, inclusive et spécialisée. | Posée, fière | 0 dB | **Deux cloches** (1046 / 1568 Hz) à 49,30 et 49,46 | **Mémorisation** |
| 54,50 | — | *Transition 8* | — | — | −0,5 dB | **Whoosh + impact** | Chapitre |
| 55,50 | 57,14 | « Vous souhaitez en savoir plus ? » | Vous voulez en savoir plus ? | Ouverte | **−3,2 dB : on s'efface** | — | Préparer l'action |
| 57,25 | 59,44 | « APPEL ET WHATSAPP » | Appelez-nous. Ou écrivez sur WhatsApp. | Claire, deux options | −3 dB | **Tic + impact** à 56,50 | Action |
| 59,95 | 63,48 | Le numéro | **76 173 70 70** | Lue en mots, détachée, lente | **Au plus bas** | — | **Rétention du numéro** |
| 63,60 | 66,16 | « E-MAIL … » | Ou par e-mail. L'adresse est à l'écran. | Simple | −3 dB | **Tic + impact** à 63,75 | Second canal |
| 66,50 | — | *Transition 9* | — | — | −0,5 dB | **Whoosh + impact** | Dernière bascule |
| 68,35 | 71,24 | Logo + signature | Donnons à chaque enfant les moyens de réussir. | Chaleureuse, conclusive | **+1 dB** | **Signature : 3 cloches** (784 · 1046 · 1319 Hz) à 68,30 / 68,56 / 68,82 | **Inspiration** |
| 71,00 | 74,20 | Bloc CONTACTEZ-NOUS | — | — | **+1,2 dB → +0,6 dB** | **Impact 58 Hz** + **shimmer 3,2 s** | **Résolution** |
| 74,20 | 76,57 | Maintien | — | — | Descente vers le silence | — | Laisser l'image |

### Progression émotionnelle (les 5 étapes demandées)

| Étape | Fenêtre | Traitement |
|---|---|---|
| **Introduction** — curiosité, connexion | 0 → 11 s | Piano, **−4,5 dB** (et non −7 : le hook a besoin d'un appui) |
| **Développement** — découverte, engagement | 11 → 31 s | Percussions organiques à 18 s, cordes à 26 s |
| **Progression** — espoir, confiance | 31 → 43 s | Montée continue −2,6 → −1 dB |
| **Climax** — inspiration, réussite | 43 → 49 s | Riser, sommet à **+0,5 dB** à 46,3 s, impact grave et shimmer |
| **Conclusion** — résolution, mémorisation | 49 → 76,5 s | Cloches de marque, effacement sur le numéro, remontée à +1,2 dB, descente |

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
| Durée du conteneur | 76,566667 s | **76,566016 s** | ✅ écart 0,65 ms (une trame AAC) |
| Images vidéo | 2295 | **2295** | ✅ identique |
| Codec / dimensions / cadence | h264 · 1080×1920 · 30 fps | identiques | ✅ flux recopié |
| Piste vidéo modifiée ? | Non | `-c:v copy` | ✅ aucune modification |
| Loudness intégré | −14 LUFS | **−14,0 LUFS** | ✅ |
| Vrai pic | ≤ −1,0 dBTP | **−1,1 dBTP** | ✅ |
| Écart voix / musique sous la parole | 11–12 dB | **11,7 dB** | ✅ réglage des spots radio |
| Remontée de la musique dans les respirations | audible | **+7,1 dB** | ✅ |
| **Niveau du hook à 0,4 s** | immédiat | **−11,8 dB** | ✅ plus de démarrage mou |
| Projection de la voix (centroïde) | > Abi (2101 Hz) | **3174 Hz** | ✅ plus de chuchotement |
| Chevauchement de phrases | 0 | **0** sur 21 | ✅ |
| Synchro des trois puces (difficultés / capacités / besoins) | sur l'image | **+0,08 / −0,18 / +0,10 s** | ✅ |
| Fin de la dernière phrase | avant 76,5 s | 71,24 s | ✅ 5,3 s d'image tenue |
| Les 5 dernières secondes | non muettes | **−19,6 dB** | ✅ corrigé (original : −240 dB) |
| Trames muettes sur l'ensemble | — | **1 sur 765** | ✅ |
| Lecture réelle en navigateur | sans erreur | **0 erreur**, navigation à 2 / 20 / 45 / 68 / 74 s | ✅ |
| Fidélité au produit | aucune invention | 6 faits, tous dans l'original | ✅ |
| LRA | — | 3,4 LU | ⚠️ bas, normal pour une voix off continue (voir note v1) |

---

## Fichiers livrés

| Fichier | Contenu |
|---|---|
| `alloprof-modele1.mp4` | **Le livrable.** 76,566 s · 6,8 Mo · vidéo intacte, audio neuf |
| `alloprof-vo-seule.mp3` | La voix off traitée, seule |
| `alloprof-musique-seule.mp3` | Le lit musical avec son automation, seul |
| `alloprof-vo-alternative-elisa.mp3` | La seconde voix testée (Elisa), brute, pour comparer à l'oreille |
| `alloprof-src/montage2.py` | Le montage de la v2 : 21 marques, rognage automatique des silences, 9 transitions, 13 puces, courbe d'automation |
| `alloprof-src/montage.py` | Le montage de la v1 (conservé) |
| `alloprof-src/marques.json`, `transcript.json`, `tr-abi.json` | Marques réelles, transcription de l'original, transcription de la prise v1 |

## Coûts engagés

| Poste | Détail | Montant |
|---|---|---|
| Voix off v1 | 2 prises (Abi, Keli) | 0,30 $ |
| Conception de voix | 3 aperçus + sauvegarde | ~0,10 $ |
| Voix off v2 | 2 prises (voix conçue, Elisa) | **0,18 $** |
| Musique Kie.ai | 2 tâches, 4 pistes | crédits Kie |
| Analyse, montage, mixage, sound design | synthétisé en code | 0 $ |
| **Total voix** | | **≈ 0,58 $** |

## Modèle 2 — Premium EdTech Product Launch

**Préparé, non développé**, conformément à la consigne. Direction prévue : phrases de 3 à 5 mots,
narration à 1,15× du débit actuel, lit électronique organique (sub pulsé, percussions traitées, pas de
cordes), transitions sonores nettes à chaque chapitre, montée d'énergie continue sans creux, signature
sonore de marque en fin. Orientation acquisition et conversion, dimension humaine conservée.
**Dis-moi quand tu veux que je le produise.**

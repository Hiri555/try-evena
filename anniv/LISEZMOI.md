# La carte d'anniversaire — mode d'emploi

Un site d'une seule page, en 3D, qui raconte une soirée :
on prend une allumette, on allume les bougies une par une,
la date apparaît, l'enveloppe se lève, le sceau se brise,
la lettre se lit ligne par ligne, puis on souffle le gâteau.

Tout est fabriqué par le code : aucune image, aucun son à télécharger.
Le site fait moins d'un méga-octet et fonctionne hors connexion une fois chargé.

---

## 1. Changer le texte, le prénom, la date

**Un seul fichier à ouvrir : `js/contenu.js`.** Rien d'autre.

| Ce que vous voulez changer | La ligne à modifier |
|---|---|
| Le prénom affiché partout | `export const ELLE = 'Sokhna Adjiratou';` |
| La date des trois bougies | `export const DATE = { jour: '11', mois: 'Décembre', annee: '2026' };` |
| La lettre | le bloc `export const LETTRE = [ … ];` |
| La dernière ligne, mise en valeur | `export const SIGNATURE = '…';` |
| Les petites phrases d'aide (« Frottez-la sur la boîte »…) | le bloc `TEXTES` |

**Pour la lettre :** chaque ligne entre guillemets apparaît l'une après l'autre.
Une ligne vide `''` fait une respiration entre deux paragraphes.
Gardez les lignes courtes (8 à 12 mots) : elles se lisent mieux sur un téléphone.

Attention à un seul piège : si la phrase contient une apostrophe,
entourez-la de guillemets doubles. `"C'est le ballet des coïncidences",`

---

## 2. Les photos et les vidéos

**La photo au bas de la lettre** — c'est `medias/elle-et-moi.jpg`. Pour la changer,
déposez la nouvelle dans `medias/` et modifiez dans `js/contenu.js` :
`export const PHOTO_LETTRE = { fichier: 'elle-et-moi.jpg', legende: 'Elle & lui' };`

**Les messages vidéo** — le bloc `VOIX` dans `js/contenu.js`. Une ligne par personne :

```js
{ nom: 'Ta grande sœur', fichier: 'grande-soeur-rokhaya.mp4', mot: 'Rokhaya' },
```

`nom` est écrit en gros sous la vignette, `mot` en petit dessous.
**L'ordre des lignes est l'ordre d'affichage.** Pour déplacer quelqu'un,
déplacez sa ligne. Pour en retirer un, effacez sa ligne.
Pour en ajouter un, déposez le `.mp4` dans `medias/` et ajoutez une ligne.

Laissez `fichier: ''` pour garder la place en attendant une vidéo.

**La photo du cadre final** — `export const PHOTO = '';` dans le même fichier.

---

## 3. Voir le site sur son ordinateur avant de le publier

Ouvrir `index.html` directement en double-cliquant **ne marchera pas**
(le navigateur bloque les fichiers chargés par le code). Il faut un petit serveur :

```bash
cd anniv && python3 -m http.server 8822
```

Puis ouvrez `http://127.0.0.1:8822` dans le navigateur.

---

## 4. Mettre en ligne sur Netlify

**Le plus simple, sans rien installer :** allez sur https://app.netlify.com/drop
et glissez le dossier `anniv` entier dans la page. L'adresse est donnée dans la seconde.

**Avec l'outil Netlify :**

```bash
cd anniv && npx netlify-cli deploy --prod --dir .
```

Le fichier `netlify.toml` est déjà réglé : la page est servie telle quelle,
et le site est marqué « ne pas référencer » (`noindex`) pour qu'il n'apparaisse
pas dans Google. C'est un cadeau privé, pas une page publique.

---

## 5. Les sons

Tous les sons sont fabriqués par le navigateur au moment où ils se jouent :
le craquement de l'allumette, la flamme qui prend, le papier, la cire qui casse,
**les touches de la machine à écrire pendant que la lettre s'écrit**, la clochette
du retour chariot à chaque fin de ligne, le souffle, les étincelles,
et une nappe de musique en accords majeurs.

Ils ne démarrent qu'après le premier contact à l'écran — c'est une règle
des navigateurs, pas un réglage. Le bouton en haut à droite coupe tout.
Si le son ne marche pas sur un appareil, l'histoire se déroule quand même.

---

## 6. Le fichier `apercu.jpg`

C'est l'image qui s'affiche quand on colle le lien dans WhatsApp, Instagram
ou un SMS. Pour la refaire après un changement de date, il suffit de
rouvrir le site et de prendre une capture de l'écran des trois bougies allumées,
en 1200 × 630 pixels.

---

## 7. Ce qui se passe, dans l'ordre

1. **Le seuil** — le prénom en lettres d'or, « Touchez pour entrer »
2. **L'allumette** — on la prend, on la frotte sur la boîte
3. **Les trois bougies** — on les allume une par une, chaque niche révèle
   un morceau de la date : 11 · Décembre · 2026
4. **L'enveloppe** — elle se lève de la table et se tourne vers nous
5. **Le sceau de cire** — on le brise, on tire la carte
6. **La lettre** — ligne par ligne, au rythme des touches
7. **Le gâteau** — « Fais un vœu », on souffle, la pièce s'illumine
8. **La dédicace** — le prénom, la signature en wolof, « Revivre la soirée »

Si la visiteuse reste bloquée plus de 30 secondes à une étape,
l'histoire avance toute seule. Personne ne reste coincé.

---

## 8. Compatibilité

Testé sur iPhone (420 × 880) et sur ordinateur (1440 × 900), de bout en bout,
à la souris et au doigt, sans aucune erreur.
Sans JavaScript, un message court s'affiche à la place.
Le mode « animations réduites » du téléphone est respecté.

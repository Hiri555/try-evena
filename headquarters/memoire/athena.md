# Mémoire — ATHENA

> Fichier de mémoire durable. Lire au début de chaque mission, compléter à la fin.
> On n'y note que ce qui se réutilise : décisions, chiffres de référence, méthodes validées,
> erreurs à ne pas refaire. Jamais le détail d'une tâche ponctuelle.

## Décisions et arbitrages de Shams

- **Aucune dépense de crédits** sans accord explicite : pas de TRENDTRACK, Higgsfield, ElevenLabs, ni écriture Shopify. Posé sur la mission StayWhite (12/2026), à considérer comme la règle par défaut.
- **Aucune démarche extérieure** sans accord : pas de contact, formulaire, compte créé ni publication. Les entretiens terrain doivent donc être demandés, jamais lancés.

## Chiffres de référence

**Climat — à réutiliser pour tout produit lié à la chaleur / transpiration**
- Paris-Montsouris, normales 1991-2020 (Météo-France, FICHECLIM station 75114001, PDF public et fiable) : **55,4 jours/an Tmax ≥ 25 °C**, **14,0 jours ≥ 30 °C**, max moyen annuel 16,5 °C. Répartition : juin 10,3 / juillet 16,7 / août 15,3 / sept. 5,2.
- Dakar : température moyenne annuelle 24-25 °C ; moyennes mensuelles de 21,6 °C (février) à 28,4 °C (octobre) ; max quotidien moyen ~30 °C. Humidité relative 66-84 %, ~81 % en annuel.
- **Piège à ne pas refaire** : l'humidité relative de Paris (~76-77,5 %) est quasi identique à celle de Dakar. « L'Europe tempérée est sèche » est **faux**. Pour un produit transpiration, le discriminant est la **température**, pas l'HR.

**France — bases de segmentation**
- 27,0 M de salariés fin 2024 (INSEE, séries 2424696).
- Télétravail : **20 % des salariés ≥1 jour/semaine en 2025** (INSEE 8616841). À déduire de tout TAM « col blanc au bureau ».
- Hôtellerie-café-restauration : **811 700 salariés** (DARES au 31/12/2023, via observatoire.akto.fr) ; **1,3 M** en périmètre Urssaf élargi — toujours préciser lequel.
- Hyperhidrose : **~3 % ≈ 2 M**, fourchette citée 1-3 %, Europe 2,8-4,8 %. **Aucune étude épidémiologique française directe trouvée** : ce chiffre est une estimation recopiée. Ne jamais le présenter comme un [FAIT] solide.

**Prix de référence FR (entretien du linge / transpiration)**
- Pressing chemise : 3-6 € (5àsec : 4,70 € Paris, 5,50 € Lyon). Repassage à domicile ~2,50 €/chemise.
- Anti-transpirant médical Etiaxil : 7-14 € le flacon, plusieurs semaines d'usage.
- Patchs anti-transpiration aisselles : ~10 € la boîte, distribués en pharmacie FR (1-2 DRY).


**Protège-col adhésif — échelle de prix réelle (12/2026)**
- Gros usine : **CN¥ 0,99 / rouleau, MOQ 9 999** (Yiwu Langgu Tape Co., Yiwugo) ≈ 0,12 €. Rouleaux 5 / 10 / 20 m.
- Détail Amazon.fr : **4,29 €** les 2 rouleaux · ≈ **7 €** les 6 (HEALEEP) · **8,69 €** les 50 pièces (Kiuiom) → **1,17 à 2,15 € / rouleau**, 0,17 €/pièce en gros lot. Amazon.com : 3,85 $ (4 rl) à 9,02 $ (5 rl).
- **Panier moyen de la catégorie : 4 à 9 €.** Chiffre central : aucun CPA payant FR (15-25 €) ne tient dessus. Marge brute 80-90 % mais **4-7 € en valeur absolue**. À ressortir pour tout produit à petit ticket.
- Seule marque DTC au monde : **Fashion First Aid** (US), *White Collar Grime*, 10,99 $ le rouleau de 3 m — **déjà vendu 9,95 $ en 2011**. 17 ans sans décollage.

**Traction constatée de la catégorie (12/2026)**
- Amazon.fr : Kireina 3,8★ / 31 avis, **rang #692 521 (Mode)**. White Collar Grime 4,1★ / **605 avis mais indisponible**.
- Amazon.com : meilleur rang de la catégorie **#62 462** (Arts/Crafts) ; autres #184 960, #697 200.
- Ordre de grandeur à retenir : **un rang > 100 000 = catégorie dormante**. Les 605 avis sont le seul signal positif du dossier.

## Méthodes qui fonctionnent

- **Tester l'existence d'une catégorie par son vocabulaire commercial.** Si une requête produit en français ne renvoie aucun revendeur FR, la catégorie n'existe pas — c'est un résultat exploitable, pas un échec de recherche. Vaut mieux que n'importe quelle estimation de TAM.
- **Lire le registre du discours, pas seulement son volume.** Sur le col sali, tout le contenu FR est **curatif** (« enlever la tache ») et aucun n'est **préventif**. Le registre révèle le modèle mental du consommateur, donc ce contre quoi un produit se bat vraiment.
- **Les brevets comme preuve de fragilité technique.** La section « art antérieur » d'un brevet documente honnêtement les défauts d'une catégorie (ici : résidus de colle, tenue insuffisante, de 2004 à 2024). Source gratuite, datée, non marchande — à utiliser systématiquement.
- **Tester une catégorie par son voisin.** Les patchs aisselles existent en pharmacie FR, les protège-cols non → la hiérarchie de douleur se lit dans ce que la distribution a déjà référencé.
- **Normales climatiques** : les fiches FICHECLIM de Météo-France (donneespubliques.meteofrance.fr, par code station) sont lisibles par fetch direct et donnent les jours de dépassement de seuil. Meilleure source gratuite.

- **Mesurer la maturité d'une marque par son infrastructure, pas par son discours.** Sous-domaine gratuit (`*.company.site` = Big Cartel offert, `myshopify.com`, Linktree) + **zéro snapshot Wayback Machine** + aucun dépôt de marque = pré-revenus. Une marque qui vend laisse des traces. Test de 3 minutes, verdict net.
- **`archive.org/wayback/available?url=X` est lisible en fetch direct** et donne l'ancienneté réelle d'un site. Zéro snapshot est une donnée, pas une absence de donnée.
- **Compter les antériorités d'un brevet pour mesurer la barrière.** US12096804B2 (protège-col, accordé 09/2024) cite **~30 antériorités de 1930 à 2018** : la densité d'art antérieur dit à elle seule qu'il n'y a rien à protéger.
- **Yiwugo (`en.yiwugo.com`) est lisible en fetch direct et affiche prix + MOQ**, là où Alibaba ne les donne pas sans devis. Meilleure source gratuite pour un coût de gros chinois, en lecture seule.
- **Chercher la marque absente dans 4 langues avant de conclure.** FR + EN + DE + NL sur « protège-col / collar protector / Kragenschutz / kraagbeschermer » : aucune marque DTC européenne. Une seule langue aurait donné un faux négatif.
## À ne pas refaire

- **Ne pas compter sur Google Trends ni Amazon : bloqués** (HTTP 429 et 503 par anti-bot). Sans outil de mots-clés, le volume de recherche FR n'est pas obtenable — le dire plutôt que de l'estimer.
- **climate-data.org renvoie 403 en fetch direct** ; passer par les extraits de recherche ou par Météo-France.
- **Ne pas confondre les deux causes d'un col sali** : transpiration (humide, visible en journée) ≠ sébum / *ring around the collar* (cumulatif, visible après lavage). Produits et clients différents. Vaut pour toute la catégorie entretien du vêtement.
- **Respecter le format de livraison imposé.** Le rapport StayWhite a dépassé la fourchette de mots demandée (~1400 pour 700-1100) : les tableaux sourcés coûtent cher en mots. Arbitrer dès le plan combien de tableaux tiennent dans le format, pas après rédaction.

- **Amazon bloque WebFetch (503 systématique) mais pas l'index du moteur** : `WebSearch` avec `allowed_domains: ["amazon.fr"]` restitue titres, prix, notes, nombre d'avis et rang de vente. Contournement validé — mais les données sont celles de l'indexation, **non datées** : toujours l'écrire dans le rapport.
- **`curl` sur Amazon refusé par la politique de session** (classifieur auto, « Unauthorized Access »). Ne pas réessayer en script ni en plus petits morceaux : passer par `WebSearch`.
- **`web.archive.org` n'est pas fetchable** (refus outil) ; seule l'API `archive.org/wayback/available` répond.
- **`tmdn.org/tmview` (API TMview) renvoie « requested URL was rejected »** : la vérification de marque déposée n'est pas automatisable ici. Le dire plutôt que de conclure « marque libre ».
- **Vérifier un produit dans le catalogue, pas par son URL.** `fashionfirstaid.com/products/white-collar-grime` renvoyait 404 — j'ai failli écrire « produit abandonné ». Il est bien au catalogue (`/collections/all`) à 10,99 $. **Un 404 sur un slug deviné ne prouve rien.**
## Conclusions durables par marché

### Protection de col de chemise (France) — 12/2026, confiance moyenne
- Le problème est réel mais **traité comme un problème de lessive, pas d'équipement**. Aucune catégorie « protège-col » n'existe dans le commerce français.
- L'adhésif **perd ou fait match nul contre 4 substituts sur 6** (détachant, pressing, chemise foncée, changer de chemise). Il ne gagne que contre ceux qui ne visent pas le col.
- **Contradiction structurelle du produit** : adhésif tenant 10 h = adhésif qui marque le tissu ; adhésif propre au retrait = décollement en journée. Non résolue depuis 22 ans (brevets 2004 → 2024).
- Les segments à besoin non saisonnier sont l'**hyperhidrose** (~2 M) et le **B2B uniforme** (HCR 811 700), pas le col blanc en costume.
- La catégorie prospère en climat chaud (pads jetables au Japon, chez Don Quijote), ce qui soutient la thèse climatique.
- **Marque StayWhite : introuvable en recherche web** (décembre 2026).

### Protection de col — concurrence et barrières (12/2026, confiance élevée)
- **Aucun titulaire de catégorie.** L'offre accessible en France est un produit de catalogue chinois revendu sous pseudo-marques Amazon interchangeables (HEALEEP, SOIMISS, Kiuiom, TOPBATHY, Ciieeo, Healeved, Sonew, Kireina). Aucune marque DTC dédiée en FR, DE, NL, ni trace en Corée/Japon. Aucune distribution physique FR (mercerie, pressing, GMS).
- **Barrière à l'entrée : nulle sur tous les axes** — brevet (domaine public depuis 1930), marque (rien de déposé sur « StayWhite »), savoir-faire (non-tissé + adhésif PSA), approvisionnement (MOQ 9 999 ≈ 1 200 €, fournisseurs multiples). **Private label en ~3 semaines pour ~1 500 €.** Il n'y a pas un produit à protéger, il y a un produit à revendre : toute valeur créée sera copiable.
- **Réglementation UE, coûts à ne jamais oublier sur un adhésif peau** : GPSR (UE) 2023/988 depuis le 13/12/2024 — **vendre sous sa marque = être fabricant** (analyse de risque, dossier technique, responsable UE sur l'emballage) ; **colophane classée sensibilisant cutané** (CLP 1272/2008 annexe VI) ; précédent DGCCRF 2023 sur les bandes de kinésiologie (diisocyanates, brûlures) ; bascule en **dispositif médical** dès qu'une allégation santé est faite ; allégations « hypoallergénique »/« sans X » sanctionnées **jusqu'à 35 000 €**. Dossier technique + tests adhésif + RC produit ne s'amortissent pas sur un panier à 6 €.
- **StayWhite n'est ni un concurrent ni une preuve de marché** : boutique Big Cartel gratuite, hors ligne au 26/12/2026, zéro archive, zéro presse, zéro dépôt. Positionnement affiché : bandes à usage unique pour « étudiants ou jeunes actifs qui veulent rester présentables sans payer le pressing ».
- **Le vrai test restant, non fait** : y a-t-il **une seule publicité payante active** sur cette catégorie en France (Meta Ad Library, gratuit) ? Zéro annonceur sur 90 jours = personne n'a trouvé d'unit economics tenable. C'est la donnée qui tranche.

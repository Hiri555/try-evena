// ═══════════════════════════════════════════════════════════════════════════
//  TOUT LE CONTENU MODIFIABLE EST ICI. Rien d'autre à toucher.
// ═══════════════════════════════════════════════════════════════════════════

export const ELLE = 'Sokhna Adjiratou';

// La date affichée dans les trois niches, allumée bougie par bougie.
export const DATE = {
  jour: '11',
  mois: 'Décembre',
  annee: '2026',
};

// Texte repris mot pour mot tel qu'il a été écrit.
// Chaque chaîne = une ligne qui apparaît. '' = respiration entre deux blocs.
export const LETTRE = [
  'Le soir où le hasard nous a donné rendez-vous',
  'la nuit est tombée amoureuse de nous',
  'Les jours de chance connaissent cette danse',
  "C'est le ballet des coïncidences",
  "tel le jour où on s'est rencontrés sur Snap",
  "et que mon premier réflexe est d'enregistrer ta flamme",
  'tellement tu as captivé mon cœur',
  "sans même avoir prononcé un seul mot",
  '',
  "Pour aujourd'hui je ne vais pas parler de ta beauté insolente",
  "car elle est celle d'une déesse à travers laquelle",
  'je retrouve lumière pendant mes heures sombres.',
  'Je vais parler de toi Sokhna Adjiratou,',
  "loué soit le bon Dieu le jour où je t'ai rencontrée",
  'sans savoir que tu seras ma plus belle chose',
  'qui me soit arrivée ces dernières années.',
  '',
  'Ta tendresse ton calme ta joie de vivre',
  'ton rire que tu ne saurais contrôler',
  'tellement la bonté de ton cœur est immense,',
  'aussi immense que la beauté de tes yeux.',
  '',
  "Je voulais une copine et j'ai trouvé une meilleure amie",
  'une confidente une moitié,',
  'en ce jour spécial où les mots ne pourront point me manquer',
  'je te souhaite un fabuleux anniversaire acolyte',
];

// La dernière ligne, mise en valeur à part.
export const SIGNATURE = 'Gueye ndiorro bassi ma siré isseu diéye fatim penda';

// Photo du final : déposez un fichier dans medias/ et mettez son nom ici.
// Laissez '' pour afficher un joli cadre vide à la place.
export const PHOTO = '';

// ── Les deux portraits, au bas de la lettre ─────────────────────────────────
// Déposez les fichiers dans medias/ et mettez leur nom ici. '' = cadre vide.
export const PHOTO_LETTRE = { fichier: 'elle-et-moi.jpg', legende: '' };

// ── Les voix de la famille, après la lettre ─────────────────────────────────
// Une entrée par vidéo. Déposez les fichiers .mp4 dans medias/.
// Laissez fichier: '' pour garder la place en attendant la vidéo.
export const VOIX = [
  { nom: 'Ta tante',       fichier: 'tante.mp4',                mot: 'a pris la parole' },
  { nom: 'Ta cousine',     fichier: 'cousine-awa.mp4',          mot: 'Awa' },
  { nom: 'Ta cousine',     fichier: 'cousine-france.mp4',       mot: 'depuis la France' },
  { nom: 'Son cousin',     fichier: 'mon-cousin.mp4',           mot: 'a tenu à être là' },
  { nom: 'Aminata',        fichier: 'aminata.mp4',              mot: 'camarade de classe' },
  { nom: 'Fatou Kiné',     fichier: 'fatou-kine.mp4',           mot: 'camarade de classe' },
  { nom: 'Ta camarade',    fichier: 'camarade-de-classe.mp4',   mot: 'de classe' },
  // la grande sœur ferme la marche : c'est elle le dernier mot
  { nom: 'Ta grande sœur', fichier: 'grande-soeur-rokhaya.mp4', mot: 'Rokhaya' },
];

export const TEXTES = {
  seuil1: 'Pour ' + ELLE,
  seuil2: 'Touchez pour entrer',
  boite: 'Touchez la boîte d\'allumettes',
  frotter: 'Touchez pour l\'allumer',
  allumer: 'Touchez une bougie',
  allumerReste: (n) => n === 1 ? 'Encore une bougie' : 'Encore ' + n + ' bougies',
  dateFaite: 'Ce jour-là',
  sceau: 'Touchez le sceau doré',
  tirer: 'Touchez la carte',
  lire: 'Touchez pour la suite',
  voeu: 'Fais un vœu',
  souffler: 'Souffle les bougies',
  rejouer: 'Revivre la soirée',
  voixK: 'Tu n\'es pas seule ce soir',
  voixT: 'Ils ont tenu à être là',
  voixHint: 'Touchez un visage',
  voixSuite: 'Il reste une chose',
};

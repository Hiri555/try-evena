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
  "telle le jour où on s'est rencontré sur snap",
  "et que mon premier réflexe est d'enregistrer ta flamme",
  'tellement que tu as captivé mon coeur',
  'sans même à avoir prononcer un seul mots',
  '',
  "Pour aujourd'hui je vais pas parler de ta beauté insolante",
  "car elle est celle d'une déesse à travers laquelle",
  'je retrouve lumière pendant mes heures sombres.',
  'Je vais parler de toi Sokhna adjiratou,',
  "loué soit le bon dieu je jour que je t'ai encontré",
  'sans savoir que tu seras ma plus belle chose',
  'que me soit arrivé ces derniers années.',
  '',
  'Ta tendresse ton calme ta joie de vivre',
  'ton rire que tu ne saurais contrôler',
  'tellement que la bonnete de ton cœur',
  'aussi immense que la beauté de tes yeux.',
  '',
  "Je voulais une copine et j'ai trouvé une meilleure amie",
  'une confidente une moitié,',
  'en ce jour spécial ou les mots ne pourront point me manquer',
  'je te souhaite un fabuleux anniversaire acolyte',
];

// La dernière ligne, mise en valeur à part.
export const SIGNATURE = 'Gueye ndiorro bassi ma siré isseu diéye fatim penda';

// Photo du final : déposez un fichier dans medias/ et mettez son nom ici.
// Laissez '' pour afficher un joli cadre vide à la place.
export const PHOTO = '';

export const TEXTES = {
  seuil1: 'Pour ' + ELLE,
  seuil2: 'Touchez pour entrer',
  boite: "Prenez une allumette",
  frotter: 'Frottez-la sur la boîte',
  allumer: 'Approchez la flamme des bougies',
  allumerReste: (n) => n === 1 ? 'Encore une bougie' : 'Encore ' + n + ' bougies',
  dateFaite: 'Ce jour-là',
  sceau: 'Brisez le sceau',
  tirer: 'Tirez la carte',
  lire: 'Touchez pour la suite',
  voeu: 'Fais un vœu',
  souffler: 'Souffle les bougies',
  rejouer: 'Revivre la soirée',
};

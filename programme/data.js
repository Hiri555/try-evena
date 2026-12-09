/* =====================================================================
   UNION · THE GAMEPLAN — source unique du programme
   ---------------------------------------------------------------------
   Toute l'interface (carte, fiches, recherche, mode Programme) est
   construite à partir de ce fichier. Pour corriger une proposition,
   modifiez-la ici : l'interface suit au rechargement.
   (Lancez « node build.mjs » pour mettre aussi à jour la version
   sans JavaScript intégrée à index.html.)

   Sources : Programme_final_UNION.docx (texte de référence),
   UNION — Programme de campagne (HTML), UNION — Votre voix, notre
   mission (présentation). Aucune proposition n'a été ajoutée.

   Champ « nature » : ce que le programme annonce pour chaque
   proposition, d'après les verbes du texte (négocier, organiser,
   porter un dossier…). Aucune proposition n'est une réalisation.
   ===================================================================== */
window.UNION_PROGRAM = {
  meta: {
    party: "UNION",
    motto: ["All for one", "One for all"],
    slogan: "Votre voix, notre mission.",
    tagline: "Unis dans nos différences, forts dans nos ambitions.",
    context: "Liste UNION · ESMT Dakar",
    year: "Année universitaire 2026 — 2027",
    vision:
      "Notre programme repose sur trois piliers : améliorer le quotidien des étudiants, les préparer à leur avenir professionnel et faire vivre l’école grâce à des activités sportives, culturelles et solidaires. Chaque engagement présenté ici sera porté auprès de la direction et des partenaires concernés, avec un suivi régulier et transparent auprès des étudiants.",
    rule:
      "Une idée par page, des engagements vérifiables, aucune promesse que nous ne pourrions pas défendre devant vous.",
    values: ["Confiance", "Sérénité", "Inclusion", "Ambition", "Courage", "Espoir"]
  },

  method: {
    id: "methode",
    title: "Porter, suivre, rendre compte.",
    headline: ["Nous ne demandons pas votre confiance.", "Nous vous donnons les moyens de la vérifier."],
    entry: { title: "Les attentes", text: "Recueillir les besoins et les suggestions." },
    steps: [
      { id: "porter", title: "Porter", label: "Les démarches",
        text: "Porter les engagements auprès de la direction et des partenaires concernés." },
      { id: "suivre", title: "Suivre", label: "Le suivi",
        text: "Un suivi régulier et transparent auprès des étudiants." },
      { id: "rendre", title: "Rendre compte", label: "Le bilan",
        text: "Un bilan sera présenté aux étudiants à chaque fin de semestre : ce qui est fait, ce qui ne l’est pas, et pourquoi." }
    ],
    note: "Les moyens et les modalités se construisent avec les acteurs concernés."
  },

  /* Illustrations conceptuelles (images, boucles vidéo et maquettes 3D générées
     pour ce site, dans la palette de l'emblème). Elles illustrent l'esprit
     d'un pilier : ce ne sont ni des photos de l'école ni des projets chiffrés. */
  media: {
    quotidien: { image: "media/quotidien.jpg", video: "media/quotidien.mp4", model: "media/quotidien.model.json" },
    avenir: { image: "media/avenir.jpg", video: "media/avenir.mp4", model: "media/avenir.model.json" },
    ecole: { image: "media/ecole.jpg", video: "media/ecole.mp4", model: "media/ecole.model.json" },
    methode: { image: "media/methode.jpg", video: "media/methode.mp4" }
  },

  /* Règle de suivi commune à toutes les propositions (méthode officielle) */
  followUp:
    "Comme tout le programme : portée auprès des acteurs concernés, suivie régulièrement, et inscrite au bilan présenté à chaque fin de semestre.",

  pillars: [
    /* ------------------------------------------------------------ I */
    {
      id: "quotidien",
      num: "I",
      rank: "Priorité première",
      title: "Améliorer le quotidien des étudiants",
      short: "Le quotidien",
      motto: "Un quotidien plus simple.",
      lede: "Restauration · lieux de culte · accueil · propreté · services financiers · mobilité · logement.",
      figures: [
        { n: 7, label: "chantiers concrets" },
        { n: 2, label: "Set Setal par an" },
        { n: 3, label: "partenariats à négocier" },
        { n: 1, label: "boîte à suggestions permanente" }
      ],
      monument: "Le portique",
      families: [
        {
          id: "lieux",
          title: "Lieux de vie",
          props: [
            {
              id: "restaurant", n: "01", kicker: "Restauration",
              title: "Améliorer le menu du restaurant",
              actions: [
                "Rencontrer le gestionnaire du restaurant pour présenter les attentes des étudiants.",
                "Proposer des menus plus variés.",
                "Mettre en place une boîte à suggestions et un sondage régulier pour se tenir informé des demandes des étudiants."
              ],
              nature: ["Démarche auprès du gestionnaire", "Consultation des étudiants"],
              actors: ["Gestionnaire du restaurant", "Les étudiants (boîte à suggestions, sondage)"]
            },
            {
              id: "mosquees", n: "02", kicker: "Lieux de culte",
              title: "Rénovation des mosquées",
              actions: [
                "Faire un état des lieux des besoins (propreté, ventilation, tapis, points d’eau).",
                "Porter le dossier auprès de la direction et mobiliser des partenaires et donateurs."
              ],
              nature: ["Dossier à porter", "Recherche de partenaires et de donateurs"],
              actors: ["Direction de l’école", "Partenaires", "Donateurs"]
            },
            {
              id: "couloir", n: "03", kicker: "Accueil",
              title: "Réaménager le couloir d’entrée",
              actions: ["Proposer un espace d’accueil plus propre, plus lumineux et mieux organisé."],
              objective: "La première image de l’ESMT pour nos visiteurs.",
              nature: ["Proposition d’aménagement"]
            },
            {
              id: "setsetal", n: "04", kicker: "Set Setal",
              title: "Veiller à la propreté de l’école",
              actions: [
                "Organiser des opérations Set Setal chaque semestre, avec tous les acteurs de l’école : administration, étudiants, personnel d’entretien, ainsi que d’autres établissements invités.",
                "Lancer une campagne de sensibilisation au respect des lieux."
              ],
              objective: "Le respect des lieux, l’affaire de tous.",
              rhythm: "Une opération chaque semestre, soit deux par an.",
              nature: ["Opération à organiser", "Campagne de sensibilisation"],
              actors: ["Administration", "Étudiants", "Personnel d’entretien", "Établissements invités"]
            }
          ]
        },
        {
          id: "services",
          title: "Services pratiques",
          note: "Trois négociations externes, un seul principe : obtenir pour les étudiants ce qu’ils ne peuvent pas obtenir seuls.",
          condition: "Des accords à construire avec les acteurs concernés.",
          props: [
            {
              id: "orangemoney", n: "05", kicker: "Services financiers",
              title: "Point de retrait Orange Money",
              actions: [
                "Négocier avec Orange Money l’installation d’un point de retrait sur le campus ou à proximité immédiate.",
                "Faciliter les paiements et les retraits pour les étudiants."
              ],
              nature: ["Négociation externe"],
              actors: ["Orange Money"],
              conditions: ["Installation à négocier : sur le campus ou à proximité immédiate."]
            },
            {
              id: "autoecole", n: "06", kicker: "Mobilité",
              title: "Auto-école pour le permis de conduire",
              actions: [
                "Établir un partenariat avec une auto-école agréée.",
                "Négocier des tarifs préférentiels pour les étudiants et des horaires adaptés aux cours."
              ],
              nature: ["Partenariat à établir", "Négociation externe"],
              actors: ["Une auto-école agréée"]
            },
            {
              id: "logement", n: "07", kicker: "Logement",
              title: "Aide au logement",
              actions: [
                "Créer une base d’informations sur les logements disponibles près de l’école (chambres, colocations).",
                "Mettre en relation les nouveaux étudiants et les anciens pour la colocation."
              ],
              nature: ["Service à mettre en place"],
              actors: ["Nouveaux étudiants", "Anciens étudiants"]
            }
          ]
        }
      ]
    },

    /* ----------------------------------------------------------- II */
    {
      id: "avenir",
      num: "II",
      rank: "Priorité deuxième",
      title: "Préparer les étudiants à leur avenir professionnel",
      short: "L’avenir professionnel",
      motto: "Un diplôme ouvre une porte. Un réseau vous fait entrer.",
      lede: "Hackathon · conférences · clubs · partenariats et stages · portes ouvertes · entrepreneuriat · visites d’entreprises.",
      figures: [
        { n: 5, label: "clubs redynamisés" },
        { n: 1, label: "hackathon avec le Club ISOC" },
        { n: 2, label: "grandes journées publiques" },
        { n: 6, label: "dispositifs vers l’entreprise" }
      ],
      statement: "Notre rôle n’est pas de remplacer l’école : c’est de construire les travées qui mènent de la salle de cours au premier contrat.",
      objective: "Que chaque étudiant sorte de l’ESMT avec une expérience, un réseau et un projet à montrer.",
      monument: "Les travées",
      families: [
        {
          id: "faire",
          title: "Apprendre en faisant",
          props: [
            {
              id: "hackathon", n: "01", kicker: "Avec le Club ISOC",
              title: "Hackathon en partenariat avec le Club ISOC",
              actions: [
                "Organiser un hackathon où les équipes d’étudiants relèvent un défi concret.",
                "Inviter des professionnels et des sponsors pour le jury, les prix et les opportunités de stage."
              ],
              nature: ["Événement à organiser", "Partenariat avec le Club ISOC"],
              actors: ["Club ISOC", "Professionnels et sponsors à inviter"]
            },
            {
              id: "conferences", n: "02", kicker: "Régulier",
              title: "Conférences avec des professeurs et des professionnels",
              actions: [
                "Inviter régulièrement des intervenants issus de différents métiers.",
                "Aborder l’insertion professionnelle, les nouvelles technologies et l’entrepreneuriat."
              ],
              nature: ["Cycle de conférences à organiser"],
              actors: ["Professeurs", "Professionnels de différents métiers"]
            }
          ]
        },
        {
          id: "clubs",
          title: "Les clubs",
          note: "Un club vit grâce à trois choses. Nous les garantissons : un responsable, un calendrier d’activités, un soutien logistique.",
          props: [
            {
              id: "clubs", n: "03", kicker: "Vie associative",
              title: "Redynamisation de clubs",
              actions: ["Chaque club disposera d’un responsable, d’un calendrier d’activités et d’un soutien logistique."],
              list: { title: "Les cinq clubs", items: ["Club d’art oratoire", "Club d’anglais", "Club informatique", "Club ISOC", "Club de rédaction"] },
              nature: ["Organisation interne"]
            }
          ]
        },
        {
          id: "monde",
          title: "L’école rencontre le monde professionnel",
          props: [
            {
              id: "partenariats", n: "04", kicker: "Réseau",
              title: "Recherche de partenariats (sponsors, stages)",
              actions: [
                "Contacter des entreprises et institutions pour des conventions de stage et du sponsoring.",
                "Constituer un réseau d’entreprises partenaires accessible à tous les étudiants."
              ],
              nature: ["Démarches auprès des entreprises"],
              actors: ["Entreprises", "Institutions"]
            },
            {
              id: "portesouvertes", n: "05", kicker: "Grandes journées",
              title: "Journée portes ouvertes et Journée de l’entrepreneuriat",
              actions: [
                "Présenter l’école et les talents des étudiants au public et aux entreprises.",
                "Organiser des stands, des pitchs de projets et des témoignages d’entrepreneurs."
              ],
              nature: ["Événements publics à organiser"],
              actors: ["Le public", "Les entreprises", "Des entrepreneurs"]
            },
            {
              id: "visites", n: "06", kicker: "Terrain",
              title: "Visites d’entreprises",
              actions: [
                "Organiser des visites pour découvrir les métiers et l’environnement professionnel.",
                "Prévoir des échanges avec les équipes sur place."
              ],
              nature: ["Sorties à organiser"],
              actors: ["Entreprises d’accueil"]
            }
          ]
        }
      ]
    },

    /* ---------------------------------------------------------- III */
    {
      id: "ecole",
      num: "III",
      rank: "Priorité troisième",
      title: "Animer l’école",
      short: "La vie de l’école",
      motto: "Animer l’école, c’est aussi lui donner une conscience.",
      lede: "Sport et compétition · culture et divertissement · partage · solidarité et engagement citoyen.",
      figures: [],
      statement: "Chaque activité aura un responsable désigné et une date publiée à l’avance.",
      monument: "L’agora",
      families: [
        {
          id: "sport", letter: "A",
          title: "Sport et compétition",
          props: [
            { id: "interclasses", n: "A1", kicker: "Sport", title: "Interclasses de basket et de football",
              actions: ["Interclasses de basket et de football."], nature: ["Compétition à organiser"] },
            { id: "filles", n: "A2", kicker: "Sport", title: "Matchs entre filles",
              actions: ["Matchs entre filles."], nature: ["Compétition à organiser"] },
            { id: "esport", n: "A3", kicker: "Sport", title: "Tournoi d’eSport",
              actions: ["Tournoi d’eSport."], nature: ["Compétition à organiser"] },
            { id: "tournois", n: "A4", kicker: "Sport", title: "Tournois de basket et de football",
              actions: ["Tournois de basket et de football : petit camp, 1 contre 1, 3 contre 3."], nature: ["Compétition à organiser"] },
            { id: "interuniv", n: "A5", kicker: "Sport", title: "Tournois et matchs inter-universitaires",
              actions: ["Tournois et matchs inter-universitaires."],
              nature: ["Compétition à organiser", "Convention avec d’autres établissements"],
              conditions: ["Les tournois inter-universitaires feront l’objet d’une convention avec les établissements invités."],
              actors: ["Établissements invités"] }
          ]
        },
        {
          id: "culture", letter: "B",
          title: "Culture et divertissement",
          props: [
            { id: "barbecue", n: "B1", kicker: "Culture", title: "Barbecue Party",
              actions: ["Barbecue Party."], nature: ["Événement à organiser"] },
            { id: "themes", n: "B2", kicker: "Culture", title: "Journées à thème",
              actions: ["Journées à thème : Jersey Day, Twins Day, Tradition Day, etc."], nature: ["Événements à organiser"] },
            { id: "jeux", n: "B3", kicker: "Culture", title: "Jeux de société à disposition",
              actions: ["Jeux de société à disposition : échecs, dames et jeux de cartes."], nature: ["Mise à disposition"] },
            { id: "culturelle", n: "B4", kicker: "Culture", title: "Journée culturelle",
              actions: ["Journée culturelle pour valoriser les traditions et les talents des étudiants."], nature: ["Événement à organiser"] },
            { id: "graduation", n: "B5", kicker: "Culture", title: "Graduation et Prom Night",
              actions: ["Graduation et Prom Night."], nature: ["Événements à organiser"] },
            { id: "foire", n: "B6", kicker: "Culture", title: "Foire étudiante",
              actions: ["Foire étudiante."], nature: ["Événement à organiser"] },
            { id: "soirees", n: "B7", kicker: "Culture", title: "Chill Party et soirées étudiantes",
              actions: ["Chill Party et soirées étudiantes."], nature: ["Événements à organiser"] },
            { id: "integration", n: "B8", kicker: "Culture", title: "Week-end d’intégration",
              actions: ["Week-end d’intégration."], nature: ["Événement à organiser"] },
            { id: "yendu", n: "B9", kicker: "Culture", title: "Yendu",
              actions: ["Yendu."], nature: ["Événement à organiser"] },
            { id: "otaku", n: "B10", kicker: "Culture", title: "Otaku Day",
              actions: ["Otaku Day."], nature: ["Événement à organiser"] }
          ]
        },
        {
          id: "partage", letter: "C",
          title: "Partage",
          props: [
            { id: "ndogou", n: "C1", kicker: "Partage", title: "Ndogou collectif",
              actions: ["Ndogou collectif avec distribution de repas pendant le Ramadan."], nature: ["Action collective à organiser"] },
            { id: "gastronomie", n: "C2", kicker: "Partage", title: "Journées gastronomiques",
              actions: ["Journées gastronomiques occasionnelles : lakh, thiakry, petits-déjeuners et spécialités d’autres nationalités."],
              nature: ["Événements à organiser"] }
          ]
        },
        {
          id: "solidarite", letter: "D",
          title: "Solidarité et engagement citoyen",
          props: [
            { id: "donsang", n: "D1", kicker: "Solidarité", title: "Don de sang",
              actions: ["Don de sang, en collaboration avec des structures de santé agréées."],
              nature: ["Action solidaire à organiser"],
              conditions: ["En collaboration avec des structures de santé agréées."],
              actors: ["Structures de santé agréées"] },
            { id: "caritatif", n: "D2", kicker: "Solidarité", title: "Activités caritatives",
              actions: ["Activités caritatives en partenariat avec les associations de l’école : Giving Hope et Bridge of Hope."],
              nature: ["Partenariat associatif"],
              actors: ["Giving Hope", "Bridge of Hope"] },
            { id: "randonnee", n: "D3", kicker: "Solidarité", title: "Randonnée pédestre",
              actions: ["Randonnée pédestre."], nature: ["Activité à organiser"] }
          ]
        }
      ]
    }
  ]
};

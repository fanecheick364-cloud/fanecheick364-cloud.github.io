/* =====================================================================
   LES EBOOKS DE LA BOUTIQUE
   ---------------------------------------------------------------------
   Chaque ebook est un bloc { ... } séparé par une virgule.
   Pour ajouter un ebook : copiez un bloc entier, collez-le à la suite,
   puis changez les textes, le prix, la couverture et le lien Chariow.

   Champs importants :
   - id           : mot unique sans espace ni accent (sert dans l'adresse de la page)
   - prix         : nombre sans espace (ex. 5000)
   - prixBarre    : ancien prix SEULEMENT si une vraie promotion existe sur Chariow, sinon null
   - lienChariow  : le lien exact de la fiche produit sur Chariow
   - couverture   : nom du fichier image envoyé avec le site (ex. "couv-mon-livre.webp")
   - ordre        : position dans la liste (1 = en premier)
   ===================================================================== */
window.EBOOKS = [
{
    id: "chatgpt-mastery",
    ordre: 1,
    titre: "ChatGPT Mastery",
    sousTitre: "Travailler et entreprendre avec l'intelligence artificielle",
    categorie: "Intelligence artificielle",
    prix: 4500,
    prixBarre: 6900,
    lienChariow: "https://fitstznk.mychariow.shop/prd_rcemyru4",
    couverture: "couv-chatgpt-mastery.webp",
    couleurDos: "#0b0f24",
    badge: "200 prompts",
    accroche: "Tout le monde parle de l'intelligence artificielle. Très peu savent vraiment s'en servir pour travailler mieux et gagner du temps.",
    description:
      "Un guide pratique en français pour utiliser ChatGPT au quotidien : rédiger, créer du contenu, trouver des idées et développer ton activité, avec 200 prompts prêts à copier et un plan d'action de 30 jours.",
    problemes: [
      "Tu utilises ChatGPT, mais les réponses restent vagues",
      "Tu perds du temps sur des tâches que l'IA pourrait faire avec toi",
      "Tu ne sais pas quoi demander, ni comment le demander"
    ],
    benefices: [
      "Écrire des demandes claires pour obtenir des réponses utiles",
      "Utiliser l'IA pour rédiger, créer du contenu et trouver des idées",
      "Intégrer l'IA dans ton travail au quotidien",
      "Vérifier les faits et les chiffres produits par l'IA"
    ],
    inclus: [
      "Le guide PDF",
      "200 prompts prêts à copier",
      "Un plan d'action de 30 jours"
    ],
    pourQui:
      "Salariés, entrepreneurs, freelances, étudiants : toute personne qui veut se servir de ChatGPT pour travailler plus vite.",
    mention:
      "L'intelligence artificielle peut se tromper : vérifie toujours les faits et les chiffres qu'elle produit."
  },

  {
    id: "tiktok-rentable",
    ordre: 0.5,
    titre: "TikTok Rentable",
    sousTitre: "La formation complète pour gagner de l'argent avec TikTok depuis l'Afrique",
    categorie: "Marketing et ventes",
    prix: 12500,
    prixBarre: 15000,
    lienChariow: "https://fitstznk.mychariow.shop/formation-rentable",
    couverture: "couv-tiktok-rentable.webp",
    couleurDos: "#14100c",
    badge: "Nouveau",
    accroche: "Tu passes des heures sur TikTok… et si TikTok commençait enfin à te rapporter de l'argent ?",
    description:
      "Beaucoup promettent de « monétiser » ton compte contre de l'argent. En réalité, le programme qui paie les vues n'est pas ouvert en Afrique francophone. Ce guide te montre ce qui marche vraiment, honnêtement et durablement, depuis l'Afrique.",
    problemes: [
      "Tu publies, mais tes vidéos ne décollent pas",
      "On te propose de « monétiser » ton compte contre de l'argent",
      "Tu ne sais pas comment transformer tes vues en revenus"
    ],
    benefices: [
      "Les 6 sources de revenus accessibles depuis l'Afrique, dont 4 sans minimum d'abonnés",
      "Choisir une niche qui attire des acheteurs",
      "Écrire, tourner et monter des vidéos que les gens regardent jusqu'au bout",
      "Vendre tes produits et tes services avec Mobile Money",
      "Protéger ton compte et éviter les arnaques"
    ],
    inclus: [
      "Le guide PDF de 58 pages, 18 chapitres",
      "Des exercices pratiques à chaque étape",
      "30 accroches et 50 idées de vidéos",
      "10 prompts ChatGPT",
      "Un plan d'action de 30 jours à cocher"
    ],
    contenu: ["Comprendre TikTok", "Créer ton compte et tes vidéos", "Les 6 sources de revenus", "Protéger ton compte", "Agir en 30 jours"],
    pourQui: "Toute personne en Afrique francophone qui veut transformer TikTok en source de revenus, même en partant de zéro.",
    mention: "Guide indépendant, non affilié à TikTok. Aucune promesse de gains garantis.",
    faq: [
      { q: "Dois-je avoir beaucoup d'abonnés pour commencer ?", r: "Non. Quatre des six sources de revenus présentées ne demandent aucun minimum d'abonnés." },
      { q: "Ce guide va-t-il « monétiser » mon compte ?", r: "Non. Le programme qui paie les vues n'est pas ouvert en Afrique francophone. Le guide montre les méthodes qui marchent vraiment depuis l'Afrique." },
      { q: "Ai-je besoin d'un ordinateur ?", r: "Non. Tout se fait avec un téléphone." }
    ]
  },

  {
    id: "whatsapp-sales-system",
    ordre: 2,
    titre: "The WhatsApp Sales System",
    sousTitre: "Vendre avec WhatsApp Business et l'intelligence artificielle",
    categorie: "Marketing & ventes",
    prix: 6900,
    prixBarre: 9900,
    lienChariow: "https://fitstznk.mychariow.shop/prd_e1i0jeav",
    couverture: "couv-whatsapp-sales-system.webp",
    couleurDos: "#04241a",
    badge: "50 messages prêts",
    accroche: "Transforme ton WhatsApp en vrai canal de vente.",
    description:
      "Une méthode pas à pas pour configurer WhatsApp Business comme un professionnel, présenter tes produits, relancer sans déranger et conclure plus de ventes avec l'aide de l'intelligence artificielle.",
    problemes: [
      "Ton profil WhatsApp Business ne donne pas confiance",
      "Les clients demandent le prix puis disparaissent",
      "Tu ne sais pas comment relancer sans déranger"
    ],
    benefices: [
      "Configurer ton profil WhatsApp Business pendant la lecture",
      "Des messages prêts à copier pour présenter, relancer et conclure",
      "Utiliser ChatGPT pour écrire tes textes de vente",
      "Appliquer la méthode jour après jour pendant 30 jours"
    ],
    inclus: [
      "Le guide PDF",
      "50 messages prêts à copier",
      "100 prompts ChatGPT",
      "Un plan d'action de 30 jours"
    ],
    pourQui:
      "Commerçants, vendeurs en ligne et prestataires de services qui vendent déjà, ou veulent vendre, par WhatsApp."
  },

  {
    id: "zero-to-online-business",
    ordre: 3,
    titre: "Zero to Online Business",
    sousTitre: "Lancer son premier business en ligne sans capital",
    categorie: "Business",
    prix: 5900,
    prixBarre: 8900,
    lienChariow: "https://fitstznk.mychariow.shop/prd_zuwmmrpu",
    couverture: "couv-zero-to-online-business.webp",
    couleurDos: "#120c24",
    badge: "50 idées de business",
    accroche: "Tu veux lancer une activité en ligne, mais tu ne sais pas par où commencer ?",
    description:
      "Trop d'idées, pas assez de capital, peur de perdre ton argent, promesses miracles partout : cette formation te donne une méthode claire et honnête, en 5 étapes, pour les débutants d'Afrique francophone et d'ailleurs.",
    problemes: [
      "Trop d'idées et aucune par laquelle commencer",
      "Pas de capital à investir",
      "La peur de perdre ton argent et de tomber dans une arnaque"
    ],
    benefices: [
      "Comprendre comment fonctionne réellement un business en ligne, et repérer les arnaques",
      "Choisir une idée réaliste, un marché et une niche en analysant la concurrence",
      "Construire une offre honnête, un prix juste et un modèle sans stock",
      "Vendre grâce aux réseaux sociaux et à un système de vente simple",
      "Piloter tes revenus et tes dépenses et éviter les 15 erreurs des débutants"
    ],
    inclus: [
      "La formation PDF de 63 pages, 15 modules",
      "15 exercices d'application",
      "50 idées de business en ligne",
      "Un modèle de business plan",
      "Une checklist de lancement",
      "Un calendrier de publication de 30 jours"
    ],
    contenu: ["Comprendre", "Choisir", "Construire", "Vendre", "Piloter"],
    pourQui: "Débutants qui veulent lancer une première activité en ligne avec peu ou pas de capital.",
    mention:
      "Aucune promesse de revenus garantis : les risques, les investissements éventuels et le travail nécessaire sont expliqués clairement."
  },

  {
    id: "freelance-starter-pro",
    ordre: 4,
    titre: "Freelance Starter Pro",
    sousTitre: "Lancer son activité freelance et trouver ses premiers clients",
    categorie: "Business",
    prix: 5000,
    prixBarre: 7900,
    lienChariow: "https://fitstznk.mychariow.shop/prd_pg94ydel",
    couverture: "couv-freelance-starter-pro.webp",
    couleurDos: "#0f1430",
    badge: "5 bonus inclus",
    accroche: "Tu as des compétences, mais pas encore de clients ?",
    description:
      "Profil peu convaincant, propositions génériques, prix trop bas, clients qui ne paient pas : la plupart des débutants abandonnent faute de méthode. Cette formation te guide en 5 étapes jusqu'à tes premiers clients.",
    problemes: [
      "Ton profil ne convainc pas",
      "Tes propositions restent sans réponse",
      "Tu fixes des prix trop bas, ou tes clients ne paient pas"
    ],
    benefices: [
      "Choisir ta spécialité et construire une offre claire",
      "Créer un portfolio honnête et un profil qui convainc",
      "Trouver des clients sur les plateformes (Upwork, Fiverr, Malt…) et par prospection directe",
      "Fixer tes tarifs, négocier, t'organiser et fidéliser",
      "Suivre un plan de développement sur 30 jours"
    ],
    inclus: [
      "La formation PDF de 53 pages, 15 modules",
      "15 exercices d'application",
      "30 messages de prospection",
      "20 propositions commerciales",
      "10 modèles de présentation professionnelle",
      "Un modèle de portfolio",
      "Une checklist pour décrocher tes premières missions"
    ],
    contenu: ["Comprendre", "Se préparer", "Trouver des clients", "Bien travailler", "Agir"],
    pourQui: "Toute personne qui a une compétence à vendre et veut décrocher ses premières missions en freelance.",
    mention: "Formation honnête : aucune promesse de revenus."
  },

  {
    id: "mega-pack",
    ordre: 7,
    titre: "Mega Pack",
    sousTitre: "50 formations business en ligne + 8 bonus",
    categorie: "Business",
    prix: 3999,
    prixBarre: 6000,
    lienChariow: "https://fitstznk.mychariow.shop/prd_c5krg86x",
    couverture: "couv-mega-pack.webp",
    couleurDos: "#0d0b07",
    badge: "50 formations",
    accroche: "Tu veux lancer ton business en ligne, mais tu ne sais pas par où commencer ?",
    description:
      "50 formations structurées, pensées pour les débutants et les entrepreneurs francophones, réunies au même endroit pour apprendre des compétences concrètes et les appliquer pas à pas.",
    benefices: [
      "Intelligence artificielle et ChatGPT",
      "Business en ligne, e-commerce et dropshipping",
      "Marketing digital et marketing WhatsApp",
      "TikTok, Instagram, publicité Facebook et Google",
      "Freelance, création d'e-books et revenus digitaux"
    ],
    inclus: [
      "50 cours PDF de 11 à 15 pages",
      "Un cahier d'exercices et un projet final par formation",
      "Les scripts et les diapositives des formations",
      "500 prompts ChatGPT pour entrepreneurs",
      "100 idées de business en ligne",
      "Un plan d'action de 30 jours"
    ],
    pourQui: "Débutants et entrepreneurs francophones qui veulent se former à plusieurs compétences du business en ligne.",
    mention:
      "Aucun revenu n'est promis : tes résultats dépendent de ton travail et de ton marché. Le pack contient les scripts et diapositives des formations vidéo, pas de vidéos tournées."
  },

  {
    id: "pack-vendeur-pro",
    ordre: 8,
    titre: "Pack Vendeur Pro",
    sousTitre: "30 modèles pour vendre sur WhatsApp et TikTok",
    categorie: "Marketing & ventes",
    prix: 5000,
    prixBarre: 7000,
    lienChariow: "https://fitstznk.mychariow.shop/prd_wq0ldkx8",
    couverture: "couv-pack-vendeur-pro.webp",
    couleurDos: "#1a0f05",
    badge: "Sans Canva ni abonnement",
    accroche: "Présente tes produits comme une vraie marque, sans designer et sans abonnement.",
    description:
      "Un studio de 30 modèles personnalisables (textes, photos, couleurs, prix) avec export PNG haute résolution. Il fonctionne hors ligne, sur ordinateur et sur téléphone.",
    benefices: [
      "Renseigner ta boutique une seule fois",
      "Choisir un modèle, changer le texte, le prix et la photo",
      "Exporter en PNG et publier"
    ],
    inclus: [
      "8 statuts WhatsApp",
      "8 posts réseaux sociaux",
      "6 publicités produit",
      "4 bannières",
      "4 catalogues et menus avec prix",
      "20 prompts IA en français",
      "Un tutoriel de 5 minutes"
    ],
    pourQui: "Vendeurs sur WhatsApp, boutiques en ligne, créateurs TikTok : mode, parfums, cosmétiques, accessoires, alimentation et services.",
    mention:
      "Les modèles contiennent des exemples fictifs à remplacer par tes informations. Ils se personnalisent dans le Studio ; ils ne sont pas fournis en fichiers Canva ou Photoshop."
  },

  {
    id: "tension-diabete",
    ordre: 11,
    titre: "Tension & Diabète",
    sousTitre: "Le guide de prévention pour toute la famille",
    categorie: "Santé",
    prix: 9900,
    prixBarre: 14000,
    lienChariow: "https://fitstznk.mychariow.shop/prd_g74yy4np",
    couverture: "couv-tension-diabete.webp",
    couleurDos: "#2a0b12",
    badge: "5 bonus inclus",
    accroche: "Votre tension ? Votre glycémie ? La plupart des gens ne les connaissent pas.",
    description:
      "L'hypertension et le diabète avancent souvent sans symptôme pendant des années, alors qu'ils se dépistent facilement et se préviennent en grande partie. Un guide conçu pour les familles d'Afrique francophone, en 4 étapes.",
    benefices: [
      "Comprendre ce qui se passe dans le corps et les chiffres à connaître",
      "Reconnaître les signes d'alerte, savoir où et quand se faire contrôler",
      "Prévenir avec l'alimentation, le sel caché, le sucre et l'activité physique",
      "Bien suivre un traitement et reconnaître les urgences"
    ],
    inclus: [
      "Le guide PDF de 41 pages, 13 modules",
      "Des exercices pratiques",
      "Un plan d'action de 30 jours",
      "Un carnet de suivi tension et glycémie",
      "10 idées de repas locaux",
      "Les questions à poser au médecin",
      "Une checklist « foyer en bonne santé »"
    ],
    contenu: ["Comprendre", "Dépister", "Prévenir", "Agir"],
    pourQui: "Familles qui veulent protéger leur santé, et personnes qui veulent mieux comprendre la tension et le diabète.",
    mention:
      "Guide d'information et de prévention basé sur les données de l'OMS et de la FID. Il ne remplace pas une consultation médicale."
  },

  {
    id: "ultimate-web-pack",
    ordre: 12,
    titre: "Ultimate Web Pack",
    sousTitre: "10 sites web professionnels prêts à l'emploi",
    categorie: "Outils",
    prix: 8000,
    prixBarre: null,
    lienChariow: "https://fitstznk.mychariow.shop/prd_a6f8nfn2",
    couverture: "couv-ultimate-web-pack.webp",
    couleurDos: "#071522",
    badge: "",
    accroche: "Créez un site web professionnel sans partir de zéro.",
    description:
      "Dix modèles de sites à personnaliser, adaptés au mobile et à l'ordinateur, avec un guide d'installation en français.",
    inclus: [
      "10 modèles : boutique, restaurant, immobilier, portfolio, agence digitale, fitness, beauté, éducation, voyage, landing page SaaS",
      "Fichiers HTML, CSS et JavaScript",
      "Guide d'installation en français"
    ],
    pourQui: "Entrepreneurs, freelances, débutants et agences digitales.",
    mention:
      "Hébergement et nom de domaine non inclus. Les formulaires et le panier nécessitent une configuration supplémentaire."
  },

  {
    id: "revenus-ia",
    ordre: 5,
    titre: "Revenus & IA",
    sousTitre: "Le guide complet pour créer tes revenus avec ChatGPT et l'intelligence artificielle",
    categorie: "Intelligence artificielle",
    prix: 5000,
    prixBarre: 8000,
    lienChariow: "https://fitstznk.mychariow.shop/revenus-ia",
    couverture: "couv-revenus-ia.webp",
    couleurDos: "#0b0f24",
    badge: "",
    accroche: "Tout le monde parle de l'intelligence artificielle. Très peu de gens savent vraiment l'utiliser pour gagner de l'argent.",
    description:
      "Revenus & IA t'accompagne pas à pas, même sans expérience ni connaissances en informatique : écrire des prompts de professionnel, choisir ton modèle de revenus, trouver tes clients et fixer tes prix.",
    problemes: [
      "Tu entends parler de ChatGPT partout, sans savoir comment en tirer un revenu",
      "Tu ne sais pas quoi vendre, ni à quel prix",
      "Tu as peur que ce soit trop technique pour toi",
      "Tu ne sais pas comment trouver tes premiers clients"
    ],
    benefices: [
      "Comprendre l'IA sans jargon : ce qu'elle fait bien, et ce qu'elle fait mal",
      "La méthode RTCF pour écrire des prompts de professionnel",
      "Les 5 modèles de revenus avec l'IA, et comment choisir le tien",
      "Vendre des services autour de toi, avec les prix indicatifs en FCFA",
      "Travailler en freelance pour des clients à l'international",
      "Créer et vendre tes propres produits numériques",
      "Créer du contenu et le monétiser",
      "Trouver tes clients, fixer tes prix, te faire payer en sécurité",
      "Éviter les arnaques et les erreurs qui détruisent une réputation"
    ],
    inclus: [
      "Un livre de 43 pages, 13 chapitres",
      "Des exercices pratiques dans chaque chapitre",
      "60 prompts prêts à copier",
      "Un plan d'action de 30 jours"
    ],
    contenu: [
      "Introduction · Une révolution à portée de téléphone",
      "1 · Comprendre l'IA sans jargon",
      "2 · Ta boîte à outils",
      "3 · L'art du prompt",
      "4 · Choisir ton modèle de revenus",
      "5 · Vendre des services locaux",
      "6 · Le freelance international",
      "7 · Créer et vendre des produits numériques",
      "8 · Créer du contenu avec l'IA",
      "9 · L'IA dans ton emploi ou ton commerce",
      "10 · Trouver tes clients",
      "11 · Fixer tes prix et te faire payer",
      "12 · Éthique, droits et pièges à éviter",
      "13 · Ton plan d'action de 30 jours",
      "Annexe · 60 prompts prêts à l'emploi"
    ],
    pourQui:
      "Étudiants, jeunes diplômés, salariés, commerçants, et toute personne qui veut créer une source de revenus avec un téléphone et de la méthode.",
    mention:
      "Ce guide ne promet aucun revenu garanti : il te donne une méthode complète. Tes résultats dépendent de ton travail.",
    faq: [
      { q: "Je ne connais rien à l'informatique, est-ce pour moi ?", r: "Oui. Le livre part de zéro et explique tout simplement. Si tu sais utiliser WhatsApp, tu peux l'appliquer." },
      { q: "Faut-il payer des abonnements ?", r: "Non. Tous les outils présentés ont une version gratuite suffisante pour commencer." },
      { q: "Quelle différence avec « L'IA qui paie » ?", r: "« L'IA qui paie » est un guide de démarrage centré sur les services locaux. « Revenus & IA » est le guide complet : freelance international, produits numériques, contenu, 60 prompts et un plan de 30 jours." },
      { q: "Vais-je gagner de l'argent à coup sûr ?", r: "Personne ne peut le garantir. Le livre te donne une méthode complète et des outils concrets. Tes résultats dépendent de ta régularité." }
    ]
  },

  {
    id: "ia-qui-paie",
    ordre: 6,
    titre: "L'IA qui paie",
    sousTitre: "30 services à vendre avec ChatGPT depuis ton téléphone",
    categorie: "Intelligence artificielle",
    prix: 4000,
    prixBarre: null,
    lienChariow: "https://fitstznk.mychariow.shop/ia-qui-paie",
    couverture: "couv-ia-qui-paie.webp",
    couleurDos: "#06332a",
    badge: "",
    accroche: "Tu as un téléphone et ChatGPT ? Tu as déjà tout ce qu'il faut pour vendre des services.",
    description:
      "Autour de toi, des commerçants veulent des statuts WhatsApp qui vendent, des étudiants cherchent un CV propre, des restaurants veulent un menu en français et en anglais. Ce guide pratique te montre quoi vendre, à qui, à quel prix, et comment trouver tes premiers clients.",
    problemes: [
      "Tu cherches un revenu en plus, sans savoir par où commencer",
      "Tu ne sais pas quels services vendre avec l'IA",
      "Tu as peur de mal fixer tes prix",
      "Tu ne sais pas comment aborder tes premiers clients"
    ],
    benefices: [
      "30 services à vendre, avec la cible et le prix en FCFA pour chacun : CV, statuts WhatsApp, logos, menus, traductions, plans d'affaires…",
      "40 prompts prêts à copier pour ChatGPT, Claude ou Gemini",
      "Les messages exacts pour contacter tes premiers clients sur WhatsApp et Facebook",
      "La méthode des 3 prix pour vendre sans brader ton travail",
      "Un plan d'action de 14 jours, jour par jour"
    ],
    inclus: [
      "Un guide pratique de 31 pages",
      "40 prompts prêts à copier",
      "Un plan d'action de 14 jours"
    ],
    contenu: [
      "Ce que l'IA peut (vraiment) te rapporter",
      "Ta boîte à outils 100 % gratuite",
      "La méthode en 4 étapes",
      "30 services à vendre avec l'IA",
      "Trouver tes 5 premiers clients",
      "Fixer tes prix et te faire payer",
      "40 prompts prêts à copier",
      "Les 7 erreurs qui font perdre des clients",
      "Ton plan d'action de 14 jours"
    ],
    pourQui:
      "Étudiants, jeunes diplômés, personnes qui cherchent un revenu en plus, commerçants qui veulent comprendre l'IA. Aucune compétence technique nécessaire.",
    mention: "Ce guide te donne une méthode. Tes résultats dépendent de ton travail.",
    faq: [
      { q: "Faut-il payer ChatGPT ?", r: "Non. Tous les outils du guide ont une version gratuite suffisante pour commencer." },
      { q: "Je ne suis pas fort en informatique, c'est pour moi ?", r: "Oui. Si tu sais utiliser WhatsApp, tu peux appliquer ce guide. Tout est expliqué pas à pas." },
      { q: "Comment je reçois le guide ?", r: "Juste après le paiement, tu peux télécharger le PDF sur la page de confirmation et par e-mail." },
      { q: "Est-ce que je vais gagner de l'argent à coup sûr ?", r: "Personne ne peut le garantir. Le guide te donne une méthode et des outils concrets. Tes résultats dépendent du nombre de clients que tu contactes et de la qualité de ton travail." }
    ]
  },

  {
    id: "independance-argent",
    ordre: 9,
    titre: "Libre financièrement",
    sousTitre: "Gérer, épargner, multiplier tes revenus et construire ton indépendance",
    categorie: "Argent",
    prix: 5000,
    prixBarre: null,
    lienChariow: "https://fitstznk.mychariow.shop/independance-argent",
    couverture: "couv-independance-argent.webp",
    couleurDos: "#0c1d16",
    badge: "",
    accroche: "Et si tu n'avais plus jamais peur de la fin du mois, d'une maladie ou d'une perte d'emploi ?",
    description:
      "La liberté financière n'est pas réservée aux héritiers ni aux gros salaires. C'est le résultat de décisions simples, répétées dans le temps. Ce livre te montre le chemin complet, étape par étape.",
    problemes: [
      "L'argent manque avant la fin du mois",
      "Un imprévu (maladie, perte d'emploi) peut tout faire basculer",
      "Les dettes t'empêchent d'avancer",
      "Tu ne sais pas où investir sans prendre de risques inutiles"
    ],
    benefices: [
      "Les 5 niveaux de la liberté financière, et où tu te situes",
      "Faire ton bilan : valeur nette, taux d'épargne, actifs et passifs",
      "Le budget qui libère : « payer d'abord soi-même » et la méthode des 3 comptes",
      "Construire ton fonds d'urgence et te protéger (santé, documents)",
      "Sortir des dettes et utiliser le crédit intelligemment",
      "Augmenter ton revenu principal et négocier",
      "Les 7 sources de revenus et comment en ajouter",
      "Lancer une activité secondaire rentable et calculer ta vraie marge",
      "Les bases de l'investissement : risque, diversification, intérêts composés",
      "Les placements en Afrique francophone : épargne, obligations, BRVM, immobilier, tontines",
      "Reconnaître et éviter les arnaques",
      "Ton plan sur 12 mois"
    ],
    inclus: [
      "Un livre de 35 pages, 14 chapitres",
      "Des exercices et des tableaux à remplir",
      "Un plan d'action sur 12 mois"
    ],
    contenu: [
      "Introduction · La liberté n'est pas une question de chance",
      "1 · Comprendre la liberté financière",
      "2 · Faire ton bilan financier",
      "3 · Ta relation avec l'argent",
      "4 · Le budget qui libère",
      "5 · Te protéger avant de construire",
      "6 · Dettes : sortir du piège, utiliser le levier",
      "7 · Augmenter ton revenu principal",
      "8 · Multiplier tes sources de revenus",
      "9 · Lancer une activité secondaire rentable",
      "10 · Les bases de l'investissement",
      "11 · Investir en Afrique francophone",
      "12 · Les arnaques et pièges à éviter",
      "13 · Protéger et transmettre",
      "14 · Ton plan sur 12 mois"
    ],
    pourQui:
      "Toute personne qui veut reprendre le contrôle de son argent et construire son indépendance, quel que soit son revenu de départ.",
    mention: "Livre éducatif : il ne constitue pas un conseil en investissement personnalisé.",
    faq: [
      { q: "Je gagne peu, ce livre est-il pour moi ?", r: "Oui. Il est pensé pour commencer avec n'importe quel revenu : l'habitude compte plus que le montant." },
      { q: "Le livre me dit-il dans quoi investir ?", r: "Il t'apprend les principes, les familles de placements et leurs risques, pour que tu décides en connaissance de cause. Ce n'est pas un conseil d'investissement personnalisé." },
      { q: "Est-ce adapté à l'Afrique francophone ?", r: "Oui : FCFA, Mobile Money, tontines, BRVM, foncier, solidarité familiale et arnaques courantes dans la région." },
      { q: "Comment je reçois le livre ?", r: "Immédiatement après le paiement, sur la page de confirmation et par e-mail." }
    ]
  },

  {
    id: "argent-sous-controle",
    ordre: 10,
    titre: "Mon argent sous contrôle",
    sousTitre: "Le système budget 30 jours + tableau Excel",
    categorie: "Argent",
    prix: 3500,
    prixBarre: null,
    lienChariow: "https://fitstznk.mychariow.shop/argent-sous-controle",
    couverture: "couv-argent-sous-controle.webp",
    couleurDos: "#0a1a4a",
    badge: "Tableau Excel inclus",
    accroche: "Le 10 du mois, ton salaire a déjà disparu ? Ce n'est pas (seulement) une question de montant.",
    description:
      "Crédit, transport, petites dépenses, demandes de la famille, cotisations, imprévus… Sans plan, l'argent part avant même que tu t'en rendes compte. Voici un système simple, pensé pour la vie réelle en Afrique : salaire modeste, solidarité familiale, tontines, Mobile Money.",
    problemes: [
      "Ton salaire disparaît avant la fin du mois",
      "Tu ne sais pas exactement où part ton argent",
      "Les demandes de la famille et les imprévus déséquilibrent ton budget",
      "Tu n'arrives pas à épargner avec un petit revenu"
    ],
    benefices: [
      "Comprendre où part ton argent",
      "La méthode des 5 enveloppes",
      "Épargner avec un petit revenu",
      "Sortir des dettes et dire non sans blesser",
      "Un tableau Excel automatique : tu notes tes dépenses, il calcule ce qu'il te reste dans chaque enveloppe",
      "Un calculateur d'objectifs : combien épargner chaque mois pour ton projet",
      "Un défi 30 jours : une petite action par jour pour changer tes habitudes"
    ],
    inclus: [
      "Le guide PDF de 18 pages",
      "Le tableau Excel automatique",
      "Le calculateur d'objectifs",
      "Le défi 30 jours",
      "Des fiches à remplir sur papier"
    ],
    contenu: [
      "Pourquoi ton argent disparaît avant la fin du mois",
      "Le diagnostic en 7 jours",
      "La méthode des 5 enveloppes",
      "La famille, les cotisations et les demandes d'argent",
      "Épargner même avec un petit revenu",
      "Sortir des dettes",
      "Augmenter tes revenus",
      "Le défi 30 jours",
      "Fiches à remplir"
    ],
    pourQui:
      "Salariés, étudiants, commerçants, jeunes couples : toute personne qui veut arrêter d'être à court d'argent avant la fin du mois.",
    mention:
      "Ce guide propose une méthode d'organisation personnelle. Il ne remplace pas un conseil financier professionnel.",
    faq: [
      { q: "Je n'ai pas d'ordinateur, est-ce que le tableau Excel marche sur téléphone ?", r: "Oui. Ouvre-le avec l'application gratuite Microsoft Excel ou Google Sheets. Tu peux aussi utiliser les fiches papier du guide." },
      { q: "Ça marche avec un petit salaire ?", r: "Oui, le guide a été pensé pour ça. Les exemples partent d'un revenu de 150 000 FCFA et la méthode s'adapte à tous les montants." },
      { q: "J'utilise une autre monnaie, c'est adapté ?", r: "La méthode fonctionne partout. Dans le tableau, il suffit de changer le symbole de la devise." },
      { q: "Comment je reçois les fichiers ?", r: "Juste après le paiement, sur la page de confirmation et par e-mail." }
    ]
  }
];

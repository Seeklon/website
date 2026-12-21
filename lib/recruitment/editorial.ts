export type Editorial = {slug:string,title:string,aliases:string[],sector:string,mission:string,secondary:string,skills:string[],tools:string[],optional:string,behavior:string,conditions:string,question:string,evidence:string,related:string,variants:[string,string,string]}

export const editorial = [
  {
    "slug": "agent-securite",
    "title": "Agent de sécurité",
    "aliases": [
      "vigile",
      "agent de prévention et de sécurité"
    ],
    "sector": "Sécurité privée",
    "mission": "contrôler les accès et signaler les anomalies",
    "secondary": "consigner les incidents de la vacation",
    "skills": [
      "contrôle des habilitations",
      "alerte",
      "levée de doute"
    ],
    "tools": [
      "main courante numérique",
      "radio"
    ],
    "optional": "vidéoprotection",
    "behavior": "reformuler un refus sans hausser le ton",
    "conditions": "vacations sur site et rondes à pied",
    "question": "Un livreur sans badge insiste pendant une alarme. Comment réagissez-vous ?",
    "evidence": "La réponse distingue mise en sécurité, alerte et traçabilité.",
    "related": "agent-entretien",
    "variants": [
      "Le site logistique ouvre un accès de nuit. Vous vérifiez les rendez-vous des transporteurs et orientez les véhicules.",
      "Un magasin réaménage ses sorties. Vous effectuez les rondes aux heures d’affluence et faites dégager les passages encombrés selon les consignes.",
      "Pendant les travaux du siège, vous tenez le registre des intervenants et transmettez à la relève la liste des entreprises encore présentes."
    ]
  },
  {
    "slug": "agent-entretien",
    "title": "Agent d’entretien",
    "aliases": [
      "agent de propreté",
      "agent de nettoyage"
    ],
    "sector": "Nettoyage et services aux entreprises",
    "mission": "nettoyer les locaux selon le protocole de chaque zone",
    "secondary": "réapprovisionner les consommables",
    "skills": [
      "dosage des produits",
      "prévention des contaminations croisées",
      "balisage"
    ],
    "tools": [
      "chariot de ménage",
      "bandeaux de lavage"
    ],
    "optional": "conduite d’autolaveuse",
    "behavior": "prévenir les occupants avant de neutraliser un passage",
    "conditions": "travail physique avec plages d’intervention à préciser",
    "question": "Comment lavez-vous un hall qui doit rester accessible ?",
    "evidence": "La personne prévoit un passage sec, le balisage et un contrôle avant réouverture.",
    "related": "agent-securite",
    "variants": [
      "De nouveaux bureaux ouvrent en horaires décalés. Vous organisez le passage entre les réunions et renseignez la feuille de suivi.",
      "Dans une résidence occupée, vous entretenez les escaliers par demi-palier et remontez au gardien les fuites observées.",
      "Après la fermeture du magasin, vous traitez les traces en caisse et vérifiez que les sols sont secs avant la livraison."
    ]
  },
  {
    "slug": "developpeur-python",
    "title": "Développeur Python",
    "aliases": [
      "développeuse Python",
      "Python developer",
      "développeur backend Python"
    ],
    "sector": "Informatique et développement",
    "mission": "développer et tester des services Python",
    "secondary": "documenter les procédures de reprise",
    "skills": [
      "Python",
      "tests automatisés",
      "modélisation de données"
    ],
    "tools": [
      "pytest",
      "Git"
    ],
    "optional": "profilage mémoire",
    "behavior": "reproduire une anomalie avant de proposer un correctif",
    "conditions": "revues de code et accès encadré aux environnements",
    "question": "Comment éviter un double traitement après expiration du délai de réponse d’une API ?",
    "evidence": "Une clé d’idempotence, une contrainte en base et un test de concurrence étayent la solution.",
    "related": "developpeur-web",
    "variants": [
      "Le rapprochement des paiements repose sur des tableurs. Vous écrivez un import contrôlé, isolez les écritures ambiguës et testez les reprises après interruption.",
      "Nos partenaires attendent une API de réservation. Vous définissez le contrat HTTP, gérez les conflits de créneaux et livrez des exemples aux intégrateurs.",
      "Un traitement nocturne dépasse sa fenêtre de calcul. Vous mesurez les accès SQL et comparez les résultats avant et après optimisation sur des jeux représentatifs."
    ]
  },
  {
    "slug": "ingenieur-ia",
    "title": "Ingénieur IA",
    "aliases": [
      "ingénieur intelligence artificielle",
      "machine learning engineer",
      "ingénieure IA"
    ],
    "sector": "Intelligence artificielle et data",
    "mission": "concevoir et évaluer des modèles sur des données autorisées",
    "secondary": "surveiller les écarts entre validation et exploitation",
    "skills": [
      "apprentissage automatique",
      "évaluation statistique",
      "préparation de données"
    ],
    "tools": [
      "Python",
      "scikit-learn"
    ],
    "optional": "optimisation de l’inférence",
    "behavior": "présenter les échecs du modèle avec des exemples reproductibles",
    "conditions": "expériences documentées et ressources de calcul partagées",
    "question": "La précision augmente alors que les réclamations doublent. Que vérifiez-vous ?",
    "evidence": "La personne inspecte la distribution, les erreurs par segment et les changements de seuil.",
    "related": "data-analyst",
    "variants": [
      "L’assistance reçoit des demandes en plusieurs langues. Vous comparez le routage automatique à une règle simple et définissez les cas à relire manuellement.",
      "Un atelier veut repérer les défauts de surface. Vous préparez un test sur de nouveaux lots et mesurez les faux rejets avec l’équipe qualité.",
      "Notre moteur documentaire doit citer ses sources. Vous constituez des questions de référence, évaluez les passages retrouvés et mesurez le coût par réponse."
    ]
  },
  {
    "slug": "commercial-b2b",
    "title": "Commercial B2B",
    "aliases": [
      "ingénieur commercial",
      "account executive",
      "commercial interentreprises"
    ],
    "sector": "Commerce et vente",
    "mission": "qualifier les besoins d’acheteurs professionnels et négocier les offres",
    "secondary": "suivre les prochaines étapes commerciales",
    "skills": [
      "prospection ciblée",
      "découverte client",
      "négociation"
    ],
    "tools": [
      "CRM",
      "tableur"
    ],
    "optional": "réponse aux appels d’offres",
    "behavior": "faire confirmer les critères d’achat avant le chiffrage",
    "conditions": "rendez-vous clients et déplacements à définir",
    "question": "Le prescripteur est convaincu mais les achats demandent une remise. Comment avancez-vous ?",
    "evidence": "La réponse vérifie le circuit de décision et chiffre les contreparties possibles.",
    "related": "directeur-commercial",
    "variants": [
      "Nous ouvrons un secteur auprès des PME industrielles. Vous repérez les sites concernés, prenez les premiers rendez-vous et construisez les devis avec le bureau d’études.",
      "Un portefeuille de distributeurs change de main. Vous reprenez les engagements en cours et négociez les volumes de la prochaine saison.",
      "Notre logiciel passe du pilote au déploiement. Vous réunissez utilisateurs et décideurs pour convenir des critères de succès puis formalisez la proposition commerciale."
    ]
  },
  {
    "slug": "consultant-strategie",
    "title": "Consultant en stratégie",
    "aliases": [
      "consultante en stratégie",
      "strategy consultant"
    ],
    "sector": "Conseil",
    "mission": "évaluer des options de développement et défendre une recommandation",
    "secondary": "préparer des ateliers de décision",
    "skills": [
      "analyse de marché",
      "modélisation économique",
      "synthèse"
    ],
    "tools": [
      "tableur",
      "logiciel de présentation"
    ],
    "optional": "enquêtes qualitatives",
    "behavior": "distinguer les faits des hypothèses en comité",
    "conditions": "missions chez le client et échéances de restitution",
    "question": "Deux études donnent des tailles de marché incompatibles. Comment tranchez-vous ?",
    "evidence": "Les périmètres et les dates sont comparés avant de proposer une fourchette argumentée.",
    "related": "controleur-gestion",
    "variants": [
      "Un industriel hésite à entrer sur un marché voisin. Vous interrogez les distributeurs et calculez le volume nécessaire pour couvrir les frais de lancement.",
      "Une enseigne revoit son réseau. Vous comparez la contribution des points de vente et simulez les reports de clientèle en cas de regroupement.",
      "Après une acquisition, les directions doivent choisir les services à mutualiser. Vous chiffrez les économies et présentez les risques de transition."
    ]
  },
  {
    "slug": "technicien-maintenance",
    "title": "Technicien de maintenance industrielle",
    "aliases": [
      "technicien de maintenance",
      "électromécanicien"
    ],
    "sector": "Industrie",
    "mission": "diagnostiquer les pannes et réaliser les interventions autorisées",
    "secondary": "mettre à jour les gammes préventives",
    "skills": [
      "lecture de schémas",
      "diagnostic électromécanique",
      "consignation"
    ],
    "tools": [
      "GMAO",
      "multimètre"
    ],
    "optional": "analyse vibratoire",
    "behavior": "faire confirmer les conditions de remise en service par la production",
    "conditions": "interventions en atelier avec astreintes à préciser",
    "question": "Un moteur disjoncte à chaud. Comment organisez-vous le diagnostic ?",
    "evidence": "Le raisonnement sécurise l’intervention, relie les mesures à la charge et prévoit un essai encadré.",
    "related": "technicien-eolien",
    "variants": [
      "Une ligne de conditionnement subit des microarrêts. Vous croisez les relevés des capteurs et les constats des opérateurs pour cibler les contrôles.",
      "L’arrêt annuel approche. Vous préparez les pièces d’usure, réalisez les remplacements planifiés et consignez les résultats des essais à vide.",
      "Un nouveau convoyeur arrive sur le site. Vous participez à sa réception et rédigez une fiche de diagnostic des défauts fréquents."
    ]
  },
  {
    "slug": "comptable",
    "title": "Comptable",
    "aliases": [
      "collaborateur comptable",
      "accountant"
    ],
    "sector": "Comptabilité et finance",
    "mission": "enregistrer et rapprocher les écritures comptables",
    "secondary": "préparer les justificatifs de clôture",
    "skills": [
      "comptabilité générale",
      "lettrage",
      "rapprochement bancaire"
    ],
    "tools": [
      "logiciel comptable",
      "tableur"
    ],
    "optional": "comptabilité analytique",
    "behavior": "documenter un écart avant de solliciter une correction",
    "conditions": "pics d’activité lors des clôtures",
    "question": "Comment traitez-vous un règlement unique couvrant plusieurs factures dont un avoir ?",
    "evidence": "Le lettrage reconstitue le solde et conserve une piste des justificatifs.",
    "related": "controleur-gestion",
    "variants": [
      "Notre volume d’achats augmente. Vous rapprochez factures et réceptions, identifiez les doublons et préparez les échéanciers soumis à validation.",
      "Le cabinet reprend un portefeuille d’artisans. Vous contrôlez les soldes d’ouverture et organisez avec chaque client la collecte des pièces manquantes.",
      "À la suite d’un changement de banque, vous contrôlez les premiers imports et expliquez les écarts entre relevés et grand livre."
    ]
  },
  {
    "slug": "responsable-rh",
    "title": "Responsable RH",
    "aliases": [
      "RRH",
      "responsable ressources humaines",
      "HR manager"
    ],
    "sector": "Ressources humaines",
    "mission": "accompagner les managers dans les décisions relatives au personnel",
    "secondary": "suivre les effectifs et les besoins en compétences",
    "skills": [
      "droit social",
      "gestion des emplois",
      "conduite d’entretien"
    ],
    "tools": [
      "SIRH",
      "tableur"
    ],
    "optional": "dialogue social multisite",
    "behavior": "reformuler les désaccords sans divulguer de données individuelles",
    "conditions": "entretiens confidentiels et présence auprès des équipes",
    "question": "Un service cumule départs et heures supplémentaires. Que cherchez-vous à comprendre ?",
    "evidence": "La démarche croise charge, organisation et retours du terrain puis fixe un suivi.",
    "related": "charge-recrutement",
    "variants": [
      "Une deuxième unité ouvre. Vous établissez les besoins avec les chefs d’équipe et préparez l’accueil des premières recrues avec le service paie.",
      "L’entreprise revoit ses parcours internes. Vous animez des ateliers métiers, formalisez les critères de mobilité et préparez les managers aux entretiens.",
      "Deux établissements harmonisent leurs pratiques. Vous recensez les écarts de procédure et soumettez les points sensibles au conseil juridique."
    ]
  },
  {
    "slug": "chef-chantier",
    "title": "Chef de chantier",
    "aliases": [
      "chef de chantier BTP",
      "cheffe de chantier"
    ],
    "sector": "BTP",
    "mission": "organiser le travail des équipes et contrôler l’exécution des ouvrages",
    "secondary": "renseigner le journal de chantier",
    "skills": [
      "lecture de plans",
      "phasage",
      "prévention des risques"
    ],
    "tools": [
      "plans d’exécution",
      "planning travaux"
    ],
    "optional": "implantation topographique",
    "behavior": "vérifier que chaque équipe a compris les zones d’intervention",
    "conditions": "activité sur chantier avec déplacements",
    "question": "Une livraison bloque l’accès des secours. Quelles décisions prenez-vous ?",
    "evidence": "La priorité va au dégagement sécurisé et à la réorganisation des flux.",
    "related": "electricien",
    "variants": [
      "Un immeuble reste occupé pendant les travaux. Vous séquencez les interventions par étage et maintenez les cheminements prévus pour les habitants.",
      "Sur un chantier de gros œuvre, vous coordonnez coffrage et ferraillage puis organisez les contrôles avant coulage.",
      "La livraison d’une école approche. Vous répartissez les reprises entre les corps d’état et faites constater la levée des réserves."
    ]
  },
  {
    "slug": "serveur",
    "title": "Serveur en restauration",
    "aliases": [
      "serveur",
      "serveuse",
      "employé de salle"
    ],
    "sector": "Hôtellerie et restauration",
    "mission": "accueillir les convives et assurer le service à table",
    "secondary": "préparer la salle et vérifier les additions",
    "skills": [
      "prise de commande",
      "port du plateau",
      "encaissement"
    ],
    "tools": [
      "terminal de commande",
      "caisse"
    ],
    "optional": "accords mets et vins",
    "behavior": "transmettre les demandes particulières en cuisine et vérifier leur prise en compte",
    "conditions": "station debout et coupures éventuelles",
    "question": "Un client évoque une allergie après la commande. Que faites-vous ?",
    "evidence": "La réponse suspend le service du plat et sollicite une vérification fiable auprès de la cuisine.",
    "related": "cuisinier",
    "variants": [
      "À la brasserie, les clients du midi disposent de peu de temps. Vous annoncez les délais, regroupez les commandes et suivez le départ des plats.",
      "La terrasse rouvre pour la saison. Vous préparez votre rang, accompagnez les groupes à table et répartissez les additions à leur demande.",
      "Notre hôtel accueille des séminaires. Vous installez les tables selon le plan, servez les menus convenus et coordonnez le débarrassage avec les prises de parole."
    ]
  },
  {
    "slug": "infirmier",
    "title": "Infirmier",
    "aliases": [
      "infirmière",
      "IDE",
      "infirmier en soins généraux"
    ],
    "sector": "Santé et médico-social",
    "mission": "évaluer les besoins de soins et réaliser les actes relevant du poste",
    "secondary": "assurer les transmissions avec les équipes de relève",
    "skills": [
      "surveillance clinique",
      "soins infirmiers",
      "traçabilité des actes"
    ],
    "tools": [
      "dossier patient",
      "matériel de surveillance"
    ],
    "optional": "éducation thérapeutique",
    "behavior": "vérifier la compréhension du patient par reformulation",
    "conditions": "présence auprès des patients et roulement à préciser",
    "question": "Une prescription vous semble incohérente avec le dossier. Comment procédez-vous ?",
    "evidence": "La réponse évite une administration incertaine, prévoit une clarification et trace la décision.",
    "related": "aide-soignant",
    "variants": [
      "L’unité ambulatoire étend son accueil. Vous préparez les patients, surveillez leur retour d’intervention et reprenez les consignes de sortie avec eux.",
      "En résidence, vous suivez l’évolution clinique des personnes accueillies et coordonnez les soins avec les intervenants extérieurs.",
      "Le service à domicile réorganise ses tournées. Vous planifiez les soins selon les priorités cliniques et alertez l’équipe de coordination en cas de changement."
    ]
  },
  {
    "slug": "chauffeur-poids-lourd",
    "title": "Chauffeur poids lourd",
    "aliases": [
      "conducteur routier",
      "chauffeur PL",
      "conductrice poids lourd"
    ],
    "sector": "Transport et logistique",
    "mission": "livrer les marchandises en sécurité sur une tournée définie",
    "secondary": "documenter les réserves à la livraison",
    "skills": [
      "conduite poids lourd",
      "arrimage",
      "gestion des temps de conduite"
    ],
    "tools": [
      "chronotachygraphe",
      "terminal de livraison"
    ],
    "optional": "usage du hayon",
    "behavior": "prévenir l’exploitation dès qu’un créneau devient irréaliste",
    "conditions": "conduite et manutention avec découchés à préciser",
    "question": "Un quai est occupé et la pause approche. Comment adaptez-vous la tournée ?",
    "evidence": "La réponse maintient les temps de repos et fait replanifier le rendez-vous.",
    "related": "responsable-logistique",
    "variants": [
      "Une nouvelle tournée dessert des commerces de centre-ville. Vous vérifiez les accès avant départ et organisez les déposes dans l’ordre du chargement.",
      "Notre réseau frigorifique ajoute une liaison entre deux plateformes. Vous contrôlez la température au départ et consignez tout écart à réception.",
      "Le négoce livre désormais les chantiers en direct. Vous confirmez les zones de déchargement avec les équipes sur place et récupérez les supports consignés."
    ]
  },
  {
    "slug": "directeur-commercial",
    "title": "Directeur commercial",
    "aliases": [
      "directrice commerciale",
      "direction commerciale",
      "sales director"
    ],
    "sector": "Commerce et vente",
    "mission": "définir le plan de vente et piloter l’équipe commerciale",
    "secondary": "arbitrer les conditions des affaires importantes",
    "skills": [
      "prévision des ventes",
      "management commercial",
      "pilotage de marge"
    ],
    "tools": [
      "CRM",
      "tableau de bord"
    ],
    "optional": "animation de distributeurs",
    "behavior": "expliquer les arbitrages de portefeuille aux responsables de secteur",
    "conditions": "réunions de direction et visites clients",
    "question": "Les ventes progressent mais la marge recule. Comment intervenez-vous ?",
    "evidence": "La réponse distingue prix, volume et composition des ventes avant de modifier les objectifs.",
    "related": "commercial-b2b",
    "variants": [
      "Notre activité s’étend à deux régions. Vous définissez les territoires, dimensionnez l’équipe et suivez le délai jusqu’aux premières commandes.",
      "Après une fusion, plusieurs clients ont deux interlocuteurs. Vous répartissez les comptes et harmonisez les règles de remise sans rompre les engagements existants.",
      "Nous passons à des contrats récurrents. Vous organisez le suivi des renouvellements et adaptez les prévisions aux risques de résiliation."
    ]
  },
  {
    "slug": "charge-communication",
    "title": "Chargé de communication",
    "aliases": [
      "alternant en communication",
      "chargée de communication",
      "assistant communication"
    ],
    "sector": "Marketing et communication",
    "mission": "rédiger et diffuser des contenus adaptés aux publics visés",
    "secondary": "suivre le calendrier éditorial et les retours des lecteurs",
    "skills": [
      "rédaction",
      "adaptation au canal",
      "relecture"
    ],
    "tools": [
      "CMS",
      "outil d’envoi de newsletters"
    ],
    "optional": "montage vidéo",
    "behavior": "solliciter la validation des personnes citées avant publication",
    "conditions": "temps de rédaction et présence ponctuelle en événement",
    "question": "Comment déclinez-vous une annonce technique pour les équipes et pour la presse ?",
    "evidence": "Les deux versions gardent les mêmes faits et adaptent vocabulaire, angle et niveau de détail.",
    "related": "graphiste",
    "variants": [
      "Notre atelier ouvre ses portes au public. Avec votre référent, vous préparez les invitations, recueillez les témoignages et rédigez le bilan de la journée.",
      "La lettre interne change de format. Vous interviewez les équipes de terrain et proposez à la rédaction une rubrique courte à tester auprès des lecteurs.",
      "Pour une campagne locale, vous adaptez les visuels aux réseaux sociaux et préparez les réponses aux questions fréquentes avec l’équipe communication."
    ]
  },
  {
    "slug": "analyste-cybersecurite",
    "title": "Analyste cybersécurité",
    "aliases": [
      "analyste SOC",
      "analyste sécurité informatique"
    ],
    "sector": "Cybersécurité",
    "mission": "qualifier les alertes et coordonner leur transmission aux équipes de réponse",
    "secondary": "documenter les faux positifs",
    "skills": [
      "analyse de journaux",
      "triage des incidents",
      "réseaux"
    ],
    "tools": [
      "SIEM",
      "outil de suivi des incidents"
    ],
    "optional": "automatisation de rapports",
    "behavior": "séparer les observations des hypothèses dans chaque transmission",
    "conditions": "accès restreints et rotations à préciser",
    "question": "Deux sources donnent des horaires différents pour la même alerte. Que vérifiez-vous ?",
    "evidence": "La réponse contrôle fuseaux, synchronisation des horloges et délai de collecte.",
    "related": "administrateur-systemes",
    "variants": [
      "Des applications rejoignent le centre de supervision. Vous vérifiez la réception des journaux et formalisez les consignes de qualification avec leurs responsables.",
      "Le volume de notifications augmente. Vous regroupez les doublons, mesurez les faux positifs et faites valider les ajustements de détection.",
      "L’équipe renforce sa relève de nuit. Vous hiérarchisez les dossiers selon leur impact et préparez un état des actions en cours pour le matin."
    ]
  },
  {
    "slug": "data-analyst",
    "title": "Data analyst",
    "aliases": [
      "analyste de données",
      "data analyste"
    ],
    "sector": "Intelligence artificielle et data",
    "mission": "transformer les données en indicateurs vérifiables",
    "secondary": "documenter les définitions et les limites des analyses",
    "skills": [
      "SQL",
      "statistiques descriptives",
      "visualisation"
    ],
    "tools": [
      "tableur",
      "Power BI"
    ],
    "optional": "Python",
    "behavior": "faire valider le dénominateur d’un indicateur par son utilisateur",
    "conditions": "travail sur données à accès contrôlé",
    "question": "Une jointure double le chiffre d’affaires. Comment trouvez-vous la cause ?",
    "evidence": "La réponse examine la granularité, les clés et les totaux intermédiaires.",
    "related": "ingenieur-ia",
    "variants": [
      "Les magasins calculent différemment leurs ruptures. Vous établissez une définition commune et reconstruisez l’historique sur un périmètre comparable.",
      "Le service client modifie son organisation. Vous mesurez les temps de réponse par canal et distinguez les effets de volume des changements de délai.",
      "Notre équipe produit étudie les abandons à l’inscription. Vous contrôlez le marquage des étapes et comparez les parcours par cohorte."
    ]
  },
  {
    "slug": "conseiller-bancaire",
    "title": "Conseiller bancaire",
    "aliases": [
      "conseiller clientèle banque",
      "conseillère bancaire"
    ],
    "sector": "Banque et assurance",
    "mission": "analyser les besoins des clients et présenter les solutions adaptées",
    "secondary": "suivre les pièces et les demandes en attente",
    "skills": [
      "analyse budgétaire",
      "connaissance client",
      "explication des frais"
    ],
    "tools": [
      "CRM bancaire",
      "simulateur de financement"
    ],
    "optional": "épargne long terme",
    "behavior": "demander au client de reformuler les risques essentiels",
    "conditions": "rendez-vous en agence ou à distance",
    "question": "Un client souhaite placer son épargne disponible mais prévoit un achat imminent. Que clarifiez-vous ?",
    "evidence": "La personne explore horizon, besoin de liquidité et risque acceptable avant toute proposition.",
    "related": "gestionnaire-sinistres",
    "variants": [
      "Notre agence accueille de nouveaux résidents. Vous préparez les rendez-vous d’ouverture, contrôlez les pièces et expliquez les moyens de paiement.",
      "Un portefeuille de particuliers vous est confié. Vous reprenez les projets de financement en cours et préparez les dossiers pour décision.",
      "L’agence développe les rendez-vous vidéo. Vous accompagnez les clients dans les démarches courantes et orientez les situations complexes vers les spécialistes."
    ]
  },
  {
    "slug": "gestionnaire-sinistres",
    "title": "Gestionnaire de sinistres",
    "aliases": [
      "gestionnaire indemnisation",
      "chargé de sinistres"
    ],
    "sector": "Banque et assurance",
    "mission": "instruire les déclarations et examiner les garanties mobilisables",
    "secondary": "suivre les expertises et les règlements",
    "skills": [
      "lecture de contrats",
      "analyse des pièces",
      "calcul d’indemnités"
    ],
    "tools": [
      "logiciel de gestion de sinistres",
      "barèmes internes"
    ],
    "optional": "recours entre assureurs",
    "behavior": "expliquer pourquoi une pièce doit compléter le dossier",
    "conditions": "contacts réguliers avec assurés et experts",
    "question": "Le devis de réparation dépasse le plafond indiqué. Que contrôlez-vous ?",
    "evidence": "La réponse examine la garantie applicable, les exclusions, la franchise et les délégations.",
    "related": "conseiller-bancaire",
    "variants": [
      "Après des intempéries, les déclarations habitation se multiplient. Vous identifiez les besoins urgents et mandatez les experts selon les procédures.",
      "Le pôle automobile reprend des dossiers anciens. Vous reconstituez la chronologie, sollicitez les pièces manquantes et informez les assurés du prochain jalon.",
      "Nos clients professionnels déclarent des dommages matériels. Vous confrontez inventaires et rapports d’expertise pour préparer une proposition argumentée."
    ]
  },
  {
    "slug": "controleur-gestion",
    "title": "Contrôleur de gestion",
    "aliases": [
      "contrôleuse de gestion",
      "contrôleur budgétaire"
    ],
    "sector": "Comptabilité et finance",
    "mission": "expliquer les écarts entre budget et réalisé",
    "secondary": "actualiser les prévisions avec les opérationnels",
    "skills": [
      "analyse des coûts",
      "construction budgétaire",
      "rapprochement comptable"
    ],
    "tools": [
      "ERP",
      "tableur"
    ],
    "optional": "modélisation de scénarios",
    "behavior": "demander aux responsables de justifier les hypothèses de volume",
    "conditions": "calendrier rythmé par les arrêtés mensuels",
    "question": "Le coût unitaire monte malgré des achats moins chers. Comment l’expliquez-vous ?",
    "evidence": "Le raisonnement isole consommation, rendement et absorption des charges fixes.",
    "related": "comptable",
    "variants": [
      "L’usine modifie ses séries de production. Vous recalculez les coûts standards et analysez les écarts de consommation matière par atelier.",
      "Une agence de conseil veut comprendre la marge par mission. Vous rapprochez temps saisis, sous-traitance et facturation avec les chefs de projet.",
      "Le réseau ouvre de nouvelles boutiques. Vous construisez un suivi des dépenses d’ouverture et alertez sur les dépassements prévisibles."
    ]
  },
  {
    "slug": "responsable-marketing",
    "title": "Responsable marketing",
    "aliases": [
      "marketing manager",
      "chef de projet marketing"
    ],
    "sector": "Marketing et communication",
    "mission": "choisir les publics prioritaires et conduire les campagnes",
    "secondary": "analyser les retombées par canal",
    "skills": [
      "segmentation",
      "plan média",
      "analyse de conversion"
    ],
    "tools": [
      "CRM",
      "outil de mesure d’audience"
    ],
    "optional": "études de notoriété",
    "behavior": "partager les résultats défavorables avec les équipes commerciales",
    "conditions": "pics d’activité autour des lancements",
    "question": "Les contacts augmentent et les ventes stagnent. Où cherchez-vous ?",
    "evidence": "La réponse examine la qualification, le délai de conversion et la fiabilité des attributions.",
    "related": "charge-communication",
    "variants": [
      "Une gamme écoresponsable arrive en boutique. Vous testez les messages auprès des clients et vérifiez les justificatifs avec les équipes produit.",
      "Notre logiciel cible les cabinets indépendants. Vous construisez des démonstrations thématiques et suivez les rendez-vous obtenus par campagne.",
      "Une enseigne veut fidéliser les acheteurs occasionnels. Vous comparez plusieurs parcours de réachat à un groupe témoin et ajustez les budgets."
    ]
  },
  {
    "slug": "assistant-administratif",
    "title": "Assistant administratif",
    "aliases": [
      "assistante administrative",
      "secrétaire"
    ],
    "sector": "Administration",
    "mission": "réceptionner les demandes et tenir les dossiers à jour",
    "secondary": "préparer les réunions et diffuser les comptes rendus",
    "skills": [
      "classement documentaire",
      "rédaction de courriers",
      "suivi des échéances"
    ],
    "tools": [
      "suite bureautique",
      "agenda partagé"
    ],
    "optional": "gestion des commandes",
    "behavior": "confirmer au demandeur le délai et la prochaine étape",
    "conditions": "accueil téléphonique et travail de bureau",
    "question": "Un dossier incomplet arrive la veille de la date limite. Comment réagissez-vous ?",
    "evidence": "Les pièces sont inventoriées, le responsable alerté et la relance tracée.",
    "related": "gestionnaire-paie",
    "variants": [
      "Notre antenne ouvre un guichet unique. Vous orientez les visiteurs, enregistrez leurs demandes et transmettez les pièces aux bons services.",
      "Le service travaux passe au dossier numérique. Vous contrôlez la lisibilité des scans et organisez le classement par chantier.",
      "Une association multiplie ses ateliers. Vous réservez les salles, confirmez les inscriptions et préparez les feuilles de présence."
    ]
  },
  {
    "slug": "ingenieur-methodes",
    "title": "Ingénieur méthodes",
    "aliases": [
      "ingénieure méthodes",
      "ingénieur industrialisation"
    ],
    "sector": "Ingénierie",
    "mission": "définir et valider les gammes de fabrication",
    "secondary": "accompagner les opérateurs lors des essais",
    "skills": [
      "analyse de procédés",
      "chronométrage",
      "lecture de plans"
    ],
    "tools": [
      "CAO",
      "ERP"
    ],
    "optional": "simulation de flux",
    "behavior": "recueillir les difficultés au poste avant de modifier une instruction",
    "conditions": "alternance entre bureau et atelier",
    "question": "Un changement d’outillage réduit le temps de cycle mais augmente les rebuts. Comment arbitrez-vous ?",
    "evidence": "Le calcul porte sur les pièces conformes, la sécurité et le coût complet.",
    "related": "conducteur-ligne",
    "variants": [
      "Une pièce passe du prototype à la série. Vous choisissez les étapes de montage et validez les temps avec une présérie.",
      "Un îlot d’assemblage doit gagner en capacité. Vous identifiez le poste limitant et testez une répartition différente des gestes.",
      "Un atelier accueille une fabrication transférée. Vous comparez les outillages des deux sites et qualifiez les premières pièces avec la qualité."
    ]
  },
  {
    "slug": "conducteur-ligne",
    "title": "Conducteur de ligne",
    "aliases": [
      "conductrice de ligne",
      "pilote de ligne de production"
    ],
    "sector": "Industrie",
    "mission": "régler et surveiller une ligne de production",
    "secondary": "enregistrer les quantités et arrêts",
    "skills": [
      "réglage machine",
      "contrôle en cours de fabrication",
      "traçabilité des lots"
    ],
    "tools": [
      "pupitre de commande",
      "fiche de lot"
    ],
    "optional": "maintenance de premier niveau",
    "behavior": "décrire à la relève les dérives observées et les actions prises",
    "conditions": "travail posté en atelier",
    "question": "Un contrôle de poids sort de la tolérance. Comment délimitez-vous le lot concerné ?",
    "evidence": "La personne sécurise la ligne, retrouve le dernier contrôle conforme et isole les unités suspectes.",
    "related": "ingenieur-methodes",
    "variants": [
      "Nous ajoutons un format de flacon. Vous réalisez les changements de série et vérifiez le remplissage avant la montée en cadence.",
      "Sur la ligne de biscuits, vous surveillez la cuisson et adaptez les réglages dans les plages autorisées selon les contrôles de couleur.",
      "L’atelier d’emballage introduit de nouvelles étiquettes. Vous vérifiez les références à chaque lot et consignez les rejets du lecteur."
    ]
  },
  {
    "slug": "electricien",
    "title": "Électricien du bâtiment",
    "aliases": [
      "électricien",
      "électricienne bâtiment"
    ],
    "sector": "BTP",
    "mission": "installer et vérifier les circuits électriques du bâtiment",
    "secondary": "repérer les départs sur les plans de fin de chantier",
    "skills": [
      "lecture de schémas",
      "câblage",
      "mise en sécurité"
    ],
    "tools": [
      "contrôleur électrique",
      "pince à dénuder"
    ],
    "optional": "domotique",
    "behavior": "annoncer aux autres intervenants les limites de la zone sécurisée",
    "conditions": "chantiers sur site et travail en hauteur selon intervention",
    "question": "Le repérage du tableau contredit le plan. Comment poursuivez-vous ?",
    "evidence": "La réponse suspend le travail incertain et prévoit une identification sûre avant intervention.",
    "related": "chef-chantier",
    "variants": [
      "Dans une résidence neuve, vous posez les conduits, raccordez les appareillages et contrôlez chaque logement avant réception.",
      "Un commerce remplace son éclairage. Vous préparez les coupures avec le responsable et vérifiez le fonctionnement zone par zone.",
      "Le service dépannage renforce ses tournées. Vous localisez les défauts sur les circuits existants et détaillez au client les travaux réalisés."
    ]
  },
  {
    "slug": "preparateur-commandes",
    "title": "Préparateur de commandes",
    "aliases": [
      "préparatrice de commandes",
      "préparateur drive",
      "picker"
    ],
    "sector": "Transport et logistique",
    "mission": "prélever les articles et constituer des colis conformes",
    "secondary": "signaler les ruptures et les écarts de stock",
    "skills": [
      "lecture de références",
      "contrôle des quantités",
      "emballage"
    ],
    "tools": [
      "lecteur code-barres",
      "WMS"
    ],
    "optional": "gestion des dates courtes",
    "behavior": "faire confirmer une substitution avant de fermer la commande",
    "conditions": "marche et manipulation de charges à préciser",
    "question": "L’emplacement contient deux références très proches. Que vérifiez-vous ?",
    "evidence": "Le contrôle porte sur code, conditionnement et quantité attendue.",
    "related": "cariste",
    "variants": [
      "Notre drive étend ses créneaux. Vous préparez les paniers par zone de température et les regroupez au moment du retrait.",
      "La boutique en ligne lance une collection fragile. Vous contrôlez les finitions et choisissez les protections selon le contenu du colis.",
      "Notre dépôt dessert des garages. Vous rassemblez les pièces par ordre de transport et signalez les manquants avant la fermeture des quais."
    ]
  },
  {
    "slug": "receptionniste",
    "title": "Réceptionniste en hôtellerie",
    "aliases": [
      "réceptionniste",
      "agent de réservation hôtelière"
    ],
    "sector": "Hôtellerie et restauration",
    "mission": "accueillir les voyageurs et gérer leurs réservations",
    "secondary": "contrôler les factures de séjour",
    "skills": [
      "gestion de réservation",
      "accueil",
      "encaissement"
    ],
    "tools": [
      "logiciel hôtelier",
      "terminal de paiement"
    ],
    "optional": "anglais hôtelier",
    "behavior": "proposer une solution précise face à une chambre indisponible",
    "conditions": "horaires décalés et week-ends à préciser",
    "question": "Deux clients revendiquent la dernière chambre. Comment réagissez-vous ?",
    "evidence": "Les confirmations sont vérifiées discrètement et une alternative est recherchée dans les limites de délégation.",
    "related": "serveur",
    "variants": [
      "Un hôtel de gare développe l’accueil tardif. Vous préparez les arrivées garanties et consignez les demandes destinées à l’équipe du matin.",
      "La saison des groupes commence. Vous rapprochez les listes de voyageurs des réservations et préparez la remise des clés avec les accompagnateurs.",
      "Notre résidence accueille des séjours longs. Vous suivez les prolongations, répartissez les prestations sur les bons comptes et coordonnez les départs avec les étages."
    ]
  },
  {
    "slug": "cuisinier",
    "title": "Cuisinier",
    "aliases": [
      "cuisinière",
      "commis de cuisine"
    ],
    "sector": "Hôtellerie et restauration",
    "mission": "préparer et dresser les plats selon les fiches techniques",
    "secondary": "contrôler les stocks et les températures",
    "skills": [
      "taillage",
      "cuisson",
      "hygiène alimentaire"
    ],
    "tools": [
      "four mixte",
      "sonde de température"
    ],
    "optional": "pâtisserie de restaurant",
    "behavior": "annoncer à la salle les plats bientôt indisponibles",
    "conditions": "travail debout en cuisine et horaires de service",
    "question": "La garniture manque au milieu du service. Que proposez-vous ?",
    "evidence": "La substitution tient compte des délais, des allergènes et de l’information en salle.",
    "related": "serveur",
    "variants": [
      "La carte de saison change. Vous testez les rendements des légumes, ajustez la mise en place et assurez le poste chaud.",
      "Une cuisine centrale fournit plusieurs écoles. Vous organisez les cuissons par lot et vérifiez les quantités avant le départ des repas.",
      "Le restaurant ouvre un brunch. Vous préparez les assiettes à la commande et renouvelez le buffet en fonction de la fréquentation."
    ]
  },
  {
    "slug": "aide-soignant",
    "title": "Aide-soignant",
    "aliases": [
      "aide-soignante",
      "AS en soins"
    ],
    "sector": "Santé et médico-social",
    "mission": "accompagner les gestes de la vie quotidienne dans le cadre du plan de soins",
    "secondary": "transmettre les observations à l’équipe infirmière",
    "skills": [
      "soins d’hygiène",
      "aide à la mobilisation",
      "observation"
    ],
    "tools": [
      "aides au transfert",
      "dossier de soins"
    ],
    "optional": "accompagnement des troubles cognitifs",
    "behavior": "recueillir l’accord de la personne avant chaque geste",
    "conditions": "travail en équipe et sollicitations physiques",
    "question": "Une personne refuse sa toilette habituelle. Comment l’accompagnez-vous ?",
    "evidence": "La réponse respecte le refus, cherche le motif et transmet l’information.",
    "related": "infirmier",
    "variants": [
      "Notre unité de réadaptation accompagne les retours à domicile. Vous soutenez les gestes que chacun peut réaliser et notez les progrès avec l’équipe.",
      "En établissement pour personnes âgées, vous accompagnez les repas et signalez les changements d’appétit ou de comportement.",
      "Le service de nuit renforce ses effectifs. Vous veillez au confort des patients, répondez aux appels et prévenez l’infirmier des changements observés."
    ]
  },
  {
    "slug": "educateur-specialise",
    "title": "Éducateur spécialisé",
    "aliases": [
      "éducatrice spécialisée",
      "éducateur social"
    ],
    "sector": "Santé et médico-social",
    "mission": "construire un accompagnement éducatif avec la personne",
    "secondary": "coordonner les relais avec les partenaires",
    "skills": [
      "entretien éducatif",
      "projet individualisé",
      "écrits professionnels"
    ],
    "tools": [
      "dossier usager",
      "planning partagé"
    ],
    "optional": "médiation familiale",
    "behavior": "laisser la personne formuler ses propres objectifs",
    "conditions": "accompagnement individuel et activités collectives",
    "question": "Un jeune abandonne un atelier choisi ensemble. Comment reprenez-vous le dialogue ?",
    "evidence": "La réponse explore les obstacles et négocie une étape accessible sans jugement.",
    "related": "formateur",
    "variants": [
      "Un foyer prépare les jeunes à leur premier logement. Vous organisez des ateliers budget et accompagnez les démarches auprès des bailleurs.",
      "Une équipe mobile intervient auprès de familles isolées. Vous construisez les visites avec elles et facilitez l’accès aux services du quartier.",
      "L’accueil de jour crée un atelier collectif. Vous adaptez les activités aux besoins des participants et évaluez avec eux les progrès d’autonomie."
    ]
  },
  {
    "slug": "vendeur",
    "title": "Vendeur en magasin",
    "aliases": [
      "vendeuse",
      "conseiller de vente",
      "conseillère de vente"
    ],
    "sector": "Distribution",
    "mission": "conseiller les clients et conclure les ventes en rayon",
    "secondary": "réassortir et tenir la surface de vente",
    "skills": [
      "découverte du besoin",
      "argumentation produit",
      "encaissement"
    ],
    "tools": [
      "terminal de caisse",
      "outil de gestion des stocks"
    ],
    "optional": "vente additionnelle de services",
    "behavior": "proposer une alternative quand le produit demandé manque",
    "conditions": "travail debout, samedis et pics d’affluence saisonniers",
    "question": "Un client hésite entre deux modèles au prix très différent. Comment l’aidez-vous à choisir ?",
    "evidence": "La réponse part de l’usage du client et compare les produits sans pousser le plus cher.",
    "related": "chef-rayon",
    "variants": [
      "Notre magasin de sport ouvre un espace running. Vous conseillez sur le choix des chaussures et organisez les essais en boutique.",
      "Une enseigne de bricolage de centre-ville renforce son équipe pour les week-ends. Vous orientez les clients et préparez les commandes à retirer.",
      "Après une rénovation, la boutique de prêt-à-porter réorganise ses collections. Vous mettez en place les nouveautés et suivez les ventes de votre univers."
    ]
  },
  {
    "slug": "chef-rayon",
    "title": "Chef de rayon",
    "aliases": [
      "cheffe de rayon",
      "manager de rayon",
      "responsable de rayon"
    ],
    "sector": "Distribution",
    "mission": "piloter le chiffre d’affaires et la tenue d’un rayon",
    "secondary": "organiser le planning et former l’équipe du rayon",
    "skills": [
      "gestion des commandes",
      "suivi des marges",
      "animation d’équipe"
    ],
    "tools": [
      "tableau de bord des ventes",
      "logiciel de planning"
    ],
    "optional": "négociation avec les fournisseurs locaux",
    "behavior": "expliquer un changement d’implantation à l’équipe avant de le lancer",
    "conditions": "amplitude horaire étendue et présence en surface",
    "question": "La démarque de votre rayon frais augmente depuis un mois. Comment analysez-vous la situation ?",
    "evidence": "La réponse sépare casse, vol et erreurs de commande, puis fixe une action mesurable.",
    "related": "vendeur",
    "variants": [
      "Notre hypermarché confie le rayon frais libre-service à un nouveau responsable. Vous réduisez la démarque et encadrez une équipe de six personnes.",
      "Un supermarché de proximité élargit ses horaires. Vous adaptez les commandes et le planning du rayon épicerie à cette nouvelle fréquentation.",
      "La personne responsable du rayon bazar part en retraite. Vous reprenez son équipe et préparez les opérations commerciales de fin d’année."
    ]
  },
  {
    "slug": "negociateur-immobilier",
    "title": "Négociateur immobilier",
    "aliases": [
      "négociatrice immobilière",
      "conseiller immobilier",
      "agent commercial immobilier"
    ],
    "sector": "Immobilier",
    "mission": "rentrer des mandats et accompagner les ventes jusqu’au compromis",
    "secondary": "estimer les biens à partir des ventes comparables",
    "skills": [
      "prospection de propriétaires",
      "estimation",
      "conduite de visites"
    ],
    "tools": [
      "logiciel de transaction",
      "base des ventes comparables"
    ],
    "optional": "connaissance de la gestion locative",
    "behavior": "annoncer au vendeur une estimation inférieure à ses attentes en la justifiant",
    "conditions": "rendez-vous chez les clients, déplacements quotidiens et horaires adaptés aux disponibilités des acquéreurs",
    "question": "Un vendeur souhaite afficher un prix supérieur de 15 % au marché. Que lui proposez-vous ?",
    "evidence": "La réponse s’appuie sur des ventes comparables et propose une date de révision du prix.",
    "related": "commercial-b2b",
    "variants": [
      "Notre agence de quartier développe la vente d’appartements anciens. Vous prospectez les copropriétés du secteur et organisez les visites.",
      "Un réseau d’agences ouvre un bureau en zone périurbaine. Vous construisez votre fichier de propriétaires et estimez des maisons individuelles.",
      "L’agence reprend le portefeuille d’un collègue parti en mobilité. Vous relancez les mandats existants et accompagnez les acquéreurs jusqu’à la signature."
    ]
  },
  {
    "slug": "ouvrier-maraicher",
    "title": "Ouvrier maraîcher",
    "aliases": [
      "ouvrière maraîchère",
      "ouvrier agricole maraîchage",
      "salarié maraîcher"
    ],
    "sector": "Agriculture",
    "mission": "réaliser les plantations, l’entretien des cultures et les récoltes",
    "secondary": "préparer les légumes pour la vente",
    "skills": [
      "plantation et repiquage",
      "récolte au bon stade",
      "tri et conditionnement"
    ],
    "tools": [
      "outils manuels de culture",
      "matériel d’irrigation"
    ],
    "optional": "conduite d’un tracteur",
    "behavior": "signaler une maladie repérée sur une planche avant qu’elle ne s’étende",
    "conditions": "travail en extérieur et sous abri, rythme saisonnier et port de charges",
    "question": "Une commande doit partir à 10 h et la récolte a pris du retard. Comment vous organisez-vous ?",
    "evidence": "La réponse priorise les produits commandés et prévient tôt le responsable.",
    "related": "preparateur-commandes",
    "variants": [
      "Notre exploitation en agriculture biologique vend en paniers hebdomadaires. Vous récoltez et préparez les paniers deux matins par semaine.",
      "Un maraîcher vendant sur les marchés renforce son équipe pour la saison. Vous assurez les plantations du printemps et les récoltes d’été.",
      "L’exploitation construit de nouveaux tunnels. Vous participez à la mise en culture et au suivi de l’arrosage sous la conduite de l’exploitant."
    ]
  },
  {
    "slug": "boulanger",
    "title": "Boulanger",
    "aliases": [
      "boulangère",
      "ouvrier boulanger",
      "boulanger-pâtissier"
    ],
    "sector": "Artisanat",
    "mission": "fabriquer les pains de la pétrie à la cuisson",
    "secondary": "gérer les stocks de matières premières",
    "skills": [
      "pétrissage et façonnage",
      "conduite de la fermentation",
      "cuisson"
    ],
    "tools": [
      "pétrin et diviseuse",
      "four à soles"
    ],
    "optional": "pains spéciaux sur levain",
    "behavior": "ajuster une recette quand la pâte ne réagit pas comme prévu",
    "conditions": "travail de nuit ou très tôt le matin, week-ends et chaleur du fournil",
    "question": "La pâte a trop poussé pendant la nuit. Que faites-vous pour la fournée du matin ?",
    "evidence": "La réponse explique les causes possibles et les ajustements avant de jeter.",
    "related": "cuisinier",
    "variants": [
      "Notre boulangerie de quartier produit environ 400 baguettes par jour. Vous prenez en charge la fournée du matin avec un apprenti.",
      "Une boulangerie artisanale développe une gamme au levain naturel. Vous suivez les rafraîchis et stabilisez les recettes.",
      "Le chef boulanger réduit son temps de travail. Vous reprenez l’organisation du fournil trois nuits par semaine et formez l’équipe aux recettes."
    ]
  },
  {
    "slug": "menuisier",
    "title": "Menuisier",
    "aliases": [
      "menuisière",
      "menuisier poseur",
      "menuisier d’atelier"
    ],
    "sector": "BTP",
    "mission": "fabriquer et poser des ouvrages en bois et dérivés",
    "secondary": "relever les cotes sur chantier",
    "skills": [
      "lecture de plans",
      "usinage sur machines",
      "pose et ajustement"
    ],
    "tools": [
      "machines à bois",
      "outillage électroportatif"
    ],
    "optional": "pilotage d’une machine à commande numérique",
    "behavior": "vérifier les cotes une seconde fois avant de lancer la découpe",
    "conditions": "alternance entre atelier et chantiers, bruit et poussière",
    "question": "À la pose, un placard sur mesure ne rentre pas de 5 mm. Comment réagissez-vous ?",
    "evidence": "La réponse cherche l’origine de l’écart et choisit une reprise sans abîmer l’ouvrage.",
    "related": "chef-chantier",
    "variants": [
      "Notre atelier fabrique des agencements pour les commerces. Vous préparez les débits et assemblez les meubles avant la pose.",
      "Une entreprise de rénovation remplace des menuiseries extérieures. Vous posez fenêtres et portes chez des particuliers.",
      "Pour faire face aux commandes, l’atelier ouvre un second poste de fabrication. Vous travaillez sur nos machines conventionnelles."
    ]
  },
  {
    "slug": "technicien-eolien",
    "title": "Technicien de maintenance éolienne",
    "aliases": [
      "technicienne de maintenance éolienne",
      "technicien éolien",
      "technicien de maintenance d’éoliennes"
    ],
    "sector": "Énergie",
    "mission": "réaliser la maintenance préventive et corrective des éoliennes",
    "secondary": "rédiger les rapports d’intervention",
    "skills": [
      "diagnostic électrique et mécanique",
      "maintenance préventive",
      "travail en équipe sur site isolé"
    ],
    "tools": [
      "logiciel de supervision",
      "outillage de serrage et de mesure"
    ],
    "optional": "anglais technique pour la documentation constructeur",
    "behavior": "interrompre une intervention quand les conditions de sécurité changent",
    "conditions": "travail en hauteur, déplacements sur les parcs et astreintes possibles",
    "question": "En cours d’intervention, le vent dépasse le seuil prévu par la procédure. Que faites-vous ?",
    "evidence": "La réponse applique l’arrêt prévu, informe l’équipe et consigne la situation.",
    "related": "technicien-maintenance",
    "variants": [
      "Notre centre de maintenance suit une vingtaine de parcs. Vous assurez les visites préventives en binôme et les dépannages.",
      "Un exploitant reprend la maintenance de ses machines en interne. Vous participez à la mise en place des gammes d’intervention.",
      "Le parc de notre région s’agrandit. Vous rejoignez l’équipe de dépannage et préparez les interventions à partir des alarmes."
    ]
  },
  {
    "slug": "formateur",
    "title": "Formateur pour adultes",
    "aliases": [
      "formatrice",
      "formateur professionnel",
      "formateur d’adultes"
    ],
    "sector": "Éducation",
    "mission": "concevoir et animer des formations adaptées aux adultes",
    "secondary": "évaluer les acquis et adapter les parcours",
    "skills": [
      "ingénierie pédagogique",
      "animation de groupe",
      "évaluation des acquis"
    ],
    "tools": [
      "plateforme de formation à distance",
      "supports de cours"
    ],
    "optional": "accompagnement à la validation des acquis",
    "behavior": "reformuler une notion autrement quand une partie du groupe décroche",
    "conditions": "sessions en présentiel ou à distance et déplacements possibles chez les clients",
    "question": "Un stagiaire conteste l’utilité d’un module devant le groupe. Comment réagissez-vous ?",
    "evidence": "La réponse reconnaît l’objection, relie le module à la pratique et prévoit un échange individuel.",
    "related": "educateur-specialise",
    "variants": [
      "Notre organisme prépare des demandeurs d’emploi aux métiers de la logistique. Vous animez les modules de savoir-être et suivez les stages.",
      "Un centre de formation en bureautique développe le distanciel. Vous adaptez les supports et animez des classes virtuelles.",
      "Une entreprise industrielle internalise ses formations. Vous construisez les parcours d’accueil des nouveaux opérateurs avec les chefs d’équipe."
    ]
  },
  {
    "slug": "juriste-entreprise",
    "title": "Juriste d’entreprise",
    "aliases": [
      "juriste",
      "juriste généraliste",
      "juriste corporate"
    ],
    "sector": "Juridique",
    "mission": "conseiller les équipes sur les risques juridiques des projets",
    "secondary": "rédiger et négocier les contrats",
    "skills": [
      "rédaction contractuelle",
      "veille juridique",
      "analyse de risque"
    ],
    "tools": [
      "bases de données juridiques",
      "outil de gestion des contrats"
    ],
    "optional": "droit de la protection des données",
    "behavior": "traduire un risque juridique en options concrètes pour l’équipe",
    "conditions": "bureau, échanges fréquents avec les opérationnels et les conseils externes",
    "question": "Un commercial veut signer demain un contrat client avec une clause de pénalités illimitées. Que lui répondez-vous ?",
    "evidence": "La réponse évalue l’exposition, propose une contre-clause et laisse la décision au bon niveau.",
    "related": "consultant-strategie",
    "variants": [
      "Notre PME industrielle structure sa fonction juridique. Vous serez la première personne juriste et travaillerez avec la direction.",
      "Un éditeur de logiciels multiplie les contrats avec les grands comptes. Vous négociez les contrats et sécurisez les conditions générales.",
      "Le service juridique d’un groupe de services renforce le pôle contrats fournisseurs. Vous traitez les dossiers achats et les litiges simples."
    ]
  },
  {
    "slug": "gestionnaire-paie",
    "title": "Gestionnaire de paie",
    "aliases": [
      "gestionnaire paie",
      "technicien de paie",
      "chargé de paie"
    ],
    "sector": "Ressources humaines",
    "mission": "préparer et contrôler les bulletins de paie",
    "secondary": "établir les déclarations sociales",
    "skills": [
      "calcul de la paie",
      "application de la convention collective",
      "contrôle des déclarations"
    ],
    "tools": [
      "logiciel de paie",
      "tableur"
    ],
    "optional": "paramétrage d’un logiciel de paie",
    "behavior": "expliquer une ligne de bulletin à un salarié sans jargon",
    "conditions": "pics d’activité en fin de mois et respect strict des échéances",
    "question": "Un salarié conteste le calcul de ses heures supplémentaires. Comment traitez-vous sa demande ?",
    "evidence": "La réponse vérifie les pointages et la règle applicable avant de répondre.",
    "related": "responsable-rh",
    "variants": [
      "Notre cabinet d’expertise comptable gère la paie de 40 TPE. Vous suivez un portefeuille de clients de secteurs différents.",
      "Une ETI reprend sa paie en interne. Vous participez au choix des paramétrages et assurez environ 300 bulletins par mois.",
      "La gestionnaire de paie part en congé maternité. Vous assurez la continuité de la paie et des déclarations pendant son absence."
    ]
  },
  {
    "slug": "acheteur-industriel",
    "title": "Acheteur industriel",
    "aliases": [
      "acheteuse industrielle",
      "acheteur projet",
      "acheteur famille"
    ],
    "sector": "Industrie",
    "mission": "sélectionner les fournisseurs et négocier les achats de production",
    "secondary": "suivre la performance des fournisseurs",
    "skills": [
      "analyse des coûts",
      "négociation",
      "consultation fournisseurs"
    ],
    "tools": [
      "ERP",
      "outils d’analyse des dépenses"
    ],
    "optional": "anglais pour les fournisseurs internationaux",
    "behavior": "documenter ses critères de choix avant de comparer les offres",
    "conditions": "bureau, déplacements ponctuels chez les fournisseurs",
    "question": "Votre principal fournisseur annonce une hausse de prix de 12 %. Comment préparez-vous la négociation ?",
    "evidence": "La réponse analyse la structure des coûts et prépare des alternatives réelles.",
    "related": "responsable-logistique",
    "variants": [
      "Notre site de production achète des pièces usinées. Vous gérez la famille mécanique et sécurisez les approvisionnements.",
      "Une ETI de l’agroalimentaire structure ses achats d’emballages. Vous lancez les consultations et rationalisez le panel.",
      "Un groupe industriel lance un nouveau produit. Vous accompagnez le projet et sélectionnez les fournisseurs des nouvelles pièces."
    ]
  },
  {
    "slug": "plombier",
    "title": "Plombier chauffagiste",
    "aliases": [
      "plombière chauffagiste",
      "installateur sanitaire",
      "technicien chauffage"
    ],
    "sector": "BTP",
    "mission": "installer et dépanner les réseaux sanitaires et de chauffage",
    "secondary": "conseiller les clients sur l’entretien de leurs équipements",
    "skills": [
      "pose de réseaux",
      "diagnostic de panne",
      "raccordement des équipements"
    ],
    "tools": [
      "outillage de sertissage",
      "appareils de mesure"
    ],
    "optional": "pompes à chaleur",
    "behavior": "expliquer au client le coût d’une réparation avant de l’engager",
    "conditions": "interventions chez les particuliers, astreintes possibles et véhicule de service",
    "question": "Chez un client, la réparation demandée cache une fuite plus importante. Comment procédez-vous ?",
    "evidence": "La réponse sécurise, informe le client et fait valider le devis avant les travaux.",
    "related": "electricien",
    "variants": [
      "Notre entreprise de dépannage intervient dans un rayon de 30 km. Vous traitez les fuites et pannes de chauffage chez les particuliers.",
      "Une PME du bâtiment travaille sur des chantiers de logements neufs. Vous posez les réseaux et installez les équipements sanitaires.",
      "L’entreprise développe la rénovation énergétique. Vous remplacez des chaudières et participez à l’installation de nouveaux systèmes."
    ]
  },
  {
    "slug": "mecanicien-auto",
    "title": "Mécanicien automobile",
    "aliases": [
      "mécanicienne automobile",
      "mécanicien VL",
      "technicien automobile"
    ],
    "sector": "Automobile",
    "mission": "entretenir et réparer les véhicules légers",
    "secondary": "diagnostiquer les pannes à l’aide des outils électroniques",
    "skills": [
      "entretien courant",
      "diagnostic",
      "remplacement de pièces"
    ],
    "tools": [
      "valise de diagnostic",
      "pont élévateur"
    ],
    "optional": "véhicules électriques et hybrides",
    "behavior": "prévenir le client quand le diagnostic révèle un travail supplémentaire",
    "conditions": "atelier, travail debout et respect des temps de réparation",
    "question": "Un client revient deux jours après une réparation pour le même bruit. Comment le reprenez-vous ?",
    "evidence": "La réponse refait le diagnostic sans se défendre et explique la cause trouvée.",
    "related": "technicien-maintenance",
    "variants": [
      "Notre garage indépendant entretient les véhicules de clients fidèles. Vous réalisez entretiens et réparations de toutes marques.",
      "Un centre auto en zone commerciale renforce son atelier. Vous traitez les entretiens rapides et les pneumatiques.",
      "Une concession prépare l’arrivée de modèles électriques. Vous rejoignez l’atelier et vous formez aux nouvelles motorisations."
    ]
  },
  {
    "slug": "cariste",
    "title": "Cariste",
    "aliases": [
      "conducteur de chariot élévateur",
      "cariste magasinier",
      "agent logistique cariste"
    ],
    "sector": "Transport et logistique",
    "mission": "déplacer et stocker les marchandises à l’aide de chariots élévateurs",
    "secondary": "charger et décharger les camions",
    "skills": [
      "conduite de chariot",
      "gestion des emplacements",
      "contrôle des marchandises"
    ],
    "tools": [
      "chariot élévateur",
      "terminal de lecture code-barres"
    ],
    "optional": "inventaires tournants",
    "behavior": "refuser de manipuler une palette instable avant de l’avoir sécurisée",
    "conditions": "entrepôt, horaires en équipes et environnement parfois froid",
    "question": "Vous remarquez une palette endommagée en hauteur dans un rack. Que faites-vous ?",
    "evidence": "La réponse balise la zone, alerte et suit la procédure avant toute manipulation.",
    "related": "preparateur-commandes",
    "variants": [
      "Notre plateforme de distribution alimentaire travaille en deux équipes. Vous déchargez les camions et rangez les palettes en racks.",
      "Un site industriel organise ses flux de matières. Vous alimentez les lignes de production et évacuez les produits finis.",
      "Pour la saison haute, l’entrepôt e-commerce renforce son équipe de quai. Vous gérez les chargements des transporteurs."
    ]
  },
  {
    "slug": "responsable-logistique",
    "title": "Responsable logistique",
    "aliases": [
      "responsable d’entrepôt",
      "responsable de site logistique",
      "manager logistique"
    ],
    "sector": "Transport et logistique",
    "mission": "piloter les flux et l’organisation d’un entrepôt",
    "secondary": "encadrer les équipes et suivre les indicateurs",
    "skills": [
      "organisation des flux",
      "management d’équipe",
      "suivi des coûts"
    ],
    "tools": [
      "WMS",
      "tableaux de bord"
    ],
    "optional": "démarche d’amélioration continue",
    "behavior": "associer les chefs d’équipe à la révision d’une organisation",
    "conditions": "présence sur site, horaires variables selon les pics d’activité",
    "question": "Le taux d’erreur de préparation double en période de pointe. Comment réagissez-vous ?",
    "evidence": "La réponse mesure, identifie les causes et teste une action avec l’équipe.",
    "related": "cariste",
    "variants": [
      "Notre entrepôt e-commerce expédie environ 3 000 colis par jour. Vous encadrez trois chefs d’équipe et pilotez les pics saisonniers.",
      "Une PME industrielle regroupe deux stocks dans un nouveau bâtiment. Vous organisez le déménagement et la nouvelle implantation.",
      "Le responsable du site rejoint un autre projet du groupe. Vous reprenez l’équipe et la relation avec les transporteurs."
    ]
  },
  {
    "slug": "graphiste",
    "title": "Graphiste",
    "aliases": [
      "designer graphique",
      "graphiste maquettiste",
      "graphiste PAO"
    ],
    "sector": "Marketing et communication",
    "mission": "créer les supports visuels imprimés et numériques",
    "secondary": "faire évoluer et respecter la charte graphique",
    "skills": [
      "mise en page",
      "création d’identité visuelle",
      "préparation des fichiers pour l’impression"
    ],
    "tools": [
      "logiciels de PAO",
      "outils de design d’interface"
    ],
    "optional": "animation et motion design",
    "behavior": "présenter plusieurs pistes argumentées plutôt qu’une seule",
    "conditions": "travail sur écran, délais serrés et allers-retours avec les demandeurs",
    "question": "Un client rejette votre proposition sans expliquer pourquoi. Comment relancez-vous le travail ?",
    "evidence": "La réponse pose des questions précises et propose une nouvelle piste ciblée.",
    "related": "charge-communication",
    "variants": [
      "Notre agence de communication travaille pour des collectivités. Vous créez affiches, dépliants et visuels pour les réseaux sociaux.",
      "Le service communication d’un groupe industriel modernise sa charte. Vous déclinez la nouvelle identité sur l’ensemble des supports.",
      "Une maison d’édition renforce son studio. Vous mettez en page des ouvrages et préparez les fichiers pour l’imprimeur."
    ]
  },
  {
    "slug": "developpeur-web",
    "title": "Développeur web",
    "aliases": [
      "développeuse web",
      "développeur front-end",
      "développeur full stack"
    ],
    "sector": "Informatique et développement",
    "mission": "développer et maintenir les fonctionnalités d’un site ou d’une application web",
    "secondary": "corriger les anomalies et améliorer les performances",
    "skills": [
      "HTML, CSS et JavaScript",
      "développement d’API",
      "tests automatisés"
    ],
    "tools": [
      "Git",
      "framework web"
    ],
    "optional": "accessibilité numérique",
    "behavior": "demander une précision au métier avant de coder une règle ambiguë",
    "conditions": "travail en équipe, revues de code et télétravail selon l’organisation",
    "question": "Une page met huit secondes à s’afficher en production. Par quoi commencez-vous ?",
    "evidence": "La réponse mesure avant d’agir et cible la cause principale du ralentissement.",
    "related": "developpeur-python",
    "variants": [
      "Notre agence web réalise des sites pour des PME. Vous développez de nouveaux projets et maintenez ceux déjà en ligne.",
      "Une start-up de la mobilité refond son interface client. Vous rejoignez l’équipe produit pour livrer les nouveaux parcours.",
      "Le service numérique d’une collectivité améliore l’accessibilité de ses démarches en ligne. Vous corrigez et faites évoluer les formulaires."
    ]
  },
  {
    "slug": "administrateur-systemes",
    "title": "Administrateur systèmes",
    "aliases": [
      "administratrice systèmes",
      "administrateur systèmes et réseaux",
      "sysadmin"
    ],
    "sector": "Informatique et développement",
    "mission": "maintenir et sécuriser l’infrastructure informatique",
    "secondary": "assurer les sauvegardes et le support de niveau 2",
    "skills": [
      "administration Linux ou Windows",
      "gestion des sauvegardes",
      "supervision"
    ],
    "tools": [
      "outil de supervision",
      "solution de virtualisation"
    ],
    "optional": "automatisation de l’infrastructure",
    "behavior": "documenter une intervention avant de la clôturer",
    "conditions": "astreintes possibles et interventions hors heures ouvrées",
    "question": "Une restauration de sauvegarde échoue le jour où on en a besoin. Comment gérez-vous la situation ?",
    "evidence": "La réponse informe, cherche une solution de repli et corrige la procédure ensuite.",
    "related": "analyste-cybersecurite",
    "variants": [
      "Notre PME de 120 salariés gère ses serveurs en interne. Vous assurez l’exploitation et accompagnez le passage vers des services hébergés.",
      "Une entreprise de services numériques renforce son équipe d’infogérance. Vous administrez les environnements de plusieurs clients.",
      "Après un incident de sécurité, l’établissement revoit sa politique de sauvegarde. Vous mettez en place les nouvelles procédures."
    ]
  },
  {
    "slug": "charge-recrutement",
    "title": "Chargé de recrutement",
    "aliases": [
      "chargée de recrutement",
      "talent acquisition",
      "recruteur"
    ],
    "sector": "Ressources humaines",
    "mission": "conduire les recrutements de la définition du besoin à l’intégration",
    "secondary": "développer le sourcing et la marque employeur",
    "skills": [
      "analyse du besoin",
      "sourcing de profils",
      "conduite d’entretiens structurés"
    ],
    "tools": [
      "logiciel de suivi des candidatures",
      "réseaux professionnels"
    ],
    "optional": "recrutement de profils techniques",
    "behavior": "faire préciser au manager les critères réellement indispensables",
    "conditions": "bureau, déplacements ponctuels sur les salons et forums",
    "question": "Un manager rejette tous les profils présentés sans explication. Comment débloquez-vous la situation ?",
    "evidence": "La réponse revient au besoin avec des critères observables et un exemple concret.",
    "related": "responsable-rh",
    "variants": [
      "Notre réseau d’établissements recrute une centaine de personnes par an. Vous gérez les recrutements de terrain avec les directeurs de site.",
      "Un éditeur de logiciels en croissance structure son recrutement. Vous recrutez les profils commerciaux et techniques avec les managers.",
      "Un cabinet de recrutement renforce son pôle industrie. Vous menez les missions de recherche pour des PME clientes."
    ]
  },
  {
    "slug": "assistant-dentaire",
    "title": "Assistant dentaire",
    "aliases": [
      "assistante dentaire",
      "assistant de cabinet dentaire"
    ],
    "sector": "Santé et médico-social",
    "mission": "assister le chirurgien-dentiste pendant les soins",
    "secondary": "assurer l’accueil des patients et la gestion des rendez-vous",
    "skills": [
      "préparation du matériel",
      "hygiène et stérilisation",
      "accueil des patients"
    ],
    "tools": [
      "logiciel de gestion du cabinet",
      "autoclave"
    ],
    "optional": "gestion des devis et du tiers payant",
    "behavior": "rassurer un patient anxieux avant le soin",
    "conditions": "cabinet, travail debout et respect strict des protocoles d’hygiène",
    "question": "Un patient arrive en urgence alors que le planning est complet. Comment l’organisez-vous ?",
    "evidence": "La réponse évalue l’urgence avec le praticien et informe les patients décalés.",
    "related": "aide-soignant",
    "variants": [
      "Notre cabinet de deux praticiens accueille une patientèle familiale. Vous assistez au fauteuil et gérez l’accueil en alternance.",
      "Un centre de santé dentaire agrandit ses locaux. Vous rejoignez l’équipe et participez à l’organisation de la stérilisation.",
      "Le cabinet recrute dans le cadre d’une alternance. Vous apprenez les gestes au fauteuil avec l’assistante en poste."
    ]
  }
] satisfies Editorial[]

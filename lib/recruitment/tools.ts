export const tools={
 search_job_roles:['Identifier un métier français à partir d’un intitulé, d’un synonyme ou de tâches. Renvoie des identifiants pour les autres outils, pas des postes ouverts.',{query:'programmation Python'}],
 get_job_role:['Consulter une fiche de poste complète ou une définition ROME, avec sources et limites.',{role:'comptable'}],
 generate_job_description:['Rédiger une offre d’emploi personnalisée pour une entreprise, avec missions et conditions. Aucun envoi ni publication.',{role:'developpeur-python',location:'Paris',sector:'Finance',contract:'CDI',level:'Senior',size:'PME'}],
 get_job_description_template:['Obtenir un exemple d’annonce à adapter, sans personnalisation. Choisir le scénario 1, 2 ou 3.',{role:'serveur',scenario:2}],
 get_job_skills:['Identifier les compétences métier et les comportements à observer pour un niveau donné.',{role:'ingenieur-ia',level:'Confirmé'}],
 get_salary_benchmark:['Consulter une moyenne nette Insee par catégorie en France et ses limites. Ne fournit pas de salaire individuel ou local.',{role:'infirmier'}],
 generate_interview_guide:['Préparer un entretien structuré ou une étude de cas pour un métier, sans évaluer de candidat.',{role:'chef-chantier',format:'cas'}],
 generate_recruitment_email:['Rédiger un e-mail RH à personnaliser, sans destinataire réel ni envoi. Utiliser une situation comme invitation, refus ou report.',{situation:'invitation',role:'agent-entretien'}],
 generate_screening_criteria:['Construire une grille de présélection professionnelle à valider avant usage. Aucune analyse de CV ni comparaison de personnes.',{role:'agent-securite'}],
 get_recruitment_resources:['Trouver des guides publics Seeklon sur un sujet de recrutement. Aucun accès aux dossiers privés.',{query:'entretien'}],
 compare_job_roles:['Comparer deux à quatre métiers par missions et compétences ou deux niveaux d’un même poste.',{roles:['commercial-b2b','directeur-commercial']}],
 get_job_requirements:['Distinguer prérequis, atouts, apprentissages et points à confirmer avant publication.',{role:'technicien-maintenance'}]
} as const

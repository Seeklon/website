import { roles, type Role } from '@/lib/recruitment/catalog'

export const updated = '2026-12-21'
export const sections = {
  'outils-recrutement': ['Générateur d’offre d’emploi gratuit', 'Préparez une offre adaptée à votre équipe. Modifiez les missions et les compétences, puis copiez ou exportez le texte gratuitement, sans inscription.'],
  metiers: ['Fiches de poste par métier', 'Missions, compétences à vérifier, questions d’entretien et repères de salaire sourcés, métier par métier. Chaque fiche renvoie vers un modèle d’offre à adapter.'],
  'modeles-offres-emploi': ['Modèles d’offres d’emploi par métier', 'Pour chaque métier, un modèle d’offre à adapter et trois contextes de recrutement pour l’introduire. Ces textes ne correspondent à aucun poste ouvert.'],
  'fiches-de-poste': ['Comment écrire une fiche de poste', 'Définissez avec le responsable de l’équipe les résultats attendus, la marge de décision et les moyens disponibles avant de rédiger votre annonce.'],
  'questions-entretien': ['Questions d’entretien par métier', 'Une mise en situation par métier et les éléments à écouter dans la réponse. Les guides complets figurent dans chaque fiche de poste.'],
  salaires: ['Salaire moyen par métier en France (Insee 2025)', 'Moyennes nettes mensuelles publiées par l’Insee pour la catégorie socioprofessionnelle la plus proche de chaque métier, avec leurs limites.'],
  'modeles-emails-recrutement': ['Modèles d’e-mails de recrutement', 'Du premier contact au retour après entretien, choisissez un message, personnalisez les champs indiqués et vérifiez chaque engagement avant envoi.'],
} as const
export type Section = keyof typeof sections
export type Detail = 'metiers' | 'modeles-offres-emploi'

// Indexation volontairement limitée au lot de contrôle. L’ajout de données ne publie
// jamais à lui seul une nouvelle URL dans le sitemap.
const sample = new Set([
  'agent-securite', 'agent-entretien', 'developpeur-python', 'ingenieur-ia', 'commercial-b2b',
  'consultant-strategie', 'technicien-maintenance', 'comptable', 'responsable-rh', 'chef-chantier',
  'serveur', 'infirmier', 'chauffeur-poids-lourd', 'directeur-commercial', 'charge-communication',
])

export function eligible(role: Role) {
  return sample.has(role.slug) && role.skills.length >= 2 && role.evidence && role.question &&
    new Set(role.variants).size === 3 && role.variants.every(text => text.length >= 65) &&
    role.sources.some(s => s.url.startsWith('https://')) && roles.some(other => other.slug === role.related)
}

// Une requête principale = une seule page indexée (voir docs/recruitment/SEO.md).
// Ces rubriques recoupent un article du blog, qui reste la page de référence. Elles
// restent accessibles et suivies (noindex, follow), hors sitemap. Les modèles par métier
// (/modeles-offres-emploi/<slug>) suivent la même règle : la fiche /metiers/<slug> est
// la seule page indexée pour un métier donné.
export const unindexed = new Set<Section>(['modeles-offres-emploi', 'fiches-de-poste', 'modeles-emails-recrutement'])

// Article du blog de référence pour chaque rubrique qui recoupe une intention du blog.
// Le lien signale aux moteurs quelle page fait autorité sur la requête générale.
export const guides: Partial<Record<Section, [slug: string, label: string][]>> = {
  'outils-recrutement': [['rediger-offre-emploi-2027', 'Rédiger une offre d’emploi en 2027']],
  'modeles-offres-emploi': [['rediger-offre-emploi-2027', 'Rédiger une offre d’emploi en 2027 avec un modèle complet']],
  'fiches-de-poste': [
    ['rediger-offre-emploi-2027', 'De la fiche de poste à l’offre d’emploi'],
    ['intake-meeting-recruteur-manager', 'Préparer le brief de poste avec le manager'],
  ],
  'questions-entretien': [
    ['scorecard-entretien-modele', 'Grille d’évaluation d’entretien à copier'],
    ['entretien-structure-vs-non-structure', 'Entretien structuré ou non structuré'],
  ],
  salaires: [['transparence-salariale-offres-emploi-2027', 'Afficher le salaire dans une offre en 2027']],
  'modeles-emails-recrutement': [['templates-emails-recrutement', '12 modèles d’e-mails de recrutement commentés']],
}

export const paths = [
  ...(Object.keys(sections) as Section[]).filter(key => !unindexed.has(key)).map(key => '/' + key),
  ...roles.filter(eligible).map(role => '/metiers/' + role.slug),
  '/documentation/mcp',
]

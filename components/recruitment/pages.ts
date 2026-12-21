import { roles, type Role } from '@/lib/recruitment/catalog'

export const updated = '2026-12-21'
export const sections = {
  'outils-recrutement': ['Générateur d’offre d’emploi', 'Préparez une offre adaptée à votre équipe. Modifiez les missions et les compétences, puis copiez ou exportez le texte gratuitement, sans inscription.'],
  metiers: ['Métiers et compétences', 'Comparez les missions, les outils de travail et les compétences à évaluer en entretien. Sélectionnez un métier pour consulter sa fiche et ses références.'],
  'modeles-offres-emploi': ['Modèles d’offres d’emploi', 'Pour chaque métier, explorez trois situations de recrutement et adaptez un exemple à votre entreprise. Ces textes ne correspondent à aucun poste ouvert.'],
  'fiches-de-poste': ['Comment écrire une fiche de poste', 'Définissez avec le responsable de l’équipe les résultats attendus, la marge de décision et les moyens disponibles avant de rédiger votre annonce.'],
  'questions-entretien': ['Questions d’entretien par métier', 'Préparez une situation professionnelle concrète et repérez les éléments observables dans les réponses. Retrouvez les guides complets dans chaque fiche.'],
  salaires: ['Repères de rémunération en France', 'Vérifiez la population étudiée, la période et le périmètre des chiffres avant de fixer une fourchette de rémunération pour votre offre.'],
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

export const paths = [
  ...Object.keys(sections).map(key => '/' + key),
  ...roles.filter(eligible).flatMap(role => ['/metiers/' + role.slug, '/modeles-offres-emploi/' + role.slug]),
  '/documentation/mcp',
]

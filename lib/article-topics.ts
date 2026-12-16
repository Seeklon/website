import pairs from './article-pairs.json'

// Group editorial counterparts by their French slug, even for an English-only reading path.
// Earlier editions keep their dedicated edition links.
const topics = [
  {
    section: 'candidatures',
    guides: ['ats-pour-pme', 'templates-emails-recrutement', 'experience-candidat', 'onboarding-abandon-silencieux',
      'checklist-recrutement-avant-conges', 'creer-vivier-candidats-avant-septembre', 'relancer-candidats-dormants-ats',
      'reduire-desistements-candidats', 'cooptation-transformer-employes-recruteurs', 'recruter-pendant-ete'],
  },
  {
    section: 'tri-cv',
    guides: ['tri-cv-ia-2027', 'ia-revolution-recrutement', 'recruter-en-2027', 'recruter-en-2026-ce-qui-a-change'],
  },
  {
    section: 'entretien',
    guides: ['entretien-structure-vs-non-structure', 'entretien-embauche-ia', 'scorecard-entretien-modele',
      'recruter-cadre-pme', '7-erreurs-fatales-recrutement-pme', 'droit-travail-erreurs-recrutement'],
  },
  {
    section: 'offre',
    guides: ['rediger-offre-emploi-2027', 'comparatif-sites-emploi-2027', 'multidiffusion-offres',
      'intake-meeting-recruteur-manager', 'transparence-salariale-offres-emploi-2027', 'transparence-salariale-offres-emploi',
      'linkedin-indeed-welcome-jungle-comparatif', 'rediger-offre-emploi', 'recrutement-remote-vs-presentiel-2027',
      'recrutement-remote-vs-presentiel', 'calendrier-recrutement-alternance', 'recruter-alternants-fin-ete'],
  },
  {
    section: 'demo-video',
    guides: ['plan-recrutement-premier-trimestre', 'budget-recrutement-2027', 'delai-recrutement-france-2027',
      'ats-gratuit-vs-payant', 'cout-recrutement-rate', 'tableau-bord-recrutement-pme', 'plan-recrutement-rentree',
      'benchmark-delai-recrutement-france', 'budget-recrutement-2026'],
  },
]

const english = new Map(Object.entries(pairs).map(([fr, en]) => [en, fr]))

export function articleTopic(slug: string) {
  return topics.find(({ guides }) => guides.includes(english.get(slug) ?? slug))
}

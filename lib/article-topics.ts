import pairs from './article-pairs.json'

// Group editorial counterparts by their French slug, even for an English-only reading path.
// The order matters: an article suggests the guides that follow it, then starts over.
const topics = [
  {
    section: 'candidatures',
    guides: ['ats-pour-pme', 'templates-emails-recrutement', 'experience-candidat', 'reduire-desistements-candidats',
      'onboarding-abandon-silencieux', 'cooptation-transformer-employes-recruteurs', 'creer-vivier-candidats-avant-septembre',
      'relancer-candidats-dormants-ats', 'recruter-pendant-ete', 'checklist-recrutement-avant-conges'],
  },
  {
    section: 'tri-cv',
    guides: ['tri-cv-ia-2027', 'recruter-en-2027', 'ia-revolution-recrutement', 'recruter-en-2026-ce-qui-a-change'],
  },
  {
    section: 'entretien',
    guides: ['entretien-structure-vs-non-structure', 'scorecard-entretien-modele', 'entretien-embauche-ia',
      'recruter-cadre-pme', '7-erreurs-fatales-recrutement-pme', 'droit-travail-erreurs-recrutement'],
  },
  {
    section: 'offre',
    guides: ['rediger-offre-emploi-2027', 'transparence-salariale-offres-emploi-2027', 'intake-meeting-recruteur-manager',
      'comparatif-sites-emploi-2027', 'multidiffusion-offres', 'recruter-alternants-fin-ete',
      'calendrier-recrutement-alternance', 'recrutement-remote-vs-presentiel-2027', 'rediger-offre-emploi',
      'transparence-salariale-offres-emploi', 'linkedin-indeed-welcome-jungle-comparatif', 'recrutement-remote-vs-presentiel'],
  },
  {
    section: 'demo-video',
    guides: ['plan-recrutement-premier-trimestre', 'budget-recrutement-2027', 'delai-recrutement-france-2027',
      'tableau-bord-recrutement-pme', 'cout-recrutement-rate', 'ats-gratuit-vs-payant', 'plan-recrutement-rentree',
      'benchmark-delai-recrutement-france', 'budget-recrutement-2026'],
  },
]

const english = new Map(Object.entries(pairs).map(([fr, en]) => [en, fr]))

export function articleTopic(slug: string) {
  return topics.find(({ guides }) => guides.includes(english.get(slug) ?? slug))
}

/** The other guides of the topic, starting with the one that follows this article. */
export function nextGuides(slug: string) {
  const guides = articleTopic(slug)?.guides ?? []
  const position = guides.indexOf(english.get(slug) ?? slug)
  return [...guides.slice(position + 1), ...guides.slice(0, Math.max(position, 0))]
}

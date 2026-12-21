import snapshot from './references.json'

export type Source = {
  name: string
  url: string
  license: string
  consulted: string
  updated: string
  scope: string
  usage: string
  confidence: string
}

export const romeSource: Source = {
  name: 'France Travail (Pôle emploi) — ROME 4.0, version 63',
  url: 'https://www.data.gouv.fr/datasets/repertoire-operationnel-des-metiers-et-des-emplois-rome',
  license: 'Licence ouverte ROME',
  consulted: '2026-12-21',
  updated: '2026-12-10',
  scope: 'France',
  usage: 'Codes, intitulés, extraits de définitions, appellations et exemples de savoir-faire.',
  confidence: 'Référentiel officiel. Les rapprochements proposés par Seeklon sont indicatifs.',
}

export const inseeSource: Source = {
  name: 'Insee — Salaires du privé par catégorie socioprofessionnelle détaillée, 2025',
  url: 'https://www.data.gouv.fr/datasets/salaires-dans-le-secteur-prive-par-categorie-socioprofessionnelle-detaillee',
  license: 'Licence Ouverte 2.0',
  consulted: '2026-12-21',
  updated: '2026-11-26',
  scope: 'France, salariés du privé, alternants, stagiaires et contrats aidés inclus, hors agriculture et particuliers employeurs.',
  usage: 'Salaire net mensuel moyen en équivalent temps plein (EQTP), tous âges, sexes, secteurs et tailles d’entreprise du champ confondus.',
  confidence: 'Statistique officielle pour la catégorie. Le rapprochement avec le poste est une proposition éditoriale de Seeklon.',
}

type Entry = {
  rome?: string
  title?: string
  description?: string
  training?: string
  evolution?: string
  wage?: { pcs: string; label: string; netMonthly: string }
}
const entries: Record<string, Entry> = snapshot

type References = {
  rome?: string
  esco?: string
  description?: string
  training?: string
  evolution?: string
  salary?: string
  sources: Source[]
}

export function references(slug: string): References {
  const result: References = { sources: [] }
  if (!Object.prototype.hasOwnProperty.call(entries, slug)) return result

  const { rome, title, description, training, evolution, wage } = entries[slug]
  if (rome) {
    Object.assign(result, { rome, description, training, evolution })
    result.sources.push({
      ...romeSource,
      usage: `Fiche de référence ${rome} « ${title} ». Extrait de définition, synthèse des parcours et exemple de mobilité. Vérifier les conditions d’exercice selon le poste.`,
    })
  }
  if (wage) {
    const amount = Number(wage.netMonthly).toLocaleString('fr-FR', {
      minimumFractionDigits: 2, maximumFractionDigits: 2,
    })
    result.salary = `Insee, France, secteur privé, 2025. Moyenne nette mensuelle en équivalent temps plein de ${amount} € pour la catégorie « ${wage.label} » (PCS-ESE ${wage.pcs}). Cette moyenne de catégorie ne tient compte ni du lieu précis ni du niveau d’expérience demandé. Elle ne constitue pas une fourchette d’embauche.`
    result.sources.push(inseeSource)
  }
  return result
}

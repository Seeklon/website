import type { Section } from '@/components/recruitment/pages'

// Single source for the "Ressources" menu and footer column. The type-only import keeps
// the job catalogue out of the navigation bundle; tests/recruitment checks that every
// recruitment section is listed here, so a new one cannot stay reachable by URL only.
export type ResourceKey = Section | 'mcp'

export const resourceGroups: { key: 'jobs' | 'tools' | 'assistants'; items: ResourceKey[] }[] = [
  { key: 'jobs', items: ['metiers', 'salaires', 'questions-entretien', 'fiches-de-poste'] },
  { key: 'tools', items: ['outils-recrutement', 'modeles-offres-emploi', 'modeles-emails-recrutement'] },
  { key: 'assistants', items: ['mcp'] },
]

export const resourceHref = (key: ResourceKey) => (key === 'mcp' ? '/documentation/mcp' : `/${key}`)

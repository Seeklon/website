import assert from 'node:assert/strict'
import test from 'node:test'
import fs from 'node:fs'
import { roles, emails, offer, guide, search, normalize } from '../../lib/recruitment/catalog'
import { profile } from '../../lib/recruitment/mcp'
import { eligible, guides, paths, sections, unindexed } from '../../components/recruitment/pages'
import { resourceGroups } from '../../lib/resources'
import { control } from './control'


const words = (s: string) => new Set(normalize(s).split(' ').filter(w => w.length > 3))
const jaccard = (a: Set<string>, b: Set<string>) => Array.from(a).filter(x => b.has(x)).length / (new Set(Array.from(a).concat(Array.from(b))).size || 1)

test('Schéma versionné valide pour les 50 fiches', () => {
  assert.equal(roles.length, 50)
  for (const role of roles) profile.parse(role)
  assert.equal(new Set(roles.map(r => r.slug)).size, roles.length)
  for (const r of roles) assert.ok(roles.some(o => o.slug === r.related) && r.related !== r.slug, r.slug + ' related')
})

test('Diversité sectorielle : au moins 20 secteurs, tech minoritaire', () => {
  const sectors = new Set(roles.map(r => r.sector))
  assert.ok(sectors.size >= 20, String(sectors.size))
  const tech = roles.filter(r => /informatique|intelligence|cyber|data/i.test(r.sector)).length
  assert.ok(tech / roles.length < 0.25, String(tech))
})

test('150 modèles distincts, sans quasi-doublon', () => {
  const variants = roles.flatMap(r => r.variants)
  assert.equal(new Set(variants).size, 150)
  const sets = variants.map(words)
  let worst = 0
  for (let i = 0; i < sets.length; i++) for (let j = i + 1; j < sets.length; j++) worst = Math.max(worst, jaccard(sets[i], sets[j]))
  assert.ok(worst < 0.5, 'similarité maximale ' + worst.toFixed(2))
})

test('Offres du lot de contrôle réellement différentes entre métiers', () => {
  const texts = Object.values(control).map(slug => offer(roles.find(r => r.slug === slug)!, { variant: 0 }))
  const sets = texts.map(words)
  for (let i = 0; i < sets.length; i++) for (let j = i + 1; j < sets.length; j++) assert.ok(jaccard(sets[i], sets[j]) < 0.6)
})

test('100 e-mails RH uniques et sans engagement inventé', () => {
  assert.equal(emails.length, 100)
  assert.equal(new Set(emails.map(e => e.slug)).size, 100)
  for (const e of emails) {
    assert.match(e.body, /^Objet — /)
    assert.doesNotMatch(e.body, /\d+ ?€|mutuelle|tickets? restaurant|prime de \d/i)
  }
})

test('Aucune donnée inventée : ni montant, ni JobPosting, ni avantage chiffré', () => {
  for (const r of roles) {
    const editorial = [r.mission, r.secondary, r.conditions, r.optional, ...r.variants, ...r.skills].join(' ')
    assert.doesNotMatch(editorial, /€|euros?\b|k€|SMIC|salaire de/i, r.slug)
    assert.doesNotMatch(editorial, /obligatoire|exigé par la loi/i, r.slug)
    if (r.salary) assert.ok(r.sources.some(s => s.name.startsWith('Insee')), r.slug)
  }
  const files = ['components/recruitment/ResourcePage.tsx', 'app/[locale]/(figma)/documentation/mcp/page.tsx']
  for (const f of files) assert.doesNotMatch(fs.readFileSync(f, 'utf8'), /JobPosting/)
})

test('Absence d’exigences discriminatoires dans les offres', () => {
  const banned = /\b(jeune|dynamique et jeune|moins de \d+ ans|nationalité|sans enfant|bonne présentation|homme|femme)\b/i
  for (const r of roles) for (let v = 0; v < 3; v++) assert.doesNotMatch(offer(r, { variant: v }).replace('(F/H)', ''), banned, r.slug)
})

test('Guides d’entretien : deux formats distincts par métier', () => {
  for (const r of roles) assert.notEqual(guide(r, 0), guide(r, 1))
})

test('Recherche des 15 métiers de contrôle et synonymes', () => {
  for (const [query, slug] of Object.entries(control)) assert.equal(search(query)[0]?.slug, slug, query)
  assert.equal(search('vigile')[0]?.slug, 'agent-securite')
  assert.equal(search('cheffe de rayon')[0]?.slug, 'chef-rayon')
  assert.deepEqual(search('   '), [])
})

test('Indexation limitée aux pages qualifiées', () => {
  const indexed = roles.filter(eligible)
  assert.equal(indexed.length, 15)
  assert.ok(!paths.includes('/mcp'))
  assert.equal(new Set(paths).size, paths.length)
  // Une seule page indexée par métier : la fiche. Les rubriques qui recoupent un article
  // du blog restent hors index.
  assert.equal(paths.filter(p => p.startsWith('/modeles-offres-emploi')).length, 0)
  for (const section of Array.from(unindexed)) assert.ok(!paths.includes('/' + section), section)
  assert.equal(paths.length, Object.keys(sections).length - unindexed.size + indexed.length + 1)
})

test('Chaque rubrique en recoupement renvoie vers un article publié du blog', () => {
  for (const section of Array.from(unindexed)) assert.ok(guides[section]?.length, section)
  for (const [section, items] of Object.entries(guides)) for (const [slug] of items!) {
    const file = 'content/blog/fr/' + slug + '.md'
    assert.ok(fs.existsSync(file), section + ' → ' + slug)
    assert.match(fs.readFileSync(file, 'utf8'), /^draft: false$/m, slug)
  }
})

test('Chaque rubrique figure une fois dans le menu Ressources', () => {
  const listed = resourceGroups.flatMap(group => group.items)
  assert.deepEqual([...listed].sort(), [...Object.keys(sections), 'mcp'].sort())
  for (const locale of ['fr', 'en']) {
    const { items } = JSON.parse(fs.readFileSync('messages/' + locale + '.json', 'utf8')).Home.resources
    for (const key of listed) assert.ok(items[key], locale + ' ' + key)
  }
})

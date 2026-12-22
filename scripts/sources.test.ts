import assert from 'node:assert/strict'
import test from 'node:test'
import { directory, romeSource } from '../lib/recruitment/directory'
import { inseeSource, references } from '../lib/recruitment/sources'
import snapshot from '../lib/recruitment/references.json'

test('ROME 4.0 v63 — codes uniques et extraits bornés', () => {
  assert.equal(directory.length, 1923)
  assert.equal(new Set(directory.map(row => row.rome)).size, directory.length)
  for (const { rome, title, description, aliases, skills } of directory) {
    assert.match(rome, /^[A-N]\d{4}$/)
    assert.ok(title && description && aliases.length <= 5 && skills.length === 6)
    assert.equal(new Set(skills).size, skills.length)
    assert.doesNotMatch([title, description, ...aliases, ...skills].join(' '), /�|<|https?:\/\//i)
  }
})

test('Attribution et cohérence des rapprochements éditoriaux', () => {
  const index = new Map(directory.map(row => [row.rome, row]))
  for (const slug of Object.keys(snapshot)) {
    const ref = references(slug)
    if (ref.rome) {
      assert.equal(index.get(ref.rome)?.description, ref.description)
      assert.ok(ref.training && ref.evolution)
      assert.equal(ref.sources[0].name, romeSource.name)
    }
    assert.equal(!!ref.salary, ref.sources.includes(inseeSource))
    assert.ok(ref.sources.length)
    for (const source of ref.sources) {
      assert.ok(source.updated <= source.consulted)
      assert.match(source.url, /^https:\/\/www\.data\.gouv\.fr\/datasets\//)
      for (const field of Object.values(source)) assert.ok(field.trim())
    }
  }
})

test('Repères de groupe Insee — concordance avec les observations 2025', () => {
  assert.match(references('developpeur-python').salary!, /4\s144,52 €.*388A/)
  assert.match(references('infirmier').salary!, /2\s746,95 €.*431F/)
  assert.match(references('agent-securite').salary!, /2\s005,28 €.*534A/)
  assert.match(references('serveur').salary!, /1\s972,76 €.*561B/)
  assert.match(references('technicien-maintenance').salary!, /2\s963,41 €.*477B/)
})

test('Absences explicites de salaire, de code spécialisé et de source', () => {
  assert.equal(references('ouvrier-maraicher').salary, undefined)
  assert.equal(references('vendeur').rome, undefined)
  for (const key of ['inconnu', '__proto__', 'constructor']) assert.deepEqual(references(key), { sources: [] })
})

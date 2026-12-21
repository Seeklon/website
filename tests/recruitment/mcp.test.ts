import assert from 'node:assert/strict'
import test from 'node:test'
import { Client, StreamableHTTPClientTransport } from '@modelcontextprotocol/client'
import { handler } from '../../lib/recruitment/mcp'
import { control } from './control'

const fetchLocal = (url: string | URL | Request, init?: RequestInit) => handler.fetch(new Request(url, init))

async function connect() {
  const client = new Client({ name: 'seeklon-test', version: '1.0.0' })
  await client.connect(new StreamableHTTPClientTransport(new URL('http://localhost/mcp'), { fetch: fetchLocal as typeof fetch }))
  return client
}

const call = async (client: Client, name: string, args: Record<string, unknown>) => {
  const started = performance.now()
  const result = await client.callTool({ name, arguments: args })
  return { result, ms: performance.now() - started, bytes: JSON.stringify(result).length }
}

test('MCP : 12 outils en lecture seule avec schémas stricts', async () => {
  const client = await connect()
  const { tools } = await client.listTools()
  assert.equal(tools.length, 12)
  for (const tool of tools) {
    assert.equal(tool.annotations?.readOnlyHint, true)
    assert.equal(tool.annotations?.destructiveHint, false)
    assert.ok(tool.outputSchema, tool.name)
    assert.equal((tool.inputSchema as { additionalProperties?: boolean }).additionalProperties, false)
    assert.match(tool.description || '', /Exemple/)
  }
  await client.close()
})

test('MCP : scénario recruteur complet et sources présentes', async () => {
  const client = await connect()
  const found = await call(client, 'search_job_roles', { query: 'développeur Python finance' })
  const matches = (found.result.structuredContent as { matches: { role: string; templates: boolean }[] }).matches
  assert.equal(matches[0].role, 'developpeur-python')
  const ad = await call(client, 'generate_job_description', { role: 'developpeur-python', level: 'Senior', contract: 'CDI', location: 'Paris', sector: 'Finance', size: 'PME' })
  const draft = (ad.result.structuredContent as { draft: string; example: boolean; sources: unknown[] })
  assert.equal(draft.example, true)
  assert.match(draft.draft, /Paris/)
  assert.match(draft.draft, /Finance/)
  assert.ok(draft.sources.length >= 2)
  for (const [name, args] of [
    ['get_job_role', { role: 'comptable' }], ['get_job_role', { role: 'K2503' }], ['get_job_description_template', { role: 'serveur', scenario: 2 }],
    ['get_job_skills', { role: 'ingenieur-ia', level: 'Senior' }], ['get_salary_benchmark', { role: 'infirmier' }],
    ['generate_interview_guide', { role: 'chef-chantier', format: 'cas' }], ['generate_recruitment_email', { role: 'agent-entretien', situation: 'invitation' }],
    ['generate_screening_criteria', { role: 'agent-securite' }], ['get_recruitment_resources', { query: 'entretien' }],
    ['compare_job_roles', { roles: ['commercial-b2b', 'directeur-commercial'] }], ['get_job_requirements', { role: 'technicien-maintenance' }],
  ] as const) {
    const { result, bytes } = await call(client, name, args)
    assert.ok(!result.isError, name + ' ' + JSON.stringify(result.content))
    assert.ok(bytes < 24000, name + ' trop volumineux : ' + bytes)
  }
  await client.close()
})

test('MCP : erreurs propres et données manquantes explicites', async () => {
  const client = await connect()
  const unknown = await call(client, 'get_job_role', { role: 'astronaute lunaire' })
  assert.equal(unknown.result.isError, true)
  assert.match(JSON.stringify(unknown.result.content), /search_job_roles/)
  const noSalary = await call(client, 'get_salary_benchmark', { role: 'ouvrier-maraicher' })
  assert.deepEqual((noSalary.result.structuredContent as { available: boolean }).available, false)
  const incoherent = await call(client, 'generate_job_description', { role: 'directeur-commercial', contract: 'Stage' })
  assert.equal(incoherent.result.isError, true)
  const extra = await client.callTool({ name: 'get_job_role', arguments: { role: 'comptable', cv: 'x' } }).catch(e => ({ isError: true, e }))
  assert.equal((extra as { isError?: boolean }).isError, true)
  await client.close()
})

test('MCP : latence locale et taille sur le lot de contrôle', async () => {
  const client = await connect()
  const times: number[] = []
  const sizes: number[] = []
  for (const slug of Object.values(control)) {
    const { ms, bytes } = await call(client, 'generate_job_description', { role: slug })
    times.push(ms); sizes.push(bytes)
  }
  times.sort((a, b) => a - b)
  const p95 = times[Math.floor(times.length * 0.95) - 1]
  console.log(JSON.stringify({ calls: times.length, medianMs: +times[7].toFixed(1), p95Ms: +p95.toFixed(1), maxBytes: Math.max(...sizes) }))
  assert.ok(p95 < 200)
  await client.close()
})

/**
 * Exécute localement les appels attendus du jeu de 100 requêtes.
 * Mesure la validité des arguments, la latence et la taille des réponses.
 * Ne mesure PAS le déclenchement par ChatGPT ou Claude : cela exige un test réel dans ces clients.
 */
import fs from 'node:fs'
import { Client, StreamableHTTPClientTransport } from '@modelcontextprotocol/client'
import { getEncoding } from 'js-tiktoken'
import { handler } from '../lib/recruitment/mcp'

type Prompt = { id: number; kind: string; prompt: string; expected_tool: string | null; expected_args: Record<string, unknown> }
const prompts: Prompt[] = fs.readFileSync('docs/recruitment/benchmark/prompts.jsonl', 'utf8').trim().split('\n').map(l => JSON.parse(l))
const enc = getEncoding('o200k_base')

async function main() {
  const client = new Client({ name: 'seeklon-benchmark', version: '1.0.0' })
  const fetchLocal = (url: string | URL | Request, init?: RequestInit) => handler.fetch(new Request(url, init))
  await client.connect(new StreamableHTTPClientTransport(new URL('http://localhost/mcp'), { fetch: fetchLocal as typeof fetch }))
  const { tools } = await client.listTools()
  const listTokens = enc.encode(JSON.stringify(tools)).length
  const rows = []
  for (const p of prompts.filter(p => p.expected_tool)) {
    const started = performance.now()
    const result = await client.callTool({ name: p.expected_tool!, arguments: p.expected_args })
    const ms = performance.now() - started
    rows.push({ id: p.id, kind: p.kind, tool: p.expected_tool, ok: !result.isError, ms: +ms.toFixed(1), tokens: enc.encode(JSON.stringify(result.structuredContent ?? result.content)).length, error: result.isError ? JSON.stringify(result.content).slice(0, 160) : undefined })
  }
  await client.close()
  const pct = (a: number[], q: number) => [...a].sort((x, y) => x - y)[Math.min(a.length - 1, Math.floor(a.length * q))]
  const ms = rows.map(r => r.ms), tokens = rows.map(r => r.tokens)
  const summary = {
    executed: new Date().toISOString(), calls: rows.length, success: rows.filter(r => r.ok).length,
    latencyMs: { p50: pct(ms, 0.5), p95: pct(ms, 0.95), max: Math.max(...ms) },
    responseTokens: { p50: pct(tokens, 0.5), p95: pct(tokens, 0.95), max: Math.max(...tokens) },
    toolListTokens: listTokens,
    notMeasured: 'Taux de déclenchement, faux positifs et choix d’outil par ChatGPT/Claude : aucun test réel exécuté dans ces clients.',
  }
  fs.writeFileSync('docs/recruitment/benchmark/local-results.json', JSON.stringify({ summary, rows }, null, 2))
  console.log(JSON.stringify(summary, null, 2))
  for (const r of rows.filter(r => !r.ok)) console.log('ÉCHEC', r)
}
main()

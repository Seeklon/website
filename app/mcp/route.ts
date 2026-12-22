import { handler } from '@/lib/recruitment/mcp'
import { classify, clientFamily, limited, record } from '@/lib/recruitment/telemetry'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept, Mcp-Protocol-Version, Mcp-Method, Mcp-Name, Mcp-Session-Id',
  'Access-Control-Expose-Headers': 'Mcp-Protocol-Version, Mcp-Session-Id',
}

function withCors(response: Response) {
  const headers = new Headers(response.headers)
  for (const [key, value] of Object.entries(cors)) headers.set(key, value)
  headers.set('Cache-Control', 'no-store')
  return new Response(response.body, { status: response.status, headers })
}

export async function OPTIONS() {
  return new Response(null, { status: 204, headers: cors })
}

export async function GET() {
  return withCors(new Response('Utilisez POST pour le protocole MCP. Documentation : /documentation/mcp', { status: 405, headers: { Allow: 'POST, OPTIONS' } }))
}

export async function DELETE() {
  return withCors(new Response(null, { status: 405, headers: { Allow: 'POST, OPTIONS' } }))
}

export async function POST(request: Request) {
  const started = performance.now()
  if (limited(request)) {
    record({ channel: classify(request, 'mcp'), event: 'rate_limited' })
    return withCors(Response.json({ jsonrpc: '2.0', id: null, error: { code: -32000, message: 'Trop de requêtes. Réessayez dans une minute.' } }, { status: 429, headers: { 'Retry-After': '60' } }))
  }
  let parsedBody: unknown
  try {
    const text = await request.text()
    if (text.length > 16384) return withCors(new Response('Corps trop volumineux', { status: 413 }))
    parsedBody = JSON.parse(text)
  } catch {
    return withCors(Response.json({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'JSON invalide' } }, { status: 400 }))
  }
  const message = parsedBody as { method?: string; params?: { name?: string; arguments?: { role?: unknown } } }
  const response = await handler.fetch(request, { parsedBody })
  const role = typeof message?.params?.arguments?.role === 'string' ? message.params.arguments.role.slice(0, 60) : undefined
  record({
    channel: classify(request, 'mcp'), event: 'mcp_request', client: clientFamily(request),
    method: typeof message?.method === 'string' ? message.method.slice(0, 40) : 'batch',
    tool: message?.method === 'tools/call' ? String(message.params?.name).slice(0, 60) : undefined,
    role: role && /^[a-z0-9-]+$/.test(role) ? role : undefined,
    status: response.status, ms: Math.round(performance.now() - started),
  })
  return withCors(response)
}

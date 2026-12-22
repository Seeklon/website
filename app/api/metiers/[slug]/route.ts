import { guide, offer, requirements, roles } from '@/lib/recruitment/catalog'
import { classify, limited, record } from '@/lib/recruitment/telemetry'

export const dynamic = 'force-dynamic'

export async function GET(request: Request, { params }: { params: { slug: string } }) {
  if (limited(request)) return Response.json({ error: 'rate_limited' }, { status: 429, headers: { 'Retry-After': '60' } })
  const role = roles.find(r => r.slug === params.slug)
  if (!role) return Response.json({ error: 'not_found', hint: 'GET /api/metiers?q=… pour trouver un identifiant' }, { status: 404 })
  record({ channel: classify(request, 'api'), event: 'api_role', role: role.slug })
  return Response.json({
    role,
    requirements: requirements(role),
    templates: role.variants.map((_, i) => ({ scenario: i + 1, example: true, draft: offer(role, { variant: i }) })),
    interview: { experience: guide(role), case: guide(role, 1) },
    notice: 'Modèles fictifs à adapter. Ils ne correspondent à aucun poste ouvert.',
  }, { headers: { 'Cache-Control': 'public, max-age=3600', 'Access-Control-Allow-Origin': '*' } })
}

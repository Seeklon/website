import { roles, search } from '@/lib/recruitment/catalog'
import { classify, limited, record } from '@/lib/recruitment/telemetry'
import { SITE_URL } from '@/lib/site'

export async function GET(request: Request) {
  if (limited(request)) return Response.json({ error: 'rate_limited' }, { status: 429, headers: { 'Retry-After': '60' } })
  const q = (new URL(request.url).searchParams.get('q') || '').trim().slice(0, 120)
  const items = (q ? search(q) : roles).map(r => ({ role: r.slug, title: r.title, sector: r.sector, rome: r.rome ?? null, url: SITE_URL + '/metiers/' + r.slug }))
  record({ channel: classify(request, 'api'), event: 'api_search', results: items.length })
  return Response.json({ edition: '2026-12-21', items }, { headers: { 'Cache-Control': 'public, max-age=3600', 'Access-Control-Allow-Origin': '*' } })
}

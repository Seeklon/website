import { roles } from '@/lib/recruitment/catalog'
import { classify, limited, record } from '@/lib/recruitment/telemetry'

const events = new Set(['open', 'generate', 'resume', 'copy'])
const slugs = new Set(roles.map(r => r.slug))

// Événements du générateur, envoyés seulement après accord de mesure d’audience.
// Seuls le type d’événement et le métier choisi sont conservés.
export async function POST(request: Request) {
  if (limited(request, 120)) return new Response(null, { status: 429 })
  let body: { event?: unknown; role?: unknown }
  try {
    const text = await request.text()
    if (text.length > 512) return new Response(null, { status: 413 })
    body = JSON.parse(text)
  } catch {
    return new Response(null, { status: 400 })
  }
  if (typeof body.event !== 'string' || !events.has(body.event) || typeof body.role !== 'string' || !slugs.has(body.role)) {
    return new Response(null, { status: 400 })
  }
  record({ channel: classify(request, 'web'), event: 'generator_' + body.event, role: body.role })
  return new Response(null, { status: 204 })
}

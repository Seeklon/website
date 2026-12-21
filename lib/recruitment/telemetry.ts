// Mesure agrégée sans contenu : aucun prompt, aucun texte libre, aucune adresse IP stockée.
// Les lignes JSON sont lisibles dans les journaux d’hébergement (Vercel, Docker ou autre).
export type Channel = 'mcp' | 'api' | 'web' | 'crawler' | 'internal'

const crawler = /bot|crawl|spider|slurp|bingpreview|facebookexternalhit|gptbot|claudebot|perplexitybot|ccbot|applebot/i

export function classify(request: Request, fallback: Channel): Channel {
  const agent = request.headers.get('user-agent') || ''
  const host = new URL(request.url).hostname
  if (request.headers.get('x-seeklon-test') === '1' || process.env.NODE_ENV !== 'production' || ['localhost', '127.0.0.1', '::1'].includes(host)) return 'internal'
  if (fallback === 'web' && crawler.test(agent)) return 'crawler'
  return fallback
}

/** Famille de client technique, déduite de l’agent utilisateur sans identifiant personnel. */
export function clientFamily(request: Request) {
  const agent = (request.headers.get('user-agent') || '').toLowerCase()
  for (const name of ['openai', 'chatgpt', 'claude', 'anthropic', 'cursor', 'vscode', 'mcp-inspector', 'python', 'node']) {
    if (agent.includes(name)) return name
  }
  return agent ? 'other' : 'unknown'
}

export function record(event: Record<string, string | number | boolean | undefined>) {
  console.info(JSON.stringify({ type: 'seeklon.recruitment', at: new Date().toISOString(), ...event }))
}

// Limite par instance. Sur un hébergement à plusieurs instances, elle reste une protection
// de premier niveau et doit être doublée par la limite du pare-feu de la plateforme.
const windows = new Map<string, { start: number; count: number }>()
export function limited(request: Request, max = 60, windowMs = 60_000) {
  const key = new URL(request.url).pathname.split('/')[1] + ':' + ((request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'local')
  const now = Date.now()
  const slot = windows.get(key)
  if (!slot || now - slot.start > windowMs) {
    if (windows.size > 5000) windows.clear()
    windows.set(key, { start: now, count: 1 })
    return false
  }
  slot.count++
  return slot.count > max
}

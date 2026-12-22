// GA4 for the website's own property ("Seeklon - Site vitrine"), separate from the app's.
// Without NEXT_PUBLIC_GA_MEASUREMENT_ID, only the Vercel production deployment measures:
// preview deployments and local builds (`next dev`, `next build && next start`) send nothing,
// so tests never reach the real property. VERCEL_ENV is inlined by next.config.js.
export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID
  || (process.env.VERCEL_ENV === 'production' ? 'G-269CM30LS9' : '')

export const CONSENT_STORAGE_KEY = 'seeklon_analytics_consent'
export const CONSENT_VERSION = '2026-08-11'
export const CONSENT_ACCEPTED = 'accepted'
export const CONSENT_DECLINED = 'declined'

export type ConsentStatus = typeof CONSENT_ACCEPTED | typeof CONSENT_DECLINED

export type StoredConsent = {
  status: ConsentStatus
  version: string
  source: 'cookie-banner'
  updatedAt: string
}

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    [key: `ga-disable-${string}`]: boolean
  }
}

// The choice made during this page's life. It also covers browsers where storage is
// blocked: the choice then holds until the page is left, and the banner returns next visit.
let sessionConsent: StoredConsent | null | undefined

function parseStoredConsent(value: string | null): StoredConsent | null {
  if (!value) return null
  try {
    const parsed = JSON.parse(value) as Partial<StoredConsent>
    if (
      (parsed.status === CONSENT_ACCEPTED || parsed.status === CONSENT_DECLINED)
      && parsed.version === CONSENT_VERSION
      && parsed.source === 'cookie-banner'
    ) {
      return parsed as StoredConsent
    }
  } catch {
    return null
  }
  return null
}

export function readConsent(): StoredConsent | null {
  if (sessionConsent !== undefined) return sessionConsent
  try {
    // Throws a SecurityError when the browser blocks site data.
    return parseStoredConsent(window.localStorage.getItem(CONSENT_STORAGE_KEY))
  } catch {
    return null
  }
}

export function writeConsent(status: ConsentStatus): StoredConsent {
  const consent: StoredConsent = {
    status,
    version: CONSENT_VERSION,
    source: 'cookie-banner',
    updatedAt: new Date().toISOString(),
  }
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(consent))
    sessionConsent = undefined
  } catch {
    sessionConsent = consent
    // Storage blocked: the choice only lasts for this page (see sessionConsent).
  }
  return consent
}

/**
 * True when an event may be sent: an ID is set, the visitor accepted, and Google's script
 * has started. `window.gtag` alone is not enough: it stays defined after a withdrawal.
 */
export function canTrack(): boolean {
  return Boolean(GA_MEASUREMENT_ID) && readConsent()?.status === CONSENT_ACCEPTED
    && typeof window.gtag === 'function' && !window[`ga-disable-${GA_MEASUREMENT_ID}`]
}

function deleteCookie(name: string, domain?: string) {
  document.cookie = `${name}=; Max-Age=0; path=/; SameSite=Lax${domain ? `; domain=${domain}` : ''}`
}

/**
 * Removes the website's GA cookies. `_ga_<id>` belongs to the site's property only. `_ga`
 * (the client id, on .seeklon.com) is shared with app.seeklon.com: it is only removed when
 * no other GA property still keeps a `_ga_*` session cookie, so declining here does not wipe
 * the analytics a visitor accepted in the app.
 */
export function deleteWebsiteAnalyticsCookies() {
  const hostname = window.location.hostname
  const domainParts = hostname.split('.')
  const candidateDomains = new Set<string | undefined>([undefined, hostname])
  if (domainParts.length >= 2) candidateDomains.add(`.${domainParts.slice(-2).join('.')}`)
  if (hostname.startsWith('www.')) candidateDomains.add(`.${hostname.replace(/^www\./, '')}`)

  const cookieNames = () => document.cookie.split(';').map((cookie) => cookie.trim().split('=')[0])
  const siteSessionCookie = `_ga_${GA_MEASUREMENT_ID.replace(/^G-/, '')}`

  candidateDomains.forEach((domain) => deleteCookie(siteSessionCookie, domain))
  const otherPropertyCookies = cookieNames().filter((name) => name.startsWith('_ga_'))
  if (otherPropertyCookies.length === 0) {
    candidateDomains.forEach((domain) => deleteCookie('_ga', domain))
  }
}

/** Sends one GA4 event, only once measurement is accepted. Never pass text typed by a visitor. */
export function trackEvent(name: string, params: Record<string, string | number> = {}) {
  if (canTrack()) window.gtag?.('event', name, params)
}

const CAMPAIGN_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'utm_id'] as const
export type Campaign = Partial<Record<(typeof CAMPAIGN_KEYS)[number], string>>

// Advertising click identifiers only tell which network sent the visit. Their value
// identifies one click, so it is never kept nor forwarded.
const PAID_CLICKS = [['gclid', 'google'], ['gbraid', 'google'], ['wbraid', 'google'], ['msclkid', 'bing']]
// Letters, digits and the usual separators: no address (@), no markup, no long text.
const CAMPAIGN_VALUE = new RegExp('^[\\p{L}\\p{N}][\\p{L}\\p{N} _.:|+()-]{0,79}$', 'u')

let campaign: Campaign | null | undefined
let campaignReported = false

/**
 * The labelled campaign that brought this visit, read once from the arrival URL and kept in
 * memory only: nothing is written to the browser before consent.
 */
export function arrivalCampaign(): Campaign | null {
  if (campaign !== undefined) return campaign
  const params = new URLSearchParams(window.location.search)
  const labels: Campaign = {}
  for (const key of CAMPAIGN_KEYS) {
    const value = params.get(key)?.trim()
    if (value && CAMPAIGN_VALUE.test(value)) labels[key] = value
  }
  if (!labels.utm_source) {
    const click = PAID_CLICKS.find(([id]) => params.has(id))
    if (click) Object.assign(labels, { utm_source: click[1], utm_medium: 'cpc' })
  }
  campaign = labels.utm_source ? labels : null
  return campaign
}

/** GA4 `content_group`: which part of the site a page belongs to, whatever its language. */
export function contentGroup(path: string): string {
  const [section, slug] = path.replace(/^\/en(?=\/|$)/, '').split('/').slice(1)
  if (!section) return 'home'
  if (section === 'blog') return slug ? 'article' : 'blog_index'
  if (section === 'mcp' || section === 'documentation') return 'mcp_docs'
  if (section === 'outils-recrutement') return 'offer_generator'
  if (section === 'metiers') return 'job_profiles'
  if (/^(modeles-offres-emploi|fiches-de-poste|questions-entretien|salaires|modeles-emails-recrutement)$/.test(section)) return 'hiring_resources'
  if (/^(product|pricing|contact)$/.test(section)) return section
  if (/^(about|legal|privacy|rgpd|carte)$/.test(section)) return 'company'
  return section === '404' ? 'not_found' : 'other'
}

// Limit measurement to published canonical pages. Never send queries, fragments,
// unconstrained paths from a 404, or the search terms in an external referrer.
export function analyticsPath(): string {
  const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  const path = window.location.pathname
  const target = canonical && new URL(canonical.href).pathname
  // Opened in a browser, the MCP server address shows its documentation.
  if (path === '/mcp' && target) return target
  return target === path ? path : '/404'
}

export function referralOrigin(): string {
  if (!document.referrer) return ''
  return new URL(document.referrer).origin + '/'
}

export function reportPageView(path: string, previous: string | null, useDocumentReferrer: boolean) {
  if (!canTrack() || path === previous) return
  const site_locale = /^\/en(?:\/|$)/.test(path) ? 'en' : 'fr'
  const content_group = contentGroup(path)
  const origin = window.location.origin
  const referrer = useDocumentReferrer ? referralOrigin() : ''
  const context = {
    page_location: origin + path,
    page_referrer: previous ? origin + previous : referrer,
    site_locale,
    content_group,
  }
  window.gtag?.('set', context)

  // GA4 reads the campaign from the address of the first page it sees, and only there.
  const labels = campaignReported ? null : arrivalCampaign()
  campaignReported = true
  const page_location = labels ? `${context.page_location}?${new URLSearchParams(labels)}` : context.page_location
  window.gtag?.('event', 'page_view', { ...context, page_location, page_path: path, page_title: document.title })

  // Next navigation keeps the layout. Plain HTML links start a new document.
  const source = previous ?? (referrer === origin + '/' ? new URL(document.referrer).pathname : '')
  const from_group = source && contentGroup(source)
  if (from_group && from_group !== content_group) {
    window.gtag?.('event', 'section_change', { site_locale, from_group, to_group: content_group })
  }
  if (/^\/(?:en\/)?blog(?:\/|$)/.test(source) && /^\/(?:en(?:\/|$))?(?:product|pricing|contact)?$/.test(path)) {
    window.gtag?.('event', 'blog_to_commercial', {
      site_locale,
      source_type: source.endsWith('/blog') ? 'blog_index' : 'article',
      destination_page: path,
    })
  }
}

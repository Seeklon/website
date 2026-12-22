import type { Campaign } from './analytics'

export const APP_LOGIN_URL = 'https://app.seeklon.com/login'

// The site and the application report to two separate GA4 properties, so these labels are
// what links a button here to a registration there. They never go on links between pages of
// this site, where they would overwrite the visit's real source.
// Fixed placement names identify the entry point without forwarding visitor data. A visitor
// who arrived from a labelled campaign keeps it, and `utm_content` still names the button.
export function getSignupHref(placement: string, locale: string, campaign?: Campaign | null): string {
  const url = new URL('https://app.seeklon.com/register')
  const labels: Campaign = campaign?.utm_source
    ? campaign
    : { utm_source: 'seeklon_website', utm_medium: 'website', utm_campaign: 'beta' }
  for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_id'] as const) {
    const value = labels[key]
    if (value) url.searchParams.set(key, value)
  }
  url.searchParams.set('utm_content', `${placement}_${locale}`)
  return url.toString()
}

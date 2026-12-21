import createMiddleware from 'next-intl/middleware'
import { NextResponse, type NextRequest } from 'next/server'
import { routing } from './i18n/routing'
import { publicBusinessCards } from './lib/business-card'

const intlMiddleware = createMiddleware(routing)
// Blog URLs identify the language and article metadata lists published alternates.
const blogMiddleware = createMiddleware({ ...routing, localeDetection: false, alternateLinks: false })

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  if (pathname === '/mcp') {
    if (request.method === 'GET' && !request.headers.get('accept')?.includes('text/event-stream')) {
      return NextResponse.rewrite(new URL('/fr/documentation/mcp',request.url))
    }
    return NextResponse.next()
  }
  if (/^\/(?:(?:en|fr)\/)?(?:metiers|modeles-offres-emploi|questions-entretien|salaires|fiches-de-poste|modeles-emails-recrutement|outils-recrutement|documentation)(?:\/|$)/.test(pathname)) {
    return blogMiddleware(request)
  }
  if (publicBusinessCards.some(({ path }) => pathname === path)) {
    return NextResponse.next()
  }

  if (/^\/(?:(?:en|fr)\/)?blog(?:\/|$)/.test(pathname)) {
    return blogMiddleware(request)
  }
  return intlMiddleware(request)
}

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
}

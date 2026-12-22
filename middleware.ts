import createMiddleware from 'next-intl/middleware'
import { NextResponse, type NextRequest } from 'next/server'
import { routing } from './i18n/routing'
import { publicBusinessCards } from './lib/business-card'

const intlMiddleware = createMiddleware(routing)

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  if (pathname === '/mcp') {
    if (request.method === 'GET' && !request.headers.get('accept')?.includes('text/event-stream')) {
      return NextResponse.rewrite(new URL('/fr/documentation/mcp', request.url))
    }
    return NextResponse.next()
  }
  if (publicBusinessCards.some(({ path }) => pathname === path)) {
    return NextResponse.next()
  }

  return intlMiddleware(request)
}

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
}

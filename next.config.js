const createNextIntlPlugin = require('next-intl/plugin')

const withNextIntl = createNextIntlPlugin()

/** @type {import('next').NextConfig} */
const nextConfig = {
    trailingSlash: false,
    experimental: {
        webpackBuildWorker: true,
    },
    async redirects() {
        return [
            // Après rattachement de seeklon.com au déploiement, conserver le 307 vers www
            // sauf pour la preuve de domaine que le registre exige sans redirection.
            {
                source: '/:path((?!\\.well-known/mcp-registry-auth$).*)',
                has: [{ type: 'host', value: 'seeklon\\.com' }],
                destination: 'https://www.seeklon.com/:path',
                permanent: false,
            },
            {
                source: '/en/demo',
                destination: '/en/contact',
                permanent: true,
            },
            {
                source: '/demo',
                destination: '/contact',
                permanent: true,
            },
        ]
    },
    // Fichiers destinés aux machines (API REST, OpenAPI, découverte MCP, llms.txt) :
    // lisibles par les assistants et les robots, mais hors des résultats de recherche.
    async headers() {
        const noindex = [{ key: 'X-Robots-Tag', value: 'noindex' }]
        const routes = ['/api/:path*', '/openapi.json', '/llms.txt', '/.well-known/mcp/:path*']
        return [
            ...routes.map((source) => ({ source, headers: noindex })),
            {
                source: '/.well-known/mcp-registry-auth',
                headers: [...noindex, { key: 'Content-Type', value: 'text/plain; charset=utf-8' }],
            },
        ]
    },
}

const config = withNextIntl(nextConfig)
config.env = {
    ...config.env,
    _next_intl_trailing_slash: 'false',
    // Inlined for lib/analytics.ts: only the Vercel production deployment falls back to the
    // real GA4 ID, so preview deployments never report into the production property.
    VERCEL_ENV: process.env.VERCEL_ENV || '',
}
module.exports = config

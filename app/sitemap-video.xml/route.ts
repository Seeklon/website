import { getTranslations } from 'next-intl/server'
import { routing } from '@/i18n/routing'
import { localeUrl } from '@/lib/metadata'
import { productDemo } from '@/lib/product-demo'
import { SITE_URL } from '@/lib/site'

function escapeXml(text: string) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

export async function GET() {
  const entries = await Promise.all(routing.locales.map(async (locale) => {
    const t = await getTranslations({ locale, namespace: 'ProductDemo' })
    return `  <url>
    <loc>${escapeXml(localeUrl(locale, productDemo.path))}</loc>
    <video:video>
      <video:thumbnail_loc>${escapeXml(`${SITE_URL}${productDemo.thumbnailPath}`)}</video:thumbnail_loc>
      <video:title>${escapeXml(t('title'))}</video:title>
      <video:description>${escapeXml(t('description'))}</video:description>
      <video:player_loc>${escapeXml(productDemo.embedUrl)}</video:player_loc>
      <video:duration>${productDemo.durationSeconds}</video:duration>
      <video:publication_date>${productDemo.publicationDate}</video:publication_date>
    </video:video>
  </url>`
  }))

  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${entries.join('\n')}
</urlset>
`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } })
}

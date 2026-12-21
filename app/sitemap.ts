import { MetadataRoute } from 'next'
import { getAllPosts } from '@/lib/blog'
import { routing } from '@/i18n/routing'
import { SITE_URL } from '@/lib/site'
import { productDemo } from '@/lib/product-demo'

import { paths, updated } from '@/components/recruitment/pages'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL
  const routes = [
    '',
    '/about',
    '/blog',
    '/contact',
    '/pricing',
    productDemo.path,
    '/legal',
    '/privacy',
    '/rgpd',
  ]

  const entries: MetadataRoute.Sitemap = []

  for (const locale of routing.locales) {
    const prefix = locale === routing.defaultLocale ? '' : `/${locale}`
    for (const route of routes) {
      entries.push({
        url: `${baseUrl}${prefix}${route}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: route === '' ? 1 : 0.8,
      })
    }
    const posts = getAllPosts(locale)
    for (const post of posts) {
      entries.push({
        url: `${baseUrl}${prefix}/blog/${post.slug}`,
        lastModified: new Date(post.updatedDate ?? post.publishDate ?? post.date),
        changeFrequency: 'monthly' as const,
        priority: 0.7,
      })
    }
  }

  for (const path of paths) {
    entries.push({ url: baseUrl + path, lastModified: new Date(updated), changeFrequency: 'monthly', priority: 0.7 })
  }
  return entries
}

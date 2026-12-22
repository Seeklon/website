import * as React from 'react'
import { nextGuides } from './article-topics'
import pairs from './article-pairs.json'
import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { routing } from '@/i18n/routing'

// `cache` only exists in the React bundled by Next. The MCP tests and benchmark load this
// file with plain Node, where reading the posts again is fine.
const cache: typeof React.cache = React.cache ?? ((fn) => fn)

function getPostsDirectory(locale: string): string {
  return path.join(process.cwd(), 'content/blog', locale)
}

export interface Post {
  slug: string
  title: string
  date: string
  excerpt: string
  coverImage: string
  category: string
  content: string
  draft?: boolean
  publishDate?: string
  updatedDate?: string
  edition?: string
  previousEditionSlug?: string
}

type PostFrontMatter = Omit<Post, 'slug' | 'content'>

/**
 * Date utilisée pour la visibilité et l'affichage (publishDate si présent, sinon date).
 */
function getDisplayDate(post: Post): string {
  return post.publishDate ?? post.date
}

/**
 * Détermine si un article doit être publié :
 * - En production : pas de brouillon, date de publication passée ou aujourd'hui.
 * - En développement : tous les articles sont visibles (brouillons et dates futures inclus).
 */
function shouldPublish(post: Post): boolean {
  const isDev = process.env.NODE_ENV === 'development'

  if (isDev) return true
  if (post.draft) return false

  const displayDate = getDisplayDate(post)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const articleDate = new Date(displayDate)
  articleDate.setHours(0, 0, 0, 0)

  return articleDate <= today
}

export const getAllPosts = cache((locale: string = routing.defaultLocale): Post[] => {
  if (!routing.locales.some((l) => l === locale)) return []
  const postsDirectory = getPostsDirectory(locale)
  if (!fs.existsSync(postsDirectory)) {
    return []
  }

  const fileNames = fs.readdirSync(postsDirectory)
  const allPostsData = fileNames
    .filter((fileName) => fileName.endsWith('.md'))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, '')
      const fullPath = path.join(postsDirectory, fileName)
      const fileContents = fs.readFileSync(fullPath, 'utf8')
      const { data, content } = matter(fileContents)

      return {
        slug,
        content,
        ...(data as PostFrontMatter),
      }
    })

  const published = allPostsData.filter(shouldPublish)
  return published.sort((a, b) => {
    const dateA = getDisplayDate(a)
    const dateB = getDisplayDate(b)
    return dateB.localeCompare(dateA)
  })
})

export function getPostBySlug(slug: string, locale: string = routing.defaultLocale): Post | null {
  return getAllPosts(locale).find((post) => post.slug === slug) ?? null
}

// One published pair per edition, shared by the language picker and metadata.
// A missing translation never borrows the blog index as its hreflang.
export const articleTranslations = cache(() => {
  const en = new Set(getAllPosts('en').map((post) => post.slug))
  const frToEn: Record<string, string> = {}
  const enToFr: Record<string, string> = {}
  const exceptions: Record<string, string> = pairs
  for (const { slug } of getAllPosts('fr')) {
    const target = exceptions[slug] ?? slug
    if (!en.has(target)) continue
    frToEn[slug] = target
    enToFr[target] = slug
  }
  return { fr: frToEn, en: enToFr }
})

export function articleLanguagePaths(slug: string, locale: string) {
  const paths = { [locale]: `/blog/${slug}` }
  const translations = articleTranslations()
  const other = locale === 'fr' ? translations.fr[slug] : translations.en[slug]
  if (other) paths[locale === 'fr' ? 'en' : 'fr'] = `/blog/${other}`
  return paths
}

/** Reading time in minutes, from the markdown itself: 200 words per minute, rounded up. */
export function readingMinutes(content: string): number {
  const words = content.trim().split(/\s+/).length
  return Math.max(1, Math.round(words / 200))
}

function editionYear(post: Post): string {
  return post.edition ?? getDisplayDate(post).slice(0, 4)
}

export function getPostEdition(post: Post, posts: Post[]) {
  const previous = posts.find((candidate) => candidate.slug === post.previousEditionSlug)
  const next = posts.find((candidate) => candidate.previousEditionSlug === post.slug)
  if (!post.edition && !next) return null

  const links = [previous, next]
    .filter((candidate): candidate is Post => candidate !== undefined)
    .map((candidate) => ({ slug: candidate.slug, year: editionYear(candidate) }))

  return { year: editionYear(post), links }
}

// Taking the latest posts would send every link to the same three articles. Following the
// topic order spreads them, and superseded editions only fill the slots left.
export function getRelatedPosts(post: Post, posts: Post[], limit = 3): Post[] {
  const { fr } = articleTranslations()
  const superseded = new Set(posts.map((other) => other.previousEditionSlug))
  const candidates = nextGuides(post.slug)
    .map((guide) => posts.find((other) => other.slug === guide) ?? posts.find((other) => other.slug === fr[guide]))
    .filter((other): other is Post =>
      other !== undefined && other.slug !== post.previousEditionSlug && other.previousEditionSlug !== post.slug
    )
  return [
    ...candidates.filter(({ slug }) => !superseded.has(slug)),
    ...candidates.filter(({ slug }) => superseded.has(slug)),
  ].slice(0, limit)
}

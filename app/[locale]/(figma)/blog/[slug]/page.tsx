import { getPostBySlug, getAllPosts, getPostEdition, getRelatedPosts, articleLanguagePaths, readingMinutes } from '@/lib/blog'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Link } from '@/i18n/navigation'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { notFound } from 'next/navigation'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { articleTopic } from '@/lib/article-topics'
import SignupLink from '@/components/SignupLink'
import CopyTemplate from '@/components/blog/CopyTemplate'
import ClosingCta from '@/components/home/ClosingCta'
import GlowGrid from '@/components/home/GlowGrid'
import ReadingProgress from '@/components/blog/ReadingProgress'
import { frenchSpacing } from '@/lib/typography'
import { pageMetadata, localeUrl } from '@/lib/metadata'
import { SITE_URL } from '@/lib/site'

type Props = { params: Promise<{ locale: string; slug: string }> }

export function generateStaticParams({ params }: { params: { locale: string } }) {
  return getAllPosts(params.locale).map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params
  const post = getPostBySlug(slug, locale)
  if (!post) return {}
  return pageMetadata({
    locale,
    path: `/blog/${slug}`,
    title: post.title,
    description: post.excerpt,
    image: 'article',
    type: 'article',
    languagePaths: articleLanguagePaths(slug, locale),
  })
}

export default async function BlogPostPage({ params }: Props) {
  const { locale, slug } = await params
  setRequestLocale(locale)
  const t = await getTranslations('Blog')
  const post = getPostBySlug(slug, locale)

  if (!post) {
    notFound()
  }

  const date = post.publishDate ?? post.date
  const dateFormat = new Intl.DateTimeFormat(locale === 'en' ? 'en-US' : 'fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
  // The markdown repeats the title as its first heading; the page already carries it as
  // the h1, so it is dropped here rather than hidden in CSS.
  const body = post.content.replace(/^﻿?\s*#\s+[^\n]*\n+/, '').replace(/'/g, '’')
  const article = frenchSpacing(body, locale)
  const posts = getAllPosts(locale)
  const edition = getPostEdition(post, posts)
  const topic = articleTopic(slug)
  const related = getRelatedPosts(post, posts)
  // Two thousand words is a lot of scrolling to find one section. The headings the author
  // already wrote become the way in.
  const headings = (article.match(/^##\s+.+$/gm) ?? []).map((line) => line.replace(/^##\s+/, '').trim())
  const slugify = (text: string) =>
    text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')

  const breadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Seeklon', item: localeUrl(locale) },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: localeUrl(locale, '/blog') },
      { '@type': 'ListItem', position: 3, name: post.title, item: localeUrl(locale, `/blog/${slug}`) },
    ],
  }
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    datePublished: date,
    dateModified: post.updatedDate,
    inLanguage: locale,
    mainEntityOfPage: localeUrl(locale, `/blog/${slug}`),
    image: `${SITE_URL}/og/article.png`,
    author: { '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: 'Seeklon', url: SITE_URL },
    publisher: { '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: 'Seeklon', url: SITE_URL },
  }

  return (
    <article>
      <ReadingProgress />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([jsonLd, breadcrumbs]).replace(/</g, '\\u003c') }} />

      <header className="mx-auto max-w-[860px] px-6 pt-[120px] md:pt-[170px]">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-[15px] text-ink-soft transition-colors duration-150 hover:text-ink"
        >
          <ArrowLeft aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />
          {t('backToBlog')}
        </Link>
        <p className="mt-9 flex flex-wrap items-center gap-2 text-sm text-ink-faint">
          <span>{post.category}</span>
          {edition && (
            <>
              <span aria-hidden="true">·</span>
              <span>{t('edition', { year: edition.year })}</span>
            </>
          )}
          <span aria-hidden="true">·</span>
          <time dateTime={date}>{dateFormat.format(new Date(date))}</time>
          {post.updatedDate && post.updatedDate !== date && (
            <>
              <span aria-hidden="true">·</span>
              <span>
                {t('updatedOn')}{' '}
                <time dateTime={post.updatedDate}>{dateFormat.format(new Date(post.updatedDate))}</time>
              </span>
            </>
          )}
          <span aria-hidden="true">·</span>
          <span>{t('readingTime', { minutes: readingMinutes(post.content) })}</span>
        </p>
        <h1 className="mt-4 text-balance text-[clamp(2rem,1.2rem+2.9vw,3.75rem)] font-medium leading-[1.06] tracking-[-0.04em]">
          {frenchSpacing(post.title, locale)}
        </h1>
        <p className="mt-6 max-w-[38rem] text-base leading-[1.6] text-ink-soft md:text-[19px]">
          {frenchSpacing(post.excerpt, locale)}
        </p>
        {edition && edition.links.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
            {edition.links.map(({ slug: linkedSlug, year }) => (
              <Link
                key={linkedSlug}
                href={`/blog/${linkedSlug}`}
                className="text-[15px] text-azure-deep underline underline-offset-4"
              >
                {t('readEdition', { year })}
              </Link>
            ))}
          </div>
        )}
      </header>

      <div className="mx-auto max-w-[860px] px-6 pt-10 md:pt-14">
        <div className="rounded-[24px] bg-white/90 px-6 py-10 md:px-14 md:py-14">
          {headings.length >= 3 ? (
            <nav aria-labelledby="sommaire" className="mb-10 border-b border-[#DDDBD5] pb-8 md:mb-12 md:pb-10">
              <h2 id="sommaire" className="text-[15px] text-ink-faint">
                {t('tocTitle')}
              </h2>
              <ol className="mt-4 grid gap-x-5 gap-y-2.5 md:grid-cols-2">
                {headings.map((heading, i) => (
                  <li key={heading} className="flex gap-3 text-base leading-[1.5]">
                    <span aria-hidden="true" className="tabular-nums text-ink-faint">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <a href={`#${slugify(heading)}`} className="text-ink underline-offset-4 hover:underline">
                      {heading}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          ) : null}

          <div className="prose prose-lg max-w-none [overflow-wrap:anywhere]">
            {/* remark-gfm: several articles compare options in a table, which needs room
                to scroll sideways on a phone rather than push the page out of shape.
                Internal links use the reader’s language. */}
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                pre: ({ children }) => <CopyTemplate>{children}</CopyTemplate>,
                table: ({ node, ...props }) => (
                  <div className="not-prose my-8 overflow-x-auto">
                    <table className="w-full min-w-[520px] text-left text-[15px] leading-[1.5]" {...props} />
                  </div>
                ),
                h2: ({ children }) => (
                  <h2 id={slugify(String(children))} className="scroll-mt-28">
                    {children}
                  </h2>
                ),
                a: ({ href, children }) => {
                  const target = href ?? ''
                  return target.startsWith('/') ? (
                    <Link href={target}>{children}</Link>
                  ) : (
                    <a href={target} target="_blank" rel="noopener noreferrer">
                      {children}
                    </a>
                  )
                },
              }}
            >
              {article}
            </ReactMarkdown>
          </div>
          {topic && (
            <aside className="mt-10 rounded-2xl bg-azure-wash p-6">
              <p className="text-xl leading-snug">{t(`topics.${topic.section}`)}</p>
              <div className="mt-5 flex flex-wrap items-center gap-5">
                <Link href={`/product#${topic.section}`} className="text-azure-deep underline underline-offset-4">
                  {t(`seeProduct.${topic.section}`)}
                </Link>
                <SignupLink placement="article-body" className="rounded-lg bg-azure-deep px-5 py-3 text-white">
                  {t('signup')}
                </SignupLink>
              </div>
            </aside>
          )}
        </div>
      </div>

      {related.length > 0 ? (
        <section className="mx-auto max-w-[1440px] px-6 pt-24 md:px-10 md:pt-[150px] xl:px-20">
          <h2 className="text-[clamp(2.25rem,1.2rem+3.4vw,4rem)] leading-[1.04] tracking-[-0.04em]">
            {t('relatedTitle')}
          </h2>
          <GlowGrid className="reveal-stagger mt-8 grid gap-5 md:mt-12 md:grid-cols-3 lg:gap-6">
            {related.map((other) => {
              const otherDate = other.publishDate ?? other.date
              return (
                <li key={other.slug} className="flex">
                  <Link
                    href={`/blog/${other.slug}`}
                    className="glow group relative flex w-full flex-col overflow-hidden rounded-[24px] border border-white bg-white/85 p-7 transition-colors duration-150 hover:bg-white md:p-8"
                  >
                    <p className="flex flex-wrap items-center gap-2 text-sm text-ink-faint">
                      <span>{other.category}</span>
                      <span aria-hidden="true">·</span>
                      <time dateTime={otherDate}>{dateFormat.format(new Date(otherDate))}</time>
                    </p>
                    <h3 className="mt-4 text-[22px] leading-[1.22] tracking-[-0.025em] md:text-2xl">
                      {frenchSpacing(other.title, locale)}
                    </h3>
                    <span className="mt-auto flex items-center gap-2 pt-6 text-base text-azure-deep">
                      {t('readArticle')}
                      <ArrowRight
                        aria-hidden="true"
                        className="h-4 w-4 transition-transform duration-150 motion-safe:group-hover:translate-x-1"
                        strokeWidth={1.8}
                      />
                    </span>
                  </Link>
                </li>
              )
            })}
          </GlowGrid>
          <Link
            href="/blog"
            className="mt-10 inline-flex items-center gap-2 text-base text-ink-soft transition-colors duration-150 hover:text-ink md:mt-12"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />
            {t('backToBlog')}
          </Link>
        </section>
      ) : null}

      <ClosingCta namespace="Blog.closing" />
    </article>
  )
}

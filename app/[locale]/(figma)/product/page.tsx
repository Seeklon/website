import Image from 'next/image'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import ClosingCta from '@/components/home/ClosingCta'
import Reveal from '@/components/home/Reveal'
import ProductDemoPlayer from '@/components/ProductDemoPlayer'
import SignupLink from '@/components/SignupLink'
import { articleLanguagePaths } from '@/lib/blog'
import { localeUrl, pageMetadata } from '@/lib/metadata'
import { productDemo } from '@/lib/product-demo'
import { SITE_URL } from '@/lib/site'

const steps = [
  { key: 'draft', id: 'offre', image: 'offre', guide: 'rediger-offre-emploi-2027' },
  { key: 'sort', id: 'tri-cv', image: 'candidatures', guide: 'tri-cv-ia-2027' },
  { key: 'prepare', id: 'entretien', image: 'entretien', guide: 'entretien-structure-vs-non-structure' },
]
const atsGuide = 'ats-pour-pme'
const linkClass = 'inline-flex min-h-11 items-center text-base text-azure-deep underline underline-offset-4 hover:text-ink'
const sectionClass = 'mx-auto max-w-[1440px] px-6 pt-24 md:px-10 md:pt-[180px] xl:px-20'
const headingClass = 'text-balance text-[clamp(2.25rem,1.2rem+3.4vw,4rem)] font-medium leading-[1.04] tracking-[-0.04em]'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'Product' })
  return pageMetadata({ locale, path: productDemo.path, title: t('pageTitle'), description: t('description') })
}

export default async function ProductPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations('Product')
  const demo = await getTranslations('ProductDemo')
  const journey = await getTranslations('Home.journey')
  const header = await getTranslations('Header')
  const url = localeUrl(locale, productDemo.path)
  const software = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Seeklon',
    url,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    description: t('description'),
    featureList: steps.map(({ key }) => t(`${key}.title`)),
    publisher: { '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: 'Seeklon' },
  }
  const breadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: header('home'), item: localeUrl(locale) },
      { '@type': 'ListItem', position: 2, name: header('product'), item: url },
    ],
  }
  const video = {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: demo('title'),
    description: demo('description'),
    thumbnailUrl: `${SITE_URL}${productDemo.thumbnailPath}`,
    uploadDate: productDemo.publicationDate,
    duration: `PT${productDemo.durationSeconds}S`,
    embedUrl: productDemo.embedUrl,
    inLanguage: 'fr',
  }
  const comparison = t.raw('comparison') as { task: string; manual: string; seeklon: string }[]
  const atsHref = articleLanguagePaths(atsGuide, 'fr')[locale]
  const questions = t.raw('faq') as { q: string; a: string }[]

  return (
    <>
      {[software, breadcrumbs, video].map((data) => (
        <script key={data['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
      ))}
      <section className="px-6 pt-[136px] md:pt-[180px] md:text-center">
        <h1 className="text-balance text-[clamp(2.25rem,0.9rem+5.9vw,6rem)] font-medium leading-[1.02] tracking-[-0.045em] md:leading-[0.98] md:tracking-[-0.05em]">
          <span className="block">{t('titleLine1')}</span>{' '}
          <span className="block text-[0.85em] font-medium tracking-[-0.03em] text-azure">{t('titleLine2')}</span>
        </h1>
        <p className="mt-8 max-w-[44rem] text-base leading-[1.6] text-ink-soft md:mx-auto md:mt-9 md:text-balance md:text-[19px]">
          {t('intro')}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 md:justify-center">
          <SignupLink
            placement="product-hero"
            className="sheen relative inline-flex h-[52px] items-center overflow-hidden rounded-[10px] bg-azure px-7 text-base font-medium text-white transition-colors duration-150 hover:bg-azure-deep"
          >
            {t('cta')}
          </SignupLink>
          <a href={`#${productDemo.anchor}`} className={linkClass}>{journey('watchDemo')}</a>
        </div>
        <p className="mt-3 text-sm text-ink-faint">{t('closing.note')}</p>
      </section>

      <section id={productDemo.anchor} aria-labelledby="demo-video-title" tabIndex={-1} className="mx-auto mt-12 max-w-[1112px] scroll-mt-24 px-6 md:mt-20 md:px-10 md:text-center">
        <h2 id="demo-video-title" className={headingClass}>
          {demo('title')}
        </h2>
        <p className="mt-4 max-w-[44rem] text-base leading-[1.6] text-ink-soft md:mx-auto md:mt-6 md:text-balance md:text-[19px]">
          {demo('description')}
        </p>
        <div className="mt-8 rounded-[24px] bg-white/85 p-3 md:mt-12 md:p-5">
          <ProductDemoPlayer
            title={demo('title')}
            playLabel={demo('play')}
            watchLabel={demo('watchOnYouTube')}
            playerNotice={demo('notice')}
          />
        </div>
      </section>

      <section className={sectionClass}>
        <Reveal>
          <h2 className={headingClass}>{t('featuresTitle')}</h2>
        </Reveal>
        <div className="mt-8 grid gap-10 rounded-[24px] bg-white/85 p-6 md:mt-12 md:p-10 lg:grid-cols-3 lg:gap-8 xl:p-12">
          {steps.map(({ key, id, image, guide }) => {
            const href = articleLanguagePaths(guide, 'fr')[locale]
            const src = `/home/capture-${image}.png`
            return (
              <article key={key} id={id} className="flex scroll-mt-28 flex-col">
                <a href={src} data-native-navigation className="block cursor-zoom-in rounded-[12px] bg-azure-wash p-2">
                  <Image
                    src={src}
                    alt={journey(`steps.${key}.alt`)}
                    width={1920}
                    height={1080}
                    sizes="(min-width: 1024px) 360px, 85vw"
                    className="w-full rounded-lg"
                  />
                </a>
                <h3 className="mt-6 text-[26px] tracking-[-0.03em] md:text-[32px]">{t(`${key}.title`)}</h3>
                <p className="mb-3 mt-4 max-w-[36rem] text-base leading-[1.6] text-ink-soft md:text-[17px]">{t(`${key}.body`)}</p>
                {href && <Link href={href} className={`mt-auto ${linkClass}`}>{t(`${key}.guide`)}</Link>}
              </article>
            )
          })}
        </div>
      </section>

      <section className={sectionClass}>
        <Reveal>
          <h2 id="candidatures" className={`scroll-mt-28 ${headingClass}`}>{t('whyChange')}</h2>
        </Reveal>
        <div className="mt-8 rounded-[24px] bg-white/85 px-6 py-2 md:mt-12 md:px-10">
          <table className="block w-full text-left text-base leading-[1.6] md:table md:text-[17px]">
            <caption className="sr-only">{t('whyChange')}</caption>
            <thead className="hidden md:table-header-group">
              <tr className="text-[22px]">
                <td />
                <th scope="col" className="w-[38%] py-6 pr-8 font-medium">{t('traditional')}</th>
                <th scope="col" className="w-[38%] py-6 font-medium text-azure-deep">{t('withSeeklon')}</th>
              </tr>
            </thead>
            <tbody className="block divide-y divide-[#DDDBD5] text-ink-soft md:table-row-group md:border-t md:border-[#DDDBD5]">
              {comparison.map((row) => (
                <tr key={row.task} className="block py-6 align-top md:table-row">
                  <th scope="row" className="block text-xl font-medium text-ink md:table-cell md:py-6 md:pr-8">{row.task}</th>
                  <td className="mt-4 block md:table-cell md:py-6 md:pr-8">
                    <span className="block font-medium text-ink md:hidden">{t('traditional')}</span>
                    {row.manual}
                  </td>
                  <td className="mt-4 block md:table-cell md:py-6">
                    <span className="block font-medium text-azure-deep md:hidden">{t('withSeeklon')}</span>
                    {row.seeklon}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {atsHref && (
            <p className="border-t border-[#DDDBD5] py-3">
              <Link href={atsHref} className={linkClass}>{t('switchGuide')}</Link>
            </p>
          )}
        </div>
      </section>

      <section className={sectionClass}>
        <div className="lg:grid lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)] lg:gap-16">
          <Reveal>
            <h2 id="questions" className={`scroll-mt-28 ${headingClass}`}>{t('faqTitle')}</h2>
          </Reveal>
          <div className="mt-8 rounded-[24px] bg-white/85 px-6 py-2 md:px-10 lg:mt-0">
            {questions.map(({ q, a }) => (
              <details key={q} className="border-b border-[#DDDBD5] py-6">
                <summary className="cursor-pointer text-xl marker:text-azure-deep md:text-[22px]">{q}</summary>
                <p className="mt-3 max-w-[34rem] text-base leading-[1.6] text-ink-soft md:text-[17px]">{a}</p>
              </details>
            ))}
            <Link href="/pricing" className={`my-2 ${linkClass}`}>{t('pricing')}</Link>
          </div>
        </div>
      </section>

      <ClosingCta namespace="Product.closing" placement="product-cta" />
    </>
  )
}

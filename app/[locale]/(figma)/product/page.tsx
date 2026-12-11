import { getTranslations, setRequestLocale } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import ClosingCta from '@/components/home/ClosingCta'
import Reveal from '@/components/home/Reveal'
import ProductDemoPlayer from '@/components/ProductDemoPlayer'
import { pageMetadata } from '@/lib/metadata'
import { productDemo } from '@/lib/product-demo'
import { SITE_URL } from '@/lib/site'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'ProductDemo' })
  return pageMetadata({ locale, path: productDemo.path, title: t('pageTitle'), description: t('description') })
}

export default async function ProductPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations('Product')
  const demo = await getTranslations('ProductDemo')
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
  const comparison = [
    { title: t('withSeeklon'), items: [t('s1'), t('s2'), t('s3'), t('s4')] },
    { title: t('traditional'), items: [t('t1'), t('t2'), t('t3'), t('t4')] },
  ]

  return (
    <>
      <section className="px-6 pt-[136px] md:pt-[180px] md:text-center">
        <h1 className="text-balance text-[clamp(2.25rem,0.9rem+5.9vw,6rem)] font-medium leading-[1.02] tracking-[-0.045em] md:leading-[0.98] md:tracking-[-0.05em]">
          <span className="block">{t('titleLine1')}</span>
          <span className="block text-[0.85em] font-medium tracking-[-0.03em] text-azure">{t('titleLine2')}</span>
        </h1>
        <p className="mt-8 max-w-[44rem] text-base leading-[1.6] text-ink-soft md:mx-auto md:mt-9 md:text-balance md:text-[19px]">
          {t('intro')}
        </p>
      </section>

      <section id={productDemo.anchor} aria-labelledby="demo-video-title" tabIndex={-1} className="mx-auto mt-12 max-w-[1112px] scroll-mt-24 px-6 md:mt-20 md:px-10 md:text-center">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(video).replace(/</g, '\\u003c') }} />
        <h2 id="demo-video-title" className="text-[clamp(2.25rem,1.2rem+3.4vw,4rem)] font-medium leading-[1.04] tracking-[-0.04em]">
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

      <section className="mx-auto max-w-[1440px] px-6 pt-24 md:px-10 md:pt-[180px] xl:px-20">
        <Reveal>
          <h2 className="text-[clamp(2.25rem,1.2rem+3.4vw,4rem)] font-medium leading-[1.04] tracking-[-0.04em]">
            {t('whyChange')}
          </h2>
        </Reveal>
        <Reveal>
          <div className="reveal-stagger mt-8 grid gap-6 md:mt-12 md:grid-cols-2">
            {comparison.map(({ title, items }) => (
              <article key={title} className="rounded-[24px] bg-white/85 p-7 md:p-10">
                <h3 className="text-[26px] tracking-[-0.03em] md:text-[32px]">{title}</h3>
                <ul role="list" className="mt-4 divide-y divide-[#DDDBD5] border-t border-[#DDDBD5] text-base leading-[1.6] text-ink-soft md:text-[17px]">
                  {items.map((item) => <li key={item} className="py-3">{item}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-[1440px] px-6 pt-24 md:px-10 md:pt-[180px] xl:px-20">
        <Reveal>
          <h2 className="text-[clamp(2.25rem,1.2rem+3.4vw,4rem)] font-medium leading-[1.04] tracking-[-0.04em]">
            {t('featuresTitle')}
          </h2>
        </Reveal>
        <Reveal>
          <div className="reveal-stagger mt-8 grid gap-10 rounded-[24px] bg-white/85 p-7 md:mt-12 md:grid-cols-3 md:gap-8 md:p-10 xl:p-12">
            <article className="border-t border-ink/20 pt-6 md:pt-7">
              <h3 className="text-[26px] tracking-[-0.03em] md:text-[32px]">{t('aiProfilesTitle')}</h3>
              <p className="mt-4 text-base leading-[1.6] text-ink-soft md:text-[17px]">{t('aiProfilesDesc')}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-[1.6] text-ink-soft marker:text-azure">
                <li>{t('aiProfilesBullet1')}</li>
                <li>{t('aiProfilesBullet2')}</li>
              </ul>
            </article>
            <article className="border-t border-ink/20 pt-6 md:pt-7">
              <h3 className="text-[26px] tracking-[-0.03em] md:text-[32px]">{t('diffuseTitle')}</h3>
              <p className="mt-4 text-base leading-[1.6] text-ink-soft md:text-[17px]">{t('diffuseDesc')}</p>
              <Link href="/contact" className="mt-3 inline-flex min-h-11 items-center text-base text-azure-deep underline underline-offset-4 hover:text-ink">
                {t('diffuseLink')}
              </Link>
            </article>
            <article className="border-t border-ink/20 pt-6 md:pt-7">
              <h3 className="text-[26px] tracking-[-0.03em] md:text-[32px]">{t('interviewTitle')}</h3>
              <p className="mt-4 text-base leading-[1.6] text-ink-soft md:text-[17px]">{t('interviewDesc')}</p>
            </article>
          </div>
        </Reveal>
      </section>

      <ClosingCta namespace="Product.closing" placement="product-cta" />
    </>
  )
}

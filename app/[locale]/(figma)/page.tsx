import { setRequestLocale, getTranslations } from 'next-intl/server'
import { pageMetadata } from '@/lib/metadata'
import { SITE_URL } from '@/lib/site'
import HomeHero from '@/components/home/HomeHero'
import ProblemStatement from '@/components/home/ProblemStatement'
import Journey from '@/components/home/Journey'
import InterviewExcerpt from '@/components/home/InterviewExcerpt'
import Testimonials from '@/components/home/Testimonials'
import ClosingCta from '@/components/home/ClosingCta'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'Metadata' })
  return pageMetadata({
    locale,
    path: '',
    title: t('homeTitle'),
    branded: true,
    description: t('homeDescription'),
    image: 'home',
  })
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)

  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: 'Seeklon',
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    email: 'contact@seeklon.com',
    sameAs: ['https://www.linkedin.com/company/seeklon/'],
  }
  // Tells search engines which name to print above the site's results.
  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: 'Seeklon',
    url: `${SITE_URL}/`,
    inLanguage: ['fr', 'en'],
    publisher: { '@id': `${SITE_URL}/#organization` },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([organization, website]) }} />
      <HomeHero />
      <ProblemStatement />
      <Journey />
      <InterviewExcerpt />
      <Testimonials />
      <ClosingCta />
    </>
  )
}

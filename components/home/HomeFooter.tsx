import { Fragment } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { ArrowRight } from 'lucide-react'
import SeeklonWordmark from './SeeklonWordmark'
import SignupLink from '@/components/SignupLink'
import DemoLink from '@/components/DemoLink'
import LoginLink from '@/components/LoginLink'
import FranceSaaSBadge from '@/components/FranceSaaSBadge'
import ResourceLink from './ResourceLink'
import { resourceGroups } from '@/lib/resources'

const COLUMNS = [
  { title: 'product', links: [['product', '/product'], ['journey', '/#parcours'], ['pricing', '/pricing'], ['demo', '/contact']] },
  { title: 'company', links: [['about', '/about'], ['blog', '/blog'], ['contact', '/contact']] },
  { title: 'legal', links: [['legalNotice', '/legal'], ['privacy', '/privacy'], ['cookies', '/rgpd']] },
] as const

export default function HomeFooter() {
  const locale = useLocale()
  const t = useTranslations('Home.footer')
  const resources = useTranslations('Home.resources')
  const conversion = useTranslations('Conversion')

  const resourcesColumn = (
    <nav aria-labelledby="footer-resources">
      <h3 id="footer-resources" className="text-sm font-medium">{resources('title')}</h3>
      <ul className="mt-4 space-y-1">
        {resourceGroups.flatMap(({ items }) => items).map((key) => (
          <li key={key}>
            <ResourceLink resource={key} className="inline-block py-1.5 text-[15px] underline-offset-4 hover:underline">
              {resources(`items.${key}`)}
            </ResourceLink>
          </li>
        ))}
      </ul>
      {locale !== 'fr' && <p className="mt-2 text-sm text-white/75">{resources('frenchOnly')}</p>}
    </nav>
  )

  // The page ends at night: the sky goes pale blue, deep blue, then this navy, which is what
  // says "footer" without a line or a box. It comes in over the first 220px so the blue
  // above melts into it, and it sits over the clouds (-z-[5], the sky is at -10) — weather
  // belongs to the page, not to the list of links under it.
  return (
    <footer className="relative text-white">
      {/* Continue the closing section's blue before blending into navy. */}
      <div aria-hidden="true" className="sky-deep-floor pointer-events-none absolute inset-0 -z-[9]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-[5] bg-[linear-gradient(180deg,rgba(7,24,64,0)_0px,rgba(7,24,64,0.55)_90px,#071840_220px,#05112E_100%)]"
      />
      <div className="mx-auto max-w-[1440px] px-6 pb-10 pt-[150px] md:px-10 md:pt-[210px] xl:px-20">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,820px)] lg:gap-10">
          {/* A column: as two inline links they sat side by side, and the margin between them
              did nothing. */}
          <div className="flex flex-col items-start">
            <Link href="/" aria-label={t('home')} className="inline-flex text-white">
              <SeeklonWordmark className="h-[22px] w-auto" />
            </Link>
            <SignupLink
              placement="footer-tagline"
              className="mt-8 inline-flex items-center gap-2 text-[15px] underline-offset-4 hover:underline"
            >
              {t('tagline')}
              <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />
            </SignupLink>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-4">
            {COLUMNS.map(({ title, links }) => (
              <Fragment key={title}>
                <nav aria-labelledby={`footer-${title}`}>
                  <h3 id={`footer-${title}`} className="text-sm font-medium">
                    {t(title)}
                  </h3>
                  <ul className="mt-4 space-y-1">
                    {title === 'product' && (
                      <>
                        <li><SignupLink placement="footer" className="inline-block py-1.5 text-[15px] underline-offset-4 hover:underline">{conversion('signup')}</SignupLink></li>
                        <li><LoginLink placement="footer" className="inline-block py-1.5 text-[15px] underline-offset-4 hover:underline">{conversion('login')}</LoginLink></li>
                      </>
                    )}
                    {links.map(([label, href]) => (
                      <li key={label}>
                        {label === 'demo' ? (
                          <DemoLink placement="footer" className="inline-block py-1.5 text-[15px] underline-offset-4 hover:underline">
                            {t(label)}
                          </DemoLink>
                        ) : (
                          <Link href={href} className="inline-block py-1.5 text-[15px] underline-offset-4 hover:underline">
                            {t(label)}
                          </Link>
                        )}
                      </li>
                    ))}
                  </ul>
                </nav>
                {title === 'product' && resourcesColumn}
              </Fragment>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-white/15 pt-6 text-sm sm:flex-row sm:items-center sm:justify-between md:mt-24">
          <p>{t('copyright', { year: new Date().getFullYear() })}</p>
          <div className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-3">
            <a
              href="https://www.linkedin.com/company/seeklon/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-4 hover:underline"
            >
              {t('linkedin')}
            </a>
            <FranceSaaSBadge />
          </div>
        </div>
      </div>
    </footer>
  )
}

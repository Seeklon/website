import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import Reveal from './Reveal'
import SignupLink from '@/components/SignupLink'
import DemoLink from '@/components/DemoLink'

// The blue overlay starts here, with a copy in the shared shell for page transitions.
export default function ClosingCta({
  namespace = 'Home.closing',
  href,
  placement = namespace.toLowerCase().replace('.', '-'),
}: {
  namespace?: string
  href?: string
  placement?: string
}) {
  const t = useTranslations(namespace)
  const conversion = useTranslations('Conversion')

  return (
    <section data-sky-deep className="relative text-white [--deep-full:260px] [--deep-lead:340px] md:[--deep-full:420px] md:[--deep-lead:560px]">
      <div aria-hidden="true" className="sky-deep-fallback" />
      {/* One column, in reading order: the headline, what it means, then the way out.
          The button used to face the headline across the page, which read as two
          unrelated blocks on the one screen people leave with. */}
      <div className="mx-auto max-w-[1440px] px-6 pb-24 pt-[300px] md:px-10 md:pb-32 md:pt-[460px] xl:px-20">
        <Reveal>
          <h2 className="text-[clamp(2.625rem,1rem+6.7vw,7rem)] font-medium leading-none tracking-[-0.045em] md:leading-[0.95] md:tracking-[-0.05em]">
            <span className="block">{t('line1')}</span>
            <span className="accent-shine-soft block">{t('line2')}</span>
          </h2>
        </Reveal>
        <p className="mt-8 max-w-[34rem] text-base leading-[1.6] md:text-[19px]">{t('body')}</p>
        <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
          {href ? (
            <Link href={href} className="inline-flex h-[52px] items-center justify-center rounded-[10px] bg-white px-8 text-base text-ink transition-colors duration-150 hover:bg-[#EAF2FF]">
              {t('cta')}
            </Link>
          ) : (
            <>
              <SignupLink placement={placement} className="inline-flex h-[52px] items-center justify-center rounded-[10px] bg-white px-8 text-base text-ink transition-colors duration-150 hover:bg-[#EAF2FF]">
                {t('cta')}
              </SignupLink>
              <DemoLink placement={placement} className="inline-flex min-h-11 items-center text-base text-white underline underline-offset-4 hover:text-white/90">
                {conversion('demo')}
              </DemoLink>
            </>
          )}
        </div>
        <p className="mt-3 text-sm text-white/90">{t('note')}</p>
      </div>
    </section>
  )
}

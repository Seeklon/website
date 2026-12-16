import { useLocale, useTranslations } from 'next-intl'
import { hostGrotesk, genoid } from '@/app/fonts'
import SkyBackground from '@/components/home/SkyBackground'
import HomeNav from '@/components/home/HomeNav'
import HomeFooter from '@/components/home/HomeFooter'
import PageTransitions from '@/components/home/PageTransitions'
import { articleTranslations } from '@/lib/blog'

// The shell every rebuilt page shares: the sky, the floating nav and the
// footer. It lives in its own component because the not-found page needs it too, and a
// route group's layout does not wrap not-found.tsx.
export default function SkyShell({ children }: { children: React.ReactNode }) {
  const t = useTranslations('Home.nav')
  const locale = useLocale()

  return (
    <div
      className={`home ${hostGrotesk.variable} ${genoid.variable} relative isolate overflow-x-clip bg-[linear-gradient(180deg,#D3E2FD_0%,#C9DCFB_55%,#C2D7FA_100%)] font-grotesk text-ink`}
    >
      <SkyBackground />
      <PageTransitions />
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-[10px] focus:bg-white focus:px-4 focus:py-3 focus:text-ink focus:shadow-[0_14px_34px_-20px_rgba(11,11,12,0.45)]"
      >
        {t('skip')}
      </a>
      <HomeNav translations={articleTranslations()[locale === 'fr' ? 'fr' : 'en']} />
      <main id="contenu">{children}</main>
      <HomeFooter />
    </div>
  )
}

import Document from '../Document'
export { metadata } from '../Document'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages, setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { routing } from '@/i18n/routing'
import CookieConsentAnalytics from '@/components/CookieConsentAnalytics'

type Props = {
  children: React.ReactNode
  params: { locale: string }
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = params
  if (!(routing.locales as readonly string[]).includes(locale)) {
    notFound()
  }
  setRequestLocale(locale as (typeof routing.locales)[number])
  const messages = await getMessages()

  return (
    <Document locale={locale}>
      <NextIntlClientProvider locale={locale} messages={messages}>
        {children}
        <CookieConsentAnalytics />
      </NextIntlClientProvider>
    </Document>
  )
}

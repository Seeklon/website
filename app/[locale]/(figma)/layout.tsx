import { setRequestLocale } from 'next-intl/server'
import SkyShell from '@/components/home/SkyShell'

// Marketing pages contain no request-specific data. Consent is read on the client.
export const dynamic = 'force-static'

// Layouts can render in parallel. Set the locale here before SkyShell reads translations.
export default function FigmaLayout({ children, params }: {
  children: React.ReactNode
  params: { locale: string }
}) {
  setRequestLocale(params.locale)
  return <SkyShell>{children}</SkyShell>
}

import './globals.css'
import type { Metadata } from 'next'
import { SITE_URL } from '@/lib/site'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'Seeklon', template: '%s | Seeklon' },
}

export default function Document({ locale, children }: { locale: string; children: React.ReactNode }) {
  return (
    <html lang={locale}>
      <body className="font-sans bg-background text-text-main antialiased">{children}</body>
    </html>
  )
}

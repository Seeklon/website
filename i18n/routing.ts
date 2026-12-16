import { defineRouting } from 'next-intl/routing'

export const routing = defineRouting({
  locales: ['fr', 'en'],
  defaultLocale: 'fr',
  // The URL always wins, even with a remembered preference or a crawler's headers.
  // Page metadata owns alternates, including translations with different slugs.
  localeDetection: false,
  alternateLinks: false,
  localePrefix: 'as-needed',
})

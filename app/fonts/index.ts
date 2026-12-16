import localFont from 'next/font/local'

// Host Grotesk (SIL OFL), variable 300–800, latin subset from Google Fonts.
export const hostGrotesk = localFont({
  src: './HostGrotesk-latin.woff2',
  weight: '300 800',
  display: 'swap',
  variable: '--font-host-grotesk',
})

// Genoid by Limitype, used for the "plus vite." accent only.
// This is the free *demo* build (personal use): a commercial licence is
// required before going live (https://www.limitype.com).
export const genoid = localFont({
  src: './GenoidDemo-Bold.woff2',
  weight: '700',
  display: 'swap',
  variable: '--font-genoid',
})

"use client"

import Script from 'next/script'
import { Cookie } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { useTranslations } from 'next-intl'
import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import {
  CONSENT_ACCEPTED,
  CONSENT_STORAGE_KEY,
  analyticsPath,
  arrivalCampaign,
  referralOrigin,
  reportPageView,
  CONSENT_DECLINED,
  GA_MEASUREMENT_ID,
  deleteWebsiteAnalyticsCookies,
  readConsent,
  writeConsent,
  type ConsentStatus,
  type StoredConsent,
} from '@/lib/analytics'

export default function CookieConsentAnalytics() {
  const t = useTranslations('CookieConsent')
  const pathname = usePathname()
  const [consent, setConsent] = useState<StoredConsent | null>(null)
  const [isManagerOpen, setIsManagerOpen] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)
  const [isGaReady, setIsGaReady] = useState(false)
  const managerButtonRef = useRef<HTMLButtonElement>(null)
  const managerPanelRef = useRef<HTMLDivElement>(null)
  // Last page reported, so withdrawing then accepting again on the same page does not
  // count that page twice.
  const lastPageViewRef = useRef<string | null>(null)
  const currentPath = useRef(pathname)
  const useDocumentReferrer = useRef(true)

  useEffect(() => {
    const refresh = (event: StorageEvent) => {
      if (!event.key || event.key === CONSENT_STORAGE_KEY) setConsent(readConsent())
    }
    // Before any navigation drops the arrival address.
    arrivalCampaign()
    setConsent(readConsent())
    setIsLoaded(true)
    window.addEventListener('storage', refresh)
    return () => window.removeEventListener('storage', refresh)
  }, [])

  // Google's script sends its own view of the arrival page while it starts, whatever
  // `send_page_view` says. Measurement stays off until it has started, so that page is
  // counted once, by reportPageView.
  useEffect(() => {
    if (!GA_MEASUREMENT_ID || !isLoaded) return
    window[`ga-disable-${GA_MEASUREMENT_ID}`] = consent?.status !== CONSENT_ACCEPTED || !isGaReady
  }, [consent?.status, isLoaded, isGaReady])

  useEffect(() => {
    if (!GA_MEASUREMENT_ID || !isLoaded) return
    if (consent?.status !== CONSENT_ACCEPTED) {
      window.gtag?.('consent', 'update', { analytics_storage: 'denied' })
      if (consent?.status === CONSENT_DECLINED) deleteWebsiteAnalyticsCookies()
      return
    }
    if (window.gtag) {
      window.gtag('consent', 'update', { analytics_storage: 'granted' })
      return
    }

    // Queue config before page_view, even if the external script loads late.
    const queue = window.dataLayer ??= []
    window.gtag = function () { queue.push(arguments) }
    window.gtag('js', new Date())
    window.gtag('set', { page_location: window.location.origin + analyticsPath(), page_referrer: useDocumentReferrer.current ? referralOrigin() : '' })
    window.gtag('config', GA_MEASUREMENT_ID, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      send_page_view: false,
    })
  }, [consent?.status, isLoaded])

  useEffect(() => {
    if (pathname !== currentPath.current) {
      currentPath.current = pathname
      // An unmeasured navigation breaks attribution, including after a withdrawal.
      useDocumentReferrer.current = false
      if (consent?.status !== CONSENT_ACCEPTED) lastPageViewRef.current = null
    }
    if (!isLoaded || !isGaReady || consent?.status !== CONSENT_ACCEPTED || !window.gtag) return
    const path = analyticsPath()
    reportPageView(path, lastPageViewRef.current, useDocumentReferrer.current)
    lastPageViewRef.current = path
  }, [consent?.status, isLoaded, isGaReady, pathname])

  useEffect(() => {
    if (!isManagerOpen) return

    managerPanelRef.current?.focus()
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setIsManagerOpen(false)
      window.requestAnimationFrame(() => managerButtonRef.current?.focus())
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isManagerOpen])

  const saveConsent = (status: ConsentStatus) => {
    setConsent(writeConsent(status))
    setIsManagerOpen(false)
    if (isManagerOpen) {
      window.requestAnimationFrame(() => managerButtonRef.current?.focus())
    }
  }

  // No ID (development without .env.local): nothing to consent to, so no banner either.
  if (!GA_MEASUREMENT_ID) return null

  const hasAccepted = consent?.status === CONSENT_ACCEPTED
  const shouldShowBanner = isLoaded && consent === null
  const shouldShowManager = isLoaded && consent !== null

  return (
    <>
      {hasAccepted && (
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
          onReady={() => { window.setTimeout(() => setIsGaReady(true), 0) }}
        />
      )}

      {(shouldShowBanner || isManagerOpen) && (
        <div
          ref={managerPanelRef}
          className="fixed inset-x-4 bottom-4 z-[60] mx-auto max-w-3xl rounded-lg border border-slate-200 bg-white p-4 shadow-xl shadow-slate-900/15 md:bottom-6 md:flex md:items-center md:gap-5 md:p-5"
          role={isManagerOpen ? 'dialog' : undefined}
          aria-modal={isManagerOpen ? true : undefined}
          aria-labelledby="cookie-consent-title"
          tabIndex={isManagerOpen ? -1 : undefined}
        >
          <div className="flex-1">
            <p id="cookie-consent-title" className="font-heading text-base font-bold text-text-main">
              {t('title')}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-text-muted">
              {t('description')}{' '}
              <Link href="/rgpd" className="font-semibold text-primary hover:underline">
                {t('learnMore')}
              </Link>
            </p>
            {consent && (
              <p className="mt-2 text-xs font-medium text-slate-500">
                {consent.status === CONSENT_ACCEPTED ? t('statusAccepted') : t('statusDeclined')}
              </p>
            )}
          </div>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row md:mt-0">
            <button
              type="button"
              className="rounded-lg border border-slate-200 px-5 py-2 text-sm font-semibold text-text-muted transition-colors hover:border-primary/30 hover:text-primary"
              onClick={() => saveConsent(CONSENT_DECLINED)}
            >
              {consent?.status === CONSENT_ACCEPTED ? t('withdraw') : t('decline')}
            </button>
            <button
              type="button"
              className="rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
              onClick={() => saveConsent(CONSENT_ACCEPTED)}
            >
              {t('accept')}
            </button>
          </div>
        </div>
      )}

      {shouldShowManager && !isManagerOpen && (
        <button
          ref={managerButtonRef}
          type="button"
          className="fixed bottom-4 left-4 z-[55] flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-text-muted shadow-lg shadow-slate-900/10 transition-colors hover:border-primary/30 hover:text-primary"
          onClick={() => setIsManagerOpen(true)}
          aria-label={t('manage')}
          title={t('manage')}
        >
          <Cookie size={18} aria-hidden="true" />
        </button>
      )}
    </>
  )
}

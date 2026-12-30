'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { Link, usePathname } from '@/i18n/navigation'
import { routing } from '@/i18n/routing'
import SeeklonWordmark from './SeeklonWordmark'
import SignupLink from '@/components/SignupLink'
import LoginLink from '@/components/LoginLink'
import DemoLink from '@/components/DemoLink'
import { ChevronDown } from 'lucide-react'
import ResourceLink from './ResourceLink'
import { resourceGroups, resourceHref } from '@/lib/resources'

const LINKS = [
  { key: 'product', href: '/product' },
  { key: 'pricing', href: '/pricing' },
  { key: 'blog', href: '/blog' },
  { key: 'about', href: '/about' },
] as const

const FRENCH_ONLY = /^\/(metiers|outils-recrutement|modeles-offres-emploi|fiches-de-poste|salaires|questions-entretien|modeles-emails-recrutement|mcp|documentation)(\/|$)/

// Language names are written in their own language, whatever the page locale.
const LANGUAGE_NAMES: Record<string, string> = { fr: 'Français', en: 'English' }

export default function HomeNav({ translations }: { translations: Record<string, string> }) {
  const footer = useTranslations('Home.footer')
  const t = useTranslations('Home.nav')
  const resources = useTranslations('Home.resources')
  const conversion = useTranslations('Conversion')
  const locale = useLocale()
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [lifted, setLifted] = useState(false)
  const [resourcesOpen, setResourcesOpen] = useState(false)
  const menuId = useId()
  const resourcesId = useId()
  const resourcesRef = useRef<HTMLLIElement>(null)
  const resourcesToggleRef = useRef<HTMLButtonElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    const close = () => setOpen(false)
    const onResize = () => window.innerWidth >= 1024 && close()
    const onPointerDown = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) close()
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    window.addEventListener('scroll', close, { passive: true })
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('scroll', close)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [open])

  // Desktop dropdown. It opens on click, not on hover, so it behaves the same with a mouse,
  // a keyboard and a touch screen. On mobile the same links live inside the menu.
  useEffect(() => {
    if (!resourcesOpen) return
    const close = () => setResourcesOpen(false)
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      close()
      resourcesToggleRef.current?.focus()
    }
    const onOutside = (e: Event) => {
      if (!resourcesRef.current?.contains(e.target as Node)) close()
    }
    const onResize = () => window.innerWidth < 1024 && close()
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    document.addEventListener('pointerdown', onOutside)
    document.addEventListener('focusin', onOutside)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('pointerdown', onOutside)
      document.removeEventListener('focusin', onOutside)
    }
  }, [resourcesOpen])

  // Past the hero the pill settles: a touch smaller, a touch heavier. It never hides, and
  // nothing moves while you read.
  useEffect(() => {
    const onScroll = () => setLifted(window.scrollY > 120)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const article = pathname.match(/^\/blog\/([^/]+)$/)?.[1]
  const translatedSlug = article && Object.hasOwn(translations, article) ? translations[article] : null
  const switchHref = (loc: string) => {
    // These sections only exist in French: the switch leads to the English home page.
    if (loc === 'en' && FRENCH_ONLY.test(pathname)) return '/en'
    const path = article && loc !== locale ? (translatedSlug ? `/blog/${translatedSlug}` : '/blog') : pathname
    return loc === 'en' ? (path === '/' ? '/en' : `/en${path}`) : path
  }

  const inResources = FRENCH_ONLY.test(pathname)
  const resourceList = (linkClass: string, onNavigate: () => void) =>
    resourceGroups.map(({ key, items }) => (
      <div key={key}>
        <p className="px-3 text-sm text-ink-faint">{resources(`groups.${key}`)}</p>
        <ul className="mt-1">
          {items.map((item) => {
            const href = resourceHref(item)
            const current = pathname === href || (item === 'mcp' && pathname === '/mcp')
            return (
              <li key={item}>
                <ResourceLink
                  resource={item}
                  onClick={onNavigate}
                  aria-current={current ? 'page' : undefined}
                  className={`flex items-center rounded-lg px-3 text-ink transition-colors duration-150 hover:bg-azure/[0.07] hover:text-azure-deep ${linkClass} ${
                    current ? 'bg-[#EEF4FF]' : ''
                  }`}
                >
                  {resources(`items.${item}`)}
                </ResourceLink>
              </li>
            )
          })}
        </ul>
      </div>
    ))
  const frenchOnly = locale !== 'fr' && <p className="px-3 text-sm text-ink-faint">{resources('frenchOnly')}</p>

  const localeSwitch = (
    <ul className="flex items-center gap-1 text-sm" aria-label={t('language')}>
      {routing.locales.map((loc) => (
        <li key={loc}>
          <a
            href={switchHref(loc)}
            data-native-navigation
            onClick={() => {
              document.cookie = `NEXT_LOCALE=${loc}; Path=/; Max-Age=31536000; SameSite=Lax`
            }}
            lang={loc}
            hrefLang={loc}
            aria-label={article && !translatedSlug && loc !== locale ? `Blog (${LANGUAGE_NAMES[loc]})` : LANGUAGE_NAMES[loc]}
            aria-current={loc === locale ? 'true' : undefined}
            className={`flex h-9 min-w-9 items-center justify-center rounded-lg px-1.5 uppercase transition-colors duration-150 ${
              loc === locale ? 'text-ink' : 'text-ink-faint hover:text-ink'
            }`}
          >
            {loc}
          </a>
        </li>
      ))}
    </ul>
  )

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-4 lg:top-5">
      <nav
        ref={navRef}
        aria-label={t('label')}
        data-lifted={lifted}
        className="group/nav relative mx-auto max-w-[1040px] rounded-[14px] bg-white shadow-[0_14px_34px_-20px_rgba(11,11,12,0.45)] motion-safe:transition-shadow motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0.16,1,0.3,1)] data-[lifted=true]:shadow-[0_18px_44px_-22px_rgba(12,109,248,0.5)]"
      >
        <div className="flex h-14 items-center justify-between pl-5 pr-2 motion-safe:transition-[height] motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0.16,1,0.3,1)] lg:grid lg:h-[60px] lg:grid-cols-[auto_1fr_auto] lg:gap-4 lg:pl-6 lg:pr-3 lg:group-data-[lifted=true]/nav:h-[54px]">
          <Link href="/" aria-label={t('home')} className="flex h-10 items-center text-ink" onClick={() => setOpen(false)}>
            <SeeklonWordmark className="h-[15px] w-auto" />
          </Link>

          <ul className="hidden items-center justify-center gap-1 lg:flex">
            {LINKS.map(({ key, href }) => {
              const current = pathname === href
              return (
                <li key={key}>
                  <Link
                    href={href}
                    aria-current={current ? 'page' : undefined}
                    className={`rounded-lg px-3.5 py-2 text-[15px] leading-none transition-colors duration-150 ${
                      current ? 'bg-[#EEF4FF] text-ink' : 'text-ink hover:bg-azure/[0.07] hover:text-azure-deep'
                    }`}
                  >
                    {key === 'product' ? footer('product') : t(key)}
                  </Link>
                </li>
              )
            })}
            <li ref={resourcesRef}>
              <button
                ref={resourcesToggleRef}
                type="button"
                aria-expanded={resourcesOpen}
                aria-controls={resourcesId}
                onClick={() => setResourcesOpen((v) => !v)}
                className={`flex items-center gap-1 rounded-lg px-3.5 py-2 text-[15px] leading-none transition-colors duration-150 ${
                  inResources || resourcesOpen ? 'bg-[#EEF4FF] text-ink' : 'text-ink hover:bg-azure/[0.07] hover:text-azure-deep'
                }`}
              >
                {resources('title')}
                <ChevronDown
                  aria-hidden="true"
                  strokeWidth={1.8}
                  className={`h-4 w-4 motion-safe:transition-transform motion-safe:duration-200 ${resourcesOpen ? 'rotate-180' : ''}`}
                />
              </button>
              <div
                id={resourcesId}
                hidden={!resourcesOpen}
                className="absolute inset-x-0 top-full mx-auto mt-2 w-[780px] rounded-[14px] bg-white p-5 shadow-[0_30px_60px_-30px_rgba(10,86,196,0.45)]"
              >
                <div className="grid grid-cols-3 gap-4">
                  {resourceList('min-h-10 py-2 text-[15px] leading-tight', () => setResourcesOpen(false))}
                </div>
                {frenchOnly && <div className="mt-4 border-t border-[#DDDBD5] pt-3">{frenchOnly}</div>}
              </div>
            </li>
          </ul>

          <div className="hidden items-center justify-end gap-3 lg:flex">
            {localeSwitch}
            <LoginLink placement="nav" className="whitespace-nowrap py-2.5 text-sm text-ink hover:text-azure-deep">
              {conversion('login')}
            </LoginLink>
            <SignupLink
              placement="nav"
              className="whitespace-nowrap rounded-[10px] bg-azure px-4 py-2.5 text-sm leading-none text-white transition-colors duration-150 hover:bg-azure-deep"
            >
              {conversion('signup')}
            </SignupLink>
          </div>

          <SignupLink
            placement="nav-mobile"
            aria-label={conversion('signup')}
            className="ml-auto mr-1 whitespace-nowrap rounded-[10px] bg-azure px-4 py-2.5 text-sm leading-none text-white transition-colors duration-150 hover:bg-azure-deep lg:hidden"
          >
            {conversion('signupShort')}
          </SignupLink>
          <button
            ref={toggleRef}
            type="button"
            className="relative flex h-11 w-11 items-center justify-center rounded-[10px] lg:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? t('closeMenu') : t('openMenu')}
            onClick={() => setOpen((v) => !v)}
          >
            <span
              aria-hidden="true"
              className={`absolute h-0.5 w-[22px] rounded-full bg-ink transition-transform duration-200 ${open ? 'rotate-45' : '-translate-y-1'}`}
            />
            <span
              aria-hidden="true"
              className={`absolute h-0.5 w-[22px] rounded-full bg-ink transition-transform duration-200 ${open ? '-rotate-45' : 'translate-y-1'}`}
            />
          </button>
        </div>

        <div id={menuId} hidden={!open} className="max-h-[calc(100dvh-5.5rem)] overflow-y-auto overscroll-contain border-t border-ink/[0.06] px-3 pb-4 pt-2 lg:hidden">
          <ul>
            {LINKS.map(({ key, href }) => (
              <li key={key}>
                <Link
                  href={href}
                  onClick={() => setOpen(false)}
                  aria-current={pathname === href ? 'page' : undefined}
                  className={`flex min-h-12 items-center rounded-[10px] px-3 text-lg text-ink transition-colors duration-150 hover:bg-azure/[0.07] ${
                    pathname === href ? 'bg-[#EEF4FF]' : ''
                  }`}
                >
                  {key === 'product' ? footer('product') : t(key)}
                </Link>
              </li>
            ))}
            <li>
              <details>
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between rounded-[10px] px-3 text-lg text-ink transition-colors duration-150 hover:bg-azure/[0.07] [&::-webkit-details-marker]:hidden [[open]>&>svg]:rotate-180">
                  {resources('title')}
                  <ChevronDown aria-hidden="true" strokeWidth={1.8} className="h-5 w-5 motion-safe:transition-transform motion-safe:duration-200" />
                </summary>
                <div className="space-y-4 pb-3 pt-2">
                  {resourceList('min-h-11 text-base', () => setOpen(false))}
                  {frenchOnly}
                </div>
              </details>
            </li>
          </ul>
          <div className="mt-2 flex flex-col border-t border-ink/[0.06] pt-2">
            <LoginLink placement="nav-mobile" className="flex min-h-12 items-center rounded-[10px] px-3 text-lg hover:bg-azure/[0.07]">
              {conversion('login')}
            </LoginLink>
            <DemoLink placement="nav-mobile" onClick={() => setOpen(false)} className="flex min-h-12 items-center rounded-[10px] px-3 text-lg hover:bg-azure/[0.07]">
              {conversion('demo')}
            </DemoLink>
          </div>
          <div className="mt-3 px-1">{localeSwitch}</div>
        </div>
      </nav>
    </header>
  )
}

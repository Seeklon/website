'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'

const skyLayers = ['base', 'far', 'near'] as const

// Keep the closing gradient behind the sky's content during page transitions.
// ClosingCta renders the same gradient in place until this measurement is available.
function placeDeep(host: HTMLElement) {
  const marker = host.querySelector<HTMLElement>('[data-sky-deep]')
  if (!marker) {
    delete host.dataset.deepHoisted
    return
  }

  const rect = marker.getBoundingClientRect()
  const styles = getComputedStyle(marker)
  const lead = parseFloat(styles.getPropertyValue('--deep-lead')) || 0
  host.style.setProperty('--deep-top', `${rect.top - host.getBoundingClientRect().top - lead}px`)
  host.style.setProperty('--deep-height', `${rect.height + lead}px`)
  host.style.setProperty('--deep-lead', styles.getPropertyValue('--deep-lead'))
  host.style.setProperty('--deep-full', styles.getPropertyValue('--deep-full'))
  host.dataset.deepHoisted = 'true'
}

export default function SkyBackground() {
  const stageRef = useRef<HTMLDivElement>(null)
  const pathname = usePathname()

  useEffect(() => {
    const host = stageRef.current?.parentElement
    if (!host) return

    placeDeep(host)
    if (typeof ResizeObserver === 'undefined') return

    const observer = new ResizeObserver(() => placeDeep(host))
    observer.observe(host)
    const marker = host.querySelector('[data-sky-deep]')
    if (marker) observer.observe(marker)
    return () => observer.disconnect()
  }, [pathname])

  return (
    <>
      <div aria-hidden="true" className="sky-deep" />
      <div ref={stageRef} aria-hidden="true" className="sky-stage">
        {skyLayers.map((layer) => (
          <picture key={layer} className={`sky-layer sky-${layer}`}>
            <source media="(max-width: 767px)" srcSet={`/sky/${layer}-mobile.webp`} />
            <img src={`/sky/${layer}-desktop.webp`} alt="" decoding="async" />
          </picture>
        ))}
      </div>
    </>
  )
}

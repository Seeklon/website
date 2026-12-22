'use client'

import { useRef, useState } from 'react'
import { useTranslations } from 'next-intl'
import { trackEvent } from '@/lib/analytics'

export default function CopyTemplate({ children }: { children: React.ReactNode }) {
  const block = useRef<HTMLPreElement>(null)
  const [status, setStatus] = useState('')
  const t = useTranslations('Blog')

  async function copy() {
    if (!block.current) return
    try {
      const text = block.current.textContent?.trim() ?? ''
      await navigator.clipboard.writeText(text)
      setStatus(t('copied'))
      // Our own published text: its first line tells which template was copied.
      trackEvent('template_copy', { template: text.split('\n')[0].slice(0, 90) })
    } catch {
      setStatus(t('manual'))
    }
  }

  return (
    <div className="not-prose my-6 rounded-2xl bg-azure-wash p-5 text-ink">
      <div className="mb-5 flex flex-wrap items-center gap-3 [@media(scripting:none)]:hidden">
        <button type="button" className="rounded-lg bg-azure-deep px-4 py-3 text-base text-white" onClick={copy}>
          {t('copy')}
        </button>
        <span role="status" className="text-sm">{status}</span>
      </div>
      <pre ref={block} className="whitespace-pre-wrap break-words text-base leading-relaxed [&_code]:font-grotesk">{children}</pre>
    </div>
  )
}

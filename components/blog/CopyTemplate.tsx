'use client'

import { useRef, useState } from 'react'
import { useTranslations } from 'next-intl'

export default function CopyTemplate({ children }: { children: React.ReactNode }) {
  const block = useRef<HTMLPreElement>(null)
  const [status, setStatus] = useState('')
  const t = useTranslations('Blog')

  async function copy() {
    if (!block.current) return
    try {
      await navigator.clipboard.writeText(block.current.textContent?.trim() ?? '')
      setStatus(t('copied'))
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

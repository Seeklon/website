'use client'

import { useRef, useState } from 'react'
import { trackEvent } from '@/lib/analytics'

// Reported as `mcp_copy`, the closest signal we have to « connecte le serveur »: the
// connection itself happens in the assistant, out of reach of the site's measurement.
export function McpCode({ item, label, children }: { item: 'endpoint' | 'config'; label: string; children: string }) {
  const block = useRef<HTMLElement>(null)
  const [status, setStatus] = useState('')

  async function copy() {
    try {
      await navigator.clipboard.writeText(children)
      setStatus('Copié.')
      trackEvent('mcp_copy', { item, method: 'button' })
    } catch {
      if (block.current) window.getSelection()?.selectAllChildren(block.current)
      setStatus('Texte sélectionné, copiez-le avec votre clavier.')
    }
  }

  return <div className="mt-3">
    <code ref={block} onCopy={() => trackEvent('mcp_copy', { item, method: 'selection' })}
      className="block overflow-x-auto whitespace-pre rounded-xl bg-[#0B0B0C] p-4 font-mono text-sm text-white">{children}</code>
    <div className="mt-3 flex flex-wrap items-center gap-3 [@media(scripting:none)]:hidden">
      <button type="button" onClick={copy} className="inline-flex min-h-11 items-center rounded-[10px] bg-azure-deep px-4 text-base text-white transition-colors duration-150 hover:bg-[#08459E]">{label}</button>
      <span role="status" className="text-sm text-ink-soft">{status}</span>
    </div>
  </div>
}

/** A machine-readable file: it has no page of its own, so opening it is an event. */
export function McpFile({ href, className, children }: { href: string; className: string; children: React.ReactNode }) {
  return <a href={href} className={className} onClick={() => trackEvent('mcp_file_open', { file: href })}>{children}</a>
}

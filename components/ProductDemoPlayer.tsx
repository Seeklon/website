'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { Play } from 'lucide-react'
import { productDemo } from '@/lib/product-demo'

type Props = { title: string; playLabel: string; watchLabel: string; playerNotice: string }

export default function ProductDemoPlayer({ title, playLabel, watchLabel, playerNotice }: Props) {
  const [playing, setPlaying] = useState(false)
  const playerRef = useRef<HTMLIFrameElement>(null)

  useEffect(() => {
    if (playing) playerRef.current?.focus()
  }, [playing])

  return (
    <figure>
      <div className="relative aspect-video min-h-[200px] overflow-hidden rounded-2xl bg-slate-900 shadow-xl ring-1 ring-slate-300">
        {playing ? (
          <iframe
            ref={playerRef}
            className="absolute inset-0 h-full w-full"
            src={`${productDemo.embedUrl}?autoplay=1&playsinline=1`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <a
            href={productDemo.watchUrl}
            aria-describedby="demo-player-notice"
            className="group absolute inset-0 grid place-items-center focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-azure-deep"
            onClick={(event) => {
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
              event.preventDefault()
              setPlaying(true)
            }}
          >
            <Image
              src={productDemo.thumbnailPath}
              alt=""
              width={1280}
              height={720}
              unoptimized
              className="absolute inset-0 h-full w-full object-contain"
            />
            <span className="relative inline-flex min-h-[52px] items-center gap-2 rounded-[10px] bg-azure-deep px-5 font-medium text-white shadow-lg group-hover:bg-[#08479F]">
              <Play aria-hidden="true" size={18} fill="currentColor" />
              {playLabel}
            </span>
          </a>
        )}
      </div>
      <figcaption className="mt-3 flex flex-wrap items-baseline justify-center gap-x-4 text-sm text-text-muted">
        <span id="demo-player-notice">{playerNotice}</span>
        <a href={productDemo.watchUrl} className="inline-flex min-h-11 items-center text-azure-deep underline underline-offset-4">
          {watchLabel}
        </a>
      </figcaption>
    </figure>
  )
}

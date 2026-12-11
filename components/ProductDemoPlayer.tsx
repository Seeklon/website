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
      <div className="relative aspect-video min-h-[200px] w-full overflow-hidden rounded-[12px] bg-ink">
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
            className="group absolute inset-0 grid place-items-center"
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
            <span className="sheen relative inline-flex h-[52px] items-center gap-2 overflow-hidden rounded-[10px] bg-azure px-6 text-base font-medium text-white transition-colors duration-150 group-hover:bg-azure-deep group-focus-visible:ring-2 group-focus-visible:ring-azure-deep group-focus-visible:ring-offset-2 md:px-8">
              <Play aria-hidden="true" size={18} fill="currentColor" />
              {playLabel}
            </span>
          </a>
        )}
      </div>
      <figcaption className="mt-3 flex flex-wrap items-baseline gap-x-4 px-2 text-[15px] text-ink-faint md:justify-center md:px-0">
        <span id="demo-player-notice">{playerNotice}</span>
        <a href={productDemo.watchUrl} className="inline-flex min-h-11 items-center text-azure-deep underline underline-offset-4 hover:text-ink">
          {watchLabel}
        </a>
      </figcaption>
    </figure>
  )
}

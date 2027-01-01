'use client'

import { useRef, useState } from 'react'

/** Vídeo em pé, já legendado. Só baixa quando a pessoa aperta o play, para não gastar a internet dela nem a hospedagem. */
export function VideoDoGuia() {
  const video = useRef<HTMLVideoElement>(null)
  const [tocou, setTocou] = useState(false)
  return (
    <div className="relative w-full max-w-[270px] lg:max-w-[320px]">
      <video
        ref={video}
        src="/emprego/video-guia.mp4"
        poster="/emprego/video-guia.webp"
        controls={tocou}
        playsInline
        preload="none"
        onPlay={() => setTocou(true)}
        aria-label="Vídeo do Erling Sriubas apresentando o guia Emprego com IA"
        className="aspect-[9/16] w-full rounded-3xl border border-[var(--border)] bg-black"
      />
      {!tocou && (
        <button type="button" onClick={() => void video.current?.play()} className="absolute inset-0 flex cursor-pointer flex-col items-center justify-start rounded-3xl pt-[80%]">
          <span className="flex size-[4.5rem] items-center justify-center rounded-full bg-[var(--accent)] shadow-[0_8px_30px_rgba(0,0,0,.6)]">
            <svg viewBox="0 0 24 24" className="ml-1 size-10 fill-[var(--on-accent)]" aria-hidden="true"><path d="M6 3.5v17l15-8.5z" /></svg>
          </span>
          <span className="mt-3 rounded-full bg-black/80 px-4 py-1.5 font-bold text-white">Ver o vídeo, 1 minuto</span>
        </button>
      )}
    </div>
  )
}

/** Vídeo em pé, já legendado. Só baixa quando a pessoa aperta o play, para não gastar a internet dela nem a hospedagem. */
export function VideoDoGuia() {
  return (
    <video
      src="/emprego/video-guia.mp4"
      poster="/emprego/video-guia.webp"
      controls
      playsInline
      preload="none"
      aria-label="Vídeo do Erling Sriubas apresentando o guia Emprego com IA"
      className="aspect-[9/16] w-full max-w-[340px] rounded-3xl border border-[var(--border)] bg-black"
    />
  )
}

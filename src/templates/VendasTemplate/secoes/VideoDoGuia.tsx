import Image from 'next/image'
import type { VendasTemplateProps } from '../VendasTemplate.types'

/** Com vídeo, o player. Sem vídeo, só a arte, sem botão que não toca nada. */
export function VideoDoGuia({ videoUrl, emPe = false }: Pick<VendasTemplateProps, 'videoUrl'> & { emPe?: boolean }) {
  const moldura = `relative w-full overflow-hidden rounded-3xl border border-[var(--border)] ${emPe ? 'aspect-[9/14] max-h-[560px]' : 'aspect-video'}`
  if (videoUrl) {
    return (
      <div className={`${moldura} bg-black`}>
        <iframe
          src={videoUrl}
          title="Vídeo do Erling Sriubas explicando o guia Emprego com IA"
          className="h-full w-full"
          loading="lazy"
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        />
      </div>
    )
  }
  return (
    <div className={moldura}>
      <Image
        src="/emprego/fissura-capa.webp"
        alt="Ilustração: uma fissura luminosa separa a fila de quem espera da pessoa que atravessa para o lado das oportunidades"
        fill
        sizes="(min-width: 1024px) 340px, 100vw"
        className="object-cover object-[center_62%]"
      />
    </div>
  )
}

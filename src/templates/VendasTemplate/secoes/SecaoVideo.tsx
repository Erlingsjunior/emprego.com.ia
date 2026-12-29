import type { VendasTemplateProps } from '../VendasTemplate.types'
import { BotaoComprar } from './BotaoComprar'
import { VideoDoGuia } from './VideoDoGuia'
import { estilos as s } from '../VendasTemplate.styles'

export function SecaoVideo({ linkCompleta, videoUrl }: Pick<VendasTemplateProps, 'linkCompleta' | 'videoUrl'>) {
  return (
    <section id="video" className="mx-auto max-w-5xl scroll-mt-6 px-5 pb-16">
      <h2 className={s.titulo}>2 minutos de vídeo. Depois você decide.</h2>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-[var(--dim)]">
        Sem enrolação: a fissura que está se abrindo no mercado, por que você chega tarde nas vagas e como o agente vira esse jogo. É o mesmo sistema que roda
        na busca do próprio Erling — não é teoria de palco.
      </p>
      <div className="mx-auto mt-8 max-w-3xl">
        <VideoDoGuia videoUrl={videoUrl} />
      </div>
      <div className="mt-8 flex justify-center">
        <BotaoComprar href={linkCompleta}>QUERO MONTAR O MEU AGENTE →</BotaoComprar>
      </div>
    </section>
  )
}

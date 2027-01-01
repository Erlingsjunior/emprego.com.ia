import type { VendasTemplateProps } from '../VendasTemplate.types'
import { BotaoComprar } from './BotaoComprar'
import { Preco } from './Preco'
import { VideoDoGuia } from './VideoDoGuia'

export function Topo({ linkCompra }: VendasTemplateProps) {
  return (
    <section className="mx-auto grid max-w-5xl gap-x-12 px-5 pt-7 pb-12 lg:grid-cols-[1.2fr_0.8fr] lg:pt-14">
      <div className="lg:self-end">
        <h1 className="text-[1.75rem] leading-[1.1] font-black tracking-tight sm:text-5xl">
          <span className="block">A IA não vai tirar seu emprego.</span>
          <span className="block text-[var(--accent)]">Quem usa IA vai.</span>
        </h1>
        <p className="mt-3 max-w-xl leading-relaxed text-[var(--dim)] sm:text-lg">
          Monte um agente de IA que procura vagas nos posts do LinkedIn e deixa seu currículo pronto para cada uma. Sem programar.
        </p>
      </div>
      <div className="mt-6 flex justify-center lg:row-span-2 lg:mt-0">
        <VideoDoGuia />
      </div>
      <div className="mt-6 lg:mt-8">
        <p className="text-4xl font-black tracking-tight"><Preco /></p>
        <p className="mt-2 leading-relaxed">Guia em PDF com 49 páginas e 6 prompts preenchidos com a sua carreira. Você paga uma vez só.</p>
        <div className="mt-5"><BotaoComprar href={linkCompra}>QUERO O GUIA →</BotaoComprar></div>
        <p className="mt-3 text-sm font-semibold text-[var(--dim)]">Pagou, chegou no e-mail. Não serviu, devolvemos em até 7 dias.</p>
      </div>
    </section>
  )
}

import type { VendasTemplateProps } from '../VendasTemplate.types'
import { BotaoComprar } from './BotaoComprar'
import { Preco } from './Preco'

export function Fecho({ linkCompra }: Pick<VendasTemplateProps, 'linkCompra'>) {
  return (
    <section className="mx-auto max-w-5xl px-5 py-20 text-center">
      <h2 className="mx-auto max-w-3xl text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl">
        A próxima vaga boa vai ser postada hoje. <span className="text-[var(--accent)]">Você vai ser o primeiro — ou nem vai ver?</span>
      </h2>
      <div className="mt-10 flex justify-center">
        <BotaoComprar href={linkCompra}>QUERO SER O PRIMEIRO A APLICAR →</BotaoComprar>
      </div>
      <p className="mx-auto mt-5 max-w-xl leading-relaxed text-[var(--dim)]">
        Por menos que um lanche, você monta seu agente de vagas — e tem 7 dias de garantia pra testar com o guia na mão.
      </p>
      <p className="mt-3 text-sm font-bold text-[var(--accent)]"><Preco /> · Pix · liberação imediata · garantia de 7 dias</p>
    </section>
  )
}

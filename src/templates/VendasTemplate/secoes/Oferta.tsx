import type { VendasTemplateProps } from '../VendasTemplate.types'
import { Confianca } from './Confianca'
import { CondicaoDoPreco, Preco } from './Preco'
import { estilos as s } from '../VendasTemplate.styles'

export function Oferta({ linkCompra }: Pick<VendasTemplateProps, 'linkCompra'>) {
  return (
    <section className="mx-auto max-w-5xl scroll-mt-6 px-5 py-16" id="oferta">
      <h2 className={s.titulo}>Um pacote só. Nenhuma pegadinha.</h2>
      <p className="mt-4 max-w-3xl text-lg text-[var(--dim)]">
        Pagamento único via Pix, rápido e direto — sem assinatura, sem cobrança escondida, sem upsell surpresa. Confirmou, o PDF vai para o seu e-mail na hora.
        E você decide sem risco: <strong className="text-[var(--text)]">garantia de 7 dias</strong>. Se o guia não for pra você, peça o reembolso e pronto. O
        risco é nosso, não seu.
      </p>
      <div className="mt-6">
        <Confianca />
      </div>
      <div className="relative mt-10 rounded-3xl border-2 border-[var(--accent)] bg-[#101f0c] p-7">
        <p className="absolute -top-3.5 left-6 rounded-full bg-[var(--accent)] px-3 py-1 text-xs font-black text-[var(--on-accent)]">TUDO INCLUÍDO</p>
        <h3 className="text-xl font-black">Guia completo + prompts prontos</h3>
        <p className="mt-4 text-[2.1rem] font-black tracking-tight sm:text-5xl"><Preco /></p>
        <CondicaoDoPreco />
        <p className="mt-1 text-sm text-[var(--dim)]">pagamento único · menos de R$ 1 por dia no primeiro mês</p>
        <ul className="mt-6 grid gap-3 leading-relaxed sm:grid-cols-2">
          <li>✓ Guia completo em PDF, passo a passo explicado pra leigo</li>
          <li>
            ✓ <strong>Os 6 prompts já preenchidos pra você:</strong> responda algumas perguntas sobre sua carreira e o que você busca
          </li>
          <li>✓ Eles saem com seu cargo, habilidades, pretensão e critério — prontos pra colar no Muse e soltar o agente</li>
          <li>✓ Prompt da enquete profunda: o Muse te entrevista a fundo e reajusta seu LinkedIn e seu currículo com seus dados</li>
          <li>✓ Prompt do agente monitor de posts de recrutadores</li>
          <li>✓ Prompts de currículo por vaga e mensagens humanas</li>
          <li>✓ Modelo da lista diária das 21h</li>
          <li>✓ Bônus: checklist de ativação em 30 minutos</li>
          <li>✓ Garantia de 7 dias com reembolso total</li>
        </ul>
        <a
          href={linkCompra}
          className="mt-8 block w-full text-center rounded-2xl bg-[var(--accent)] px-6 py-4 text-lg font-black text-[var(--on-accent)] shadow-[0_10px_36px_rgba(163,230,53,0.35)] active:scale-[0.98]"
        >
          QUERO TUDO POR <Preco /> →
        </a>
      </div>
    </section>
  )
}

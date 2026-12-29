import type { VendasTemplateProps } from '../VendasTemplate.types'
import { Confianca } from './Confianca'
import { estilos as s } from '../VendasTemplate.styles'

export function Oferta({ linkCompleta, linkNormal }: Pick<VendasTemplateProps, 'linkCompleta' | 'linkNormal'>) {
  return (
    <section className="mx-auto max-w-5xl scroll-mt-6 px-5 py-16" id="oferta">
      <h2 className={s.titulo}>Dois preços. Nenhuma pegadinha.</h2>
      <p className="mt-4 max-w-3xl text-lg text-[var(--dim)]">
        Pagamento único via Pix, rápido e direto — sem assinatura, sem cobrança escondida, sem upsell surpresa. Confirmou, o PDF vai para o seu e-mail na hora.
        E você decide sem risco: <strong className="text-[var(--text)]">garantia de 7 dias</strong>. Se o guia não for pra você, peça o reembolso e pronto. O
        risco é nosso, não seu.
      </p>
      <div className="mt-6">
        <Confianca />
      </div>
      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        <div className="flex flex-col rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-7">
          <h3 className="text-xl font-black">Versão normal — o guia completo</h3>
          <p className="mt-4 text-5xl font-black tracking-tight">R$ 19,90</p>
          <p className="mt-1 text-sm text-[var(--dim)]">pagamento único via Pix · menos de R$ 0,66 por dia no primeiro mês</p>
          <ul className="mt-6 flex-1 space-y-3 leading-relaxed text-[var(--dim)]">
            <li>✓ Guia completo em PDF, passo a passo explicado pra leigo</li>
            <li>✓ Prompt da enquete profunda: o Muse te entrevista a fundo e reajusta seu LinkedIn e seu currículo com seus dados</li>
            <li>✓ Prompt de ajuste do LinkedIn pra ser encontrado</li>
            <li>✓ Prompt do agente monitor de posts de recrutadores</li>
            <li>✓ Prompts de currículo por vaga e mensagens humanas</li>
            <li>✓ Modelo da lista diária das 21h</li>
            <li>✓ Bônus: checklist dos primeiros 30 minutos</li>
            <li>✓ Garantia de 7 dias com reembolso total</li>
          </ul>
          <a href={linkNormal} className="mt-8 block w-full text-center rounded-2xl bg-[#166534] px-6 py-4 text-lg font-black text-white active:scale-[0.98]">
            QUERO SÓ O GUIA — R$ 19,90
          </a>
        </div>
        <div className="relative flex flex-col rounded-3xl border-2 border-[var(--accent)] bg-[#101f0c] p-7">
          <p className="absolute -top-3.5 left-6 rounded-full bg-[var(--accent)] px-3 py-1 text-xs font-black text-[var(--on-accent)]">
            RECOMENDADA · SÓ +R$ 4,99
          </p>
          <h3 className="text-xl font-black">Versão completa — guia + prompts prontos</h3>
          <p className="mt-4 text-5xl font-black tracking-tight">R$ 24,89</p>
          <p className="mt-1 text-sm text-[var(--dim)]">R$ 19,90 do guia + R$ 4,99 pra não adaptar nada na mão</p>
          <ul className="mt-6 flex-1 space-y-3 leading-relaxed">
            <li>
              ✓ <strong>Tudo da versão normal</strong>, sem tirar nada
            </li>
            <li>
              ✓ <strong>Os 6 prompts já preenchidos pra você:</strong> responda algumas perguntas sobre sua carreira e o que você busca
            </li>
            <li>✓ Eles saem com seu cargo, habilidades, pretensão e critério — prontos pra colar no Muse e soltar o agente</li>
            <li>✓ Zero adaptação manual, zero campo em branco, zero erro de modelo</li>
            <li>✓ Bônus: checklist dos primeiros 30 minutos + garantia de 7 dias</li>
          </ul>
          <a
            href={linkCompleta}
            className="mt-8 block w-full text-center rounded-2xl bg-[var(--accent)] px-6 py-4 text-lg font-black text-[var(--on-accent)] shadow-[0_10px_36px_rgba(163,230,53,0.35)] active:scale-[0.98]"
          >
            QUERO GUIA + PROMPTS PRONTOS →
          </a>
        </div>
      </div>
    </section>
  )
}

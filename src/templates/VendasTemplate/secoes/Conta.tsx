import type { VendasTemplateProps } from '../VendasTemplate.types'
import { BotaoComprar } from './BotaoComprar'
import { estilos as s } from '../VendasTemplate.styles'
import { Preco } from './Preco'

export function Conta({ linkCompra }: Pick<VendasTemplateProps, 'linkCompra'>) {
  return (
    <section className="border-y border-[var(--accent)]/40 bg-[#0c1a08]">
      <div className="mx-auto max-w-5xl px-5 py-16">
        <h2 className={s.titulo}>Faça a conta: é barato pra sua necessidade</h2>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-[var(--dim)]">
          Não compare com “um PDF”. Compare com o custo de continuar chegando tarde: cada semana a mais sem emprego custa um pedaço do seu salário, suas contas
          atrasando e sua paz indo embora. O guia custa uma vez só — menos que um lanche — e trabalha por você todos os dias.
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {[
            ['Menos de R$ 1 por dia', 'É o preço dividido por 30 dias de agente vigiando o LinkedIn por você, a cada 10 minutos.'],
            ['1 vaga vista a tempo', 'Se o sistema te colocar na frente da fila uma única vez, numa vaga do seu salário, ele se pagou centenas de vezes.'],
            ['Já vem pronto', 'Os prompts já vêm preenchidos com sua carreira. Você não adapta nada: copia, cola e solta o agente.'],
          ].map(([title, body]) => (
            <div key={title} className="rounded-2xl bg-[#101f0c] p-6">
              <h3 className="text-2xl font-black text-[var(--accent)]">{title}</h3>
              <p className="mt-2 leading-relaxed text-[var(--dim)]">{body}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 rounded-3xl border border-[var(--border)] bg-[#0a1c2e] p-6 sm:p-8">
          <h3 className="text-xl font-black">Tudo que você recebe, sem letra miúda</h3>
          <ul className="mt-4 grid gap-3 leading-relaxed text-[var(--dim)] sm:grid-cols-2">
            <li>
              ✓ <strong className="text-[var(--text)]">PDF completo e explicado</strong>, capítulo por capítulo, pra leigo montar sozinho
            </li>
            <li>
              ✓ <strong className="text-[var(--text)]">Prompt do agente monitor</strong> de 10 em 10 minutos, pronto pra colar no Muse
            </li>
            <li>
              ✓ <strong className="text-[var(--text)]">Prompt da enquete profunda</strong>: o Muse te entrevista, você responde bem e ele reajusta seu LinkedIn
              e seu currículo
            </li>
            <li>✓ Prompt Mestre, LinkedIn, currículo, mensagens e lista diária</li>
            <li>✓ Checklist de ativação do agente em 30 minutos</li>
            <li>✓ Liberação automática após o Pix: o PDF chega no seu e-mail em instantes</li>
            <li>
              ✓ <strong className="text-[var(--text)]">Garantia de 7 dias</strong>: não serviu pra você, reembolso total
            </li>
          </ul>
          <p className="mt-5 leading-relaxed">
            O risco de testar é <Preco /> — com garantia de reembolso. <strong>O risco de não testar é continuar no fim da fila, vaga após vaga.</strong> Qual
            dos dois riscos você prefere correr?
          </p>
          <div className="mt-6">
            <BotaoComprar href={linkCompra}>POR <Preco />, QUERO O MEU →</BotaoComprar>
          </div>
        </div>
      </div>
    </section>
  )
}

import { estilos as s } from '../VendasTemplate.styles'
import { Preco } from './Preco'

export function Conta() {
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
        <p className="mt-8 max-w-3xl text-lg leading-relaxed">
          O risco de testar é <Preco />, com garantia de reembolso. <strong>O risco de não testar é continuar no fim da fila, vaga após vaga.</strong>
        </p>
      </div>
    </section>
  )
}

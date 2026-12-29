import type { VendasTemplateProps } from '../VendasTemplate.types'
import { BotaoComprar } from './BotaoComprar'
import { CelularExemplo } from './CelularExemplo'

export function Abertura({ linkCompleta }: Pick<VendasTemplateProps, 'linkCompleta'>) {
  return (
    <section className="mx-auto max-w-5xl px-5 pb-16 pt-10 sm:pt-14">
      <div className="grid items-center gap-12 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <p className="inline-block rounded-full border border-[var(--accent)]/50 bg-[#101f0c] px-3 py-1 text-xs font-black text-[var(--accent)]">
            ✅ A SOLUÇÃO — VEJA, CONFIRA E DECIDA SEM PRESSÃO
          </p>
          <h1 className="mt-5 text-[2rem] font-black leading-[1.05] tracking-tight sm:text-5xl">
            Dá pra virar esse jogo por <span className="text-[var(--accent)]">R$ 19,90.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-[var(--dim)]">
            Um guia passo a passo pra você montar, em cerca de 30 minutos, seu agente de IA no Muse: ele vigia o LinkedIn a cada 10 minutos, detecta o post do
            recrutador e <strong className="text-[var(--text)]">aplica primeiro, por você</strong> — com currículo ajustado pra vaga. Sem programar. Sem ficar
            grudado no celular. Sem depender da sorte de abrir o aplicativo na hora certa.
          </p>

          <div className="mt-7 grid max-w-xl gap-3 sm:grid-cols-3">
            {[
              ['R$ 19,90', 'guia completo, pagamento único, sem assinatura'],
              ['+ R$ 4,99', 'prompts já preenchidos com a sua carreira'],
              ['7 dias', 'de garantia: não serviu, reembolso total'],
            ].map(([big, small]) => (
              <div key={big} className="rounded-2xl border border-[var(--accent)]/40 bg-[#101f0c] p-4">
                <p className="text-xl font-black text-[var(--accent)]">{big}</p>
                <p className="mt-1 text-sm leading-snug text-[var(--dim)]">{small}</p>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <BotaoComprar href={linkCompleta}>QUERO SER O PRIMEIRO A APLICAR →</BotaoComprar>
            <p className="mt-3 text-sm font-bold text-[var(--accent)]">Pix rápido · liberação imediata · garantia de 7 dias</p>
            <p className="mt-5 max-w-xl leading-relaxed text-[var(--dim)]">
              Quem ensina: <strong className="text-[var(--text)]">Erling Sriubas</strong> — tech lead com 10+ anos levando produto do desenvolvimento à produção
              (React 8+ · TypeScript 6+ · Next 5+ · Mobile 4+), pioneiro de design system no Brasil, Bosch · Delta Energia · Unimed · 99. Tem 3 aplicativos
              próprios, constrói chatbots de IA e escreveu 3 livros, incluindo <em>Fissura</em> e o Tratado da Consciência Real. O sistema abaixo é o mesmo que
              roda na busca dele.
            </p>
            <p className="mt-3 text-sm font-semibold text-[var(--dim)]">
              Role e confira tudo antes de pagar: como funciona, prévia real do guia, quem é o autor e o preço fechado. Se não fizer sentido, você não perde
              nada — e ainda sai entendendo o jogo.
            </p>
          </div>
        </div>
        <CelularExemplo />
      </div>
    </section>
  )
}

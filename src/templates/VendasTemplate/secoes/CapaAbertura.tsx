import Image from 'next/image'
import type { VendasTemplateProps } from '../VendasTemplate.types'
import { BotaoComprar } from './BotaoComprar'
import { ArteDaCapa } from './ArteDaCapa'
import { Preco } from './Preco'

/** Cada item fica inteiro na linha: o texto quebra só entre um e outro. */
function ItensEmLinha({ itens, forte = false }: { itens: string[]; forte?: boolean }) {
  return (
    <ul className={`mt-2 flex flex-wrap gap-1.5 text-[13px] ${forte ? 'font-bold text-white' : ''}`}>
      {itens.map((item) => (
        <li key={item} className="whitespace-nowrap rounded-full border border-white/20 px-2.5 py-0.5">{item}</li>
      ))}
    </ul>
  )
}

export function CapaAbertura({ linkCompra }: Pick<VendasTemplateProps, 'linkCompra'>) {
  return (
    <section className="relative overflow-hidden">
      <Image
        src="/emprego/fissura-capa.webp"
        width={1024}
        height={1536}
        sizes="(min-width: 1024px) 50vw, 100vw"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-[center_58%] opacity-50"
      />
      <span className="absolute inset-0 bg-gradient-to-b from-[#04120a]/92 via-[#06121f]/78 to-[var(--bg)]" aria-hidden="true" />
      <div className="relative mx-auto max-w-5xl px-5 pb-12 pt-8">
        <div className="grid items-start gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:pt-4">
          <div>
            <p className="inline-block rounded-full bg-[#166534] px-3.5 py-1.5 text-xs font-black tracking-wide text-white">
              ⏰ 30 SEGUNDOS QUE PODEM MUDAR SUA BUSCA
            </p>
            <h1 className="mt-5 text-[2rem] font-black leading-[1.05] tracking-tight sm:text-5xl">
              <span className="block">A IA não vai tirar seu emprego.</span>
              <span className="mt-3 inline-block whitespace-nowrap rounded-xl bg-[var(--accent)] px-3 py-1.5 text-[clamp(1.9rem,8.5vw,3.5rem)] leading-[1.05] text-[var(--on-accent)] shadow-[0_12px_40px_rgba(163,230,53,0.45)]">
                Quem usa IA vai.
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#d7e6f5]">
              Neste exato momento, um recrutador pode estar postando <strong className="text-[var(--accent)]">a vaga dos seus sonhos</strong> na sua área no
              feed do LinkedIn. Quem usa IA aplica em minutos. Você, do jeito comum, só descobre horas depois —{' '}
              <strong className="text-white">quando a fila já andou sem você.</strong>
            </p>

            <div className="mt-7 rounded-3xl border border-[var(--accent)]/40 bg-black/45 p-5 backdrop-blur sm:p-6">
              <h2 className="font-black text-[var(--accent)]">É assim que a vaga boa escapa de você, todo dia:</h2>
              <ol className="mt-4 space-y-3.5">
                {[
                  {
                    time: '09:02',
                    cor: 'bg-[#a3e635] text-[#14250a]',
                    body: 'O recrutador posta no feed — não na aba Vagas. Janela aberta: quem aplica agora é lido.',
                  },
                  {
                    time: '09:17',
                    cor: 'bg-[#facc15] text-[#2a1e02]',
                    body: 'A galera começa a ver. Os currículos chegam, a caixa enche — quem tem agente de IA já aplicou.',
                  },
                  {
                    time: '11:00',
                    cor: 'bg-[#fb923c] text-[#2b1402]',
                    body: 'Já tá tarde: mais de 100 currículos na caixa dele. A triagem começa pelos primeiros — e os primeiros são lidos.',
                  },
                  {
                    time: 'À noite',
                    cor: 'bg-[#dc2626] text-white',
                    body: 'Você encontra a vaga, capricha no currículo… e nunca será visto. A fila já foi lida sem você.',
                  },
                ].map((step) => (
                  <li key={step.time} className="flex items-start gap-3.5">
                    <span className={`w-[4.5rem] shrink-0 rounded-full px-2 py-1 text-center font-mono text-sm font-black ${step.cor}`}>{step.time}</span>
                    <span className="leading-relaxed text-[#d7e6f5]">{step.body}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-5 border-t border-white/15 pt-4 font-bold leading-relaxed">
                Não foi seu currículo. Não foi sua experiência. <span className="text-[var(--accent)]">Foi o relógio</span> — e ele joga contra você de novo
                amanhã.
              </p>
            </div>

            <div className="mt-7 space-y-3 text-[1.05rem] font-semibold leading-relaxed">
              <p>✕ A aba Vagas é o fim da fila: quando você vê a vaga lá, a triagem já começou.</p>
              <p>✕ Nenhum humano vigia o LinkedIn a cada 10 minutos, o dia inteiro. Um agente de IA, sim.</p>
              <p>✕ A fissura já abriu: de um lado, quem domina IA; do outro, quem ficou de fora sem perceber.</p>
            </div>

            <p className="mt-7 max-w-xl text-lg leading-relaxed text-[#d7e6f5]">
              A boa notícia: sair do fim da fila não exige saber programar — e custa menos que um lanche. Na próxima página você vê o sistema inteiro, a prévia
              do guia e o preço fechado. <strong className="text-white">Decide com tudo na mesa, sem letra miúda.</strong>
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <BotaoComprar href="/emprego/guia">QUERO SAIR DO FIM DA FILA →</BotaoComprar>
              <a
                href={linkCompra}
                className="block w-full text-center rounded-2xl border-2 border-[var(--accent)] bg-black/35 px-6 py-4 text-lg font-black text-[var(--accent)] backdrop-blur transition active:scale-[0.98] sm:w-auto sm:px-8"
              >
                Já decidi · quero por <Preco />
              </a>
            </div>
            <p className="mt-4 text-sm font-semibold text-[#9db8d2]">
              Sem compromisso: a página seguinte mostra como funciona, quem ensina, a prévia real do guia e o preço. Você só paga se fizer sentido pra você.
            </p>
          </div>

          <div className="mx-auto w-full max-w-[340px]">
            <ArteDaCapa />
            <div className="mt-4 rounded-2xl border border-white/20 bg-black/45 p-4 text-sm leading-relaxed text-[#d7e6f5] backdrop-blur">
              <p className="text-base font-black leading-snug text-white">
                <span className="block">A IA não vai tirar seu emprego.</span>
                <span className="mt-1.5 inline-block whitespace-nowrap rounded-md bg-[var(--accent)] px-2 py-0.5 text-[var(--on-accent)]">Quem usa IA vai.</span>
              </p>
              <p className="mt-3">
                <strong className="text-white">Erling Sriubas</strong>, tech lead, com experiência em design system.
              </p>
              <ItensEmLinha itens={['Bosch', 'Delta Energia', 'Unimed', '99']} />
              <ItensEmLinha forte itens={['React 8+', 'TypeScript 8+', 'Next 8+', 'Mobile 8+', '3 livros escritos', '3 aplicativos próprios', 'Chatbots de IA']} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

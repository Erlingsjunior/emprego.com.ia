import type { VendasTemplateProps } from '../VendasTemplate.types'
import { BotaoComprar } from './BotaoComprar'
import { estilos as s } from '../VendasTemplate.styles'

export function Autor({ linkCompleta }: Pick<VendasTemplateProps, 'linkCompleta'>) {
  return (
    <section id="autor" className="scroll-mt-6 border-y border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto max-w-5xl px-5 py-16">
        <h2 className={s.titulo}>QUEM É ERLING — os números que validam quem ensina</h2>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[var(--dim)]">
          Não é guru de palco vendendo teoria. É quem há mais de uma década leva produto do desenvolvimento à produção — web, mobile, design system, chatbots de
          IA e produto digital próprio —, lidera time e usa o método deste guia na própria busca. O currículo, sem maquiagem:
        </p>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-5">
          {[
            ['10+', 'anos de produção'],
            ['8+', 'anos de React'],
            ['6+', 'anos de TypeScript'],
            ['5+', 'anos de Next.js'],
            ['4+', 'anos de mobile (React Native)'],
          ].map(([big, small]) => (
            <div key={small} className="rounded-2xl border border-[var(--accent)]/40 bg-[#101f0c] p-4 text-center">
              <p className="text-3xl font-black text-[var(--accent)]">{big}</p>
              <p className="mt-1 text-sm font-semibold leading-snug text-[var(--dim)]">{small}</p>
            </div>
          ))}
        </div>

        <div className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[
            ['3', 'livros escritos', 'Horror, fantasy, sci-fi e ensaio — incluindo Fissura e o Tratado da Consciência Real.'],
            ['3', 'aplicativos próprios', 'Boraí, Tagged/appTagg e Karmika: produtos dele, pensados e construídos por ele.'],
            ['IA', 'chatbots de verdade', 'BotAí e agentes com IA no centro do produto — automação como ferramenta de trabalho, não moda.'],
            ['Dev → produção', 'produto completo', 'Arquitetura, design system, web, mobile, IA e lançamento: ele entrega o ciclo inteiro, não só a tela.'],
          ].map(([big, small, body]) => (
            <div key={small} className="rounded-2xl bg-[#0a1c2e] p-5">
              <p className="text-2xl font-black text-[var(--accent)]">{big}</p>
              <p className="mt-0.5 font-black">{small}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--dim)]">{body}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {[
            [
              'Delta Energia',
              'Tech lead / coordenador frontend: a frente que traduz negócio em produto, contra APIs reais, em produção. Quem já liderou sabe como o outro lado contrata.',
            ],
            ['Bosch', 'Design system, BFF e IoT numa multinacional alemã. A POC que ele ajudou a construir ajudou a fechar o Eldorado.'],
            ['Unimed', '84 componentes de design system entregues em 16 dias. Velocidade com padrão — o mesmo princípio do agente deste guia.'],
            ['99 / Didi', 'Sistema de onboarding rápido na venda pra Didi: entrar, cadastrar e operar sem fricção. Simplicidade que funciona sob pressão.'],
          ].map(([company, body]) => (
            <div key={company} className="rounded-2xl bg-[#0a1c2e] p-5">
              <h3 className="text-lg font-black text-[var(--blue-bright)]">{company}</h3>
              <p className="mt-1.5 leading-relaxed text-[var(--dim)]">{body}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 max-w-3xl space-y-4 text-lg leading-relaxed text-[var(--dim)]">
          <p>
            <strong className="text-[var(--text)]">Erling Sriubas</strong> foi um dos primeiros a implementar{' '}
            <strong className="text-[var(--text)]">design system no Brasil</strong> — quando isso ainda era conversa de conferência gringa, ele já estava
            entregando. São <strong className="text-[var(--text)]">8+ anos de React, 6+ de TypeScript, 5+ de Next.js e 4+ de mobile</strong>, sempre levando
            produto do desenvolvimento à produção. Hoje é pós-graduando em{' '}
            <strong className="text-[var(--text)]">Engenharia de IA Aplicada na Anhanguera</strong> e constrói na{' '}
            <strong className="text-[var(--text)]">T.I.Sunami</strong>, sua venture AI-first:{' '}
            <strong className="text-[var(--text)]">3 aplicativos próprios</strong> — <strong className="text-[var(--text)]">Boraí</strong> (concierge premium
            para viajantes), <strong className="text-[var(--text)]">Tagged/appTagg</strong> (tecnologia cívica) e{' '}
            <strong className="text-[var(--text)]">Karmika</strong> — além do <strong className="text-[var(--text)]">BotAí</strong>, de chatbots de IA. Também
            faz jogos e já escreveu <strong className="text-[var(--text)]">3 livros</strong>.
          </p>
          <p>
            No livro <strong className="text-[var(--text)]">Fissura</strong>, um mundo é separado do outro por uma barreira física, com IA e tecnologia dos dois
            lados sem se tocar. No nosso mundo, a barreira que está se formando é <strong className="text-[var(--text)]">intelectual e digital</strong>: de um
            lado, quem domina IA; do outro, quem ficou de fora — e só percebe quando a vaga some. Erling escreveu essa história antes de ela acontecer. Este
            guia é o mapa para você atravessar para o lado certo.
          </p>
          <p>
            É também autor do <strong className="text-[var(--text)]">Tratado da Consciência Real</strong>, publicado no{' '}
            <a href="https://apptagged.com/manifesto/" target="_blank" rel="noreferrer" className="font-bold text-[var(--blue-bright)] underline">
              apptagged.com
            </a>
            : pensar, testemunhar e agir para existir com peso. É a mesma ideia aplicada à sua recolocação — não basta existir no LinkedIn, você precisa
            aparecer com peso, na hora certa, na frente da fila.
          </p>
          <p>
            É esse <strong className="text-[var(--text)]">conhecimento digital completo</strong> — código, design system, mobile, IA, chatbots, produto próprio,
            livro e conteúdo — que está por trás do guia. Quem já construiu o produto inteiro enxerga o mercado inteiro: como a vaga nasce, como o recrutador
            lê, como a automação entra e onde você precisa aparecer para ser visto.
          </p>
          <p>
            Este guia não nasceu de teoria. Nasceu da prática: o mesmo sistema descrito aqui é o que roda na busca dele — agente monitorando posts, aplicando
            primeiro, currículo ajustado por vaga e lista organizada todo dia. Conhecimento testado na própria pele, empacotado passo a passo pra você montar o
            seu em cerca de 30 minutos, sem precisar ser da área de tecnologia.
          </p>
        </div>
        <div className="mt-10 rounded-3xl border border-[var(--accent)]/40 bg-[#101f0c] p-6 sm:p-8">
          <h3 className="text-2xl font-black tracking-tight">Por que esse histórico valida ensinar IA + mercado</h3>
          <div className="mt-5 grid gap-5 sm:grid-cols-3">
            <div>
              <p className="font-black text-[var(--accent)]">1. Ele sabe como o outro lado contrata</p>
              <p className="mt-1.5 leading-relaxed text-[var(--dim)]">
                Tech lead e coordenador frontend em Delta, Bosch, Unimed e 99: ele já esteve do lado de quem define padrão, revisa entrega e decide quem entra.
                O guia ensina você a aparecer do jeito que esse lado enxerga.
              </p>
            </div>
            <div>
              <p className="font-black text-[var(--accent)]">2. Ele constrói com IA, não só usa</p>
              <p className="mt-1.5 leading-relaxed text-[var(--dim)]">
                3 aplicativos próprios (Boraí, Tagged e Karmika), chatbots de IA no BotAí e pós em Engenharia de IA Aplicada. Agente, prompt e automação aqui
                são ferramenta de trabalho dele — não moda que ele leu ontem.
              </p>
            </div>
            <div>
              <p className="font-black text-[var(--accent)]">3. O método foi testado nele</p>
              <p className="mt-1.5 leading-relaxed text-[var(--dim)]">
                O sistema do guia roda na busca do próprio Erling: monitorar post de recrutador, aplicar primeiro, currículo por vaga, lista diária. Você não
                compra teoria — compra o passo a passo do que já funciona.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-2.5">
          {[
            '10+ anos de produção',
            'React 8+ · TypeScript 6+ · Next 5+ · React Native 4+',
            'Tech lead / coordenador frontend',
            'Design system pioneiro no Brasil',
            'Delta Energia · Bosch · Unimed · 99/Didi',
            '84 componentes em 16 dias (Unimed)',
            'Produtos do desenvolvimento à produção',
            '3 aplicativos próprios: Boraí · Tagged · Karmika',
            'Chatbots de IA — BotAí · T.I.Sunami',
            'Pós em IA Aplicada — Anhanguera',
            'Jogos',
            '3 livros escritos — incluindo Fissura',
            'Tratado da Consciência Real — apptagged.com',
          ].map((badge) => (
            <span key={badge} className="rounded-full border border-[var(--border)] bg-[#0a1c2e] px-3.5 py-1.5 text-sm font-bold">
              {badge}
            </span>
          ))}
        </div>
        <div className="mt-10">
          <BotaoComprar href={linkCompleta}>QUERO APRENDER COM QUEM FAZ →</BotaoComprar>
          <p className="mt-3 text-sm font-semibold text-[var(--dim)]">A partir de R$ 19,90 · Pix · liberação imediata · garantia de 7 dias</p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl bg-[#0a1c2e] p-6">
            <h3 className="font-black text-[var(--accent)]">É pra você se…</h3>
            <ul className="mt-3 space-y-2.5 leading-relaxed text-[var(--dim)]">
              <li>✓ Você está em recolocação e sente que sempre chega tarde nas vagas</li>
              <li>✓ Quer usar IA de verdade a seu favor, não só pedir texto bonito</li>
              <li>✓ Topa seguir um passo a passo de 30 minutos e deixar o agente trabalhar</li>
              <li>✓ Quer enxergar seu avanço todo dia, sem depender de sorte</li>
            </ul>
          </div>
          <div className="rounded-2xl bg-[#0a1c2e] p-6">
            <h3 className="font-black">Não é pra você se…</h3>
            <ul className="mt-3 space-y-2.5 leading-relaxed text-[var(--dim)]">
              <li>✕ Você espera emprego garantido sem fazer sua parte</li>
              <li>✕ Não quer conectar suas ferramentas nem revisar o que o agente faz</li>
              <li>✕ Prefere continuar só na aba Vagas, uma vez por dia</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

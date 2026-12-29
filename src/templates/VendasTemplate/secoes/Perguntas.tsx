import { estilos as s } from '../VendasTemplate.styles'

export function Perguntas() {
  return (
    <section id="faq" className="scroll-mt-6 border-t border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto max-w-3xl px-5 py-16">
        <h2 className={s.titulo}>Perguntas diretas, respostas diretas</h2>
        <div className="mt-8 space-y-3">
          {[
            [
              'Preciso saber programar?',
              'Não — e essa é a graça. O guia é passo a passo explicado, em linguagem simples, com prompts prontos para copiar e colar. Na versão completa, os prompts já vêm preenchidos com as suas respostas: você só cola no Muse e solta o agente.',
            ],
            [
              'Funciona pra minha área, mesmo fora de tecnologia?',
              'Sim. O sistema não é de uma profissão só: os prompts se adaptam ao seu cargo, setor, habilidades e pretensão. Vendas, marketing, administrativo, saúde, indústria, tecnologia — quem posta vaga em feed de recrutador, o agente enxerga do mesmo jeito.',
            ],
            [
              'Quanto tempo leva pra montar?',
              'Reserve de 40 a 60 minutos para a enquete profunda, que é a sua história bem contada. Com ela pronta, o checklist liga o agente em cerca de 30 minutos. Dá para fazer em dois dias.',
            ],
            [
              'O que é o Muse?',
              'É o assistente de IA que vira seu agente: procura, pontua, prepara a candidatura e te entrega a lista do dia. O guia mostra como ligar ao LinkedIn e ao Gmail, e o que fazer se a sua conta não tiver essa conexão.',
            ],
            [
              'O LinkedIn permite isso?',
              'O LinkedIn não permite que programas de terceiros automatizem ações na conta e pode restringir quem usa. Por isso o guia ensina também o jeito mais seguro: o agente acha, pontua e escreve, e quem clica e envia é você. Ligar o automático é uma escolha sua.',
            ],
            [
              'Isso garante emprego?',
              'Nenhum guia honesto garante emprego — desconfie de quem promete isso. O que este sistema faz é te tirar do fim da fila: você passa a ver a vaga quando ela nasce e responde cedo, com currículo sob medida e mensagem humana. A entrevista continua sendo sua.',
            ],
            [
              'Como recebo depois de pagar?',
              'No seu e-mail, em instantes. O Pix é confirmado sozinho e o link para baixar o PDF chega logo depois. Na versão completa, pelo mesmo link você responde o questionário e baixa seus prompts personalizados na hora.',
            ],
            [
              'E se eu não gostar?',
              'Você tem 7 dias de garantia. Monte o sistema, veja o agente trabalhando — se não fizer sentido pra você, peça o reembolso dentro do prazo e devolvemos seu dinheiro. Você testa com o guia na mão; o risco é nosso, não seu.',
            ],
            [
              'Quem é o Erling Sriubas?',
              'Desenvolvedor e tech lead que programa desde 2018, levando produtos do desenvolvimento à produção: 8+ anos de React, 6+ de TypeScript, 5+ de Next.js e 4+ de mobile. Tem experiência com design system e passagem por Bosch, Delta Energia, Unimed e 99. Tem 3 aplicativos próprios (Boraí, Tagged/appTagg e Karmika), constrói chatbots de IA com o BotAí, é pós-graduando em Engenharia de IA Aplicada, faz jogos e já escreveu 3 livros, incluindo Fissura e o Tratado da Consciência Real, em apptagged.com/manifesto.',
            ],
            [
              'Meu LinkedIn está fraco e não sei o que escrever. E agora?',
              'É exatamente pra isso que existe o prompt da enquete profunda, o primeiro do sistema. Você cola no Muse e ele te entrevista em 8 blocos — objetivo, trajetória com datas, entregas com números, ferramentas e anos, provas, formação, diferencial e lacunas. Você responde bem, com número e exemplo, e ele monta seu dossiê e reajusta seu LinkedIn campo por campo e seu currículo base, mostrando antes e depois e só aplicando com seu ok. Sem inventar nada: o que você não tem, ele registra como lacuna e te mostra como compensar.',
            ],
            [
              'Qual a diferença da versão completa?',
              'Por +R$ 4,99 — menos que um café — em vez de adaptar os prompts do guia na mão, você responde algumas perguntas e o sistema gera os 6 prompts já preenchidos com sua carreira, cargo alvo, habilidades e pretensão — inclusive o da enquete profunda, que já começa sabendo quem você é. É a versão pra quem quer copiar e colar.',
            ],
          ].map(([q, a]) => (
            <details key={q} className="rounded-2xl bg-[#0a1c2e] px-5 py-4">
              <summary className="flex min-h-11 items-center cursor-pointer font-black">{q}</summary>
              <p className="mt-2 leading-relaxed text-[var(--dim)]">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

import type { VendasTemplateProps } from '../VendasTemplate.types'
import { BotaoComprar } from './BotaoComprar'
import { estilos as s } from '../VendasTemplate.styles'

export function PorDentro({ linkCompleta }: Pick<VendasTemplateProps, 'linkCompleta'>) {
  return (
    <section id="por-dentro" className="mx-auto max-w-5xl scroll-mt-6 px-5 pb-16">
      <h2 className={s.titulo}>Veja por dentro antes de comprar</h2>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-[var(--dim)]">
        Nada de caixa-preta nem promessa vazia. Aqui está um trecho real do capítulo 1, o começo do prompt do agente monitor — o coração do sistema — e, logo
        abaixo, o prompt da enquete profunda que reajusta seu LinkedIn e seu currículo. O guia inteiro segue esse padrão: explicado em linguagem simples, direto
        ao ponto, com o prompt pronto pra copiar. Se esse trecho já te convence, imagina o resto trabalhando por você.
      </p>
      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        <article className="rounded-3xl bg-[#f4f8fc] p-6 text-[#12293f] shadow-[0_24px_60px_rgba(0,0,0,0.35)] sm:p-8">
          <p className="text-xs font-black tracking-widest text-[#0a66c2]">TRECHO REAL · CAPÍTULO 1</p>
          <h3 className="mt-2 text-2xl font-black tracking-tight">Vaga boa mora em post de recrutador</h3>
          <p className="mt-3 leading-relaxed">A aba Vagas é a vitrine. O feed é a porta dos fundos, onde a urgência aparece primeiro.</p>
          <p className="mt-3 leading-relaxed">
            Cada post pede uma coisa: e-mail com assunto específico, link de inscrição, comentário, mensagem. Faça exatamente o que ele pede.
          </p>
          <p className="mt-3 leading-relaxed">
            <strong>Regra de ouro:</strong> só considere uma vaga aberta depois de confirmar, na fonte original, que o botão ou link de candidatura está ativo.
            Post antigo circulando não é vaga aberta.
          </p>
          <p className="mt-5 border-t border-[#d4e2ef] pt-3 text-sm font-semibold text-[#5f7d99]">Emprego com IA — LinkedIn no Automático · Erling Sriubas</p>
        </article>
        <article className="rounded-3xl border border-[var(--border)] bg-[#0a1c2e] p-6 sm:p-8">
          <p className="text-xs font-black tracking-widest text-[var(--accent)]">COMEÇO DO PROMPT · CAPÍTULO 4</p>
          <h3 className="mt-2 text-2xl font-black tracking-tight">O agente monitor</h3>
          <pre className="mt-4 whitespace-pre-wrap break-words font-mono text-[13px] leading-relaxed text-[#c9def2]">{`Você é meu agente monitor de vagas. Antes de cada varredura, releia meu arquivo dossie-profissional.md: cargo alvo, provas, ferramentas, piso, modelo e o que eu nunca aceito. Nunca invente nada sobre mim.

A CADA 10 MINUTOS, no horário que eu defini, varra:
1. POSTS de recrutadores: pesquisa normal do LinkedIn, filtro "Posts", ordenado por mais recentes.
2. NOTIFICAÇÕES: quem viu meu perfil, convites e alertas de vaga nova.

…`}</pre>
          <p className="mt-4 leading-relaxed text-[var(--dim)]">
            No guia, o prompt continua completo: buscas rotativas, pontuação, anti-duplicação e travas anti-spam. A versão completa traz também um prompt de agente{' '}
            <strong className="text-[var(--text)]">preenchido com a sua carreira</strong>.
          </p>
        </article>
      </div>
      <article id="enquete" className="mt-8 scroll-mt-6 rounded-3xl border-2 border-[var(--accent)]/60 bg-[#101f0c] p-6 sm:p-8">
        <p className="text-xs font-black tracking-widest text-[var(--accent)]">PROMPT Nº 1 DO GUIA · CAPÍTULO 3</p>
        <h3 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">A enquete profunda: responda bem, ele reajusta seu LinkedIn e seu currículo</h3>
        <p className="mt-3 max-w-3xl leading-relaxed text-[var(--dim)]">
          Perfil fraco quase sempre é falta de dado, não falta de história. Por isso o primeiro prompt do sistema não escreve nada: ele{' '}
          <strong className="text-[var(--text)]">te entrevista</strong>. O Muse pergunta fundo, um bloco de cada vez, pede número e exemplo quando a resposta
          vem vaga — e só depois, com seu dossiê aprovado, reajusta seu LinkedIn e seu currículo com os dados importantes que só você sabe.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            [
              '1. Você cola o prompt',
              'O Muse vira seu entrevistador de carreira e começa pelo bloco do objetivo: cargo alvo, modelo, cidade, pretensão e o que você não aceita.',
            ],
            [
              '2. Você responde bem',
              'Trajetória com datas, entregas com números, ferramentas e anos, provas, formação, diferencial e lacunas. Quanto melhor a resposta, melhor o reajuste.',
            ],
            [
              '3. Ele reajusta tudo',
              'Dossiê organizado, LinkedIn campo por campo (antes → depois) e currículo base pronto pra triagem — mesmos fatos dos dois lados, só aplicando com seu ok.',
            ],
          ].map(([title, body]) => (
            <div key={title} className="rounded-2xl bg-[#0a1c2e] p-5">
              <h4 className="font-black text-[var(--accent)]">{title}</h4>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--dim)]">{body}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 font-black">Os dados importantes que ele levanta com você:</p>
        <div className="mt-3 flex flex-wrap gap-2.5">
          {[
            '🎯 Objetivo e cargo alvo',
            '🏢 Empregos, cargos e datas',
            '📈 Entregas e números',
            '🛠️ Ferramentas, anos e nível real',
            '🏆 Provas, projetos e links',
            '🎓 Formação e idiomas',
            '💸 Pretensão, modelo e cidade',
            '⭐ Diferencial e lacunas',
          ].map((chip) => (
            <span key={chip} className="rounded-full border border-[var(--border)] bg-[#0a1c2e] px-3.5 py-1.5 text-sm font-bold">
              {chip}
            </span>
          ))}
        </div>
        <pre className="mt-6 whitespace-pre-wrap break-words rounded-2xl bg-[#0a1c2e] p-4 font-mono text-[13px] leading-relaxed text-[#c9def2]">{`Você vai me entrevistar para montar meu dossiê profissional completo. Regras:
- Faça as perguntas em 8 blocos, UM bloco por vez.
- Espere minha resposta completa antes do próximo.
- Se eu responder vago ("vendia bem", "ajudava no sistema"), peça número, prazo ou exemplo concreto.
- Nunca invente nada sobre mim. Se eu não souber, registre "não informado" e siga.

…`}</pre>
        <p className="mt-4 leading-relaxed text-[var(--dim)]">
          No guia, o prompt continua completo: os 8 blocos da enquete e as regras da entrevista. A versão completa traz também uma enquete <strong className="text-[var(--text)]">preenchida com o que você responder no questionário</strong> — o Muse já começa a
          entrevista sabendo seu cargo, suas habilidades e sua pretensão.
        </p>
      </article>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {[
          ['49 páginas, 6 capítulos', 'Do zero ao agente rodando, com checklist de ativação em 30 minutos e plano de 7 dias.'],
          ['6 prompts copiáveis', 'Enquete profunda, Prompt Mestre, LinkedIn, currículo, agente monitor e lista diária. Mais uma biblioteca para o dia a dia.'],
          ['Entrega imediata', 'Pagou no Pix, o PDF chega no seu e-mail em instantes. Sem esperar aprovação manual.'],
        ].map(([title, body]) => (
          <div key={title} className="rounded-2xl bg-[var(--surface)] p-5">
            <h3 className="font-black">{title}</h3>
            <p className="mt-1 leading-relaxed text-[var(--dim)]">{body}</p>
          </div>
        ))}
      </div>
      <div className="mt-10">
        <BotaoComprar href={linkCompleta}>QUERO SUBIR NA FILA →</BotaoComprar>
      </div>
    </section>
  )
}

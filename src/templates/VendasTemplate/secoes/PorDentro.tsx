import { estilos as s } from '../VendasTemplate.styles'

export function PorDentro() {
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
          <h3 className="mt-2 text-2xl font-black tracking-tight">O jogo mudou</h3>
          <p className="mt-3 leading-relaxed">
            A vaga boa não mora mais só na aba Vagas. Ela nasce em post de recrutador no feed, recebe uma enxurrada de currículos em poucas horas e a triagem
            fecha antes de você ver.
          </p>
          <p className="mt-3 leading-relaxed">
            Quem aplica primeiro, aparece primeiro. Este guia monta um agente de IA que vigia o LinkedIn por você e aplica na velocidade que o mercado exige.
          </p>
          <p className="mt-5 border-t border-[#d4e2ef] pt-3 text-sm font-semibold text-[#5f7d99]">Emprego com IA — LinkedIn no Automático · Erling Sriubas</p>
        </article>
        <article className="rounded-3xl border border-[var(--border)] bg-[#0a1c2e] p-6 sm:p-8">
          <p className="text-xs font-black tracking-widest text-[var(--accent)]">COMEÇO DO PROMPT · CAPÍTULO 4</p>
          <h3 className="mt-2 text-2xl font-black tracking-tight">O agente monitor</h3>
          <pre className="mt-4 whitespace-pre-wrap break-words font-mono text-[13px] leading-relaxed text-[#c9def2]">{`Você é meu agente monitor de vagas no LinkedIn. Sua missão: eu ser um dos primeiros a aplicar. Velocidade decide.

O QUE MONITORAR (a cada 10 minutos, no horário comercial):
- Posts novos de recrutadores no feed — não só a aba Vagas. Vaga boa mora em post.
- Notificações, mensagens, convites aceitos e visualizações do meu perfil.
- Vagas "Candidatura simplificada" novas.

…`}</pre>
          <p className="mt-4 leading-relaxed text-[var(--dim)]">
            No guia, o prompt continua completo: buscas rotativas, seu critério, anti-duplicação e ação imediata. Na versão completa, ele já vem{' '}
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
        <pre className="mt-6 whitespace-pre-wrap break-words rounded-2xl bg-[#0a1c2e] p-4 font-mono text-[13px] leading-relaxed text-[#c9def2]">{`Você é meu entrevistador de carreira e meu editor de LinkedIn e currículo. Primeiro você me faz uma ENQUETE PROFUNDA; depois, com as minhas respostas, reajusta meu LinkedIn e meu currículo. Não pule a enquete: sem dados bons, o ajuste sai genérico — e genérico não é lido.

Regras: um bloco de perguntas por vez, esperando minha resposta. Se eu responder vago, aprofunde: "me dê um número, um exemplo ou um antes e depois".

…`}</pre>
        <p className="mt-4 leading-relaxed text-[var(--dim)]">
          No guia, o prompt continua completo: os 8 blocos da enquete, as regras da entrevista e o reajuste inteiro do LinkedIn e do currículo. Na versão
          completa, ele já vem <strong className="text-[var(--text)]">preenchido com o que você responder no questionário</strong> — o Muse já começa a
          entrevista sabendo seu cargo, suas habilidades e sua pretensão.
        </p>
      </article>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {[
          ['7 capítulos + bônus', 'Do zero ao agente rodando, com checklist dos primeiros 30 minutos pra começar hoje.'],
          ['6 prompts copiáveis', 'Enquete profunda, LinkedIn, agente monitor, currículo, mensagens e lista diária. Copiou, colou, funcionou.'],
          ['Entrega imediata', 'Pagou no Pix, o PDF chega no seu e-mail em instantes. Sem esperar aprovação manual.'],
        ].map(([title, body]) => (
          <div key={title} className="rounded-2xl bg-[var(--surface)] p-5">
            <h3 className="font-black">{title}</h3>
            <p className="mt-1 leading-relaxed text-[var(--dim)]">{body}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

import { estilos as s } from '../VendasTemplate.styles'

export function Conteudo() {
  return (
    <section className="mx-auto max-w-5xl px-5 py-16">
      <h2 className={s.titulo}>Dentro do guia: tudo que você recebe</h2>
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {[
          ['Cap. 1 · O jogo mudou', 'Por que a vaga boa mora em post de recrutador — e por que velocidade virou o critério invisível que decide quem é lido.'],
          [
            'Cap. 2 · Conectando o Muse',
            'E-mail, WhatsApp e LinkedIn ligados ao Muse, passo a passo explicado, com as regras de segurança pra você ficar no comando.',
          ],
          [
            'Cap. 3 · Enquete profunda + LinkedIn e currículo reajustados',
            'O prompt que faz o Muse te entrevistar a fundo — dados importantes, bloco a bloco. Você responde bem e ele reajusta seu LinkedIn inteiro e seu currículo base: antes e depois, na sua voz, sem cara de texto de IA e sem inventar nada.',
          ],
          [
            'Cap. 4 · O agente monitor',
            'O prompt completo do agente de 10 em 10 minutos: buscas rotativas, seu critério, anti-duplicação e ação imediata. O coração do sistema.',
          ],
          [
            'Cap. 5 · Currículo por vaga',
            'Uma versão sob medida para cada vaga, espelhando as palavras-chave que o recrutador busca — sem inventar experiência que você não tem.',
          ],
          [
            'Cap. 6 · Mensagens humanas',
            'Modelos curtos e diretos para e-mail, LinkedIn e WhatsApp — inclusive o que fazer quando o e-mail do recrutador volta.',
          ],
          [
            'Cap. 7 · A lista diária',
            'O relatório das 21h que mostra onde você avançou, quem respondeu e o que só você pode fazer. Fim da sensação de estar perdido.',
          ],
          [
            'Bônus · Prompts copiáveis + checklist de 30 min',
            'Todos os prompts prontos para copiar e colar. Na versão completa, já preenchidos com a sua carreira — você só cola e solta o agente.',
          ],
        ].map(([title, body]) => (
          <div key={title} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <h3 className="font-black">{title}</h3>
            <p className="mt-1.5 leading-relaxed text-[var(--dim)]">{body}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

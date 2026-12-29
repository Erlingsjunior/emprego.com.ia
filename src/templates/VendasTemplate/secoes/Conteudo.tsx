import type { VendasTemplateProps } from '../VendasTemplate.types'
import { BotaoComprar } from './BotaoComprar'
import { estilos as s } from '../VendasTemplate.styles'

export function Conteudo({ linkCompleta }: Pick<VendasTemplateProps, 'linkCompleta'>) {
  return (
    <section className="mx-auto max-w-5xl px-5 py-16">
      <h2 className={s.titulo}>Dentro do guia: tudo que você recebe</h2>
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {[
          ['Cap. 1 · A vaga boa mora em post de recrutador', 'Onde a vaga aparece primeiro, o que buscar e como confirmar que ela está aberta de verdade.'],
          ['Cap. 2 · Sua ficha e o Prompt Mestre', 'Um prompt só, que serve para qualquer ramo: você cola a vaga e recebe encaixe, currículo ajustado e apresentação.'],
          [
            'Cap. 3 · A enquete profunda',
            'O Muse te entrevista em 8 blocos e monta seu dossiê. Dele saem o LinkedIn, mostrado antes e depois, e o currículo base. Sem inventar nada.',
          ],
          [
            'Cap. 4 · O agente monitor',
            'O prompt completo do agente de 10 em 10 minutos: buscas rotativas, pontuação de 0 a 100, anti-duplicação, travas anti-spam e a lista das 21h.',
          ],
          [
            'Cap. 5 · Aplicar, e-mail, Gmail e follow-up',
            'Candidatura com confirmação guardada, mensagens que o recrutador responde, Gmail organizado e o lembrete educado na hora certa.',
          ],
          ['Cap. 6 · Os 6 prompts, biblioteca e plano de 7 dias', 'Os prompts essenciais num lugar só, mais 8 para o dia a dia: entrevista, salário, rejeição e outros.'],
        ].map(([title, body]) => (
          <div key={title} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <h3 className="font-black">{title}</h3>
            <p className="mt-1.5 leading-relaxed text-[var(--dim)]">{body}</p>
          </div>
        ))}
      </div>
      <div className="mt-10">
        <BotaoComprar href={linkCompleta}>QUERO USAR A IA A MEU FAVOR →</BotaoComprar>
      </div>
    </section>
  )
}

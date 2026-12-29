import type { VendasTemplateProps } from '../VendasTemplate.types'
import { BotaoComprar } from './BotaoComprar'
import { estilos as s } from '../VendasTemplate.styles'

export function Dor({ linkCompleta }: Pick<VendasTemplateProps, 'linkCompleta'>) {
  return (
    <section className="border-y border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto max-w-5xl px-5 py-16">
        <h2 className={s.titulo}>Você não está perdendo por falta de capacidade. Está perdendo na velocidade.</h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {[
            ['09:00', 'O recrutador posta a vaga no feed', 'Não na aba Vagas. No feed, onde quase ninguém está olhando — e onde a fila ainda é curta.'],
            ['11:00', 'A caixa de entrada dele lota', 'Quem tinha agente de IA já mandou currículo ajustado e mensagem. Esses são os primeiros lidos.'],
            ['15:00', 'A triagem fecha', 'Você encontra a vaga à noite, aplica caprichado… e entra no fim de uma fila que já foi lida.'],
          ].map(([time, title, body]) => (
            <div key={time} className="rounded-2xl bg-[#0a1c2e] p-5">
              <p className="font-mono text-sm font-bold text-[var(--blue-bright)]">{time}</p>
              <h3 className="mt-2 text-lg font-black leading-snug">{title}</h3>
              <p className="mt-2 leading-relaxed text-[var(--dim)]">{body}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 max-w-3xl text-lg leading-relaxed">
          Não é falta de experiência — é falta de presença na hora certa. Nenhum humano vigia o LinkedIn a cada 10 minutos, o dia inteiro, e ainda aplica com
          currículo sob medida. <strong>Um agente de IA ajuda. E é esse trabalho pesado que o guia passa pra ele</strong>, pra você gastar energia onde importa:
          na entrevista.
        </p>
        <div className="mt-10">
          <BotaoComprar href={linkCompleta}>QUERO SUBIR NA FILA →</BotaoComprar>
        </div>
      </div>
    </section>
  )
}

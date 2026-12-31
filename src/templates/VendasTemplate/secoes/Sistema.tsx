import type { VendasTemplateProps } from '../VendasTemplate.types'
import { BotaoComprar } from './BotaoComprar'
import { estilos as s } from '../VendasTemplate.styles'

export function Sistema({ linkCompra }: Pick<VendasTemplateProps, 'linkCompra'>) {
  return (
    <section id="como-funciona" className="scroll-mt-6 border-y border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto max-w-5xl px-5 py-16">
        <h2 className={s.titulo}>Você monta uma vez. O agente trabalha todo dia.</h2>
        <div className="mt-10 space-y-4">
          {[
            [
              '1',
              'Conecte o Muse às suas ferramentas',
              'Passo a passo para ligar o Muse ao seu LinkedIn e ao seu Gmail, com os limites certos: ele só age dentro do que você definir.',
            ],
            [
              '2',
              'Responda a enquete profunda e ele reajusta tudo',
              'O Muse vira seu entrevistador e pergunta fundo, bloco a bloco. Com as suas respostas, ele reescreve seu LinkedIn na sua voz e reajusta seu currículo base.',
            ],
            [
              '3',
              'Solte o agente monitor',
              'A cada 10 minutos ele varre posts, notificações e vagas, confere se combina com você e prepara a candidatura. Você confere, clica e envia.',
            ],
            [
              '4',
              'Receba a lista do dia às 21h',
              'Enviadas, avanços e o que depende de você. Em 1 minuto você sabe onde está e o que fazer amanhã.',
            ],
          ].map(([n, title, body]) => (
            <div key={n} className="flex gap-4 rounded-2xl bg-[#0a1c2e] p-5 sm:gap-6 sm:p-6">
              <p className="text-4xl font-black text-[var(--blue-bright)]">{n}</p>
              <div>
                <h3 className="text-xl font-black leading-snug">{title}</h3>
                <p className="mt-1.5 leading-relaxed text-[var(--dim)]">{body}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-10">
          <BotaoComprar href={linkCompra}>QUERO MONTAR MEU AGENTE AGORA →</BotaoComprar>
        </div>
      </div>
    </section>
  )
}

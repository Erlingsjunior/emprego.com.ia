import type { VendasTemplateProps } from '../VendasTemplate.types'
import { BotaoComprar } from './BotaoComprar'
import { estilos as s } from '../VendasTemplate.styles'

export function Sistema({ linkCompleta }: Pick<VendasTemplateProps, 'linkCompleta'>) {
  return (
    <section id="como-funciona" className="scroll-mt-6 border-y border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto max-w-5xl px-5 py-16">
        <h2 className={s.titulo}>Você monta uma vez. O agente trabalha todo dia.</h2>
        <div className="mt-10 space-y-4">
          {[
            [
              '1',
              'Conecte o Muse às suas ferramentas',
              'Passo a passo para ligar o Muse ao seu LinkedIn e ao seu Gmail, com os limites certos: ele só age dentro do que você definir. Sem conexão, ele ainda monta a lista e os textos, e você envia.',
            ],
            [
              '2',
              'Responda a enquete profunda e ele reajusta tudo',
              'Você cola o prompt e o Muse vira seu entrevistador: pergunta fundo, bloco a bloco — trajetória, entregas com números, ferramentas e anos, provas, formação, diferencial e lacunas. Você responde bem e ele monta seu dossiê, reescreve título, Sobre e experiências na sua voz, ativa o Open to Work só para recrutadores e reajusta seu currículo base. Recrutador te acha antes de você procurar.',
            ],
            [
              '3',
              'Solte o agente monitor',
              'O coração do sistema: a cada 10 minutos ele varre posts novos, notificações e vagas, confere se combina com seu critério, evita duplicação e prepara a candidatura no canal que o post pede. Você escolhe: só rascunho, aprovado por você ou automático com limites.',
            ],
            [
              '4',
              'Receba a lista do dia às 21h',
              'Enviadas, aguardando resposta, avanços, o que depende de você e as próximas aplicações. Tópicos curtos, sem texto corrido: em 1 minuto você sabe exatamente onde está — e o que fazer amanhã.',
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
        <p className="mt-6 rounded-2xl border border-[#facc15]/50 bg-[#1c1905] p-5 leading-relaxed">
          <strong className="text-[#facc15]">Antes de ligar, saiba:</strong> o LinkedIn não permite que programas de terceiros automatizem ações na conta e pode
          restringir quem usa. O jeito mais seguro é deixar o agente achar, pontuar e escrever, e você clicar e enviar. O guia explica os dois caminhos.
        </p>
        <div className="mt-10">
          <BotaoComprar href={linkCompleta}>QUERO MONTAR MEU AGENTE AGORA →</BotaoComprar>
        </div>
      </div>
    </section>
  )
}

import type { VendasTemplateProps } from '../VendasTemplate.types'
import { BotaoComprar } from './BotaoComprar'
import { estilos as s } from '../VendasTemplate.styles'

export function Segredo({ linkCompleta }: Pick<VendasTemplateProps, 'linkCompleta'>) {
  return (
    <section className="mx-auto max-w-5xl px-5 py-16">
      <h2 className={s.titulo}>O segredo: a vaga boa não está onde você procura</h2>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-[var(--dim)]">
        A maioria dos candidatos só olha a aba <strong className="text-[var(--text)]">Vagas</strong> — e disputa com centenas de pessoas. Mas a vaga boa, a
        urgente, a que o recrutador precisa fechar essa semana, nasce em <strong className="text-[var(--text)]">post de recrutador no feed</strong>, pedindo
        currículo por e-mail, WhatsApp ou mensagem. É lá que a fila é curta, o recrutador está com pressa — e quem chega primeiro é lido, respondido e chamado.
      </p>
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-[var(--border)] p-6">
          <h3 className="text-lg font-black text-[var(--dim)]">Do jeito comum (o fim da fila)</h3>
          <ul className="mt-4 space-y-3 leading-relaxed text-[var(--dim)]">
            <li>✕ Só aba Vagas, uma vez por dia, disputando com centenas</li>
            <li>✕ Mesmo currículo genérico pra todas as vagas</li>
            <li>✕ Aplica horas ou dias depois — quando a triagem já fechou</li>
            <li>✕ Não sabe onde avançou, nem o que falta fazer</li>
          </ul>
        </div>
        <div className="rounded-2xl border-2 border-[var(--accent)] bg-[#101f0c] p-6">
          <h3 className="text-lg font-black text-[var(--accent)]">Com o sistema do guia (a frente da fila)</h3>
          <ul className="mt-4 space-y-3 leading-relaxed">
            <li>✓ Posts de recrutadores vigiados a cada 10 minutos, no horário comercial</li>
            <li>✓ Currículo ajustado para cada vaga, na sua voz, sem inventar nada</li>
            <li>✓ Candidatura pronta logo depois do post, no canal que o recrutador pede</li>
            <li>✓ Lista diária às 21h: enviadas, avanços e o que só você pode fazer</li>
          </ul>
        </div>
      </div>
      <div className="mt-10">
        <BotaoComprar href={linkCompleta}>CHEGOU MINHA HORA DE SER O PRIMEIRO →</BotaoComprar>
      </div>
    </section>
  )
}

import type { VendasTemplateProps } from '../VendasTemplate.types'
import { estilos as s } from '../VendasTemplate.styles'
import { BotaoComprar } from './BotaoComprar'
import { ExplicacaoDoPreco, Preco } from './Preco'

const PERGUNTAS = [
  ['Preciso saber programar?', 'Não. Você copia, cola e responde perguntas em português.'],
  ['Serve para a minha área?', 'Serve para vendas, saúde, administrativo, indústria, motorista, tecnologia e outras. Os prompts se ajustam ao seu cargo, à sua cidade e ao salário que você quer.'],
  ['O que é o Muse? Preciso pagar por ele?', 'É o agente de IA da Meta, a dona do Instagram e do WhatsApp. Funciona em português, no celular e no computador. Tem versão gratuita, com limite de uso, e planos pagos para quem quiser usar mais. Dá para começar sem pagar nada além do guia.'],
  ['E se ele não conectar no meu LinkedIn?', 'Se a sua conta não tiver conexão direta, ele ainda monta a lista com os links e os textos prontos, e você clica e envia. Se ela não permitir olhar a cada 10 minutos, ele avisa qual é o menor intervalo.'],
  ['O LinkedIn permite isso?', 'O LinkedIn não permite que programas de terceiros automatizem ações na conta e pode restringir quem usa. Por isso o guia ensina o jeito mais seguro: o agente acha, dá a nota e escreve, e quem clica e envia é você. Ligar o automático é uma escolha sua.'],
  ['Isso garante emprego?', 'Não, e desconfie de quem garante. O que ele faz é você ver a vaga mais cedo e responder melhor. A entrevista continua sendo sua.'],
  ['Como eu recebo?', 'No seu e-mail, logo depois que o pagamento é confirmado. Pelo mesmo link você responde às perguntas e baixa os seus prompts.'],
]

export function Perguntas({ linkCompra }: VendasTemplateProps) {
  return (
    <section id="faq" className={s.largura}>
      <h2 className={s.titulo}>Antes de decidir</h2>
      <div className="mt-6 max-w-3xl border-t border-[var(--border)]">
        {[...PERGUNTAS, ['Como funciona o preço?', <ExplicacaoDoPreco key="preco" />] as const].map(([pergunta, resposta]) => (
          <details key={String(pergunta)} className="group border-b border-[var(--border)]">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-lg font-bold [&::-webkit-details-marker]:hidden">
              {pergunta}
              <span className="shrink-0 text-2xl font-black text-[var(--accent)] group-open:rotate-45" aria-hidden="true">+</span>
            </summary>
            <p className="pb-5 leading-relaxed text-[var(--dim)]">{resposta}</p>
          </details>
        ))}
      </div>
      <div className="mt-12">
        <p className="text-3xl leading-tight font-black tracking-tight">A próxima vaga pode ser postada hoje.</p>
        <p className="mt-2 text-lg text-[var(--dim)]">Comece por <strong className="text-[var(--text)]"><Preco /></strong>, com 7 dias de garantia.</p>
        <div className="mt-5"><BotaoComprar href={linkCompra}>QUERO O GUIA →</BotaoComprar></div>
      </div>
    </section>
  )
}

import type { VendasTemplateProps } from '../VendasTemplate.types'
import { estilos as s } from '../VendasTemplate.styles'
import { BotaoComprar } from './BotaoComprar'
import { CondicaoDoPreco, Preco } from './Preco'

const ITENS = [
  ['O guia completo em PDF, 49 páginas', 'Do zero ao agente ligado, na ordem certa e em linguagem simples.'],
  ['6 prompts com a sua carreira', 'Entrevista, currículo por vaga, LinkedIn, currículo base, agente e lista do dia. Você responde 9 perguntas e baixa os textos preenchidos.'],
  ['8 prompts para o dia a dia', 'Treinar entrevista, negociar salário, responder recrutador, entender uma recusa e outros.'],
  ['Modelos de e-mail e mensagem', 'Para se apresentar, se candidatar e cobrar resposta com educação.'],
  ['Checklist e plano de 7 dias', 'Você sabe o que fazer em cada dia, sem se perder.'],
]

export function Pacote({ linkCompra }: VendasTemplateProps) {
  return (
    <section id="oferta" className={s.largura}>
      <h2 className={s.titulo}>O que você recebe</h2>
      <div className="mt-7 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <ul className="space-y-5">
          {ITENS.map(([titulo, texto]) => (
            <li key={titulo} className="flex gap-3">
              <span className="text-xl leading-snug font-black text-[var(--accent)]" aria-hidden="true">✓</span>
              <div>
                <h3 className="text-lg leading-snug font-black">{titulo}</h3>
                <p className="mt-1 leading-relaxed text-[var(--dim)]">{texto}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="self-start rounded-3xl border-2 border-[var(--accent)] bg-[#101f0c] p-6">
          <p className="font-bold">Tudo isso por</p>
          <p className="mt-1 text-[2.1rem] leading-tight font-black tracking-tight"><Preco /></p>
          <CondicaoDoPreco />
          <div className="mt-5"><BotaoComprar href={linkCompra}>QUERO O GUIA →</BotaoComprar></div>
          <p className="mt-5 border-t border-[var(--accent)]/30 pt-4 leading-relaxed">
            <strong className="text-[var(--accent)]">7 dias para testar.</strong> Leia, monte, veja funcionando. Se não servir para você, é só pedir e devolvemos o valor inteiro. Não precisa explicar.
          </p>
        </div>
      </div>
    </section>
  )
}

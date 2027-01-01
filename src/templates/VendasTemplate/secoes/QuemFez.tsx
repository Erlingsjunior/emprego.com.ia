import { estilos as s } from '../VendasTemplate.styles'

export function QuemFez() {
  return (
    <section id="autor" className={s.faixa}>
      <div className={s.largura}>
        <h2 className={s.titulo}>Quem montou isso</h2>
        <div className="mt-5 max-w-3xl space-y-4 text-lg leading-relaxed text-[var(--dim)]">
          <p>
            <strong className="text-[var(--text)]">Erling Sriubas</strong>, desenvolvedor e tech lead, 8+ anos criando sites e aplicativos. Passou por <strong className="text-[var(--text)]">Bosch, Delta Energia, Unimed e 99</strong>, já liderou time e hoje faz pós-graduação em Engenharia de IA Aplicada.
          </p>
          <p>O sistema nasceu da busca de emprego dele: o agente olhando os posts, a candidatura conferida e a lista no fim do dia. O guia é esse mesmo sistema, explicado para quem nunca programou.</p>
        </div>
      </div>
    </section>
  )
}

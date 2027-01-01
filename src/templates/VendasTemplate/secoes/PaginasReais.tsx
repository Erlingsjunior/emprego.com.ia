import Image from 'next/image'
import { estilos as s } from '../VendasTemplate.styles'

const PAGINAS = [
  [1, 'Capa do guia'],
  [5, 'Onde a vaga aparece primeiro'],
  [23, 'O agente que olha por você'],
  [47, 'O plano dos primeiros 7 dias'],
] as const

/** Páginas de verdade do PDF. Nenhuma delas mostra os prompts. */
export function PaginasReais() {
  return (
    <section id="por-dentro" className={s.faixa}>
      <div className="mx-auto max-w-5xl py-14">
        <div className="px-5">
          <h2 className={s.titulo}>Veja antes de comprar</h2>
          <p className="mt-3 text-lg text-[var(--dim)]">São páginas de verdade do guia. <span className="lg:hidden">Passe o dedo para o lado.</span></p>
        </div>
        <ul className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-3 lg:grid lg:grid-cols-4" tabIndex={0} aria-label="Páginas do guia">
          {PAGINAS.map(([n, legenda]) => (
            <li key={n} className="w-[72vw] max-w-[300px] shrink-0 snap-start lg:w-auto">
              <Image src={`/emprego/paginas/pagina-${n}.webp`} width={720} height={1018} sizes="300px" unoptimized alt={`Página ${n}: ${legenda}`} className="w-full rounded-lg border border-[var(--border)]" />
              <p className="mt-2 text-sm font-semibold text-[var(--dim)]">{legenda}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

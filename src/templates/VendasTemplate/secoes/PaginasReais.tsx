'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'
import { estilos as s } from '../VendasTemplate.styles'

const PAGINAS = [
  [1, 'Capa do guia'],
  [5, 'Onde a vaga aparece primeiro'],
  [23, 'O agente que olha por você'],
  [47, 'O plano dos primeiros 7 dias'],
] as const

const SETA = 'absolute top-[42%] z-10 flex size-14 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--on-accent)] shadow-[0_6px_24px_rgba(0,0,0,.6)] active:scale-95 lg:hidden'
const Ponta = ({ volta = false }) => <svg viewBox="0 0 24 24" className={`size-8 fill-none stroke-current stroke-[3] ${volta ? 'rotate-180' : ''}`} aria-hidden="true"><path d="m9 5 7 7-7 7" strokeLinecap="round" strokeLinejoin="round" /></svg>

/** Páginas de verdade do PDF. Nenhuma delas mostra os prompts. No celular, as setas avisam que há mais para o lado. */
export function PaginasReais() {
  const lista = useRef<HTMLUListElement>(null)
  const [atual, setAtual] = useState(0)
  const passo = () => { const [a, b] = lista.current?.children ?? []; return a && b ? (b as HTMLElement).offsetLeft - (a as HTMLElement).offsetLeft : 1 }
  const ver = () => {
    const l = lista.current
    if (!l) return
    // A última página encosta na borda antes de completar o passo.
    setAtual(l.scrollLeft + l.clientWidth >= l.scrollWidth - 4 ? PAGINAS.length - 1 : Math.round(l.scrollLeft / passo()))
  }
  const ir = (n: number) => lista.current?.scrollTo({ left: n * passo(), behavior: 'smooth' })
  return (
    <section id="por-dentro" className={s.faixa}>
      <div className="mx-auto max-w-5xl py-14">
        <div className="px-5">
          <h2 className={s.titulo}>Veja antes de comprar</h2>
          <p className="mt-3 text-lg text-[var(--dim)]">São páginas de verdade do guia.</p>
        </div>
        <div className="relative">
          <ul ref={lista} onScroll={ver} className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-3 [scrollbar-width:none] lg:grid lg:grid-cols-4" tabIndex={0} aria-label="Páginas do guia">
            {PAGINAS.map(([n, legenda]) => (
              <li key={n} className="w-[72vw] max-w-[300px] shrink-0 snap-start lg:w-auto">
                <Image src={`/emprego/paginas/pagina-${n}.webp`} width={720} height={1018} sizes="300px" unoptimized alt={`Página ${n}: ${legenda}`} className="w-full rounded-lg border border-[var(--border)]" />
                <p className="mt-2 text-sm font-semibold text-[var(--dim)]">{legenda}</p>
              </li>
            ))}
          </ul>
          {atual > 0 && <button type="button" aria-label="Página anterior" onClick={() => ir(atual - 1)} className={`${SETA} left-2`}><Ponta volta /></button>}
          {atual < PAGINAS.length - 1 && <button type="button" aria-label="Próxima página" onClick={() => ir(atual + 1)} className={`${SETA} right-2`}><Ponta /></button>}
        </div>
        <p className="mt-2 text-center font-bold text-[var(--accent)] lg:hidden" aria-live="polite">{atual + 1} de {PAGINAS.length}</p>
      </div>
    </section>
  )
}

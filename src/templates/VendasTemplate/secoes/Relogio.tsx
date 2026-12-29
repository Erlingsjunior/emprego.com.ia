'use client'

import { usePrazo } from '@/hooks/usePrazo'
import { Preco } from './Preco'

/** Faixa fixa no topo com o tempo do preço menor. Some quando o tempo acaba. */
export function Relogio() {
  const resta = usePrazo()
  if (!resta) return null
  const tempo = `${String(Math.floor(resta / 60)).padStart(2, '0')}:${String(resta % 60).padStart(2, '0')}`
  return (
    <div className="sticky top-0 z-50 border-b border-[var(--accent)]/50 bg-[#101f0c]/95 px-4 py-2 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
        <p className="text-sm leading-tight font-bold">
          <span className="block font-black text-[var(--accent)]">A hora é agora: <Preco /></span>
          <span className="block text-xs text-[var(--dim)]">A IA se espalha rápido. Saia na frente.</span>
        </p>
        <p role="timer" aria-label="Tempo que falta para o preço menor acabar" className="shrink-0 rounded-lg bg-[var(--accent)] px-3 py-1.5 font-mono text-xl font-black tabular-nums text-[var(--on-accent)]">
          {tempo}
        </p>
      </div>
    </div>
  )
}

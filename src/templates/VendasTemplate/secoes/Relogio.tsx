'use client'

import { usePrazo, usePromocao } from '@/hooks/usePrazo'
import { Preco } from './Preco'

/** Faixa fixa no topo com o tempo do preço menor. Some quando o tempo acaba. */
export function Relogio() {
  const resta = usePrazo()
  const promocao = usePromocao()
  if (!resta) return null
  const dois = (n: number) => String(Math.floor(n)).padStart(2, '0')
  const tempo = `${resta >= 3600 ? `${dois(resta / 3600)}:` : ''}${dois((resta % 3600) / 60)}:${dois(resta % 60)}`
  return (
    <div className="sticky top-0 z-50 border-b border-[var(--accent)]/50 bg-[#101f0c]/95 px-4 py-2 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
        <p className="text-sm leading-tight font-bold">
          <span className="block text-xs font-black text-[var(--accent)]">{promocao?.chamada ?? 'A IA se espalha rápido. A hora é agora!'}</span>
          <span className="mt-0.5 block text-xs"><Preco /> {promocao ? 'no Réveillon' : 'no Pix ou cartão'}</span>
          <span className="block text-xs text-[var(--dim)]">{promocao ? `Promoção ${promocao.prazo}` : 'Depois do tempo, só no Pix'}</span>
        </p>
        <p role="timer" aria-label="Tempo que falta para o preço menor acabar" className="shrink-0 rounded-lg bg-[var(--accent)] px-3 py-1.5 font-mono text-xl font-black tabular-nums text-[var(--on-accent)]">
          {tempo}
        </p>
      </div>
    </div>
  )
}

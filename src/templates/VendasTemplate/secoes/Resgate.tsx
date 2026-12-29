'use client'

import { PRECO } from '@/config'
import { useAcabou } from '@/hooks/usePrazo'

/** Entra no lugar do relógio quando o tempo acaba: no Pix o preço menor continua valendo. */
export function Resgate({ linkCompra }: { linkCompra: string }) {
  if (!useAcabou()) return null
  return (
    <div className="sticky top-0 z-50 border-b border-[var(--accent)]/50 bg-[#101f0c]/95 px-4 py-2 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
        <p className="text-sm leading-tight font-bold">
          <span className="block font-black text-[var(--accent)]">Resgate seu desconto pagando no Pix</span>
          <span className="block"><s className="mr-1 opacity-65">{PRECO.cheio}</s>{PRECO.rapido}</span>
        </p>
        <a href={linkCompra} className="inline-flex min-h-11 shrink-0 items-center rounded-lg bg-[var(--accent)] px-4 font-black text-[var(--on-accent)] active:scale-[0.97]">
          RESGATAR →
        </a>
      </div>
    </div>
  )
}

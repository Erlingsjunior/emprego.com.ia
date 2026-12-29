'use client'

import { PRECO } from '@/config'
import { useNoPrazo } from '@/hooks/usePrazo'

/** No prazo: preço cheio riscado e o menor do lado. Depois: só o cheio. */
export function Preco() {
  if (!useNoPrazo()) return <span className="whitespace-nowrap">{PRECO.cheio}</span>
  return (
    <span className="whitespace-nowrap">
      <s className="mr-[0.35em] text-[0.75em] font-bold opacity-65"><span className="sr-only">preço normal </span>{PRECO.cheio}</s>
      <span className="sr-only">, agora </span>{PRECO.rapido}
    </span>
  )
}
